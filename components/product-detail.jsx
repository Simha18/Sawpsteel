import Link from 'next/link';
import { companyFacts } from '../lib/site-data';
import ProductVisual from './product-visual';

export default function ProductDetail({ product }) {
  return (
    <>
      <section className="detail-intro section"><div className="wrap detail-grid">
        <div><p className="eyebrow eyebrow-dark">Product {product.number} · {product.category}</p><h2>{product.name}</h2><p className="detail-lead">{product.detail}</p><div className="detail-actions"><Link className="button button-gold" href={`/contact?product=${encodeURIComponent(product.shortName)}`}>Request product quote <span>↗</span></Link><a className="text-link" href="tel:+919848771300">Call sales: +91 98487 71300</a></div></div>
        <ProductVisual product={product} large />
      </div></section>
      <section className="spec-section section"><div className="wrap spec-grid"><div><p className="eyebrow eyebrow-dark">Product information</p><h2>Specifications<br /><em>&amp; availability.</em></h2><p>Use these listed details as a starting point. Contact SAWP Steel to confirm current specifications, standards, order quantities and availability before placing an order.</p></div><div className="spec-table" role="table" aria-label={`${product.name} specifications`}>{product.specs.map(([label, value]) => <div className="spec-row" role="row" key={label}><strong role="rowheader">{label}</strong><span role="cell">{value}</span></div>)}</div></div></section>
      <section className="applications section"><div className="wrap"><p className="eyebrow eyebrow-dark">Typical applications</p><h2>Made for demanding<br /><em>work environments.</em></h2><div className="application-list">{product.applications.map((application, index) => <div key={application}><span>0{index + 1}</span><strong>{application}</strong></div>)}</div><p className="application-disclaimer">Applications shown are general product-use categories. Confirm the correct specification for your own application with your technical team.</p></div></section>
      <section className="product-proof section"><div className="wrap proof-grid"><div><p className="eyebrow">Manufacturing experience</p><h2>Steel products backed<br />by a focused team.</h2><p>SAWP Steel has operated in steel and wire manufacturing since 1995. Contact us for current test documents and the specification relevant to your purchase.</p><Link className="text-link" href="/capabilities">View laboratory capabilities <span>↗</span></Link></div><div className="proof-facts">{companyFacts.slice(0, 3).map(([fact, label]) => <div key={fact}><strong>{fact}</strong><span>{label}</span></div>)}</div></div></section>
      <section className="cta-band"><div className="wrap cta-inner"><div><p className="eyebrow">Need {product.shortName}?</p><h2>Send us your<br />specification.</h2></div><Link className="button button-gold" href={`/contact?product=${encodeURIComponent(product.shortName)}`}>Ask for a quotation <span>↗</span></Link></div></section>
    </>
  );
}
