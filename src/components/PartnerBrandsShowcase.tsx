import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { SUPPLIER_BRANDS, type SupplierBrand } from '../data/salonData';

/**
 * Custom crisp monochrome & champagne-gold vector SVG wordmarks inspired by each
 * professional house's authentic visual identity — razor-sharp at any resolution,
 * refined and discreet inside a luxury obsidian/ivory plaque.
 */
const BrandLogoSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'ybera':
      return (
        <svg viewBox="0 0 240 84" className="h-14 w-full max-w-[210px]" aria-label="Ybera Paris">
          <path
            d="M120 10 C123 17 129 21 136 22 C129 23 123 27 120 34 C117 27 111 23 104 22 C111 21 117 17 120 10 Z"
            fill="#d8b26a"
          />
          <text
            x="120"
            y="58"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="31"
            fontWeight="400"
            letterSpacing="8"
          >
            YBERA
          </text>
          <text
            x="120"
            y="74"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="9"
            fontWeight="500"
            letterSpacing="7"
          >
            PARIS
          </text>
        </svg>
      );

    case 'loreal':
      return (
        <svg viewBox="0 0 260 84" className="h-14 w-full max-w-[225px]" aria-label="L'Oréal Professionnel Paris">
          <text
            x="130"
            y="38"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="30"
            fontWeight="500"
            letterSpacing="6"
          >
            L’ORÉAL
          </text>
          <line x1="68" y1="47" x2="192" y2="47" stroke="#d8b26a" strokeWidth="0.9" opacity="0.7" />
          <text
            x="130"
            y="61"
            textAnchor="middle"
            fill="#f2e6ea"
            fontFamily="Montserrat, sans-serif"
            fontSize="10"
            fontWeight="500"
            letterSpacing="4.5"
          >
            PROFESSIONNEL
          </text>
          <text
            x="130"
            y="74"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            fontWeight="500"
            letterSpacing="5.5"
          >
            PARIS
          </text>
        </svg>
      );

    case 'colorwow':
      return (
        <svg viewBox="0 0 250 84" className="h-14 w-full max-w-[215px]" aria-label="Color Wow">
          <text
            x="125"
            y="49"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="24"
            fontWeight="300"
            letterSpacing="5"
          >
            COLOR
            <tspan fontWeight="700" fill="#e8c884" letterSpacing="3">
              {' '}
              WOW
            </tspan>
          </text>
          <line x1="58" y1="60" x2="192" y2="60" stroke="#fdfaf5" strokeWidth="0.7" opacity="0.35" />
          <text
            x="125"
            y="73"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            letterSpacing="4"
          >
            DREAM COAT · NEW YORK
          </text>
        </svg>
      );

    case 'fanola':
      return (
        <svg viewBox="0 0 240 84" className="h-14 w-full max-w-[205px]" aria-label="Fanola">
          <text
            x="120"
            y="50"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="28"
            fontWeight="600"
            letterSpacing="7"
          >
            FANOLA
          </text>
          <circle cx="120" cy="65" r="2.2" fill="#d8b26a" />
          <line x1="72" y1="65" x2="110" y2="65" stroke="#d8b26a" strokeWidth="0.8" opacity="0.65" />
          <line x1="130" y1="65" x2="168" y2="65" stroke="#d8b26a" strokeWidth="0.8" opacity="0.65" />
        </svg>
      );

    case 'inebrya':
      return (
        <svg viewBox="0 0 240 84" className="h-14 w-full max-w-[205px]" aria-label="Inebrya">
          <text
            x="120"
            y="50"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontStyle="italic"
            fontSize="36"
            fontWeight="400"
            letterSpacing="3"
          >
            Inebrya
          </text>
          <text
            x="120"
            y="69"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            letterSpacing="5"
          >
            PROFESSIONAL · ITALY
          </text>
        </svg>
      );

    case 'haircompany':
      return (
        <svg viewBox="0 0 260 84" className="h-14 w-full max-w-[225px]" aria-label="Hair Company">
          <rect
            x="24"
            y="16"
            width="212"
            height="52"
            rx="4"
            fill="none"
            stroke="#d8b26a"
            strokeWidth="0.9"
            opacity="0.6"
          />
          <text
            x="130"
            y="43"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="16"
            fontWeight="600"
            letterSpacing="4.5"
          >
            HAIR COMPANY
          </text>
          <text
            x="130"
            y="58"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="8"
            letterSpacing="5"
          >
            PROFESSIONAL
          </text>
        </svg>
      );

    case 'orotherapy':
      return (
        <svg viewBox="0 0 250 84" className="h-14 w-full max-w-[215px]" aria-label="Oro Therapy 24K">
          <text
            x="125"
            y="43"
            textAnchor="middle"
            fill="#e8c884"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="32"
            fontWeight="500"
            letterSpacing="6"
          >
            ORO
          </text>
          <text
            x="125"
            y="60"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="11"
            fontWeight="400"
            letterSpacing="6"
          >
            THERAPY
          </text>
          <text
            x="125"
            y="74"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            letterSpacing="4"
          >
            24K MICRO-ACTIVE GOLD
          </text>
        </svg>
      );

    case 'hairtoxx':
      return (
        <svg viewBox="0 0 250 84" className="h-14 w-full max-w-[215px]" aria-label="Hairtoxx">
          <text
            x="125"
            y="48"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="24"
            fontWeight="300"
            letterSpacing="6"
          >
            HAIR
            <tspan fontWeight="700" fill="#e8c884">
              TOXX
            </tspan>
          </text>
          <text
            x="125"
            y="67"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            letterSpacing="4.5"
          >
            CRYOTHERAPY TREATMENT
          </text>
        </svg>
      );

    case 'behair':
      return (
        <svg viewBox="0 0 240 84" className="h-14 w-full max-w-[205px]" aria-label="Be Hair">
          <circle cx="62" cy="42" r="20" fill="none" stroke="#d8b26a" strokeWidth="1.2" />
          <text
            x="62"
            y="48"
            textAnchor="middle"
            fill="#e8c884"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="20"
            fontStyle="italic"
          >
            Be
          </text>
          <text
            x="148"
            y="48"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="22"
            fontWeight="500"
            letterSpacing="6"
          >
            HAIR
          </text>
        </svg>
      );

    case 'babyliss':
      return (
        <svg viewBox="0 0 260 84" className="h-14 w-full max-w-[225px]" aria-label="BaByliss PRO 4Artists">
          <text
            x="130"
            y="43"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="30"
            fontWeight="500"
            letterSpacing="2"
          >
            BaByliss
            <tspan fontFamily="Montserrat, sans-serif" fontSize="13" fontWeight="700" fill="#e8c884" dx="5">
              PRO
            </tspan>
          </text>
          <line x1="72" y1="53" x2="188" y2="53" stroke="#d8b26a" strokeWidth="0.8" opacity="0.6" />
          <text
            x="130"
            y="68"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="9"
            fontWeight="600"
            letterSpacing="5.5"
          >
            4ARTISTS
          </text>
        </svg>
      );

    case 'keratin':
      return (
        <svg viewBox="0 0 250 84" className="h-14 w-full max-w-[215px]" aria-label="Keratin Structure">
          <text
            x="125"
            y="42"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="26"
            fontWeight="400"
            letterSpacing="5.5"
          >
            KERATIN
          </text>
          <text
            x="125"
            y="62"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="6"
          >
            STRUCTURE
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 84" className="h-14 w-full max-w-[205px]" aria-label="Framar">
          <text
            x="120"
            y="50"
            textAnchor="middle"
            fill="#fdfaf5"
            fontFamily="Montserrat, sans-serif"
            fontSize="26"
            fontWeight="700"
            letterSpacing="8"
          >
            FRAMAR
          </text>
          <text
            x="120"
            y="68"
            textAnchor="middle"
            fill="#d8b26a"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            letterSpacing="4.5"
          >
            COLORIST TOOLS
          </text>
        </svg>
      );
  }
};

