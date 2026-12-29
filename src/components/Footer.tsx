import { STORE_INFO, buildWhatsAppUrl } from '../data/storeConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {STORE_INFO.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Your trusted neighborhood mobile phone and accessories store near Dervan Fata,
              Sawarde. Serving Ratnagiri district customers with genuine products and polite support
              for over 26 years.
            </p>
            <p className="mt-4 text-sm text-slate-400">
              {STORE_INFO.hoursFull}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-slate-400 transition-colors hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-slate-400 transition-colors hover:text-white">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={STORE_INFO.phoneHref}
                  className="transition-colors hover:text-white tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Swara Enterprises, I would like to enquire about your products and services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram ({STORE_INFO.instagramHandle})
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                Near Riwaj Hotel, Dervan Fata, Sawarde, Ratnagiri – 415606
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {STORE_INFO.name}, Sawarde. All rights reserved.</p>
          <p>Prices shown are indicative; confirm latest offers in store or on WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
