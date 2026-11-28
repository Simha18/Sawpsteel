import PageHero from '../../components/page-hero';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Management | SAWP Steel Leadership', description: 'Meet the leadership team of SAWP Steel Limited and learn about their experience in manufacturing, steel and business operations.', path: '/management' });

const directors = [
  { name: 'B. Rajesh', role: 'Managing Director', bio: 'Mr. Rajesh holds an MBA from Nagarjuna University and brings more than 30 years of experience in manufacturing, supply chain management and treasury operations. He oversees the company’s overall management and operations.' },
  { name: 'Y. Avinash', role: 'Director', bio: 'Mr. Avinash Yamdagni has served as a director since 2018. His experience spans executive and administrative roles across the iron and steel and electronics industries, with a focus on supporting business expansion.' },
  { name: 'Bandi Suchitra', role: 'Director', bio: 'Mrs. Suchitra joined the board in 2021. She holds a master’s degree in computers and supports the company’s growth and development activities, including its international market plans.' },
];

export default function ManagementPage() {
  return <main><PageHero eyebrow="Leadership" title="Experience that guides the business." description="SAWP Steel is led by a team with backgrounds in manufacturing, operations and business development." /><section className="section management-section"><div className="wrap"><div className="management-grid">{directors.map((director, index) => <article className="leader-card" key={director.name}><div className="leader-monogram">{director.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><span className="leader-number">0{index + 1}</span><p className="eyebrow eyebrow-dark">{director.role}</p><h2>{director.name}</h2><p>{director.bio}</p></article>)}</div></div></section><section className="cta-band"><div className="wrap cta-inner"><div><p className="eyebrow">Connect with SAWP Steel</p><h2>Let’s discuss your<br />business requirement.</h2></div><a className="button button-gold" href="mailto:info@sawpsteel.com">Contact our team <span>↗</span></a></div></section></main>;
}
