import { ArrowRight, GitBranch } from 'lucide-react';
import {
  SECONDARY_PROJECTS,
  type EditableLinksConfig,
  type ProjectId,
} from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioLogic';

interface SecondaryProjectCardsProps {
  links: EditableLinksConfig;
  onSelectProject: (projectId: ProjectId) => void;
}

export function SecondaryProjectCards({
  links,
  onSelectProject,
}: SecondaryProjectCardsProps) {
  return (
    <div
      data-testid="secondary-projects-grid"
      className="mt-6 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2"
    >
      {SECONDARY_PROJECTS.map((project) => {
        const repoUrl = sanitizeExternalUrl(
          project.id === 'carbon-credit' ? links.carbonRepo : links.expenseRepo
        );

        return (
          <article
            key={project.id}
            data-testid={`project-card-${project.id}`}
            className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-white/10 dark:bg-[#0C101B]/95 dark:shadow-none dark:hover:border-violet-500/35"
          >
            <div>
              <p className="text-xs font-medium text-indigo-600 dark:text-violet-400">
                {project.category}
              </p>

              <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-violet-400"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-200/90 pt-4 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#121827] dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  View Details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-white hover:text-slate-950 dark:border-white/12 dark:bg-[#121827] dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:text-white"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub Repository
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
