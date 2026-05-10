import ServicePageLayout, { ServiceContent } from "@/components/ServicePageLayout";

const content: ServiceContent = {
  seo: {
    title: "Automatización con IA para Pymes | Chill AI",
    description:
      "Automatiza atención al cliente, ventas, reservas y procesos internos de tu pyme con inteligencia artificial. Pack completo: chatbot WhatsApp/Web + agente de voz IA.",
    canonical: "https://www.chillai.digital/automatizacion-ia-pymes",
    keywords:
      "automatización IA pymes, IA pequeñas empresas, automatizar atención al cliente, IA negocios, agente IA empresa, transformación digital pyme",
    serviceName: "Pack Completo Chill AI - Automatización con IA para Pymes",
    serviceType: "Automatización con IA para pymes (chat + voz + procesos)",
    serviceDescription:
      "Pack completo de automatización con inteligencia artificial diseñado para pymes: chatbot multicanal, agente de voz IA y conexión con tus herramientas para liberar a tu equipo de tareas repetitivas.",
  },
  hero: {
    eyebrow: "Pack Completo",
    h1: "Automatización con IA para pymes que sí escala",
    intro:
      "Combinamos chatbot multicanal (WhatsApp, Web, Instagram) y agente de voz IA en una solución única, conectada a tu CRM y calendario. Diseñado para pymes que quieren crecer sin multiplicar el equipo.",
  },
  benefits: [
    {
      title: "Una sola solución, todos los canales",
      description:
        "Tus clientes te encuentran en WhatsApp, en la web, por teléfono o en Instagram. La IA responde en todos con la misma información y memoria del cliente.",
    },
    {
      title: "Ahorro real de horas/persona",
      description:
        "Las tareas repetitivas (informar, agendar, calificar, resolver dudas frecuentes) las hace la IA. Tu equipo dedica el tiempo a lo que aporta valor.",
    },
    {
      title: "Implantación llave en mano",
      description:
        "Nos encargamos del análisis, entrenamiento, integración y mantenimiento. Tú solo tienes que decidir qué quieres automatizar.",
    },
  ],
  features: [
    "Chatbot de IA en WhatsApp, Web, Instagram y Telegram",
    "Agente de voz IA en español para llamadas entrantes y salientes",
    "Integración con tu CRM, calendario, ERP o hojas de cálculo",
    "Automatización de procesos internos (correos, reportes, datos)",
    "Panel único con todas las conversaciones y métricas",
    "Mantenimiento, mejoras y soporte técnico incluidos",
    "Formación a tu equipo en uso y supervisión de la IA",
    "Cumplimiento RGPD y datos en servidores europeos",
  ],
  useCases: [
    {
      title: "Pyme de servicios",
      description: "Captación, calificación y agendamiento de leads totalmente automatizado desde varios canales.",
    },
    {
      title: "Comercio local",
      description: "Atención al cliente 24/7, gestión de pedidos y reservas, sin contratar personal extra en temporada alta.",
    },
    {
      title: "Ecommerce en crecimiento",
      description: "Soporte post-venta, devoluciones y recuperación de carritos por chat y voz, escalando sin contratar más agentes.",
    },
  ],
  faq: [
    {
      question: "¿Es solo para empresas grandes?",
      answer:
        "No. Está diseñado precisamente para pymes que no pueden permitirse un equipo grande de atención. Empezamos con lo más rentable y vamos ampliando según crece tu negocio.",
    },
    {
      question: "¿Cuánto tarda en estar operativo?",
      answer:
        "Entre 2 y 4 semanas para el pack completo, dependiendo del número de integraciones. Ponemos primero en marcha el canal que más leads te trae para que veas resultados desde el primer mes.",
    },
    {
      question: "¿Qué pasa si mi negocio crece y necesito más?",
      answer:
        "La solución escala contigo: añadir canales, idiomas, integraciones o capacidad de llamadas se hace sin migraciones ni proyectos nuevos.",
    },
    {
      question: "¿Tengo que cambiar mis herramientas actuales?",
      answer:
        "No. Nos integramos con lo que ya usas: CRM (HubSpot, Pipedrive, Zoho...), calendario (Google, Outlook), WhatsApp Business, tu web, tu centralita. Si tiene API o webhook, lo conectamos.",
    },
  ],
};

const AutomatizacionIaPymes = () => <ServicePageLayout content={content} />;
export default AutomatizacionIaPymes;