import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ChatbotWhatsapp from "./pages/services/ChatbotWhatsapp";
import AgenteVozIA from "./pages/services/AgenteVozIA";
import AutomatizacionIaPymes from "./pages/services/AutomatizacionIaPymes";
import Privacidad from "./pages/legal/Privacidad";
import AvisoLegal from "./pages/legal/AvisoLegal";
import Cookies from "./pages/legal/Cookies";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/chatbot-whatsapp" element={<ChatbotWhatsapp />} />
          <Route path="/agente-voz-ia" element={<AgenteVozIA />} />
          <Route path="/automatizacion-ia-pymes" element={<AutomatizacionIaPymes />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/cookies" element={<Cookies />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
