import type { Metadata } from 'next';
import { Approach } from '@/components/home/Approach';
import { Commitments } from '@/components/home/Commitments';
import { CtaBand } from '@/components/home/CtaBand';
import { FaqSection } from '@/components/home/FaqSection';
import { HeroSection } from '@/components/home/HeroSection';
import { HowWeWork } from '@/components/home/HowWeWork';
import { Industries } from '@/components/home/Industries';
import { PlatformStrip } from '@/components/home/PlatformStrip';
import { SelectedWork } from '@/components/home/SelectedWork';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { GoogleReviews } from '@/components/sections/GoogleReviews';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { homeContent } from '@/content/home';

const title = `${siteConfig.name}: Digital Marketing & Web Development Agency`;
const description =
  'Digital marketing and web development agency: websites, SEO, Google Ads, social and content from one team. Fixed-scope proposals and accounts in your name.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    images: [siteConfig.ogImage],
    url: siteConfig.url,
    title,
    description,
  },
  twitter: { title, description },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeContent.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <HeroSection data={homeContent.hero} />
      <PlatformStrip data={homeContent.platforms} />
      <ServicesOverview data={homeContent.services} />
      <Approach data={homeContent.approach} />
      <SelectedWork data={homeContent.selectedWork} />
      <Industries data={homeContent.industries} />
      <HowWeWork data={homeContent.process} />
      <Commitments data={homeContent.commitments} />
      <GoogleReviews />
      <FaqSection data={homeContent.faq} />
      <CtaBand data={homeContent.ctaBand} />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
