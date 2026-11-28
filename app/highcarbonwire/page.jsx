import ProductPage from '../../components/product-page';
import { products } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

const product = products.find((item) => item.slug === 'highcarbonwire');
export const metadata = createPageMetadata({ title: 'Prestressed Concrete Wire & PC Strand | SAWP Steel', description: 'SAWP Steel high-carbon PC wire products include indented wire and three-ply PC strand wire. Review listed applications and request current specifications.', path: product.route });
export default function Page() { return <ProductPage product={product} />; }
