import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { TopBar } from '@/components/layout/TopBar';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig, type SocialLink } from '@/config/site';
import '@/styles/main.scss';

// Self-hosted variable fonts (SIL OFL): no runtime request to Google Fonts.
const inter = localFont({
  src: '../fonts/Inter-Variable.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
});

const display = localFont({
  src: '../fonts/BricolageGrotesque-Variable.woff2',
  weight: '200 800',
  display: 'swap',
  variable: '--font-display-face',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
    locale: 'en_US',
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#060620',
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      slogan: siteConfig.tagline,
      contactPoint: siteConfig.contactEmails.map((item) => ({
        '@type': 'ContactPoint',
        contactType: item.label,
        email: item.email,
        availableLanguage: ['English'],
      })),
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.logos.square}`,
      image: `${siteConfig.url}${siteConfig.logos.worded}`,
      email: siteConfig.email,
      description: siteConfig.description,
      areaServed: 'Worldwide',
      knowsAbout: [
        'Website development',
        'Search engine optimization',
        'Google Ads',
        'Social media marketing',
        'Content marketing',
        'Virtual assistant services',
      ],
      sameAs: (siteConfig.social as readonly SocialLink[])
        .map((item) => item.href)
        .filter((href) => href.trim().length > 0),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      url: siteConfig.url,
      publisher: { '@id': `${siteConfig.url}/#organization` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3918065067173232"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <TopBar />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <JsonLd data={siteJsonLd} />
      </body>
    </html>
  );
}
