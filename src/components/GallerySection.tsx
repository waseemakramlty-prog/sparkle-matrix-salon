import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/salonData';
import { filterGallery, stepLightboxIndex } from '../utils/salon';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'hair', label: 'Hair & Colour' },
  { id: 'skin', label: 'Skin & Spa' },
  { id: 'grooming', label: 'Grooming' },
  { id: 'interior', label: 'Interior' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems = filterGallery(GALLERY_ITEMS, activeFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : stepLightboxIndex(prev, 1, visibleItems.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : stepLightboxIndex(prev, -1, visibleItems.length)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, visibleItems.length]);

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="bg-[#0B0B0B] py-20 text-[#F8F5EF] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#D4AF77] uppercase">
              Editorial Gallery
            </p>
            <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#F8F5EF]">
              The art of quiet beauty
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#B8B0A4]">
              A curated visual study across bridal artistry, glossy hair colour,
              restorative skin suites, grooming craft, and studio architecture.
              Select any frame to view full-screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#D4AF77] text-[#0B0B0B]'
                      : 'border border-[#D4AF77]/25 text-[#F8F5EF]/80 hover:border-[#D4AF77] hover:text-[#D4AF77]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-column curated grid with uniform ratios */}
        <div
          data-testid="gallery-grid"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open gallery image: ${item.title}`}
              className="group relative flex aspect-[4/3] w-full cursor-pointer flex-col overflow-hidden border border-[#D4AF77]/20 bg-[#141414] text-left focus-visible:outline-2 focus-visible:outline-[#D4AF77]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/88 via-[#0B0B0B]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF77] uppercase">
                  {item.categoryLabel}
                </p>
                <p className="font-display mt-1 text-2xl font-medium text-[#F8F5EF]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[#B8B0A4]">
          Note: Photography displayed above represents curated editorial
          visuals illustrating our service categories. Replace with verified
          in-studio client photography before final launch.
        </p>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox view: ${activeItem.title}`}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0B]/95 p-4 backdrop-blur-md md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[1040px] flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF77] uppercase tabular-nums">
                {activeItem.categoryLabel}
                <span aria-hidden="true" className="mx-2 text-[#D4AF77]/50">
                  ·
                </span>
                {lightboxIdx + 1} / {visibleItems.length}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF77]/35 text-[#F8F5EF] transition-colors hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden border border-[#D4AF77]/25 bg-[#141414]">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-center sm:text-left">
                <h3 className="font-display text-2xl font-medium text-[#F8F5EF]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#B8B0A4]">
                  {activeItem.caption}
                </p>
              </div>

              {visibleItems.length > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null
                          ? null
                          : stepLightboxIndex(prev, -1, visibleItems.length)
                      )
                    }
                    aria-label="Previous image"
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 border border-[#D4AF77]/35 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null
                          ? null
                          : stepLightboxIndex(prev, 1, visibleItems.length)
                      )
                    }
                    aria-label="Next image"
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 border border-[#D4AF77]/35 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
