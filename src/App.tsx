import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { siteContent } from './data/siteContent';
import {
  getActiveSectionId,
  handleInPageAnchorClick,
  isScrolledToBottom,
  navigateToAnchor,
  PackageRecommendation,
  resolveTheme,
  syncScrollToHash,
  ThemeId,
} from './utils/zogebouwd';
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
  const [attachedAdvice, setAttachedAdvice] = useState<PackageRecommendation | null>(null);
  const [selectedPackageChoice, setSelectedPackageChoice] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      syncScrollToHash(window.location.hash, {
        prefersReduced: Boolean(prefersReduced),
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [prefersReduced]);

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

      const atBottom = isScrolledToBottom(
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      const current = getActiveSectionId(positions, window.scrollY + 150, { atBottom });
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

  const handleContactWithAdvice = (recommendation: PackageRecommendation) => {
    setAttachedAdvice(recommendation);
    setSelectedPackageChoice(
      `${recommendation.packageName} (${recommendation.priceIndication})`
    );
    navigateToAnchor('#contact', {
      prefersReduced: Boolean(prefersReduced),
    });
  };

  const handleSelectPackage = (packageLabel: string) => {
    setSelectedPackageChoice(packageLabel);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a
          href="#inhoud"
          onClick={(e) =>
            handleInPageAnchorClick(e, '#inhoud', {
              prefersReduced: Boolean(prefersReduced),
            })
          }
          className="skip-link"
        >
          Naar de inhoud
        </a>

        <Header activeSection={activeSection} theme={theme} />

        <main id="inhoud" tabIndex={-1} className="flex-1">
          <Hero />
          <Marquee />
          <ProcessSection />
          <ExamplesSection />
          <PricingSection
            onContactWithAdvice={handleContactWithAdvice}
            onSelectPackage={handleSelectPackage}
          />
          <WhySection />
          <FaqSection />
          <ContactSection
            attachedAdvice={attachedAdvice}
            selectedPackageChoice={selectedPackageChoice}
            onClearAttachedAdvice={() => setAttachedAdvice(null)}
          />
        </main>

        <Footer theme={theme} />

        {/* Verwijder deze ene regel om de interne huisstijl-wisselaar weg te halen */}
        <ThemeSwitcher theme={theme} onChange={handleThemeChange} />
      </div>
    </MotionConfig>
  );
}
