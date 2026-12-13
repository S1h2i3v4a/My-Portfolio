import { GitBranch } from "lucide-react";
import { ARCHITECTURE_PILLARS } from "../data/portfolioData";

export default function ArchitectureSection() {
  return (
    <section
      id="architecture"
      data-chapter="architecture"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 core-panel rounded-3xl p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
            <GitBranch className="h-3.5 w-3.5" />
            <span>05 // SYSTEM ARCHITECTURE · APPROACH</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            How I Architect &amp; Solve Problems
          </h2>
          <p className="mt-2.5 text-sm text-slate-300">
            Connecting algorithmic foundations in Java with modular API engineering and end-to-end machine learning workflows.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:border-cyan-400/35 transition"
              >
                <p className="font-mono text-[10px] tracking-widest text-cyan-300">
                  {pillar.code}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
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
