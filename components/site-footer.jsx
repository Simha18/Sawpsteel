import Link from 'next/link';
import { companyAddress, siteNavigation } from '../lib/site-data';
import BrandLogo from './brand-logo';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-company"><BrandLogo footer /><p>Steel wire products for industry<br />and construction.</p></div>
        <div className="footer-col"><strong>Company</strong>{siteNavigation.about.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        <div className="footer-col"><strong>Products</strong>{siteNavigation.products.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        <div className="footer-col"><strong>Resources</strong>{siteNavigation.resources.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        <div className="footer-col footer-contact"><strong>Sales enquiries</strong><a href="mailto:info@sawpsteel.com">info@sawpsteel.com</a><a href="tel:+919848771300">+91 98487 71300</a><a href="tel:+918912752399">0891 - 2752399</a><small>{companyAddress}</small></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} SAWP Steel Limited</span><span>Visakhapatnam · Andhra Pradesh · India</span></div>
    </footer>
  );
}
