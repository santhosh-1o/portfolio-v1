
import { useState } from 'react';
import { motion } from 'motion/react';
import type { IconType } from 'react-icons';

import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
} from 'react-icons/fa';

import {
  SiDjango,
  SiMysql,
  SiSqlite,
  SiVite,
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';

import { SKILL_CATEGORIES, SKILLS_LIST } from '../data/portfolioData';

import {
  filterSkillsByCategory,
  type SkillCategory,
} from '../utils/portfolioLogic';

const SKILL_ICON_MAP: Record<
  string,
  { icon: IconType; color: string }
> = {
  Python: {
    icon: FaPython,
    color: 'text-[#3776AB] dark:text-[#FFD343]',
  },
  Django: {
    icon: SiDjango,
    color: 'text-[#092E20] dark:text-[#44B78B]',
  },
  'Django REST Framework': {
    icon: FaCode,
    color: 'text-[#D32F2F] dark:text-[#EF5350]',
  },
  'REST APIs': {
    icon: FaServer,
    color: 'text-blue-500',
  },
  HTML5: {
    icon: FaHtml5,
    color: 'text-[#E34F26]',
  },
  CSS3: {
    icon: FaCss3Alt,
    color: 'text-[#1572B6] dark:text-[#42A5F5]',
  },
  JavaScript: {
    icon: FaJs,
    color: 'text-[#C5A600] dark:text-[#F7DF1E]',
  },
  Bootstrap: {
    icon: FaBootstrap,
    color: 'text-[#7952B3] dark:text-[#A970FF]',
  },
  'React JS': {
    icon: FaReact,
    color: 'text-[#087EA4] dark:text-[#61DAFB]',
  },
  MySQL: {
    icon: SiMysql,
    color: 'text-[#4479A1] dark:text-[#74B3E6]',
  },
  SQLite: {
    icon: SiSqlite,
    color: 'text-[#003B57] dark:text-[#65B8E8]',
  },
  Git: {
    icon: FaGitAlt,
    color: 'text-[#F05032]',
  },
  GitHub: {
    icon: FaGithub,
    color: 'text-slate-900 dark:text-white',
  },
  'VS Code': {
    icon: VscVscode,
    color: 'text-[#007ACC]',
  },
  Vite: {
    icon: SiVite,
    color: 'text-[#646CFF] dark:text-[#9A8CFF]',
  },
  npm: {
    icon: FaNpm,
    color: 'text-[#CB3837] dark:text-[#EF5350]',
  },
};

const CATEGORY_ICON_MAP: Record<
  Exclude<SkillCategory, 'All'>,
  IconType
> = {
  'Programming and Backend': FaServer,
  Frontend: FaCode,
  Databases: FaDatabase,
  Tools: FaTools,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<SkillCategory>('All');

  const visibleSkills = filterSkillsByCategory(
    SKILLS_LIST,
    selectedCategory
  );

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
            Technical Skills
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
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isActive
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
          const config = SKILL_ICON_MAP[skill.name];

          const Icon =
            config?.icon || CATEGORY_ICON_MAP[skill.category];

          const iconColor =
            config?.color || 'text-blue-500';

          return (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-xs transition-colors duration-150 hover:border-blue-400/60 hover:bg-slate-50/80 dark:border-white/10 dark:bg-[#0C1220]/90 dark:shadow-none dark:hover:border-blue-500/40 dark:hover:bg-[#10182B]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 transition-colors group-hover:bg-slate-200/80 dark:bg-white/5 dark:group-hover:bg-white/10">
                <Icon
                  className={`h-6 w-6 ${iconColor}`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                {skill.name}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}