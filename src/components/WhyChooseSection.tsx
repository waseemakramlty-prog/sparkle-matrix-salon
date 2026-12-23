import { WHY_CHOOSE_PILLARS } from '../data/salonData';

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="bg-[#E8DFD2] py-20 text-[#171615] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A34] uppercase">
            The Sparkle Matrix Standard
          </p>
          <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#171615]">
            Why Saharanpur chooses Sparkle Matrix Salon
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#5C564E]">
            Every detail — from your initial consultation to your finishing
            touch — is built around craftsmanship, hygiene, and enduring trust.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-[#171615]/15 pt-12 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <article key={pillar.num} className="flex flex-col">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#8C6A34] tabular-nums">
                {pillar.num}
              </span>
              <h3 className="font-display mt-3 text-[1.75rem] leading-snug font-medium text-[#171615]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