/**
 * PartnerBrandsShowcase — Discreet, luxury interactive grid for Acte 04 ("Nos Marques Pro").
 * Clicking any brand glides open an understated obsidian & champagne-gold medallion
 * revealing the house's emblem logo & salon expertise note.
 */
export const PartnerBrandsShowcase: React.FC = () => {
  const [selected, setSelected] = useState<SupplierBrand | null>(null);

  return (
    <div className="space-y-4">
      {/* Discreet Luxury Logo Reveal Panel (slides in cleanly when a brand is clicked) */}
      {selected && (
        <div
          key={selected.id}
          className="relative overflow-hidden rounded-[22px] border border-[#d8b26a]/45 bg-[#140f12] p-5 sm:p-6 text-white shadow-[0_22px_55px_-18px_rgba(20,15,18,0.55)] transition-all duration-300"
        >
          <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#d8b26a]/18" />

          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Fermer l’aperçu de la marque"
            className="absolute right-3.5 top-3.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 transition hover:border-[#d8b26a] hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="relative z-10 grid items-center gap-5 sm:grid-cols-12">
            {/* Left: Crisp Vector Maison Emblem */}
            <div className="sm:col-span-5 flex items-center justify-center rounded-2xl border border-[#d8b26a]/25 bg-white/[0.03] px-4 py-4">
              <BrandLogoSvg id={selected.id} />
            </div>

            {/* Right: Refined House Note */}
            <div className="sm:col-span-7 space-y-2 pr-4 text-left">
              <p className="inline-flex items-center gap-1.5 font-brand text-[9px] font-medium uppercase tracking-[0.26em] text-[#e6c884]">
                <Sparkles className="h-3 w-3" />
                {selected.origin}
              </p>
              <p className="font-serif-editorial text-2xl font-light text-white">
                {selected.name}
              </p>
              <p className="text-xs leading-relaxed text-[#ece1e5]/85">
                {selected.maisonNote}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 12 Clickable Partner Brand Tiles */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {SUPPLIER_BRANDS.map((brand) => {
          const isActive = selected?.id === brand.id;
          return (
            <button
              key={brand.id}
              type="button"
              onClick={() => setSelected(isActive ? null : brand)}
              aria-pressed={isActive}
              className={`group rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'border-[#171215] bg-[#171215] text-white shadow-md'
                  : 'border-[var(--border-accent)] bg-white hover:border-[#c99a45] hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <p
                  className={`font-brand text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.11em] truncate ${
                    isActive ? 'text-[#f3dba0]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {brand.name}
                </p>
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#e6c884]'
                      : 'bg-[var(--rose-vivid)]/25 group-hover:bg-[#c99a45]'
                  }`}
                />
              </div>
              <p
                className={`mt-0.5 text-[10px] truncate ${
                  isActive ? 'text-white/75' : 'text-[var(--ink-muted)]'
                }`}
              >
                {brand.specialty}
              </p>
            </button>
          );
        })}
      </div>

      <p className="font-brand text-[9px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
        Cliquez sur une marque pour dévoiler son emblème
      </p>
    </div>
  );
};
