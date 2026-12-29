import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/storeConfig';

/**
 * Compact floating WhatsApp CTA anchored at bottom right so customers can
 * reach Swara Enterprises from any scroll position without crowding mobile viewports.
 */
export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello Swara Enterprises, I visited your website and would like to enquire about a phone or accessory.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Swara Enterprises on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-green-700 px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 ease-out hover:scale-[1.03] hover:bg-green-800 sm:right-6 sm:bottom-6 sm:h-13 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
