import { MessageCircle } from "lucide-react";

interface FloatingChatButtonProps {
  onClick: () => void;
  language: string;
}

const FloatingChatButton = ({ onClick, language }: FloatingChatButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-5 py-3 bg-[#FFD700] text-[#051C3E] rounded-full font-semibold shadow-[0_8px_20px_rgba(255,215,0,0.4)] hover:shadow-[0_12px_28px_rgba(255,215,0,0.6)] transition-all duration-300 hover:scale-105"
      style={{
        animation: "bounce 2s infinite",
      }}
    >
      <MessageCircle className="w-5 h-5" />
      <span>
        {language === "es" && "Resuelve tus dudas con nuestro agente"}
        {language === "en" && "Solve your doubts with our agent"}
        {language === "fr" && "Résolvez vos doutes avec notre agent"}
        {language === "pt" && "Resolva suas dúvidas com nosso agente"}
      </span>
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
    </button>
  );
};

export default FloatingChatButton;
