import PageHero from '../../components/page-hero';
import { DocumentRequest } from '../../components/content-page';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Certificates & Compliance Documents | SAWP Steel', description: 'Request current product certificates and compliance documents from SAWP Steel for your specification and order.', path: '/certificates' });

export default function CertificatesPage() {
  return <main><PageHero eyebrow="Technical documents" title="Certificates & compliance." description="Request the current certificate or product documentation relevant to your specification." /><section className="section certificate-section"><div className="wrap certificate-panel"><div className="certificate-seal">SAWP<br /><span>QUALITY</span></div><div><p className="eyebrow eyebrow-dark">Document requests</p><h2>Get the current<br /><em>document set.</em></h2><p>The previous website displayed certificate images, but those certificate files are not included in this project folder. To avoid publishing outdated or unreadable certificate copies, request the current documents from the SAWP Steel team.</p><a className="button button-dark" href="mailto:info@sawpsteel.com?subject=Certificate%20request">Request certificates <span>↗</span></a></div></div></section><DocumentRequest title="Tell us which product and standard you need." /></main>;
}
