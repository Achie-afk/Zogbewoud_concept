import type React from 'react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getArrowNavigationIndex, getPanelMotionConfig } from '../utils/zogebouwd';
import { SectionHeader } from './ui';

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
    const nextIndex = getArrowNavigationIndex(e.key, index, items.length, 'vertical');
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

          <div
            className="divide-y border-y lg:col-span-8"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
              {siteContent.faq.items.map((item, index) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-btn-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                  >
                    <h3 className="zg-faq-title">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        onKeyDown={(e) => handleAccordionKeyDown(e, index)}
                        className="zg-faq-trigger flex w-full min-h-[64px] items-center justify-between gap-4 py-6 text-left"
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

                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      initial={false}
                      animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{
                        duration: panelMotion.duration,
                        ease: panelMotion.ease,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-8 sm:pb-7">
                        <p
                          className="zg-body max-w-[var(--measure-prose)]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
};
