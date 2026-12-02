import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';
import { Card, Label, SectionHeader } from './ui';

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
      className="zg-section"
      style={{
        backgroundColor: 'var(--bg-base)',
      }}
    >
      <div className="zg-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Linkerkolom: vaste intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              id="process-heading"
              eyebrow={siteContent.process.eyebrow}
              title={siteContent.process.title}
              subtitle={siteContent.process.intro}
              className="max-w-lg"
            />
          </div>

          {/* Rechterkolom: 4 stappen met meegroeiende voortgangslijn */}
          <div ref={containerRef} className="relative lg:col-span-7">
            {/* Achtergrondlijn */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-4 w-[2px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            {/* Actieve scroll-lijn (statisch bij reduced motion) */}
            {prefersReduced ? (
              <div
                aria-hidden="true"
                className="absolute left-[19px] top-4 bottom-4 w-[2px] opacity-45"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            ) : (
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
                    <Label variant="step">
                      {step.number}
                    </Label>

                    <Card variant="surface" padding="md" className="flex-1">
                      <h3 style={{ color: 'var(--ink)' }}>{step.title}</h3>
                      <p
                        className="zg-body mt-2.5"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {step.description}
                      </p>
                    </Card>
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
