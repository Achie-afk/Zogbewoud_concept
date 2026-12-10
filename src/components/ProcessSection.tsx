import type React from 'react';
import { useRef, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick } from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Card, Label, SectionHeader, Button } from './ui';

const AnimatedProcessProgress: React.FC<{ target: RefObject<HTMLDivElement | null> }> = ({
  target,
}) => {
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-[19px] top-4 bottom-4 w-[2px] origin-top"
      style={{
        backgroundColor: 'var(--accent)',
        scaleY: lineScaleY,
      }}
    />
  );
};

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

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
            <nav
              aria-label="Volgende stappen in de gebruikersreis"
              className="mt-6 flex flex-col gap-2"
            >
              {[
                { number: '1', label: 'Bekijk het aanbod', href: '#aanbod' },
                { number: '2', label: 'Bekijk voorbeelden', href: '#voorbeelden' },
                { number: '3', label: 'Neem contact op', href: '#contact' },
              ].map((step) => (
                <Button
                  key={step.href}
                  href={step.href}
                  onClick={(event) =>
                    handleInPageAnchorClick(event, step.href, {
                      prefersReduced: Boolean(prefersReduced),
                    })
                  }
                  variant="link"
                  size="sm"
                  className="justify-start self-start"
                >
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <span>{step.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
              ))}
            </nav>
          </div>

          {/* Rechterkolom: vier stappen met klantacties en feedbackmomenten */}
          <div ref={containerRef} className="relative lg:col-span-7">
            {/* Achtergrondlijn */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-4 w-[2px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />

            {/* Alleen bij normale bewegingsvoorkeur volgt de lijn de scrollpositie. */}
            {prefersReduced ? (
              <div
                aria-hidden="true"
                className="absolute left-[19px] top-4 bottom-4 w-[2px] opacity-45"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            ) : (
              <AnimatedProcessProgress target={containerRef} />
            )}

            <ol className="space-y-5 sm:space-y-7">
              {siteContent.process.steps.map((step, index) => (
                <li key={step.number}>
                  <Reveal delay={index * 0.06} className="flex items-start gap-4 sm:gap-6">
                    <Label variant="step">{step.number}</Label>

                    <Card variant="surface" padding="md" className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <h3 style={{ color: 'var(--ink)' }}>{step.title}</h3>
                        <span
                          className="zg-caption font-medium sm:shrink-0"
                          style={{ color: 'var(--accent)' }}
                        >
                          Stap {step.number} van {siteContent.process.steps.length}
                        </span>
                      </div>
                      <p
                        className="zg-body mt-2"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {step.description}
                      </p>

                      <div className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2" style={{ borderColor: 'var(--border-hairline)' }}>
                        <div
                          className="min-w-0 rounded-md p-3"
                          style={{ backgroundColor: 'var(--bg-base)' }}
                        >
                          <p className="zg-label" style={{ color: 'var(--ink)' }}>
                            Jouw bijdrage
                          </p>
                          <p className="zg-body mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                            {step.customerAction}
                          </p>
                        </div>
                        <div
                          className="min-w-0 rounded-md p-3"
                          style={{ backgroundColor: 'var(--bg-base)' }}
                        >
                          <p className="zg-label" style={{ color: 'var(--ink)' }}>
                            Afstemming en feedback
                          </p>
                          <p className="zg-body mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                            {step.feedbackMoment}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
