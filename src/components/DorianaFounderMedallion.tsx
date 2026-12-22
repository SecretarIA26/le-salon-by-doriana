import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';

interface DorianaFounderMedallionProps {
  /**
   * - 'arch-card': Refined slim arched portrait card for desktop entrance (Version 6 Acte 01)
   * - 'pill': Discreet frosted signature pill with gold-rimmed portrait medallion (all versions & mobile)
   */
  variant?: 'arch-card' | 'pill';
  /** Optional custom click handler (e.g. open dedicated "Doriana & son équipe" page). If omitted, opens a refined portrait preview modal. */
  onAction?: () => void;
  className?: string;
}

/**
 * DorianaFounderMedallion — Discreet, refined Parisian couture signature featuring
 * Doriana's arched golden-scissors portrait. Harmonizes naturally across all 6 website
 * propositions without cluttering any layout.
 */
export const DorianaFounderMedallion: React.FC<DorianaFounderMedallionProps> = ({
  variant = 'pill',
  onAction,
  className = '',
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleClick = () => {
    if (onAction) {
      onAction();
    } else {
      setLightboxOpen(true);
    }
  };

  return (
    <>
      {variant === 'arch-card' ? (
        <button
          type="button"
          onClick={handleClick}
          className={`group flex w-[156px] flex-col items-center rounded-t-[82px] rounded-b-[22px] border border-[#c99a45]/40 bg-white/86 p-2 pb-3 text-center backdrop-blur-md shadow-[0_22px_50px_-18px_rgba(23,18,21,0.25)] transition duration-500 hover:-translate-y-1 hover:border-[#c99a45] hover:shadow-[0_26px_60px_-16px_rgba(23,18,21,0.34)] cursor-pointer ${className}`}
        >
          <div className="relative h-[182px] w-full overflow-hidden rounded-t-[74px] rounded-b-[14px] bg-[#140d11]">
            <img
              src="images/real/doriana-portrait.jpg"
              alt="Doriana — Fondatrice de Le Salon by Doriana"
              className="h-full w-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 rounded-t-[74px] rounded-b-[14px] ring-1 ring-inset ring-[#e5c88c]/45" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#140d11]/75 to-transparent" />
          </div>

          <p className="mt-2.5 font-serif-editorial text-lg font-medium leading-none text-[#171215]">
            Doriana
          </p>
          <p className="mt-1 inline-flex items-center gap-1 font-brand text-[8px] font-semibold uppercase tracking-[0.22em] text-[#9e7438] group-hover:text-[var(--rose-vivid)] transition whitespace-nowrap">
            <span>Fondatrice</span>
            <ArrowUpRight className="h-2.5 w-2.5" />
          </p>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className={`group inline-flex items-center gap-2.5 rounded-full border border-[#c99a45]/40 bg-white/88 py-1 pl-1.5 pr-4 backdrop-blur-md shadow-xs transition hover:border-[#c99a45] hover:bg-white cursor-pointer ${className}`}
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-[#c99a45]/70 bg-[#140d11]">
            <img
              src="images/real/doriana-portrait.jpg"
              alt="Doriana — Fondatrice"
              className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-110"
            />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-serif-editorial text-[14px] font-medium text-[#171215] whitespace-nowrap">
              Doriana
            </span>
            <span className="block font-brand text-[7.5px] font-semibold uppercase tracking-[0.22em] text-[#9e7438] whitespace-nowrap">
              Fondatrice
            </span>
          </span>
          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#c99a45] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      )}

      {/* Discreet Atelier Portrait Lightbox (used when clicked on versions without a dedicated team tab) */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f0a0d]/82 p-4 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Portrait de Doriana — Fondatrice"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px] overflow-hidden rounded-t-[180px] rounded-b-[28px] border border-[#e5c88c]/55 bg-[#120c10] p-2.5 text-center shadow-[0_40px_110px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Fermer"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#e5c88c]/45 bg-[#120c10]/85 text-[#f4dfa8] transition hover:bg-[#e5c88c] hover:text-[#120c10] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[3/4.6] w-full overflow-hidden rounded-t-[170px] rounded-b-[20px]">
              <img
                src="images/real/doriana-portrait.jpg"
                alt="Doriana — Fondatrice de Le Salon by Doriana"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120c10] via-[#120c10]/55 to-transparent px-5 pb-5 pt-14 text-white">
                <p className="inline-flex items-center gap-1.5 font-brand text-[8.5px] font-medium uppercase tracking-[0.28em] text-[#e5c88c]">
                  <Sparkles className="h-2.5 w-2.5" />
                  Fondatrice · Baudour
                </p>
                <p className="mt-1 font-script text-4xl text-[#f0b4c8]">Doriana</p>
                <p className="mt-0.5 font-brand text-[9px] uppercase tracking-[0.24em] text-white/75">
                  Le Salon by Doriana
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
