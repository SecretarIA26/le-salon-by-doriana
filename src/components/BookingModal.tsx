import React, { useEffect } from 'react';
import { X, Calendar, Phone, Car, Banknote, Clock, ArrowUpRight, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface BookingModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, initialService, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#332B27]/45 p-4 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-[28px] border border-[#C99384]/40 bg-[#FAF7F5] shadow-[0_40px_100px_-20px_rgba(48,37,33,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Blush marble luxury header */}
        <div className="bg-blush-marble marble-veins relative border-b border-[#C99384]/25 px-7 py-7 sm:px-9">
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#4A423D]/15 bg-white/70 text-[#4A423D] transition hover:bg-[#4A423D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <p className="inline-flex items-center gap-2 font-brand text-[10px] font-medium uppercase tracking-[0.32em] text-[#9C6B5E]">
            <Sparkles className="h-3.5 w-3.5" />
            Conciergerie Réservation
          </p>
          <h3 id="booking-modal-title" className="mt-2 font-serif-editorial text-3xl sm:text-4xl font-light text-[#4A423D]">
            Votre Rendez-vous chez <span className="italic">Doriana</span>
          </h3>
          {initialService && (
            <p className="mt-2 inline-block rounded-full border border-[#C99384]/40 bg-white/75 px-3.5 py-1 text-xs font-medium text-[#5C544E]">
              Prestation sélectionnée : <span className="text-[#9C6B5E]">{initialService}</span>
            </p>
          )}
        </div>

        {/* Body */}
        <div className="space-y-6 px-7 py-7 sm:px-9">
          <p className="text-sm leading-relaxed text-[#6C625B]">
            Réservez votre créneau en temps réel 24h/24 sur notre espace officiel <strong>Salonkee</strong> ou contactez directement le salon par téléphone.
          </p>

          {/* Practical luxury reminders */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#C99384]/25 bg-white p-3.5">
              <Car className="h-4 w-4 text-[#C99384]" />
              <p className="mt-2 text-xs font-semibold text-[#4A423D]">Parking Gratuit</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#7D726B]">Juste devant le salon</p>
            </div>
            <div className="rounded-2xl border border-[#C99384]/25 bg-white p-3.5">
              <Clock className="h-4 w-4 text-[#C99384]" />
              <p className="mt-2 text-xs font-semibold text-[#4A423D]">Préavis 48h</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#7D726B]">En cas d’empêchement</p>
            </div>
            <div className="rounded-2xl border border-[#C99384]/25 bg-white p-3.5">
              <Banknote className="h-4 w-4 text-[#C99384]" />
              <p className="mt-2 text-xs font-semibold text-[#4A423D]">Espèces</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#7D726B]">Pas de Bancontact</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#C99384]/20 bg-[#F7EAEC]/60 px-4 py-3 text-xs text-[#5C544E]">
            <span className="font-semibold">Horaires d’ouverture :</span> Jeudi &amp; Vendredi 09:00–18:00 · Samedi 09:00–17:00
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SALON_INFO.salonkeeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-couture flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#4A423D] px-6 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5]"
            >
              <Calendar className="h-4 w-4 text-[#E7C3B7]" />
              Réserver sur Salonkee
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-full border border-[#C99384]/50 bg-white px-6 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A423D] transition hover:border-[#4A423D] hover:bg-[#F7EAEC]"
            >
              <Phone className="h-4 w-4 text-[#C99384]" />
              {SALON_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
