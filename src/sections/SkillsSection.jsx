import { useState } from "react";
import { Layers } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const ACCENT_RING = {
  cyan: "border-cyan-400/30 text-cyan-200 bg-cyan-500/10",
  blue: "border-blue-400/30 text-blue-200 bg-blue-500/10",
  purple: "border-purple-400/30 text-purple-200 bg-purple-500/10",
};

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
        <div className="lg:col-span-7 core-panel rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
              <Layers className="h-3.5 w-3.5" />
              <span>TECHNICAL SKILLS</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering Capabilities &amp; Stack
          </h2>
          <p className="mt-2.5 text-sm text-slate-300">
            Languages, web frameworks, applied machine learning libraries, and core computer science domains.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                selectedId === "all"
                  ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/45"
                  : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  selectedId === cat.id
                    ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/45"
                    : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visible.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:border-cyan-400/35 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">{cat.title}</h3>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                      ACCENT_RING[cat.accent]
                    }`}
                  >
                    {cat.items.length}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {cat.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#0b1222]/90 px-2.5 py-1 text-xs font-medium text-slate-200"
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
