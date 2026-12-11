import type React from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick } from '../utils/zogebouwd';
import { Button } from './ui';

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden bg-[var(--bg-base)] pt-[4.25rem]"
      style={{ minHeight: 'min(52rem, 100svh)' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[4.25rem]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 18%, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 55%), linear-gradient(135deg, var(--logo-mark-bg) 0%, var(--bg-dark) 76%)',
        }}
      />

      <div className="zg-container zg-on-dark relative flex flex-1 items-center justify-center py-14 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="mb-5 text-xs font-semibold tracking-[0.18em] sm:text-sm"
            style={{ color: 'var(--ink-on-dark-muted)' }}
          >
            {siteContent.hero.label}
          </p>

          <h1
            id="hero-heading"
            className="mx-auto max-w-[20ch] text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[1.05] tracking-[-0.035em]"
            style={{
              color: 'var(--ink-on-dark)',
              fontFamily: 'var(--font-display)',
            }}
          >
            {siteContent.hero.title}
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:mt-7 sm:text-lg"
            style={{ color: 'var(--ink-on-dark-muted)' }}
          >
            {siteContent.hero.subtitle}
          </p>

          <Button
            href={siteContent.hero.primaryCta.href}
            onClick={(e) =>
              handleInPageAnchorClick(e, siteContent.hero.primaryCta.href, {
                prefersReduced: Boolean(prefersReduced),
              })
            }
            variant="primary"
            size="lg"
            className="mt-8 min-h-14 px-6 sm:mt-9"
          >
            <span>{siteContent.hero.primaryCta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
