import PageHero from './page-hero';
import ProductDetail from './product-detail';

export default function ProductPage({ product }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: { '@type': 'Brand', name: 'SAWP Steel' },
    manufacturer: { '@type': 'Organization', name: 'SAWP Steel Limited', url: 'https://sawpsteel.com' },
    url: `https://sawpsteel.com${product.route}`,
  };
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><PageHero eyebrow="SAWP Steel products" title={product.name} description={product.description} crumbs={[{ label: 'Products', href: '/' }]} /><ProductDetail product={product} /></main>;
}
