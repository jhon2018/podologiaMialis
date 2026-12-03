import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  CalendarCheck,
  ExternalLink,
  Headphones,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BrandEmblem } from './BrandMark';

interface ChatOption {
  id: string;
  label: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: ChatOption[];
  showHumanHandoff?: boolean;
  handoffContext?: string;
  showBookButton?: boolean;
  showMapsLink?: boolean;
}

interface FloatingActionsAndChatbotProps {
  onBookClick: () => void;
}

const MAIN_MENU_OPTIONS: ChatOption[] = [
  { id: 'citas', label: '¿Cómo reservar una cita?' },
  { id: 'servicios', label: 'Servicios y tratamientos' },
  { id: 'horarios', label: 'Horarios de atención' },
  { id: 'ubicacion', label: 'Dirección y cómo llegar' },
  { id: 'precios', label: 'Precios y evaluación' },
  { id: 'agente', label: 'Hablar con un agente humano' },
];

const SERVICE_SUB_OPTIONS: ChatOption[] = [
  { id: 'srv-encarnada', label: 'Uñas encarnadas (Onicocriptosis)' },
  { id: 'srv-hongos', label: 'Hongos en uñas (Onicomicosis)' },
  { id: 'srv-diabetico', label: 'Atención de pie diabético' },
  { id: 'srv-profilaxis', label: 'Profilaxis y ozonoterapia' },
  { id: 'menu', label: 'Volver al menú principal' },
];

const FOLLOW_UP_OPTIONS: ChatOption[] = [
  { id: 'resuelto', label: 'Sí, quedó claro (Ver menú)' },
  { id: 'agente', label: 'No resolvió mi duda · Hablar con un agente' },
];

