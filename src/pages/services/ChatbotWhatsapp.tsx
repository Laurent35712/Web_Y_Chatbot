import ServicePageLayout, { ServiceContent } from "@/components/ServicePageLayout";

const content: ServiceContent = {
  seo: {
    title: "Chatbot para WhatsApp con IA | Atención 24/7 - Chill AI",
    description:
      "Implementamos chatbots de IA para WhatsApp Business que responden 24/7, califican leads y agendan citas automáticamente. Aumenta ventas y reduce costes de soporte.",
    canonical: "https://www.chillai.digital/chatbot-whatsapp",
    keywords:
      "chatbot WhatsApp, chatbot WhatsApp Business, IA WhatsApp pymes, automatizar WhatsApp, asistente virtual WhatsApp, atención al cliente WhatsApp",
    serviceName: "Chatbot de IA para WhatsApp",
    serviceType: "Chatbot WhatsApp Business con IA conversacional",
    serviceDescription:
      "Chatbot inteligente para WhatsApp Business que automatiza la atención al cliente, califica leads y agenda citas las 24 horas con IA conversacional avanzada.",
  },
  hero: {
    eyebrow: "Chill Chat para WhatsApp",
    h1: "Chatbot WhatsApp con IA: atención 24/7 sin contratar más equipo",
    intro:
      "Conecta tu WhatsApp Business con un agente de IA que entiende a tus clientes, responde al instante, califica leads y reserva citas automáticamente. Sin esperas, sin horarios, sin perder ventas.",
  },
  benefits: [
    {
      title: "Respuesta inmediata 24/7",
      description:
        "Tus clientes reciben respuesta en segundos a cualquier hora, incluyendo fines de semana y festivos. Cero leads perdidos por no atender a tiempo.",
    },
    {
      title: "Hasta 70% menos carga operativa",
      description:
        "El bot resuelve consultas frecuentes, precios, horarios, disponibilidad y derivación a humanos solo cuando hace falta. Tu equipo se centra en lo importante.",
    },
    {
      title: "Más conversiones",
      description:
        "Califica leads en tiempo real, envía catálogos, agenda demos y guía al cliente hasta la compra desde el mismo chat.",
    },
  ],
  features: [
    "Integración con WhatsApp Business API oficial",
    "Entrenamiento con la información real de tu empresa",
    "Reserva de citas y envío de recordatorios automáticos",
    "Calificación de leads y traspaso a CRM (HubSpot, Pipedrive, Notion...)",
    "Respuestas con contexto: el bot recuerda la conversación",
    "Modo híbrido humano + IA: tu equipo puede tomar el control",
    "Multilingüe: español, inglés, francés y portugués",
    "Panel de métricas y conversaciones",
  ],
  useCases: [
    {
      title: "Clínicas y consultas",
      description: "Reservas de citas, recordatorios, resolución de dudas frecuentes y derivación a recepción cuando es necesario.",
    },
    {
      title: "Ecommerce",
      description: "Estado de pedido, devoluciones, recomendación de productos y recuperación de carritos abandonados por WhatsApp.",
    },
    {
      title: "Servicios profesionales",
      description: "Captación de leads, calificación según presupuesto y agendamiento de llamadas de descubrimiento.",
    },
  ],
  faq: [
    {
      question: "¿Funciona con mi WhatsApp Business actual?",
      answer:
        "Sí. Conectamos tu número actual o uno nuevo a través de la API oficial de WhatsApp Business para mantener todas las funciones (catálogo, etiquetas, mensajes masivos) y añadir la IA por encima.",
    },
    {
      question: "¿Cuánto tarda la implementación?",
      answer:
        "Entre 5 y 10 días laborables desde la firma. Incluye análisis, entrenamiento del bot con tus datos, integración y pruebas reales antes de pasar a producción.",
    },
    {
      question: "¿Puedo intervenir si el bot no sabe responder?",
      answer:
        "Sí. Tu equipo recibe alertas y puede tomar el control de cualquier conversación en cualquier momento. El bot aprende de las respuestas humanas para mejorar.",
    },
    {
      question: "¿Cumple con la normativa GDPR?",
      answer:
        "Sí. Todas las conversaciones se almacenan cifradas en servidores europeos y permitimos a tus clientes ejercer sus derechos de acceso y borrado conforme al RGPD.",
    },
  ],
};

const ChatbotWhatsapp = () => <ServicePageLayout content={content} />;
export default ChatbotWhatsapp;