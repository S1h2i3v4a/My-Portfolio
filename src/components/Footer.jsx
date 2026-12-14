import { Compass } from "lucide-react";
import SocialIcon from "./SocialIcon";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#03050a]/55 py-8 px-5 sm:px-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 float-type">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/35 text-cyan-300">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              {PROFILE.brand} · {PROFILE.tagline}
            </p>
            <p className="text-xs text-slate-400">
              {PROFILE.name} · {PROFILE.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.id === "email" ? undefined : "_blank"}
              rel={item.id === "email" ? undefined : "noopener noreferrer"}
              aria-label={item.label}
              title={item.label}
              className="rounded-full border border-white/15 p-2 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200 transition"
            >
              <SocialIcon id={item.id} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="font-mono text-[11px] text-slate-400">
          © {year} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
