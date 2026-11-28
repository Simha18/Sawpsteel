import PageHero from '../../components/page-hero';
import { ContentSection } from '../../components/content-page';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Product Brochure | SAWP Steel', description: 'Access the SAWP Steel product brochure for company and product information. Contact sales to confirm the latest specifications.', path: '/brochure' });

const brochureUrl = 'https://www.sawpsteel.com/assets/swap-boucher.pdf';

export default function BrochurePage() {
  return <main><PageHero eyebrow="Product resources" title="SAWP Steel product brochure." description="Review the current brochure for an overview of SAWP Steel products and company information." /><ContentSection title="Product overview for your team."><div className="brochure-panel"><div className="brochure-cover"><span>SAWP</span><strong>STEEL<br />LIMITED</strong><i>WIRE PRODUCTS<br />FOR INDUSTRY</i><b>1995 —</b></div><div className="brochure-copy"><p>The brochure link below opens the brochure currently published on the SAWP Steel website. Product specifications and availability can change, so confirm the latest details with the sales team before quoting or ordering.</p><a className="button button-dark" href={brochureUrl} target="_blank" rel="noreferrer">Open brochure PDF <span>↗</span></a><p className="form-foot">PDF · Opens in a new tab</p></div></div></ContentSection></main>;
}
