import { useState } from "react";
import { Code2, ExternalLink, FolderGit2, ChevronDown, ChevronUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ReturnCoreButton from "../components/ReturnCoreButton";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from "../data/portfolioData";

export default function ProjectsSection({ onReturnHome }) {
  const [showArchive, setShowArchive] = useState(false);

  return (
    <section
      id="projects"
      data-chapter="projects"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-start-6 lg:col-span-7 core-panel rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300">
              <Code2 className="h-3.5 w-3.5" />
              <span>PROJECTS · FEATURED WORK</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Engineering Builds
          </h2>
          <p className="mt-2.5 text-sm text-slate-300">
            Production web utilities, full-stack applications, and deep-learning pipelines linked directly to their repositories.
          </p>

          <div className="mt-6 space-y-4">
            {FEATURED_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="group rounded-2xl border border-white/12 bg-white/[0.03] p-5 hover:border-cyan-400/45 hover:bg-white/[0.05] transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                      BUILD_{proj.index}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {proj.category} · {proj.year}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>

                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {proj.title}
                </h3>

                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {proj.description}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#080d1b] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/10">
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-left text-xs sm:text-sm font-semibold text-slate-200 hover:border-cyan-400/35 transition"
            >
              <span className="inline-flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-cyan-300" />
                <span>More Public GitHub Repositories ({ARCHIVE_PROJECTS.length})</span>
              </span>
              {showArchive ? (
                <ChevronUp className="h-4 w-4 text-cyan-300" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {showArchive && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ARCHIVE_PROJECTS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-[#070b16]/85 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/80">
                        {item.category}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-cyan-300 transition"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>Repository</span>
                      </a>
                      {item.demo && (
                        <a
                          href={item.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