function buildBotReplyForOption(
  optionId: string,
  lastUserTopic: string
): Omit<ChatMessage, 'id' | 'sender'> {
  switch (optionId) {
    case 'menu':
    case 'resuelto':
      return {
        text: '¡Con gusto! ¿En qué otra consulta sobre Podología Mialis te puedo ayudar hoy?',
        options: MAIN_MENU_OPTIONS,
      };

    case 'citas':
      return {
        text: 'Puedes reservar tu cita en línea directamente en esta página eligiendo tu tratamiento, fecha y horario (lunes a sábado). No necesitas pago adelantado y confirmas al instante por WhatsApp.',
        showBookButton: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'servicios':
      return {
        text: 'Realizamos podología clínica especializada con instrumental 100% esterilizado. Selecciona un tratamiento para conocer más detalles:',
        options: SERVICE_SUB_OPTIONS,
      };

    case 'srv-encarnada':
      return {
        text: 'En Onicocriptosis (uñas encarnadas) retiramos cuidadosamente la espícula que presiona la piel, desinfectamos el canal y orientamos el crecimiento sano en una sesión de aprox. 40 minutos. ¿Te ayudó esta información?',
        showBookButton: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'srv-hongos':
      return {
        text: 'Para Onicomicosis (hongos en uñas) efectuamos fresado y limpieza clínica de la lámina ungueal junto con un plan de seguimiento personalizado que puedes complementar con ozonoterapia podológica. ¿Resolvimos tu duda?',
        showBookButton: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'srv-diabetico':
      return {
        text: 'Nuestra atención de pie diabético sigue un protocolo preventivo de alta bioseguridad: inspección de piel y sensibilidad, corte seguro sin microlesiones y recomendaciones de calzado. Duración aproximada: 50 minutos.',
        showBookButton: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'srv-profilaxis':
      return {
        text: 'La profilaxis podológica incluye evaluación completa, corte anatómico, limpieza de surcos y retiro suave de durezas (45 min). También contamos con sesiones de ozonoterapia podológica (30 min) para oxigenar y relajar tus pies.',
        showBookButton: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'horarios':
      return {
        text: 'Atendemos en Santa Anita en los siguientes horarios:\n• Lunes a Viernes: 1:30 p. m. – 8:00 p. m.\n• Sábados: 11:30 a. m. – 8:00 p. m.\n• Domingos: Cerrado.\n¿Deseas consultar algo más?',
        options: FOLLOW_UP_OPTIONS,
      };

    case 'ubicacion':
      return {
        text: `Nos ubicamos en ${CLINIC_INFO.address} (${CLINIC_INFO.reference}). Puedes abrir la ruta exacta directamente en Google Maps.`,
        showMapsLink: true,
        options: FOLLOW_UP_OPTIONS,
      };

    case 'precios':
      return {
        text: 'El costo depende del diagnóstico y el nivel de complejidad (por ejemplo, profilaxis preventiva frente a uña encarnada o tratamiento combinado con ozonoterapia). Podemos brindarte la tarifa exacta según tu caso en menos de 2 minutos.',
        options: [
          { id: 'citas', label: 'Reservar evaluación en línea' },
          { id: 'agente', label: 'Consultar tarifa con un agente humano' },
        ],
      };

    case 'agente':
    default:
      return {
        text: `Te conecto con un especialista de Podología Mialis para atender tu consulta de forma personalizada al WhatsApp ${CLINIC_INFO.phoneDisplay}. Pulsa el botón de abajo para continuar la conversación con un agente humano:`,
        showHumanHandoff: true,
        handoffContext: lastUserTopic || 'Consulta general desde el asistente web',
        options: [{ id: 'menu', label: 'Volver a ver las opciones del bot' }],
      };
  }
}

function matchFreeTextToOption(input: string): { optionId: string; customReply?: Omit<ChatMessage, 'id' | 'sender'> } {
  const text = input.toLowerCase();
  if (/encarnad|uña|duele|inflam|onicocrip/.test(text)) {
    return { optionId: 'srv-encarnada' };
  }
  if (/hongo|onicomico|amarill|micosis/.test(text)) {
    return { optionId: 'srv-hongos' };
  }
  if (/diab[eé]t|az[uú]car|glucosa/.test(text)) {
    return { optionId: 'srv-diabetico' };
  }
  if (/ozono|profilax|limpieza|mantenimiento|callo|heloma|engrosad/.test(text)) {
    return { optionId: 'srv-profilaxis' };
  }
  if (/hora|abiert|cierra|s[aá]bado|domingo|lunes|cuando/.test(text)) {
    return { optionId: 'horarios' };
  }
  if (/donde|d[oó]nde|direcci|ubicaci|llegar|mapa|santa anita|heraud|ed[eé]n/.test(text)) {
    return { optionId: 'ubicacion' };
  }
  if (/cita|reserv|agendar|turno|cupo/.test(text)) {
    return { optionId: 'citas' };
  }
  if (/precio|costo|cuanto|cu[aá]nto|tarifa|soles|vale/.test(text)) {
    return { optionId: 'precios' };
  }
  if (/servicio|tratamiento|hacen|atienden/.test(text)) {
    return { optionId: 'servicios' };
  }
  if (/humano|agente|persona|whatsapp|llamar|tel[eé]fono/.test(text)) {
    return { optionId: 'agente' };
  }

  return {
    optionId: 'unmatched',
    customReply: {
      text: `Gracias por escribirnos sobre "${input}". Para darte una respuesta clínica exacta y sin errores, te recomiendo elegir una de nuestras opciones rápidas o hablar directamente con un agente humano de Podología Mialis.`,
      showHumanHandoff: true,
      handoffContext: input,
      options: MAIN_MENU_OPTIONS.slice(0, 4),
    },
  };
}

export const FloatingActionsAndChatbot: React.FC<FloatingActionsAndChatbotProps> = ({
  onBookClick,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [inputText, setInputText] = useState('');
  const [lastTopic, setLastTopic] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: '¡Hola! Soy el asistente virtual de Podología Mialis en Santa Anita. Elige una opción o escribe tu duda sobre citas y tratamientos:',
      options: MAIN_MENU_OPTIONS,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isWaiting, chatOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scheduleBotResponse = (reply: Omit<ChatMessage, 'id' | 'sender'>) => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setIsWaiting(true);
    // Natural interactive wait (~1050ms) showing the 2-dot typing indicator
    timeoutRef.current = window.setTimeout(() => {
      setIsWaiting(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          ...reply,
        },
      ]);
    }, 1050);
  };

  const handleOptionClick = (option: ChatOption) => {
    if (isWaiting) return;
    const topicForHandoff = option.id === 'agente' ? lastTopic : option.label;
    if (option.id !== 'agente' && option.id !== 'menu' && option.id !== 'resuelto') {
      setLastTopic(option.label);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: option.label,
      },
    ]);

    const reply = buildBotReplyForOption(option.id, topicForHandoff);
    scheduleBotResponse(reply);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isWaiting) return;

    setInputText('');
    setLastTopic(trimmed);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: trimmed,
      },
    ]);

    const matched = matchFreeTextToOption(trimmed);
    const reply = matched.customReply ?? buildBotReplyForOption(matched.optionId, trimmed);
    scheduleBotResponse(reply);
  };

  const directWhatsAppHref = buildWhatsAppUrl(
    'Hola Podología Mialis, deseo consultar sobre sus servicios y agendar una cita.'
  );

  return (
    <>
      {/* Chatbot Panel */}
      {chatOpen && (
        <section
          aria-label="Asistente de dudas frecuentes de Podología Mialis"
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[76vh] flex flex-col rounded-2xl border border-[#D8D5E8] bg-white shadow-2xl overflow-hidden"
        >
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#252669] via-[#2B337A] to-[#218579] px-4 py-3.5 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandEmblem className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold truncate">Asistente Podología Mialis</h3>
                <p className="text-[11px] text-[#CFF4EE] truncate">
                  Dudas frecuentes · Citas y tratamientos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar asistente"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Conversation Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAFBFD]">
            {messages.map((msg, idx) => {
              const isLatestBot =
                msg.sender === 'bot' && idx === messages.length - 1 && !isWaiting;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-[#252669] text-white rounded-br-sm'
                        : 'bg-white border border-[#E5E3F0] text-[#252669] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}

                    {msg.showBookButton && (
                      <button
                        type="button"
                        onClick={() => {
                          setChatOpen(false);
                          onBookClick();
                        }}
                        className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] rounded-xl transition-colors cursor-pointer"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>Ir a reservar cita en línea</span>
                      </button>
                    )}

                    {msg.showMapsLink && (
                      <a
                        href={CLINIC_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#252669] bg-[#ECF8F6] hover:bg-[#D9F1ED] rounded-xl transition-colors"
                      >
                        <span>Abrir ubicación en Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {msg.showHumanHandoff && (
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Podología Mialis, vengo del asistente web y deseo hablar con un agente humano sobre: ${
                            msg.handoffContext || 'mi consulta podológica'
                          }.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#1E9E53] hover:bg-[#168443] rounded-xl transition-colors"
                      >
                        <Headphones className="w-4 h-4 shrink-0" />
                        <span>Conectar con agente humano (WhatsApp)</span>
                      </a>
                    )}
                  </div>

                  {/* Interactive Option Buttons on the latest bot message */}
                  {isLatestBot && msg.options && msg.options.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                      {msg.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleOptionClick(opt)}
                          className="text-left px-3 py-2 text-xs font-medium rounded-xl border border-[#2EA89A]/45 bg-white text-[#252669] hover:bg-[#ECF8F6] hover:border-[#2EA89A] transition-colors cursor-pointer"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* 2-Dot Waiting Indicator per conversation turn */}
            {isWaiting && (
              <div className="flex items-start" aria-live="polite" aria-label="El asistente está respondiendo">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white border border-[#E5E3F0] px-4 py-3">
                  <span className="w-2 h-2 rounded-full bg-[#2EA89A] mialis-wait-dot" />
                  <span className="w-2 h-2 rounded-full bg-[#6E5998] mialis-wait-dot mialis-wait-dot-2" />
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Free-text Input */}
          <form
            onSubmit={handleSendText}
            className="p-3 bg-white border-t border-[#E5E3F0] flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isWaiting}
              placeholder="Escribe tu duda aquí..."
              aria-label="Escribe tu consulta para el asistente"
              className="flex-1 h-10 px-3.5 rounded-xl border border-[#DCD9EA] bg-[#FAFBFD] text-xs sm:text-sm text-[#252669] placeholder:text-[#8E92B0] focus:outline-none focus:border-[#2EA89A] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isWaiting || !inputText.trim()}
              aria-label="Enviar mensaje"
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#2EA89A] hover:bg-[#218579] disabled:opacity-45 text-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Compact Floating Action Dock (WhatsApp + Chatbot Launcher) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
        <a
          href={directWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por WhatsApp al ${CLINIC_INFO.phoneDisplay}`}
          className="inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#1E9E53] hover:bg-[#168443] text-white text-sm font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label={chatOpen ? 'Cerrar chat de dudas' : 'Abrir asistente de dudas'}
          aria-expanded={chatOpen}
          className="inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#252669] hover:bg-[#18194B] text-white text-sm font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
        >
          {chatOpen ? (
            <>
              <X className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Cerrar chat</span>
            </>
          ) : (
            <>
              <Bot className="w-5 h-5 text-[#66DFD1] shrink-0" />
              <span>Asistente</span>
            </>
          )}
        </button>
      </div>
    </>
  );
};
