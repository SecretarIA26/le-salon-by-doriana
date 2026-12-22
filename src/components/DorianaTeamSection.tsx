import React from 'react';
import { ArrowUpRight, Calendar, Heart, Instagram, Play, Sparkles, Star, Users } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';

interface DorianaTeamSectionProps {
  id?: string;
  onOpenBooking: (service?: string) => void;
}

/** Convert any Instagram /p/CODE or /reel/CODE URL into an official embeddable URL */
function toInstagramEmbedUrl(rawUrl: string): string {
  const match = rawUrl.match(/instagram\.com\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/i);
  if (match && match[1]) {
    return `https://www.instagram.com/p/${match[1]}/embed/`;
  }
  return 'https://www.instagram.com/p/DUYtn7aAi-C/embed/';
}

/**
 * DorianaTeamSection — Symmetrical, pixel-aligned 3-column Haute Couture Triptych:
 * - Equal-height 560px cards on desktop (Story | Real Team Portrait | Official Instagram Video)
 * - Clean full-width architectural 3-pillar bar spanning the entire grid underneath
 * - Strictly single-line headings on mobile & desktop
 */
export const DorianaTeamSection: React.FC<DorianaTeamSectionProps> = ({
  id = 'doriana-equipe',
  onOpenBooking,
}) => {
  const { data } = useSalonCms();
  const info = data.salonInfo;
  const embedSrc = toInstagramEmbedUrl(info.teamIntroReelUrl);

  return (
    <section
      id={id}
      className="relative scroll-mt-24 border-y border-[var(--border-accent)] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Clean Aligned Header with Hairline Rule */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-accent)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Users className="h-3.5 w-3.5" />
              L’Âme du Salon · Baudour
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.85rem,6.5vw,3.4rem)] font-light leading-none text-[var(--ink-primary)] whitespace-nowrap">
              Doriana &amp; <span className="italic text-rosegold-metallic">son Équipe</span>
            </h2>
          </div>

          <a
            href={info.teamIntroReelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--rose-vivid)]/40 bg-[var(--bg-soft)] px-5 py-2.5 font-brand text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-primary)] whitespace-nowrap transition hover:bg-[var(--rose-vivid)] hover:text-white"
          >
            <Instagram className="h-3.5 w-3.5 text-[var(--rose-vivid)]" />
            Voir sur Instagram
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Symmetrical Equal-Height 3-Column Triptych (Exact Same Height & Border Radius) */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* COL 1 (4/12): Editorial Story + Verified Quote + CTA */}
          <div className="min-w-0 lg:col-span-4 flex flex-col justify-between rounded-[26px] border border-[var(--border-accent)] bg-blush-marble p-6 sm:p-7 lg:h-[560px]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-white/95 px-3.5 py-1.5 shadow-xs">
                <Star className="h-3 w-3 fill-[var(--rose-vivid)] text-[var(--rose-vivid)]" />
                <span className="font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-primary)] whitespace-nowrap">
                  {info.rating}/5 · {info.reviewCount} Avis Vérifiés
                </span>
              </div>

              <h3 className="font-serif-editorial text-[clamp(1.65rem,5.4vw,2.15rem)] font-light leading-tight text-[var(--ink-primary)] whitespace-nowrap">
                Talent, Écoute &amp; <span className="italic text-rosegold-metallic">Sourire</span>
              </h3>

              <p className="text-[13px] sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                {info.teamBio}
              </p>
            </div>

            <div className="mt-6 space-y-3.5">
              <blockquote className="rounded-2xl border border-white/90 bg-white/88 p-4 text-xs leading-relaxed italic text-[var(--ink-secondary)] shadow-xs">
                « Des filles exceptionnelles, talentueuses, chaque rendez-vous est une bouffée de fraîcheur, de rires et de bonne humeur. »
                <footer className="mt-2 not-italic font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--rose-vivid)]">
                  — Catherine · Avis vérifié Salonkee
                </footer>
              </blockquote>

              <button
                onClick={() => onOpenBooking()}
                className="btn-couture inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
                Rencontrer l’Équipe · RDV
              </button>
            </div>
          </div>

          {/* COL 2 (4/12): Clean Full-Bleed Real Team Portrait */}
          <div className="min-w-0 lg:col-span-4">
            <div className="group relative h-[460px] lg:h-[560px] w-full overflow-hidden rounded-[26px] border border-[var(--border-accent)] bg-[var(--bg-soft)] shadow-[0_24px_60px_-24px_rgba(23,18,21,0.28)]">
              <img
                src={info.teamPhoto}
                alt="Doriana et son équipe — Le Salon by Doriana à Baudour"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171215]/85 via-[#171215]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="inline-flex items-center gap-1.5 font-brand text-[9px] uppercase tracking-[0.24em] text-[#ffd0e2] whitespace-nowrap">
                  <Heart className="h-3 w-3 fill-[#ff8eb5] text-[#ff8eb5]" />
                  Le Salon by Doriana · Baudour
                </p>
                <p className="mt-1 font-serif-editorial text-3xl font-light whitespace-nowrap">
                  Doriana &amp; son Équipe
                </p>
              </div>
            </div>
          </div>

          {/* COL 3 (4/12): Official Instagram Presentation Video (Exact Same 560px Height) */}
          <div className="min-w-0 lg:col-span-4">
            <div className="flex h-[560px] w-full flex-col overflow-hidden rounded-[26px] border border-[var(--border-accent)] bg-white shadow-[0_24px_60px_-24px_rgba(23,18,21,0.22)]">
              <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-accent)] bg-[var(--bg-soft)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--rose-vivid)] whitespace-nowrap">
                  <Play className="h-3 w-3 fill-[var(--rose-vivid)]" />
                  Vidéo de Présentation
                </span>
                <span className="font-brand text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)] whitespace-nowrap">
                  {info.instagramHandle}
                </span>
              </div>
              <div className="relative flex-1 w-full overflow-hidden bg-white">
                <iframe
                  src={embedSrc}
                  title="Vidéo de présentation — Doriana et son équipe"
                  className="h-full w-full border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

        {/* Unified Full-Width 3-Column Foundation Strip (100% aligned with the 3 cards above) */}
        <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-accent)] rounded-[22px] border border-[var(--border-accent)] bg-[var(--bg-page)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              icon: Sparkles,
              title: 'Diagnostic Sur-Mesure',
              desc: 'Nous prenons le temps d’écouter vos envies et la nature de vos cheveux.',
            },
            {
              icon: Heart,
              title: 'Ambiance Cocoon',
              desc: 'Spontanéité, sourires et moment rien que pour vous à Baudour.',
            },
            {
              icon: Star,
              title: 'Formations & Ybera',
              desc: 'Maîtrise continue des techniques Ombré, Balayage & Lissage Ybera Paris.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="px-6 py-5">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--rose-vivid)]" />
                  <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-primary)] whitespace-nowrap">
                    {pillar.title}
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
