import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PODIATRY_SERVICES,
  PodiatryService,
  ServiceCategory,
} from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (service: PodiatryService) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los servicios' },
  { id: 'clinico', label: 'Tratamientos clínicos' },
  { id: 'preventivo', label: 'Cuidado preventivo' },
  { id: 'riesgo', label: 'Pie de riesgo' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

  const filteredServices =
    activeCategory === 'todos'
      ? PODIATRY_SERVICES
      : PODIATRY_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="servicios" className="py-16 lg:py-24 bg-[#FAFBFD]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E3F0]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#218579]">
              Especialidades clínicas
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#252669] [text-wrap:balance]">
              Tratamientos podológicos diseñados para aliviar, prevenir y recuperar.
            </h2>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar tratamientos por categoría"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1EFF8] rounded-xl self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA89A] ${
                    isActive
                      ? 'bg-white text-[#252669] shadow-xs'
                      : 'text-[#55597A] hover:text-[#252669]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Treatment Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {filteredServices.map((service) => {
            const isWide = activeCategory === 'todos' && service.featured;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E5E3F0] p-6 sm:p-7 transition-colors duration-200 hover:border-[#2EA89A]/60 ${
                  isWide
                    ? 'lg:col-span-3 bg-gradient-to-br from-white via-white to-[#ECF8F6]/70'
                    : 'lg:col-span-2 bg-white'
                }`}
              >
                <div>
                  {/* Clean unboxed metadata row */}
                  <div className="flex items-center justify-between gap-4 text-xs text-[#55597A]">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#218579] tabular-nums">
                        {service.number}.
                      </span>
                      <span>{service.categoryLabel}</span>
                    </div>
                    <span className="tabular-nums">{service.duration}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-medium text-[#252669] leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6E5998]">
                    {service.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A4D6E]">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#ECEAF4] space-y-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F4363]"
                      >
                        <Check className="w-4 h-4 text-[#2EA89A] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEAF4] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#55597A]">
                    Evaluación personalizada
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#252669] hover:text-[#218579] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA89A] rounded-md px-1 py-0.5"
                  >
                    <span>Agendar cita</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
