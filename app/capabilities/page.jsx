import PageHero from '../../components/page-hero';
import { ContentSection, DocumentRequest } from '../../components/content-page';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Laboratory & Testing Capabilities | SAWP Steel', description: 'Learn about SAWP Steel laboratory capabilities, including chemical and mechanical testing equipment and spectrometric material verification.', path: '/capabilities' });

const equipment = [
  ['Universal Testing Machine', 'Mechanical testing support for evaluating wire product properties.'],
  ['Relaxation Testing Machine', 'Testing capability listed for relaxation evaluation.'],
  ['Spectrometer', 'Spectrometric analysis used to verify material composition.'],
  ['Bending Test Equipment', 'Equipment for conducting bending tests.'],
  ['Chemical Laboratory', 'Facilities for chemical testing and material checks.'],
];

export default function CapabilitiesPage() {
  return <main><PageHero eyebrow="Manufacturing & quality" title="Testing capability to support product requirements." description="SAWP Steel describes chemical, mechanical and spectrometric testing capability in its quality control laboratory." /><ContentSection title={<>Laboratory capabilities<br /><em>&amp; equipment.</em></>}><p className="content-lead">The company’s quality control laboratory supports chemical and mechanical tests, along with spectrometric analysis for material composition verification. Ask the team which tests and documents apply to your product and order.</p><div className="equipment-grid">{equipment.map(([name, description], index) => <article key={name}><span className="equipment-index">0{index + 1}</span><div className="equipment-symbol">{['↔', '◉', '⌁', '∠', '⌬'][index]}</div><h3>{name}</h3><p>{description}</p></article>)}</div></ContentSection><DocumentRequest title="Need test documentation for a specific product?" /></main>;
}
