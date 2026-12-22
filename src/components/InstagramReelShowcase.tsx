import React from 'react';
import { ArrowUpRight, Film, Instagram, Play, Sparkles } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';

interface InstagramReelShowcaseProps {
  id?: string;
  onBookLook: (title: string) => void;
}

/** Convert any Instagram /p/CODE or /reel/CODE URL into an official embeddable URL */
function toInstagramEmbedUrl(rawUrl: string): string {
  const match = rawUrl.match(/instagram\.com\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/i);
  if (match && match[1]) {
    return `https://www.instagram.com/p/${match[1]}/embed/`;
  }
  return 'https://www.instagram.com/p/C7NAJLRtaBG/embed/';
}

/**
 * InstagramReelShowcase — Matching Architectural 3-Column Couture Showcase:
 * - Equal-height 560px cards on desktop matching DorianaTeamSection pixel-for-pixel
 * - Left: Live Instagram video reel | Center & Right: 2 real Instagram client transformations
 */
export const InstagramReelShowcase: React.FC<InstagramReelShowcaseProps> = ({
  id = 'v6-video',
  onBookLook,
}) => {
  const { data } = useSalonCms();
  const info = data.salonInfo;
  const embedSrc = toInstagramEmbedUrl(info.featuredReelUrl);

  const featuredPhotos = [
    {
      src: 'images/real/insta-1.jpg',
      title: 'Blond Perlé & Frange Rideau',
      price: 'Dès 100 €',
      note: 'Balayage lumineux & brushing glamour.',
    },
    {
      src: 'images/real/insta-2.jpg',
      title: 'Duo Balayage & Ombré Miel',
      price: 'Dès 88 €',
      note: 'Fini lisse miroir ou ondulations dorées.',
    },
  ];

  return (
    <section
      id={id}
      className="relative scroll-mt-24 border-b border-[var(--border-accent)] bg-blush-marble marble-veins py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Clean Aligned Header with Hairline Rule */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-accent)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Film className="h-3.5 w-3.5" />
              En Mouvement · {info.instagramHandle}
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.85rem,6.5vw,3.4rem)] font-light leading-none text-[var(--ink-primary)] whitespace-nowrap">
              Vidéo &amp; <span className="italic text-rosegold-metallic">Instagram</span>
            </h2>
          </div>

          <a
            href={info.featuredReelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-white whitespace-nowrap transition hover:bg-[var(--rose-vivid)]"
          >
            <Instagram className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
            Voir sur Instagram
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Equal-Height 3-Column Showcase (Exact 560px alignment with DorianaTeamSection) */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* COL 1 (4/12): Live Native Embedded Instagram Video Reel */}
          <div className="min-w-0 lg:col-span-4">
            <div className="flex h-[560px] w-full flex-col overflow-hidden rounded-[26px] border border-[var(--border-accent)] bg-white shadow-[0_24px_60px_-24px_rgba(23,18,21,0.22)]">
              <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-accent)] bg-[var(--bg-soft)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--rose-vivid)] whitespace-nowrap">
                  <Play className="h-3 w-3 fill-[var(--rose-vivid)]" />
                  Reel Coiffures
                </span>
                <span className="font-brand text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)] whitespace-nowrap">
                  {info.instagramHandle}
                </span>
              </div>
              <div className="relative flex-1 w-full overflow-hidden bg-white">
                <iframe
                  src={embedSrc}
                  title="Vidéo Instagram — Le Salon by Doriana"
                  className="h-full w-full border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* COL 2 & COL 3 (4/12 each): 2 Featured Real Instagram Photos (Exact Same 560px Height) */}
          {featuredPhotos.map((card) => (
            <div key={card.title} className="min-w-0 lg:col-span-4">
              <div className="group relative h-[460px] lg:h-[560px] w-full overflow-hidden rounded-[26px] border border-[var(--border-accent)] bg-white shadow-[0_24px_60px_-24px_rgba(23,18,21,0.24)]">
                <img
                  src={card.src}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171215]/88 via-[#171215]/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 font-brand text-[8px] font-semibold uppercase tracking-[0.2em] text-[var(--rose-vivid)] backdrop-blur-md">
                    <Sparkles className="h-2.5 w-2.5" />
                    Vraie Cliente
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#ffd0e2]">
                    {card.price}
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-2xl sm:text-[1.7rem] font-light leading-tight">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80">{card.note}</p>
                  <button
                    onClick={() => onBookLook(card.title)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-4 py-2 font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[#171215] transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
                  >
                    Réserver ce look <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
