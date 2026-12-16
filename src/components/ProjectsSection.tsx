import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react';
import {
  FIXNEAR_DATA,
  type EditableLinksConfig,
  type ProjectId,
} from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioLogic';
import { SecondaryProjectCards } from './SecondaryProjectCards';

interface ProjectsSectionProps {
  links: EditableLinksConfig;
  onSelectProject: (projectId: ProjectId) => void;
}

export function ProjectsSection({
  links,
  onSelectProject,
}: ProjectsSectionProps) {
  const fixnearRepo =
    sanitizeExternalUrl(links.fixnearRepo) ?? FIXNEAR_DATA.defaultRepoUrl;
  const fixnearDemo = sanitizeExternalUrl(links.fixnearDemo);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-violet-400">
          Projects
        </p>
        <h2
          className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Selected software and machine learning projects
        </h2>
      </div>

      {/* Prominent Main Project Card: FixNear */}
      <article
        data-testid="project-card-fixnear"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-white/12 dark:bg-[#0C101B]/95 dark:shadow-none dark:hover:border-violet-500/35 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="text-indigo-600 dark:text-violet-400">
            {FIXNEAR_DATA.category}
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-600"
          >
            ·
          </span>
          <span className="text-slate-600 dark:text-slate-400">
            {FIXNEAR_DATA.status}
          </span>
        </div>

        <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
          {FIXNEAR_DATA.title}
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
          {FIXNEAR_DATA.description}
        </p>

        {/* Exactly 4 Feature Highlights */}
        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
          {FIXNEAR_DATA.cardHighlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-violet-400"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Small Technology Tags */}
        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-200/90 pt-5 dark:border-white/10">
          {FIXNEAR_DATA.cardTechnologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#121827] dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Clean Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectProject('fixnear')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <a
            href={fixnearRepo}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="fixnear-github-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors duration-200 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-900 active:border-indigo-500 active:bg-indigo-100 active:text-indigo-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/15 dark:bg-[#0F1526]/60 dark:text-white dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/20 dark:hover:text-white dark:active:border-indigo-400/80 dark:active:bg-indigo-500/30 dark:active:text-white dark:focus-visible:ring-indigo-400 dark:focus-visible:ring-offset-[#0C101B]"
          >
            <GitBranch className="h-3.5 w-3.5 text-current" aria-hidden="true" />
            GitHub Repository
          </a>

          {fixnearDemo && (
            <a
              href={fixnearDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-white hover:text-slate-950 dark:border-white/12 dark:bg-[#121827] dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </article>

      {/* Secondary Text-Based Project Cards */}
      <SecondaryProjectCards links={links} onSelectProject={onSelectProject} />
    </section>
  );
}
