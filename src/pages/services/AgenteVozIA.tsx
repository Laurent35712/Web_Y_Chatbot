import ServicePageLayout, { ServiceContent } from "@/components/ServicePageLayout";

const content: ServiceContent = {
  seo: {
    title: "Agente de Voz IA en Español | Llamadas 24/7 - Chill AI",
    description:
      "Agente de voz con IA superrealista que contesta llamadas en español 24/7. Reservas, soporte y ventas automatizadas con voz natural indistinguible de un humano.",
    canonical: "https://www.chillai.digital/agente-voz-ia",
    keywords:
      "agente voz IA, voicebot español, IA llamadas telefónicas, asistente voz IA, automatizar centralita, call center IA, voz superrealista",
  serviceName: "Agente de Voz IA (Voicebot)",
    serviceType: "Agente de voz IA superrealista para llamadas entrantes y salientes",
    serviceDescription:
      "Agente de voz con inteligencia artificial que atiende llamadas en español con voz superrealista, gestiona reservas, soporte y ventas las 24 horas.",
  },
  hero: {
    eyebrow: "Chill Call",
    h1: "Agente de voz IA que contesta tus llamadas como un humano",
    intro:
      "Olvídate de perder llamadas. Nuestro agente de voz con IA atiende, conversa de forma natural, gestiona reservas y deriva al equipo solo cuando hace falta. Disponible 24/7, en español neutro o con acento local.",
  },
  benefits: [
    {
      title: "Cero llamadas perdidas",
      description:
        "Atiende llamadas simultáneas ilimitadas. Nunca más un cliente colgando porque comunica o porque es fuera de horario.",
    },
    {
      title: "Voz indistinguible de un humano",
      description:
        "Tecnología de voz neuronal de última generación con entonación natural, pausas y capacidad de gestionar interrupciones del cliente.",
    },
    {
      title: "ROI inmediato",
      description:
        "Reduce el coste de centralita o call center hasta un 80% y libera a tu equipo de las llamadas repetitivas.",
    },
  ],
  features: [
    "Voz superrealista en español (neutro, latino o de España)",
    "Llamadas entrantes y salientes (cold calling, recordatorios, encuestas)",
    "Integración con tu calendario para agendar citas en directo",
    "Transferencia inteligente a un humano cuando el caso lo requiere",
    "Resumen automático de cada llamada enviado por email o CRM",
    "Detección de intención y sentimiento del cliente",
    "Funciona en cualquier número (fijo, móvil, internacional)",
    "Grabación y transcripción de llamadas con cumplimiento RGPD",
  ],
  useCases: [
    {
      title: "Restaurantes y hostelería",
      description: "Reservas de mesa, confirmaciones, gestión de modificaciones y cancelaciones por teléfono sin saturar al equipo.",
    },
    {
      title: "Clínicas y centros médicos",
      description: "Pedir cita, confirmar visitas, recordar tratamientos y resolver dudas administrativas comunes.",
    },
    {
      title: "Inmobiliarias",
      description: "Calificación de leads telefónicos, agenda de visitas y filtrado de interesados serios antes de pasar al comercial.",
    },
  ],
  faq: [
    {
      question: "¿De verdad suena como una persona?",
      answer:
        "Sí. Usamos modelos de voz neuronal de última generación con entonación, pausas y capacidad de manejar interrupciones. La mayoría de personas no detecta que es una IA en una llamada estándar.",
    },
    {
      question: "¿Puedo usar mi número de teléfono actual?",
      answer:
        "Sí. Configuramos un desvío desde tu número actual o asignamos un número nuevo, según prefieras. Funciona con líneas fijas, móviles y centralitas IP.",
    },
    {
      question: "¿Qué pasa si el cliente pide hablar con una persona?",
      answer:
        "El agente detecta la intención y transfiere la llamada a tu equipo en segundos, pasándole un resumen del contexto para que retome la conversación sin pedir todo de nuevo.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende del volumen de llamadas y la complejidad de los flujos. Los proyectos suelen empezar desde unos pocos cientos de euros al mes y se amortizan en semanas. Te damos presupuesto exacto en la consulta gratuita.",
    },
  ],
};

const AgenteVozIA = () => <ServicePageLayout content={content} />;
export default AgenteVozIA;