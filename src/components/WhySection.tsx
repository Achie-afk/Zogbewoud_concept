import type React from 'react';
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

        <div
          className="mt-10 grid gap-5 md:grid-cols-2"
          aria-label="Medeoprichters van ZoGebouwd"
        >
          {siteContent.why.teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.06}>
              <Card variant="default" padding="md" className="h-full">
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center text-lg font-semibold"
                    style={{
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {member.name.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <h3 style={{ color: 'var(--ink)' }}>{member.name}</h3>
                    <Label as="p" variant="accent" size="sm" className="mt-1">
                      {member.role}
                    </Label>
                  </div>
                </div>
                <p className="zg-body mt-4" style={{ color: 'var(--ink-secondary)' }}>
                  {member.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <h3 className="mt-12" style={{ color: 'var(--ink)' }}>
          {siteContent.why.approachTitle}
        </h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
