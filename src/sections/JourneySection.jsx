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
      <div className="mx-auto w-full max-w-7xl float-type">
        <div className="max-w-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              <Compass className="h-3.5 w-3.5" />
              <span>MY JOURNEY · INSIDE MY WORLD</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Every Layer Revealed
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
            Each stage traces my progression from analytical school foundations to full-stack engineering and applied deep learning.
          </p>
        </div>
      </div>

      {/* Alternating Perimeter Callouts floating cleanly without solid dark boxes */}
      <div className="mx-auto w-full max-w-7xl space-y-20 my-16 float-type">
        {DECONSTRUCTED_BEATS.map((beat, idx) => {
          const alignRight = idx % 2 === 1;
          return (
            <div
              key={beat.step}
              className={`flex ${alignRight ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`w-full max-w-sm py-2 ${
                  alignRight
                    ? "border-r-2 border-cyan-400/50 pr-4 text-right text-scrim-right"
                    : "border-l-2 border-cyan-400/50 pl-4 text-scrim-left"
                }`}
              >
                <div
                  className={`flex items-center gap-3 font-mono text-[11px] text-cyan-300 ${
                    alignRight ? "justify-end" : "justify-start"
                  }`}
                >
                  <span>STAGE_{beat.step}</span>
                  <span>·</span>
                  <span>{beat.period}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  {beat.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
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
