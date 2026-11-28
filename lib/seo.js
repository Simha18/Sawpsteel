const siteUrl = 'https://sawpsteel.com';

export function createPageMetadata({ title, description, path }) {
  const url = new URL(path, siteUrl);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url, siteName: 'SAWP Steel', title, description, locale: 'en_IN' },
    twitter: { card: 'summary', title, description },
  };
}

export { siteUrl };
