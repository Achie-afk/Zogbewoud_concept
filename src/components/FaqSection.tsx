import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getPanelMotionConfig } from '../utils/zogebouwd';
import { Card, SectionHeader } from './ui';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteContent.faq.items[0].id);
  const prefersReduced = useReducedMotion();
  const panelMotion = getPanelMotionConfig(Boolean(prefersReduced));

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleAccordionKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const items = siteContent.faq.items;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIndex = (index + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = items.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const targetItem = items[nextIndex];
    if (targetItem) {
      document.getElementById(`faq-btn-${targetItem.id}`)?.focus();
    }
  };

  return (
    <section
      id={siteContent.faq.id}
      aria-labelledby="faq-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      <div className="zg-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              id="faq-heading"
              eyebrow={siteContent.faq.eyebrow}
              title={siteContent.faq.title}
              subtitle={siteContent.faq.subtitle}
              className="max-w-md"
            />
          </div>

          <div className="lg:col-span-8">
            <Card padding="none" className="divide-y overflow-hidden">
          {siteContent.faq.items.map((item, index) => {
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
                    onKeyDown={(e) => handleAccordionKeyDown(e, index)}
                    className="zg-faq-trigger flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-5 sm:px-7 text-left"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`zg-faq-chevron h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={panelMotion.enabled ? { height: 0, opacity: 0 } : false}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        panelMotion.enabled
                          ? { height: 0, opacity: 0 }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: panelMotion.duration,
                        ease: panelMotion.ease,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-7 sm:pb-6">
                        <p
                          className="zg-body max-w-[var(--measure-prose)]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
