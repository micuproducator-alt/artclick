import { useEffect, useRef, useState } from "react";
import { useLang, rememberLang } from "../../context/LangContext";
import { useModal } from "../../context/ModalContext";

// Text that rolls up on hover (same effect as the Pe Bune capsule navbar).
function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

export default function Header() {
  const { i18n, lang, altHref } = useLang();
  const { openModal } = useModal();
  const otherLang = lang === "ro" ? "en" : "ro";
  const homeHref = lang === "ro" ? "/ro/" : "/";
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  // Desktop: the capsule tucks its links away when scrolling down and opens again when scrolling up.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 992px)");
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (!desktop.matches || y < 140) setCompact(false);
        else if (y > lastY + 4) setCompact(true);
        else if (y < lastY - 4) setCompact(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, close with Escape, keep focus inside.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const panel = menuRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
      if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      openBtnRef.current?.focus();
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const items: { label: string; href?: string; action?: () => void }[] = [
    { label: i18n.nav_services, action: () => { close(); openModal("services"); } },
    { label: i18n.nav_projects, action: () => { close(); openModal("projects"); } },
    { label: i18n.nav_pricing, href: `${homeHref}#pricing` },
    { label: i18n.nav_process, action: () => { close(); openModal("process"); } },
    lang === "ro"
      ? { label: "Blog", href: "/blog/" }
      : { label: i18n.nav_faq, href: `${homeHref}#faq` },
  ];

  const langLink = (cls: string) => (
    <a
      href={altHref}
      hrefLang={otherLang}
      lang={otherLang}
      onClick={() => rememberLang(otherLang)}
      aria-label={`${i18n.ui.lang_switch}, ${i18n.ui.lang_switch_label}`}
      title={i18n.ui.lang_switch_label}
      className={cls}
    >
      <Roll>{i18n.ui.lang_switch}</Roll>
    </a>
  );

  return (
    <>
      <header className="fixed top-3.5 inset-x-0 z-[200] flex justify-center px-2.5 pointer-events-none">
        <div className={`capsule on-dark pointer-events-auto ${compact ? "is-compact" : ""}`}>
          <a href={homeHref} className="capsule-logo">
            <span className="capsule-mark" aria-hidden="true">A</span>
            <span className="capsule-word">Artcllick</span>
          </a>

          <nav className="capsule-links" aria-label={i18n.ui.nav_label}>
            <ul>
              {items.map((it) => (
                <li key={it.label}>
                  {it.href ? (
                    <a href={it.href} className="nav-link"><Roll>{it.label}</Roll></a>
                  ) : (
                    <button type="button" onClick={it.action} className="nav-link"><Roll>{it.label}</Roll></button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {langLink("nav-link nav-lang")}

          <button type="button" onClick={() => openModal("quote")} className="capsule-cta">
            <Roll>{i18n.nav_cta.replace(" →", "")}</Roll>
          </button>

          <button
            ref={openBtnRef}
            type="button"
            className="capsule-menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            {i18n.ui.menu_label}
          </button>
        </div>
      </header>

      {/* Mobile: full-screen menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={i18n.ui.menu_label}
        className={`menu-overlay on-dark ${menuOpen ? "is-open" : ""}`}
        hidden={!menuOpen}
      >
        <div className="flex items-center justify-between p-1.5">
          <a href={homeHref} className="capsule-logo" onClick={close}>
            <span className="capsule-mark" aria-hidden="true">A</span>
            <span className="capsule-word">Artcllick</span>
          </a>
          <button type="button" className="capsule-menu !inline-flex" onClick={close}>
            {i18n.ui.menu_close_short}
          </button>
        </div>
        <ul className="menu-big">
          {items.map((it) => (
            <li key={it.label}>
              {it.href ? (
                <a href={it.href} onClick={close}>{it.label}</a>
              ) : (
                <button type="button" onClick={it.action}>{it.label}</button>
              )}
            </li>
          ))}
        </ul>
        <div className="grid gap-4 px-1.5">
          <button
            type="button"
            onClick={() => { close(); openModal("quote"); }}
            className="w-full py-3.5 rounded-xl bg-signal text-on-signal font-bold text-[15px]"
          >
            {i18n.cta_btn}
          </button>
          <div className="flex items-center justify-between text-[14px] text-ink-dim">
            <a href="mailto:artclickon@outlook.com" className="text-mint underline underline-offset-4">artclickon@outlook.com</a>
            {langLink("nav-link nav-lang")}
          </div>
        </div>
      </div>
    </>
  );
}
