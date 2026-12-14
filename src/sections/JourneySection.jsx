import { Compass } from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { DECONSTRUCTED_BEATS } from "../data/portfolioData";

export default function JourneySection({ onReturnHome }) {
  return (
    <section
      id="journey"
      data-chapter="journey"
      className="relative z-10 min-h-[165vh] py-24 px-5 sm:px-8 flex flex-col justify-between"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-md core-panel rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <Compass className="h-3.5 w-3.5" />
              <span>MY JOURNEY · INSIDE MY WORLD</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Every Layer Revealed
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Each stage traces my progression from analytical school foundations to full-stack engineering and applied deep learning.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-20 my-16">
        {DECONSTRUCTED_BEATS.map((beat, idx) => {
          const alignRight = idx % 2 === 1;
          return (
            <div
              key={beat.step}
              className={`flex ${alignRight ? "justify-end" : "justify-start"}`}
            >
              <div className="w-full max-w-sm core-panel rounded-2xl p-5 border-cyan-400/20">
                <div className="flex items-center justify-between font-mono text-[11px] text-cyan-300">
                  <span>STAGE_{beat.step}</span>
                  <span>{beat.period}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  {beat.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {beat.summary}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
