import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { siteContent } from './data/siteContent';
import { getActiveSectionId, resolveTheme, ThemeId } from './utils/zogebouwd';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ProcessSection } from './components/ProcessSection';
import { ExamplesSection } from './components/ExamplesSection';
import { PricingSection } from './components/PricingSection';
import { WhySection } from './components/WhySection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThemeSwitcher } from './components/ThemeSwitcher';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>('modern-blue');
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const updateActiveSection = () => {
      const trackedIds = [...siteContent.navigation.map((item) => item.id), siteContent.contact.id];
      const positions = trackedIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return {
            id,
            top: rect.top + window.scrollY,
            bottom: rect.bottom + window.scrollY,
          };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

      const current = getActiveSectionId(positions, window.scrollY + 150);
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleThemeChange = (next: ThemeId) => {
    setTheme(resolveTheme(next));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a href="#inhoud" className="skip-link">
          Naar de inhoud
        </a>

        <Header activeSection={activeSection} theme={theme} />

        <main id="inhoud" className="flex-1">
          <Hero />
          <Marquee />
          <ProcessSection />
          <ExamplesSection />
          <PricingSection />
          <WhySection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer theme={theme} />

        {/* Verwijder deze ene regel om de interne huisstijl-wisselaar weg te halen */}
        <ThemeSwitcher theme={theme} onChange={handleThemeChange} />
      </div>
    </MotionConfig>
  );
}
