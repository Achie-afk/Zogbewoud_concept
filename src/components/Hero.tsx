import type React from 'react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick, resolveHeroPreview } from '../utils/zogebouwd';
import { Button, Label } from './ui';
import { HeroShowcase } from './HeroShowcase';

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>(
    siteContent.hero.previews[0]?.id ?? 'kapsalon'
  );

  const activePreview = resolveHeroPreview(siteContent.hero.previews, selectedPreviewId);

  if (!activePreview) {
    return null;
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      {/* Zachte subtiele achtergrondgloed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-mesh-slow absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--hero-mesh-1)' }}
        />
        <div
          className="animate-mesh-slow absolute -bottom-40 left-[-8%] h-[460px] w-[460px] rounded-full blur-3xl"
          style={{
            backgroundColor: 'var(--hero-mesh-2)',
            animationDelay: '-7s',
          }}
        />
      </div>

      <div className="zg-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Linkerkolom: heldere hoofdboodschap, doelgroep & directe vervolgstap */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3"
            >
              <Label
                as="p"
                variant="eyebrow"
                style={{ color: 'var(--accent-hover)' }}
              >
                {siteContent.hero.label}
              </Label>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
              style={{ color: 'var(--ink)' }}
            >
              {siteContent.hero.title}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="zg-lead mt-4 sm:mt-5"
            >
              {siteContent.hero.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-7"
            >
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                <Button
                  href={siteContent.hero.primaryCta.href}
                  onClick={(e) =>
                    handleInPageAnchorClick(e, siteContent.hero.primaryCta.href, {
                      prefersReduced: Boolean(prefersReduced),
                    })
                  }
                  variant="primary"
                  size="lg"
                  magnetic
                  className="w-full sm:w-auto"
                >
                  <span>{siteContent.hero.primaryCta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  href={siteContent.hero.secondaryCta.href}
                  onClick={(e) =>
                    handleInPageAnchorClick(e, siteContent.hero.secondaryCta.href, {
                      prefersReduced: Boolean(prefersReduced),
                    })
                  }
                  variant="secondary"
                  size="lg"
                  magnetic
                  className="w-full sm:w-auto"
                >
                  <span>{siteContent.hero.secondaryCta.label}</span>
                </Button>
              </div>

              <p
                className="zg-caption mt-3"
                style={{ color: 'var(--ink-muted)' }}
              >
                {siteContent.hero.reassuranceLine}
              </p>
            </motion.div>

            {/* Overzichtelijke kernpunten zonder losse kaders of pillen */}
            <dl
              className="mt-6 sm:mt-8 grid grid-cols-3 gap-3 border-t pt-4 sm:pt-6 sm:gap-6"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {siteContent.hero.highlights.map((item) => (
                <div key={item.label}>
                  <dt
                    className="zg-caption font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className="mt-1 text-sm font-semibold leading-snug"
                    style={{
                      color: 'var(--ink)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Rechterkolom: interactieve branche-voorbeelden op desktop en mobiel */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <HeroShowcase
              previews={siteContent.hero.previews}
              activePreview={activePreview}
              onSelectPreview={setSelectedPreviewId}
              showcaseLabel={siteContent.hero.showcaseLabel}
              showcaseCaption={siteContent.hero.showcaseCaption}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
