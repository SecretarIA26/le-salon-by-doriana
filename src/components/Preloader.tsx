import React, { useEffect, useState } from 'react';

export const Preloader: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>('visible');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('exiting'), 950);
    const t2 = window.setTimeout(() => setPhase('done'), 1650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-blush-marble marble-veins transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exiting' ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p className="font-brand text-[10px] font-medium uppercase tracking-[0.42em] text-[#9C6B5E]">
          Haute Coiffure · Baudour
        </p>
        <h2 className="mt-4 font-brand text-3xl sm:text-5xl font-light tracking-[0.34em] text-[#4A423D]">
          LE SALON
        </h2>
        <p className="mt-1.5 font-brand text-xs sm:text-sm tracking-[0.42em] text-[#7D726B]">
          — BY DORIANA —
        </p>
        <p className="mt-3 font-script text-3xl sm:text-4xl text-[#9C6B5E]">
          Coiffure Femme &amp; enfant
        </p>
        <div className="mt-8 h-[1.5px] w-48 overflow-hidden rounded-full bg-[#C99384]/25">
          <div className="h-full w-full origin-left bg-rosegold-metallic animate-[scaleX_0.9s_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
};
