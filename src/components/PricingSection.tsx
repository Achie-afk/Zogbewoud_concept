import type React from 'react';
import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  handleInPageAnchorClick,
  type PackageRecommendation,
} from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { PackageAdvisor } from './PackageAdvisor';
import { Button, Card, Label, SectionHeader } from './ui';

interface PricingSectionProps {
  onContactWithAdvice?: (recommendation: PackageRecommendation) => void;
  onSelectPackage?: (packageOptionLabel: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onContactWithAdvice,
  onSelectPackage,
}) => {
  const prefersReduced = useReducedMotion();
  const {
    transparencyNotes,
    includedHeading,
    excludedHeading,
    oneTimeGroup,
    monthlyGroup,
    caveatsHeading,
    vatNote,
  } = siteContent.pricing;

  const [advisorOpen, setAdvisorOpen] = useState(false);

  const oneTimeTiers = siteContent.pricing.tiers.filter(
    (tier) => tier.serviceKind === 'website'
  );
  const serviceTier = siteContent.pricing.tiers.find(
    (tier) => tier.serviceKind === 'optional-service'
  );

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

        {/* 1. Eenmalige websitepakketten */}
        <div className="mt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 style={{ color: 'var(--ink)' }}>{oneTimeGroup.title}</h3>
              <p className="zg-body mt-1" style={{ color: 'var(--ink-muted)' }}>
                {oneTimeGroup.subtitle}
              </p>
            </div>
            {/* TODO: Vul het btw-tarief of de btw-status in */}
            <Label variant="muted" size="sm">
              {vatNote}
            </Label>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {oneTimeTiers.map((tier, index) => {
              return (
                <Reveal key={tier.id} delay={index * 0.06} className="h-full">
                  <Card
                    interactive
                    tilt
                    variant="default"
                    padding="md"
                    className="h-full"
                  >
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Label variant="accent" size="sm">
                            {tier.billingTypeLabel}
                          </Label>
                        </div>

                        <h4
                          className="mt-2.5 text-xl font-semibold tracking-tight"
                          style={{
                            color: 'var(--ink)',
                            fontFamily: 'var(--font-display)',
                          }}
                        >
                          {tier.name}
                        </h4>

                        <p
                          className="mt-1.5 text-sm font-medium leading-snug"
                          style={{
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {tier.bestFor}
                        </p>

                        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span
                            className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums"
                            style={{
                              color: 'var(--ink)',
                              fontFamily: 'var(--font-display)',
                            }}
                          >
                            {tier.price}
                          </span>
                          <Label variant="muted">
                            eenmalig · {tier.duration}
                          </Label>
                        </div>

                        <p
                          className="zg-body mt-4"
                          style={{
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {tier.description}
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div
                          className="space-y-4 border-t pt-5"
                          style={{
                            borderColor: 'var(--border-hairline)',
                          }}
                        >
                          <div>
                            <p
                              className="text-xs font-semibold"
                              style={{
                                color: 'var(--ink)',
                              }}
                            >
                              {includedHeading}
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {tier.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                                  style={{
                                    color: 'var(--ink-secondary)',
                                  }}
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0"
                                    style={{
                                      color: 'var(--accent)',
                                    }}
                                    aria-hidden="true"
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div
                            className="border-t pt-3.5"
                            style={{
                              borderColor: 'var(--border-hairline)',
                            }}
                          >
                            <p
                              className="text-xs font-semibold"
                              style={{
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {excludedHeading}
                            </p>
                            <ul className="mt-2 space-y-2">
                              {tier.excluded.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                                  style={{
                                    color: 'var(--ink-muted)',
                                  }}
                                >
                                  <Minus
                                    className="mt-0.5 h-4 w-4 shrink-0 opacity-80"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <Button
                          href="#contact"
                          onClick={(e) => {
                            onSelectPackage?.(
                              `${tier.name} (${tier.price} eenmalig)`
                            );
                            handleInPageAnchorClick(e, '#contact', {
                              prefersReduced: Boolean(prefersReduced),
                            });
                          }}
                          variant="link"
                          size="sm"
                        >
                          <span>Bespreek dit pakket</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-6 flex justify-start sm:justify-end">
            <Button
              href="#contact"
              onClick={(e) => {
                handleInPageAnchorClick(e, '#contact', {
                  prefersReduced: Boolean(prefersReduced),
                });
              }}
              variant="primary"
              size="md"
            >
              <span>Bespreek jouw website</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>

        {/* 2. Optionele maandelijkse service (duidelijk los van eenmalige bouw) */}
        {serviceTier && (
          <div
            className="mt-10 border-t pt-8"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div>
              <h3 style={{ color: 'var(--ink)' }}>{monthlyGroup.title}</h3>
              <p className="zg-body mt-1" style={{ color: 'var(--ink-muted)' }}>
                {monthlyGroup.subtitle}
              </p>
            </div>

            <Reveal delay={0.08} className="mt-5">
              <Card interactive tilt={false} variant="surface" padding="md">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <div className="lg:col-span-5">
                    <Label variant="accent" size="sm">
                      {serviceTier.billingTypeLabel}
                    </Label>
                    <h4
                      className="mt-2 text-xl font-semibold tracking-tight"
                      style={{
                        color: 'var(--ink)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {serviceTier.name}
                    </h4>
                    <p
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {serviceTier.bestFor}
                    </p>

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span
                        className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums"
                        style={{
                          color: 'var(--ink)',
                          fontFamily: 'var(--font-display)',
                        }}
                      >
                        {serviceTier.price}
                      </span>
                      <Label variant="muted">· {serviceTier.duration}</Label>
                    </div>

                    <p
                      className="zg-body mt-4"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {serviceTier.description}
                    </p>

                    <div className="mt-5">
                      <Button
                        href="#contact"
                        onClick={(e) => {
                          onSelectPackage?.(
                            `${serviceTier.name} (${serviceTier.price}, optioneel)`
                          );
                          handleInPageAnchorClick(e, '#contact', {
                            prefersReduced: Boolean(prefersReduced),
                          });
                        }}
                        variant="link"
                        size="sm"
                      >
                        <span>Vrijblijvend bespreken</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </div>

                  <div
                    className="lg:col-span-7 grid gap-6 sm:grid-cols-2 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                        {includedHeading}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {serviceTier.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: 'var(--accent)' }}
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        {excludedHeading}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {serviceTier.excluded.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            <Minus
                              className="mt-0.5 h-4 w-4 shrink-0 opacity-80"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        )}

        {/* Keuzehulp voor websitepakket */}
        <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="zg-body" style={{ color: 'var(--ink-secondary)' }}>
              Twijfel je welk pakket past? Start de keuzehulp.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => setAdvisorOpen(true)}
              ariaExpanded={advisorOpen}
              ariaControls="keuzehulp"
            >
              <span>{advisorOpen ? 'Keuzehulp geopend' : 'Bekijk mijn pakketadvies'}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>

          <div id="keuzehulp">
            {advisorOpen && (
              <PackageAdvisor
                onContactWithAdvice={(recommendation) => {
                  onContactWithAdvice?.(recommendation);
                }}
              />
            )}
          </div>
        </div>

        {/* Duidelijke voorbehouden en eventuele extra kosten */}
        <div
          className="mt-10 border-t pt-8"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 style={{ color: 'var(--ink)' }}>{caveatsHeading}</h3>
            {/* TODO: Vul het btw-tarief of de btw-status in */}
            <Label variant="muted" size="sm">
              Btw-vermelding: {vatNote}
            </Label>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {transparencyNotes.map((note) => (
              <div key={note.id}>
                <h4
                  className="text-base font-semibold"
                  style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                >
                  {note.title}
                </h4>
                <p className="zg-body mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
