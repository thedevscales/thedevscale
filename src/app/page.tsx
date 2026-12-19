import type { Metadata } from 'next';
import { CtaBand } from '@/components/home/CtaBand';
import { FaqSection } from '@/components/home/FaqSection';
import { HeroSection } from '@/components/home/HeroSection';
import { HowWeWork } from '@/components/home/HowWeWork';
import { SelectedWork } from '@/components/home/SelectedWork';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { GoogleReviews } from '@/components/sections/GoogleReviews';
import { siteConfig } from '@/config/site';
import { homeContent } from '@/content/home';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: siteConfig.logos.worded, width: 1661, height: 232, alt: siteConfig.name }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection data={homeContent.hero} />
      <ServicesOverview data={homeContent.services} />
      <HowWeWork data={homeContent.process} />
      <SelectedWork data={homeContent.selectedWork} />
      <GoogleReviews />
      <FaqSection data={homeContent.faq} />
      <CtaBand data={homeContent.ctaBand} />
    </>
  );
}
