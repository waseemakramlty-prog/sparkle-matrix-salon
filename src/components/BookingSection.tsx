import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  SALON_INFO,
  SERVICE_CHAPTERS,
  SERVICES,
  TIME_SLOTS,
} from '../data/salonData';
import {
  buildBookingMailtoUrl,
  buildBookingWhatsAppUrl,
  validateBookingInput,
  type BookingFormData,
} from '../utils/salon';

interface BookingSectionProps {
  selectedService: string;
  onSelectedServiceChange: (service: string) => void;
}

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

export function BookingSection({
  selectedService,
  onSelectedServiceChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayIso);
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<BookingFormData | null>(null);

  // Sync external service selection from ServicesSection / ServiceModal
  useEffect(() => {
    if (selectedService) {
      setConfirmed(null);
      setError(null);
    }
  }, [selectedService]);

  const currentData: BookingFormData = {
    name,
    phone,
    service: selectedService,
    date,
    time,
    message,
  };

  const handleConfirmSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingInput(currentData);
    if (!validation.valid) {
      setError(validation.error ?? 'Please complete all required fields.');
      setConfirmed(null);
      return;
    }
    setError(null);
    setConfirmed({ ...currentData });
  };

  const handleWhatsAppTrigger = () => {
    const validation = validateBookingInput(currentData);
    if (!validation.valid) {
      setError(validation.error ?? 'Please complete all required fields.');
      setConfirmed(null);
      return;
    }
    setError(null);
    setConfirmed({ ...currentData });
    const anchor = document.createElement('a');
    anchor.href = buildBookingWhatsAppUrl(currentData);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="booking"
      className="bg-[#F8F5EF] py-20 text-[#171615] md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Studio Details */}
        <div className="lg:col-span-5">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A34] uppercase">
            Appointment Concierge
          </p>
          <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#171615]">
            Reserve your appointment
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#5C564E]">
            Choose your preferred service, date, and time below. Confirm
            instantly over WhatsApp with our Court Road reception desk or call
            us directly for bridal and group consultations.
          </p>

          <dl className="mt-10 divide-y divide-[#171615]/12 border-t border-b border-[#171615]/12 text-sm">
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="font-medium text-[#5C564E]">Salon Hours</dt>
              <dd className="text-right font-medium text-[#171615] tabular-nums">
                Mon – Sun · {SALON_INFO.hoursTime}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="font-medium text-[#5C564E]">Primary / WhatsApp</dt>
              <dd className="text-right tabular-nums">
                <a
                  href={SALON_INFO.phonePrimaryHref}
                  className="font-semibold text-[#8C6A34] hover:underline"
                >
                  {SALON_INFO.phonePrimary}
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="font-medium text-[#5C564E]">Additional Phone</dt>
              <dd className="text-right tabular-nums">
                <a
                  href={SALON_INFO.phoneSecondaryHref}
                  className="font-medium text-[#171615] hover:text-[#8C6A34]"
                >
                  {SALON_INFO.phoneSecondary}
                </a>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 py-4">
              <dt className="font-medium text-[#5C564E]">Address</dt>
              <dd className="max-w-[24ch] text-right text-[#171615]">
                DSO Compound, Court Road, Haqikatnagar, {SALON_INFO.city}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SALON_INFO.phonePrimaryHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0B0B0B] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#23211E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(
                `Hello ${SALON_INFO.name}, I would like to enquire about an appointment.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#171615]/25 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#171615] uppercase transition-colors hover:border-[#0B0B0B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Quick WhatsApp
            </a>
          </div>
        </div>

        {/* Right Booking Form */}
        <div className="border border-[#171615]/12 bg-white p-7 md:col-span-1 lg:col-span-7 md:p-10">
          <form onSubmit={handleConfirmSubmit} noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-name"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="min-h-[46px] w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#171615] transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-phone"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Phone Number *
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  required
                  className="min-h-[46px] w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#171615] tabular-nums transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-service"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Select Service *
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => onSelectedServiceChange(e.target.value)}
                  required
                  className="min-h-[46px] w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#171615] transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                >
                  <option value="">Choose a service…</option>
                  {SERVICE_CHAPTERS.map((chapter) => (
                    <optgroup key={chapter.id} label={chapter.title}>
                      {SERVICES.filter((s) => s.category === chapter.id).map(
                        (s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        )
                      )}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-date"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Preferred Date *
                </label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  min={getTodayIso()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="min-h-[46px] w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#171615] tabular-nums transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-time"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Preferred Time *
                </label>
                <select
                  id="booking-time"
                  name="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="min-h-[46px] w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#171615] tabular-nums transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                >
                  <option value="">Select time slot…</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-message"
                  className="text-xs font-semibold tracking-[0.12em] text-[#5C564E] uppercase"
                >
                  Additional Message
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share hair length, bridal date, or any skin sensitivities…"
                  className="w-full border border-[#171615]/20 bg-[#F8F5EF] px-4 py-3 text-sm text-[#171615] transition-colors focus:border-[#D4AF77] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleWhatsAppTrigger}
                className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#D4AF77] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book via WhatsApp
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap bg-[#0B0B0B] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#23211E]"
              >
                Confirm Request
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 border border-[#9E2A2B]/35 bg-[#FDF3F2] px-4 py-3 text-sm text-[#7A1E1F]"
              >
                {error}
              </div>
            )}

            {confirmed && (
              <div
                role="status"
                data-testid="booking-confirmation"
                className="mt-5 border border-[#D4AF77] bg-[#F8F5EF] p-5 text-sm text-[#171615]"
              >
                <p className="font-semibold">
                  Appointment request ready for {confirmed.name}
                </p>
                <p className="mt-1 text-[#5C564E] tabular-nums">
                  {confirmed.service} · {confirmed.date} at {confirmed.time}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={buildBookingWhatsAppUrl(confirmed)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#D4AF77] px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
                  >
                    Send via WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={buildBookingMailtoUrl(confirmed)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-[#171615]/25 px-5 py-2 text-xs font-medium tracking-[0.12em] text-[#171615] uppercase transition-colors hover:border-[#0B0B0B]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Send via Email
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
