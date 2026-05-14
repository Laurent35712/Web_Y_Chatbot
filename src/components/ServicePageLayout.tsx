import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactPopup from "@/components/ContactPopup";
import Footer from "@/components/Footer";
import FloatingChatButton from "@/components/FloatingChatButton";
import ChatPopup from "@/components/ChatPopup";
import SEO from "@/components/SEO";
import { useRef } from "react";

export interface ServiceContent {
  seo: {
    title: string;
    description: string;
    canonical: string;
    keywords: string;
    serviceName: string;
    serviceType: string;
    serviceDescription: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    intro: string;
  };
  benefits: { title: string; description: string }[];
  features: string[];
  useCases: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
}

const WELCOME = "¡Hola! 👋 Soy tu asistente de IA. ¿En qué puedo ayudarte?";

const ServicePageLayout = ({ content }: { content: ServiceContent }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; sender: "user" | "bot"; time: Date; meta?: { typing?: boolean } }>>([
    { text: WELCOME, sender: "bot", time: new Date() },
  ]);
  const [inputText, setInputText] = useState("");
  const chatBodyRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const userMsg = { text: inputText, sender: "user" as const, time: new Date() };
    setMessages((p) => [...p, userMsg]);
    setInputText("");
    const N8N = "https://chill-ai-n8n.qklnjy.easypanel.host/webhook/8f7ad0ec-3032-44df-a69f-b3a618159dd3";
    try {
      const res = await fetch(N8N, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: userMsg.text, userId: `web_${Date.now()}`, language: "es", metadata: {} }),
      });
      const data = await res.json().catch(() => ({}));
      const reply = data?.reply || data?.message || "Sin respuesta del servidor.";
      setMessages((p) => [...p, { text: reply, sender: "bot", time: new Date() }]);
    } catch {
      setMessages((p) => [...p, { text: "Error al conectar.", sender: "bot", time: new Date() }]);
    }
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: content.seo.serviceName,
      serviceType: content.seo.serviceType,
      description: content.seo.serviceDescription,
      provider: {
        "@type": "Organization",
        name: "Chill AI",
        url: "https://www.chillai.digital",
      },
      areaServed: "Worldwide",
      availableLanguage: ["Spanish", "English"],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.chillai.digital" },
        { "@type": "ListItem", position: 2, name: content.seo.serviceName, item: content.seo.canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={content.seo.title}
        description={content.seo.description}
        canonical={content.seo.canonical}
        keywords={content.seo.keywords}
        jsonLd={jsonLd}
      />

      {/* Header */}
      <header className="sticky top-0 left-0 w-full z-50 bg-background/95 backdrop-blur border-b border-border">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-brand-navy font-bold hover:text-brand-gold transition-colors">
            <ArrowLeft className="w-4 h-4" /> Chill AI
          </Link>
          <Link
            to="/#services"
            className="text-sm text-brand-navy hover:text-brand-gold transition-colors font-medium"
          >
            Ver todos los servicios
          </Link>
        </nav>
      </header>

      {/* Breadcrumbs */}
      <nav aria-label="Migas de pan" className="max-w-6xl mx-auto px-6 pt-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
          <li><Link to="/" className="hover:text-brand-gold transition-colors">Inicio</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link to="/#services" className="hover:text-brand-gold transition-colors">Servicios</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-brand-navy font-medium" aria-current="page">{content.seo.serviceName}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 pb-20 bg-gradient-to-br from-[#051C3E] via-[#08244A] to-[#0A2B5A] text-white overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-brand-gold uppercase tracking-widest text-sm font-semibold mb-4">{content.hero.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ textShadow: "0 4px 8px rgba(0,0,0,0.3)" }}>
            {content.hero.h1}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto opacity-90 mb-8">{content.hero.intro}</p>
          <button
            onClick={() => setContactOpen(true)}
            aria-label="Solicita tu consulta gratuita"
            className="px-10 py-4 bg-brand-gold text-brand-navy rounded-lg font-bold shadow-lg shadow-brand-gold/40 hover:shadow-xl hover:scale-105 transition-all"
          >
            Solicita tu consulta gratuita
          </button>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-navy mb-12">Beneficios clave</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.benefits.map((b, i) => (
              <article key={i} className="bg-brand-navy rounded-2xl p-8 shadow-lg border border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/30 hover:-translate-y-1 transition-all duration-500">
                <h3 className="text-xl font-bold text-brand-gold mb-3">{b.title}</h3>
                <p className="text-white leading-relaxed">{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-navy mb-12">Qué incluye</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 bg-background p-4 rounded-xl shadow-sm">
                <Check className="w-5 h-5 text-brand-gold flex-shrink-0 mt-1" />
                <span className="text-brand-navy">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-navy mb-12">Casos de uso reales</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.useCases.map((u, i) => (
              <article key={i} className="border border-border rounded-2xl p-6 hover:border-brand-gold transition-colors">
                <h3 className="text-lg font-bold text-brand-navy mb-2">{u.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{u.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-navy mb-12">Preguntas frecuentes</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {content.faq.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-brand-navy rounded-2xl border-0 px-6 py-2">
                <AccordionTrigger className="text-left text-white hover:no-underline hover:text-brand-gold font-semibold">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-200 leading-relaxed pt-2">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-background text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-6">¿Listo para automatizar tu negocio?</h2>
          <p className="text-muted-foreground text-lg mb-8">Cuéntanos tu caso y te enviamos una propuesta personalizada en 24h.</p>
          <button
            onClick={() => setContactOpen(true)}
            className="px-8 py-4 bg-brand-navy text-white border-2 border-brand-gold rounded-xl font-semibold text-xl shadow-lg hover:scale-105 transition-all"
          >
            Obtén tu primera consulta gratuita
          </button>
        </div>
      </section>

      <FloatingChatButton onClick={() => setChatOpen(true)} />
      <ChatPopup
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        messages={messages}
        inputText={inputText}
        setInputText={setInputText}
        handleSend={handleSend}
        chatBodyRef={chatBodyRef}
      />
      <ContactPopup isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <Footer />
    </div>
  );
};

export default ServicePageLayout;