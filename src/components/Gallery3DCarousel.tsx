import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Instagram,
  Pause,
  Play,
  Plus,
  Sparkles,
  X,
  ArrowUpRight,
  Rotate3d,
} from 'lucide-react';
import { REAL_SALON_GALLERY, SALON_INFO } from '../data/salonData';

export interface Gallery3DItem {
  id: string;
  title: string;
  category: string;
  group: 'coiffure' | 'salon';
  priceHint: string;
  image: string;
  note: string;
}

const INITIAL_ITEMS: Gallery3DItem[] = [
  ...REAL_SALON_GALLERY.slice(0, 5).map((item) => ({
    ...item,
    group: 'coiffure' as const,
  })),
  {
    id: 'real-cover-card',
    title: 'Les Miroirs en Arche',
    category: 'Le Salon · Baudour',
    group: 'salon',
    priceHint: '60 Rue Chêne Hayette',
    image: 'images/real/real-cover.jpg',
    note: 'Notre écrin rose poudré lumineux avec 3 grands miroirs en arche.',
  },
  ...REAL_SALON_GALLERY.slice(5).map((item) => ({
    ...item,
    group: 'salon' as const,
  })),
];

interface Gallery3DCarouselProps {
  onBookLook: (title: string) => void;
}

/**
 * Gallery3DCarousel — Interactive 3D Cylinder / Coverflow Photo Gallery
 * - Smooth drag / finger swipe with inertial momentum physics
 * - Click any side photo to smoothly rotate it into the 3D center spotlight
 * - Filter between "Toutes", "Réalisations Coiffure", and "Le Salon"
 * - Fullscreen 4K Lightbox with direct Salonkee booking CTA
 * - Live "+ Ajouter photos Insta" picker to test any extra Instagram photos right in the 3D ring!
 */
