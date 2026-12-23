import { ArrowUpRight } from 'lucide-react';
import {
  SALON_INFO,
  SERVICE_CHAPTERS,
  type ServiceCategory,
} from '../data/salonData';

interface FooterProps {
  onJumpCategory: (category: ServiceCategory) => void;
}

export function Footer({ onJumpCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4AF77]/20 bg-[#070707] py-16 text-[#F8F5EF]">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F8F5EF]/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="#hero"
              className="font-display text-3xl font-semibold tracking-[0.06em] text-[#F8F5EF]"
            >
              {SALON_INFO.shortName}
            </a>
            <p className="mt-1 text-xs tracking-[0.2em] text-[#D4AF77] uppercase">
              Salon · {SALON_INFO.city}
            </p>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-[#B8B0A4]">
              Professional unisex hair, bridal makeup, skincare, and grooming
              studio on Court Road, Saharanpur. Rated {SALON_INFO.googleRating}★
              across {SALON_INFO.googleReviewCountApprox} Google reviews.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-xl font-medium text-[#D4AF77]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B0A4]">
              <li>
                <a href="#about" className="transition-colors hover:text-[#D4AF77]">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  Google Reviews
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Service Chapters */}
          <div>
            <h3 className="font-display text-xl font-medium text-[#D4AF77]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B0A4]">
              {SERVICE_CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href="#services"
                    onClick={() => onJumpCategory(chapter.id)}
                    className="transition-colors hover:text-[#D4AF77]"
                  >
                    {chapter.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div>
            <h3 className="font-display text-xl font-medium text-[#D4AF77]">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#B8B0A4]">
              <li>
                {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
              </li>
              <li className="tabular-nums">
                <a
                  href={SALON_INFO.phonePrimaryHref}
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  {SALON_INFO.phonePrimary}
                </a>
                <span aria-hidden="true" className="mx-2 text-[#D4AF77]/50">
                  ·
                </span>
                <a
                  href={SALON_INFO.phoneSecondaryHref}
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  {SALON_INFO.phoneSecondary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="transition-colors hover:text-[#D4AF77]"
                >
                  {SALON_INFO.email}
                </a>
              </li>
              <li className="tabular-nums">
                {SALON_INFO.hoursDays} · {SALON_INFO.hoursTime}
              </li>
              <li className="flex flex-wrap gap-4 pt-1">
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D4AF77] hover:text-[#E5C99B]"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SALON_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D4AF77] hover:text-[#E5C99B]"
                >
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-[#B8B0A4] sm:flex-row sm:items-center">
          <p>
            © <span className="tabular-nums">{year}</span> {SALON_INFO.name},{' '}
            {SALON_INFO.city}. All rights reserved.
          </p>
          <p>Unisex Hair, Bridal Makeup, Skin &amp; Grooming Destination</p>
        </div>
      </div>
    </footer>
  );
}
