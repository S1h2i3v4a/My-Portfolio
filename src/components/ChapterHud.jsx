import { CHAPTERS } from "../data/portfolioData";

export default function ChapterHud({ activeChapter, progressBarRef }) {
  return (
    <>
      {/* Top hairline GPU-composited scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/5 pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Side section progress rail */}
      <aside
        aria-label="Section progress"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-all ${
                  isActive
                    ? "text-cyan-300 opacity-100 translate-x-0"
                    : "text-slate-400 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {chapter.index} · {chapter.subtitle}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2.5 w-7 bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                    : "h-2 w-2 bg-slate-600 group-hover:bg-cyan-300/70"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
