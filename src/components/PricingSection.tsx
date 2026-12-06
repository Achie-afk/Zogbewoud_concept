import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  getArrowNavigationIndex,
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
    comparison,
    transparencyNotes,
    includedHeading,
    excludedHeading,
    oneTimeGroup,
    monthlyGroup,
    caveatsHeading,
    vatNote,
  } = siteContent.pricing;

  const [selectedTierIndex, setSelectedTierIndex] = useState(1);

  const handleAdvisorRecommendation = React.useCallback(
    (recommendation: PackageRecommendation | null) => {
      if (!recommendation) return;
      const idx = comparison.columns.findIndex(
        (col) => col.id === recommendation.tierId
      );
      if (idx >= 0) {
        setSelectedTierIndex(idx);
      }
    },
    [comparison.columns]
  );

  const oneTimeTiers = siteContent.pricing.tiers.filter(
    (tier) => tier.serviceKind === 'website'
  );
  const serviceTier = siteContent.pricing.tiers.find(
    (tier) => tier.serviceKind === 'optional-service'
  );

  const handleCompareKeyDown = (e: React.KeyboardEvent<HTMLElement>, index: number) => {
    const nextIndex = getArrowNavigationIndex(e.key, index, comparison.columns.length, 'horizontal');
    if (nextIndex === null) return;
    e.preventDefault();
    setSelectedTierIndex(nextIndex);
    const nextCol = comparison.columns[nextIndex];
    if (nextCol) {
      requestAnimationFrame(() => {
        document.getElementById(`compare-tab-${nextCol.id}`)?.focus();
      });
    }
  };

  const handleQuickFitKeyDown = (e: React.KeyboardEvent<HTMLElement>, index: number) => {
    const nextIndex = getArrowNavigationIndex(e.key, index, comparison.quickFitOptions.length, 'both');
    if (nextIndex === null) return;
    e.preventDefault();
    setSelectedTierIndex(nextIndex);
    const nextOpt = comparison.quickFitOptions[nextIndex];
    if (nextOpt) {
      requestAnimationFrame(() => {
        document.getElementById(`quick-fit-${nextOpt.tierId}`)?.focus();
      });
    }
  };

  const activeColumn = comparison.columns[selectedTierIndex] ?? comparison.columns[0];
  const activeQuickFit =
    comparison.quickFitOptions[selectedTierIndex] ?? comparison.quickFitOptions[0];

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
              const isFeatured = Boolean(tier.featured);

              return (
                <Reveal key={tier.id} delay={index * 0.06} className="h-full">
                  <Card
                    interactive
                    tilt
                    variant={isFeatured ? 'featured' : 'default'}
                    padding="md"
                    className="h-full"
                  >
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Label
                            variant={isFeatured ? 'on-dark' : 'accent'}
                            size="sm"
                          >
                            {tier.billingTypeLabel}
                          </Label>
                          {tier.featuredNote && (
                            <Label
                              variant="on-dark"
                              size="sm"
                              style={{ color: 'var(--logo-on-dark-accent)' }}
                            >
                              {tier.featuredNote}
                            </Label>
                          )}
                        </div>

                        <h4
                          className="mt-2.5 text-xl font-semibold tracking-tight"
                          style={{
                            color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
                            fontFamily: 'var(--font-display)',
                          }}
                        >
                          {tier.name}
                        </h4>

                        <p
                          className="mt-1.5 text-sm font-medium leading-snug"
                          style={{
                            color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink-secondary)',
                          }}
                        >
                          {tier.bestFor}
                        </p>

                        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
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
                            eenmalig · {tier.duration}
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

                      <div className="space-y-5">
                        <div
                          className="space-y-4 border-t pt-5"
                          style={{
                            borderColor: isFeatured
                              ? 'var(--border-on-dark)'
                              : 'var(--border-hairline)',
                          }}
                        >
                          <div>
                            <p
                              className="text-xs font-semibold"
                              style={{
                                color: isFeatured ? 'var(--ink-on-dark)' : 'var(--ink)',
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
                          </div>

                          <div
                            className="border-t pt-3.5"
                            style={{
                              borderColor: isFeatured
                                ? 'var(--border-on-dark)'
                                : 'var(--border-hairline)',
                            }}
                          >
                            <p
                              className="text-xs font-semibold"
                              style={{
                                color: isFeatured
                                  ? 'var(--ink-on-dark-muted)'
                                  : 'var(--ink-muted)',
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
                                    color: isFeatured
                                      ? 'var(--ink-on-dark-muted)'
                                      : 'var(--ink-muted)',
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

                        {isFeatured ? (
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
                            variant="featured"
                            size="md"
                            fullWidth
                            magnetic
                          >
                            <span>Bespreek dit pakket</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Button>
                        ) : (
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
                        )}
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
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
        <PackageAdvisor
          onRecommendationChange={handleAdvisorRecommendation}
          onContactWithAdvice={(recommendation) => {
            onContactWithAdvice?.(recommendation);
          }}
        />

        {/* Pakketten direct vergelijken + snelle keuzehulp */}
        <Reveal delay={0.08} className="mt-10">
          <Card variant="default" padding="none" className="overflow-hidden">
            <div
              className="border-b px-5 py-5 sm:px-7"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <h3 style={{ color: 'var(--ink)' }}>{comparison.title}</h3>
              <p className="zg-body mt-1.5" style={{ color: 'var(--ink-muted)' }}>
                {comparison.subtitle}
              </p>
            </div>

            {/* Snelle keuzehulp op doel */}
            <div
              className="border-b px-5 py-4 sm:px-7"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--ink-muted)' }}
              >
                {comparison.quickFitLabel}
              </p>
              <div
                role="group"
                aria-label={comparison.quickFitLabel}
                className="mt-2.5 flex flex-col sm:flex-row sm:flex-wrap gap-2"
              >
                {comparison.quickFitOptions.map((option, idx) => {
                  const active = idx === selectedTierIndex;
                  return (
                    <Button
                      key={option.tierId}
                      id={`quick-fit-${option.tierId}`}
                      variant="segment"
                      size="sm"
                      active={active}
                      ariaPressed={active}
                      onClick={() => setSelectedTierIndex(idx)}
                      onKeyDown={(e) => handleQuickFitKeyDown(e, idx)}
                      className="min-h-[44px] sm:min-h-[38px] justify-start sm:justify-center !px-3.5"
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </div>
              <p
                className="mt-3 text-sm font-medium tabular-nums"
                style={{ color: 'var(--ink)' }}
                aria-live="polite"
              >
                {activeQuickFit.advice}
              </p>
            </div>

            {/* Mobiele pakketkiezer voor heldere vergelijking zonder horizontaal scrollen */}
            <div className="p-5 md:hidden">
              <div
                role="group"
                aria-label="Kies pakket om details te bekijken"
                className="grid grid-cols-3 gap-1 border p-1"
                style={{
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {comparison.columns.map((col, idx) => {
                  const active = idx === selectedTierIndex;
                  return (
                    <Button
                      key={col.id}
                      id={`compare-tab-${col.id}`}
                      variant="segment"
                      size="sm"
                      active={active}
                      ariaPressed={active}
                      onClick={() => setSelectedTierIndex(idx)}
                      onKeyDown={(e) => handleCompareKeyDown(e, idx)}
                      className="min-h-[44px] w-full justify-center !px-2"
                    >
                      {col.shortLabel}
                    </Button>
                  );
                })}
              </div>

              <div className="mt-4">
                <p
                  className="text-sm font-semibold"
                  style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                >
                  {activeColumn.label}
                </p>
                <dl className="mt-3 divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                  {comparison.rows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 first:pt-0 last:pb-0"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <dt
                        className="flex items-center justify-between gap-3 zg-caption font-medium"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span>{row.label}</span>
                        {new Set(row.values).size > 1 && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            Verschilt per pakket
                          </span>
                        )}
                      </dt>
                      <dd
                        className="mt-0.5 text-sm font-medium tabular-nums"
                        style={{ color: 'var(--ink)' }}
                      >
                        {row.values[selectedTierIndex]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Overzichtelijke vergelijkingstabel op tablet en desktop */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <th
                      scope="col"
                      className="py-3.5 px-6 font-semibold w-[22%]"
                      style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-display)' }}
                    >
                      Kenmerk
                    </th>
                    {comparison.columns.map((col, colIdx) => (
                      <th
                        key={col.id}
                        scope="col"
                        className="py-3.5 px-5 font-semibold w-[26%]"
                        style={{
                          color: colIdx === selectedTierIndex ? 'var(--accent)' : 'var(--ink)',
                          fontFamily: 'var(--font-display)',
                        }}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                  {comparison.rows.map((row) => (
                    <tr
                      key={row.label}
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <th
                        scope="row"
                        className="py-3.5 px-6 font-medium align-top"
                        style={{ color: 'var(--ink)' }}
                      >
                        <span className="flex items-center gap-2">
                          <span>{row.label}</span>
                          {new Set(row.values).size > 1 && (
                            <span
                              className="rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                color: 'var(--accent)',
                              }}
                            >
                              Verschilt
                            </span>
                          )}
                        </span>
                      </th>
                      {row.values.map((val, valIdx) => (
                        <td
                          key={`${row.label}-${comparison.columns[valIdx].id}`}
                          className="py-3.5 px-5 align-top leading-relaxed tabular-nums"
                          style={{
                            color: valIdx === selectedTierIndex ? 'var(--ink)' : 'var(--ink-secondary)',
                            backgroundColor:
                              valIdx === selectedTierIndex ? 'var(--accent-soft)' : 'transparent',
                          }}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Reveal>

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
