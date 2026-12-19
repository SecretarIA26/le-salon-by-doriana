import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/salonData';
import { Tilt3DCard } from './Tilt3DCard';

interface ServicesMenuProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesMenu: React.FC<ServicesMenuProps> = ({ onSelectService }) => {
  const [activeId, setActiveId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeId) ?? SERVICE_CATEGORIES[0];

  return (
    <section id="carte" className="relative py-24 sm:py-32 bg-[#FAF7F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center reveal-up">
          <p className="font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
            La Carte Haute Coiffure
          </p>
          <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light text-[#4A423D]">
            Prestations &amp; <span className="italic text-[#9C6B5E]">Tarifs Transparents</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#7D726B]">
            Chaque rendez-vous débute par une écoute attentive et un diagnostic personnalisé pour révéler la lumière naturelle de votre chevelure.
          </p>
        </div>

        {/* Category Pill Switcher */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 reveal-up">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`rounded-full px-5 py-2.5 font-brand text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#4A423D] text-[#FAF7F5] shadow-[0_12px_28px_-10px_rgba(74,66,61,0.45)]'
                    : 'border border-[#C99384]/35 bg-white/80 text-[#5C544E] hover:border-[#9C6B5E] hover:bg-[#F7EAEC]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Layout: Left Live 4K Visual Card + Right Service Rows */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Editorial Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Tilt3DCard
              maxTilt={6}
              className="rounded-[28px] border border-[#C99384]/35 bg-white p-3 shadow-[0_28px_70px_-28px_rgba(120,84,74,0.25)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#F5E6E8]">
                <img
                  key={activeCategory.previewImage}
                  src={activeCategory.previewImage}
                  alt={activeCategory.label}
                  className={`h-full w-full object-cover transition-transform duration-700 hover:scale-105 ${
                    activeCategory.previewImage.includes('hero-couture') ? 'object-[33%_center]' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F5]">
                  <p className="font-brand text-[10px] uppercase tracking-[0.3em] text-[#F0D4CA]">
                    Atelier Doriana
                  </p>
                  <h3 className="mt-1.5 font-serif-editorial text-3xl font-light">
                    {activeCategory.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F5]/85">
                    {activeCategory.subtitle}
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Couture Price Menu */}
          <div className="lg:col-span-7 space-y-4">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-[24px] border border-[#C99384]/25 bg-white/85 p-6 sm:p-7 transition-all duration-400 hover:-translate-y-0.5 hover:border-[#C99384]/65 hover:bg-white hover:shadow-[0_22px_50px_-24px_rgba(156,107,94,0.28)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-lg">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="font-serif-editorial text-2xl sm:text-[26px] font-medium text-[#4A423D] transition-colors group-hover:text-[#9C6B5E]">
                        {item.name}
                      </h4>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5E6E8] px-3 py-0.5 font-brand text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9C6B5E]">
                          <Sparkles className="h-2.5 w-2.5" />
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#7D726B]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:text-right">
                    <div>
                      {item.prefix && (
                        <span className="block font-brand text-[10px] uppercase tracking-[0.2em] text-[#8E837C]">
                          {item.prefix}
                        </span>
                      )}
                      <span className="font-serif-editorial text-3xl font-medium text-[#4A423D]">
                        {item.price}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectService(item.name)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C99384]/45 bg-[#FAF7F5] px-4 py-2 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A423D] transition group-hover:border-[#4A423D] group-hover:bg-[#4A423D] group-hover:text-[#FAF7F5] cursor-pointer"
                    >
                      Réserver
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <p className="pt-2 text-center sm:text-left text-xs italic text-[#8E837C]">
              * Tarifs indicatifs susceptibles de varier selon la longueur, la densité et le diagnostic personnalisé en salon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
