import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { siteContent } from './data/siteContent';
import {
  getActiveSectionId,
  handleInPageAnchorClick,
  isScrolledToBottom,
  navigateToAnchor,
  type PackageRecommendation,
  resolveTheme,
  syncScrollToHash,
  type ThemeId,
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
import { PrivacyDialog } from './components/PrivacyDialog';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>('modern-blue');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [attachedAdvice, setAttachedAdvice] = useState<PackageRecommendation | null>(null);
  const [selectedPackageChoice, setSelectedPackageChoice] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [privacyReturnFocusId, setPrivacyReturnFocusId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const syncMetaTheme = () => {
      const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (!metaTheme) return;
      const footerEl = document.querySelector('footer');
      const resolvedBg = footerEl
        ? getComputedStyle(footerEl).backgroundColor
        : getComputedStyle(document.documentElement).getPropertyValue('--bg-dark').trim();
      const rgbMatch = resolvedBg.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (rgbMatch) {
        const hexValue = [rgbMatch[1], rgbMatch[2], rgbMatch[3]]
          .map((channel) => Number(channel).toString(16).padStart(2, '0'))
          .join('');
        metaTheme.setAttribute('content', `${String.fromCharCode(35)}${hexValue}`);
      } else if (resolvedBg.startsWith(String.fromCharCode(35))) {
        metaTheme.setAttribute('content', resolvedBg);
      }
    };
    const frame = requestAnimationFrame(syncMetaTheme);
    return () => cancelAnimationFrame(frame);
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

  const handleOpenPrivacy = (triggerId: string) => {
    setPrivacyReturnFocusId(triggerId);
    setPrivacyOpen(true);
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
            onOpenPrivacy={handleOpenPrivacy}
          />
        </main>

        <Footer theme={theme} onOpenPrivacy={handleOpenPrivacy} />

        {/* Verwijder deze ene regel om de interne huisstijl-wisselaar weg te halen */}
        <ThemeSwitcher theme={theme} onChange={handleThemeChange} />

        <PrivacyDialog
          open={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
          returnFocusId={privacyReturnFocusId}
        />
      </div>
    </MotionConfig>
  );
}
