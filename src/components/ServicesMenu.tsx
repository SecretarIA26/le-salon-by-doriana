import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useSalonCms } from '../context/SalonCmsContext';
import { Tilt3DCard } from './Tilt3DCard';

interface ServicesMenuProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesMenu: React.FC<ServicesMenuProps> = ({ onSelectService }) => {
  const { data } = useSalonCms();
  const categories = data.serviceCategories;
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? 'coloration');
  const activeCategory = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <section id="carte" className="relative py-16 sm:py-28 bg-[#FAF7F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Strictly 1-line crisp Section Header */}
        <div className="mx-auto max-w-3xl text-center reveal-up">
          <p className="font-brand text-[10px] font-medium uppercase tracking-[0.3em] text-[#9C6B5E] whitespace-nowrap">
            La Carte Haute Coiffure
          </p>
          <h2 className="mt-3 font-serif-editorial text-[clamp(1.85rem,6.5vw,3.75rem)] font-light leading-tight text-[#4A423D] whitespace-nowrap">
            Prestations &amp; <span className="italic text-[#9C6B5E]">Tarifs</span>
          </h2>
          <p className="mt-3 text-xs sm:text-base leading-relaxed text-[#7D726B]">
            Diagnostic sur-mesure inclus avant chaque prestation pour révéler l’éclat de votre chevelure.
          </p>
        </div>

        {/* Single-row horizontal scrollable category bar on mobile, centered on desktop */}
        <div className="no-scrollbar mt-8 flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:mt-12 sm:flex-wrap sm:justify-center sm:overflow-visible reveal-up">
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 font-brand text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-300 cursor-pointer sm:px-5 sm:py-2.5 ${
                  isActive
                    ? 'bg-[#4A423D] text-[#FAF7F5] shadow-[0_10px_24px_-10px_rgba(74,66,61,0.45)]'
                    : 'border border-[#C99384]/35 bg-white/85 text-[#5C544E] hover:border-[#9C6B5E] hover:bg-[#F7EAEC]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Layout: Left Live 4K Visual Card (Desktop) + Right Service Rows */}
        <div className="mt-8 sm:mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Portrait Frame (hidden on mobile to keep mobile ultra-ordered!) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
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

          {/* Couture Price Rows — ultra-clean on mobile & desktop */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-[20px] sm:rounded-[24px] border border-[#C99384]/25 bg-white/90 p-5 sm:p-6 transition-all duration-300 hover:border-[#C99384]/65 hover:bg-white hover:shadow-[0_18px_40px_-22px_rgba(156,107,94,0.28)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif-editorial text-xl sm:text-2xl font-medium text-[#4A423D] transition-colors group-hover:text-[#9C6B5E]">
                        {item.name}
                      </h4>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5E6E8] px-2.5 py-0.5 font-brand text-[8px] font-semibold uppercase tracking-[0.18em] text-[#9C6B5E] whitespace-nowrap">
                          <Sparkles className="h-2.5 w-2.5" />
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#7D726B]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end text-right">
                    {item.prefix && (
                      <span className="font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E837C] whitespace-nowrap">
                        {item.prefix}
                      </span>
                    )}
                    <span className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#4A423D] whitespace-nowrap">
                      {item.price}
                    </span>
                    <button
                      onClick={() => onSelectService(item.name)}
                      className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#C99384]/45 bg-[#FAF7F5] px-3 py-1.5 font-brand text-[9px] font-medium uppercase tracking-[0.16em] text-[#4A423D] whitespace-nowrap transition group-hover:border-[#4A423D] group-hover:bg-[#4A423D] group-hover:text-[#FAF7F5] cursor-pointer"
                    >
                      Réserver
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <p className="pt-1 text-center sm:text-left text-[11px] italic text-[#8E837C]">
              * Tarifs indicatifs selon longueur, densité et diagnostic en salon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
