import LegalPageLayout from "@/components/LegalPageLayout";
import markdown from "@/content/legal/privacidad";

const Privacidad = () => (
  <LegalPageLayout
    title="Política de Privacidad | Chill AI"
    description="Política de Privacidad de Chill AI: tratamiento de datos conforme al RGPD y la LOPDGDD, derechos del usuario y plazos de conservación."
    canonical="https://www.chillai.digital/privacidad"
    breadcrumbLabel="Política de Privacidad"
    markdown={markdown}
  />
);

export default Privacidad;
