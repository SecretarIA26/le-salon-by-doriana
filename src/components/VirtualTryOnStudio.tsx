import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  X,
  Upload,
  Camera,
  Sparkles,
  Download,
  Calendar,
  SlidersHorizontal,
  RotateCcw,
  ShieldCheck,
  ArrowUpRight,
  Wand2,
  MoveHorizontal,
  Check,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export interface HairRitualPreset {
  id: 'ombre' | 'balayage' | 'ybera' | 'lumiere' | 'wavy' | 'chignon';
  name: string;
  shortLabel: string;
  serviceTitle: string;
  price: string;
  badge: string;
  description: string;
  referenceImage: string;
  defaultShadeId: string;
  defaultIntensity: number;
  defaultGloss: number;
}

interface ShadeOption {
  id: string;
  label: string;
  rgb: [number, number, number];
  swatch: string;
  lift: number;
}

const SHADES: ShadeOption[] = [
  { id: 'champagne', label: 'Champagne Miel', rgb: [232, 198, 152], swatch: '#DFBA88', lift: 0.36 },
  { id: 'caramel', label: 'Caramel Doré', rgb: [204, 142, 88], swatch: '#C68652', lift: 0.24 },
  { id: 'polaire', label: 'Blond Polaire', rgb: [236, 232, 224], swatch: '#E7E2DA', lift: 0.44 },
  { id: 'rosegold', label: 'Or Rose Subtil', rgb: [224, 168, 164], swatch: '#D99E9A', lift: 0.28 },
  { id: 'cuivre', label: 'Cuivré Lumière', rgb: [206, 118, 76], swatch: '#C6724A', lift: 0.22 },
  { id: 'chocolat', label: 'Châtain Miroir', rgb: [110, 74, 56], swatch: '#6B4736', lift: -0.06 },
];

const RITUAL_PRESETS: HairRitualPreset[] = [
  {
    id: 'ombre',
    name: 'Ombré Couture',
    shortLabel: 'Ombré',
    serviceTitle: 'Ombré Couture',
    price: 'Dès 135 €',
    badge: 'Best-Seller',
    description: 'Racines naturelles préservées qui fondent progressivement vers des longueurs lumineuses et soyeuses.',
    referenceImage: 'images/lookbook-ombre.jpg',
    defaultShadeId: 'champagne',
    defaultIntensity: 78,
    defaultGloss: 65,
  },
  {
    id: 'ybera',
    name: 'Lissage Ybera Paris',
    shortLabel: 'Ybera Paris',
    serviceTitle: 'Lissage Ybera Paris + Brushing',
    price: 'Dès 270 €',
    badge: 'Signature Luxe',
    description: 'Effet soie liquide, discipline intense et halo de brillance miroir 4K sur toute la chevelure.',
    referenceImage: 'images/ybera-ritual.jpg',
    defaultShadeId: 'chocolat',
    defaultIntensity: 68,
    defaultGloss: 92,
  },
  {
    id: 'balayage',
    name: 'Balayage Solaire',
    shortLabel: 'Balayage',
    serviceTitle: 'Balayage + Coulage + Brushing',
    price: 'Dès 88 €',
    badge: 'Naturel',
    description: 'Voiles de lumière ultra-fins répartis sur les mèches pour un effet retour de soleil naturel.',
    referenceImage: 'images/hero-couture.jpg',
    defaultShadeId: 'caramel',
    defaultIntensity: 72,
    defaultGloss: 68,
  },
  {
    id: 'lumiere',
    name: 'Effet Lumière Visage',
    shortLabel: 'Effet Lumière',
    serviceTitle: 'Effet Lumière + Brushing',
    price: 'Dès 30 €',
    badge: 'Coup d’Éclat',
    description: 'Mèches illuminatrices encadrant délicatement les contours du visage (Face-Framing).',
    referenceImage: 'images/hero-couture.jpg',
    defaultShadeId: 'champagne',
    defaultIntensity: 82,
    defaultGloss: 70,
  },
  {
    id: 'wavy',
    name: 'Wavy & Gloss Couture',
    shortLabel: 'Wavy Gloss',
    serviceTitle: 'Coupe + Brushing + Passage de plaque (Wavy)',
    price: 'Dès 40 €',
    badge: 'Glamour',
    description: 'Reflets satinés haute brillance et lumière sculptée façon brushing wavy éditorial.',
    referenceImage: 'images/lookbook-ombre.jpg',
    defaultShadeId: 'rosegold',
    defaultIntensity: 66,
    defaultGloss: 84,
  },
  {
    id: 'chignon',
    name: 'Chignon & Éclat Soirée',
    shortLabel: 'Chignon',
    serviceTitle: 'Chignon Couture',
    price: 'Dès 40 €',
    badge: 'Mariée & Gala',
    description: 'Projection lumière douce + bijou d’épingle or rose pour visualiser votre port de tête cérémonie.',
    referenceImage: 'images/lookbook-chignon.jpg',
    defaultShadeId: 'champagne',
    defaultIntensity: 60,
    defaultGloss: 76,
  },
];

