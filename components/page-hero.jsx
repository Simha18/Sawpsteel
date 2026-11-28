import Link from 'next/link';

export default function PageHero({ eyebrow = 'SAWP Steel', title, description, crumbs = [] }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map((crumb) => <span key={crumb.label}>{' / '}<Link href={crumb.href}>{crumb.label}</Link></span>)}</nav>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>
    </section>
  );
}
