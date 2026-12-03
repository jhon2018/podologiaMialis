import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  CLINIC_INFO,
  PODIATRY_SERVICES,
  PodiatryService,
  buildWhatsAppUrl,
  formatReadableSpanishDate,
  getNextAvailableDateString,
  getTimeSlotsForDate,
} from '../data/clinicData';

export interface SavedAppointment {
  reference: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  patientName: string;
  phone: string;
  visitType: 'primera-vez' | 'control';
  notes: string;
}

interface BookingSectionProps {
  preselectedService: PodiatryService | null;
}

const STORAGE_KEY = 'mialis_latest_booking_v1';

function createIcsFile(booking: SavedAppointment): void {
  const [y, m, d] = booking.date.split('-').map(Number);
  // Parse Spanish time string e.g. "1:30 p. m." or "11:30 a. m."
  const match = booking.time.match(/(\d+):(\d+)\s*(a\.|p\.)/i);
  let hour = 13;
  let minute = 30;
  if (match) {
    hour = parseInt(match[1], 10);
    minute = parseInt(match[2], 10);
    const isPm = match[3].toLowerCase().startsWith('p');
    if (isPm && hour < 12) hour += 12;
    if (!isPm && hour === 12) hour = 0;
  }
  const start = new Date(y, m - 1, d, hour, minute);
  const end = new Date(start.getTime() + 45 * 60_000);

  const fmt = (dt: Date) =>
    `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(
      dt.getDate()
    ).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}${String(
      dt.getMinutes()
    ).padStart(2, '0')}00`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Podologia Mialis//Reserva Online//ES',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@podologiamialis.pe`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Cita Podología Mialis — ${booking.serviceName}`,
    `LOCATION:${CLINIC_INFO.address} (${CLINIC_INFO.reference})`,
    `DESCRIPTION:Paciente: ${booking.patientName}\\nCódigo: ${booking.reference}\\nTeléfono consulta: ${CLINIC_INFO.phoneDisplay}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `cita-podologia-mialis-${booking.date}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedService,
}) => {
  const minDate = useMemo(() => getNextAvailableDateString(), []);
  const [serviceId, setServiceId] = useState<string>(PODIATRY_SERVICES[0].id);
  const [date, setDate] = useState<string>(minDate);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [patientName, setPatientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [visitType, setVisitType] = useState<'primera-vez' | 'control'>('primera-vez');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<SavedAppointment | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedAppointment) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setServiceId(preselectedService.id);
      setConfirmedBooking(null);
      setErrorMsg('');
    }
  }, [preselectedService]);

  const availableSlots = useMemo(() => getTimeSlotsForDate(date), [date]);
  const isSundaySelected = Boolean(date) && availableSlots.length === 0;

  useEffect(() => {
    if (availableSlots.length > 0 && !availableSlots.includes(selectedTime)) {
      setSelectedTime(availableSlots[0]);
    } else if (availableSlots.length === 0) {
      setSelectedTime('');
    }
  }, [availableSlots, selectedTime]);

  const selectedServiceObj =
    PODIATRY_SERVICES.find((s) => s.id === serviceId) ?? PODIATRY_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (isSundaySelected) {
      setErrorMsg('Los domingos el consultorio permanece cerrado. Elige una fecha de lunes a sábado.');
      return;
    }
    if (!selectedTime) {
      setErrorMsg('Selecciona un horario disponible para tu cita.');
      return;
    }
    if (patientName.trim().length < 3) {
      setErrorMsg('Ingresa tu nombre y apellido para registrar la reserva.');
      return;
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 9) {
      setErrorMsg('Ingresa un número de celular válido de al menos 9 dígitos (ej. 904 302 713).');
      return;
    }

    const refCode = `MIA-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const booking: SavedAppointment = {
      reference: refCode,
      serviceId: selectedServiceObj.id,
      serviceName: selectedServiceObj.name,
      date,
      time: selectedTime,
      patientName: patientName.trim(),
      phone: phone.trim(),
      visitType,
      notes: notes.trim(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage quota issues
    }
    setConfirmedBooking(booking);
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setErrorMsg('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const buildBookingWhatsAppLink = (booking: SavedAppointment) => {
    const visitText =
      booking.visitType === 'primera-vez' ? 'Primera evaluación' : 'Control / Seguimiento';
    const message = [
      `Hola Podología Mialis, acabo de reservar mi cita en línea:`,
      `• Código: ${booking.reference}`,
      `• Paciente: ${booking.patientName}`,
      `• Teléfono: ${booking.phone}`,
      `• Servicio: ${booking.serviceName}`,
      `• Fecha: ${formatReadableSpanishDate(booking.date)}`,
      `• Horario: ${booking.time}`,
      `• Tipo de consulta: ${visitText}`,
      booking.notes ? `• Nota adicional: ${booking.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(message);
  };

  return (
    <section
      id="reservar"
      className="py-16 lg:py-24 bg-gradient-to-b from-[#ECF8F6]/65 via-[#FAFBFD] to-[#FAFBFD] border-t border-[#E5E3F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#218579]">
              Reserva de citas en línea
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#252669] [text-wrap:balance]">
              Separa tu horario en menos de un minuto.
            </h2>
            <p className="mt-4 text-base text-[#4A4D6E] leading-relaxed">
              Elige el tratamiento podológico, el día y la hora que mejor se adapten a tu rutina.
              Al finalizar podrás enviar tu comprobante directo a nuestro WhatsApp para confirmación
              inmediata.
            </p>

            {/* Summary details without card-in-card nesting */}
            <dl className="mt-8 space-y-5 border-t border-[#E5E3F0] pt-7 text-sm">
              <div>
                <dt className="font-semibold text-[#252669]">Horarios habilitados</dt>
                <dd className="mt-1 text-[#4A4D6E] tabular-nums">
                  Lunes a Viernes: 1:30 p. m. – 8:00 p. m.
                  <br />
                  Sábados: 11:30 a. m. – 8:00 p. m. (Domingos cerrado)
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#252669]">Lugar de atención</dt>
                <dd className="mt-1 text-[#4A4D6E]">
                  {CLINIC_INFO.address} · {CLINIC_INFO.reference}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#252669]">¿Urgencia por uña encarnada?</dt>
                <dd className="mt-1 text-[#4A4D6E]">
                  Escríbenos directamente al{' '}
                  <a
                    href={buildWhatsAppUrl(
                      'Hola Podología Mialis, tengo una molestia urgente y necesito ver si hay un cupo hoy.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1E9E53] underline underline-offset-4 hover:text-[#168443]"
                  >
                    WhatsApp {CLINIC_INFO.phoneDisplay}
                  </a>{' '}
                  para consultar cupos del mismo día.
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Interactive Booking Card */}
          <div className="lg:col-span-7 bg-white border border-[#E5E3F0] rounded-2xl p-6 sm:p-8">
            {confirmedBooking ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3.5 pb-6 border-b border-[#ECEAF4]">
                  <CheckCircle2 className="w-7 h-7 text-[#2EA89A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#218579] tabular-nums">
                      Reserva registrada · Código {confirmedBooking.reference}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[#252669]">
                      Tu cita está pre-agendada, {confirmedBooking.patientName}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A4D6E]">
                      Confirma tu asistencia por WhatsApp para asegurar tu sillón en el horario
                      elegido.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#ECEAF4]">
                    <dt className="text-xs text-[#55597A]">Tratamiento</dt>
                    <dd className="mt-1 font-semibold text-[#252669]">
                      {confirmedBooking.serviceName}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#ECEAF4]">
                    <dt className="text-xs text-[#55597A]">Fecha y hora</dt>
                    <dd className="mt-1 font-semibold text-[#252669] capitalize tabular-nums">
                      {formatReadableSpanishDate(confirmedBooking.date)} · {confirmedBooking.time}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#ECEAF4]">
                    <dt className="text-xs text-[#55597A]">Teléfono de contacto</dt>
                    <dd className="mt-1 font-semibold text-[#252669] tabular-nums">
                      {confirmedBooking.phone}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#ECEAF4]">
                    <dt className="text-xs text-[#55597A]">Dirección</dt>
                    <dd className="mt-1 font-semibold text-[#252669]">
                      Javier Heraud 506, 2do piso, Puesto #1
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildBookingWhatsAppLink(confirmedBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E9E53] hover:bg-[#168443] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirmar por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => createIcsFile(confirmedBooking)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#252669] bg-[#ECF8F6] hover:bg-[#D9F1ED] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#218579]" />
                    <span>Guardar en calendario</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetBooking}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-medium text-[#55597A] hover:text-[#252669] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reservar otra cita</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Step 1: Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-[#252669] mb-2"
                  >
                    1. Selecciona el tratamiento
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] font-medium focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                  >
                    {PODIATRY_SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.number}. {srv.name} ({srv.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 2: Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#252669] mb-2"
                    >
                      <Calendar className="w-4 h-4 text-[#2EA89A]" />
                      <span>2. Fecha deseada</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full h-12 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] tabular-nums focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                    />
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-[#252669] mb-2">
                      <User className="w-4 h-4 text-[#2EA89A]" />
                      <span>Tipo de consulta</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-[#F1EFF8] rounded-xl h-12">
                      <button
                        type="button"
                        onClick={() => setVisitType('primera-vez')}
                        className={`text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          visitType === 'primera-vez'
                            ? 'bg-white text-[#252669] shadow-xs'
                            : 'text-[#55597A] hover:text-[#252669]'
                        }`}
                      >
                        Primera vez
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisitType('control')}
                        className={`text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          visitType === 'control'
                            ? 'bg-white text-[#252669] shadow-xs'
                            : 'text-[#55597A] hover:text-[#252669]'
                        }`}
                      >
                        Control
                      </button>
                    </div>
                  </div>
                </div>

                {/* Available Time Slots */}
                <div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[#252669] mb-2.5">
                    <Clock className="w-4 h-4 text-[#2EA89A]" />
                    <span>3. Elige un horario disponible</span>
                  </span>

                  {isSundaySelected ? (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900"
                    >
                      Los domingos el consultorio permanece cerrado. Selecciona un día entre lunes
                      y sábado para ver los horarios disponibles.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableSlots.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors tabular-nums cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#252669] text-white border-[#252669]'
                                : 'bg-[#FAFBFD] text-[#252669] border-[#DCD9EA] hover:border-[#2EA89A]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Patient Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#252669] mb-2"
                    >
                      Nombre y apellido
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="Ej. María Torres Quispe"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      required
                      className="w-full h-12 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#252669] mb-2"
                    >
                      Celular / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      placeholder="Ej. 987 654 321"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full h-12 px-4 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] tabular-nums placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#252669] mb-2"
                  >
                    Motivo o molestia principal (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="Ej. Dolor en el dedo gordo derecho o consulta preventiva de pie diabético..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-sm text-[#252669] placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] focus:ring-2 focus:ring-[#2EA89A]/20 resize-none"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#55597A]">
                    Sin pagos adelantados · Confirmación inmediata por WhatsApp.
                  </p>
                  <button
                    type="submit"
                    disabled={isSundaySelected}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2EA89A]"
                  >
                    Confirmar reserva en línea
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
