import PageHero from '../../components/page-hero';
import { ContentSection } from '../../components/content-page';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Corporate Social Responsibility | SAWP Steel', description: 'Read about the VPL Group community initiatives described by SAWP Steel, including education, healthcare, village connectivity and relief support.', path: '/csr' });

const initiatives = [
  ['Education & sport', 'The group describes support for schools and sports facilities serving communities in the Visakhapatnam region.'],
  ['Health & wellbeing', 'Community initiatives include medical facilities, free medical services for rural communities and artificial limb support.'],
  ['Community infrastructure', 'The group reports investments in village connectivity, roads and spiritual infrastructure.'],
  ['Relief & partnerships', 'During the COVID-19 pandemic, the group provided essential supplies. It also describes partnerships with charitable organizations for community development.'],
];

export default function CSRPage() {
  return <main><PageHero eyebrow="Community" title="Business growth with community in mind." description="VPL Group, the parent group of SAWP Steel Limited, describes a range of community initiatives across the region." /><ContentSection title="Supporting communities around us."><p className="content-lead">The VPL Group reports community work across education, healthcare, infrastructure and relief efforts. These initiatives reflect a long-term presence in communities around Visakhapatnam.</p><div className="initiative-grid">{initiatives.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></ContentSection></main>;
}
