import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  getProfileImageClassNames,
  type ProfileImageFocus,
  type ProfileImageZoom,
} from '../utils/portfolioLogic';
import { HeroTechStack } from './HeroTechStack';

interface HeroSectionProps {
  profileImageSrc: string;
  profileFocus?: ProfileImageFocus;
  profileZoom?: ProfileImageZoom;
  onViewProjects: () => void;
  onDownloadResume: () => void;
  onContactMe: () => void;
}

export function HeroSection({
  profileImageSrc,
  profileFocus = 'center',
  profileZoom = '1x',
  onViewProjects,
  onDownloadResume,
  onContactMe,
}: HeroSectionProps) {
  const { objectClass, zoomClass } = getProfileImageClassNames(
    profileFocus,
    profileZoom
  );
  const [imageError, setImageError] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setImageError(false);
  }, [profileImageSrc]);

  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 12,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 pt-28 pb-16 sm:px-6 lg:pt-36 lg:pb-24"
    >
      {/* Subtle ambient glow behind hero split */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -z-10 h-96 w-full max-w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/10 via-violet-500/8 to-transparent dark:from-blue-600/12 dark:via-violet-600/10 blur-3xl"
      />

      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Introduction & Actions */}
        <div className="min-w-0 flex flex-col justify-center lg:col-span-7">
          <div className="hero-stagger flex flex-wrap items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-300">
            <span>{PERSONAL_INFO.availability}</span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1
            className="hero-stagger font-display mt-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 dark:from-blue-400 dark:via-blue-300 dark:to-violet-400 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Consistent professional title (no rotating role animation) */}
          <div className="hero-stagger relative mt-3 flex min-h-[2.25rem] items-center">
            <p className="font-display text-lg font-medium text-blue-700 dark:text-blue-200 sm:text-xl">
              {PERSONAL_INFO.title}
            </p>
          </div>

          <p className="hero-stagger mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* Infinite scrolling Tech Stack strip */}
          <HeroTechStack />

          {/* Action Buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onViewProjects}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors duration-150 hover:border-blue-400/60 hover:bg-slate-50 dark:border-white/15 dark:bg-[#0E1422] dark:text-slate-100 dark:shadow-none dark:hover:border-blue-400/50 dark:hover:bg-[#141C30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={onContactMe}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-white/70 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-transparent dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Column: Circular Portrait Frame with Hover Effects */}
        <div className="hero-stagger flex flex-col items-center justify-center lg:col-span-5">
          <div className="group relative flex flex-col items-center">
            {/* Ambient hover aura behind circular frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-500/18 via-violet-500/14 to-cyan-500/10 dark:from-blue-600/20 dark:via-violet-600/20 opacity-60 blur-2xl transition-all duration-300 group-hover:opacity-100 group-hover:blur-3xl"
            />

            {/* Outer luminous gradient ring */}
            <div className="relative rounded-full bg-gradient-to-tr from-blue-500/55 via-violet-500/45 to-slate-200/80 dark:from-blue-500/45 dark:via-violet-500/40 dark:to-white/20 p-[3px] shadow-xl shadow-blue-900/10 dark:shadow-blue-950/30 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:from-blue-500 group-hover:via-violet-500 group-hover:to-blue-400 dark:group-hover:from-blue-400 dark:group-hover:via-violet-400 dark:group-hover:to-blue-300 group-hover:shadow-[0_14px_36px_rgba(37,99,235,0.22)] dark:group-hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-[#F8FAFC] bg-slate-100 dark:border-[#06080F] dark:bg-[#0E1525] sm:h-64 sm:w-64 lg:h-[280px] lg:w-[280px]">
                {!imageError ? (
                  <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-105">
                    <img
                      src={profileImageSrc}
                      alt="Santhosh A — Python Full Stack Developer, outdoor portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`h-full w-full object-cover ${objectClass} ${zoomClass}`}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-violet-50 dark:from-[#0F172A] dark:via-[#131C33] dark:to-[#1A1333] p-6 text-center">
                    <User className="h-14 w-14 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Clean caption below circle so image stays 100% unobstructed */}
            <div className="mt-5 flex flex-col items-center text-center">
              <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {PERSONAL_INFO.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {PERSONAL_INFO.secondaryTitle} ·{' '}
                <span className="text-blue-600 dark:text-blue-300 font-medium">Class of 2026</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-12 flex justify-center lg:mt-16">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-2 py-1"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
