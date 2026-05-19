import { X, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  text: string;
  sender: "user" | "bot";
  time: Date;
  meta?: { typing?: boolean };
}

interface ChatPopupProps {
  isOpen: boolean;
  onClose: () => void;
  welcome?: string;
  language?: string;
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ChatPopup = ({
  isOpen,
  onClose,
  welcome = "¡Hola! 👋 Soy tu asistente de IA. Antes de empezar, ¿me dices tu nombre y email?",
  language = "es",
}: ChatPopupProps) => {
  const [messages, setMessages] = useState<Message[]>([
    { text: welcome, sender: "bot", time: new Date() },
  ]);
  const [inputText, setInputText] = useState("");
  const [lead, setLead] = useState<{ name: string; email: string } | null>(null);
  const [leadForm, setLeadForm] = useState({ name: "", email: "" });
  const [leadError, setLeadError] = useState("");
  const [sending, setSending] = useState(false);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>(`web_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);

  useEffect(() => {
    if (chatBodyRef.current) chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
  }, [messages, lead]);

  if (!isOpen) return null;

  const submitLead = (e: React.FormEvent) => {
    e.preventDefault();
    const name = leadForm.name.trim();
    const email = leadForm.email.trim().toLowerCase();
    if (name.length < 2) return setLeadError("Introduce un nombre válido");
    if (!emailRe.test(email)) return setLeadError("Introduce un email válido");
    setLeadError("");
    setLead({ name, email });
    setMessages((p) => [
      ...p,
      { text: `Gracias ${name}. ¿En qué puedo ayudarte?`, sender: "bot", time: new Date() },
    ]);
  };

  const handleSend = async () => {
    if (!lead || !inputText.trim() || sending) return;
    const text = inputText.trim();
    setInputText("");
    setSending(true);
    setMessages((p) => [
      ...p,
      { text, sender: "user", time: new Date() },
      { text: "Chill AI está escribiendo...", sender: "bot", time: new Date(), meta: { typing: true } },
    ]);

    try {
      const { data, error } = await supabase.functions.invoke("chat-proxy", {
        body: {
          message: text,
          name: lead.name,
          email: lead.email,
          sessionId: sessionIdRef.current,
          language,
        },
      });
      if (error) throw error;
      const reply = (data as { reply?: string })?.reply || "Sin respuesta del servidor.";
      setMessages((p) => [
        ...p.filter((m) => !m.meta?.typing),
        { text: reply, sender: "bot", time: new Date() },
      ]);
    } catch (err) {
      console.error("chat error", err);
      setMessages((p) => [
        ...p.filter((m) => !m.meta?.typing),
        { text: "Error al conectar con el servidor.", sender: "bot", time: new Date() },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className="w-[90vw] max-w-md h-[80vh] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 bg-[#051C3E] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center text-[#051C3E] font-bold">
              CA
            </div>
            <div>
              <h3 className="font-semibold">Chill AI</h3>
              <p className="text-xs opacity-80">En línea</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
            aria-label="Cerrar chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div ref={chatBodyRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCF9F0]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-[#FFD700] text-[#051C3E]"
                    : "bg-white text-[#1E293B] shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <p className="text-[10px] opacity-60 mt-1">
                  {msg.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {!lead && (
            <form
              onSubmit={submitLead}
              className="bg-white rounded-xl p-4 shadow-sm space-y-3 mt-2"
            >
              <p className="text-xs text-[#1E293B] font-medium">
                Necesitamos tu nombre y email para empezar:
              </p>
              <input
                type="text"
                required
                value={leadForm.name}
                onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                placeholder="Tu nombre"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD700]"
              />
              <input
                type="email"
                required
                value={leadForm.email}
                onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                placeholder="tu@email.com"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD700]"
              />
              {leadError && <p className="text-xs text-red-600">{leadError}</p>}
              <button
                type="submit"
                className="w-full py-2 bg-[#FFD700] text-[#051C3E] text-sm font-semibold rounded-lg hover:bg-[#FFD700]/90 transition-colors"
              >
                Empezar chat
              </button>
            </form>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={lead ? "Escribe tu mensaje..." : "Introduce tu nombre y email arriba"}
              disabled={!lead || sending}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#FFD700] transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={handleSend}
              disabled={!lead || sending}
              aria-label="Enviar mensaje"
              className="w-10 h-10 flex items-center justify-center bg-[#FFD700] text-[#051C3E] rounded-full hover:bg-[#FFD700]/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPopup;
