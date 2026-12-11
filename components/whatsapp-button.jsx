const whatsappMessage =
  'Hello SAWP Steel, I visited your website and would like to know more about your products. Please share more details.';

const whatsappUrl = `https://wa.me/919848771300?text=${encodeURIComponent(whatsappMessage)}`;

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAWP Steel on WhatsApp"
      title="Chat with SAWP Steel on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 2.8A13.05 13.05 0 0 0 4.8 22.56L3 29l6.59-1.73A13.04 13.04 0 1 0 16 2.8Z" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.18 9.44c-.35-.78-.73-.8-1.07-.81h-.91c-.32 0-.84.12-1.28.6-.44.48-1.68 1.64-1.68 4s1.72 4.64 1.96 4.96c.24.32 3.32 5.32 8.2 7.24 4.05 1.59 4.88 1.27 5.76 1.19.88-.08 2.84-1.16 3.24-2.28.4-1.12.4-2.08.28-2.28-.12-.2-.44-.32-.92-.56-.48-.24-2.84-1.4-3.28-1.56-.44-.16-.76-.24-1.08.24-.32.48-1.24 1.56-1.52 1.88-.28.32-.56.36-1.04.12-.48-.24-2.02-.74-3.85-2.36-1.42-1.27-2.38-2.84-2.66-3.32-.28-.48-.03-.74.21-.98.21-.21.48-.56.72-.84.24-.28.32-.48.48-.8.16-.32.08-.6-.04-.84-.12-.24-1.08-2.64-1.52-3.6Z" fill="currentColor" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
