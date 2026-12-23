import { useState } from 'react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Personalized Beauty Experiences',
    detail:
      'Every cut, colour formula, makeup palette, and skin ritual begins with an attentive one-on-one consultation.',
  },
  {
    title: 'Professional Hair & Makeup',
    detail:
      'From dimensional balayage and keratin care to heritage Indian bridal transformations and groom polish.',
  },
  {
    title: 'Modern Styling & Grooming',
    detail:
      'Thoughtfully curated unisex services encompassing precision cuts, beard sculpting, manicures, and facials.',
  },
  {
    title: 'Customer-Focused Hygiene',
    detail:
      'Unhurried appointments in a calm, spotless studio environment designed around guest comfort and care.',
  },
] as const;

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#F8F5EF] py-20 text-[#171615] md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-stretch gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left editorial portrait */}
        <div className="flex flex-col lg:col-span-5">
          <div className="relative h-full min-h-[420px] overflow-hidden bg-[#E8DFD2]">
            {!imgFailed ? (
              <img
                src={SALON_IMAGES.about}
                alt="Personalised hairstyling consultation inside Sparkle Matrix Salon"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#E8DFD2] p-8 text-center">
                <p className="font-display text-2xl text-[#5C564E]">
                  Sparkle Matrix Salon · Studio Consultation
                </p>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between border-b border-[#171615]/12 py-3.5 text-xs text-[#5C564E]">
            <span>Established {SALON_INFO.established}</span>
            <span aria-hidden="true">·</span>
            <span>Haqikatnagar, {SALON_INFO.city}</span>
          </div>
        </div>

        {/* Right editorial story */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A34] uppercase">
              About Sparkle Matrix
            </p>
            <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#171615]">
              A sanctuary of refined beauty and modern grooming in Saharanpur
            </h2>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#5C564E]">
              Situated at DSO Compound on Court Road, Sparkle Matrix Salon is a
              trusted unisex beauty destination serving women and men across
              Saharanpur since {SALON_INFO.established}. Our studio pairs seasoned
              stylists and makeup artists with calm, personalized consultations.
            </p>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5C564E]">
              Whether preparing for your wedding celebration, restoring hair shine
              with keratin care, or stepping in for a sharp haircut and beard
              sculpt, every service is shaped around your natural features and
              comfort.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 border-t border-[#171615]/12 pt-8 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-2xl font-medium text-[#171615]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#0B0B0B] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#23211E]"
            >
              Reserve Your Chair
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center justify-center border border-[#171615]/25 px-7 py-3 text-xs font-medium tracking-[0.14em] text-[#171615] uppercase transition-colors hover:border-[#0B0B0B]"
            >
              View Service Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
