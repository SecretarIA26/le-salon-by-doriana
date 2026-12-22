import React, { useEffect } from 'react';
import { X, Calendar, Phone, Car, Banknote, Clock, ArrowUpRight, Sparkles } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';

interface BookingModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, initialService, onClose }) => {
  const { data } = useSalonCms();
  const info = data.salonInfo;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const openHoursSummary = info.hours
    .filter((h) => h.open)
    .map((h) => `${h.days} ${h.time}`)
    .join(' · ');

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171215]/55 p-4 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-[28px] border border-[var(--border-accent)] bg-[var(--bg-page)] shadow-[0_40px_100px_-20px_rgba(23,18,21,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Blush marble luxury header */}
        <div className="bg-blush-marble marble-veins relative border-b border-[var(--border-accent)] px-7 py-7 sm:px-9">
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ink-primary)]/15 bg-white/80 text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <p className="inline-flex items-center gap-2 font-brand text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--rose-vivid)]">
            <Sparkles className="h-3.5 w-3.5" />
            Conciergerie Réservation
          </p>
          <h3 id="booking-modal-title" className="mt-2 font-serif-editorial text-3xl sm:text-4xl font-light text-[var(--ink-primary)]">
            Votre Rendez-vous chez <span className="italic text-rosegold-metallic">Doriana</span>
          </h3>
          {initialService && (
            <p className="mt-2 inline-block rounded-full border border-[var(--border-accent)] bg-white/85 px-3.5 py-1 text-xs font-medium text-[var(--ink-primary)]">
              Prestation : <span className="text-[var(--rose-vivid)]">{initialService}</span>
            </p>
          )}
        </div>

        {/* Body */}
        <div className="space-y-6 px-7 py-7 sm:px-9">
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Réservez votre créneau en temps réel 24h/24 sur notre espace officiel <strong>Salonkee</strong> ou contactez directement le salon par téléphone.
          </p>

          {/* Practical luxury reminders (live from CMS) */}
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Car, ess: info.essentials[0] },
              { icon: Clock, ess: info.essentials[2] },
              { icon: Banknote, ess: info.essentials[3] },
            ].map(({ icon: Icon, ess }, idx) => (
              <div key={idx} className="rounded-2xl border border-[var(--border-accent)] bg-white p-3.5">
                <Icon className="h-4 w-4 text-[var(--rose-vivid)]" />
                <p className="mt-2 text-xs font-semibold text-[var(--ink-primary)]">{ess?.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">{ess?.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-soft)] px-4 py-3 text-xs text-[var(--ink-primary)]">
            <span className="font-semibold">Horaires :</span> {openHoursSummary || 'Sur rendez-vous'}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={info.salonkeeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-couture flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-white"
            >
              <Calendar className="h-4 w-4 text-[var(--rose-bright)]" />
              Réserver sur Salonkee
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${info.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-full border border-[var(--border-accent)] bg-white px-6 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)] hover:bg-[var(--bg-soft)]"
            >
              <Phone className="h-4 w-4 text-[var(--rose-vivid)]" />
              {info.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
