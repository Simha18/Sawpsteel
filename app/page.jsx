import Link from 'next/link';
import ProductCard from '../components/product-card';
import { companyFacts, products } from '../lib/site-data';
import { createPageMetadata, siteUrl } from '../lib/seo';

export const metadata = createPageMetadata({
  title: 'Steel Wire Manufacturer in India | SAWP Steel',
  description: 'Explore MS binding and gauge wire, prestressed concrete wire, galvanized wire and wire nails from SAWP Steel. Contact our sales team for specifications and quotations.',
  path: '/',
});

const companySchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SAWP Steel Limited',
  alternateName: 'Sri Ananda Subbaraya Wire Products',
  url: siteUrl,
  email: 'info@sawpsteel.com',
  telephone: '+91-98487-71300',
  address: { '@type': 'PostalAddress', streetAddress: 'Sy No: 88/2, Relligawaramma Peta, L. Kota Mandal', addressLocality: 'Vizianagaram District', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
  areaServed: ['India', 'International'],
  knowsAbout: ['Mild steel wire', 'Prestressed concrete wire', 'Galvanized wire', 'Wire nails'],
};

export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema) }} />
    <main>
      <section className="hero" id="home"><div className="hero-grid" /><div className="wrap hero-content">
        <div className="hero-copy"><p className="eyebrow"><span /> Steel wire products · Visakhapatnam, India</p><h1>Built for strength.<br /><em>Made to perform.</em></h1><p className="hero-lead">Dependable wire products for manufacturers, distributors and construction projects. Tell us what you need and our team will help you find the right fit.</p><div className="hero-actions"><Link className="button button-gold" href="/contact">Talk to our sales team <span>↗</span></Link><Link className="text-link" href="#products">Explore products <span>↓</span></Link></div><div className="hero-proof"><span className="proof-icon">✳</span><span><strong>Since 1995</strong><small>Steel manufacturing experience</small></span><i /><span><strong>Made in Andhra Pradesh</strong><small>Serving domestic and export buyers</small></span></div></div>
        <div className="hero-art" aria-label="Abstract illustration of steel wire coils" role="img"><div className="art-glow" /><div className="coil coil-back">{[1, 2, 3, 4, 5, 6].map((coil) => <b key={coil} />)}</div><div className="coil coil-front">{[1, 2, 3, 4, 5, 6].map((coil) => <b key={coil} />)}</div><div className="art-tag"><span className="tag-dot" /><span><small>SAWP STEEL</small><strong>Ready for your next build.</strong></span></div><span className="art-coordinate">17° 41′ N &nbsp; 83° 13′ E</span></div>
      </div><div className="hero-bottom"><div className="wrap"><span>Reliable material</span><b>×</b><span>Consistent supply</span><b>×</b><span>Responsive sales support</span></div></div></section>

      <section className="products section" id="products"><div className="wrap"><div className="section-head"><div><p className="eyebrow eyebrow-dark">Our products</p><h2>Steel solutions for<br /><em>real-world work.</em></h2></div><p>Explore our core product range. Share your application, size and order requirement with our team for availability and a quotation.</p></div><div className="product-grid">{products.map((product) => <ProductCard product={product} key={product.slug} />)}</div><div className="spec-note"><span className="note-mark">i</span><p>Need a particular size, grade or finish? Specifications and availability can vary by product. <Link href="/contact">Ask our team</Link> to confirm your requirement.</p></div></div></section>

      <section className="about section" id="about"><div className="wrap about-grid"><div className="about-visual" aria-hidden="true"><div className="about-block block-one" /><div className="about-block block-two" /><div className="about-stamp"><strong>1995</strong><span>Established</span></div><span className="about-caption">Engineering materials.<br />Supporting industry.</span></div><div className="about-copy"><p className="eyebrow">About SAWP Steel</p><h2>Rooted in experience.<br /><em>Focused on what’s next.</em></h2><p>Sri Ananda Subbaraya Wire Products began in 1995 with binding wire manufacturing in Andhra Pradesh. Today, SAWP Steel serves customers across steel and wire product categories, backed by manufacturing experience and a commitment to quality.</p><p>We work with distributors, manufacturers and construction buyers to understand their specifications and support their sourcing requirements.</p><Link href="/about" className="button button-outline">Our company story <span>↗</span></Link></div></div></section>

      <section className="quality section" id="quality"><div className="wrap quality-inner"><div><p className="eyebrow">Quality &amp; capability</p><h2>Confidence in every<br /><em>specification.</em></h2><p>Our quality team uses laboratory testing and material verification to support product consistency. Share your technical requirements and ask about applicable standards, test documentation and certifications.</p><Link className="text-link" href="/capabilities">Explore our capabilities <span>↗</span></Link></div><div className="quality-list"><div><span>01</span><strong>Material verification</strong><small>Composition checks to support specified requirements</small><b>↗</b></div><div><span>02</span><strong>Mechanical testing</strong><small>Testing equipment for product performance checks</small><b>↗</b></div><div><span>03</span><strong>Application-led support</strong><small>Discuss use case, dimensions and documentation needs</small><b>↗</b></div></div></div></section>

      <section className="company-metrics"><div className="wrap">{companyFacts.map(([fact, label]) => <div key={fact}><strong>{fact}</strong><span>{label}</span></div>)}</div></section>
      <section className="cta-band"><div className="wrap cta-inner"><div><p className="eyebrow">Let’s get to work</p><h2>Have a requirement<br />to source?</h2></div><Link className="button button-gold" href="/contact">Request a quotation <span>↗</span></Link></div></section>
    </main>
  </>;
}
