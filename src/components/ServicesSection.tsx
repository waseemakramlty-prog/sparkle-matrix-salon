import { ArrowUpRight } from 'lucide-react';
import {
  SERVICES,
  SERVICE_CHAPTERS,
  type ServiceCategory,
  type ServiceItem,
} from '../data/salonData';
import { filterServices } from '../utils/salon';

interface ServicesSectionProps {
  activeCategory: ServiceCategory | 'all';
  onCategoryChange: (cat: ServiceCategory | 'all') => void;
  onSelectService: (service: ServiceItem) => void;
  onQuickBook: (serviceTitle: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All (22)' },
  { id: 'hair', label: 'Hair (7)' },
  { id: 'makeup', label: 'Makeup (5)' },
  { id: 'skin', label: 'Skin (6)' },
  { id: 'nail', label: 'Nail & Grooming (4)' },
];

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onSelectService,
  onQuickBook,
}: ServicesSectionProps) {
  const visibleChapters =
    activeCategory === 'all'
      ? SERVICE_CHAPTERS
      : SERVICE_CHAPTERS.filter((chapter) => chapter.id === activeCategory);

  return (
    <section
      id="services"
      className="bg-[#0B0B0B] py-20 text-[#F8F5EF] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        {/* Section Header & Segmented Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D4AF77]/20 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#D4AF77] uppercase">
              Curated Service Menu
            </p>
            <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#F8F5EF]">
              Signature treatments across hair, makeup, skin &amp; grooming
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#B8B0A4]">
              Select any treatment to open its dedicated consultation guide,
              service inclusions, and direct appointment booking.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter salon services by category"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(option.id)}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#D4AF77] text-[#0B0B0B]'
                      : 'border border-[#D4AF77]/25 bg-transparent text-[#F8F5EF]/80 hover:border-[#D4AF77] hover:text-[#D4AF77]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Chapter Layouts (avoids cloned repetitive image cards) */}
        <div
          data-testid="services-chapter-list"
          className="mt-14 flex flex-col gap-20 md:gap-24"
        >
          {visibleChapters.map((chapter, chapterIdx) => {
            const chapterServices = filterServices(SERVICES, chapter.id);
            const reverseLayout = chapterIdx % 2 === 1 && activeCategory === 'all';

            return (
              <div
                key={chapter.id}
                id={`services-${chapter.id}`}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Chapter Hero Photograph */}
                <div
                  className={`lg:col-span-5 ${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="overflow-hidden border border-[#D4AF77]/20 bg-[#141414]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF77] uppercase tabular-nums">
                      {chapter.index}. Studio Chapter
                    </p>
                    <h3 className="font-display mt-2 text-4xl font-medium text-[#F8F5EF]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#B8B0A4]">
                      {chapter.subtitle}
                    </p>
                  </div>
                </div>

                {/* Chapter Individual Service Menu Rows */}
                <div
                  className={`lg:col-span-7 ${reverseLayout ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <ul className="divide-y divide-[#F8F5EF]/12 border-t border-b border-[#F8F5EF]/12">
                    {chapterServices.map((service) => (
                      <li
                        key={service.id}
                        data-testid="service-row"
                        className="group py-6 transition-colors duration-200 hover:bg-[#141414]/60"
                      >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span className="text-xs font-medium text-[#D4AF77] tabular-nums">
                                {service.index}
                              </span>
                              <button
                                type="button"
                                onClick={() => onSelectService(service)}
                                className="font-display cursor-pointer text-left text-2xl font-medium text-[#F8F5EF] transition-colors group-hover:text-[#E5C99B]"
                              >
                                {service.title}
                              </button>
                              <span className="text-xs text-[#B8B0A4] tabular-nums">
                                · {service.duration}
                              </span>
                            </div>
                            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#B8B0A4]">
                              {service.shortDesc}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => onSelectService(service)}
                              aria-label={`View details for ${service.title}`}
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-medium tracking-[0.12em] text-[#D4AF77] uppercase transition-colors hover:text-[#E5C99B]"
                            >
                              Details
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onQuickBook(service.title)}
                              aria-label={`Book ${service.title}`}
                              className="inline-flex min-h-[38px] cursor-pointer items-center justify-center whitespace-nowrap border border-[#D4AF77]/35 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#F8F5EF] uppercase transition-colors duration-200 hover:border-[#D4AF77] hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
