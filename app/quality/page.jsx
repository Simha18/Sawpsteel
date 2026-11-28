import Link from 'next/link';
import PageHero from '../../components/page-hero';
import { ContentSection } from '../../components/content-page';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Quality Policy | SAWP Steel', description: 'Read SAWP Steel’s quality policy and approach to product consistency, employee training and continuous improvement.', path: '/quality' });

export default function QualityPage() {
  return <main><PageHero eyebrow="Quality" title="A commitment to quality at every step." description="Quality at SAWP Steel is supported by product checks, trained teams and continuous improvement." /><ContentSection title={<>Quality policy<br /><em>at SAWP Steel.</em></>}><div className="policy-copy"><p>At SAWP Steel Limited, our commitment is to deliver products that meet customer expectations for quality and performance. We work to maintain product standards and protect the company’s reputation in the industry.</p><p>Our team identifies areas for improvement and uses available resources to implement corrective actions. Employee training and education help each team member understand company objectives and contribute to quality outcomes.</p><p>Product standards and requirements can vary by application. Buyers should share their technical specifications with our team and confirm relevant standards and documentation for each order.</p></div><div className="policy-actions"><Link href="/capabilities" className="resource-link">Explore laboratory capabilities <span>↗</span></Link><Link href="/certificates" className="resource-link">View certificate information <span>↗</span></Link></div></ContentSection></main>;
}
