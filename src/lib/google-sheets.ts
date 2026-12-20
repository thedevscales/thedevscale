import type { ContactPayload } from '@/lib/contact-schema';

/**
 * Sends a contact-form submission to the Google Apps Script web app that appends it to the
 * enquiries Google Sheet (see scripts/google-sheets/README.md for setup).
 *
 * Env vars (set in Vercel, never committed):
 * - GOOGLE_SHEETS_WEBHOOK_URL    the Apps Script web app URL ending in /exec
 * - GOOGLE_SHEETS_WEBHOOK_SECRET shared secret; must match SHARED_SECRET in the script properties
 *
 * Returns null when not configured, true on success, false on failure.
 */
export async function appendEnquiryToSheet(
  data: ContactPayload,
  meta: { submittedAt: string; pageUrl: string },
): Promise<boolean | null> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();

  if (!url || !secret) {
    return null;
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      // text/plain avoids an extra preflight and is what Apps Script parses most reliably
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        secret,
        submittedAt: meta.submittedAt,
        name: data.name,
        email: data.email,
        company: data.company,
        country: data.country,
        timezone: data.timezone,
        service: data.service,
        budgetRange: data.budgetRange,
        message: data.message,
        pageUrl: meta.pageUrl,
      }),
      redirect: 'follow',
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    });

    if (!response.ok) {
      return false;
    }

    const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    return result?.ok === true;
  } catch {
    return false;
  }
}
