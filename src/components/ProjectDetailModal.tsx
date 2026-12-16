import { useEffect } from 'react';
import { ArrowRight, ExternalLink, GitBranch, X } from 'lucide-react';
import {
  FIXNEAR_DATA,
  SECONDARY_PROJECTS,
  type EditableLinksConfig,
  type ProjectId,
} from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioLogic';

interface ProjectDetailModalProps {
  projectId: ProjectId | null;
  links: EditableLinksConfig;
  onClose: () => void;
}

export function ProjectDetailModal({
  projectId,
  links,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!projectId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [projectId, onClose]);

  if (!projectId) return null;

  if (projectId === 'fixnear') {
    const repoUrl =
      sanitizeExternalUrl(links.fixnearRepo) ?? FIXNEAR_DATA.defaultRepoUrl;
    const demoUrl = sanitizeExternalUrl(links.fixnearDemo);

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 dark:bg-black/80"
        onClick={onClose}
      >
        <div
          className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/12 dark:bg-[#0C101B] sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header: Title, Category, Development Status */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
            <div>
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
                  Status: {FIXNEAR_DATA.status}
                </span>
              </div>
              <h2
                id="project-detail-title"
                className="font-display mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
              >
                {FIXNEAR_DATA.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-[#121827] dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-7">
            {/* Project Overview */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Project Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {FIXNEAR_DATA.description}
              </p>
            </section>

            {/* Technologies Used */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Technologies Used
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FIXNEAR_DATA.technologyGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-[#090D16]"
                  >
                    <p className="text-xs font-semibold text-indigo-700 dark:text-violet-300">
                      {group.label}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 dark:border-white/10 dark:bg-[#111726] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Simple Architecture */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Simple Architecture
              </h3>
              <div
                data-testid="fixnear-architecture"
                className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-[#090D16]"
              >
                {FIXNEAR_DATA.architectureSteps.map((step, idx) => (
                  <div key={step} className="inline-flex items-center gap-2">
                    <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-white/12 dark:bg-[#121827] dark:text-slate-100">
                      {step}
                    </span>
                    {idx < FIXNEAR_DATA.architectureSteps.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-violet-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Simple Booking Workflow */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Booking Workflow
              </h3>
              <ol
                data-testid="fixnear-workflow"
                className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-[#090D16]"
              >
                {FIXNEAR_DATA.workflowSteps.map((step, idx) => (
                  <li key={step} className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-white/12 dark:bg-[#121827] dark:text-slate-100">
                      <span className="font-mono-tabular text-[11px] text-indigo-600 dark:text-violet-400">
                        {idx + 1}.
                      </span>
                      {step}
                    </span>
                    {idx < FIXNEAR_DATA.workflowSteps.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </section>

            {/* How It Works */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                How It Works
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {FIXNEAR_DATA.howItWorks}
              </p>
            </section>

            {/* Main Features */}
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Main Features
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FIXNEAR_DATA.detailFeatures.map((feat) => (
                  <div
                    key={feat.title}
                    className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 dark:border-white/10 dark:bg-[#090D16]"
                  >
                    <h4 className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                      {feat.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Development Status & Payments Note */}
            <section className="rounded-lg border border-indigo-200/80 bg-indigo-50/60 p-4 dark:border-violet-500/25 dark:bg-violet-500/10">
              <h3 className="font-display text-xs font-semibold text-indigo-800 dark:text-violet-300">
                Development Status — {FIXNEAR_DATA.status}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {FIXNEAR_DATA.paymentsNote}
              </p>
            </section>

            {/* Footer Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Repository
                </a>

                {demoUrl && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-slate-50 dark:border-white/15 dark:bg-[#121827] dark:text-slate-100 dark:hover:border-violet-400/40"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const secondaryProject = SECONDARY_PROJECTS.find((p) => p.id === projectId);
  if (!secondaryProject) return null;

  const repoUrl = sanitizeExternalUrl(
    secondaryProject.id === 'carbon-credit'
      ? links.carbonRepo
      : links.expenseRepo
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 dark:bg-black/80"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/12 dark:bg-[#0C101B] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: Title, Category, Status */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="text-indigo-600 dark:text-violet-400">
                {secondaryProject.category}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-300 dark:text-slate-600"
              >
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Status: {secondaryProject.status}
              </span>
            </div>
            <h2
              id="project-detail-title"
              className="font-display mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
            >
              {secondaryProject.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-[#121827] dark:text-slate-300 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Overview */}
          <section>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Overview
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {secondaryProject.description}
            </p>
          </section>

          {/* Technologies Used */}
          <section>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Technologies Used
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {secondaryProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#121827] dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Risk Classification Labels (Carbon Credit only) */}
          {secondaryProject.riskLabels && (
            <section>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Risk Levels
              </h3>
              <div
                data-testid="carbon-risk-labels"
                className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium"
              >
                {secondaryProject.riskLabels.map((label, idx) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-800 dark:border-white/12 dark:bg-[#121827] dark:text-slate-200">
                      {label}
                    </span>
                    {idx < secondaryProject.riskLabels!.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-600"
                      >
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Main Features */}
          <section>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Main Features
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {secondaryProject.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-violet-400"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How It Works */}
          <section>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              How It Works
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {secondaryProject.howItWorks}
            </p>
          </section>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
            <div>
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Repository
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
