import React, { useEffect, useRef, useState } from 'react';
import { Gift, Layers, Sparkles, Star } from 'lucide-react';

interface ChristmasGiftRevealProps {
  enabled: boolean;
  onComplete?: () => void;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  vRot: number;
}

/**
 * ChristmasGiftReveal — Theatrical Luxury Velvet Curtain Reveal for Doriana's Christmas Gift.
 * Signed by Massimo and explains that 6 switchable versions are waiting for her to explore.
 */
export const ChristmasGiftReveal: React.FC<ChristmasGiftRevealProps> = ({
  enabled,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(enabled ? 'closed' : 'done');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<SparkleParticle[]>([]);

  useEffect(() => {
    if (enabled) {
      setPhase('closed');
    } else {
      setPhase('done');
    }
  }, [enabled]);

  useEffect(() => {
    if (phase === 'done') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ['#f9dfa0', '#e5b45c', '#ff8eb5', '#ffd6e6', '#ffffff'];

    const ambient = Array.from({ length: 42 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.16 + Math.random() * 0.36,
      vx: (Math.random() - 0.5) * 0.22,
      twinkle: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (phase === 'closed') {
        for (const s of ambient) {
          s.y += s.vy;
          s.x += s.vx + Math.sin(s.twinkle * 0.5) * 0.14;
          s.twinkle += 0.028;
          if (s.y > window.innerHeight + 10) {
            s.y = -10;
            s.x = Math.random() * window.innerWidth;
          }
          const alpha = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(s.twinkle));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const burst = particlesRef.current;
      for (let i = burst.length - 1; i >= 0; i--) {
        const p = burst[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.rotation += p.vRot;
        if (p.alpha <= 0) {
          burst.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.45, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.45, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [phase]);

  const handleOpenCurtain = () => {
    if (phase !== 'closed') return;

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const colors = ['#f9dfa0', '#d9a441', '#ff669c', '#ffd6e6', '#ffffff'];
    const burst: SparkleParticle[] = [];
    for (let i = 0; i < 88; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.0 + Math.random() * 8.2;
      burst.push({
        x: cx + (Math.random() - 0.5) * 60,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3 + Math.random() * 6.5,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.011,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.16,
      });
    }
    particlesRef.current = burst;
    setPhase('opening');

    window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1900);
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  // Rich 100% opaque pleated velvet texture so the website stays a total surprise until reveal
  const curtainPleatsStyle: React.CSSProperties = {
    backgroundColor: '#12060b',
    backgroundImage: `
      radial-gradient(ellipse 80% 70% at 50% 25%, rgba(229, 62, 120, 0.28), transparent 72%),
      repeating-linear-gradient(
        90deg,
        #0d0509 0px,
        #3b1227 26px,
        #1a0812 52px,
        #521834 78px,
        #0f060a 108px
      )
    `,
  };

  return (
    <div
      className="fixed inset-0 z-[220] overflow-y-auto overflow-x-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Surprise de Noël pour Doriana"
    >
      {/* LEFT VELVET CURTAIN */}
      <div
        style={{
          ...curtainPleatsStyle,
          transition: 'transform 1.65s cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpening ? 'translateX(-104%) skewY(-1.5deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 left-0 w-1/2 shadow-[14px_0_50px_rgba(0,0,0,0.75)]"
      >
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#f9dfa0] via-[#d9a441] to-[#f9dfa0] opacity-85 shadow-[0_0_18px_rgba(249,223,160,0.65)]" />
      </div>

      {/* RIGHT VELVET CURTAIN */}
      <div
        style={{
          ...curtainPleatsStyle,
          transition: 'transform 1.65s cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpening ? 'translateX(104%) skewY(1.5deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 right-0 w-1/2 shadow-[-14px_0_50px_rgba(0,0,0,0.75)]"
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#f9dfa0] via-[#d9a441] to-[#f9dfa0] opacity-85 shadow-[0_0_18px_rgba(249,223,160,0.65)]" />
      </div>

      {/* Top Velvet Pelmet / Theatre Valance */}
      <div
        style={{
          transition: 'transform 1.3s cubic-bezier(0.76, 0, 0.24, 1), opacity 1.1s ease',
          transform: isOpening ? 'translateY(-110%)' : 'translateY(0%)',
          opacity: isOpening ? 0 : 1,
        }}
        className="pointer-events-none fixed inset-x-0 top-0 h-10 sm:h-14 bg-gradient-to-b from-[#0b0509] via-[#1c0a14] to-transparent border-b border-[#f9dfa0]/20"
      />

      {/* Ambient Stardust & Opening Sparkle Burst Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />

      {/* CENTER LUXURY CHRISTMAS INVITATION CARD */}
      <div
        style={{
          transition: 'opacity 0.55s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'scale(0.92) translateY(-14px)' : 'scale(1) translateY(0)',
        }}
        className="relative z-20 flex min-h-full w-full items-center justify-center px-4 py-6"
      >
        <div className="w-full max-w-[460px] sm:max-w-[540px] rounded-[32px] border border-[#f9dfa0]/40 bg-[#180c13]/88 p-6 sm:p-9 text-center text-white backdrop-blur-xl shadow-[0_35px_110px_rgba(0,0,0,0.78),0_0_80px_rgba(229,62,120,0.24)]">
          {/* Glowing Gift Emblem */}
          <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#f9dfa0]/55 bg-gradient-to-br from-[#e53e78] via-[#c82e66] to-[#d9a441] shadow-[0_0_32px_rgba(249,223,160,0.45)]">
            <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>

          <p className="mt-4 inline-flex items-center gap-2 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.32em] text-[#f9dfa0] whitespace-nowrap">
            <Star className="h-2.5 w-2.5 fill-[#f9dfa0]" />
            Une Surprise de Noël
            <Star className="h-2.5 w-2.5 fill-[#f9dfa0]" />
          </p>

          <h1 className="mt-2 font-serif-editorial text-[clamp(2.2rem,8.5vw,3.6rem)] font-light leading-[1.02] tracking-wide text-white whitespace-nowrap">
            Joyeux <span className="italic text-[#f9dfa0]">Noël</span>
          </h1>

          <p className="mt-0.5 font-script text-[clamp(2rem,8vw,3.1rem)] leading-tight text-[#ff8eb5] whitespace-nowrap">
            Doriana
          </p>

          <div className="mx-auto my-3.5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#f9dfa0]/70 to-transparent" />

          <p className="text-xs sm:text-[14.5px] leading-relaxed text-[#f7e7ee]/92">
            Voici un cadeau imaginé tout spécialement pour toi et pour faire rayonner{' '}
            <strong className="font-semibold text-white">Le Salon by Doriana</strong>.
            J’espère de tout cœur que cette surprise te plaira !
          </p>

          {/* Explanation of the 6 switchable versions */}
          <div className="mt-4 rounded-2xl border border-[#f9dfa0]/25 bg-white/6 px-4 py-3 text-left">
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.22em] text-[#f9dfa0]">
              <Layers className="h-3 w-3" />
              6 Versions Sur-Mesure à Découvrir
            </p>
            <p className="mt-1.5 text-[11.5px] sm:text-xs leading-relaxed text-[#f7e7ee]/85">
              Tu vas pouvoir explorer <strong className="text-white">6 styles différents</strong> grâce à la barre{' '}
              <span className="rounded bg-white/15 px-1.5 py-0.5 font-brand text-[10px] text-[#ffd6e6]">01 à 06</span>{' '}
              en bas de l’écran, tester le <strong className="text-white">Miroir Virtuel</strong>, changer les nuances de rose et choisir ton coup de cœur !
            </p>
          </div>

          <p className="mt-4 font-serif-editorial text-lg sm:text-xl italic text-[#f9dfa0]">
            Avec toute mon affection — <span className="font-script text-2xl sm:text-3xl not-italic text-[#ff8eb5]">Massimo</span>
          </p>

          {/* Interactive Curtain Opening Trigger */}
          <button
            type="button"
            onClick={handleOpenCurtain}
            className="btn-couture group relative mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#f9dfa0]/65 bg-gradient-to-r from-[#d6336c] via-[#e84a83] to-[#d9a441] px-6 py-3.5 sm:py-4 font-brand text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_14px_40px_-8px_rgba(229,62,120,0.65)] transition hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#f9dfa0] transition-transform duration-300 group-hover:rotate-12" />
            <span>Lever le Rideau</span>
            <Sparkles className="h-4 w-4 text-[#f9dfa0] transition-transform duration-300 group-hover:-rotate-12" />
          </button>
        </div>
      </div>
    </div>
  );
};
