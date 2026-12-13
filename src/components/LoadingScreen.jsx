import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function LoadingScreen({ progress = 0, ready = false, onComplete }) {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setMounted(false);
      onComplete?.();
      return;
    }

    if (!ready && progress < 100) return;

    const fadeTimer = setTimeout(() => setFading(true), 220);
    const doneTimer = setTimeout(() => {
      setMounted(false);
      onComplete?.();
    }, 600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [ready, progress, onComplete]);

  if (!mounted) return null;

  const pct = Math.min(Math.max(Math.round(progress), 4), 100);
  const stageLabel =
    pct < 25
      ? "INITIALIZING ENVIRONMENT"
      : pct < 60
      ? "SYNCHRONIZING FRAME MANIFEST"
      : pct < 95
      ? "CALIBRATING DEPTH & LIGHTING"
      : "ENTERING DIGITAL UNIVERSE";

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#03050a] px-6 select-none transition-opacity duration-350 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-label="Loading portfolio experience"
    >
      <div className="w-full max-w-sm rounded-2xl core-panel core-panel-highlight p-7 text-center">
        <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20 border-t-cyan-400 animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-purple-500/20 border-b-purple-400 animate-spin [animation-duration:1.6s]" />
          <Sparkles className="h-5 w-5 text-cyan-300" />
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-cyan-300/90">
          {PROFILE.brand}
        </p>
        <h2 className="mt-1.5 text-lg font-bold tracking-tight text-white">
          {PROFILE.name}
        </h2>

        <p className="mt-3 font-mono text-[11px] tracking-wider text-slate-400">
          {stageLabel}
        </p>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>STREAM_BUFFER</span>
          <span className="text-cyan-300">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
