import { Layers, RotateCcw, ArrowDown } from "lucide-react";
import { COMPONENT_SECTIONS, PROFILE } from "../data/portfolioData";

export default function HeroSection({
  stage,
  webglSupported,
  onTriggerExplore,
  onTriggerReassemble,
  onSelectComponent,
}) {
  const isExploded = stage === "EXPLODED_INTERACTIVE";
  const isExploding = stage === "EXPLODING";

  return (
    <section
      id="hero"
      data-chapter="hero"
      className="relative z-10 flex min-h-screen flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-8 pointer-events-none"
    >
      {/* Top-left compact identity introduction — keeps center 3D object dominant */}
      <div className="mx-auto w-full max-w-7xl">
        <div
          id="hero-intro-card"
          data-ui-interactive="true"
          className={`pointer-events-auto max-w-md rounded-2xl border border-white/10 bg-[#040813]/75 p-3.5 sm:p-6 transition-all duration-500 ${
            isExploded ? "lg:max-w-sm opacity-90" : "opacity-100"
          }`}
        >
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-cyan-300">
            {PROFILE.brand} · {PROFILE.tagline}
          </p>

          <h1 className="mt-1 sm:mt-2 text-xl sm:text-4xl font-bold tracking-tight text-white">
            {PROFILE.name}
          </h1>

          <p className="mt-0.5 sm:mt-1.5 text-[11px] sm:text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
            {PROFILE.role}
          </p>

          <p className={`mt-2 text-xs sm:text-sm leading-relaxed text-slate-300 ${isExploded ? "hidden" : "hidden sm:block"}`}>
            {PROFILE.heroIntro}
          </p>

          <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {webglSupported && !isExploded && !isExploding && (
              <button
                type="button"
                onClick={onTriggerExplore}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:brightness-110 transition"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Explore Layers</span>
              </button>
            )}

            {webglSupported && isExploded && (
              <button
                type="button"
                onClick={onTriggerReassemble}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reassemble</span>
              </button>
            )}

            <a
              href="#projects"
              onClick={(e) => {
                if (webglSupported && onSelectComponent) {
                  e.preventDefault();
                  onSelectComponent("projects");
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400/45 transition"
            >
              <span>View Projects</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                if (webglSupported && onSelectComponent) {
                  e.preventDefault();
                  onSelectComponent("contact");
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/45 transition"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Graceful fallback quick-select pills when WebGL is unavailable */}
          {!webglSupported && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {COMPONENT_SECTIONS.map((sec) => (
                <a
                  key={sec.key}
                  href={`#${sec.sectionId}`}
                  className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 hover:bg-cyan-500/20 transition"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom status / scroll indicator */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div
          data-ui-interactive="true"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#040813]/75 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-slate-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>
            {isExploded
              ? "Select any label or scroll to explore my world"
              : isExploding
              ? "Deconstructing layers..."
              : "Hold 5s for interactive view or scroll down"}
          </span>
        </div>

        <a
          href="#about"
          data-ui-interactive="true"
          className="pointer-events-auto hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#040813]/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition"
        >
          <span>Scroll Journey</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
