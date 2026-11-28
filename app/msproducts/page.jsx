import ProductPage from '../../components/product-page';
import { products } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

const product = products.find((item) => item.slug === 'msproducts');
export const metadata = createPageMetadata({ title: 'MS Binding & Gauge Wire Manufacturer | SAWP Steel', description: 'Explore SAWP Steel MS binding wire and gauge wire sizes, applications and listed production capacity. Request specifications and a quotation.', path: product.route });
export default function Page() { return <ProductPage product={product} />; }
