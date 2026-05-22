import LegalPageLayout from "@/components/LegalPageLayout";
import markdown from "@/content/legal/cookies";

const Cookies = () => (
  <LegalPageLayout
    title="Política de Cookies | Chill AI"
    description="Política de Cookies de Chill AI: tipos de cookies, base legal y cómo gestionar tus preferencias en el navegador."
    canonical="https://www.chillai.digital/cookies"
    breadcrumbLabel="Política de Cookies"
    markdown={markdown}
  />
);

export default Cookies;
