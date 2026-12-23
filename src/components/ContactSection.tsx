import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import {
  buildContactMailtoUrl,
  buildContactWhatsAppUrl,
  validateContactInput,
  type ContactFormData,
} from '../utils/salon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactFormData | null>(null);

  const formData: ContactFormData = { name, contact, subject, message };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactInput(formData);
    if (!validation.valid) {
      setError(validation.error ?? 'Please complete all required fields.');
      setSubmitted(null);
      return;
    }
    setError(null);
    setSubmitted({ ...formData });
  };

  const handleWhatsApp = () => {
    const validation = validateContactInput(formData);
    if (!validation.valid) {
      setError(validation.error ?? 'Please complete all required fields.');
      setSubmitted(null);
      return;
    }
    setError(null);
    setSubmitted({ ...formData });
    const anchor = document.createElement('a');
    anchor.href = buildContactWhatsAppUrl(formData);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="bg-[#0B0B0B] py-20 text-[#F8F5EF] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#D4AF77] uppercase">
            Visit Our Studio
          </p>
          <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#F8F5EF]">
            {SALON_INFO.name} — {SALON_INFO.city}
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#B8B0A4]">
            Visit us at DSO Compound on Court Road in Haqikatnagar, or send a
            direct enquiry to our reception desk.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Verified Address & Embedded Google Map */}
          <div className="flex flex-col justify-between gap-8 border border-[#D4AF77]/20 bg-[#141414] p-7 md:p-9 lg:col-span-6">
            <dl className="divide-y divide-[#F8F5EF]/10 text-sm">
              <div className="pb-5">
                <dt className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                  Address
                </dt>
                <dd className="mt-2 leading-relaxed text-[#F8F5EF]">
                  {SALON_INFO.addressLine1},
                  <br />
                  {SALON_INFO.addressLine2}
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[#F8F5EF] tabular-nums">
                  <a
                    href={SALON_INFO.phonePrimaryHref}
                    className="transition-colors hover:text-[#D4AF77]"
                  >
                    {SALON_INFO.phonePrimary}
                  </a>
                  <span aria-hidden="true" className="text-[#D4AF77]/50">
                    ·
                  </span>
                  <a
                    href={SALON_INFO.phoneSecondaryHref}
                    className="transition-colors hover:text-[#D4AF77]"
                  >
                    {SALON_INFO.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="text-[#F8F5EF] transition-colors hover:text-[#D4AF77]"
                  >
                    {SALON_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="pt-5">
                <dt className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                  Business Hours
                </dt>
                <dd className="mt-2 text-[#F8F5EF] tabular-nums">
                  {SALON_INFO.hoursDays} · {SALON_INFO.hoursTime}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 bg-[#D4AF77] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={SALON_INFO.phonePrimaryHref}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 border border-[#F8F5EF]/25 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${SALON_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 border border-[#F8F5EF]/25 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            <div className="h-[260px] w-full overflow-hidden border border-[#D4AF77]/25 bg-[#0B0B0B]">
              <iframe
                title="Sparkle Matrix Salon Google Map — Court Road, Saharanpur"
                src={SALON_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[25%] contrast-[1.04]"
              />
            </div>
          </div>

          {/* Right Direct Enquiry Form */}
          <div className="flex flex-col justify-between border border-[#D4AF77]/20 bg-[#141414] p-7 md:p-9 lg:col-span-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                Direct Enquiry
              </p>
              <h3 className="font-display mt-2 text-3xl font-medium text-[#F8F5EF]">
                Send a message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B0A4]">
                Questions about bridal bookings, hair smoothing, or group
                appointments? Share your note below and our team will respond
                promptly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium tracking-[0.12em] text-[#E5C99B] uppercase"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      className="min-h-[46px] w-full border border-[#D4AF77]/25 bg-[#0B0B0B] px-4 py-2.5 text-sm text-[#F8F5EF] placeholder:text-[#B8B0A4]/50 focus:border-[#D4AF77] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-info"
                      className="text-xs font-medium tracking-[0.12em] text-[#E5C99B] uppercase"
                    >
                      Phone / Email *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX or email"
                      required
                      className="min-h-[46px] w-full border border-[#D4AF77]/25 bg-[#0B0B0B] px-4 py-2.5 text-sm text-[#F8F5EF] placeholder:text-[#B8B0A4]/50 focus:border-[#D4AF77] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-medium tracking-[0.12em] text-[#E5C99B] uppercase"
                  >
                    Enquiry Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Bridal Package, Keratin Consultation, Grooming"
                    className="min-h-[46px] w-full border border-[#D4AF77]/25 bg-[#0B0B0B] px-4 py-2.5 text-sm text-[#F8F5EF] placeholder:text-[#B8B0A4]/50 focus:border-[#D4AF77] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium tracking-[0.12em] text-[#E5C99B] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    required
                    className="w-full border border-[#D4AF77]/25 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F8F5EF] placeholder:text-[#B8B0A4]/50 focus:border-[#D4AF77] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap bg-[#D4AF77] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-[#F8F5EF]/30 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send via WhatsApp
                  </button>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="border border-[#D97777]/50 bg-[#2A1616] px-4 py-3 text-sm text-[#F5C2C2]"
                  >
                    {error}
                  </div>
                )}

                {submitted && (
                  <div
                    role="status"
                    data-testid="contact-confirmation"
                    className="border border-[#D4AF77]/50 bg-[#0B0B0B] p-5 text-sm text-[#F8F5EF]"
                  >
                    <p className="font-semibold text-[#E5C99B]">
                      Thank you, {submitted.name}. Your message is ready.
                    </p>
                    <p className="mt-1 text-[#B8B0A4]">
                      Dispatch directly via WhatsApp or your preferred email
                      application:
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={buildContactWhatsAppUrl(submitted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#D4AF77] px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#0B0B0B] uppercase"
                      >
                        WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={buildContactMailtoUrl(submitted)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-[#F8F5EF]/30 px-5 py-2 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Email
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
