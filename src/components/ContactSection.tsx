import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/storeConfig';
import { ScrollReveal } from './ScrollReveal';

interface SavedEnquiry {
  name: string;
  phone: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'swara_last_enquiry';

const TOPICS = [
  'New Smartphone Enquiry',
  'Old Phone Exchange Quote',
  'Pre-Order Upcoming Model',
  'Accessories / Screen Guard',
  'Repair & Installation Help',
];

function loadSavedEnquiry(): SavedEnquiry | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedEnquiry) : null;
  } catch {
    return null;
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(() => loadSavedEnquiry());

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '').trim();

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError(null);
    const entry: SavedEnquiry = {
      name: cleanName,
      phone: cleanPhone,
      topic,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors cleanly
    }

    setSubmitted(entry);
    setName('');
    setPhone('');
    setMessage('');
  }

  function buildFormWhatsAppUrl(entry: SavedEnquiry): string {
    const note = entry.message ? `\nNote: ${entry.message}` : '';
    return buildWhatsAppUrl(
      `Hello Swara Enterprises, please call me back.\nName: ${entry.name}\nPhone: ${entry.phone}\nEnquiry: ${entry.topic}${note}`
    );
  }

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Visit or Reach Out</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Find Us at Dervan Fata, Sawarde
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Drop in near Riwaj Hotel to compare smartphones in person, or leave your number for a
              quick callback.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Map + Store Info */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <iframe
                title="Swara Enterprises location map at Dervan Fata, Sawarde"
                src={STORE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full border-0 sm:h-[340px]"
              />
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-[#FAFAF9] p-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-950">Store Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {STORE_INFO.addressLine1}
                    <br />
                    {STORE_INFO.addressLine2}
                    <br />
                    {STORE_INFO.addressLine3}
                  </p>
                  <a
                    href={STORE_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-950">Opening Hours</h3>
                    <p className="mt-1 text-sm text-slate-600 tabular-nums">
                      {STORE_INFO.hoursFull}
                    </p>
                    <p className="text-xs text-slate-500">Open all 7 days</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-950">Phone &amp; WhatsApp</h3>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-1 block text-sm font-medium text-slate-900 hover:text-blue-700 tabular-nums"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-950">Instagram</h3>
                    <a
                      href={STORE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-medium text-slate-700 hover:text-blue-700 hover:underline underline-offset-4"
                    >
                      {STORE_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Callback / Enquiry Form */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#FAFAF9] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
                Request a Callback
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Share what you are looking for. We respond quickly during store hours or continue
                directly on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-1 flex-col gap-4">
                <div>
                  <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-800">
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Patil"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-800">
                    Mobile Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-topic" className="block text-sm font-medium text-slate-800">
                    How can we help?
                  </label>
                  <select
                    id="enquiry-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-note" className="block text-sm font-medium text-slate-800">
                    Model or Message <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <textarea
                    id="enquiry-note"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Looking for Samsung A16 5G or want to exchange Redmi Note 11"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Save Callback Request
                </button>
              </form>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-semibold">Request saved for {submitted.name}</p>
                      <p className="mt-0.5 text-xs text-emerald-900/80">
                        {submitted.topic} · {submitted.phone} · {submitted.submittedAt}
                      </p>
                      <a
                        href={buildFormWhatsAppUrl(submitted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-green-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-green-800"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Immediately on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
