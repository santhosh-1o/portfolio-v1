import type { ReactNode } from 'react';
import type { HERO_TECH_STACK_NAMES } from '../data/portfolioData';

interface TechStackItem {
  name: (typeof HERO_TECH_STACK_NAMES)[number];
  hoverBorderClass: string;
  hoverGlowClass: string;
  logo: ReactNode;
}

const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    name: 'Python',
    hoverBorderClass: 'hover:border-[#3776AB]/50',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(55,118,171,0.28)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M11.91 2C7.07 2 7.38 4.1 7.38 4.1l.01 2.18h4.61v.65H5.56S2.47 6.58 2.47 11.45c0 4.86 2.7 4.69 2.7 4.69h1.61v-2.26s-.09-2.7 2.66-2.7h4.57s2.57.04 2.57-2.48V4.52S16.97 2 11.91 2Zm-2.54 1.46a.83.83 0 1 1 0 1.66.83.83 0 0 1 0-1.66Z"
          fill="#3776AB"
        />
        <path
          d="M12.09 22c4.84 0 4.53-2.1 4.53-2.1l-.01-2.18H12v-.65h6.44s3.09.35 3.09-4.52c0-4.86-2.7-4.69-2.7-4.69h-1.61v2.26s.09 2.7-2.66 2.7H9.99s-2.57-.04-2.57 2.48v4.18S7.03 22 12.09 22Zm2.54-1.46a.83.83 0 1 1 0-1.66.83.83 0 0 1 0 1.66Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'Django',
    hoverBorderClass: 'hover:border-[#44B78B]/50',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(68,183,139,0.28)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#092E20" />
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="3.5"
          stroke="#44B78B"
          strokeOpacity="0.45"
        />
        <path
          d="M10.45 6.2h2.25v10.42c-1.15.22-2 .31-2.92.31-2.75 0-4.18-1.24-4.18-3.63 0-2.3 1.52-3.79 3.88-3.79.37 0 .64.03.97.12V6.2Zm0 5.23a1.95 1.95 0 0 0-.77-.14c-1.16 0-1.83.71-1.83 1.96 0 1.22.64 1.89 1.81 1.89.25 0 .46-.02.79-.06v-3.65ZM14.2 9.65h2.25v5.22c0 1.8-.14 2.66-.53 3.4-.37.7-.86 1.15-1.86 1.65l-2.09-.99c1-.47 1.49-.87 1.79-1.48.32-.63.44-1.36.44-3.32V9.65Zm0-3.45h2.25v2.3h-2.25V6.2Z"
          fill="#44B78B"
        />
      </svg>
    ),
  },
  {
    name: 'Django REST Framework',
    hoverBorderClass: 'hover:border-[#D63333]/50',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(163,0,0,0.38)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#A30000" />
        <path
          d="M8.4 7.8c-1.1 0-1.5.55-1.5 1.55v1.25c0 .7-.4 1.15-1.1 1.4.7.25 1.1.7 1.1 1.4v1.25c0 1 .4 1.55 1.5 1.55"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M15.6 7.8c1.1 0 1.5.55 1.5 1.55v1.25c0 .7.4 1.15 1.1 1.4-.7.25-1.1.7-1.1 1.4v1.25c0 1-.4 1.55-1.5 1.55"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="10.2" cy="12" r="1.05" fill="#FCA5A5" />
        <circle cx="13.8" cy="12" r="1.05" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    hoverBorderClass: 'hover:border-[#F7DF1E]/50',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(247,223,30,0.25)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
        <path
          d="M12.68 16.43c0 1.54-.9 2.25-2.22 2.25-.99 0-1.57-.51-1.87-1.13l1.02-.62c.2.35.38.64.81.64.41 0 .67-.16.67-.79v-4.27h1.59v3.92Zm3.95 2.25c-1.28 0-2.1-.61-2.51-1.41l1.02-.59c.27.44.62.77 1.24.77.52 0 .85-.26.85-.62 0-.43-.34-.58-.92-.83l-.32-.14c-.91-.39-1.52-.87-1.52-1.9 0-.95.72-1.67 1.85-1.67.8 0 1.38.28 1.8 1.01l-.99.63c-.22-.39-.45-.54-.81-.54-.37 0-.6.23-.6.54 0 .38.23.53.78.77l.32.14c1.07.46 1.68.93 1.68 1.98 0 1.14-.9 1.86-1.87 1.86Z"
          fill="#111827"
        />
      </svg>
    ),
  },
  {
    name: 'React JS',
    hoverBorderClass: 'hover:border-[#61DAFB]/50',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(97,218,251,0.28)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="12" cy="12" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.25">
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(120 12 12)"
          />
        </g>
      </svg>
    ),
  },
  {
    name: 'MySQL',
    hoverBorderClass: 'hover:border-[#4479A1]/55',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(68,121,161,0.32)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <ellipse
          cx="12"
          cy="6.2"
          rx="7.5"
          ry="3"
          fill="#4479A1"
          fillOpacity="0.22"
          stroke="#4479A1"
          strokeWidth="1.6"
        />
        <path
          d="M4.5 6.2v11.6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.2"
          stroke="#4479A1"
          strokeWidth="1.6"
        />
        <path
          d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
          stroke="#F29111"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    name: 'Git',
    hoverBorderClass: 'hover:border-[#F05032]/55',
    hoverGlowClass: 'hover:shadow-[0_0_18px_rgba(240,80,50,0.3)]',
    logo: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M21.42 10.92 13.08 2.58a1.52 1.52 0 0 0-2.16 0L9.19 4.31l2.19 2.19a1.81 1.81 0 0 1 2.29 2.3l2.11 2.11a1.81 1.81 0 1 1-1.08 1.02l-1.97-1.97v5.18a1.81 1.81 0 1 1-1.49-.05V9.86a1.81 1.81 0 0 1-.98-2.38L8.1 5.32 2.58 10.84a1.52 1.52 0 0 0 0 2.16l8.34 8.34a1.52 1.52 0 0 0 2.16 0l8.34-8.26a1.52 1.52 0 0 0 0-2.16Z"
          fill="#F05032"
        />
      </svg>
    ),
  },
];

function TechStackRow({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-2.5 pr-2.5"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      {TECH_STACK_ITEMS.map((item) => (
        <div
          key={`${isDuplicate ? 'dup' : 'main'}-${item.name}`}
          className={`group/item inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-950 dark:border-white/10 dark:bg-[#0B101D]/90 dark:text-slate-200 dark:shadow-none dark:hover:bg-[#11192E] dark:hover:text-white ${item.hoverBorderClass} ${item.hoverGlowClass}`}
        >
          <span className="inline-flex items-center justify-center transition-transform duration-200 group-hover/item:scale-110">
            {item.logo}
          </span>
          <span className="whitespace-nowrap tracking-tight">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export function HeroTechStack() {
  return (
    <div
      aria-label="Tech Stack"
      className="hero-stagger mt-6 border-y border-slate-200/90 dark:border-white/10 py-3"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
        <span className="shrink-0 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
          Tech Stack
        </span>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px shrink-0 bg-slate-200 dark:bg-white/10 sm:block"
        />

        <div className="tech-stack-marquee tech-stack-fade relative min-w-0 flex-1 overflow-hidden py-0.5">
          <div
            data-testid="tech-stack-track"
            className="tech-stack-track flex w-max items-center"
          >
            <TechStackRow />
            <TechStackRow isDuplicate />
          </div>
        </div>
      </div>
    </div>
  );
}
