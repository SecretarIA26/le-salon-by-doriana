import React, { useState } from 'react';
import { Eye, EyeOff, Layers } from 'lucide-react';

export type VersionId = 1 | 2 | 3 | 4;

export interface VersionMeta {
  id: VersionId;
  code: string;
  shortName: string;
  inspiration: string;
}

export const VERSIONS: VersionMeta[] = [
  {
    id: 1,
    code: '01',
    shortName: 'Atelier 3D',
    inspiration: 'Rossano Ferretti × Balmain',
  },
  {
    id: 2,
    code: '02',
    shortName: 'Vogue Éditorial',
    inspiration: 'David Mallett × Soie GLSL',
  },
  {
    id: 3,
    code: '03',
    shortName: 'Palais Sensoriel',
    inspiration: 'Gisou × Diagnostic & Bento',
  },
  {
    id: 4,
    code: '04',
    shortName: 'Haute Joaillerie',
    inspiration: 'Mistretta Awwwards × Split 3D',
  },
];

interface VersionSwitcherProps {
  activeVersion: VersionId;
  onSelect: (id: VersionId) => void;
}

export const VersionSwitcher: React.FC<VersionSwitcherProps> = ({ activeVersion, onSelect }) => {
  const [hidden, setHidden] = useState(false);

  if (hidden) {
    return (
      <button
        onClick={() => setHidden(false)}
        title="Afficher les 4 propositions de maquettes"
        className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-full border border-[#C99384]/50 bg-[#4A423D]/92 px-4 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] shadow-[0_14px_35px_-10px_rgba(40,32,28,0.5)] backdrop-blur-md transition hover:bg-[#9C6B5E] cursor-pointer"
      >
        <Layers className="h-3.5 w-3.5 text-[#E7C3B7]" />
        <span>4 Versions (V{activeVersion})</span>
        <Eye className="h-3.5 w-3.5 opacity-80" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-[90] w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[22px] sm:rounded-full border border-[#C99384]/50 bg-[#3B332F]/92 p-2 shadow-[0_24px_60px_-14px_rgba(32,24,21,0.55)] backdrop-blur-xl">
        <div className="hidden items-center gap-2 pl-3 pr-1 md:flex">
          <Layers className="h-3.5 w-3.5 text-[#E7C3B7]" />
          <span className="font-brand text-[9px] font-semibold uppercase tracking-[0.26em] text-[#E7C3B7]">
            Propositions
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-1.5 sm:flex sm:items-center sm:justify-center">
          {VERSIONS.map((v) => {
            const isActive = v.id === activeVersion;
            return (
              <button
                key={v.id}
                onClick={() => onSelect(v.id)}
                title={v.inspiration}
                className={`group flex items-center justify-center gap-2 rounded-full px-3 py-2 text-left transition-all cursor-pointer sm:px-3.5 ${
                  isActive
                    ? 'bg-rosegold-metallic text-[#3A2D28] shadow-md font-semibold'
                    : 'bg-white/6 text-[#F5ECEA] hover:bg-white/14'
                }`}
              >
                <span
                  className={`font-serif-editorial text-sm italic ${
                    isActive ? 'text-[#3A2D28]' : 'text-[#E7C3B7]'
                  }`}
                >
                  {v.code}
                </span>
                <span className="font-brand text-[10px] uppercase tracking-[0.14em] whitespace-nowrap">
                  {v.shortName}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setHidden(true)}
          title="Masquer la barre pour présentation client"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#E7C3B7] transition hover:bg-white/20 cursor-pointer"
          aria-label="Masquer le sélecteur de versions"
        >
          <EyeOff className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
