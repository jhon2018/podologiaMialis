export const CLINIC_INFO = {
  name: 'Podología Mialis',
  tagline: 'Brindamos salud y bienestar integral a tus pies',
  phoneDisplay: '904 302 713',
  phoneRaw: '904302713',
  whatsappNumber: '51904302713',
  address: 'Javier Heraud 506, Santa Anita 15008',
  reference: 'Segundo piso, Puesto #1 — Edificio Mini Mercado El "Edén"',
  plusCode: 'X24C+9H Santa Anita',
  district: 'Santa Anita, Lima',
  coordinates: {
    lat: -12.0440872,
    lng: -76.9785726,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/PODOLOG%C3%8DA+MIALIS/@-12.0440454,-76.9834084,17z/data=!4m10!1m2!2m1!1spodolog%C3%ADa+santa+anita!3m6!1s0x9105c70051d26a5d:0xb99598675f870820!8m2!3d-12.0440872!4d-76.9785726!15sChZwb2RvbG9nw61hIHNhbnRhIGFuaXRhWhgiFnBvZG9sb2fDrWEgc2FudGEgYW5pdGGSAQpwb2RpYXRyaXN0mgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDIwMVRXSldhRmRVYTA0eFlWaG9UbEZ0V25sT1ZteFNUVEZvTWxOVlJSQULgAQD6AQQIABA-!16s%2Fg%2F11_0gspzkd',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-12.0440872,-76.9785726',
  assets: {
    banner: '/assets/aistudio/image_65423add.png',
    emblem: '/assets/aistudio/image_28de4252.png',
    signage: '/assets/aistudio/image_93d09d24.png',
    building: '/assets/aistudio/image_97bcf3cd.png',
    treatment: '/assets/aistudio/image_d2c7a2ce.png',
  },
} as const;

export interface ScheduleDay {
  dayIndex: number; // 0 = Domingo, 1 = Lunes ... 6 = Sábado
  label: string;
  hours: string;
  openMinutes: number | null;
  closeMinutes: number | null;
}

export const CLINIC_SCHEDULE: ScheduleDay[] = [
  { dayIndex: 1, label: 'Lunes', hours: '1:30 p. m. – 8:00 p. m.', openMinutes: 13 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 2, label: 'Martes', hours: '1:30 p. m. – 8:00 p. m.', openMinutes: 13 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 3, label: 'Miércoles', hours: '1:30 p. m. – 8:00 p. m.', openMinutes: 13 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 4, label: 'Jueves', hours: '1:30 p. m. – 8:00 p. m.', openMinutes: 13 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 5, label: 'Viernes', hours: '1:30 p. m. – 8:00 p. m.', openMinutes: 13 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 6, label: 'Sábado', hours: '11:30 a. m. – 8:00 p. m.', openMinutes: 11 * 60 + 30, closeMinutes: 20 * 60 },
  { dayIndex: 0, label: 'Domingo', hours: 'Cerrado', openMinutes: null, closeMinutes: null },
];

export type ServiceCategory = 'todos' | 'clinico' | 'preventivo' | 'riesgo';

export interface PodiatryService {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  duration: string;
  description: string;
  benefits: string[];
  featured?: boolean;
}

export const PODIATRY_SERVICES: PodiatryService[] = [
  {
    id: 'profilaxis-podologica',
    number: '01',
    name: 'Profilaxis podológica',
    subtitle: 'Higiene clínica integral y mantenimiento preventivo',
    category: 'preventivo',
    categoryLabel: 'Cuidado preventivo',
    duration: '45 min',
    description:
      'Evaluación completa del pie, corte y fresado anatómico de uñas, limpieza de surcos ungueales, retiro suave de durezas e hidratación terapéutica.',
    benefits: [
      'Instrumental 100% esterilizado por paciente',
      'Previene uñas encarnadas y fisuras en talones',
      'Ideal para mantenimiento mensual de toda la familia',
    ],
    featured: true,
  },
  {
    id: 'onicocriptosis',
    number: '02',
    name: 'Onicocriptosis (uñas encarnadas)',
    subtitle: 'Alivio inmediato y corrección segura',
    category: 'clinico',
    categoryLabel: 'Tratamiento clínico',
    duration: '40 min',
    description:
      'Retiro preciso de la espícula ungueal que presiona la piel, desinfección clínica del canal y guía de crecimiento para evitar recaídas dolorosas.',
    benefits: [
      'Técnica cuidadosa orientada a minimizar molestias',
      'Alivio progresivo de inflamación y dolor al caminar',
      'Control posterior de evolución ungueal',
    ],
    featured: true,
  },
  {
    id: 'onicomicosis',
    number: '03',
    name: 'Onicomicosis (tratamiento de hongos)',
    subtitle: 'Recuperación progresiva de la lámina ungueal',
    category: 'clinico',
    categoryLabel: 'Tratamiento clínico',
    duration: '45 min',
    description:
      'Desbridamiento y fresado clínico de uñas afectadas por hongos, limpieza profunda del lecho ungueal y plan de seguimiento personalizado.',
    benefits: [
      'Mejora la penetración del tratamiento antimicótico',
      'Reduce engrosamiento y coloración amarillenta',
      'Seguimiento periódico según evolución',
    ],
  },
  {
    id: 'pie-diabetico',
    number: '04',
    name: 'Atención de pie diabético',
    subtitle: 'Protocolo preventivo de máxima bioseguridad',
    category: 'riesgo',
    categoryLabel: 'Pie de riesgo',
    duration: '50 min',
    description:
      'Cuidado especializado para pacientes con diabetes: revisión de piel y sensibilidad, corte seguro sin lesiones y educación preventiva diaria.',
    benefits: [
      'Previene úlceras, microlesiones e infecciones',
      'Trato pausado y adaptado a piel delicada',
      'Orientación sobre calzado e hidratación segura',
    ],
  },
  {
    id: 'heloma-plantar',
    number: '05',
    name: 'Helomas y callosidades plantares',
    subtitle: 'Extracción precisa de ojos de pollo y durezas',
    category: 'clinico',
    categoryLabel: 'Tratamiento clínico',
    duration: '35 min',
    description:
      'Enucleación indolora de helomas plantares e interdigitales que generan punzadas al apoyar el pie, devolviendo comodidad al caminar.',
    benefits: [
      'Descarga inmediata de puntos de presión',
      'Suavizado uniforme de hiperqueratosis',
      'Recomendaciones para evitar nueva fricción',
    ],
  },
  {
    id: 'onicogrifosis',
    number: '06',
    name: 'Onicogrifosis (uñas engrosadas)',
    subtitle: 'Rebaje anatómico con micromotor clínico',
    category: 'riesgo',
    categoryLabel: 'Pie de riesgo',
    duration: '45 min',
    description:
      'Reducción controlada del grosor y curvatura en uñas rígidas o deformadas, especialmente frecuente en adultos mayores o tras traumatismos.',
    benefits: [
      'Alivia la presión dentro del calzado cerrado',
      'Facilita la higiene diaria sin riesgo de corte',
      'Atención cómoda en sillón podológico reclinable',
    ],
  },
  {
    id: 'ozonoterapia-podologica',
    number: '07',
    name: 'Ozonoterapia podológica',
    subtitle: 'Oxigenación, desinfección y descanso profundo',
    category: 'preventivo',
    categoryLabel: 'Cuidado preventivo',
    duration: '30 min',
    description:
      'Sesión con botas terapéuticas de ozono que favorece la microcirculación, combate microorganismos y brinda una sensación inmediata de alivio.',
    benefits: [
      'Complemento ideal para hongos y pie diabético',
      'Acción antiséptica y regeneradora natural',
      'Sesión relajante en ambiente climatizado',
    ],
  },
];

export interface PatientStep {
  number: string;
  title: string;
  description: string;
}

export const PATIENT_JOURNEY: PatientStep[] = [
  {
    number: '01',
    title: 'Evaluación clínica inicial',
    description:
      'Revisamos el estado de tus uñas, piel, puntos de apoyo y antecedentes médicos para definir el procedimiento exacto que necesitas.',
  },
  {
    number: '02',
    title: 'Atención con instrumental estéril',
    description:
      'Trabajamos en un sillón ergonómico con protocolos estrictos de bioseguridad, fresado clínico suave y cuidado dedicado sin apuros.',
  },
  {
    number: '03',
    title: 'Plan de cuidado y seguimiento',
    description:
      'Te llevas indicaciones claras de higiene, calzado y frecuencia de control, además de seguimiento directo por WhatsApp ante cualquier duda.',
  },
];

export interface Testimonial {
  id: string;
  patientName: string;
  district: string;
  service: string;
  rating: number;
  dateLabel: string;
  quote: string;
  outcome: string;
}

export const PATIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Carlos Mendoza Ríos',
    district: 'Santa Anita',
    service: 'Ozonoterapia y profilaxis',
    rating: 5,
    dateLabel: 'Hace 2 semanas',
    quote:
      'Llegué con pesadez y molestias por uñas engrosadas que ya no podía cortarme en casa. Desde que me senté en el sillón me explicaron todo con paciencia y la sesión de ozonoterapia me dejó los pies súper ligeros.',
    outcome: 'Camina sin molestias y asiste a control cada 6 semanas',
  },
  {
    id: 't2',
    patientName: 'Rosa Elena Quispe',
    district: 'Santa Anita',
    service: 'Onicocriptosis (uña encarnada)',
    rating: 5,
    dateLabel: 'Hace 1 mes',
    quote:
      'Tenía miedo de atenderme porque llevaba días con la uña encarnada muy inflamada. Aquí tuvieron muchísimo cuidado, casi no sentí dolor y ese mismo día pude volver a usar zapatillas cerradas.',
    outcome: 'Alivio inmediato en la primera sesión y recuperación completa',
  },
  {
    id: 't3',
    patientName: 'Jorge Luis Paredes',
    district: 'Ate Vitarte',
    service: 'Atención de pie diabético',
    rating: 5,
    dateLabel: 'Hace 1 mes',
    quote:
      'Traigo a mi papá cada mes por su cuidado de pie diabético. Se nota la limpieza del consultorio, abren el instrumental estéril delante de uno y siempre están pendientes por WhatsApp si necesitamos reagendar.',
    outcome: 'Seguimiento preventivo mensual seguro y puntual',
  },
  {
    id: 't4',
    patientName: 'Milagros Huamán Silva',
    district: 'El Agustino',
    service: 'Onicomicosis (hongos)',
    rating: 5,
    dateLabel: 'Hace 2 meses',
    quote:
      'Probé cremas por mi cuenta durante meses sin resultado. En Podología Mialis me hicieron el fresado clínico y me ordenaron la rutina paso a paso. En tres controles ya se nota la uña creciendo sana.',
    outcome: 'Evolución visible del crecimiento ungueal sano',
  },
  {
    id: 't5',
    patientName: 'Héctor Vargas León',
    district: 'Santa Anita',
    service: 'Heloma plantar (callosidades)',
    rating: 5,
    dateLabel: 'Hace 2 meses',
    quote:
      'Trabajo de pie todo el día y un ojo de pollo en la planta me hacía cojear. Me lo retiraron con total precisión en menos de 40 minutos y además me recomendaron cómo proteger el apoyo.',
    outcome: 'Jornada laboral completa sin dolor plantar',
  },
  {
    id: 't6',
    patientName: 'Patricia Salazar Chávez',
    district: 'La Molina',
    service: 'Profilaxis podológica',
    rating: 5,
    dateLabel: 'Hace 3 semanas',
    quote:
      'Excelente ubicación en Javier Heraud, fácil de ubicar en el segundo piso. Reservar fue rapidísimo y respetaron mi hora exacta. Recomendado para quienes buscan podología clínica seria.',
    outcome: 'Atención puntual con reserva previa confirmada',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Evaluates whether Podología Mialis is currently open in Peru Time (UTC-5).
 */
export function getPeruClinicStatus(now: Date = new Date()): {
  isOpen: boolean;
  todayLabel: string;
  todayHours: string;
  statusText: string;
  detailText: string;
} {
  // Convert to America/Lima (UTC-5, Peru does not observe DST)
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const limaDate = new Date(utcMs - 5 * 60 * 60_000);
  const day = limaDate.getDay(); // 0 Sun .. 6 Sat
  const minutesNow = limaDate.getHours() * 60 + limaDate.getMinutes();

  const todaySchedule =
    CLINIC_SCHEDULE.find((item) => item.dayIndex === day) ?? CLINIC_SCHEDULE[6];

  if (todaySchedule.openMinutes === null || todaySchedule.closeMinutes === null) {
    return {
      isOpen: false,
      todayLabel: todaySchedule.label,
      todayHours: todaySchedule.hours,
      statusText: 'Cerrado hoy',
      detailText: 'Abrimos el lunes a la 1:30 p. m.',
    };
  }

  if (minutesNow >= todaySchedule.openMinutes && minutesNow < todaySchedule.closeMinutes) {
    return {
      isOpen: true,
      todayLabel: todaySchedule.label,
      todayHours: todaySchedule.hours,
      statusText: 'Abierto ahora',
      detailText: `Hoy hasta las 8:00 p. m.`,
    };
  }

  if (minutesNow < todaySchedule.openMinutes) {
    const openLabel = day === 6 ? '11:30 a. m.' : '1:30 p. m.';
    return {
      isOpen: false,
      todayLabel: todaySchedule.label,
      todayHours: todaySchedule.hours,
      statusText: 'Abre más tarde',
      detailText: `Hoy desde las ${openLabel}`,
    };
  }

  return {
    isOpen: false,
    todayLabel: todaySchedule.label,
    todayHours: todaySchedule.hours,
    statusText: 'Cerrado por hoy',
    detailText: day === 6 ? 'Abrimos el lunes a la 1:30 p. m.' : 'Puedes reservar tu cita en línea 24/7',
  };
}

/**
 * Returns bookable time slots for a given YYYY-MM-DD date string.
 * Mon-Fri: 1:30 PM - 7:30 PM (last slot 7:30 PM for 8:00 PM close)
 * Saturday: 11:30 AM - 7:30 PM
 * Sunday: Closed
 */
export function getTimeSlotsForDate(dateStr: string): string[] {
  if (!dateStr) return [];
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return [];
  const dateObj = new Date(year, month - 1, day);
  const dayOfWeek = dateObj.getDay();

  if (dayOfWeek === 0) return []; // Domingo cerrado

  const weekdaySlots = [
    '1:30 p. m.',
    '2:15 p. m.',
    '3:00 p. m.',
    '3:45 p. m.',
    '4:30 p. m.',
    '5:15 p. m.',
    '6:00 p. m.',
    '6:45 p. m.',
    '7:15 p. m.',
  ];

  const saturdayExtra = ['11:30 a. m.', '12:15 p. m.', '1:00 p. m.'];

  return dayOfWeek === 6 ? [...saturdayExtra, ...weekdaySlots] : weekdaySlots;
}

export function getNextAvailableDateString(): string {
  const today = new Date();
  const candidate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (candidate.getDay() === 0) {
    candidate.setDate(candidate.getDate() + 1);
  }
  const y = candidate.getFullYear();
  const m = String(candidate.getMonth() + 1).padStart(2, '0');
  const d = String(candidate.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableSpanishDate(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);
}
