import React from 'react';
import { ArrowUpRight, Film, Instagram, Sparkles } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';
import { Tilt3DCard } from './Tilt3DCard';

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
 * InstagramReelShowcase — Couture Cinema Section displaying Doriana's real
 * Instagram video (https://www.instagram.com/p/C7NAJLRtaBG/) natively embedded
 * beside her 2 signature Instagram client transformations.
 */
export const InstagramReelShowcase: React.FC<InstagramReelShowcaseProps> = ({
  id = 'v6-video',
  onBookLook,
}) => {
  const { data } = useSalonCms();
  const info = data.salonInfo;
  const embedSrc = toInstagramEmbedUrl(info.featuredReelUrl);

  return (
    <section
      id={id}
      className="relative scroll-mt-24 border-y border-[var(--border-accent)] bg-blush-marble marble-veins py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Film className="h-3.5 w-3.5" />
              En Mouvement · Reel Officiel
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.8rem,6.5vw,3.4rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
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

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Live Native Embedded Instagram Video Reel in Rose Couture Bezel */}
          <div className="min-w-0 lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[390px] rounded-[30px] border-2 border-white bg-white p-2.5 shadow-[0_34px_85px_-24px_rgba(23,18,21,0.34)]">
              <div className="relative overflow-hidden rounded-[22px] bg-[#171215]">
                <iframe
                  src={embedSrc}
                  title="Vidéo Instagram — Le Salon by Doriana"
                  className="h-[540px] sm:h-[580px] w-full border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Doriana's 2 Featured Instagram Realizations + Direct Booking */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div className="glass-pearl rounded-[26px] p-6 sm:p-8 space-y-3">
              <p className="inline-flex items-center gap-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.26em] text-[var(--rose-vivid)] whitespace-nowrap">
                <Sparkles className="h-3.5 w-3.5" />
                Vraies Clientes · {info.instagramHandle}
              </p>
              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-light text-[var(--ink-primary)]">
                L’Éclat en <span className="italic text-rosegold-metallic">Direct du Salon</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                Découvrez le mouvement, la brillance et les fondus réalisés chaque semaine au salon à Baudour. Blonds perlés, franges rideaux couture et ombrés miel sur-mesure.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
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
              ].map((card) => (
                <Tilt3DCard
                  key={card.title}
                  maxTilt={7}
                  className="group rounded-[26px] border-2 border-white bg-white p-2 shadow-lg"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[var(--bg-soft)]">
                    <img
                      src={card.src}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171215]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="font-brand text-[8px] uppercase tracking-[0.24em] text-[#ffd0e2]">
                        {card.price}
                      </p>
                      <h4 className="mt-0.5 font-serif-editorial text-2xl font-light leading-tight">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-[11px] text-white/80">{card.note}</p>
                      <button
                        onClick={() => onBookLook(card.title)}
                        className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3.5 py-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[#171215] transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
                      >
                        Réserver ce look <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
