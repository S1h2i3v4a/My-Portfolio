import { Sparkles, GraduationCap, Code2 } from "lucide-react";
import { EDUCATION, PROFILE } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section
      id="about"
      data-chapter="about"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-start-7 lg:col-span-6 core-panel rounded-3xl p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>02 // BEYOND THE SURFACE · ABOUT ME</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Foundations, Clarity &amp; Craft
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            {PROFILE.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <a
              href="https://leetcode.com/u/Shivam990shiv/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-cyan-400/25 bg-white/[0.03] p-4 hover:border-cyan-400/60 transition group"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-cyan-300">
                <span>LEETCODE</span>
                <Code2 className="h-3.5 w-3.5 opacity-80 group-hover:opacity-100" />
              </div>
              <p className="mt-1.5 text-2xl font-bold text-white">300+ Solved</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Contest Rating: 1297 · @Shivam990shiv
              </p>
            </a>

            <div className="rounded-2xl border border-purple-400/25 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between font-mono text-[11px] text-purple-300">
                <span>GEEKSFORGEEKS</span>
                <Code2 className="h-3.5 w-3.5 opacity-80" />
              </div>
              <p className="mt-1.5 text-2xl font-bold text-white">400+ Solved</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Data Structures &amp; Algorithms in Java
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-slate-400">
              <GraduationCap className="h-3.5 w-3.5 text-cyan-300" />
              <span>Academic Background</span>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-[11px] text-cyan-300">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-1.5 font-mono text-xs font-medium text-blue-300">
                  {edu.score}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
