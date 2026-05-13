import { useI18n } from "../i18n";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" },
];

export default function Header() {
  const { lang, t, toggle } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/70 border-b border-zinc-900" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 py-3.5 flex items-center justify-between font-mono text-sm">
        <button
          data-testid="logo-home-btn"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-zinc-800 bg-zinc-950 group-hover:border-emerald-500/60 transition-colors">
            <span className="text-emerald-400 font-bold">{">"}</span>
            <span className="text-emerald-400 blink ml-0.5">_</span>
          </span>
          <span className="hidden sm:inline text-zinc-300 group-hover:text-white transition-colors">
            thiago<span className="text-emerald-400">.</span>dev
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                data-testid={`nav-${item.id}-link`}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-1.5 rounded-md text-zinc-400 hover:text-emerald-400 hover:bg-zinc-900/60 transition-colors"
              >
                {t.nav[item.key]}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            data-testid="lang-toggle-btn"
            onClick={toggle}
            className="group flex items-center gap-2 px-3 py-1.5 rounded-md border border-zinc-800 hover:border-emerald-500/60 bg-zinc-950/60 text-zinc-300 hover:text-white transition-all"
            aria-label="Toggle language"
            title="Toggle language"
          >
            <span className="text-zinc-500">LANG=</span>
            <span className={lang === "pt" ? "text-emerald-400" : "text-zinc-600"}>PT</span>
            <span className="text-zinc-700">|</span>
            <span className={lang === "en" ? "text-emerald-400" : "text-zinc-600"}>EN</span>
          </button>

          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-800 bg-zinc-950/60 text-zinc-300"
            aria-label="Open menu"
          >
            <span className="block w-4 h-px bg-current mb-1.5" />
            <span className="block w-4 h-px bg-current" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-zinc-900 bg-black/95 backdrop-blur-xl">
          <ul className="px-5 py-3 font-mono text-sm space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  data-testid={`mobile-nav-${item.id}-link`}
                  onClick={() => scrollTo(item.id)}
                  className="w-full text-left px-3 py-2 rounded-md text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900/60"
                >
                  {t.nav[item.key]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
