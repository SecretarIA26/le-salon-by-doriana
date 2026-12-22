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

    const palette = ['#fff6db', '#f9dfa0', '#e5b45c', '#ff7aa8', '#ffd6e6', '#ffffff'];

    // Ambient floating Christmas stardust & glitter while closed
    const ambient = Array.from({ length: 64 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.0 + Math.random() * 2.6,
      vy: 0.22 + Math.random() * 0.46,
      vx: (Math.random() - 0.5) * 0.28,
      twinkle: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      isStar: Math.random() > 0.55,
    }));

    const drawFourPointStar = (size: number) => {
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(size * 0.28, -size * 0.28);
      ctx.lineTo(size, 0);
      ctx.lineTo(size * 0.28, size * 0.28);
      ctx.lineTo(0, size);
      ctx.lineTo(-size * 0.28, size * 0.28);
      ctx.lineTo(-size, 0);
      ctx.lineTo(-size * 0.28, -size * 0.28);
      ctx.closePath();
      ctx.fill();
    };

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Gentle drifting Christmas glitter while curtains are closed
      if (phase === 'closed') {
        for (const s of ambient) {
          s.y += s.vy;
          s.x += s.vx + Math.sin(s.twinkle * 0.55) * 0.18;
          s.twinkle += 0.036;
          if (s.y > window.innerHeight + 12) {
            s.y = -12;
            s.x = Math.random() * window.innerWidth;
          }
          const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.twinkle));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.translate(s.x, s.y);
          if (s.isStar) {
            drawFourPointStar(s.r * 2.1);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // Dense shimmering 3D tumbling paillettes during curtain reveal!
      const burst = particlesRef.current;
      for (let i = burst.length - 1; i >= 0; i--) {
        const p = burst[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065; // soft dreamy glitter gravity
        p.vx *= 0.988;
        p.alpha -= p.decay;
        p.rotation += p.vRot;
        p.tilt += p.vTilt;
        if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
          burst.splice(i, 1);
          continue;
        }

        const shimmerScale = Math.max(0.18, Math.abs(Math.cos(p.tilt)));
        const glintBoost = shimmerScale > 0.85 ? 1 : 0.72;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * glintBoost);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(shimmerScale, 1);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 1.4;

        if (p.shape === 'star') {
          drawFourPointStar(p.size * 1.35);
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.62, 0, Math.PI * 2);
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

    // Trigger festive harp & bell sparkle finale, then smooth fade-out as curtains part
    if (!mutedRef.current && musicRef.current) {
      musicRef.current.playCurtainRevealFinale(2.2);
    }

    // Spawn 240+ shimmering 3D gold, rose & diamond paillettes:
    // 1) Radiant burst along the vertical center curtain seam
    // 2) Magical glitter cascade raining from the top pelmet across the whole screen
    const w = window.innerWidth;
    const h = window.innerHeight;
    const colors = ['#fff8e6', '#f9dfa0', '#e5b45c', '#ff669c', '#ff9ec2', '#ffd6e6', '#ffffff'];
    const shapes: GlitterFlake['shape'][] = ['star', 'diamond', 'disc'];
    const flakes: GlitterFlake[] = [];

    // Center burst & seam sparkle spray (130 flakes)
    for (let i = 0; i < 130; i++) {
      const fromSeamY = h * (0.12 + Math.random() * 0.76);
      const side = Math.random() > 0.5 ? 1 : -1;
      flakes.push({
        x: w / 2 + (Math.random() - 0.5) * 44,
        y: fromSeamY,
        vx: side * (1.8 + Math.random() * 8.6),
        vy: -3.2 + Math.random() * 5.2,
        size: 3.2 + Math.random() * 6.8,
        alpha: 0.98,
        decay: 0.0055 + Math.random() * 0.0065,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.08 + Math.random() * 0.18,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    // Full-screen waterfall of sparkling paillettes from top (120 flakes)
    for (let i = 0; i < 120; i++) {
      flakes.push({
        x: Math.random() * w,
        y: -20 - Math.random() * (h * 0.35),
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.6 + Math.random() * 4.4,
        size: 2.8 + Math.random() * 5.6,
        alpha: 0.95,
        decay: 0.0045 + Math.random() * 0.0055,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.09 + Math.random() * 0.2,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    particlesRef.current = flakes;
    setPhase('opening');

    // Allow curtains (1.7s) + extra floating glitter veil (0.7s) before unmounting cleanly
    window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2400);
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
          transform: isOpening ? 'translateX(-104%) skewY(-1.5deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 left-0 w-1/2 shadow-[14px_0_50px_rgba(0,0,0,0.75)]"
      >
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#f9dfa0] via-[#d9a441] to-[#f9dfa0] opacity-90 shadow-[0_0_20px_rgba(249,223,160,0.75)]" />
      </div>

      {/* RIGHT VELVET CURTAIN */}
      <div
        style={{
          ...curtainPleatsStyle,
          transition: 'transform 1.75s cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpening ? 'translateX(104%) skewY(1.5deg)' : 'translateX(0%)',
        }}
        className="fixed inset-y-0 right-0 w-1/2 shadow-[-14px_0_50px_rgba(0,0,0,0.75)]"
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#f9dfa0] via-[#d9a441] to-[#f9dfa0] opacity-90 shadow-[0_0_20px_rgba(249,223,160,0.75)]" />
      </div>

      {/* Top Velvet Pelmet / Theatre Valance */}
      <div
        style={{
          transition: 'transform 1.35s cubic-bezier(0.76, 0, 0.24, 1), opacity 1.1s ease',
          transform: isOpening ? 'translateY(-110%)' : 'translateY(0%)',
          opacity: isOpening ? 0 : 1,
        }}
        className="pointer-events-none fixed inset-x-0 top-0 h-10 sm:h-14 bg-gradient-to-b from-[#0b0509] via-[#1c0a14] to-transparent border-b border-[#f9dfa0]/20"
      />

      {/* Discreet Top-Right Christmas Music Control Pill */}
      {!isOpening && (
        <button
          type="button"
          onClick={handleToggleMusic}
          className="fixed right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#f9dfa0]/45 bg-[#180c13]/85 px-3.5 py-2 font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f9dfa0] backdrop-blur-md shadow-lg transition hover:bg-[#e53e78] hover:text-white cursor-pointer"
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
              <span>Activer la musique ✨</span>
            </>
          )}
        </button>
      )}

      {/* Ambient Stardust & Opening 240+ Paillettes Glitter Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[25] h-full w-full"
      />

      {/* CENTER LUXURY CHRISTMAS INVITATION CARD */}
      <div
        style={{
          transition: 'opacity 0.5s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'scale(0.92) translateY(-14px)' : 'scale(1) translateY(0)',
        }}
        className="relative z-20 flex min-h-full w-full items-center justify-center px-4 py-14 sm:py-6"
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

          {musicState === 'awaiting-tap' && (
            <p className="mt-3 font-brand text-[8.5px] uppercase tracking-[0.24em] text-[#f9dfa0]/85 whitespace-nowrap">
              🔊 Touche l’écran pour lancer la musique de Noël ✨
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
