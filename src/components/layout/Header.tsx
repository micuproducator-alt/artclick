import { useState } from "react";
import { useLang, rememberLang } from "../../context/LangContext";
import { useModal } from "../../context/ModalContext";

export default function Header() {
  const { i18n, lang, altHref } = useLang();
  const otherLang = lang === "ro" ? "en" : "ro";
  const homeHref = lang === "ro" ? "/ro/" : "/";
  const { openModal } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      label: i18n.nav_services,
      action: () => {
        openModal("services");
        setMenuOpen(false);
      },
    },
    {
      label: i18n.nav_projects,
      action: () => {
        openModal("projects");
        setMenuOpen(false);
      },
    },
    {
      label: i18n.nav_pricing,
      href: "#pricing",
      action: () => setMenuOpen(false),
    },
    {
      label: i18n.nav_process,
      action: () => {
        openModal("process");
        setMenuOpen(false);
      },
    },
  ];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[200] py-4 md:py-5
        backdrop-blur-xl bg-bg/80 border-b border-[var(--line)]"
      >
        <div className="wrap flex items-center justify-between">
          {/* Logo */}
          <a href={homeHref} aria-label={i18n.ui.home_label} className="font-bricolage font-bold text-[19px] flex items-center gap-2 text-ink">
            <span className="w-[7px] h-[7px] rounded-full bg-mint" />
            Artcllick
          </a>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-8">
            {navItems.map((item) =>
              "href" in item ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-ink-dim hover:text-mint transition-colors font-inter font-medium"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="text-sm text-ink-dim hover:text-mint transition-colors
                  bg-transparent border-none font-inter font-medium"
                >
                  {item.label}
                </button>
              ),
            )}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={altHref}
              hrefLang={otherLang}
              lang={otherLang}
              onClick={() => rememberLang(otherLang)}
              aria-label={`${i18n.ui.lang_switch}, ${i18n.ui.lang_switch_label}`}
              title={i18n.ui.lang_switch_label}
              className="h-9 min-w-[44px] px-3 inline-flex items-center justify-center rounded-full border border-white/15 text-[12.5px] font-mono text-ink-dim hover:text-mint hover:border-mint/50 transition-colors"
            >
              {i18n.ui.lang_switch}
            </a>
            <button
              onClick={() => openModal("contact")}
              className="px-5 py-2.5 rounded-full bg-mint text-bg text-[13.5px] font-semibold
                hover:bg-[#3BE3D2] transition-colors"
            >
              {i18n.nav_cta}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={altHref}
              hrefLang={otherLang}
              lang={otherLang}
              onClick={() => rememberLang(otherLang)}
              aria-label={`${i18n.ui.lang_switch}, ${i18n.ui.lang_switch_label}`}
              title={i18n.ui.lang_switch_label}
              className="h-9 min-w-[44px] px-3 inline-flex items-center justify-center rounded-full border border-white/15 text-[12.5px] font-mono text-ink-dim"
            >
              {i18n.ui.lang_switch}
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? i18n.ui.menu_close : i18n.ui.menu_open}
              aria-expanded={menuOpen}
              className="w-9 h-9 flex flex-col items-center justify-center gap-1.5
                rounded-full border border-[var(--glass-border)] bg-[var(--glass)]"
            >
              <span
                className={`block w-4 h-px bg-ink transition-all ${menuOpen ? "rotate-45 translate-y-[3px]" : ""}`}
              />
              <span
                className={`block w-4 h-px bg-ink transition-all ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-4 h-px bg-ink transition-all ${menuOpen ? "-rotate-45 -translate-y-[3px]" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[190] md:hidden transition-all duration-300
        ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm" />
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed top-[58px] left-3 right-3 xs:top-[65px] xs:left-4 xs:right-4 z-[195] md:hidden
        bg-bg-2 border border-[var(--glass-border)] rounded-2xl p-6 shadow-xl
        transition-all duration-300
        ${menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"}`}
      >
        <nav className="flex flex-col gap-1 mb-5">
          {navItems.map((item) =>
            "href" in item ? (
              <a
                key={item.label}
                href={item.href}
                onClick={item.action}
                className="text-left py-3 px-4 text-[15px] text-ink-dim hover:text-mint hover:bg-mint/5
                rounded-xl transition-all font-inter"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                onClick={item.action}
                className="text-left py-3 px-4 text-[15px] text-ink-dim hover:text-mint hover:bg-mint/5
                rounded-xl transition-all bg-transparent border-none font-inter"
              >
                {item.label}
              </button>
            ),
          )}
        </nav>
        <button
          onClick={() => {
            openModal("contact");
            setMenuOpen(false);
          }}
          className="w-full py-3 rounded-full bg-mint text-bg font-semibold text-[14px]"
        >
          {i18n.nav_cta}
        </button>
      </div>
    </>
  );
}
