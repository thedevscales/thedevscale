import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { siteConfig } from '@/config/site';
import { contactSchema } from '@/lib/contact-schema';
import { appendEnquiryToSheet } from '@/lib/google-sheets';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() ?? 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': '900' } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot triggered: pretend success without sending email
  if (data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  // 1. Record the enquiry in the Google Sheet (if configured)
  const sheetResult = await appendEnquiryToSheet(data, {
    submittedAt: new Date().toISOString(),
    pageUrl: request.headers.get('referer') ?? '',
  });

  // 2. Email notification + auto-reply via Resend (if configured)
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (sheetResult === true) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      {
        error: `Email delivery is not configured right now. Please email ${siteConfig.email} directly.`,
      },
      { status: 503 },
    );
  }
  const resend = new Resend(apiKey);
  const fromAddress =
    process.env.RESEND_FROM_EMAIL ?? `${siteConfig.name} <noreply@thedevscale.online>`;

  const detailLines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    data.country ? `Country: ${data.country}` : null,
    data.timezone ? `Preferred call time zone: ${data.timezone}` : null,
    data.service ? `Service: ${data.service}` : null,
    data.budgetRange ? `Budget range: ${data.budgetRange}` : null,
    '',
    'Message:',
    data.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    await resend.emails.send({
      from: fromAddress,
      to: siteConfig.email,
      replyTo: data.email,
      subject: `New enquiry from ${data.name}${data.service ? ` — ${data.service}` : ''}`,
      text: detailLines,
    });

    await resend.emails.send({
      from: fromAddress,
      to: data.email,
      subject: `We received your enquiry — ${siteConfig.name}`,
      text: [
        `Hi ${data.name},`,
        '',
        `Thank you for contacting ${siteConfig.name}. We have received your message and will reply within 1 business day.`,
        '',
        'Summary of your enquiry:',
        data.service ? `Service: ${data.service}` : null,
        data.budgetRange ? `Budget range: ${data.budgetRange}` : null,
        '',
        data.message,
        '',
        `Best regards,`,
        siteConfig.name,
        siteConfig.email,
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    });

    return NextResponse.json({ ok: true });
  } catch {
    // The enquiry is already saved in the sheet, so the visitor does not need to resend it
    if (sheetResult === true) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      {
        error: `Unable to send your message right now. Please email ${siteConfig.email} directly.`,
      },
      { status: 500 },
    );
  }
}
