import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#D4AF77]/20 bg-[#0B0B0B]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0B0B0B]/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single clean brand wordmark */}
          <a
            href="#hero"
            className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-[0.08em] text-[#F8F5EF] transition-colors hover:text-[#D4AF77]"
          >
            {SALON_INFO.shortName}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-normal tracking-[0.06em] text-[#F8F5EF]/85 transition-colors hover:text-[#D4AF77]"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D4AF77] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#booking"
              className="hidden shrink-0 whitespace-nowrap bg-[#D4AF77] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors duration-200 hover:bg-[#E5C99B] md:inline-flex"
            >
              Book Appointment
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF77]/35 text-[#F8F5EF] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0B] px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="#hero"
              onClick={() => setMenuOpen(false)}
              className="font-display text-2xl font-semibold tracking-[0.08em] text-[#F8F5EF]"
            >
              {SALON_INFO.shortName}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF77]/35 text-[#F8F5EF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex flex-col gap-5 py-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display border-b border-[#F8F5EF]/10 pb-3 text-3xl font-medium text-[#F8F5EF] transition-colors hover:text-[#D4AF77]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-[#D4AF77]/20 pt-6">
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center bg-[#D4AF77] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase"
            >
              Book Appointment
            </a>
            <a
              href={SALON_INFO.phonePrimaryHref}
              className="inline-flex w-full items-center justify-center border border-[#F8F5EF]/25 px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] tabular-nums"
            >
              Call {SALON_INFO.phonePrimary}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
