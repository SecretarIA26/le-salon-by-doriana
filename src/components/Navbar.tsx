import React, { useEffect, useState } from 'react';
import { Menu, X, Calendar, Gift } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface NavbarProps {
  onOpenBooking: (service?: string) => void;
}

const NAV_LINKS = [
  { href: '#maison', label: 'La Maison' },
  { href: '#ybera', label: 'Ybera Paris' },
  { href: '#carte', label: 'La Carte' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#avis', label: 'Avis 4,9★' },
  { href: '#contact', label: 'Le Salon' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5' : 'py-3.5 sm:py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-2 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-7 sm:py-3 ${
              scrolled
                ? 'glass-pearl shadow-[0_18px_45px_-18px_rgba(74,66,61,0.16)]'
                : 'border border-white/70 bg-white/70 backdrop-blur-md'
            }`}
          >
            {/* Brand Wordmark — strictly single-line clean lockup */}
            <a href="#top" className="group flex flex-col leading-none shrink-0">
              <span className="font-brand text-[12px] sm:text-base font-medium tracking-[0.24em] text-[#4A423D] whitespace-nowrap transition-colors group-hover:text-[#9C6B5E]">
                LE SALON
              </span>
              <span className="mt-0.5 font-brand text-[8px] sm:text-[9px] font-medium tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                — BY DORIANA —
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#5C544E] whitespace-nowrap transition-colors hover:text-[#9C6B5E] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C99384] after:transition-all hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Actions — always single-line */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#cadeau"
                title="Bon Cadeau"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#C99384]/35 bg-white/80 text-[#9C6B5E] transition hover:border-[#9C6B5E] hover:bg-[#F7EAEC] sm:inline-flex"
              >
                <Gift className="h-4 w-4" />
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="btn-couture inline-flex items-center gap-1.5 rounded-full bg-[#4A423D] px-3.5 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF7F5] whitespace-nowrap sm:px-5 sm:py-2.5 cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#E7C3B7]" />
                <span>Réserver</span>
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C99384]/35 bg-white/85 text-[#4A423D] lg:hidden cursor-pointer"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#FAF7F5]/98 px-7 pb-24 pt-24 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#C99384]/20 pb-3 font-serif-editorial text-2xl font-light text-[#4A423D] transition hover:text-[#9C6B5E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#7D726B]">
              {SALON_INFO.addressLine1} · {SALON_INFO.addressLine2}
            </p>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="btn-couture w-full rounded-full bg-[#4A423D] py-3.5 font-brand text-[11px] uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
            >
              Prendre Rendez-vous · Salonkee
            </button>
          </div>
        </div>
      )}
    </>
  );
};
