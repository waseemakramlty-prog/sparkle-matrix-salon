import { ArrowUpRight } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';

const LOOKBOOK_TILES = [
  {
    title: 'Bridal Elegance',
    src: SALON_IMAGES.bridal,
    alt: 'Editorial Indian bridal makeup transformation',
  },
  {
    title: 'Gloss & Colour',
    src: SALON_IMAGES.hair,
    alt: 'Silky caramel-balayage hair gloss',
  },
  {
    title: 'Consultation',
    src: SALON_IMAGES.about,
    alt: 'Personalised chair styling session',
  },
  {
    title: 'Skin Rituals',
    src: SALON_IMAGES.skin,
    alt: 'Serene luxury spa facial table',
  },
  {
    title: 'Nail & Grooming',
    src: SALON_IMAGES.grooming,
    alt: 'Luxury barber shears and sheer nude nail polish',
  },
  {
    title: 'Studio Interior',
    src: SALON_IMAGES.hero,
    alt: 'Modern salon interior with backlit arched mirrors',
  },
] as const;

export function JournalSection() {
  return (
    <section
      id="social"
      className="bg-[#E8DFD2] py-20 text-[#171615] md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A34] uppercase">
              Lookbook &amp; Official Channels
            </p>
            <h2 className="font-display text-[clamp(2.15rem,4vw,3.2rem)] leading-[1.1] font-medium text-[#171615]">
              Studio aesthetics &amp; verified social links
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#5C564E]">
              Explore highlights inspired by our salon transformations. Only
              verified official channels are linked below.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SALON_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap bg-[#0B0B0B] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#23211E]"
            >
              Official YouTube
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap border border-[#171615]/30 px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#171615] uppercase transition-colors hover:border-[#0B0B0B]"
            >
              Google Profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/${SALON_INFO.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap bg-[#D4AF77] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
            >
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {LOOKBOOK_TILES.map((tile) => (
            <a
              key={tile.title}
              href={SALON_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${tile.title} updates on YouTube`}
              className="group relative aspect-square overflow-hidden border border-[#171615]/12 bg-[#0B0B0B]"
            >
              <img
                src={tile.src}
                alt={tile.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-3 text-[11px] font-medium tracking-[0.12em] text-[#F8F5EF] uppercase">
                {tile.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
