import ProductPage from '../../components/product-page';
import { products } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

const product = products.find((item) => item.slug === 'nails');
export const metadata = createPageMetadata({ title: 'Wire Nails Manufacturer & Supplier | SAWP Steel', description: 'Explore SAWP Steel coiled, plastic-collated and screw nail categories. Request current sizes, finishes, packing and export details.', path: product.route });
export default function Page() { return <ProductPage product={product} />; }
