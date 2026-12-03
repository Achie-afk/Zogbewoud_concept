import type React from 'react';
import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Button } from './ui';

export const Marquee: React.FC = () => {
  const { industries, label } = siteContent.marquee;
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const isStatic = Boolean(prefersReduced);
  const isPaused = paused || isStatic;

  const renderGroup = (prefix: string, wrap = false) => (
    <div
      className={
        wrap
          ? 'flex flex-wrap items-center gap-x-2 gap-y-1.5'
          : 'flex items-center shrink-0'
      }
    >
      {industries.map((industry, index) => (
        <div key={`${prefix}-${industry}`} className="flex items-center shrink-0">
          <span
            className={
              wrap
                ? 'px-2 text-sm sm:text-base font-medium tracking-tight whitespace-nowrap'
                : 'px-4 sm:px-6 text-sm sm:text-base font-medium tracking-tight whitespace-nowrap'
            }
            style={{ color: 'var(--ink)' }}
          >
            {industry}
          </span>
          {(!wrap || index < industries.length - 1) && (
            <span
              aria-hidden="true"
              className="text-base select-none"
              style={{ color: 'var(--ink-muted)' }}
            >
              ·
            </span>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label={label}
      className="marquee-wrapper relative border-y py-4 sm:py-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="zg-container flex items-center gap-3 sm:gap-5">
        <div className="flex-1 min-w-0 overflow-hidden">
          {isStatic ? (
            <div data-paused="true">{renderGroup('static', true)}</div>
          ) : (
            <div
              className="animate-marquee"
              data-paused={isPaused ? 'true' : 'false'}
            >
              {renderGroup('a')}
              <div aria-hidden="true" className="flex items-center shrink-0">
                {renderGroup('b')}
              </div>
            </div>
          )}
        </div>

        {!isStatic && (
          <div
            className="shrink-0 border-l pl-3 sm:pl-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <Button
              id="marquee-toggle-btn"
              variant="ghost"
              size="sm"
              onClick={() => setPaused((prev) => !prev)}
              ariaPressed={paused}
              ariaLabel={
                paused
                  ? 'Hervat bewegende branchebalk'
                  : 'Pauzeer bewegende branchebalk'
              }
              className="min-h-[44px] sm:min-h-[38px] !px-3"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{paused ? 'Hervat' : 'Pauzeer'}</span>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
