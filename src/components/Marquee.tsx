import React from 'react';
import { siteContent } from '../data/siteContent';

export const Marquee: React.FC = () => {
  const { industries, label } = siteContent.marquee;

  const renderGroup = (prefix: string) => (
    <div className="flex items-center shrink-0">
      {industries.map((industry) => (
        <div key={`${prefix}-${industry}`} className="flex items-center shrink-0">
          <span
            className="px-5 sm:px-7 text-sm sm:text-base font-medium tracking-tight whitespace-nowrap"
            style={{ color: 'var(--ink)' }}
          >
            {industry}
          </span>
          <span
            aria-hidden="true"
            className="text-base select-none"
            style={{ color: 'var(--ink-muted)' }}
          >
            ·
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label={label}
      className="marquee-wrapper relative overflow-hidden border-y py-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="animate-marquee">
        {renderGroup('a')}
        <div aria-hidden="true" className="flex items-center shrink-0">
          {renderGroup('b')}
        </div>
      </div>
    </section>
  );
};
