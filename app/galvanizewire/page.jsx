import ProductPage from '../../components/product-page';
import { products } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

const product = products.find((item) => item.slug === 'galvanizewire');
export const metadata = createPageMetadata({ title: 'Galvanized Wire Supplier in India | SAWP Steel', description: 'SAWP Steel lists commercial-grade galvanized wire in several diameters. Contact sales to confirm current coating details, specifications and availability.', path: product.route });
export default function Page() { return <ProductPage product={product} />; }
