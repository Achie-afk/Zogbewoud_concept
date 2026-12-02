import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, Clock, Phone, Image as ImageIcon } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Button, Label } from './ui';

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const headlineWords = siteContent.hero.title.split(' ');
  const { mockup } = siteContent.hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      {/* Zachte bewegende aurora / mesh achtergrond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-mesh-slow absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--hero-mesh-1)' }}
        />
        <div
          className="animate-mesh-slow absolute -bottom-40 left-[-8%] h-[460px] w-[460px] rounded-full blur-3xl"
          style={{
            backgroundColor: 'var(--hero-mesh-2)',
            animationDelay: '-7s',
          }}
        />
      </div>

      <div className="zg-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Linkerkolom: typografie & CTA's */}
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="zg-label mb-4 tracking-wide"
              style={{ color: 'var(--accent)' }}
            >
              {siteContent.hero.label}
            </motion.p>

            <h1
              id="hero-heading"
              className="max-w-2xl"
              style={{ color: 'var(--ink)' }}
            >
              {headlineWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.06 + index * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="zg-lead mt-6"
            >
              {siteContent.hero.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button
                href={siteContent.hero.primaryCta.href}
                variant="primary"
                size="md"
                magnetic
              >
                <span>{siteContent.hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={siteContent.hero.secondaryCta.href}
                variant="secondary"
                size="md"
                magnetic
              >
                <span>{siteContent.hero.secondaryCta.label}</span>
              </Button>
            </motion.div>
          </div>

          {/* Rechterkolom: in CSS/SVG opgebouwde browser- en telefoonmockup */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none pb-12 sm:pb-10 pr-2 sm:pr-6">
              {/* Browsermockup */}
              <div
                className="border overflow-hidden"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-hairline)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
                aria-label="Voorbeeld van een website op desktop en mobiel"
              >
                {/* Browser chrome */}
                <div
                  className="flex items-center justify-between border-b px-4 py-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: 'var(--ink)' }} />
                    <span className="h-2.5 w-2.5 rounded-full opacity-25" style={{ backgroundColor: 'var(--ink)' }} />
                    <span className="h-2.5 w-2.5 rounded-full opacity-20" style={{ backgroundColor: 'var(--ink)' }} />
                  </div>
                  <div
                    className="px-3 py-1 text-xs font-medium tabular-nums truncate max-w-[170px]"
                    style={{
                      borderRadius: 'var(--radius-xs)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {mockup.domain}
                  </div>
                  <Label variant="accent" size="sm">
                    {mockup.label}
                  </Label>
                </div>

                {/* Demo website inhoud */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium mb-4" style={{ color: 'var(--ink-muted)' }}>
                    <span
                      className="font-semibold truncate"
                      style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                    >
                      {mockup.businessName}
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      <span>{mockup.location}</span>
                    </span>
                  </div>

                  {/* Gereserveerde plek voor echte foto */}
                  <div
                    className="relative mb-4 flex h-28 items-center justify-center border border-dashed"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-base) 100%)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <div className="flex flex-col items-center gap-1.5 px-3 text-center">
                      <ImageIcon className="h-5 w-5 opacity-55" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                      <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        {mockup.photoSlotLabel}
                      </span>
                    </div>
                  </div>

                  <div className="pr-28 sm:pr-40 space-y-3">
                    <p
                      className="text-sm sm:text-base font-semibold leading-snug"
                      style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                    >
                      {mockup.headline}
                    </p>

                    <div className="flex flex-col items-start gap-2.5 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{mockup.hoursValue}</span>
                      </div>
                      <span
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        {mockup.cta}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zwevende telefoonmockup rechtsonder */}
              <div
                aria-hidden="true"
                className="animate-float-gentle absolute bottom-0 right-0 w-36 sm:w-44 border p-2.5"
                style={{
                  borderRadius: 'var(--radius-device)',
                  backgroundColor: 'var(--bg-dark)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
              >
                <div
                  className="mx-auto mb-2 h-1 w-10 rounded-full opacity-35"
                  style={{ backgroundColor: 'var(--ink-on-dark)' }}
                />
                <div
                  className="p-3"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--ink)',
                  }}
                >
                  <Label as="p" variant="accent" size="sm">
                    Mobielvriendelijk
                  </Label>
                  <p
                    className="mt-1 text-xs font-semibold leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {mockup.businessName}
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    <div
                      className="h-2 w-full rounded"
                      style={{ backgroundColor: 'var(--bg-surface)' }}
                    />
                    <div
                      className="h-2 w-3/4 rounded"
                      style={{ backgroundColor: 'var(--bg-surface)' }}
                    />
                  </div>
                  <div
                    className="mt-3 flex items-center justify-center gap-1 py-1.5 text-xs font-semibold"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    <Phone className="h-3 w-3" />
                    <span>Direct bellen</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
