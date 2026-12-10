import type React from 'react';
import { siteContent } from '../data/siteContent';

export const Marquee: React.FC = () => {
  const { industries, label } = siteContent.marquee;

  return (
    <section
      aria-label={label}
      className="relative border-y py-4 sm:py-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="zg-container">
        <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1.5">
          {industries.map((industry, index) => (
            <li
              key={industry}
              className="flex items-center text-sm font-medium tracking-tight sm:text-base"
              style={{ color: 'var(--ink)' }}
            >
              <span className="px-2">{industry}</span>
              {index < industries.length - 1 && (
                <span aria-hidden="true" className="select-none" style={{ color: 'var(--ink-muted)' }}>
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
