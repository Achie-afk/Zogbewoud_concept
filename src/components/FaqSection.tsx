import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader } from './ui';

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
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      <div className="zg-container-narrow">
        <SectionHeader
          id="faq-heading"
          title={siteContent.faq.title}
          subtitle={siteContent.faq.subtitle}
        />

        <Card padding="none" className="mt-12 divide-y">
          {siteContent.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 className="zg-faq-title">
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
                      className="zg-body max-w-[var(--measure-prose)]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.answer}
                    </motion.p>
                  )}
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </section>
  );
};
