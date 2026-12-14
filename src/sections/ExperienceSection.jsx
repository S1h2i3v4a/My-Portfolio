import { Briefcase } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { ARCHITECTURE_PILLARS, TRAININGS } from "../data/portfolioData";

export default function ExperienceSection({ onReturnHome }) {
  return (
    <section
      id="experience"
      data-chapter="experience"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 core-panel rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <Briefcase className="h-3.5 w-3.5" />
              <span>EXPERIENCE · TRAININGS &amp; APPROACH</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Internships, Trainings &amp; Architecture
          </h2>
          <p className="mt-2.5 text-sm text-slate-300">
            Structured full-stack, React.js, and Core Java trainings alongside hands-on engineering focus areas.
          </p>

          <div className="mt-6 space-y-4">
            {TRAININGS.map((item) => (
              <div
                key={`${item.title}-${item.period}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:border-cyan-400/35 transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-cyan-300">
                      {item.organization}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
                        {item.badge}
                      </span>
                    )}
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-slate-300">
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.points.map((pt, idx) => (
                    <li key={idx}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ARCHITECTURE_PILLARS.slice(2, 4).map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
              >
                <p className="font-mono text-[10px] tracking-widest text-cyan-300">
                  {pillar.code}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
