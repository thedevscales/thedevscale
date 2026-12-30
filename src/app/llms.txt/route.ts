import { siteConfig } from '@/config/site';
import { getPublishedProjects } from '@/content/projects';
import { services } from '@/content/services';

export const dynamic = 'force-static';

// llms.txt: a plain-text guide for AI assistants and answer engines (https://llmstxt.org)
export function GET() {
  const base = siteConfig.url;
  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Also known as: ${siteConfig.alternateNames.join(', ')}. Website: ${base}`,
    'Clients: businesses worldwide, served remotely. Work is scoped in writing before it starts, and clients own their code, domains and ad accounts.',
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${base}/services/${s.slug}): ${s.summary}`),
    '',
    '## Case studies',
    ...getPublishedProjects().map(
      (p) => `- [${p.title}](${base}/portfolio/${p.slug}) (${p.clientIndustry}): ${p.summary}`,
    ),
    '',
    '## Company',
    `- [About](${base}/about): who we are and how we work`,
    `- [Portfolio](${base}/portfolio): websites and apps we have built`,
    `- [Contact](${base}/contact): send a project brief`,
    `- [Book a call](${siteConfig.calendlyUrl}): free 30-minute consultation`,
    '',
    '## Contact',
    ...siteConfig.contactEmails.map((e) => `- ${e.label}: ${e.email}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
