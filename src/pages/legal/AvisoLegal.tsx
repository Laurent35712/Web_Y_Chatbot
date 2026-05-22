import LegalPageLayout from "@/components/LegalPageLayout";
import markdown from "@/content/legal/aviso-legal";

const AvisoLegal = () => (
  <LegalPageLayout
    title="Aviso Legal | Chill AI"
    description="Aviso Legal de Chill AI conforme a la LSSI-CE: titularidad, condiciones de uso, propiedad intelectual y legislación aplicable."
    canonical="https://www.chillai.digital/aviso-legal"
    breadcrumbLabel="Aviso Legal"
    markdown={markdown}
  />
);

export default AvisoLegal;
