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
  const isReassembling = stage === "REASSEMBLY";

  return (
    <section
      id="hero"
      data-chapter="hero"
      className="relative z-10 flex min-h-screen flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 px-5 sm:px-8 pointer-events-none"
    >
      {/* Floating Hero Typography — no dark rectangular card blocking the 3D scene */}
      <div className="mx-auto w-full max-w-7xl">
        <div
          id="hero-intro-card"
          data-ui-interactive="true"
          className={`pointer-events-auto max-w-md transition-all duration-500 float-type ${
            isExploded ? "lg:max-w-sm" : ""
          }`}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-cyan-300">
            {PROFILE.brand} · {PROFILE.tagline}
          </p>

          <h1 className="mt-1.5 sm:mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {PROFILE.name}
          </h1>

          <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300">
            {PROFILE.role}
          </p>

          <p
            className={`mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-200 ${
              isExploded ? "hidden" : "hidden sm:block"
            }`}
          >
            {PROFILE.heroIntro}
          </p>

          <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-2.5">
            {webglSupported && !isExploded && !isExploding && !isReassembling && (
              <button
                type="button"
                onClick={onTriggerExplore}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/60 bg-cyan-400/15 px-4 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/25 hover:border-cyan-300 transition"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Explore Layers</span>
              </button>
            )}

            {webglSupported && (isExploded || isExploding || isReassembling) && (
              <button
                type="button"
                onClick={onTriggerReassemble}
                disabled={isExploding || isReassembling}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/50 px-4 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 disabled:opacity-70 transition"
              >
                <RotateCcw className={`h-3.5 w-3.5 ${isExploding || isReassembling ? "animate-spin" : ""}`} />
                <span>
                  {isExploding
                    ? "Exploring..."
                    : isReassembling
                    ? "Reassembling..."
                    : "Reassemble"}
                </span>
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
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-white hover:border-cyan-300 hover:text-cyan-200 transition"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-300 hover:text-white transition"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {!webglSupported && (
            <div className="mt-4 flex flex-wrap gap-2">
              {COMPONENT_SECTIONS.map((sec) => (
                <a
                  key={sec.key}
                  href={`#${sec.sectionId}`}
                  className="font-mono text-[10px] tracking-wider text-cyan-200 border-b border-cyan-400/40 pb-0.5 hover:text-white transition"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Minimal Floating Bottom Cue — no dark box background */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 float-type">
        <div
          data-ui-interactive="true"
          className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-slate-200"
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
          className="pointer-events-auto hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-200 hover:text-cyan-300 transition"
        >
          <span>Scroll Journey</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
