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
import ServicePage from "./components/sections/ServicePage";
import { ArticlePage, BlogIndex, BlogTeaser } from "./components/sections/BlogPages";
import { altHref as altFor, type Route } from "./routes";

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

export default function App({ lang, route }: { lang: Lang; route: Route }) {
  return (
    <LangProvider lang={lang} altHref={altFor(lang, route)}>
      <ModalProvider>
        <div className="bg-bg min-h-screen text-ink font-inter selection:bg-mint/20 selection:text-mint">
          <div className="grid-bg" />
          <HashHandler />
          <Header />
          <main>
            {route.kind === "template" && <TemplatePage id={route.id} />}
            {route.kind === "service" && <ServicePage id={route.id} />}
            {route.kind === "blog" && <BlogIndex />}
            {route.kind === "article" && <ArticlePage slug={route.slug} />}
            {route.kind === "home" && (
              <>
                <Hero />
                <Intro />
                <SectionTabs />
                <Packages />
                <FAQ />
                {lang === "ro" && <BlogTeaser />}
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
