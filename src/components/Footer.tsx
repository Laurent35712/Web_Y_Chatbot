interface FooterProps {
  language: string;
}

const Footer = ({ language }: FooterProps) => {
  return (
    <footer className="bg-[#051C3E] text-white py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 className="font-semibold mb-3">Chill AI</h3>
            <p className="text-sm opacity-80">
              {language === "es" &&
                "Automatización con IA para tu negocio. Disponible 24/7."}
              {language === "en" &&
                "AI automation for your business. Available 24/7."}
              {language === "fr" &&
                "Automatisation IA pour votre entreprise. Disponible 24h/24."}
              {language === "pt" &&
                "Automação com IA para seu negócio. Disponível 24/7."}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              {language === "es" && "Contacto"}
              {language === "en" && "Contact"}
              {language === "fr" && "Contact"}
              {language === "pt" && "Contato"}
            </h3>
            <p className="text-sm opacity-80">chillaidigital@gmail.com</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              {language === "es" && "Legal"}
              {language === "en" && "Legal"}
              {language === "fr" && "Légal"}
              {language === "pt" && "Legal"}
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="/privacidad.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200"
              >
                {language === "es" && "Política de Privacidad"}
                {language === "en" && "Privacy Policy"}
                {language === "fr" && "Politique de confidentialité"}
                {language === "pt" && "Política de Privacidade"}
              </a>
              <a
                href="/aviso-legal.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200"
              >
                {language === "es" && "Aviso Legal"}
                {language === "en" && "Legal Notice"}
                {language === "fr" && "Mentions légales"}
                {language === "pt" && "Aviso Legal"}
              </a>
              <a
                href="/cookies.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200"
              >
                {language === "es" && "Política de Cookies"}
                {language === "en" && "Cookie Policy"}
                {language === "fr" && "Politique des cookies"}
                {language === "pt" && "Política de Cookies"}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-sm opacity-70">
          <p>© 2025 Chill AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
