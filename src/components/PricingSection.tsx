import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { MagneticButton, Reveal, SpotlightCard } from './InteractiveElements';

export const PricingSection: React.FC = () => {
  return (
    <section
      id={siteContent.pricing.id}
      aria-labelledby="pricing-heading"
      className="py-20 sm:py-28 border-t"
      style={{
        backgroundColor: 'var(--bg-base)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="pricing-heading" style={{ color: 'var(--ink)' }}>
              {siteContent.pricing.title}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteContent.pricing.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {siteContent.pricing.tiers.map((tier, index) => {
            const isFeatured = Boolean(tier.featured);
            // Bento-verdeling op brede schermen: Business-website & Start/Maatwerk gebalanceerd
            const colSpanClass =
              tier.id === 'service'
                ? 'lg:col-span-12'
                : 'lg:col-span-4';

            return (
              <Reveal key={tier.id} delay={index * 0.06} className={colSpanClass}>
                <SpotlightCard
                  tilt={tier.id !== 'service'}
                  className="h-full rounded-2xl border p-6 sm:p-7"
                  style={{
                    backgroundColor: isFeatured ? 'var(--bg-dark)' : 'var(--bg-card)',
                    borderColor: isFeatured ? 'var(--bg-dark)' : 'var(--border-hairline)',
                    color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
                    boxShadow: isFeatured ? 'var(--shadow-elevated)' : 'var(--shadow-card)',
                  }}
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
                          <span
                            className="text-xs font-medium"
                            style={{ color: 'var(--ink-on-dark-muted)' }}
                          >
                            {tier.featuredNote}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums"
                          style={{
                            color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
                            fontFamily:
                              '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                          }}
                        >
                          {tier.price}
                        </span>
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: isFeatured
                              ? 'var(--ink-on-dark-muted)'
                              : 'var(--ink-muted)',
                          }}
                        >
                          · {tier.duration}
                        </span>
                      </div>

                      <p
                        className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed"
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
                          ? 'flex flex-col sm:flex-row lg:flex-col lg:items-end gap-5 shrink-0'
                          : 'space-y-5'
                      }
                    >
                      <ul className="space-y-2.5 border-t pt-5 lg:border-t-0 lg:pt-0" style={{ borderColor: isFeatured ? 'var(--border-on-dark)' : 'var(--border-hairline)' }}>
                        {tier.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm"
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
                        <MagneticButton
                          href="#contact"
                          className="group inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold whitespace-nowrap transition-opacity duration-150 hover:opacity-95"
                          style={{
                            backgroundColor: 'var(--featured-cta-bg)',
                            color: 'var(--featured-cta-ink)',
                          }}
                        >
                          <span>Plan een kennismaking</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </MagneticButton>
                      ) : (
                        <a
                          href="#contact"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-75"
                          style={{ color: 'var(--ink)' }}
                        >
                          <span>Vrijblijvend bespreken</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Vaste regel onder de kaarten (plaatshouder) */}
        {/* TODO: Vul het btw-tarief of de btw-status in */}
        <p
          className="mt-6 text-sm font-medium"
          style={{ color: 'var(--ink-muted)' }}
        >
          {siteContent.pricing.vatNote}
        </p>
      </div>
    </section>
  );
};
