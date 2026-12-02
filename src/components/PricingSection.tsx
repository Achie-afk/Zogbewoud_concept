import React from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick } from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label, SectionHeader } from './ui';

export const PricingSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  return (
    <section
      id={siteContent.pricing.id}
      aria-labelledby="pricing-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      <div className="zg-container">
        <SectionHeader
          id="pricing-heading"
          eyebrow={siteContent.pricing.eyebrow}
          title={siteContent.pricing.title}
          subtitle={siteContent.pricing.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {siteContent.pricing.tiers.map((tier, index) => {
            const isFeatured = Boolean(tier.featured);
            const colSpanClass =
              tier.id === 'service'
                ? 'lg:col-span-12'
                : 'lg:col-span-4';

            return (
              <Reveal key={tier.id} delay={index * 0.06} className={colSpanClass}>
                <Card
                  interactive
                  tilt={tier.id !== 'service'}
                  variant={
                    isFeatured
                      ? 'featured'
                      : tier.id === 'service'
                        ? 'surface'
                        : 'default'
                  }
                  padding="md"
                  className="h-full"
                >
                  <div
                    className={`flex h-full ${
                      tier.id === 'service'
                        ? 'flex-col lg:flex-row lg:items-center lg:justify-between gap-6'
                        : 'flex-col justify-between gap-6'
                    }`}
                  >
                    <div className={tier.id === 'service' ? 'lg:max-w-xl' : ''}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          style={{
                            color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
                          }}
                        >
                          {tier.name}
                        </h3>
                        {tier.featuredNote && (
                          <Label variant="on-dark" size="sm">
                            {tier.featuredNote}
                          </Label>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums"
                          style={{
                            color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
                            fontFamily: 'var(--font-display)',
                          }}
                        >
                          {tier.price}
                        </span>
                        <Label variant={isFeatured ? 'on-dark' : 'muted'}>
                          · {tier.duration}
                        </Label>
                      </div>

                      <p
                        className="zg-body mt-4"
                        style={{
                          color: isFeatured
                            ? 'var(--ink-on-dark-muted)'
                            : 'var(--ink-secondary)',
                        }}
                      >
                        {tier.description}
                      </p>
                    </div>

                    <div
                      className={
                        tier.id === 'service'
                          ? 'flex flex-col sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start gap-5 shrink-0'
                          : 'space-y-5'
                      }
                    >
                      <ul className="space-y-2.5 border-t pt-5 lg:border-t-0 lg:pt-0" style={{ borderColor: isFeatured ? 'var(--border-on-dark)' : 'var(--border-hairline)' }}>
                        {tier.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{
                              color: isFeatured
                                ? 'var(--ink-on-dark)'
                                : 'var(--ink-secondary)',
                            }}
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{
                                color: isFeatured
                                  ? 'var(--logo-on-dark-accent)'
                                  : 'var(--accent)',
                              }}
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {isFeatured ? (
                        <Button
                          href="#contact"
                          onClick={(e) =>
                            handleInPageAnchorClick(e, '#contact', {
                              prefersReduced: Boolean(prefersReduced),
                            })
                          }
                          variant="featured"
                          size="md"
                          fullWidth
                          magnetic
                        >
                          <span>Plan een kennismaking</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Button>
                      ) : (
                        <Button
                          href="#contact"
                          onClick={(e) =>
                            handleInPageAnchorClick(e, '#contact', {
                              prefersReduced: Boolean(prefersReduced),
                            })
                          }
                          variant="link"
                          size="sm"
                        >
                          <span>Vrijblijvend bespreken</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Vaste regel onder de kaarten (plaatshouder) */}
        {/* TODO: Vul het btw-tarief of de btw-status in */}
        <Label as="p" variant="muted" className="mt-6">
          {siteContent.pricing.vatNote}
        </Label>
      </div>
    </section>
  );
};
