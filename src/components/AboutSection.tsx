import { motion } from 'motion/react';
import {
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Lightbulb,
  MapPin,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PARAGRAPHS,
  PERSONAL_INFO,
} from '../data/portfolioData';

const HIGHLIGHT_ICON_MAP = {
  graduation: GraduationCap,
  code: Code2,
  lightbulb: Lightbulb,
  book: BookOpen,
  briefcase: Briefcase,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-wide text-violet-600 dark:text-violet-400">
          About
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          About Me
        </h2>
      </div>

      {/* Two-column layout: Full-height Bio Card on left, 2x2 + 1 full-width Highlight Cards on right */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left Column: Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-7 shadow-xs transition-colors duration-150 hover:border-violet-400/60 dark:border-white/[0.08] dark:bg-[#0D101D]/95 dark:shadow-none dark:hover:border-violet-500/40 sm:p-9 lg:col-span-7 lg:p-10"
        >
          <div className="space-y-6 text-[15px] leading-[1.75] text-slate-600 dark:text-slate-300 sm:text-base">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200/90 pt-5 text-sm dark:border-white/[0.08]">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
              <MapPin
                className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                aria-hidden="true"
              />
              {PERSONAL_INFO.location}
            </span>
            <span
              className="text-slate-300 dark:text-slate-600"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              Open to Work
            </span>
            <span
              className="text-slate-300 dark:text-slate-600"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              2026 CSE Graduate
            </span>
          </div>
        </motion.div>

        {/* Right Column: 5 Highlight Cards (2 + 2 + 1 spanning full width) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`flex flex-col rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-xs transition-colors duration-150 hover:border-violet-400/60 dark:border-white/[0.08] dark:bg-[#0D101D]/95 dark:shadow-none dark:hover:border-violet-500/40 sm:p-6 ${item.fullWidth ? 'sm:col-span-2' : ''
                  }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[13px]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
