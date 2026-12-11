import SiteHeader from './site-header';
import SiteFooter from './site-footer';
import WhatsAppButton from './whatsapp-button';
import BusinessIntroButton from './business-intro-button';

export default function SiteShell({ children }) {
  return <><SiteHeader />{children}<SiteFooter /><BusinessIntroButton /><WhatsAppButton /></>;
}
