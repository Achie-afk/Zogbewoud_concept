import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteContent.faq.items[0].id);
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id={siteContent.faq.id}
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 border-t"
      style={{
        backgroundColor: 'var(--bg-base)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="faq-heading" style={{ color: 'var(--ink)' }}>
              {siteContent.faq.title}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteContent.faq.subtitle}
            </p>
          </div>
        </Reveal>

        <div
          className="mt-12 divide-y rounded-2xl border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {siteContent.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 className="text-base sm:text-lg font-semibold">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-5 sm:px-7 text-left transition-colors duration-150"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 sm:px-7 sm:pb-6"
                >
                  {isOpen && (
                    <motion.p
                      initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.answer}
                    </motion.p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
