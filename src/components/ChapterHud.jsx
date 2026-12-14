import { CHAPTERS } from "../data/portfolioData";

export default function ChapterHud({ activeChapter, progressBarRef, onNavigateChapter }) {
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

      {/* Side section progress rail — pointer-events only on compact dot links so cards are never occluded */}
      <aside
        aria-label="Section progress"
        className="pointer-events-none fixed right-3.5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <div key={chapter.id} className="group relative flex items-center justify-end pointer-events-none">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full border border-cyan-400/25 bg-[#040813]/95 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-200 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all"
              >
                {chapter.index} · {chapter.subtitle}
              </span>
              <a
                href={`#${chapter.id}`}
                onClick={(e) => {
                  if (onNavigateChapter) {
                    e.preventDefault();
                    onNavigateChapter(chapter.id);
                  }
                }}
                aria-label={`${chapter.index} ${chapter.subtitle}`}
                className="pointer-events-auto flex items-center justify-center p-1"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2.5 w-6 bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                      : "h-2 w-2 bg-slate-600 group-hover:bg-cyan-300/70"
                  }`}
                />
              </a>
            </div>
          );
        })}
      </aside>
    </>
  );
}
