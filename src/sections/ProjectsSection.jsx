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
        <div className="lg:col-start-6 lg:col-span-7 text-scrim-right rounded-3xl p-4 sm:p-6 float-type">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
              <Code2 className="h-3.5 w-3.5" />
              <span>PROJECTS · FEATURED WORK</span>
            </div>
            <ReturnCoreButton onReturnHome={onReturnHome} />
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Featured Engineering Builds
          </h2>
          <p className="mt-2.5 text-sm text-slate-200">
            Production web utilities, full-stack applications, and deep-learning pipelines linked directly to their repositories.
          </p>

          <div className="mt-6 divide-y divide-white/15">
            {FEATURED_PROJECTS.map((proj) => (
              <article key={proj.id} className="group py-5 first:pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-cyan-300">
                      BUILD_{proj.index}
                    </span>
                    <span className="font-mono text-[11px] text-slate-300">
                      {proj.category} · {proj.year}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-slate-100 hover:border-cyan-300 hover:text-cyan-200 transition"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>

                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/55 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20 transition"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {proj.title}
                </h3>

                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  {proj.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              className="flex w-full items-center justify-between py-2 text-left text-xs sm:text-sm font-semibold text-slate-100 hover:text-cyan-200 transition"
            >
              <span className="inline-flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-cyan-300" />
                <span>More Public GitHub Repositories ({ARCHIVE_PROJECTS.length})</span>
              </span>
              {showArchive ? (
                <ChevronUp className="h-4 w-4 text-cyan-300" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-300" />
              )}
            </button>

            {showArchive && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ARCHIVE_PROJECTS.map((item) => (
                  <div
                    key={item.id}
                    className="border-l border-cyan-400/35 pl-3.5 py-1 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                        {item.category}
                      </p>
                      <h4 className="mt-0.5 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center gap-4">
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
