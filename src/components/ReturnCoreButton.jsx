import { ArrowLeft } from "lucide-react";

export default function ReturnCoreButton({ onReturnHome }) {
  if (!onReturnHome) return null;
  return (
    <button
      type="button"
      onClick={onReturnHome}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition"
    >
      <ArrowLeft className="h-3 w-3" />
      <span>Return to Core</span>
    </button>
  );
}