const DEMO_MODELS = [
  { id: 'demo1', label: 'Modèle Démo 1', src: 'images/demo-portrait.jpg' },
  { id: 'demo2', label: 'Modèle Démo 2', src: 'images/hero-couture.jpg' },
];

interface VirtualTryOnStudioProps {
  open: boolean;
  onClose: () => void;
  onBookLook: (serviceLabel: string) => void;
}

/**
 * VirtualTryOnStudio — "Miroir Virtuel Doriana"
 * 100% client-side private HTML5 Canvas hair projection studio with:
 * - Demo 4K studio portraits, user photo upload, and live webcam selfie capture
 * - Smart YCbCr skin-protection + corner background exclusion + adaptive hair mask
 * - 6 real Le Salon by Doriana rituals + 6 custom shades + intensity & Ybera mirror gloss
 * - Interactive Before/After drag slider + downloadable branded souvenir card + Salonkee CTA
 */
export const VirtualTryOnStudio: React.FC<VirtualTryOnStudioProps> = ({
  open,
  onClose,
  onBookLook,
}) => {
  const [sourceUrl, setSourceUrl] = useState<string>(DEMO_MODELS[0].src);
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(false);
  const [activeRitualId, setActiveRitualId] = useState<HairRitualPreset['id']>('ombre');
  const [activeShadeId, setActiveShadeId] = useState<string>('champagne');
  const [intensity, setIntensity] = useState<number>(78);
  const [gloss, setGloss] = useState<number>(68);
  const [splitPos, setSplitPos] = useState<number>(52);
  const [faceOffsetY, setFaceOffsetY] = useState<number>(0);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);

  const beforeCanvasRef = useRef<HTMLCanvasElement>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const loadedImgRef = useRef<HTMLImageElement | null>(null);

  const activeRitual = RITUAL_PRESETS.find((r) => r.id === activeRitualId) ?? RITUAL_PRESETS[0];
  const activeShade = SHADES.find((s) => s.id === activeShadeId) ?? SHADES[0];

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    if (!open) {
      stopCamera();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopCamera();
    };
  }, [open, onClose, stopCamera]);

  // Select ritual preset and apply its signature defaults
  const handleSelectRitual = (preset: HairRitualPreset) => {
    setActiveRitualId(preset.id);
    setActiveShadeId(preset.defaultShadeId);
    setIntensity(preset.defaultIntensity);
    setGloss(preset.defaultGloss);
  };

  // Core client-side optical hair projection renderer
  const renderMirror = useCallback(() => {
    const img = loadedImgRef.current;
    const beforeCanvas = beforeCanvasRef.current;
    const afterCanvas = afterCanvasRef.current;
    if (!img || !beforeCanvas || !afterCanvas) return;

    const W = 540;
    const H = 720;
    beforeCanvas.width = W;
    beforeCanvas.height = H;
    afterCanvas.width = W;
    afterCanvas.height = H;

    const bCtx = beforeCanvas.getContext('2d', { willReadFrequently: true });
    const aCtx = afterCanvas.getContext('2d', { willReadFrequently: true });
    if (!bCtx || !aCtx) return;

    // Cover-fit image cleanly into 3:4 portrait mirror
    const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
    const targetRatio = W / H;
    let drawW = W;
    let drawH = H;
    let dx = 0;
    let dy = 0;

    if (imgRatio > targetRatio) {
      drawH = H;
      drawW = H * imgRatio;
      // If using hero-couture demo, center on subject at 33%
      const focusX = sourceUrl.includes('hero-couture') ? 0.33 : 0.5;
      dx = -(drawW - W) * focusX;
    } else {
      drawW = W;
      drawH = W / imgRatio;
      dy = -(drawH - H) * 0.25;
    }

    bCtx.clearRect(0, 0, W, H);
    bCtx.drawImage(img, dx, dy, drawW, drawH);

    // Clone original pixels for optical transformation
    const srcData = bCtx.getImageData(0, 0, W, H);
    const outData = aCtx.createImageData(W, H);
    const src = srcData.data;
    const out = outData.data;

    // Sample corner background color to exclude clean studio/wall background
    const sampleIndices = [
      (12 * W + 12) * 4,
      (12 * W + (W - 14)) * 4,
      (80 * W + 12) * 4,
      (80 * W + (W - 14)) * 4,
    ];
    let bgR = 0;
    let bgG = 0;
    let bgB = 0;
    sampleIndices.forEach((idx) => {
      bgR += src[idx];
      bgG += src[idx + 1];
      bgB += src[idx + 2];
    });
    bgR /= sampleIndices.length;
    bgG /= sampleIndices.length;
    bgB /= sampleIndices.length;

    const [tR, tG, tB] = activeShade.rgb;
    const strength = intensity / 100;
    const glossFactor = gloss / 100;
    const yShift = (faceOffsetY / 100) * H;

    // Face center estimate (centered portrait)
    const faceCx = W * 0.5;
    const faceCy = H * 0.37 + yShift;
    const faceRx = W * 0.165;
    const faceRy = H * 0.165;

    for (let y = 0; y < H; y++) {
      const ny = (y - yShift) / H;

      for (let x = 0; x < W; x++) {
        const nx = x / W;
        const i = (y * W + x) * 4;
        const r = src[i];
        const g = src[i + 1];
        const b = src[i + 2];
        const a = src[i + 3];

        // 1. Background similarity exclusion (smooth wide ramp to prevent speckling at fine tips)
        const bgDist = Math.hypot(r - bgR, g - bgG, b - bgB);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const clothFade = ny > 0.60 ? Math.min(1, Math.max(0, (195 - lum) / 48)) : 1;
        const bgMask = clothFade * Math.min(1, Math.max(0, (bgDist - 32) / 52));

        // 2. YCbCr Skin-tone detection (protects face, neck, shoulders!)
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        const inSkinChroma = cb >= 76 && cb <= 129 && cr >= 131 && cr <= 176 && lum > 76;

        // Soft elliptical face & neck shield
        const fx = (x - faceCx) / faceRx;
        const fy = (y - faceCy) / faceRy;
        const faceDist = Math.hypot(fx, fy);
        const inNeckOrShoulders = ny > 0.52 && (Math.abs(x - faceCx) < W * 0.18 || ny > 0.66);

        let skinShield = 1.0;
        if (faceDist < 0.94) {
          skinShield = 0.0;
        } else if (faceDist < 1.2) {
          skinShield = (faceDist - 0.94) / 0.26;
        }
        if (inSkinChroma && (faceDist < 1.42 || inNeckOrShoulders)) {
          skinShield *= 0.04;
        }

        // 3. Hair envelope mask (crown + flowing sides/lengths)
        const hairDx = (x - faceCx) / (W * 0.41);
        const hairDy = (y - (H * 0.44 + yShift)) / (H * 0.41);
        const hairEnvDist = Math.hypot(hairDx, hairDy);
        const envMask = Math.min(1, Math.max(0, 1 - (hairEnvDist - 0.78) / 0.30));

        // Combine hair probability (smooth ramp so dark strands & sunlit strands blend seamlessly)
        const hairToneWeight = Math.min(1, Math.max(0, (224 - lum) / 46));
        const hairMask = bgMask * skinShield * envMask * hairToneWeight;

        // 4. Ritual-specific spatial choreography
        let ritualWeight = 1.0;
        let extraLift = activeShade.lift;
        let mirrorSpec = 0;

        if (activeRitualId === 'ombre') {
          // Ombré: natural roots (top), smooth progressive melt from ny=0.28 down to ny=0.68
          ritualWeight = Math.min(1, Math.max(0, (ny - 0.27) / 0.36));
          extraLift = activeShade.lift * (0.5 + 0.55 * ritualWeight);
        } else if (activeRitualId === 'balayage') {
          // Balayage: soft organic vertical sun-kissed ribbons
          const ribbon = 0.5 + 0.5 * Math.sin(nx * 36 + Math.sin(ny * 7) * 1.3);
          const lengthFade = Math.min(1, Math.max(0.25, (ny - 0.12) / 0.4));
          ritualWeight = (0.35 + 0.65 * ribbon) * lengthFade;
        } else if (activeRitualId === 'lumiere') {
          // Face-Framing: concentrated around the left & right borders of the face
          const frameBand = Math.exp(-Math.pow((faceDist - 1.08) / 0.32, 2));
          ritualWeight = frameBand * (ny > 0.18 && ny < 0.75 ? 1.0 : 0.3);
          extraLift = Math.max(0.28, activeShade.lift + 0.1);
        } else if (activeRitualId === 'ybera') {
          // Lissage Ybera Paris: full-length silk discipline + iconic horizontal liquid mirror halo
          ritualWeight = 0.72;
          const halo1 = Math.exp(-Math.pow((ny - 0.29) / 0.055, 2));
          const halo2 = Math.exp(-Math.pow((ny - 0.56) / 0.075, 2)) * 0.55;
          mirrorSpec = (halo1 + halo2) * glossFactor * 64;
        } else if (activeRitualId === 'wavy') {
          // Wavy Gloss: diagonal dimensional wave sheen ribbons
          const waveSheen = Math.pow(0.5 + 0.5 * Math.sin(ny * 26 + nx * 8), 3);
          ritualWeight = 0.7;
          mirrorSpec = waveSheen * glossFactor * 38;
        } else if (activeRitualId === 'chignon') {
          // Chignon & Éclat Soirée: warm satin crown sheen
          ritualWeight = ny < 0.58 ? 0.8 : 0.4;
          mirrorSpec = Math.exp(-Math.pow((ny - 0.26) / 0.08, 2)) * glossFactor * 42;
        }

        // General Ybera-inspired satin sheen on all rituals
        const baseSheen =
          Math.exp(-Math.pow((ny - 0.34) / 0.09, 2)) * glossFactor * 24 * (lum > 45 ? 1 : 0.4);

        const finalAlpha = Math.min(0.82, hairMask * ritualWeight * strength);

        if (finalAlpha > 0.005) {
          // Preserve authentic hair strand shadows & natural specular depth
          const normLum = lum / 255;
          const liftedLum = Math.min(1, Math.max(0.06, normLum + extraLift * finalAlpha * (0.9 - normLum * 0.35)));

          // Blend softly with original warm hair pigment so strands never look flat/painted
          const targetR = Math.min(255, tR * (0.28 + 1.05 * liftedLum));
          const targetG = Math.min(255, tG * (0.28 + 1.05 * liftedLum));
          const targetB = Math.min(255, tB * (0.28 + 1.05 * liftedLum));

          const specAdd = (mirrorSpec + baseSheen) * hairMask;

          out[i] = Math.min(255, r * (1 - finalAlpha) + targetR * finalAlpha + specAdd * 1.04);
          out[i + 1] = Math.min(255, g * (1 - finalAlpha) + targetG * finalAlpha + specAdd * 0.98);
          out[i + 2] = Math.min(255, b * (1 - finalAlpha) + targetB * finalAlpha + specAdd * 0.94);
          out[i + 3] = a;
        } else {
          out[i] = r;
          out[i + 1] = g;
          out[i + 2] = b;
          out[i + 3] = a;
        }
      }
    }

    aCtx.putImageData(outData, 0, 0);

    // Subtle luxury rose-gold hairpin ornament shimmer for Chignon mode
    if (activeRitualId === 'chignon') {
      aCtx.save();
      aCtx.translate(W * 0.67, H * 0.28 + yShift);
      aCtx.rotate(0.42);
      const grad = aCtx.createLinearGradient(-22, -6, 22, 6);
      grad.addColorStop(0, '#A56E60');
      grad.addColorStop(0.5, '#F5DDD4');
      grad.addColorStop(1, '#C99384');
      aCtx.strokeStyle = grad;
      aCtx.lineWidth = 4.5;
      aCtx.lineCap = 'round';
      aCtx.beginPath();
      aCtx.arc(0, 0, 18, Math.PI * 0.15, Math.PI * 1.15);
      aCtx.stroke();
      aCtx.restore();
    }

    // Subtle luminous film-glow polish on After frame
    const glowGrad = aCtx.createRadialGradient(W * 0.5, H * 0.22, 20, W * 0.5, H * 0.45, W * 0.85);
    glowGrad.addColorStop(0, `rgba(255, 244, 238, ${0.09 * glossFactor})`);
    glowGrad.addColorStop(1, 'rgba(255, 244, 238, 0)');
    aCtx.fillStyle = glowGrad;
    aCtx.fillRect(0, 0, W, H);
  }, [activeRitualId, activeShade, intensity, gloss, faceOffsetY, sourceUrl]);

  // Load current image source cleanly whenever it changes
  useEffect(() => {
    if (!open) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImgRef.current = img;
      renderMirror();
    };
    img.src = sourceUrl;
  }, [sourceUrl, open, renderMirror]);

  // Re-render live on slider/ritual/shade change
  useEffect(() => {
    if (!open) return;
    renderMirror();
  }, [open, renderMirror]);

  // Handle user photo upload (100% local via FileReader)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourceUrl(reader.result);
        setIsCustomPhoto(true);
        setFaceOffsetY(0);
      }
    };
    reader.readAsDataURL(file);
  };

  // Start live selfie webcam
  const handleStartCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCameraError('Accès caméra refusé ou indisponible. Vous pouvez importer une photo de votre galerie.');
    }
  };

  // Capture selfie frame from live webcam
  const handleCaptureSelfie = () => {
    const video = videoRef.current;
    if (!video) return;
    const snap = document.createElement('canvas');
    snap.width = video.videoWidth || 720;
    snap.height = video.videoHeight || 960;
    const ctx = snap.getContext('2d');
    if (!ctx) return;
    // Mirror horizontally like a real salon mirror
    ctx.translate(snap.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, snap.width, snap.height);
    const dataUrl = snap.toDataURL('image/jpeg', 0.92);
    stopCamera();
    setSourceUrl(dataUrl);
    setIsCustomPhoto(true);
    setFaceOffsetY(0);
  };

  // Before/After drag interaction
  const updateSplitFromPointer = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.max(4, Math.min(96, pct)));
  };

  // Export branded souvenir card PNG
  const handleDownloadCard = () => {
    const afterCanvas = afterCanvasRef.current;
    if (!afterCanvas) return;
    const out = document.createElement('canvas');
    out.width = 640;
    out.height = 880;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    // Blush marble luxury frame
    const bg = ctx.createLinearGradient(0, 0, 640, 880);
    bg.addColorStop(0, '#FAF7F5');
    bg.addColorStop(0.5, '#F4E2E5');
    bg.addColorStop(1, '#FAF5F3');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 880);

    // Draw transformed portrait
    ctx.drawImage(afterCanvas, 50, 42, 540, 720);

    // Subtle rose-gold hairline border
    ctx.strokeStyle = '#C99384';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 36, 552, 732);

    // Brand footer on souvenir card
    ctx.fillStyle = '#4A423D';
    ctx.font = '500 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('LE SALON — BY DORIANA', 320, 806);

    ctx.fillStyle = '#9C6B5E';
    ctx.font = '14px sans-serif';
    ctx.fillText(
      `Projection : ${activeRitual.name} · Nuance ${activeShade.label} (${activeRitual.price})`,
      320,
      834
    );

    ctx.fillStyle = '#7D726B';
    ctx.font = '12px sans-serif';
    ctx.fillText(`${SALON_INFO.addressLine1}, ${SALON_INFO.addressLine2} · Tél. ${SALON_INFO.phoneDisplay}`, 320, 858);

    const link = document.createElement('a');
    link.download = `le-salon-by-doriana-${activeRitual.id}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] overflow-y-auto bg-[#2D2521]/60 p-3 backdrop-blur-lg sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="virtual-mirror-title"
    >
      <div
        className="mx-auto my-2 w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#C99384]/45 bg-[#FAF7F5] shadow-[0_44px_120px_-20px_rgba(32,22,19,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Luxury Bar — strictly 1-line title */}
        <div className="bg-blush-marble marble-veins relative flex items-center justify-between gap-3 border-b border-[#C99384]/30 px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E] whitespace-nowrap">
              <Wand2 className="h-3 w-3" />
              Essayage en Direct
            </p>
            <h2
              id="virtual-mirror-title"
              className="mt-0.5 font-serif-editorial text-[clamp(1.5rem,5.8vw,2.35rem)] font-light text-[#4A423D] whitespace-nowrap"
            >
              Miroir <span className="italic text-[#9C6B5E]">Virtuel</span>
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-[11px] text-[#6C625B] whitespace-nowrap">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C99384]" />
              100 % privé · Photo locale
            </span>
            <button
              onClick={onClose}
              aria-label="Fermer le Miroir Virtuel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4A423D]/20 bg-white/85 text-[#4A423D] transition hover:bg-[#4A423D] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Studio Main Grid */}
        <div className="grid gap-6 p-4 sm:gap-8 sm:p-8 lg:grid-cols-12">
          {/* LEFT: Interactive Before / After Mirror Stage */}
          <div className="min-w-0 lg:col-span-5 flex flex-col items-center">
            {/* Single-row scrollable photo source buttons on mobile */}
            <div className="no-scrollbar mb-3.5 flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#4A423D] px-3.5 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF7F5] whitespace-nowrap transition hover:bg-[#9C6B5E] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-[#E7C3B7]" />
                Ma Photo
              </button>

              <button
                onClick={cameraActive ? stopCamera : handleStartCamera}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                  cameraActive
                    ? 'border-[#9C6B5E] bg-[#F5E6E8] text-[#4A423D]'
                    : 'border-[#C99384]/50 bg-white text-[#4A423D] hover:border-[#4A423D]'
                }`}
              >
                <Camera className="h-3.5 w-3.5 text-[#C99384]" />
                {cameraActive ? 'Arrêter' : 'Selfie'}
              </button>

              {DEMO_MODELS.map((demo) => (
                <button
                  key={demo.id}
                  onClick={() => {
                    stopCamera();
                    setSourceUrl(demo.src);
                    setIsCustomPhoto(false);
                    setFaceOffsetY(0);
                  }}
                  className={`shrink-0 rounded-full border px-3 py-2 font-brand text-[9px] sm:text-[10px] uppercase tracking-[0.14em] whitespace-nowrap transition cursor-pointer ${
                    !isCustomPhoto && sourceUrl === demo.src && !cameraActive
                      ? 'border-[#C99384] bg-[#F7EAEC] text-[#4A423D] font-semibold'
                      : 'border-[#C99384]/30 bg-white text-[#7D726B] hover:border-[#C99384]'
                  }`}
                >
                  {demo.label}
                </button>
              ))}
            </div>

            {cameraError && (
              <p className="mb-3 rounded-xl border border-[#C99384]/40 bg-[#F7EAEC] px-4 py-2 text-xs text-[#6C625B]">
                {cameraError}
              </p>
            )}

            {/* Mirror Frame */}
            <div className="relative w-full max-w-[400px] rounded-[28px] border-2 border-white bg-white p-2.5 shadow-[0_28px_70px_-24px_rgba(92,68,62,0.3)]">
              {cameraActive ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#2D2521]">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="h-full w-full -scale-x-100 object-cover"
                  />
                  {/* Face guide oval */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-56 w-44 rounded-full border-2 border-dashed border-[#F0D4CA]/80" />
                  </div>
                  <button
                    onClick={handleCaptureSelfie}
                    className="btn-couture absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-rosegold-metallic px-6 py-3 font-brand text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3A2D28] shadow-xl cursor-pointer"
                  >
                    <Camera className="h-4 w-4" />
                    Capturer mon Visage
                  </button>
                </div>
              ) : (
                <div
                  ref={stageRef}
                  onPointerDown={(e) => {
                    setIsDraggingSplit(true);
                    updateSplitFromPointer(e.clientX);
                    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (isDraggingSplit) updateSplitFromPointer(e.clientX);
                  }}
                  onPointerUp={() => setIsDraggingSplit(false)}
                  className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-[22px] bg-[#F5E6E8] cursor-ew-resize touch-none"
                >
                  {/* AFTER (Full Transformed Canvas underneath) */}
                  <canvas
                    ref={afterCanvasRef}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* BEFORE (Clipped Original Canvas on left of divider) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                  >
                    <canvas
                      ref={beforeCanvasRef}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  {/* Rose-Gold Split Curtain Line & Handle */}
                  <div
                    className="pointer-events-none absolute bottom-0 top-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(74,66,61,0.5)]"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-rosegold-metallic text-[#3A2D28] shadow-lg">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Labels Avant / Après */}
                  <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-[#3A2F2B]/70 px-3 py-1 font-brand text-[9px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md">
                    Avant
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-rosegold-metallic px-3 py-1 font-brand text-[9px] font-semibold uppercase tracking-[0.22em] text-[#3A2D28] shadow-sm">
                    Après · {activeRitual.shortLabel}
                  </span>

                  {/* Inspiration Thumbnail Inset */}
                  <div className="pointer-events-none absolute bottom-3 right-3 z-20 flex items-center gap-2 rounded-2xl border border-white/80 bg-white/88 p-1.5 pr-3 shadow-lg backdrop-blur-md">
                    <img
                      src={activeRitual.referenceImage}
                      alt={activeRitual.name}
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                    <div className="text-left leading-tight">
                      <p className="font-brand text-[8px] uppercase tracking-[0.2em] text-[#9C6B5E]">
                        Inspiration
                      </p>
                      <p className="font-serif-editorial text-sm font-medium text-[#4A423D]">
                        {activeRitual.price}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-3 text-center text-[11px] text-[#7D726B]">
              Glissez le curseur <strong>Avant ↔ Après</strong> sur la photo pour comparer votre projection.
            </p>
          </div>

          {/* RIGHT: Rituals, Shades & Precision Controls */}
          <div className="min-w-0 lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Step 1: Salon Rituals */}
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E]">
                1 · Choisissez un Rituel du Salon
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {RITUAL_PRESETS.map((preset) => {
                  const isActive = preset.id === activeRitualId;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handleSelectRitual(preset)}
                      className={`group relative rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-[#4A423D] bg-[#4A423D] text-[#FAF7F5] shadow-md'
                          : 'border-[#C99384]/30 bg-white text-[#4A423D] hover:border-[#9C6B5E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-brand text-[8px] font-semibold uppercase tracking-[0.2em] ${
                            isActive ? 'text-[#E7C3B7]' : 'text-[#9C6B5E]'
                          }`}
                        >
                          {preset.badge}
                        </span>
                        <span
                          className={`font-serif-editorial text-sm ${
                            isActive ? 'text-[#FAF7F5]' : 'text-[#6C625B]'
                          }`}
                        >
                          {preset.price}
                        </span>
                      </div>
                      <p className="mt-1 font-serif-editorial text-lg font-medium leading-tight">
                        {preset.name}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#6C625B]">
                <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#C99384]" />
                {activeRitual.description}
              </p>
            </div>

            {/* Step 2: Shade Palette */}
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E]">
                2 · Nuance &amp; Reflets sur-mesure
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {SHADES.map((shade) => {
                  const isSelected = shade.id === activeShadeId;
                  return (
                    <button
                      key={shade.id}
                      onClick={() => setActiveShadeId(shade.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition cursor-pointer ${
                        isSelected
                          ? 'border-[#4A423D] bg-[#F7EAEC]'
                          : 'border-[#C99384]/25 bg-white hover:border-[#C99384]'
                      }`}
                    >
                      <span
                        className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white shadow-inner"
                        style={{ backgroundColor: shade.swatch }}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
                      </span>
                      <span className="text-center text-[10px] font-medium leading-tight text-[#4A423D]">
                        {shade.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Fine Sliders */}
            <div className="rounded-2xl border border-[#C99384]/25 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                  3 · Dosage &amp; Brillance Miroir
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6C625B] hover:text-[#4A423D] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#C99384]" />
                    {showAdvanced ? 'Masquer cadrage' : 'Ajuster visage'}
                  </button>
                  <button
                    onClick={() => {
                      setIntensity(activeRitual.defaultIntensity);
                      setGloss(activeRitual.defaultGloss);
                      setFaceOffsetY(0);
                      setSplitPos(50);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#8E837C] hover:text-[#4A423D] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Intensité de la nuance</span>
                    <span className="font-semibold text-[#9C6B5E]">{intensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="mt-2 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Brillance Miroir Ybera</span>
                    <span className="font-semibold text-[#9C6B5E]">{gloss}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={gloss}
                    onChange={(e) => setGloss(Number(e.target.value))}
                    className="mt-2 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>
              </div>

              {showAdvanced && (
                <label className="block border-t border-[#C99384]/20 pt-3">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Hauteur du visage (si votre selfie est cadré plus haut ou plus bas)</span>
                    <span className="font-semibold text-[#9C6B5E]">{faceOffsetY > 0 ? `+${faceOffsetY}` : faceOffsetY}%</span>
                  </div>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={faceOffsetY}
                    onChange={(e) => setFaceOffsetY(Number(e.target.value))}
                    className="mt-2 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>
              )}
            </div>

            {/* Final Action Bar */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => {
                  onClose();
                  onBookLook(`${activeRitual.serviceTitle} · Projection ${activeShade.label}`);
                }}
                className="btn-couture flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#4A423D] px-6 py-4 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#E7C3B7]" />
                Réserver ce Look ({activeRitual.price})
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={handleDownloadCard}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white px-6 py-4 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A423D] transition hover:border-[#4A423D] hover:bg-[#F7EAEC] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#C99384]" />
                Enregistrer ma Fiche
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
