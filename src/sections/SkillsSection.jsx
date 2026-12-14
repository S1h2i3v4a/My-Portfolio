import { useState } from "react";
import { Layers } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { SKILL_CATEGORIES } from "../data/portfolioData";

export default function SkillsSection({ onReturnHome }) {
  const [selectedId, setSelectedId] = useState("all");

  const visible =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      data-chapter="skills"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 text-scrim-left rounded-3xl p-4 sm:p-6 float-type">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              <span>TECHNICAL SKILLS</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Engineering Capabilities &amp; Stack
          </h2>
          <p className="mt-2.5 text-sm text-slate-200">
            Languages, web frameworks, applied machine learning libraries, and core computer science domains.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`rounded-full px-3.5 py-1 font-mono text-xs transition ${
                selectedId === "all"
                  ? "border border-cyan-300/70 text-cyan-200 bg-cyan-400/10"
                  : "border border-white/15 text-slate-300 hover:border-white/35 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-full px-3.5 py-1 font-mono text-xs transition ${
                  selectedId === cat.id
                    ? "border border-cyan-300/70 text-cyan-200 bg-cyan-400/10"
                    : "border border-white/15 text-slate-300 hover:border-white/35 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {visible.map((cat) => (
              <div key={cat.id} className="border-l-2 border-cyan-400/35 pl-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">{cat.title}</h3>
                  <span className="font-mono text-[10px] text-cyan-300">
                    {cat.items.length}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                  {cat.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/20 px-2.5 py-0.5 text-xs font-medium text-slate-100"
                    >
                      {skill}
                    </span>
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
