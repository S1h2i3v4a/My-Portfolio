import { GraduationCap, CheckCircle2 } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { EDUCATION } from "../data/portfolioData";

export default function EducationSection({ onReturnHome }) {
  return (
    <section
      id="education"
      data-chapter="education"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 text-scrim-left rounded-3xl p-4 sm:p-6 float-type">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>EDUCATION · ACADEMIC RECORD</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Academic Qualifications
          </h2>
          <p className="mt-2 text-sm text-slate-200">
            Formal computer science coursework and foundational schooling record.
          </p>

          <div className="mt-7 space-y-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="border-l-2 border-cyan-400/45 pl-4 py-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-[11px] text-cyan-300">
                    {edu.period}
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-200">
                  {edu.institution} · {edu.location}
                </p>

                <p className="mt-1.5 font-mono text-xs font-semibold text-blue-300">
                  {edu.score}
                </p>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {edu.coursework.map((cw) => (
                    <div
                      key={cw}
                      className="flex items-center gap-2 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
                      <span>{cw}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
