import SiteHeader from './site-header';
import SiteFooter from './site-footer';
import WhatsAppButton from './whatsapp-button';

export default function SiteShell({ children }) {
  return <><SiteHeader />{children}<SiteFooter /><WhatsAppButton /></>;
}
