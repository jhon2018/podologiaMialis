import React from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BrandEmblem } from './BrandMark';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#18194B] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <BrandEmblem className="w-9 h-9 shrink-0" />
              <span className="font-display text-xl font-medium tracking-wide">
                Podología Mialis
              </span>
            </a>
            <p className="mt-4 text-sm text-[#D6DAF0] leading-relaxed max-w-sm">
              {CLINIC_INFO.tagline}. Atención podológica especializada en Santa Anita con
              protocolos clínicos de bioseguridad y trato humano.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-[#8CE6DB]">Navegación</h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D6DAF0]">
              <li>
                <a href="#servicios" className="hover:text-white transition-colors">
                  Servicios podológicos
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-white transition-colors">
                  Cómo es tu consulta
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-white transition-colors">
                  Testimonios de pacientes
                </a>
              </li>
              <li>
                <a href="#reservar" className="hover:text-white transition-colors">
                  Reserva de citas en línea
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-white transition-colors">
                  Ubicación y contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Clinic Contact Details */}
          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold text-[#8CE6DB]">Consultorio Santa Anita</h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D6DAF0]">
              <li>{CLINIC_INFO.address}</li>
              <li>{CLINIC_INFO.reference}</li>
              <li className="tabular-nums">
                Lunes a Viernes: 1:30 p. m. – 8:00 p. m. · Sáb: 11:30 a. m. – 8:00 p. m.
              </li>
              <li>
                <a
                  href={`tel:+51${CLINIC_INFO.phoneRaw}`}
                  className="font-semibold text-white hover:text-[#8CE6DB] transition-colors tabular-nums"
                >
                  Tel / WhatsApp: {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-4 text-xs">
                <a
                  href={buildWhatsAppUrl('Hola Podología Mialis, deseo información.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8CE6DB] underline underline-offset-4 hover:text-white"
                >
                  WhatsApp directo
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4C7EB] underline underline-offset-4 hover:text-white"
                >
                  Ver en Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#AEB3D6]">
          <p>© {year} Podología Mialis · Santa Anita, Lima. Todos los derechos reservados.</p>
          <p>
            Mapa integrado mediante Google Maps · Sujeto a los{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Términos de Google Maps
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
