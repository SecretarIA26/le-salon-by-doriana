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
  id: 'ombre' | 'ybera' | 'balayage' | 'polaire' | 'cuivre' | 'chignon';
  name: string;
  shortLabel: string;
  serviceTitle: string;
  price: string;
  badge: string;
  description: string;
  referenceImage: string;
  demoAfterImage: string;
  defaultShadeId: string;
  defaultIntensity: number;
  defaultGloss: number;
}

interface ShadeOption {
  id: string;
  label: string;
  /** Rich natural shadow color (preserves 3D depth between hair strands — never grey!) */
  shadowRgb: [number, number, number];
  /** Luminous sunlit highlight color */
  highlightRgb: [number, number, number];
  /** Gamma lift (<1 lifts midtones brightly while keeping dark roots crisp) */
  gamma: number;
  swatch: string;
  demoImage: string;
  roseTint?: number;
}

const SHADES: ShadeOption[] = [
  {
    id: 'champagne',
    label: 'Champagne Miel',
    shadowRgb: [108, 76, 48],
    highlightRgb: [246, 220, 178],
    gamma: 0.62,
    swatch: '#DFBA88',
    demoImage: 'images/demo-ombre.jpg',
  },
  {
    id: 'caramel',
    label: 'Caramel Doré',
    shadowRgb: [88, 52, 28],
    highlightRgb: [228, 162, 98],
    gamma: 0.72,
    swatch: '#C68652',
    demoImage: 'images/demo-balayage.jpg',
  },
  {
    id: 'polaire',
    label: 'Blond Polaire',
    shadowRgb: [118, 108, 98],
    highlightRgb: [245, 240, 232],
    gamma: 0.52,
    swatch: '#E7E2DA',
    demoImage: 'images/demo-polaire.jpg',
  },
  {
    id: 'rosegold',
    label: 'Or Rose Subtil',
    shadowRgb: [104, 62, 60],
    highlightRgb: [242, 192, 184],
    gamma: 0.66,
    swatch: '#D99E9A',
    demoImage: 'images/demo-ombre.jpg',
    roseTint: 0.22,
  },
  {
    id: 'cuivre',
    label: 'Cuivré Lumière',
    shadowRgb: [94, 38, 20],
    highlightRgb: [232, 128, 70],
    gamma: 0.74,
    swatch: '#C6724A',
    demoImage: 'images/demo-cuivre.jpg',
  },
  {
    id: 'chocolat',
    label: 'Châtain Miroir',
    shadowRgb: [42, 25, 18],
    highlightRgb: [152, 102, 72],
    gamma: 0.96,
    swatch: '#6B4736',
    demoImage: 'images/demo-ybera.jpg',
  },
];

