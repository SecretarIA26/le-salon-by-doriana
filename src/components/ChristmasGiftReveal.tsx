import React, { useEffect, useRef, useState } from 'react';
import { Gift, Layers, Music, Sparkles, Star, Volume2, VolumeX } from 'lucide-react';
import { ChristmasMusicBox } from '../utils/christmasMusic';

interface ChristmasGiftRevealProps {
  enabled: boolean;
  onComplete?: () => void;
}

interface GlitterFlake {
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
  tilt: number;
  vTilt: number;
  shape: 'star' | 'diamond' | 'disc';
}

/**
 * ChristmasGiftReveal — Theatrical Luxury Velvet Curtain Reveal for Doriana's Christmas Gift.
 * Features:
 * - Enchanting Parisian Christmas Music Box melody playing from QR scan until curtain open
 * - Instant mobile unlock on first tap anywhere + visible 🔊 Musique toggle
 * - Magical harp glissando + dense waterfall of 240+ shimmering 3D gold & rose paillettes on reveal
 * - Signed by Massimo with clear guide to the 6 switchable website versions
 */
export const ChristmasGiftReveal: React.FC<ChristmasGiftRevealProps> = ({
  enabled,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(enabled ? 'closed' : 'done');
  const [musicState, setMusicState] = useState<'playing' | 'awaiting-tap' | 'muted'>('awaiting-tap');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<GlitterFlake[]>([]);
  const musicRef = useRef<ChristmasMusicBox | null>(null);
  const mutedRef = useRef<boolean>(false);

  useEffect(() => {
    if (enabled) {
      setPhase('closed');
    } else {
      setPhase('done');
    }
  }, [enabled]);

  // Initialize Christmas Music Box on mount & attempt immediate playback + auto-unlock on first touch
  useEffect(() => {
    if (!enabled) return;
    const box = new ChristmasMusicBox();
    musicRef.current = box;

    let mounted = true;
    box.start().then((started) => {
      if (!mounted) return;
      if (started) {
        setMusicState('playing');
      } else {
        setMusicState('awaiting-tap');
      }
    });

    // On iOS/Android Safari, unlock & start Christmas music on the very first touch/pointer anywhere
    const unlockOnGesture = () => {
      if (mutedRef.current || !musicRef.current) return;
      musicRef.current.start().then((ok) => {
        if (mounted && ok) {
          setMusicState('playing');
        }
      });
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { passive: true });

    return () => {
      mounted = false;
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      box.destroy();
      musicRef.current = null;
    };
  }, [enabled]);

  // Lock background scrolling while curtain is closed
  useEffect(() => {
    if (phase === 'done') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // 60fps Luxury Golden & Rose Glitter / Paillettes Canvas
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

    const palette = ['#fff8e8', '#f3dcab', '#d8b26a', '#e8c2ca', '#ffffff'];

    // Delicate Parisian gold-leaf stardust drifting across obsidian velvet
    const ambient = Array.from({ length: 54 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.8 + Math.random() * 1.9,
      vy: 0.16 + Math.random() * 0.34,
      vx: (Math.random() - 0.5) * 0.2,
      twinkle: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      isStar: Math.random() > 0.65,
    }));

    const drawFourPointStar = (size: number) => {
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(size * 0.22, -size * 0.22);
      ctx.lineTo(size, 0);
      ctx.lineTo(size * 0.22, size * 0.22);
      ctx.lineTo(0, size);
      ctx.lineTo(-size * 0.22, size * 0.22);
      ctx.lineTo(-size, 0);
      ctx.lineTo(-size * 0.22, -size * 0.22);
      ctx.closePath();
      ctx.fill();
    };

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (phase === 'closed') {
        for (const s of ambient) {
          s.y += s.vy;
          s.x += s.vx + Math.sin(s.twinkle * 0.5) * 0.14;
          s.twinkle += 0.03;
          if (s.y > window.innerHeight + 12) {
            s.y = -12;
            s.x = Math.random() * window.innerWidth;
          }
          const alpha = 0.2 + 0.58 * (0.5 + 0.5 * Math.sin(s.twinkle));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.translate(s.x, s.y);
          if (s.isStar) {
            drawFourPointStar(s.r * 2.0);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // Fine 3D champagne-gold leaf & diamond micro-glints during reveal
      const burst = particlesRef.current;
      for (let i = burst.length - 1; i >= 0; i--) {
        const p = burst[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.vx *= 0.988;
        p.alpha -= p.decay;
        p.rotation += p.vRot;
        p.tilt += p.vTilt;
        if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
          burst.splice(i, 1);
          continue;
        }

        const shimmerScale = Math.max(0.15, Math.abs(Math.cos(p.tilt)));
        const glintBoost = shimmerScale > 0.85 ? 1 : 0.68;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * glintBoost);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(shimmerScale, 1);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 1.2;

        if (p.shape === 'star') {
          drawFourPointStar(p.size * 1.3);
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.52, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.52, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }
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

  const handleToggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    const box = musicRef.current;
    if (!box) return;
    if (musicState === 'playing') {
      mutedRef.current = true;
      box.stop();
      setMusicState('muted');
    } else {
      mutedRef.current = false;
      box.start().then((ok) => {
        if (ok) setMusicState('playing');
      });
    }
  };

  const handleOpenCurtain = () => {
    if (phase !== 'closed') return;

    if (!mutedRef.current && musicRef.current) {
      musicRef.current.playCurtainRevealFinale(2.2);
    }

    // Spawn 230 fine champagne-gold leaf, antique rose-gold & diamond dust paillettes
    const w = window.innerWidth;
    const h = window.innerHeight;
    const colors = ['#fffaf0', '#f5dfa8', '#d8b26a', '#c9974c', '#e6b8c4', '#ffffff'];
    const shapes: GlitterFlake['shape'][] = ['star', 'diamond', 'disc'];
    const flakes: GlitterFlake[] = [];

    for (let i = 0; i < 120; i++) {
      const fromSeamY = h * (0.1 + Math.random() * 0.8);
      const side = Math.random() > 0.5 ? 1 : -1;
      flakes.push({
        x: w / 2 + (Math.random() - 0.5) * 36,
        y: fromSeamY,
        vx: side * (1.4 + Math.random() * 7.2),
        vy: -2.4 + Math.random() * 4.4,
        size: 2.2 + Math.random() * 4.4,
        alpha: 0.96,
        decay: 0.0052 + Math.random() * 0.006,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.08 + Math.random() * 0.16,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    for (let i = 0; i < 110; i++) {
      flakes.push({
        x: Math.random() * w,
        y: -20 - Math.random() * (h * 0.35),
        vx: (Math.random() - 0.5) * 1.8,
        vy: 1.4 + Math.random() * 3.8,
        size: 1.9 + Math.random() * 3.8,
        alpha: 0.92,
        decay: 0.0042 + Math.random() * 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.1,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.08 + Math.random() * 0.18,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    particlesRef.current = flakes;
    setPhase('opening');

    window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2400);
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  // Refined Parisian Haute-Couture Obsidian & Espresso-Silk Velvet Curtains (Chanel / Cartier)
  const curtainPleatsStyle: React.CSSProperties = {
    backgroundColor: '#090708',
    backgroundImage: `
      radial-gradient(ellipse 75% 65% at 50% 24%, rgba(216, 178, 106, 0.14), transparent 70%),
      repeating-linear-gradient(
        90deg,
        #070607 0px,
        #1a1216 28px,
        #0e0a0c 56px,
        #24191e 84px,
        #090708 116px
      )
    `,
  };

  return (
    <div
      className={`fixed inset-0 z-[220] overflow-y-auto overflow-x-hidden select-none ${
        isOpening ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Surprise de Noël pour Doriana"
    >
      {/* LEFT VELVET CURTAIN */}
      <div
        style={{
          ...curtainPleatsStyle,
          transition: 'transform 1.75s cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpening ? 'translateX(-104%) skewY(-1.2deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 left-0 w-1/2 shadow-[14px_0_55px_rgba(0,0,0,0.85)]"
      >
        <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#f4dfa8] via-[#c79e54] to-[#f4dfa8] opacity-80 shadow-[0_0_16px_rgba(244,223,168,0.55)]" />
      </div>

      {/* RIGHT VELVET CURTAIN */}
      <div
        style={{
          ...curtainPleatsStyle,
          transition: 'transform 1.75s cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpening ? 'translateX(104%) skewY(1.2deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 right-0 w-1/2 shadow-[-14px_0_55px_rgba(0,0,0,0.85)]"
      >
        <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#f4dfa8] via-[#c79e54] to-[#f4dfa8] opacity-80 shadow-[0_0_16px_rgba(244,223,168,0.55)]" />
      </div>

      {/* Top Velvet Pelmet / Theatre Valance */}
      <div
        style={{
          transition: 'transform 1.35s cubic-bezier(0.76, 0, 0.24, 1), opacity 1.1s ease',
          transform: isOpening ? 'translateY(-110%)' : 'translateY(0%)',
          opacity: isOpening ? 0 : 1,
        }}
        className="pointer-events-none fixed inset-x-0 top-0 h-10 sm:h-14 bg-gradient-to-b from-[#050405] via-[#120d10] to-transparent border-b border-[#e5c88c]/18"
      />

      {/* Discreet Top-Right Christmas Music Control Pill */}
      {!isOpening && (
        <button
          type="button"
          onClick={handleToggleMusic}
          className="fixed right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#e5c88c]/40 bg-[#120d10]/88 px-3.5 py-2 font-brand text-[9px] font-medium uppercase tracking-[0.2em] text-[#f4dfa8] backdrop-blur-md shadow-lg transition hover:border-[#f4dfa8] hover:bg-[#1e151a] cursor-pointer"
        >
          {musicState === 'playing' ? (
            <>
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              <span>Musique de Noël</span>
            </>
          ) : musicState === 'muted' ? (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span>Son coupé</span>
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5 animate-bounce" />
              <span>Activer la musique</span>
            </>
          )}
        </button>
      )}

      {/* Ambient Stardust & Opening Gold-Leaf Paillettes Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[25] h-full w-full"
      />

      {/* CENTER HAUTE-JOAILLERIE CHRISTMAS INVITATION CARD */}
      <div
        style={{
          transition: 'opacity 0.5s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'scale(0.94) translateY(-10px)' : 'scale(1) translateY(0)',
        }}
        className="relative z-20 flex min-h-full w-full items-center justify-center px-4 py-14 sm:py-6"
      >
        <div className="relative w-full max-w-[460px] sm:max-w-[530px] rounded-[24px] border border-[#e5c88c]/35 bg-[#100c0e]/92 p-7 sm:p-10 text-center text-white backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.88)]">
          {/* Inner hairline gold Cartier border */}
          <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#e5c88c]/18" />

          {/* Minimalist Gold Emblem */}
          <div className="mx-auto flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#e5c88c]/55 bg-[#1a1316] shadow-[0_0_24px_rgba(229,200,140,0.22)]">
            <Gift className="h-4 w-4 sm:h-5 sm:w-5 text-[#f4dfa8]" />
          </div>

          <p className="mt-4 inline-flex items-center gap-2 font-brand text-[9px] font-medium uppercase tracking-[0.34em] text-[#e5c88c] whitespace-nowrap">
            <Star className="h-2.5 w-2.5 fill-[#e5c88c]" />
            Édition de Noël · Pour Toi
            <Star className="h-2.5 w-2.5 fill-[#e5c88c]" />
          </p>

          <h1 className="mt-2.5 font-serif-editorial text-[clamp(2.25rem,8.5vw,3.6rem)] font-light leading-[1.02] tracking-wide text-[#fffaf5] whitespace-nowrap">
            Joyeux <span className="italic text-[#e8cb8b]">Noël</span>
          </h1>

          <p className="mt-0.5 font-script text-[clamp(2rem,8vw,3.05rem)] leading-tight text-[#e8a6bc] whitespace-nowrap">
            Doriana
          </p>

          <div className="mx-auto my-4 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#e5c88c]/65 to-transparent" />

          <p className="text-xs sm:text-[14.5px] font-light leading-relaxed text-[#f2e8eb]/88">
            Voici un cadeau imaginé tout spécialement pour toi et pour sublimer{' '}
            <strong className="font-medium text-white">Le Salon by Doriana</strong>.
            J’espère de tout cœur que cette surprise te plaira.
          </p>

          {/* Explanation of the 6 switchable versions */}
          <div className="mt-4 rounded-xl border border-[#e5c88c]/22 bg-white/[0.03] px-4 py-3 text-left">
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] font-medium uppercase tracking-[0.24em] text-[#e5c88c]">
              <Layers className="h-3 w-3" />
              6 Univers Sur-Mesure à Explorer
            </p>
            <p className="mt-1.5 text-[11.5px] sm:text-xs font-light leading-relaxed text-[#e8dce0]/85">
              Découvre <strong className="font-medium text-white">6 maquettes différentes</strong> grâce à la barre{' '}
              <span className="rounded border border-[#e5c88c]/35 bg-white/8 px-1.5 py-0.5 font-brand text-[10px] text-[#f4dfa8]">01 à 06</span>{' '}
              en bas de l’écran, essaie le <strong className="font-medium text-white">Miroir Virtuel</strong> et choisis le style qui te ressemble.
            </p>
          </div>

          <p className="mt-4 font-serif-editorial text-lg sm:text-xl italic text-[#e5c88c]">
            Avec toute mon affection — <span className="font-script text-2xl sm:text-3xl not-italic text-[#e8a6bc]">Massimo</span>
          </p>

          {/* Refined Champagne-Gold & Noir Couture Trigger */}
          <button
            type="button"
            onClick={handleOpenCurtain}
            className="btn-couture group relative mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#f4dfa8]/80 bg-gradient-to-r from-[#c89e52] via-[#e6c884] to-[#c49749] px-6 py-3.5 sm:py-4 font-brand text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#140e10] shadow-[0_14px_40px_-10px_rgba(229,200,140,0.45)] transition hover:brightness-105 active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#140e10] transition-transform duration-300 group-hover:rotate-12" />
            <span>Lever le Rideau</span>
            <Sparkles className="h-3.5 w-3.5 text-[#140e10] transition-transform duration-300 group-hover:-rotate-12" />
          </button>

          {musicState === 'awaiting-tap' && (
            <p className="mt-3 font-brand text-[8.5px] uppercase tracking-[0.24em] text-[#e5c88c]/75 whitespace-nowrap">
              Touche l’écran pour lancer la musique de Noël
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
