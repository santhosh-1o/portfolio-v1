import { Calendar, GraduationCap, MapPin } from 'lucide-react';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-violet-400">
          Education
        </p>
        <h2
          className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Academic Background
        </h2>
      </div>

      <article
        data-testid="education-card"
        className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 hover:border-indigo-300 dark:border-white/10 dark:bg-[#0C101B]/95 dark:shadow-none dark:hover:border-violet-500/35 sm:flex-row sm:items-center sm:p-7"
      >
        {/* Left: Graduation cap icon + Degree & College */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-violet-500/25 dark:bg-violet-500/15 dark:text-violet-400">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white sm:text-xl">
              Bachelor of Engineering – Computer Science and Engineering
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
              Nehru Institute of Technology
            </p>
          </div>
        </div>

        {/* Right: Duration & Location */}
        <div className="flex flex-col gap-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300 sm:shrink-0 sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
          <span className="inline-flex items-center gap-2 font-mono-tabular text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
            <Calendar
              className="h-4 w-4 shrink-0 text-indigo-600 dark:text-violet-400"
              aria-hidden="true"
            />
            2022 – 2026
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            <MapPin
              className="h-4 w-4 shrink-0 text-indigo-600 dark:text-violet-400"
              aria-hidden="true"
            />
            Coimbatore, India
          </span>
        </div>
      </article>
    </section>
  );
}
