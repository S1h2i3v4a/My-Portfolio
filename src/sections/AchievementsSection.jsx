import { Award, ExternalLink } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { CERTIFICATES_AND_ACHIEVEMENTS } from "../data/portfolioData";

export default function AchievementsSection({ onReturnHome }) {
  return (
    <section
      id="achievements"
      data-chapter="achievements"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-start-5 lg:col-span-8 text-scrim-right rounded-3xl p-4 sm:p-6 float-type">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              <Award className="h-3.5 w-3.5" />
              <span>ACHIEVEMENTS &amp; CERTIFICATIONS</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Certifications, Hackathons &amp; Honors
          </h2>
          <p className="mt-2 text-sm text-slate-200">
            Verified technical certifications, competitive programming milestones, research work, and national competitions.
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CERTIFICATES_AND_ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-purple-400/45 pl-4 py-1 flex flex-col justify-between"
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
                        className="text-slate-300 hover:text-cyan-300 transition"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <h3 className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-200 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-300">
                  {item.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
