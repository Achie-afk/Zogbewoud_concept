import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id={siteContent.process.id}
      aria-labelledby="process-heading"
      className="py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Linkerkolom: vaste intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 id="process-heading" style={{ color: 'var(--ink)' }}>
                {siteContent.process.title}
              </h2>
              <p
                className="mt-5 text-base sm:text-lg leading-relaxed"
                style={{ color: 'var(--ink-muted)' }}
              >
                {siteContent.process.intro}
              </p>
            </Reveal>
          </div>

          {/* Rechterkolom: 4 stappen met meegroeiende voortgangslijn */}
          <div ref={containerRef} className="relative lg:col-span-7">
            {/* Achtergrondlijn */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-4 w-[2px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            {/* Actieve scroll-lijn */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                className="absolute left-[19px] top-4 bottom-4 w-[2px] origin-top"
                style={{
                  backgroundColor: 'var(--accent)',
                  scaleY: lineScaleY,
                }}
              />
            )}

            <ol className="space-y-8">
              {siteContent.process.steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.06}>
                  <li className="relative flex gap-6 sm:gap-8">
                    <div
                      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-semibold tabular-nums"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--accent)',
                      }}
                    >
                      {step.number}
                    </div>

                    <div
                      className="flex-1 rounded-2xl border p-6"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <h3 style={{ color: 'var(--ink)' }}>{step.title}</h3>
                      <p
                        className="mt-2.5 text-[0.95rem] leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
