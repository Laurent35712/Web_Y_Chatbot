import { X } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  phone: z.string().trim().max(20).optional(),
  company: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1000).optional(),
});

const ContactPopup = ({ isOpen, onClose }: ContactPopupProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      const validatedData = contactSchema.parse(formData);
      const webhookUrl = "https://chill-ai-n8n.qklnjy.easypanel.host/webhook/37ec4f9d-d9ba-42ec-845f-23f758f0fe09";

      const requestBody = new URLSearchParams();
      requestBody.append("nombre", validatedData.name);
      requestBody.append("correo", validatedData.email);
      requestBody.append("telefono", validatedData.phone || "");
      requestBody.append("empresa", validatedData.company || "");
      requestBody.append("mensaje", validatedData.message || "");
      requestBody.append("timestamp", new Date().toISOString());
      requestBody.append("idioma", "es");

      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        mode: "no-cors",
        body: requestBody.toString(),
      });

      toast({ title: "¡Mensaje enviado! Te contactaremos pronto.", duration: 5000 });
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      setTimeout(() => { onClose(); }, 1500);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) newErrors[err.path[0] as string] = err.message;
        });
        setErrors(newErrors);
      } else {
        toast({ title: "Error al enviar. Por favor intenta de nuevo.", variant: "destructive", duration: 5000 });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="w-[90vw] max-w-xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-brand-navy to-[#08244A] p-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Solicita tu consulta gratuita</h3>
          <button onClick={onClose} aria-label="Cerrar formulario" className="w-9 h-9 flex items-center justify-center hover:bg-white/20 rounded-full transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6 overflow-auto max-h-[calc(90vh-88px)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre <span className="text-red-500">*</span></label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-300 ${errors.name ? "border-red-500 focus:border-red-600 bg-red-50" : "border-gray-200 focus:border-brand-gold focus:shadow-lg focus:shadow-brand-gold/20 hover:border-gray-300"}`}
                placeholder="Ej: Juan Pérez" />
              {errors.name && <p className="mt-1 text-sm text-red-600 animate-fade-in">{errors.name}</p>}
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-300 ${errors.email ? "border-red-500 focus:border-red-600 bg-red-50" : "border-gray-200 focus:border-brand-gold focus:shadow-lg focus:shadow-brand-gold/20 hover:border-gray-300"}`}
                placeholder="tu@email.com" />
              {errors.email && <p className="mt-1 text-sm text-red-600 animate-fade-in">{errors.email}</p>}
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
              <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold focus:shadow-lg focus:shadow-brand-gold/20 hover:border-gray-300 transition-all duration-300"
                placeholder="+34 600 000 000" />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Empresa</label>
              <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold focus:shadow-lg focus:shadow-brand-gold/20 hover:border-gray-300 transition-all duration-300"
                placeholder="Nombre de tu empresa" />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mensaje</label>
              <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold focus:shadow-lg focus:shadow-brand-gold/20 hover:border-gray-300 transition-all duration-300 resize-none"
                placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..." />
            </div>

            <button type="submit" disabled={isSubmitting}
              className="w-full py-4 bg-brand-gold text-brand-navy font-bold text-lg rounded-xl hover:bg-brand-gold/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-2xl hover:shadow-brand-gold/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
              {isSubmitting ? "..." : "Enviar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
