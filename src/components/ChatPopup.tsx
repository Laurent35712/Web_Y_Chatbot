import { X, Send, Mic } from "lucide-react";
import { RefObject } from "react";

interface Message {
  text: string;
  sender: "user" | "bot";
  time: Date;
  meta?: { typing?: boolean };
}

interface ChatPopupProps {
  isOpen: boolean;
  onClose: () => void;
  messages: Message[];
  inputText: string;
  setInputText: (text: string) => void;
  handleSend: () => void;
  chatBodyRef: RefObject<HTMLDivElement>;
  language: string;
}

const ChatPopup = ({
  isOpen,
  onClose,
  messages,
  inputText,
  setInputText,
  handleSend,
  chatBodyRef,
  language,
}: ChatPopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50">
      <div
        className="w-[90vw] max-w-md h-[80vh] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-[#051C3E] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center text-[#051C3E] font-bold">
              CA
            </div>
            <div>
              <h3 className="font-semibold">Chill AI</h3>
              <p className="text-xs opacity-80">
                {language === "es" && "En línea"}
                {language === "en" && "Online"}
                {language === "fr" && "En ligne"}
                {language === "pt" && "Online"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div
          ref={chatBodyRef}
          className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCF9F0]"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-[#FFD700] text-[#051C3E]"
                    : "bg-white text-[#1E293B] shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </p>
                <p className="text-[10px] opacity-60 mt-1">
                  {msg.time.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={
                language === "es"
                  ? "Escribe tu mensaje..."
                  : language === "en"
                  ? "Type your message..."
                  : language === "fr"
                  ? "Écrivez votre message..."
                  : "Escreva sua mensagem..."
              }
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#FFD700] transition-colors"
            />
            <button
              onClick={handleSend}
              className="w-10 h-10 flex items-center justify-center bg-[#FFD700] text-[#051C3E] rounded-full hover:bg-[#FFD700]/90 transition-all shadow-md hover:shadow-lg"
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
