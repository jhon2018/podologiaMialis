import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import {
  CLINIC_INFO,
  PATIENT_JOURNEY,
  PATIENT_TESTIMONIALS,
} from '../data/clinicData';
import { ClinicImage } from './BrandMark';

interface ClinicStoryAndTestimonialsProps {
  onBookClick: () => void;
}

export const ClinicStoryAndTestimonials: React.FC<ClinicStoryAndTestimonialsProps> = ({
  onBookClick,
}) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(PATIENT_TESTIMONIALS.length / itemsPerPage);
  const visibleTestimonials = PATIENT_TESTIMONIALS.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  return (
    <>
      {/* Patient Journey & Authentic Clinic Showcase */}
      <section
        id="nosotros"
        className="py-16 lg:py-24 bg-[#F4F1FA]/65 border-y border-[#E5E3F0]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left: Authentic Clinic Photography Collage */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              {/* Official Brand Banner Strip */}
              <div className="rounded-2xl overflow-hidden border border-[#E5E3F0] bg-white">
                <ClinicImage
                  src={CLINIC_INFO.assets.banner}
                  alt="Letrero oficial de Podología Mialis en tonos menta y lavanda"
                  className="w-full h-24 sm:h-28 object-cover object-center"
                  fallbackTitle="Podología Mialis"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                <figure className="relative rounded-2xl overflow-hidden border border-[#E5E3F0] bg-white min-h-[260px]">
                  <ClinicImage
                    src={CLINIC_INFO.assets.signage}
                    alt="Fachada iluminada de Podología Especializada en el segundo piso, Puesto 1"
                    className="w-full h-full object-cover object-center"
                    fallbackTitle="Segundo piso, Puesto #1"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18194B]/90 via-[#18194B]/45 to-transparent p-4 pt-10 text-white">
                    <p className="text-xs font-semibold text-[#B8EFE7]">Segundo piso · Puesto #1</p>
                    <p className="text-xs text-white/90 mt-0.5">
                      Letrero luminoso visible desde Javier Heraud
                    </p>
                  </figcaption>
                </figure>

                <figure className="relative rounded-2xl overflow-hidden border border-[#E5E3F0] bg-white min-h-[260px]">
                  <ClinicImage
                    src={CLINIC_INFO.assets.building}
                    alt="Edificio Mini Mercado El Edén en Javier Heraud 506, Santa Anita"
                    className="w-full h-full object-cover object-center"
                    fallbackTitle="Edificio Mini Mercado El Edén"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18194B]/90 via-[#18194B]/45 to-transparent p-4 pt-10 text-white">
                    <p className="text-xs font-semibold text-[#B8EFE7]">Referencia de llegada</p>
                    <p className="text-xs text-white/90 mt-0.5">
                      Ingreso por Mini Mercado El &ldquo;Edén&rdquo;
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right: Halvie Step-by-Step Patient Journey */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#218579]">
                Cómo es tu atención
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#252669] [text-wrap:balance]">
                Un protocolo claro, higiénico y pensado para tu tranquilidad.
              </h2>
              <p className="mt-4 text-base text-[#4A4D6E] leading-relaxed">
                Sabemos que acudir al podólogo por primera vez puede generar dudas. Por eso
                explicamos cada paso antes de empezar y te acompañamos incluso después de tu cita.
              </p>

              <ol className="mt-8 divide-y divide-[#E5E3F0] border-t border-b border-[#E5E3F0]">
                {PATIENT_JOURNEY.map((step) => (
                  <li key={step.number} className="py-5 flex gap-4 sm:gap-5">
                    <span className="font-display text-xl font-medium text-[#2EA89A] tabular-nums shrink-0 w-8">
                      {step.number}.
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#252669]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A4D6E]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#252669] hover:bg-[#18194B] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#252669]"
                >
                  Programar mi evaluación
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials Section */}
      <section id="testimonios" className="py-16 lg:py-24 bg-[#FAFBFD]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E3F0]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#218579]">
                Testimonios de pacientes
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#252669] [text-wrap:balance]">
                Resultados reales en familias de Santa Anita y Lima Este.
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-end">
              <span className="text-xs sm:text-sm text-[#55597A] tabular-nums">
                Página {page + 1} de {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => (p === 0 ? totalPages - 1 : p - 1))}
                  aria-label="Testimonios anteriores"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[#E5E3F0] bg-white text-[#252669] hover:border-[#2EA89A] hover:text-[#218579] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => (p + 1) % totalPages)}
                  aria-label="Siguientes testimonios"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[#E5E3F0] bg-white text-[#252669] hover:border-[#2EA89A] hover:text-[#218579] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-white border border-[#E5E3F0] rounded-2xl p-6 sm:p-7"
              >
                <div>
                  {/* Stars + date metadata (no pills) */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-[#2EA89A]"
                      aria-label={`Calificación ${item.rating} de 5 estrellas`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#55597A]">{item.dateLabel}</span>
                  </div>

                  <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#252669]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#ECEAF4]">
                  <p className="text-xs font-semibold text-[#218579]">
                    Resultado: {item.outcome}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#55597A]">
                    <span className="font-semibold text-[#252669] text-sm">
                      {item.patientName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.district}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.service}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
