import './globals.css';
import './blue-theme.css';
import './contact-actions.css';
import SiteShell from '../components/site-shell';

const siteUrl = 'https://sawpsteel.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SAWP Steel | Steel Wire Products & Wire Nails',
    template: '%s | SAWP Steel',
  },
  description:
    'SAWP Steel manufactures and supplies MS binding and gauge wire, prestressed concrete wire, galvanized wires and wire nails for distributors, manufacturers and construction buyers.',
  applicationName: 'SAWP Steel',
  keywords: [
    'steel wire manufacturer India',
    'binding wire manufacturer',
    'MS wire supplier',
    'prestressed concrete wire',
    'galvanized wire supplier',
    'wire nails manufacturer',
    'steel products Andhra Pradesh',
    'Visakhapatnam steel manufacturer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'SAWP Steel',
    title: 'SAWP Steel | Steel Wire Products & Wire Nails',
    description:
      'Steel wire products for industry and construction. Talk to SAWP Steel about MS wire, PC wire, galvanized wires and wire nails.',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAWP Steel | Steel Wire Products & Wire Nails',
    description:
      'Steel wire products for industry and construction. Contact SAWP Steel for product specifications and quotations.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
