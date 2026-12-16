import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS_LIST } from '../data/portfolioData';
import {
  filterSkillsByCategory,
  type SkillCategory,
} from '../utils/portfolioLogic';

const CATEGORY_ICON_MAP: Record<Exclude<SkillCategory, 'All'>, typeof Server> = {
  'Programming and Backend': Server,
  Frontend: Layout,
  Databases: Database,
  Tools: Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const visibleSkills = filterSkillsByCategory(SKILLS_LIST, selectedCategory);

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            Skills
          </p>
          <h2
            className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Core stack across backend, frontend, and databases
          </h2>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200/90 bg-white p-1 shadow-xs dark:border-white/10 dark:bg-[#0B101B] dark:shadow-none lg:shrink-0 lg:flex-nowrap"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Skill Grid */}
      <div
        data-testid="skills-grid"
        className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleSkills.map((skill) => {
          const Icon = CATEGORY_ICON_MAP[skill.category];
          return (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="group flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-xs transition-colors duration-150 hover:border-blue-400/60 hover:bg-slate-50/80 dark:border-white/10 dark:bg-[#0C1220]/90 dark:shadow-none dark:hover:border-blue-500/40 dark:hover:bg-[#10182B]"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100/80 group-hover:text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500/15 dark:group-hover:text-blue-300">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-blue-700/85 dark:text-blue-300/80">
                  {skill.category}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {skill.summary}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
