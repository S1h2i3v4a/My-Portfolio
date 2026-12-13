import { useState } from "react";
import { Award, Briefcase, ExternalLink } from "lucide-react";
import {
  CERTIFICATES_AND_ACHIEVEMENTS,
  TRAININGS,
} from "../data/portfolioData";

export default function ExperienceSection() {
  const [tab, setTab] = useState("trainings");

  return (
    <section
      id="experience"
      data-chapter="experience"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-start-6 lg:col-span-7 core-panel rounded-3xl p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300">
            <Award className="h-3.5 w-3.5" />
            <span>06 // CREDENTIALS &amp; MILESTONES</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Trainings, Certifications &amp; Achievements
          </h2>
          <p className="mt-2.5 text-sm text-slate-300">
            Verified technical trainings, certifications, research contributions, hackathons, and competitive milestones.
          </p>

          <div className="mt-6 inline-flex rounded-full border border-white/12 bg-white/[0.03] p-1">
            <button
              type="button"
              onClick={() => setTab("trainings")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                tab === "trainings"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                  : "text-slate-300 hover:text-white border border-transparent"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Trainings ({TRAININGS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("achievements")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                tab === "achievements"
                  ? "bg-purple-500/20 text-purple-200 border border-purple-400/40"
                  : "text-slate-300 hover:text-white border border-transparent"
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Certificates &amp; Honors ({CERTIFICATES_AND_ACHIEVEMENTS.length})</span>
            </button>
          </div>

          {tab === "trainings" ? (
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
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CERTIFICATES_AND_ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 hover:border-purple-400/40 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                        {item.category}
                      </span>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.title}`}
                          className="text-slate-400 hover:text-cyan-300 transition"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  <p className="mt-3 font-mono text-[11px] text-slate-400">
                    {item.issuer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
