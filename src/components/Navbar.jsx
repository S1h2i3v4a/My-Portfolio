import { useState, useEffect } from "react";
import { Menu, X, Compass, Film, Box, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  activeChapter,
  visualMode,
  onToggleMode,
  webglSupported,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isNavActive = (id) => {
    if (id === "journey" && (activeChapter === "architecture" || activeChapter === "experience")) {
      return true;
    }
    return activeChapter === id;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#03050a]/82 backdrop-blur-xl border-b border-white/10"
            : "py-4 bg-gradient-to-b from-[#03050a]/80 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            className="flex items-center gap-3 group"
            aria-label="Return to Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)] transition-transform group-hover:scale-105">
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
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-[#080d1a]/75 p-1 backdrop-blur-xl"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.id);
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-purple-500/25 text-white border border-cyan-400/35 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {webglSupported && (
              <button
                type="button"
                onClick={onToggleMode}
                title="Switch visual mode"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition"
              >
                {visualMode === "sequence" ? (
                  <>
                    <Film className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Cinematic</span>
                  </>
                ) : (
                  <>
                    <Box className="h-3.5 w-3.5 text-purple-300" />
                    <span>Spatial 3D</span>
                  </>
                )}
              </button>
            )}

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-4 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:border-cyan-400/40 transition"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center bg-[#03050a]/96 px-8 backdrop-blur-2xl lg:hidden">
          <div className="space-y-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-lg font-semibold text-white hover:border-cyan-400/40 transition"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-cyan-300">→</span>
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {webglSupported && (
              <button
                type="button"
                onClick={() => {
                  onToggleMode();
                  setMenuOpen(false);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 font-mono text-xs text-slate-200"
              >
                {visualMode === "sequence" ? (
                  <>
                    <Box className="h-4 w-4 text-purple-300" />
                    Switch to Spatial 3D
                  </>
                ) : (
                  <>
                    <Film className="h-4 w-4 text-cyan-300" />
                    Switch to Cinematic
                  </>
                )}
              </button>
            )}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 py-3 text-xs font-semibold text-cyan-200"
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
