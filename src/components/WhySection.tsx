import React from 'react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';
import { Card, Label, SectionHeader } from './ui';

export const WhySection: React.FC = () => {
  return (
    <section
      id={siteContent.why.id}
      aria-labelledby="why-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="zg-container">
        <SectionHeader
          id="why-heading"
          eyebrow={siteContent.why.eyebrow}
          title={siteContent.why.title}
          subtitle={siteContent.why.subtitle}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {siteContent.why.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <Card variant="default" padding="md" className="h-full">
                <Label variant="eyebrow" tabular>
                  0{index + 1}
                </Label>
                <h3 className="mt-2.5" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p
                  className="zg-body mt-2.5"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
