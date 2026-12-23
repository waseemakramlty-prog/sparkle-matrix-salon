import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0B0B0B] pt-24 pb-12 md:pt-32 md:pb-16"
    >
      {/* Full-bleed luxury salon interior backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={SALON_IMAGES.hero}
            alt="Sparkle Matrix Salon luxury interior with dark leather styling chairs and backlit arched mirrors"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="animate-hero-pan h-full w-full object-cover object-center brightness-[0.55] contrast-[1.06]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#1B1814] via-[#0B0B0B] to-[#0B0B0B]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/88 via-[#0B0B0B]/58 to-[#0B0B0B]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/20 to-[#0B0B0B]/60"
        />
      </div>

      {/* Main editorial focal copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium tracking-[0.2em] text-[#E5C99B] uppercase">
            {SALON_INFO.name}
            <span aria-hidden="true" className="mx-3 text-[#D4AF77]/60">
              ·
            </span>
            Court Road, {SALON_INFO.city}
          </p>

          <h1 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.03] font-medium tracking-[-0.01em] text-[#F8F5EF]">
            Beauty is an art.
            <span className="mt-1 block font-normal text-[#D4AF77] italic">
              Make it your signature.
            </span>
          </h1>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed font-light text-[#F8F5EF]/88 md:text-lg">
            Discover the perfect blend of luxury, beauty and professional care at
            Sparkle Matrix Salon.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap bg-[#D4AF77] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0B0B0B] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5C99B]"
            >
              Book Your Appointment
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-[#F8F5EF]/40 bg-[#0B0B0B]/30 px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#D4AF77] hover:text-[#D4AF77]"
            >
              Explore Our Services
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Full-width hairline metrics row below hero split */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#D4AF77]/25 pt-7 md:mt-20 md:grid-cols-4 md:gap-x-8">
          <div>
            <p className="font-display text-2xl font-semibold text-[#D4AF77] tabular-nums sm:text-3xl">
              {SALON_INFO.googleRating} ★
            </p>
            <p className="mt-1 text-xs tracking-[0.1em] text-[#B8B0A4]">
              Google Business Rating
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-[#F8F5EF] tabular-nums sm:text-3xl">
              {SALON_INFO.googleReviewCountApprox}
            </p>
            <p className="mt-1 text-xs tracking-[0.1em] text-[#B8B0A4]">
              Public Google Reviews
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold whitespace-nowrap text-[#F8F5EF] sm:text-3xl">
              Since {SALON_INFO.established}
            </p>
            <p className="mt-1 text-xs tracking-[0.1em] text-[#B8B0A4]">
              Unisex Hair, Bridal &amp; Skin
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold whitespace-nowrap text-[#F8F5EF] tabular-nums sm:text-3xl">
              10 AM – 8 PM
            </p>
            <p className="mt-1 text-xs tracking-[0.1em] text-[#B8B0A4]">
              Open Monday – Sunday
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
