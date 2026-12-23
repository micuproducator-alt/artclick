import { useEffect } from "react";
import { LangProvider } from "./context/LangContext";
import { ModalProvider, useModal } from "./context/ModalContext";
import FloatingCTA from "./components/ui/FloatingCTA";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import SectionTabs from "./components/sections/SectionTabs";
import CTA from "./components/sections/CTA";
import ContactModal from "./components/modals/ContactModal";
import QuoteModal from "./components/modals/QuoteModal";
import ServicesModal from "./components/modals/ServicesModal";
import ProcessModal from "./components/modals/ProcessModal";
import ProjectsCarousel from "./components/modals/ProjectsCarousel";
import Packages from "./components/sections/Packages";
import FAQ from "./components/sections/FAQ";
import Intro from "./components/sections/Intro";
import type { Lang } from "./types";
import TemplatePage from "./components/sections/TemplatePage";
import { templatePath, type TemplateId } from "./i18n/templates";

function HashHandler() {
  const { openModal } = useModal();
  useEffect(() => {
    if (window.location.hash === "#contact") {
      setTimeout(() => openModal("quote"), 700);
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [openModal]);
  return null;
}

export default function App({ lang, page }: { lang: Lang; page?: TemplateId }) {
  const other: Lang = lang === "ro" ? "en" : "ro";
  const altHref = page ? templatePath(other, page) : undefined;
  return (
    <LangProvider lang={lang} altHref={altHref}>
      <ModalProvider>
        <div className="bg-bg min-h-screen text-ink font-inter selection:bg-mint/20 selection:text-mint">
          <div className="grid-bg" />
          <HashHandler />
          <Header />
          <main>
            {page ? (
              <TemplatePage id={page} />
            ) : (
              <>
                <Hero />
                <Intro />
                <SectionTabs />
                <Packages />
                <FAQ />
              </>
            )}
            <CTA />
          </main>
          <Footer />
          <FloatingCTA />
          {/* contact = simplu, quote = detaliat cu oferta */}
          <ContactModal />
          <QuoteModal />
          <ServicesModal />
          <ProcessModal />
          <ProjectsCarousel />
        </div>
      </ModalProvider>
    </LangProvider>
  );
}
