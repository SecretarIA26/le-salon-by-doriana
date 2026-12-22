import React from 'react';
import { Palette } from 'lucide-react';

export type PaletteId = 'noir-rose' | 'prune-framboise' | 'blanc-or24k';

export interface PaletteMeta {
  id: PaletteId;
  label: string;
  shortLabel: string;
  dotA: string;
  dotB: string;
}

export const ROSE_PALETTES: PaletteMeta[] = [
  {
    id: 'noir-rose',
    label: 'Rose Couture & Noir Velours',
    shortLabel: 'Rose & Noir',
    dotA: '#E53E78',
    dotB: '#171215',
  },
  {
    id: 'prune-framboise',
    label: 'Rose Framboise & Prune',
    shortLabel: 'Rose & Prune',
    dotA: '#DF296B',
    dotB: '#34102C',
  },
  {
    id: 'blanc-or24k',
    label: 'Rose Pétale & Or 24K',
    shortLabel: 'Rose & Or 24K',
    dotA: '#EC4884',
    dotB: '#D49621',
  },
];

interface PaletteSwitcherProps {
  activePalette: PaletteId;
  onChange: (id: PaletteId) => void;
}

export const PaletteSwitcher: React.FC<PaletteSwitcherProps> = ({
  activePalette,
  onChange,
}) => {
  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-white/88 px-2.5 py-1.5 backdrop-blur-md shadow-sm">
      <span className="hidden sm:inline-flex items-center gap-1 pl-1.5 pr-1 font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)] whitespace-nowrap">
        <Palette className="h-3 w-3 text-[var(--rose-vivid)]" />
        Ambiance :
      </span>
      {ROSE_PALETTES.map((p) => {
        const active = p.id === activePalette;
        return (
          <button
            key={p.id}
            onClick={() => onChange(p.id)}
            title={p.label}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-brand text-[9px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition cursor-pointer ${
              active
                ? 'bg-[var(--ink-primary)] text-white shadow-sm'
                : 'bg-[var(--bg-soft)] text-[var(--ink-secondary)] hover:bg-[var(--rose-soft)]'
            }`}
          >
            <span className="flex -space-x-1">
              <span
                className="h-3 w-3 rounded-full border border-white"
                style={{ backgroundColor: p.dotA }}
              />
              <span
                className="h-3 w-3 rounded-full border border-white"
                style={{ backgroundColor: p.dotB }}
              />
            </span>
            <span>{p.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
};
