import type React from 'react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';
import { SectionHeader } from './ui';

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
          className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2"
          aria-label="Medeoprichters van ZoGebouwd"
        >
          {siteContent.why.teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.06} className="min-w-0">
              <article>
                <h3 style={{ color: 'var(--ink)' }}>{member.name}</h3>
                <p className="zg-caption mt-1 font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {member.role}
                </p>
                <p className="zg-body mt-3" style={{ color: 'var(--ink-secondary)' }}>
                  {member.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <h3 className="mt-12" style={{ color: 'var(--ink)' }}>
          {siteContent.why.approachTitle}
        </h3>
        <div className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {siteContent.why.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} className="min-w-0">
              <article>
                <p className="zg-caption font-semibold tabular-nums" style={{ color: 'var(--accent)' }}>
                  0{index + 1}
                </p>
                <h3 className="mt-1.5" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p
                  className="zg-body mt-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
