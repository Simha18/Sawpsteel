import PageHero from '../../components/page-hero';
import QuoteForm from '../../components/quote-form';
import { companyAddress } from '../../lib/site-data';
import { createPageMetadata } from '../../lib/seo';

export const metadata = createPageMetadata({ title: 'Contact SAWP Steel | Request a Product Quote', description: 'Contact SAWP Steel sales for MS wire, prestressed concrete wire, galvanized wire and wire nail enquiries. Call or request a quotation online.', path: '/contact' });

export default function ContactPage() {
  return <main><PageHero eyebrow="Contact sales" title="Let’s talk about your requirement." description="Send your product, size and quantity details. Our team will follow up to discuss availability and next steps." /><section className="contact section"><div className="wrap contact-grid"><div className="contact-copy"><p className="eyebrow eyebrow-dark">Sales contact</p><h2>Reach our<br /><em>sales team.</em></h2><p>For product availability, technical details or a quotation, contact us directly or send an enquiry using the form.</p><div className="contact-method"><span className="contact-icon">↗</span><span><small>Email our team</small><a href="mailto:info@sawpsteel.com">info@sawpsteel.com</a></span></div><div className="contact-method"><span className="contact-icon">☎</span><span><small>Call sales</small><a href="tel:+919848771300">+91 98487 71300</a><a href="tel:+918912752399">0891 - 2752399</a></span></div><div className="contact-address"><small>Registered office and factory</small><p>{companyAddress}</p></div><a className="resource-link" href={`https://maps.google.com/?q=${encodeURIComponent(companyAddress)}`} target="_blank" rel="noreferrer">Open address in Google Maps <span>↗</span></a></div><QuoteForm /></div></section></main>;
}
