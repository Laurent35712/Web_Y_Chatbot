import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Footer from "@/components/Footer";
import FloatingChatButton from "@/components/FloatingChatButton";
import ChatPopup from "@/components/ChatPopup";
import SEO from "@/components/SEO";

interface LegalPageLayoutProps {
  title: string;
  description: string;
  canonical: string;
  breadcrumbLabel: string;
  markdown: string;
}

const LegalPageLayout = ({
  title,
  description,
  canonical,
  breadcrumbLabel,
  markdown,
}: LegalPageLayoutProps) => {
  const [chatOpen, setChatOpen] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.chillai.digital" },
      { "@type": "ListItem", position: 2, name: breadcrumbLabel, item: canonical },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title={title} description={description} canonical={canonical} jsonLd={jsonLd} />

      <header className="sticky top-0 left-0 w-full z-50 bg-background/95 backdrop-blur border-b border-border">
        <nav className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-brand-navy font-bold hover:text-brand-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Chill AI
          </Link>
          <Link
            to="/#contact"
            className="text-sm text-brand-navy hover:text-brand-gold transition-colors font-medium"
          >
            Contacto
          </Link>
        </nav>
      </header>

      <nav aria-label="Migas de pan" className="max-w-4xl mx-auto px-6 pt-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-brand-gold transition-colors">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="text-brand-navy font-medium" aria-current="page">
            {breadcrumbLabel}
          </li>
        </ol>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <article
          className="prose prose-slate max-w-none
            prose-headings:text-brand-navy prose-headings:font-bold
            prose-h1:text-4xl prose-h1:mb-8
            prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-foreground prose-p:leading-relaxed
            prose-li:text-foreground prose-li:leading-relaxed
            prose-strong:text-brand-navy
            prose-a:text-brand-gold prose-a:no-underline hover:prose-a:underline
            prose-table:text-sm prose-th:bg-muted prose-th:text-brand-navy
            prose-td:border prose-th:border prose-td:border-border prose-th:border-border
            prose-td:px-3 prose-th:px-3 prose-td:py-2 prose-th:py-2"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
        </article>
      </main>

      <FloatingChatButton onClick={() => setChatOpen(true)} />
      <ChatPopup isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      <Footer />
    </div>
  );
};

export default LegalPageLayout;
