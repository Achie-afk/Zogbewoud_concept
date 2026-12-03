import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Info, RotateCcw } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  AdvisorAnswers,
  PackageRecommendation,
  recommendWebsitePackage,
} from '../utils/zogebouwd';
import { Button, Card, Label } from './ui';

interface PackageAdvisorProps {
  onRecommendationChange?: (recommendation: PackageRecommendation | null) => void;
  onContactWithAdvice: (recommendation: PackageRecommendation) => void;
}

export const PackageAdvisor: React.FC<PackageAdvisorProps> = ({
  onRecommendationChange,
  onContactWithAdvice,
}) => {
  const { advisor } = siteContent.pricing;
  const [answers, setAnswers] = useState<AdvisorAnswers>({});

  const answeredCount = useMemo(
    () => advisor.questions.filter((q) => Boolean(answers[q.id])).length,
    [advisor.questions, answers]
  );

  const recommendation = useMemo(
    () => recommendWebsitePackage(answers),
    [answers]
  );

  useEffect(() => {
    onRecommendationChange?.(recommendation);
  }, [onRecommendationChange, recommendation]);

  const setAnswer = <K extends keyof AdvisorAnswers>(
    questionId: K,
    value: NonNullable<AdvisorAnswers[K]>
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  const handleOptionKeyDown = <K extends keyof AdvisorAnswers>(
    e: React.KeyboardEvent<HTMLButtonElement>,
    questionId: K,
    optionValues: readonly NonNullable<AdvisorAnswers[K]>[],
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % optionValues.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + optionValues.length) % optionValues.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = optionValues.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextValue = optionValues[nextIndex];
    if (!nextValue) return;
    setAnswer(questionId, nextValue);
    requestAnimationFrame(() => {
      document.getElementById(`advisor-opt-${questionId}-${nextValue}`)?.focus();
    });
  };

  return (
    <div id={advisor.id} className="mt-10">
      <Card variant="default" padding="lg">
        {/* Kop van de keuzehulp */}
        <div
          className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <Label variant="accent" size="sm">
              {advisor.eyebrow}
            </Label>
            <h3 className="mt-1.5" style={{ color: 'var(--ink)' }}>
              {advisor.title}
            </h3>
            <p
              className="zg-body mt-1.5 max-w-[var(--measure-prose)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {advisor.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <span
              className="zg-caption font-medium tabular-nums"
              style={{ color: recommendation ? 'var(--accent)' : 'var(--ink-muted)' }}
            >
              {answeredCount} van {advisor.questions.length} beantwoord
            </span>
            {answeredCount > 0 && (
              <Button
                id="advisor-reset-btn"
                variant="ghost"
                size="xs"
                onClick={handleReset}
                className="min-h-[44px] sm:min-h-[36px] !px-3"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{advisor.resetLabel}</span>
              </Button>
            )}
          </div>
        </div>

        {/* Vragen links, persoonlijk advies rechts */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 space-y-7">
            {advisor.questions.map((question, qIndex) => {
              const selectedValue = answers[question.id];
              const optionValues = question.options.map((opt) => opt.value);

              return (
                <fieldset
                  key={question.id}
                  className={qIndex > 0 ? 'border-t pt-6' : ''}
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <legend
                    className="flex items-baseline gap-2.5 text-base font-semibold leading-snug"
                    style={{
                      color: 'var(--ink)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    <span
                      className="text-sm tabular-nums shrink-0"
                      style={{ color: 'var(--accent)' }}
                    >
                      {question.number}
                    </span>
                    <span>{question.prompt}</span>
                  </legend>

                  <div
                    role="radiogroup"
                    aria-label={question.prompt}
                    className="mt-3 space-y-2.5"
                  >
                    {question.options.map((option, optIndex) => {
                      const isSelected = selectedValue === option.value;
                      return (
                        <button
                          key={option.value}
                          id={`advisor-opt-${question.id}-${option.value}`}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => setAnswer(question.id, option.value)}
                          onKeyDown={(e) =>
                            handleOptionKeyDown(
                              e,
                              question.id,
                              optionValues,
                              optIndex
                            )
                          }
                          className="zg-advisor-option flex w-full min-h-[52px] items-start gap-3.5 border px-4 py-3 text-left"
                          style={{
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: isSelected
                              ? 'var(--accent-soft)'
                              : 'var(--bg-card)',
                            borderColor: isSelected
                              ? 'var(--accent)'
                              : 'var(--border-hairline)',
                            color: 'var(--ink)',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                            style={{
                              borderColor: isSelected
                                ? 'var(--accent)'
                                : 'var(--border-strong)',
                              backgroundColor: isSelected
                                ? 'var(--accent)'
                                : 'transparent',
                              color: isSelected
                                ? 'var(--accent-contrast)'
                                : 'transparent',
                            }}
                          >
                            {isSelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold leading-snug">
                              {option.label}
                            </span>
                            <span
                              className="mt-0.5 block zg-caption"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {option.hint}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {/* Adviespaneel */}
          <div
            className="lg:col-span-5 border-t pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
            style={{ borderColor: 'var(--border-hairline)' }}
            aria-live="polite"
          >
            <div className="lg:sticky lg:top-28">
              {recommendation ? (
                <div id="advisor-result">
                  <Label variant="accent" size="sm">
                    {advisor.resultBadge}
                  </Label>

                  <h4
                    className="mt-2 text-2xl font-bold tracking-tight"
                    style={{
                      color: 'var(--ink)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {recommendation.packageName}
                  </h4>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span
                      className="text-xl font-bold tabular-nums"
                      style={{
                        color: 'var(--ink)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {recommendation.priceIndication}
                    </span>
                    <Label variant="muted">
                      · richtlijn {recommendation.durationIndication}
                    </Label>
                  </div>

                  <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {recommendation.maintenanceLabel}
                  </p>

                  <p
                    className="zg-body mt-3 border-t pt-3"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {recommendation.summary}
                  </p>

                  <div
                    className="mt-4 border-t pt-4"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <p
                      className="text-xs font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      Waarom dit bij jouw antwoorden past
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {recommendation.reasons.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: 'var(--accent)' }}
                            aria-hidden="true"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {recommendation.timelineCaveat && (
                    <div
                      className="mt-4 flex items-start gap-2.5 border p-3.5 text-sm leading-relaxed"
                      style={{
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink)',
                      }}
                    >
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{recommendation.timelineCaveat}</span>
                    </div>
                  )}

                  <div className="mt-6">
                    <Button
                      id="advisor-contact-btn"
                      variant="primary"
                      size="md"
                      fullWidth
                      onClick={() => onContactWithAdvice(recommendation)}
                    >
                      <span>{advisor.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>

                  <p
                    className="zg-caption mt-4 border-t pt-4"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {recommendation.disclaimer}
                  </p>
                </div>
              ) : (
                <div id="advisor-empty">
                  <Label variant="muted" size="sm">
                    {advisor.progressLabel}
                  </Label>
                  <h4
                    className="mt-2 text-xl font-semibold tracking-tight"
                    style={{
                      color: 'var(--ink)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {advisor.emptyTitle}
                  </h4>
                  <p
                    className="zg-body mt-2"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {advisor.emptyDescription}
                  </p>

                  <ul
                    className="mt-5 space-y-2.5 border-t pt-5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {advisor.questions.map((q) => {
                      const done = Boolean(answers[q.id]);
                      return (
                        <li
                          key={q.id}
                          className="flex items-center gap-2.5 text-sm"
                          style={{
                            color: done ? 'var(--ink)' : 'var(--ink-muted)',
                          }}
                        >
                          {done ? (
                            <Check
                              className="h-4 w-4 shrink-0"
                              style={{ color: 'var(--accent)' }}
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-xs tabular-nums"
                            >
                              {q.number}
                            </span>
                          )}
                          <span className={done ? 'font-medium' : ''}>{q.prompt}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
