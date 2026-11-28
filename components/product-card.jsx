import Link from 'next/link';
import ProductVisual from './product-visual';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link href={product.route} aria-label={`View ${product.name}`}><ProductVisual product={product} /></Link>
      <div className="product-info"><p className="product-kicker">{product.category}</p><h3><Link href={product.route}>{product.name}</Link></h3><p>{product.description}</p><div className="product-card-actions"><Link className="card-link" href={product.route}>View product details <span aria-hidden="true">↗</span></Link><Link className="card-quote" href={`/contact?product=${encodeURIComponent(product.shortName)}`}>Request quote</Link></div></div>
    </article>
  );
}
