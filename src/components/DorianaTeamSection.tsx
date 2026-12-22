import React from 'react';
import { ArrowUpRight, Calendar, Heart, Instagram, Play, Sparkles, Star, Users } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';
import { Tilt3DCard } from './Tilt3DCard';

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
 * DorianaTeamSection — Dedicated "Doriana et son équipe" showcase featuring:
 * - Official Instagram presentation video (https://www.instagram.com/p/DUYtn7aAi-C/)
 * - Real team portrait photo (images/real/team-doriana.jpg) in a 3D tilt frame
 * - Editable salon story & 3 signature pillars synced with AdminConsoleModal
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
        {/* Strictly 1-line editorial header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Users className="h-3.5 w-3.5" />
              L’Âme du Salon · Baudour
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.7rem,6.2vw,3.35rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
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
            Vidéo de Présentation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Main 12-col Couture Layout */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Official Instagram Presentation Video */}
          <div className="min-w-0 lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[390px] rounded-[30px] border-2 border-[var(--border-accent)] bg-blush-marble p-2.5 shadow-[0_34px_85px_-24px_rgba(23,18,21,0.3)]">
              <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 font-brand text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--rose-vivid)] whitespace-nowrap">
                  <Play className="h-3 w-3 fill-[var(--rose-vivid)]" />
                  Présentation Officielle
                </span>
                <span className="font-brand text-[9px] uppercase tracking-[0.16em] text-[var(--ink-muted)] whitespace-nowrap">
                  {info.instagramHandle}
                </span>
              </div>
              <div className="relative overflow-hidden rounded-[22px] bg-[#171215]">
                <iframe
                  src={embedSrc}
                  title="Vidéo de présentation — Doriana et son équipe"
                  className="h-[540px] sm:h-[580px] w-full border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Real Team Portrait + Story & Values */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div className="grid items-stretch gap-6 sm:grid-cols-12">
              {/* Real Team Photo in 3D Tilt Frame */}
              <div className="min-w-0 sm:col-span-6">
                <Tilt3DCard
                  maxTilt={7}
                  className="h-full rounded-[28px] border-2 border-[var(--border-accent)] bg-white p-2 shadow-xl"
                >
                  <div className="relative aspect-[4/4.6] sm:aspect-auto sm:h-full sm:min-h-[340px] w-full overflow-hidden rounded-[22px] bg-[var(--bg-soft)]">
                    <img
                      src={info.teamPhoto}
                      alt="Doriana et son équipe — Le Salon by Doriana à Baudour"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171215]/85 via-[#171215]/25 to-transparent p-4 text-white">
                      <p className="inline-flex items-center gap-1 font-brand text-[8px] uppercase tracking-[0.24em] text-[#ffd0e2] whitespace-nowrap">
                        <Heart className="h-2.5 w-2.5 fill-[#ff8eb5] text-[#ff8eb5]" />
                        Le Salon by Doriana
                      </p>
                      <p className="mt-0.5 font-serif-editorial text-2xl font-light whitespace-nowrap">
                        Doriana &amp; son Équipe
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>

              {/* Editorial Bio & Rating Card */}
              <div className="min-w-0 sm:col-span-6 flex flex-col justify-between rounded-[28px] border border-[var(--border-accent)] bg-blush-marble p-6 sm:p-7 space-y-5">
                <div className="space-y-3.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-white/90 px-3 py-1">
                    <Star className="h-3 w-3 fill-[var(--rose-vivid)] text-[var(--rose-vivid)]" />
                    <span className="font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-primary)] whitespace-nowrap">
                      {info.rating}/5 · {info.reviewCount} Avis Vérifiés
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-[clamp(1.5rem,5.2vw,1.9rem)] font-light leading-tight text-[var(--ink-primary)] whitespace-nowrap">
                    Talent, Écoute &amp; <span className="italic text-rosegold-metallic">Sourire</span>
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {info.teamBio}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <p className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 text-xs italic text-[var(--ink-secondary)]">
                    « Des filles exceptionnelles, talentueuses, chaque rendez-vous est une bouffée de fraîcheur, de rires et de bonne humeur. »
                    <span className="mt-1 block not-italic font-brand text-[9px] uppercase tracking-[0.18em] text-[var(--rose-vivid)]">
                      — Catherine · Avis vérifié Salonkee
                    </span>
                  </p>

                  <button
                    onClick={() => onOpenBooking()}
                    className="btn-couture inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
                    Rencontrer l’Équipe · RDV
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Clean Signature Pillars */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-page)] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--rose-vivid)]" />
                      <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] truncate">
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
        </div>
      </div>
    </section>
  );
};
