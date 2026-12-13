import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import SocialIcon from "../components/SocialIcon";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-chapter="hero"
      className="relative z-10 flex min-h-screen items-center pt-24 pb-16 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 core-panel core-panel-highlight rounded-3xl p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            01 // {PROFILE.brand} · EXPLORE MY WORLD
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
            {PROFILE.name}
          </h1>

          <p className="mt-2.5 text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
            {PROFILE.role}
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.65)] hover:brightness-110 transition"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-cyan-400/50 hover:bg-white/10 transition"
            >
              <span>Contact Me</span>
              <ArrowDownRight className="h-4 w-4 text-cyan-300" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 transition"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </div>

          <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.id === "email" ? undefined : "_blank"}
                rel={item.id === "email" ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                title={`${item.label} — ${item.handle}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200 transition"
              >
                <SocialIcon id={item.id} className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080d1a]/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 backdrop-blur-md hover:border-cyan-400/40 hover:text-cyan-200 transition"
      >
        <span>Scroll to explore my world</span>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
      </a>
    </section>
  );
}