export const Gallery3DCarousel: React.FC<Gallery3DCarouselProps> = ({ onBookLook }) => {
  const [items, setItems] = useState<Gallery3DItem[]>(INITIAL_ITEMS);
  const [filter, setFilter] = useState<'all' | 'coiffure' | 'salon'>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [lightboxItem, setLightboxItem] = useState<Gallery3DItem | null>(null);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartX = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredItems =
    filter === 'all' ? items : items.filter((it) => it.group === filter);

  const count = filteredItems.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const activeItem = filteredItems[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  // Gentle auto-orbit that pauses during drag or lightbox
  useEffect(() => {
    if (!autoPlay || isDragging || lightboxItem || count <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(id);
  }, [autoPlay, isDragging, lightboxItem, count]);

  const step = (dir: number) => {
    setActiveIndex((prev) => (prev + dir + count) % count);
  };

  // Drag / Touch swipe interaction
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    setDragOffset(0);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    if (dragOffset < -45) step(1);
    else if (dragOffset > 45) step(-1);
    setDragOffset(0);
    setIsDragging(false);
  };

  // Allow user/Doriana to drop extra Instagram photos directly into the live 3D carousel
  const handleAddInstaPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const newItem: Gallery3DItem = {
          id: `insta-${Date.now()}-${idx}`,
          title: 'Photo Instagram Doriana',
          category: '@LESALONBYDORIANA',
          group: 'coiffure',
          priceHint: 'Sur Rendez-vous',
          image: reader.result,
          note: 'Réalisation importée depuis votre galerie Instagram.',
        };
        setItems((prev) => [newItem, ...prev]);
        setFilter('all');
        setActiveIndex(0);
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <section
      id="v6-galerie"
      className="relative overflow-hidden py-16 sm:py-24 bg-[var(--bg-page)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Row — strictly single-line headings */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Rotate3d className="h-3.5 w-3.5" />
              Carrousel 3D Interactif · Glisser ou Cliquer
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.85rem,6.5vw,3.5rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
              Galerie <span className="italic text-rosegold-metallic">3D</span> du Salon
            </h2>
          </div>

          <div className="no-scrollbar flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 md:w-auto md:overflow-visible">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddInstaPhotos}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[var(--rose-vivid)]/40 bg-white px-4 py-2 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--rose-vivid)] whitespace-nowrap transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter photos Insta
            </button>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-white whitespace-nowrap transition hover:bg-[var(--rose-vivid)]"
            >
              <Instagram className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
              {SALON_INFO.instagramHandle}
            </a>
          </div>
        </div>

        {/* Filter Pills + Auto-Spin Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: `Tout voir (${items.length})` },
                {
                  id: 'coiffure',
                  label: `Réalisations (${items.filter((i) => i.group === 'coiffure').length})`,
                },
                {
                  id: 'salon',
                  label: `Le Salon (${items.filter((i) => i.group === 'salon').length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2 font-brand text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[var(--ink-primary)] text-white shadow-md'
                    : 'border border-[var(--border-accent)] bg-white text-[var(--ink-secondary)] hover:border-[var(--rose-vivid)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-white px-3.5 py-1.5 font-brand text-[9px] uppercase tracking-[0.18em] text-[var(--ink-secondary)] whitespace-nowrap hover:border-[var(--rose-vivid)] cursor-pointer"
            >
              {autoPlay ? <Pause className="h-3 w-3 text-[var(--rose-vivid)]" /> : <Play className="h-3 w-3 text-[var(--rose-vivid)]" />}
              {autoPlay ? 'Rotation Auto' : 'Pause'}
            </button>
            <button
              onClick={() => step(-1)}
              aria-label="Photo précédente"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-accent)] bg-white text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Photo suivante"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-accent)] bg-white text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* INTERACTIVE 3D COVERFLOW / CYLINDER STAGE                         */}
        {/* ================================================================= */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`relative mt-8 flex h-[430px] sm:h-[510px] w-full select-none items-center justify-center overflow-hidden rounded-[32px] border border-[var(--border-accent)] bg-blush-marble marble-veins touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ perspective: '1250px' }}
        >
          {/* Ambient radial rose spotlight behind center 3D card */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(255,102,156,0.45) 0%, rgba(232,185,104,0.22) 55%, transparent 75%)',
            }}
          />

          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {filteredItems.map((item, idx) => {
              // Shortest circular signed offset from center
              let delta = idx - safeIndex;
              if (delta > count / 2) delta -= count;
              if (delta < -count / 2) delta += count;

              const abs = Math.abs(delta);
              const isVisible = abs <= 2;
              if (!isVisible) return null;

              const dragShift = dragOffset * 0.35;
              const translateX = delta * 235 + dragShift;
              const translateZ = -abs * 155;
              const rotateY = -delta * 34;
              const scale = delta === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
              const opacity = delta === 0 ? 1 : abs === 1 ? 0.82 : 0.45;
              const zIndex = 30 - abs * 10;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (Math.abs(dragOffset) > 10) return;
                    if (delta === 0) setLightboxItem(item);
                    else setActiveIndex(idx);
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transition: isDragging
                      ? 'none'
                      : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease',
                  }}
                  className="absolute w-[250px] sm:w-[300px] rounded-[26px] border-2 border-white bg-white p-2 shadow-[0_34px_75px_-22px_rgba(23,18,21,0.38)] cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[var(--bg-soft)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171215]/80 via-[#171215]/10 to-transparent" />

                    {/* Top badge on active front card */}
                    {delta === 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxItem(item);
                        }}
                        aria-label="Agrandir la photo"
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[var(--ink-primary)] backdrop-blur-md shadow-md transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
                      >
                        <Expand className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="font-brand text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ffd0e2] whitespace-nowrap">
                        {item.category}
                      </p>
                      <h3 className="mt-0.5 font-serif-editorial text-2xl font-light leading-tight truncate">
                        {item.title}
                      </h3>
                      <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2 text-[11px]">
                        <span className="text-[#ffe2ec] font-medium whitespace-nowrap">
                          {item.priceHint}
                        </span>
                        {delta === 0 && (
                          <span className="inline-flex items-center gap-1 font-brand text-[9px] uppercase tracking-[0.18em] text-white">
                            Agrandir <Sparkles className="h-3 w-3 text-[#f9dfa0]" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Caption + Direct Booking Bar */}
        {activeItem && (
          <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[var(--border-accent)] bg-white px-5 py-4 sm:flex-row sm:px-7 shadow-sm">
            <div className="text-center sm:text-left">
              <p className="font-brand text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--rose-vivid)]">
                {safeIndex + 1} / {count} · {activeItem.category}
              </p>
              <p className="mt-0.5 font-serif-editorial text-xl sm:text-2xl text-[var(--ink-primary)]">
                {activeItem.title} — <span className="text-sm font-sans text-[var(--ink-muted)]">{activeItem.note}</span>
              </p>
            </div>

            <button
              onClick={() => onBookLook(activeItem.title)}
              className="btn-couture inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
            >
              Réserver ce look
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--gold-light)]" />
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen 4K Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#140E12]/80 p-4 backdrop-blur-lg"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/20 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label="Fermer"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#171215]/75 text-white backdrop-blur-md hover:bg-[var(--rose-vivid)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[68vh] w-full bg-[#171215] object-contain"
            />
            <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-brand text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--rose-vivid)]">
                  {lightboxItem.category} · {lightboxItem.priceHint}
                </p>
                <h3 className="mt-1 font-serif-editorial text-3xl text-[var(--ink-primary)]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{lightboxItem.note}</p>
              </div>
              <button
                onClick={() => {
                  const title = lightboxItem.title;
                  setLightboxItem(null);
                  onBookLook(title);
                }}
                className="btn-couture inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
              >
                Réserver sur Salonkee
                <ArrowUpRight className="h-4 w-4 text-[var(--gold-light)]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
