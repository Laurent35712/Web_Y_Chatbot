const Footer = () => {
  return (
    <footer className="bg-[#051C3E] text-white py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          <div>
            <h3 className="font-semibold mb-3">Chill AI</h3>
            <p className="text-sm opacity-80">
              Automatización con IA para tu negocio. Disponible 24/7.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Navegación</h3>
            <nav aria-label="Enlaces de navegación del pie de página" className="space-y-2 text-sm">
              <a href="#home" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">Inicio</a>
              <a href="#services" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">Servicios</a>
              <a href="#faq" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">Preguntas frecuentes</a>
              <a href="#contact" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">Contacto</a>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Contacto</h3>
            <p className="text-sm opacity-80">
              <a href="mailto:chillaidigital@gmail.com" className="hover:text-[#FFD700] transition-colors">chillaidigital@gmail.com</a>
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Legal</h3>
            <div className="space-y-2 text-sm">
              <a href="/privacidad.html" target="_blank" rel="noopener noreferrer" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">
                Política de Privacidad
              </a>
              <a href="/aviso-legal.html" target="_blank" rel="noopener noreferrer" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">
                Aviso Legal
              </a>
              <a href="/cookies.html" target="_blank" rel="noopener noreferrer" className="block hover:text-[#FFD700] hover:translate-x-1 transition-all duration-200">
                Política de Cookies
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-sm opacity-70">
          <p>© 2025 Chill AI. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
