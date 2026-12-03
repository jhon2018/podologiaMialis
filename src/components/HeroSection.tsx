import React from 'react';
import { ArrowRight, CalendarCheck, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl, getPeruClinicStatus } from '../data/clinicData';
import { ClinicImage } from './BrandMark';

interface HeroSectionProps {
  onBookClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookClick }) => {
  const status = getPeruClinicStatus();
  const whatsappHref = buildWhatsAppUrl(
    'Hola Podología Mialis, deseo consultar disponibilidad para agendar una cita.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#E5E3F0] bg-gradient-to-br from-[#ECF8F6]/70 via-[#FAFBFD] to-[#F4F1FA]/85"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Halvie-inspired 2-column balanced editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Editorial proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#55597A] mb-5">
              <span className="text-[#218579] font-semibold">Podología Especializada</span>
              <span aria-hidden="true">·</span>
              <span>Santa Anita, Lima</span>
              <span aria-hidden="true">·</span>
              <span>{status.statusText}</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.08] font-medium tracking-tight text-[#252669] [text-wrap:balance] max-w-2xl">
              Salud y bienestar integral para tus pies, con atención podológica real.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4A4D6E] max-w-[60ch]">
              En <strong className="font-semibold text-[#252669]">Podología Mialis</strong>{' '}
              atendemos uñas encarnadas, onicomicosis, callosidades, pie diabético, profilaxis y
              ozonoterapia con protocolos estrictos de esterilización y trato cálido en Santa Anita.
            </p>

            {/* Primary & Direct WhatsApp CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2EA89A]"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>Reservar cita en línea</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1E9E53] hover:bg-[#168443] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E9E53]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Quiet clinical reassurance strip */}
            <div className="mt-9 pt-7 border-t border-[#E5E3F0] grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#252669] tabular-nums">
                  7
                </p>
                <p className="text-xs sm:text-sm text-[#55597A] mt-0.5">
                  Tratamientos podológicos
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#252669] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#55597A] mt-0.5">
                  Instrumental esterilizado
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#252669] tabular-nums">
                  4.9 / 5
                </p>
                <p className="text-xs sm:text-sm text-[#55597A] mt-0.5">
                  Satisfacción de pacientes
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Authentic clinic photography */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[470px] rounded-2xl overflow-hidden border border-[#E5E3F0] bg-white">
              <ClinicImage
                src={CLINIC_INFO.assets.treatment}
                alt="Paciente relajado recibiendo ozonoterapia podológica en Podología Mialis, Santa Anita"
                className="w-full h-full object-cover object-center lg:h-full"
                fallbackTitle="Atención en Podología Mialis"
              />
              {/* Measured contrast scrim for legible media overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18194B]/90 via-[#18194B]/50 to-transparent p-6 pt-16 text-white">
                <p className="text-xs font-medium text-[#B8EFE7]">
                  Consultorio real · Santa Anita
                </p>
                <p className="font-display text-lg font-medium leading-snug mt-1">
                  Comodidad, bioseguridad y alivio desde la primera sesión
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column clinic quick-reference strip below hero split */}
        <div className="mt-10 lg:mt-14 bg-white border border-[#E5E3F0] rounded-2xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E5E3F0]">
          <div className="lg:pr-6">
            <p className="text-xs font-semibold text-[#6E5998]">Lunes a Viernes</p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#252669] tabular-nums">
              1:30 p. m. – 8:00 p. m.
            </p>
            <p className="text-xs text-[#55597A] mt-0.5">Atención con cita o consulta previa</p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-semibold text-[#6E5998]">Sábados</p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#252669] tabular-nums">
              11:30 a. m. – 8:00 p. m.
            </p>
            <p className="text-xs text-[#55597A] mt-0.5">Domingos cerrado</p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-semibold text-[#6E5998]">Dirección</p>
            <a
              href="#ubicacion"
              className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#252669] hover:text-[#2EA89A] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#2EA89A] shrink-0" />
              <span>Javier Heraud 506</span>
            </a>
            <p className="text-xs text-[#55597A] mt-0.5">Segundo piso, Puesto #1 · Santa Anita</p>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-semibold text-[#6E5998]">Línea directa</p>
            <a
              href={`tel:+51${CLINIC_INFO.phoneRaw}`}
              className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#252669] hover:text-[#2EA89A] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#2EA89A] shrink-0" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <p className="text-xs text-[#55597A] mt-0.5">Llamadas y WhatsApp directo</p>
          </div>
        </div>
      </div>
    </section>
  );
};
