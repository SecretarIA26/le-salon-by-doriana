import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';
import { SALON_INFO } from '../data/salonData';

export const GiftCard3D: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-xl">
      <Tilt3DCard
        maxTilt={11}
        className="rounded-[28px] border border-[#C99384]/45 bg-blush-marble marble-veins p-8 sm:p-10 shadow-[0_32px_80px_-24px_rgba(145,98,86,0.34)]"
      >
        {/* Subtle metallic inner frame */}
        <div className="relative z-10 flex min-h-[270px] flex-col justify-between rounded-[20px] border border-[#C99384]/35 bg-white/35 p-6 sm:p-8 backdrop-blur-[4px]">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-brand text-[10px] font-medium uppercase tracking-[0.34em] text-[#8E675C]">
                Invitation Privilège
              </p>
              <h4 className="mt-1.5 font-brand text-xl sm:text-2xl font-normal tracking-[0.26em] text-[#4A423D]">
                LE SALON
              </h4>
              <p className="font-brand text-[11px] tracking-[0.34em] text-[#6C625B]">
                — BY DORIANA —
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C99384]/40 bg-white/70 text-[#C99384] shadow-inner">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>

          <div className="my-5 text-center">
            <p className="font-script text-4xl sm:text-5xl text-[#5C544E] drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
              Bon Cadeau
            </p>
            <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#7D726B]">
              Haute Coiffure · Soin Ybera · Ombré Lumière
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-[#C99384]/30 pt-4 text-[11px] tracking-[0.16em] text-[#6C625B]">
            <div>
              <p className="uppercase">{SALON_INFO.addressLine1}</p>
              <p className="text-[#8E837C]">{SALON_INFO.addressLine2}</p>
            </div>
            <a
              href={SALON_INFO.salonkeeGiftUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#4A423D] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] transition hover:bg-[#9C6B5E]"
            >
              Offrir <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
};
