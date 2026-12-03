import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SCHEDULE,
  buildWhatsAppUrl,
  getPeruClinicStatus,
} from '../data/clinicData';
import { ClinicImage } from './BrandMark';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const ClinicMarkerWithInfoWindow: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title="Podología Mialis — Javier Heraud 506, Santa Anita"
      >
        <Pin
          background="#2EA89A"
          borderColor="#252669"
          glyphColor="#FFFFFF"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#252669] font-sans">
            <p className="font-semibold text-sm text-[#252669]">Podología Mialis</p>
            <p className="text-xs text-[#4A4D6E] mt-0.5">{CLINIC_INFO.address}</p>
            <p className="text-xs text-[#218579] font-medium mt-0.5">
              Segundo piso, Puesto #1
            </p>
            <a
              href={CLINIC_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#252669] underline underline-offset-2 hover:text-[#218579]"
            >
              <span>Cómo llegar</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface LocationContactSectionProps {
  mapQuotaExceeded: boolean;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  mapQuotaExceeded,
}) => {
  const status = getPeruClinicStatus();
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const [quickError, setQuickError] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError('');

    if (quickName.trim().length < 2) {
      setQuickError('Escribe tu nombre para poder responderte.');
      return;
    }
    const digits = quickPhone.replace(/\D/g, '');
    if (digits.length < 9) {
      setQuickError('Ingresa un número de celular válido de 9 dígitos.');
      return;
    }
    if (quickMessage.trim().length < 5) {
      setQuickError('Cuéntanos brevemente tu consulta.');
      return;
    }

    setQuickSent(true);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hola Podología Mialis, soy ${quickName || 'un paciente'} (${quickPhone || 'sin teléfono'}). Consulta rápida: ${quickMessage}`
  );

  return (
    <section id="ubicacion" className="py-16 lg:py-24 bg-[#FAFBFD] border-t border-[#E5E3F0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl pb-10">
          <p className="text-sm font-semibold text-[#218579]">
            Ubicación y contacto rápido
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#252669] [text-wrap:balance]">
            Encuéntranos fácilmente en Santa Anita.
          </h2>
          <p className="mt-3 text-base text-[#4A4D6E]">
            Estamos en <strong className="font-semibold text-[#252669]">{CLINIC_INFO.address}</strong>{' '}
            ({CLINIC_INFO.reference}). Usa el mapa interactivo para trazar tu ruta directa.
          </p>
        </div>

        {/* Map + Arrival Reference & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map Column */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#E5E3F0] bg-white">
            <div className="w-full h-[380px] sm:h-[430px] relative bg-[#ECF8F6]">
              {MAPS_API_KEY && !mapQuotaExceeded ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['marker']}
                  language="es"
                  region="PE"
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={CLINIC_INFO.coordinates}
                    defaultZoom={17}
                    gestureHandling="cooperative"
                    streetViewControl={true}
                    mapTypeControl={false}
                    fullscreenControl={true}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <ClinicMarkerWithInfoWindow />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#ECF8F6] via-[#FAFBFD] to-[#F4F1FA]">
                  <MapPin className="w-10 h-10 text-[#2EA89A] mb-3" />
                  <p className="font-display text-xl font-medium text-[#252669]">
                    Podología Mialis — Santa Anita
                  </p>
                  <p className="text-sm text-[#4A4D6E] mt-1 max-w-md">
                    {CLINIC_INFO.address} · {CLINIC_INFO.reference}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] rounded-xl transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Abrir ubicación en Google Maps</span>
                  </a>
                </div>
              )}
            </div>

            {/* Map Action Footer Bar */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E5E3F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#252669]">
                  {CLINIC_INFO.address}
                </p>
                <p className="text-xs text-[#55597A] mt-0.5 tabular-nums">
                  Plus Code: {CLINIC_INFO.plusCode} · Segundo piso, Puesto #1
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={CLINIC_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#252669] hover:bg-[#18194B] rounded-xl transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Cómo llegar</span>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#252669] bg-[#F4F1FA] hover:bg-[#EAE3F6] rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Ver en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clinic Schedule + Visual Landmark Reference */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E5E3F0] rounded-2xl p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#ECEAF4]">
                <div className="flex items-center gap-2 text-[#252669]">
                  <Clock className="w-4 h-4 text-[#2EA89A]" />
                  <h3 className="font-display text-xl font-medium">Horario de atención</h3>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    status.isOpen ? 'text-[#1E9E53]' : 'text-[#6E5998]'
                  }`}
                >
                  {status.statusText}
                </span>
              </div>

              <p className="mt-2.5 text-xs text-[#55597A]">
                {status.todayLabel}: {status.todayHours} · {status.detailText}
              </p>

              <dl className="mt-4 divide-y divide-[#F0EEF7] text-sm">
                {CLINIC_SCHEDULE.map((row) => {
                  const isToday = row.label === status.todayLabel;
                  return (
                    <div
                      key={row.label}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? 'font-semibold text-[#252669]' : 'text-[#4A4D6E]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.label}</span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#218579]">(Hoy)</span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          row.openMinutes === null ? 'text-[#8E92B0]' : ''
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Landmark arrival helper */}
            <div className="mt-6 pt-5 border-t border-[#ECEAF4] flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#E5E3F0] shrink-0">
                <ClinicImage
                  src={CLINIC_INFO.assets.building}
                  alt="Referencia Mini Mercado El Edén"
                  className="w-full h-full object-cover"
                  fallbackTitle="El Edén"
                />
              </div>
              <div className="text-xs leading-relaxed text-[#4A4D6E]">
                <p className="font-semibold text-[#252669]">Referencia para llegar rápido</p>
                <p className="mt-0.5">
                  Ubica el edificio amarillo{' '}
                  <strong className="font-semibold text-[#252669]">
                    Mini Mercado El &ldquo;Edén&rdquo;
                  </strong>{' '}
                  y sube al <strong>segundo piso, Puesto #1</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fast Contact Section (#contacto) */}
        <div
          id="contacto"
          className="mt-10 bg-white border border-[#E5E3F0] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#218579]">Contacto rápido</p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#252669] [text-wrap:balance]">
              ¿Tienes una duda antes de venir? Te respondemos directo.
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#4A4D6E] leading-relaxed">
              Llámanos, escríbenos al WhatsApp oficial o déjanos un mensaje rápido con tu consulta
              sobre tratamientos, cuidados o disponibilidad.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hola Podología Mialis, tengo una consulta rápida sobre sus servicios.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#1E9E53] hover:bg-[#168443] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Escribir por WhatsApp · {CLINIC_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`tel:+51${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#252669] bg-[#ECF8F6] hover:bg-[#D9F1ED] rounded-xl transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#218579] shrink-0" />
                <span>Llamar al {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {quickSent ? (
              <div className="p-6 rounded-2xl bg-[#ECF8F6]/70 border border-[#C7EAE4] space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#218579] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-xl font-medium text-[#252669]">
                      ¡Mensaje listo, {quickName}!
                    </h4>
                    <p className="mt-1 text-sm text-[#4A4D6E]">
                      Hemos registrado tu consulta rápida. Si deseas atención aún más veloz,
                      envíala ahora mismo a nuestro WhatsApp con un clic.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E9E53] hover:bg-[#168443] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar ahora por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickSent(false);
                      setQuickName('');
                      setQuickPhone('');
                      setQuickMessage('');
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#55597A] hover:text-[#252669] cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quick-name"
                      className="block text-sm font-semibold text-[#252669] mb-1.5"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="quick-name"
                      type="text"
                      placeholder="Ej. Andrea Castillo"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      required
                      className="w-full h-11 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quick-phone"
                      className="block text-sm font-semibold text-[#252669] mb-1.5"
                    >
                      Tu celular / WhatsApp
                    </label>
                    <input
                      id="quick-phone"
                      type="tel"
                      placeholder="Ej. 904 302 713"
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      required
                      className="w-full h-11 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] tabular-nums placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quick-message"
                    className="block text-sm font-semibold text-[#252669] mb-1.5"
                  >
                    Tu consulta
                  </label>
                  <textarea
                    id="quick-message"
                    rows={3}
                    placeholder="Pregúntanos sobre tratamientos, disponibilidad de hoy o cuidados preventivos..."
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20 resize-none"
                  />
                </div>

                {quickError && (
                  <p role="alert" className="text-xs sm:text-sm text-rose-700">
                    {quickError}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#252669] hover:bg-[#18194B] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar consulta rápida</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
