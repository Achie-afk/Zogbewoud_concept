import React from 'react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';

export const WhySection: React.FC = () => {
  return (
    <section
      id={siteContent.why.id}
      aria-labelledby="why-heading"
      className="py-20 sm:py-28 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="why-heading" style={{ color: 'var(--ink)' }}>
              {siteContent.why.title}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteContent.why.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {siteContent.why.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <div
                className="h-full rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <span
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: 'var(--accent)' }}
                >
                  0{index + 1}
                </span>
                <h3 className="mt-2.5" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p
                  className="mt-2.5 text-[0.95rem] leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