const RITUAL_PRESETS: HairRitualPreset[] = [
  {
    id: 'ombre',
    name: 'Ombré Couture',
    shortLabel: 'Ombré',
    serviceTitle: 'Ombré Couture',
    price: 'Dès 135 €',
    badge: 'Best-Seller',
    description: 'Racines naturelles préservées fondant vers des longueurs champagne-miel soyeuses et ondulées.',
    referenceImage: 'images/lookbook-ombre.jpg',
    demoAfterImage: 'images/demo-ombre.jpg',
    defaultShadeId: 'champagne',
    defaultIntensity: 100,
    defaultGloss: 45,
  },
  {
    id: 'ybera',
    name: 'Lissage Ybera Paris',
    shortLabel: 'Ybera Paris',
    serviceTitle: 'Lissage Ybera Paris + Brushing',
    price: 'Dès 270 €',
    badge: 'Signature Luxe',
    description: 'Chevelure ultra-lisse sans frisottis, toucher soie liquide et brillance miroir longue durée.',
    referenceImage: 'images/ybera-ritual.jpg',
    demoAfterImage: 'images/demo-ybera.jpg',
    defaultShadeId: 'chocolat',
    defaultIntensity: 100,
    defaultGloss: 65,
  },
  {
    id: 'balayage',
    name: 'Balayage Solaire',
    shortLabel: 'Balayage',
    serviceTitle: 'Balayage + Coulage + Brushing',
    price: 'Dès 88 €',
    badge: 'Naturel',
    description: 'Voiles de lumière caramel doré autour du visage et mouvement brushing aérien.',
    referenceImage: 'images/hero-couture.jpg',
    demoAfterImage: 'images/demo-balayage.jpg',
    defaultShadeId: 'caramel',
    defaultIntensity: 100,
    defaultGloss: 40,
  },
  {
    id: 'polaire',
    name: 'Blond Polaire & Gloss',
    shortLabel: 'Blond Polaire',
    serviceTitle: 'Balayage + Coulage Polaire + Brushing',
    price: 'Dès 100 €',
    badge: 'Lumière Froide',
    description: 'Éclaircissement perlé haute précision et patine froide anti-reflets jaunes.',
    referenceImage: 'images/demo-polaire.jpg',
    demoAfterImage: 'images/demo-polaire.jpg',
    defaultShadeId: 'polaire',
    defaultIntensity: 100,
    defaultGloss: 45,
  },
  {
    id: 'cuivre',
    name: 'Cuivré & Wavy',
    shortLabel: 'Cuivré Wavy',
    serviceTitle: 'Couleur Lumière + Brushing Wavy',
    price: 'Dès 63 €',
    badge: 'Éclat Chaud',
    description: 'Reflets cuivrés vénitiens lumineux et ondulations souples façon éditorial.',
    referenceImage: 'images/demo-cuivre.jpg',
    demoAfterImage: 'images/demo-cuivre.jpg',
    defaultShadeId: 'cuivre',
    defaultIntensity: 100,
    defaultGloss: 50,
  },
  {
    id: 'chignon',
    name: 'Chignon Couture',
    shortLabel: 'Chignon',
    serviceTitle: 'Chignon Couture',
    price: 'Dès 40 €',
    badge: 'Mariée & Gala',
    description: 'Attache basse sculpturale avec mèches floutées et bijou de tête or rose.',
    referenceImage: 'images/lookbook-chignon.jpg',
    demoAfterImage: 'images/demo-chignon.jpg',
    defaultShadeId: 'champagne',
    defaultIntensity: 100,
    defaultGloss: 35,
  },
];

interface VirtualTryOnStudioProps {
  open: boolean;
  onClose: () => void;
  onBookLook: (serviceLabel: string) => void;
}

/** Fast 2-pass separable box blur on a 0..1 float mask for silky, Photoshop-grade hair edges */
function blurMask(mask: Float32Array, w: number, h: number, radius: number): Float32Array {
  const tmp = new Float32Array(mask.length);
  const out = new Float32Array(mask.length);
  const inv = 1 / (radius * 2 + 1);

  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let k = -radius; k <= radius; k++) {
      sum += mask[row + Math.max(0, Math.min(w - 1, k))];
    }
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum * inv;
      const addIdx = Math.min(w - 1, x + radius + 1);
      const subIdx = Math.max(0, x - radius);
      sum += mask[row + addIdx] - mask[row + subIdx];
    }
  }

  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) {
      sum += tmp[Math.max(0, Math.min(h - 1, k)) * w + x];
    }
    for (let y = 0; y < h; y++) {
      out[y * w + x] = sum * inv;
      const addY = Math.min(h - 1, y + radius + 1);
      const subY = Math.max(0, y - radius);
      sum += tmp[addY * w + x] - tmp[subY * w + x];
    }
  }
  return out;
}

/**
 * VirtualTryOnStudio — "Miroir Virtuel Doriana" (V2 Photorealistic Edition)
 * - In Demo Mode: Uses true 4K studio-retouched portraits of the exact same model for
 *   100% photographic realism across all 6 salon rituals & shades (zero synthetic flatness!).
 * - In Custom Photo / Selfie Mode: Upgraded dual-tone shadow-to-highlight gamma-curve
 *   photographic colorist engine with feathered blurred hair mask & YCbCr skin shield.
 */
