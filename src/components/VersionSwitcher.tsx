import React, { useState } from 'react';
import { Eye, EyeOff, Layers, Lock, Wand2 } from 'lucide-react';

export type VersionId = 1 | 2 | 3 | 4 | 5 | 6;

export interface VersionMeta {
  id: VersionId;
  code: string;
  shortName: string;
  inspiration: string;
}

export const VERSIONS: VersionMeta[] = [
  {
    id: 6,
    code: '01',
    shortName: '3D Narrative',
    inspiration: 'tinyPod Scroll 3D · Vraies Photos · Color Plus',
  },
  {
    id: 5,
    code: '02',
    shortName: 'Épure',
    inspiration: 'Dior / Chanel — Mobile & Desktop Ultra-Ordonné',
  },
  {
    id: 1,
    code: '03',
    shortName: 'Atelier 3D',
    inspiration: 'Rossano Ferretti × Balmain (Flacon 3D 360°)',
  },
  {
    id: 2,
    code: '04',
    shortName: 'Vogue',
    inspiration: 'David Mallett × Soie Liquide GLSL',
  },
  {
    id: 3,
    code: '05',
    shortName: 'Diagnostic',
    inspiration: 'Gisou × Diagnostic 30s & Bento',
  },
  {
    id: 4,
    code: '06',
    shortName: 'Joaillerie',
    inspiration: 'Mistretta Awwwards × Split 3D',
  },
];

interface VersionSwitcherProps {
  activeVersion: VersionId;
  onSelect: (id: VersionId) => void;
  onOpenTryOn: () => void;
  onOpenAdmin: () => void;
}

export const VersionSwitcher: React.FC<VersionSwitcherProps> = ({
  activeVersion,
  onSelect,
  onOpenTryOn,
  onOpenAdmin,
}) => {
  const [hidden, setHidden] = useState(false);

  if (hidden) {
    return (
      <div className="fixed bottom-4 right-4 z-[90] flex items-center gap-2">
        <button
          onClick={onOpenTryOn}
          className="btn-couture inline-flex items-center gap-1.5 rounded-full bg-rosegold-metallic px-3.5 py-2 font-brand text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg whitespace-nowrap cursor-pointer"
        >
          <Wand2 className="h-3.5 w-3.5" />
          <span>Miroir</span>
        </button>
        <button
          onClick={onOpenAdmin}
          title="Espace Administration Doriana"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#171215]/92 text-white shadow-lg backdrop-blur-md transition hover:bg-[var(--rose-vivid)] cursor-pointer"
          aria-label="Espace Administration"
        >
          <Lock className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => setHidden(false)}
          title="Afficher les propositions"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#171215]/92 text-white shadow-lg backdrop-blur-md transition hover:bg-[var(--rose-vivid)] cursor-pointer"
          aria-label="Afficher les propositions"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-3 left-1/2 z-[90] w-[calc(100%-1rem)] max-w-5xl -translate-x-1/2">
      <div className="flex items-center justify-between gap-1 rounded-full border border-white/15 bg-[#171215]/92 px-1.5 py-1.5 shadow-[0_20px_50px_-14px_rgba(23,18,21,0.65)] backdrop-blur-xl sm:gap-2 sm:px-2.5">
        <div className="hidden items-center gap-1.5 pl-2 pr-1 xl:flex shrink-0">
          <Layers className="h-3.5 w-3.5 text-[#ff8eb5]" />
          <span className="font-brand text-[9px] font-semibold uppercase tracking-[0.22em] text-[#ffd6e6] whitespace-nowrap">
            Maquettes
          </span>
        </div>

        {/* Single horizontal row — compact circles on mobile, full labels on desktop */}
        <div className="no-scrollbar flex min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto sm:justify-center">
          {VERSIONS.map((v) => {
            const isActive = v.id === activeVersion;
            return (
              <button
                key={v.id}
                onClick={() => onSelect(v.id)}
                title={v.inspiration}
                className={`flex h-7 w-7 shrink-0 items-center justify-center gap-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer md:h-auto md:w-auto md:px-3 md:py-1.5 ${
                  isActive
                    ? 'bg-white text-[#171215] shadow-sm font-semibold'
                    : 'bg-white/10 text-[#ffeef5] hover:bg-white/18'
                }`}
              >
                <span
                  className={`font-serif-editorial text-xs sm:text-sm italic ${
                    isActive ? 'text-[var(--rose-vivid)]' : 'text-[#ff8eb5]'
                  }`}
                >
                  {v.code}
                </span>
                <span className="hidden font-brand text-[10px] uppercase tracking-[0.11em] md:inline">
                  {v.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Miroir Virtuel, Admin Lock & Hide buttons — always fits single-row */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={onOpenTryOn}
            className="btn-couture inline-flex h-7 items-center gap-1 rounded-full bg-rosegold-metallic px-2.5 sm:h-auto sm:px-3.5 sm:py-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap cursor-pointer"
          >
            <Wand2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Miroir</span>
          </button>

          <button
            onClick={onOpenAdmin}
            title="Console Admin Doriana (PIN 2026)"
            className="inline-flex h-7 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 sm:h-8 sm:px-3 font-brand text-[9px] font-semibold uppercase tracking-[0.14em] text-[#ffd6e6] transition hover:bg-[var(--rose-vivid)] hover:text-white whitespace-nowrap cursor-pointer"
            aria-label="Ouvrir Espace Admin Doriana"
          >
            <Lock className="h-3 w-3" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          <button
            onClick={() => setHidden(true)}
            title="Masquer la barre"
            className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#ffd6e6] transition hover:bg-white/20 cursor-pointer"
            aria-label="Masquer la barre"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
