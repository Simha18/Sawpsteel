import Link from 'next/link';

export function ContentSection({ title, children, className = '' }) {
  return <section className={`content-section section ${className}`}><div className="wrap"><h2>{title}</h2>{children}</div></section>;
}

export function ResourceLink({ href, children }) {
  return <Link className="resource-link" href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function DocumentRequest({ title = 'Need a certificate or technical document?' }) {
  return <section className="document-request"><div><p className="eyebrow">Technical documentation</p><h2>{title}</h2><p>Contact our team with the product and document you need.</p></div><a className="button button-gold" href="mailto:info@sawpsteel.com?subject=Technical%20document%20request">Request documents <span>↗</span></a></section>;
}
