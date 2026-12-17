
import { ArrowUp, GitBranch, Linkedin, Mail } from 'lucide-react';
import {
  NAV_ITEMS,
  PERSONAL_INFO,
  type EditableLinksConfig,
} from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioLogic';

interface FooterProps {
  links: EditableLinksConfig;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ links, onNavigate }: FooterProps) {
  const githubUrl = sanitizeExternalUrl(links.githubProfile) || 'https://github.com/smoke0143';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200/90 bg-white/95 dark:border-white/10 dark:bg-[#070A12]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Designed &amp; Developed by {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Built with React, creativity, and a passion for technology
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="transition-colors hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-400/60 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-[#1B2540] dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-400/60 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-[#1B2540] dark:hover:text-white"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email to Santhosh A"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-400/60 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-[#1B2540] dark:hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400/60 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-[#0D1322] dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-[#1B2540] dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