export const VirtualTryOnStudio: React.FC<VirtualTryOnStudioProps> = ({
  open,
  onClose,
  onBookLook,
}) => {
  const [mode, setMode] = useState<'demo' | 'custom'>('demo');
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [activeRitualId, setActiveRitualId] = useState<HairRitualPreset['id']>('ombre');
  const [activeShadeId, setActiveShadeId] = useState<string>('champagne');
  const [shadeOverridden, setShadeOverridden] = useState<boolean>(false);
  const [intensity, setIntensity] = useState<number>(100);
  const [gloss, setGloss] = useState<number>(45);
  const [splitPos, setSplitPos] = useState<number>(50);
  const [faceOffsetY, setFaceOffsetY] = useState<number>(0);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);
  const [imageTick, setImageTick] = useState<number>(0);

  const beforeCanvasRef = useRef<HTMLCanvasElement>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  const activeRitual = RITUAL_PRESETS.find((r) => r.id === activeRitualId) ?? RITUAL_PRESETS[0];
  const activeShade = SHADES.find((s) => s.id === activeShadeId) ?? SHADES[0];

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  // Preload all 4K studio demo portraits when modal opens for 0ms instant switching
  useEffect(() => {
    if (!open) {
      stopCamera();
      return;
    }

    const urls = [
      'images/demo-portrait.jpg',
      'images/demo-ombre.jpg',
      'images/demo-polaire.jpg',
      'images/demo-ybera.jpg',
      'images/demo-balayage.jpg',
      'images/demo-cuivre.jpg',
      'images/demo-chignon.jpg',
    ];

    urls.forEach((url) => {
      if (imageCacheRef.current.has(url)) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imageCacheRef.current.set(url, img);
        setImageTick((n) => n + 1);
      };
      img.src = url;
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopCamera();
    };
  }, [open, onClose, stopCamera]);

  // Load custom photo into cache when uploaded/captured
  useEffect(() => {
    if (!customPhotoUrl) return;
    if (imageCacheRef.current.has(customPhotoUrl)) {
      setImageTick((n) => n + 1);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCacheRef.current.set(customPhotoUrl, img);
      setImageTick((n) => n + 1);
    };
    img.src = customPhotoUrl;
  }, [customPhotoUrl]);

  const handleSelectRitual = (preset: HairRitualPreset) => {
    setActiveRitualId(preset.id);
    setActiveShadeId(preset.defaultShadeId);
    setShadeOverridden(false);
    setIntensity(mode === 'demo' ? preset.defaultIntensity : 72);
    setGloss(preset.defaultGloss);
  };

  const handleSelectShade = (shade: ShadeOption) => {
    setActiveShadeId(shade.id);
    setShadeOverridden(true);
  };

  // Helper to cover-fit draw an image cleanly on a 540x720 portrait canvas
  const drawCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, W: number, H: number) => {
    const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
    const targetRatio = W / H;
    let drawW = W;
    let drawH = H;
    let dx = 0;
    let dy = 0;
    if (imgRatio > targetRatio) {
      drawH = H;
      drawW = H * imgRatio;
      dx = -(drawW - W) * 0.5;
    } else {
      drawW = W;
      drawH = W / imgRatio;
      dy = -(drawH - H) * 0.22;
    }
    ctx.drawImage(img, dx, dy, drawW, drawH);
  };

  // Render the Before & After canvases
  const renderMirror = useCallback(() => {
    const beforeCanvas = beforeCanvasRef.current;
    const afterCanvas = afterCanvasRef.current;
    if (!beforeCanvas || !afterCanvas) return;

    const W = 540;
    const H = 720;
    beforeCanvas.width = W;
    beforeCanvas.height = H;
    afterCanvas.width = W;
    afterCanvas.height = H;

    const bCtx = beforeCanvas.getContext('2d', { willReadFrequently: true });
    const aCtx = afterCanvas.getContext('2d', { willReadFrequently: true });
    if (!bCtx || !aCtx) return;

    // =========================================================================
    // PATH A — PHOTOREALISTIC 4K STUDIO DEMO MODE (100% Real Photographic Look!)
    // =========================================================================
    if (mode === 'demo') {
      const baseImg = imageCacheRef.current.get('images/demo-portrait.jpg');
      if (!baseImg) return;

      // Determine exact 4K transformed studio portrait
      const targetAfterUrl =
        activeRitualId === 'chignon' && !shadeOverridden
          ? activeRitual.demoAfterImage
          : shadeOverridden
            ? activeShade.demoImage
            : activeRitual.demoAfterImage;

      const afterImg = imageCacheRef.current.get(targetAfterUrl) ?? baseImg;

      bCtx.clearRect(0, 0, W, H);
      drawCover(bCtx, baseImg, W, H);

      aCtx.clearRect(0, 0, W, H);
      // Draw original base first, then smoothly crossfade real 4K transformed photo by intensity
      drawCover(aCtx, baseImg, W, H);
      aCtx.save();
      aCtx.globalAlpha = Math.max(0.05, Math.min(1, intensity / 100));
      drawCover(aCtx, afterImg, W, H);
      aCtx.restore();

      // Optional delicate rose-gold optical glaze when Or Rose Subtil swatch is selected
      if (activeShade.roseTint) {
        aCtx.save();
        aCtx.globalCompositeOperation = 'soft-light';
        aCtx.fillStyle = `rgba(226, 152, 156, ${activeShade.roseTint * (intensity / 100)})`;
        aCtx.fillRect(0, 0, W, H);
        aCtx.restore();
      }

      // Subtle Ybera studio gloss light sweep
      const glossStrength = (gloss / 100) * 0.16;
      if (glossStrength > 0.01) {
        const glossGrad = aCtx.createRadialGradient(
          W * 0.5,
          H * 0.24,
          30,
          W * 0.5,
          H * 0.44,
          W * 0.72
        );
        glossGrad.addColorStop(0, `rgba(255, 246, 240, ${glossStrength})`);
        glossGrad.addColorStop(1, 'rgba(255, 246, 240, 0)');
        aCtx.save();
        aCtx.globalCompositeOperation = 'screen';
        aCtx.fillStyle = glossGrad;
        aCtx.fillRect(0, 0, W, H);
        aCtx.restore();
      }
      return;
    }

    // =========================================================================
    // PATH B — CUSTOM UPLOADED PHOTO / LIVE SELFIE (Dual-Tone Gamma Colorist)
    // =========================================================================
    const customImg = customPhotoUrl ? imageCacheRef.current.get(customPhotoUrl) : null;
    if (!customImg) return;

    bCtx.clearRect(0, 0, W, H);
    drawCover(bCtx, customImg, W, H);

    const srcData = bCtx.getImageData(0, 0, W, H);
    const outData = aCtx.createImageData(W, H);
    const src = srcData.data;
    const out = outData.data;

    // Sample corner background color
    const corners = [
      (10 * W + 10) * 4,
      (10 * W + (W - 12)) * 4,
      (70 * W + 10) * 4,
      (70 * W + (W - 12)) * 4,
    ];
    let bgR = 0,
      bgG = 0,
      bgB = 0;
    corners.forEach((idx) => {
      bgR += src[idx];
      bgG += src[idx + 1];
      bgB += src[idx + 2];
    });
    bgR /= 4;
    bgG /= 4;
    bgB /= 4;

    const yShift = (faceOffsetY / 100) * H;
    const faceCx = W * 0.5;
    const faceCy = H * 0.39 + yShift;
    const faceRx = W * 0.175;
    const faceRy = H * 0.18;

    // Pass 1: Build raw probability hair mask
    const rawMask = new Float32Array(W * H);

    for (let y = 0; y < H; y++) {
      const ny = (y - yShift) / H;
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const i = idx * 4;
        const r = src[i];
        const g = src[i + 1];
        const b = src[i + 2];

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const bgDist = Math.hypot(r - bgR, g - bgG, b - bgB);
        const clothFade = ny > 0.65 ? Math.min(1, Math.max(0, (195 - lum) / 50)) : 1;
        const bgMask = clothFade * Math.min(1, Math.max(0, (bgDist - 26) / 48));

        // YCbCr skin protection
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        const inSkin = cb >= 76 && cb <= 129 && cr >= 131 && cr <= 176 && lum > 70;

        const fx = (x - faceCx) / faceRx;
        const fy = (y - faceCy) / faceRy;
        const faceDist = Math.hypot(fx, fy);
        const inNeck = ny > 0.54 && Math.abs(x - faceCx) < W * 0.19;

        let skinShield = 1.0;
        if (faceDist < 0.94) skinShield = 0.0;
        else if (faceDist < 1.2) skinShield = (faceDist - 0.94) / 0.26;
        if (inSkin && (faceDist < 1.45 || inNeck || ny > 0.66)) skinShield *= 0.05;

        const hairDx = (x - faceCx) / (W * 0.43);
        const hairDy = (y - (H * 0.45 + yShift)) / (H * 0.43);
        const envDist = Math.hypot(hairDx, hairDy);
        const envMask = Math.min(1, Math.max(0, 1 - (envDist - 0.78) / 0.3));

        const hairTone = Math.min(1, Math.max(0, (226 - lum) / 48));
        rawMask[idx] = bgMask * skinShield * envMask * hairTone;
      }
    }

    // Pass 2: Feather mask with separable 2-pass blur (radius 4px) — eliminates all ragged edges!
    const smoothMask = blurMask(rawMask, W, H, 4);

    // Pass 3: Dual-Tone Shadow-to-Highlight Gamma-Curve Photographic Blend
    const [sR, sG, sB] = activeShade.shadowRgb;
    const [hR, hG, hB] = activeShade.highlightRgb;
    const strength = (intensity / 100) * 0.78;
    const glossAmt = gloss / 100;

    for (let y = 0; y < H; y++) {
      const ny = (y - yShift) / H;
      for (let x = 0; x < W; x++) {
        const nx = x / W;
        const idx = y * W + x;
        const i = idx * 4;
        const r = src[i];
        const g = src[i + 1];
        const b = src[i + 2];
        const a = src[i + 3];

        const m = smoothMask[idx];
        if (m < 0.008) {
          out[i] = r;
          out[i + 1] = g;
          out[i + 2] = b;
          out[i + 3] = a;
          continue;
        }

        let ritualFactor = 1.0;
        if (activeRitualId === 'ombre') {
          ritualFactor = Math.min(1, Math.max(0, (ny - 0.28) / 0.36));
        } else if (activeRitualId === 'balayage') {
          const ribbon = 0.45 + 0.55 * Math.sin(nx * 34 + Math.sin(ny * 6) * 1.2);
          ritualFactor = ribbon * Math.min(1, Math.max(0.25, (ny - 0.14) / 0.38));
        } else if (activeRitualId === 'ybera') {
          ritualFactor = 0.65;
        }

        const alpha = Math.min(0.85, m * ritualFactor * strength);
        const normLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // S-curve gamma lift preserves deep rich strand shadows while illuminating midtones
        const lifted = Math.pow(Math.max(0.02, normLum), activeShade.gamma);
        const contrasted = Math.min(1, Math.max(0, (lifted - 0.12) * 1.18));

        // Dual-tone interpolation (rich natural shadow -> luminous sunlit highlight)
        const mappedR = sR + (hR - sR) * contrasted;
        const mappedG = sG + (hG - sG) * contrasted;
        const mappedB = sB + (hB - sB) * contrasted;

        // Photographic specular shine band
        const shineBand =
          Math.exp(-Math.pow((ny - 0.31) / 0.065, 2)) * glossAmt * 38 * m * (0.4 + 0.6 * normLum);

        out[i] = Math.min(255, r * (1 - alpha) + mappedR * alpha + shineBand * 1.05);
        out[i + 1] = Math.min(255, g * (1 - alpha) + mappedG * alpha + shineBand * 0.98);
        out[i + 2] = Math.min(255, b * (1 - alpha) + mappedB * alpha + shineBand * 0.92);
        out[i + 3] = a;
      }
    }

    aCtx.putImageData(outData, 0, 0);
  }, [
    mode,
    customPhotoUrl,
    activeRitualId,
    activeRitual,
    activeShade,
    shadeOverridden,
    intensity,
    gloss,
    faceOffsetY,
    imageTick,
  ]);

  useEffect(() => {
    if (!open) return;
    renderMirror();
  }, [open, renderMirror]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPhotoUrl(reader.result);
        setMode('custom');
        setIntensity(72);
        setFaceOffsetY(0);
      }
    };
    reader.readAsDataURL(file);
  };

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

  const handleCaptureSelfie = () => {
    const video = videoRef.current;
    if (!video) return;
    const snap = document.createElement('canvas');
    snap.width = video.videoWidth || 720;
    snap.height = video.videoHeight || 960;
    const ctx = snap.getContext('2d');
    if (!ctx) return;
    ctx.translate(snap.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, snap.width, snap.height);
    const dataUrl = snap.toDataURL('image/jpeg', 0.92);
    stopCamera();
    setCustomPhotoUrl(dataUrl);
    setMode('custom');
    setIntensity(72);
    setFaceOffsetY(0);
  };

  const updateSplitFromPointer = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.max(4, Math.min(96, pct)));
  };

  const handleDownloadCard = () => {
    const afterCanvas = afterCanvasRef.current;
    if (!afterCanvas) return;
    const out = document.createElement('canvas');
    out.width = 640;
    out.height = 880;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    const bg = ctx.createLinearGradient(0, 0, 640, 880);
    bg.addColorStop(0, '#FAF7F5');
    bg.addColorStop(0.5, '#F4E2E5');
    bg.addColorStop(1, '#FAF5F3');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 880);

    ctx.drawImage(afterCanvas, 50, 42, 540, 720);
    ctx.strokeStyle = '#C99384';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 36, 552, 732);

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
    ctx.fillText(
      `${SALON_INFO.addressLine1}, ${SALON_INFO.addressLine2} · Tél. ${SALON_INFO.phoneDisplay}`,
      320,
      858
    );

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
        className="mx-auto my-2 w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#C99384]/45 bg-[#FAF7F5] shadow-[0_44px_120px_-20px_rgba(32,22,19,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Luxury Bar — strictly 1-line title */}
        <div className="bg-blush-marble marble-veins relative flex items-center justify-between gap-3 border-b border-[#C99384]/30 px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E] whitespace-nowrap">
              <Wand2 className="h-3 w-3" />
              Projection Réaliste 4K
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
            <div className="no-scrollbar mb-3.5 flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:justify-center sm:overflow-visible">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={() => {
                  stopCamera();
                  setMode('demo');
                  setIntensity(100);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-2 font-brand text-[9px] sm:text-[10px] uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                  mode === 'demo' && !cameraActive
                    ? 'border-[#4A423D] bg-[#4A423D] text-[#FAF7F5] font-semibold'
                    : 'border-[#C99384]/40 bg-white text-[#5C544E] hover:border-[#4A423D]'
                }`}
              >
                Démo Studio 4K
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                  mode === 'custom' && !cameraActive
                    ? 'border-[#4A423D] bg-[#4A423D] text-[#FAF7F5]'
                    : 'border-[#C99384]/50 bg-white text-[#4A423D] hover:border-[#4A423D]'
                }`}
              >
                <Upload className="h-3.5 w-3.5 text-[#C99384]" />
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
            </div>

            {cameraError && (
              <p className="mb-3 rounded-xl border border-[#C99384]/40 bg-[#F7EAEC] px-4 py-2 text-xs text-[#6C625B]">
                {cameraError}
              </p>
            )}

            {/* Mirror Frame */}
            <div className="relative w-full max-w-[400px] rounded-[26px] border-2 border-white bg-white p-2 shadow-[0_28px_70px_-24px_rgba(92,68,62,0.3)]">
              {cameraActive ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#2D2521]">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="h-full w-full -scale-x-100 object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-56 w-44 rounded-full border-2 border-dashed border-[#F0D4CA]/80" />
                  </div>
                  <button
                    onClick={handleCaptureSelfie}
                    className="btn-couture absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-rosegold-metallic px-6 py-3 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3A2D28] shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    <Camera className="h-4 w-4" />
                    Capturer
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
                  className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-[20px] bg-[#F5E6E8] cursor-ew-resize touch-none"
                >
                  <canvas
                    ref={afterCanvasRef}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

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

                  {/* Crisp Single-Line Labels Avant / Après */}
                  <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-[#3A2F2B]/75 px-3 py-1 font-brand text-[9px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md whitespace-nowrap">
                    Avant
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-rosegold-metallic px-3 py-1 font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[#3A2D28] shadow-sm whitespace-nowrap">
                    Après · {shadeOverridden ? activeShade.label : activeRitual.shortLabel}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-2.5 text-center text-[11px] text-[#7D726B]">
              Glissez <strong>Avant ↔ Après</strong> pour comparer en direct.
            </p>
          </div>

          {/* RIGHT: Rituals, Shades & Precision Controls */}
          <div className="min-w-0 lg:col-span-7 flex flex-col justify-between space-y-5">
            {/* Step 1: Salon Rituals */}
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                1 · Choisissez un Rituel du Salon
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {RITUAL_PRESETS.map((preset) => {
                  const isActive = preset.id === activeRitualId;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handleSelectRitual(preset)}
                      className={`group relative rounded-2xl border p-3 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-[#4A423D] bg-[#4A423D] text-[#FAF7F5] shadow-md'
                          : 'border-[#C99384]/30 bg-white text-[#4A423D] hover:border-[#9C6B5E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-brand text-[8px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap ${
                            isActive ? 'text-[#E7C3B7]' : 'text-[#9C6B5E]'
                          }`}
                        >
                          {preset.badge}
                        </span>
                        <span
                          className={`font-serif-editorial text-xs sm:text-sm whitespace-nowrap ${
                            isActive ? 'text-[#FAF7F5]' : 'text-[#6C625B]'
                          }`}
                        >
                          {preset.price}
                        </span>
                      </div>
                      <p className="mt-1 font-serif-editorial text-base sm:text-lg font-medium leading-tight truncate">
                        {preset.name}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#6C625B]">
                <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#C99384]" />
                {activeRitual.description}
              </p>
            </div>

            {/* Step 2: Shade Palette */}
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                2 · Nuance &amp; Reflets sur-mesure
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {SHADES.map((shade) => {
                  const isSelected = shade.id === activeShadeId;
                  return (
                    <button
                      key={shade.id}
                      onClick={() => handleSelectShade(shade)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition cursor-pointer ${
                        isSelected
                          ? 'border-[#4A423D] bg-[#F7EAEC]'
                          : 'border-[#C99384]/25 bg-white hover:border-[#C99384]'
                      }`}
                    >
                      <span
                        className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white shadow-inner"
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
            <div className="rounded-2xl border border-[#C99384]/25 bg-white p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C6B5E] whitespace-nowrap">
                  3 · Dosage &amp; Éclat
                </p>
                <div className="flex items-center gap-3">
                  {mode === 'custom' && (
                    <button
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6C625B] hover:text-[#4A423D] whitespace-nowrap cursor-pointer"
                    >
                      <SlidersHorizontal className="h-3 w-3 text-[#C99384]" />
                      Cadrage
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setIntensity(mode === 'demo' ? 100 : 72);
                      setGloss(activeRitual.defaultGloss);
                      setFaceOffsetY(0);
                      setSplitPos(50);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#8E837C] hover:text-[#4A423D] whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Intensité</span>
                    <span className="font-semibold text-[#9C6B5E]">{intensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Brillance Ybera</span>
                    <span className="font-semibold text-[#9C6B5E]">{gloss}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={gloss}
                    onChange={(e) => setGloss(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>
              </div>

              {mode === 'custom' && showAdvanced && (
                <label className="block border-t border-[#C99384]/20 pt-3">
                  <div className="flex justify-between text-xs text-[#5C544E]">
                    <span>Hauteur du visage</span>
                    <span className="font-semibold text-[#9C6B5E]">
                      {faceOffsetY > 0 ? `+${faceOffsetY}` : faceOffsetY}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={faceOffsetY}
                    onChange={(e) => setFaceOffsetY(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#C99384] cursor-pointer"
                  />
                </label>
              )}
            </div>

            {/* Final Action Bar */}
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                onClick={() => {
                  onClose();
                  onBookLook(`${activeRitual.serviceTitle} · Projection ${activeShade.label}`);
                }}
                className="btn-couture flex flex-1 items-center justify-center gap-2 rounded-full bg-[#4A423D] px-6 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#E7C3B7]" />
                Réserver ({activeRitual.price})
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={handleDownloadCard}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white px-5 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap transition hover:border-[#4A423D] hover:bg-[#F7EAEC] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#C99384]" />
                Enregistrer PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
