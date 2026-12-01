import Link from 'next/link';
import Image from 'next/image';
import PageHero from '../../components/page-hero';
import { companyFacts, products } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'About SAWP Steel | Steel Manufacturing Since 1995', description: 'Learn about SAWP Steel Limited, its Andhra Pradesh manufacturing history, steel product operations and commitment to quality.', path: '/about' });

const timeline = [
  ['1995', 'Sri Ananda Subbaraya Wire Products was incorporated with an initial binding wire capacity of 6,000 TPA in Aganampudi, Visakhapatnam.'],
  ['2005', 'The licensed binding wire capacity was increased to 15,000 TPA.'],
  ['FY 2016', 'The company acquired industrial land at RG Peta, Vizianagaram district, and shifted the manufacturing facility.'],
  ['2017–18', 'Operations expanded into trading steel and allied products; the company adopted the SAWP Steel Limited name.'],
  ['2021–22', 'The company acquired a rebar unit in Parvada and established a wire nail facility for export markets.'],
];

export default function AboutPage() {
  return <main><PageHero eyebrow="About the company" title="Steel experience, built over time." description="A manufacturing business rooted in Andhra Pradesh, serving industrial and construction customers since 1995." />
    <section className="content-section section"><div className="wrap story-grid"><div><p className="eyebrow eyebrow-dark">Our story</p><h2>From binding wire roots<br /><em>to a broader steel business.</em></h2><div className="story-image"><Image src="/images/factory-about.jpg" alt="Industrial steel foundry equipment in operation" fill sizes="(max-width: 700px) 100vw, 45vw" /></div></div><div className="story-copy"><p>Sri Ananda Subbaraya Wire Products Pvt Ltd began manufacturing binding wire in Aganampudi, Visakhapatnam. As the business grew, it expanded its manufacturing footprint and product range. In 2018, the company changed its name to SAWP Steel Limited to support its brand and marketing development.</p><p>Today the company presents a product range that includes mild steel wire, prestressed concrete wire, galvanized wire and wire nails. Contact our team to confirm current product specifications and supply details.</p><Link className="button button-dark" href="/contact">Contact SAWP Steel <span>↗</span></Link></div></div></section>
    <section className="company-metrics company-metrics-light"><div className="wrap">{companyFacts.map(([fact, label]) => <div key={fact}><strong>{fact}</strong><span>{label}</span></div>)}</div></section>
    <section className="content-section section"><div className="wrap"><p className="eyebrow eyebrow-dark">Company milestones</p><h2>Growth through<br /><em>investment and expansion.</em></h2><div className="timeline">{timeline.map(([year, detail]) => <article key={year}><strong>{year}</strong><p>{detail}</p></article>)}</div></div></section>
    <section className="content-section section about-range"><div className="wrap"><div className="section-head"><div><p className="eyebrow eyebrow-dark">Product range</p><h2>Products for industry<br /><em>and construction.</em></h2></div><p>Choose a product to see its page, listed specifications and enquiry options.</p></div><div className="product-grid">{products.map((product) => <div className="range-row" key={product.slug}><Link href={product.route}>{product.name}<span>↗</span></Link></div>)}</div></div></section>
  </main>;
}
