import type { Metadata } from 'next';
import './globals.css';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import JsonLd from '../components/JsonLd';
import { brandName, brandTagline, config, orgJsonLd, siteUrl } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brandName} | ${brandTagline}`,
    template: `%s | ${brandName}`,
  },
  description: config.brand.description,
  openGraph: {
    description: config.brand.description,
    images: [
      {
        alt: `${brandName} social preview`,
        height: 1120,
        url: '/docs/social-preview.png',
        width: 2240,
      },
    ],
    locale: 'zh_CN',
    siteName: brandName,
    title: `${brandName} | ${brandTagline}`,
    type: 'website',
    url: siteUrl,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <JsonLd data={orgJsonLd()} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
