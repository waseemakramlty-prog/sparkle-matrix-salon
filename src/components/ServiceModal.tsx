import { useEffect } from 'react';
import { Clock, MessageCircle, X } from 'lucide-react';
import type { ServiceItem } from '../data/salonData';
import { buildServiceWhatsAppUrl } from '../utils/salon';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onBookService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/88 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-[920px] grid-cols-1 overflow-y-auto border border-[#D4AF77]/45 bg-[#F8F5EF] text-[#171615] md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-[#0B0B0B] text-[#F8F5EF] transition-colors hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Photography */}
        <div className="bg-[#141414] md:col-span-5">
          <img
            src={service.image}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="h-64 w-full object-cover md:h-full"
          />
        </div>

        {/* Right Detail Panel */}
        <div className="flex flex-col justify-between gap-6 p-7 md:col-span-7 md:p-10">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6A34] uppercase">
              {service.categoryLabel}
              <span aria-hidden="true" className="mx-2 text-[#8C6A34]/60">
                ·
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {service.duration}
              </span>
            </p>

            <h2
              id="service-modal-title"
              className="font-display mt-3 pr-10 text-4xl leading-[1.08] font-medium text-[#171615]"
            >
              {service.title}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#5C564E] md:text-base">
              {service.shortDesc}
            </p>

            <div className="mt-6 border-t border-[#171615]/12 pt-5">
              <h3 className="font-display text-xl font-semibold text-[#171615]">
                What This Session Includes
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5C564E]">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 text-xs text-[#8C6A34]"
                    >
                      ✦
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-[#171615]/10 bg-[#E8DFD2]/60 p-4 text-sm text-[#171615]">
              <p>
                <span className="font-semibold">Ideal for:</span>{' '}
                {service.idealFor}
              </p>
              <p className="mt-2 text-[#5C564E]">
                <span className="font-semibold text-[#171615]">
                  Consultation note:
                </span>{' '}
                {service.preparation}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onBookService(service.title)}
              className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap bg-[#D4AF77] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
            >
              Book This Service
            </button>
            <a
              href={buildServiceWhatsAppUrl(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap bg-[#0B0B0B] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#23211E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
