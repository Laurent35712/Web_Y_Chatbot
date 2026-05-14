import { useState, useEffect, useRef } from "react";
import { Menu, MessageCircle, Phone, Rocket, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import translations from "@/lib/translations";
import ContactPopup from "@/components/ContactPopup";
import FloatingChatButton from "@/components/FloatingChatButton";
import ChatPopup from "@/components/ChatPopup";
import Footer from "@/components/Footer";
import chillAiLogo from "@/assets/chillai-logo.webp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WELCOME_MESSAGE = "¡Hola! 👋 Soy tu asistente de IA. ¿En qué puedo ayudarte con la automatización de tu negocio?";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesSubmenuOpen, setIsServicesSubmenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{
    text: string;
    sender: "user" | "bot";
    time: Date;
    meta?: { typing?: boolean };
  }>>([
    { text: WELCOME_MESSAGE, sender: "bot", time: new Date() },
  ]);
  const [inputText, setInputText] = useState("");
  const [isContactSectionOpen, setIsContactSectionOpen] = useState(false);

  const t = translations;
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{ x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; }> = [];
    const particleCount = 50;
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }

    function animateParticles() {
      if (document.hidden) return;
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            ctx!.beginPath();
            ctx!.strokeStyle = `rgba(255, 215, 0, ${0.1 * (1 - distance / 120)})`;
            ctx!.lineWidth = 0.4;
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
        particles[i].x += particles[i].speedX;
        particles[i].y += particles[i].speedY;
        if (particles[i].x < 0 || particles[i].x > canvas!.width) particles[i].speedX *= -1;
        if (particles[i].y < 0 || particles[i].y > canvas!.height) particles[i].speedY *= -1;

        ctx!.beginPath();
        ctx!.arc(particles[i].x, particles[i].y, particles[i].size, 0, Math.PI * 2);
        const gradient = ctx!.createRadialGradient(particles[i].x, particles[i].y, 0, particles[i].x, particles[i].y, particles[i].size * 4);
        gradient.addColorStop(0, `rgba(255, 215, 0, ${particles[i].opacity})`);
        gradient.addColorStop(1, "rgba(255, 215, 0, 0)");
        ctx!.fillStyle = gradient;
        ctx!.fill();
      }
      animationFrameId = requestAnimationFrame(animateParticles);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      } else {
        animateParticles();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    animateParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg = { text: inputText, sender: "user" as const, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    const typingMsg = {
      text: "Chill AI está escribiendo...",
      sender: "bot" as const,
      time: new Date(),
      meta: { typing: true },
    };
    setMessages((prev) => [...prev, typingMsg]);

    const N8N_WEBHOOK =
      import.meta.env.VITE_N8N_WEBHOOK ||
      "https://chill-ai-n8n.qklnjy.easypanel.host/webhook/8f7ad0ec-3032-44df-a69f-b3a618159dd3";

    const payload = {
      text: userMsg.text,
      userId: `web_${Date.now()}`,
      language: "es",
      metadata: {},
    };

    try {
      const res = await fetch(N8N_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`n8n HTTP ${res.status}`);

      let data;
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        try { data = JSON.parse(text); } catch { data = text; }
      }

      let replyText = "Lo siento, no hay respuesta.";
      if (!data) replyText = "Sin respuesta del servidor.";
      else if (typeof data === "string") replyText = data;
      else if (data.reply) replyText = data.reply;
      else if (Array.isArray(data.replies)) replyText = data.replies.join("\n");
      else if (Array.isArray(data) && data[0] && data[0].json) {
        const first = data[0].json;
        if (first.reply) replyText = first.reply;
        else replyText = JSON.stringify(first);
      } else if (data.message) replyText = data.message;
      else replyText = JSON.stringify(data);

      setMessages((prev) => {
        const withoutTyping = prev.filter((m) => !(m.meta && m.meta.typing));
        return [...withoutTyping, { text: replyText, sender: "bot" as const, time: new Date() }];
      });
    } catch (error) {
      console.error("Error calling n8n:", error);
      setMessages((prev) => {
        const withoutTyping = prev.filter((m) => !(m.meta && m.meta.typing));
        return [...withoutTyping, { text: "Error al conectar con el servidor.", sender: "bot" as const, time: new Date() }];
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" role="main">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 transition-colors duration-300" style={{ backgroundColor: isMenuOpen ? "#FCF9F0" : "transparent" }}>
        <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menú de navegación"
            className="text-2xl text-brand-gold font-bold hover:scale-110 hover:rotate-90 transition-all duration-300"
          >
            <Menu />
          </button>
        </nav>

        {isMenuOpen && (
          <ul className="absolute top-full left-0 right-0 bg-background shadow-lg py-4 text-center">
            <li>
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="block py-3 hover:text-brand-gold transition-colors font-medium border-b border-border/50">Inicio</a>
            </li>
            <li>
              <button
                onClick={() => setIsServicesSubmenuOpen((v) => !v)}
                aria-expanded={isServicesSubmenuOpen}
                className="w-full py-3 hover:text-brand-gold transition-colors font-medium border-b border-border/50 inline-flex items-center justify-center gap-1"
              >
                Servicios <ChevronDown className={`w-4 h-4 transition-transform ${isServicesSubmenuOpen ? "rotate-180" : ""}`} />
              </button>
              {isServicesSubmenuOpen && (
                <ul className="bg-muted/40 py-2 text-sm">
                  <li><a href="#services" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-brand-gold transition-colors">Todos los servicios</a></li>
                  <li><Link to="/chatbot-whatsapp" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-brand-gold transition-colors">Chatbot WhatsApp</Link></li>
                  <li><Link to="/agente-voz-ia" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-brand-gold transition-colors">Agente de voz IA</Link></li>
                  <li><Link to="/automatizacion-ia-pymes" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-brand-gold transition-colors">Automatización para pymes</Link></li>
                </ul>
              )}
            </li>
            <li>
              <a href="#specialized" onClick={() => setIsMenuOpen(false)} className="block py-3 hover:text-brand-gold transition-colors font-medium border-b border-border/50">Especializados</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block py-3 hover:text-brand-gold transition-colors font-medium">Contacto</a>
            </li>
          </ul>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative pt-32 pb-16 bg-gradient-to-br from-[#051C3E] via-[#08244A] to-[#0A2B5A] text-white overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center justify-center text-center min-h-[80vh] gap-6">
          <img
            src={chillAiLogo}
            alt="Chill AI - Agencia de automatización con inteligencia artificial para empresas"
            className="h-72 animate-float shadow-2xl max-w-[90%] hover:scale-110 transition-transform duration-500"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width="400"
            height="288"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.2))" }}
          />
          <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ textShadow: "0 4px 8px rgba(0,0,0,0.3)" }}>
            Automatiza tu Negocio con Chatbots y Agentes de IA
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl opacity-90">{t.hero_desc}</p>
          <p className="text-base text-gray-200/90 max-w-3xl mx-auto leading-relaxed">
            Implementamos <strong className="text-brand-gold">chatbots de IA para WhatsApp, Instagram y Web</strong> y
            <strong className="text-brand-gold"> agentes de voz superrealistas</strong> que atienden a tus clientes 24/7,
            califican leads y reservan citas automáticamente. Automatización con IA llave en mano para pymes en español.
          </p>
          <button
            onClick={() => setIsContactSectionOpen(true)}
            aria-label="Solicita tu consulta gratuita de automatización con IA"
            className="relative px-10 py-4 bg-brand-gold text-brand-navy rounded-lg font-bold shadow-lg shadow-brand-gold/40 hover:shadow-xl hover:shadow-brand-gold/60 transition-all overflow-hidden group"
          >
            <div className="text-sm tracking-wide mb-1 animate-pulse">🚂 ¡COGE EL TREN DE LA IA!</div>
            <div className="text-lg">{t.btn_contact}</div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
          <a
            href="#services"
            className="inline-block px-8 py-3 border-2 border-brand-gold text-brand-gold rounded-lg font-semibold hover:bg-brand-gold hover:text-brand-navy hover:scale-105 active:scale-95 transition-all duration-300"
          >
            {t.btn_services}
          </a>
        </div>
        <style>{`@keyframes float{0%,100%{transform:translateY(0px)}50%{transform:translateY(-10px)}}.animate-float{animation:float 3s ease-in-out infinite}`}</style>
      </section>

      {/* Animated phrase */}
      <section className="py-10 bg-background text-center">
        <p className="text-2xl text-brand-navy font-semibold italic animate-fade-in-up max-w-4xl mx-auto px-6 hover:scale-105 hover:text-brand-gold transition-all duration-300 cursor-default">
          ¡Haz que la IA trabaje por ti! 😉
        </p>
        <style>{`@keyframes fade-in-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-fade-in-up{animation:fade-in-up 1s ease-out}`}</style>
      </section>

      {/* Servicios */}
      <section id="services" className="py-16 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-brand-navy mb-4 hover:scale-105 transition-transform duration-300 cursor-default">
            {t.services_title}
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-12 hover:text-brand-navy transition-colors duration-300">
            {t.services_subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group bg-brand-navy rounded-2xl p-8 shadow-lg border border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/30 hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-brand-gold/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-brand-gold/30">
                    <MessageCircle className="w-10 h-10 text-brand-gold group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brand-gold mb-4 text-center group-hover:brightness-110 transition-all duration-300">Chill Chat</h3>
                <p className="text-white text-center leading-relaxed">{t.chat_ai_desc}</p>
                <div className="text-center mt-4">
                  <Link to="/chatbot-whatsapp" className="text-brand-gold text-sm font-semibold underline-offset-4 hover:underline">
                    Ver chatbot WhatsApp →
                  </Link>
                </div>
              </div>
            </div>

            <div className="group bg-brand-navy rounded-2xl p-8 shadow-lg border border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/30 hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-brand-gold/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-brand-gold/30">
                    <Phone className="w-10 h-10 text-brand-gold group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brand-gold mb-4 text-center group-hover:brightness-110 transition-all duration-300">Chill Call</h3>
                <p className="text-white text-center leading-relaxed">{t.assist_ai_desc}</p>
                <div className="text-center mt-4">
                  <Link to="/agente-voz-ia" className="text-brand-gold text-sm font-semibold underline-offset-4 hover:underline">
                    Ver agente de voz IA →
                  </Link>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-yellow-500/40 hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 group-hover:bg-white/50">
                    <Rocket className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4 text-center group-hover:scale-105 transition-transform duration-300">Pack Completo</h3>
                <p className="text-gray-800 text-center leading-relaxed font-medium">
                  {t.pack_complete_desc.split('Máxima eficiencia, mínimo esfuerzo.')[0]}
                  <span className="font-bold">Máxima eficiencia, mínimo esfuerzo.</span>
                </p>
                <div className="text-center mt-4">
                  <Link to="/automatizacion-ia-pymes" className="text-brand-navy text-sm font-bold underline-offset-4 hover:underline">
                    Ver automatización para pymes →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setIsContactSectionOpen(true)}
              aria-label="Solicita tu consulta gratuita sobre chatbots e IA"
              className="group relative px-8 py-4 bg-brand-navy text-white rounded-xl font-semibold shadow-lg hover:shadow-2xl hover:shadow-brand-navy/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Solicita tu consulta gratuita</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>
        </div>
      </section>

      {/* Especializados */}
      <section id="specialized" className="py-16 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-brand-navy mb-6 hover:scale-105 transition-transform duration-300 cursor-default">{t.specialized_title}</h2>
          <p className="text-xl text-brand-navy font-semibold italic mb-4 hover:text-brand-gold transition-colors duration-300">{t.specialized_q}</p>
          <p className="text-muted-foreground mb-8 leading-relaxed">{t.specialized_desc}</p>
          <button
            onClick={() => setIsContactSectionOpen(true)}
            aria-label="Habla con un experto en IA ahora"
            className="group relative px-8 py-3 bg-brand-gold text-brand-navy rounded-xl font-semibold shadow-md hover:shadow-2xl hover:shadow-brand-gold/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Habla con un experto IA ahora</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="py-16 px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-title" className="text-4xl font-bold text-center text-brand-navy mb-12 hover:scale-105 transition-transform duration-300 cursor-default">{t.faq_title}</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {t.faq_items.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="group bg-brand-navy rounded-2xl border-0 px-6 py-2 data-[state=open]:shadow-2xl data-[state=open]:shadow-brand-gold/30 data-[state=open]:scale-[1.02] hover:shadow-lg hover:shadow-brand-navy/30 transition-all duration-300">
                <AccordionTrigger className="text-left text-white hover:no-underline hover:text-brand-gold font-semibold transition-colors duration-300">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-200 leading-relaxed pt-2">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contacto */}
      <section id="contact" className="py-16 px-6 bg-muted/30 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-navy mb-8 hover:scale-105 transition-transform duration-300 cursor-default">{t.contact_title}</h2>
          <button
            onClick={() => setIsContactSectionOpen(true)}
            aria-label="Obtén tu primera consulta gratuita de automatización con IA"
            className="group relative px-8 py-4 bg-brand-navy text-white border-2 border-brand-gold rounded-xl font-semibold text-xl shadow-lg hover:shadow-2xl hover:shadow-brand-gold/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Obtén tu primera consulta gratuita</span>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-gold/0 via-brand-gold/20 to-brand-gold/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </div>
      </section>

      <FloatingChatButton onClick={() => setIsChatOpen(true)} />

      <ChatPopup
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        messages={messages}
        inputText={inputText}
        setInputText={setInputText}
        handleSend={handleSend}
        chatBodyRef={chatBodyRef}
      />

      <ContactPopup isOpen={isContactSectionOpen} onClose={() => setIsContactSectionOpen(false)} />

      <Footer />
    </div>
  );
};

export default Index;
