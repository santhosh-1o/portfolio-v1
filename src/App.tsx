import { useEffect, useState } from 'react';
import {
  DEFAULT_EDITABLE_LINKS,
  DEFAULT_PROFILE_IMAGE,
  NAV_ITEMS,
  type EditableLinksConfig,
  type ProjectId,
} from './data/portfolioData';
import {
  getActiveSectionId,
  getNextThemeMode,
  resolveThemePreference,
  type ThemeMode,
} from './utils/portfolioLogic';
import { ParticleField3D } from './components/ParticleField3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumePreviewModal } from './components/ResumePreviewModal';

const THEME_STORAGE_KEY = 'santhosh_portfolio_theme_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveThemePreference(
        window.localStorage.getItem(THEME_STORAGE_KEY),
        'dark'
      );
    } catch {
      return 'dark';
    }
  });
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const links: EditableLinksConfig = DEFAULT_EDITABLE_LINKS;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextThemeMode(prev));
  };

  // The original photo is a bundled public asset, never a browser upload.
  const activeProfileImage = DEFAULT_PROFILE_IMAGE;

  // Preserve the Download Resume labels and show the original PDF in a preview popup.
  const handleDownloadResume = () => setResumePreviewOpen(true);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const positions = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
          height: el ? el.offsetHeight : 0,
        };
      });
      setActiveSection(getActiveSectionId(positions, window.scrollY, 160));
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      data-theme={theme}
      className="relative min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900 dark:bg-[#06080F] dark:text-slate-100 transition-colors duration-200"
    >
      <ParticleField3D theme={theme} />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={scrollToSection}
        onOpenResume={handleDownloadResume}
      />

      <main>
        <HeroSection
          profileImageSrc={activeProfileImage}
          onViewProjects={() => scrollToSection('projects')}
          onDownloadResume={handleDownloadResume}
          onContactMe={() => scrollToSection('contact')}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection
          links={links}
          onSelectProject={setActiveProjectId}
        />

        <EducationSection />

        <ContactSection />
      </main>

      <Footer links={links} onNavigate={scrollToSection} />

      <ProjectDetailModal
        projectId={activeProjectId}
        links={links}
        onClose={() => setActiveProjectId(null)}
      />

      <ResumePreviewModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />


    </div>
  );
}
