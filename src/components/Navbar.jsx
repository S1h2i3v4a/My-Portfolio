import { useState, useEffect } from "react";
import { Menu, X, Compass, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { id: "hero", label: "Home", componentKey: null },
  { id: "about", label: "About", componentKey: "about" },
  { id: "skills", label: "Skills", componentKey: "skills" },
  { id: "projects", label: "Projects", componentKey: "projects" },
  { id: "journey", label: "Journey", componentKey: "journey" },
  { id: "contact", label: "Contact", componentKey: "contact" },
];

export default function Navbar({ activeChapter, onNavigateSection, onReturnHome }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMenuOpen(false);
    if (link.id === "hero") {
      onReturnHome?.();
      return;
    }
    onNavigateSection?.(link.id, link.componentKey);
  };

  const isNavActive = (id) => {
    if (
      id === "journey" &&
      (activeChapter === "experience" ||
        activeChapter === "education" ||
        activeChapter === "achievements")
    ) {
      return true;
    }
    return activeChapter === id;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#03050a]/80 backdrop-blur-md border-b border-white/10"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, NAV_LINKS[0])}
            className="flex items-center gap-3 group float-type"
            aria-label="Return to Home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/45 text-cyan-300 transition-transform group-hover:scale-105">
              <Compass className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                {PROFILE.brand}
              </p>
              <p className="text-sm font-bold tracking-tight text-white">
                {PROFILE.name}
              </p>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.id);
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all float-type ${
                    active
                      ? "text-cyan-300 border-b border-cyan-400"
                      : "text-slate-300 hover:text-white border-b border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 px-4 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/10 hover:border-cyan-300 transition float-type"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden rounded-full border border-white/20 p-2 text-white hover:border-cyan-400/50 transition"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center bg-[#03050a]/96 px-8 backdrop-blur-xl lg:hidden">
          <div className="space-y-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link)}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-lg font-semibold text-white hover:border-cyan-400/40 transition"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-cyan-300">→</span>
              </a>
            ))}
          </div>

          <div className="mt-6">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 py-3 text-xs font-semibold text-cyan-200"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
          </div>
        </div>
      )}
    </>
  );
}
