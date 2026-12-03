import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Clock, Lock, MapPin, Phone, Store } from 'lucide-react';
import { HeroPreviewImageKey, HeroPreviewItem } from '../data/siteContent';
import { getPanelMotionConfig } from '../utils/zogebouwd';
import { Button, Label } from './ui';
import salonPreviewImg from '../assets/images/hero_salon_preview_1796244703107.jpg';
import bakeryPreviewImg from '../assets/images/hero_bakery_preview_1796244703007.jpg';
import workshopPreviewImg from '../assets/images/hero_workshop_preview_1796244704024.jpg';

const PREVIEW_IMAGES: Record<HeroPreviewImageKey, string> = {
  salon: salonPreviewImg,
  bakery: bakeryPreviewImg,
  workshop: workshopPreviewImg,
};

interface HeroShowcaseProps {
  previews: readonly HeroPreviewItem[];
  activePreview: HeroPreviewItem;
  onSelectPreview: (id: string) => void;
  showcaseLabel: string;
  showcaseCaption: string;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  previews,
  activePreview,
  onSelectPreview,
  showcaseLabel,
  showcaseCaption,
}) => {
  const [failedImages, setFailedImages] = useState<Partial<Record<HeroPreviewImageKey, boolean>>>({});
  const prefersReduced = useReducedMotion();
  const panelMotion = getPanelMotionConfig(Boolean(prefersReduced));
  const imageSrc = PREVIEW_IMAGES[activePreview.imageKey];
  const imageFailed = Boolean(failedImages[activePreview.imageKey]);

  const markImageFailed = () => {
    setFailedImages((prev) => ({
      ...prev,
      [activePreview.imageKey]: true,
    }));
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % previews.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + previews.length) % previews.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = previews.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextPreview = previews[nextIndex];
    if (!nextPreview) return;
    onSelectPreview(nextPreview.id);
    requestAnimationFrame(() => {
      document.getElementById(`hero-preview-tab-${nextPreview.id}`)?.focus();
    });
  };

  return (
    <div>
      {/* Branchekiezer */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={showcaseLabel}
          className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {previews.map((item, index) => {
            const isActive = item.id === activePreview.id;
            return (
              <Button
                key={item.id}
                id={`hero-preview-tab-${item.id}`}
                variant="segment"
                size="sm"
                active={isActive}
                ariaPressed={isActive}
                onClick={() => onSelectPreview(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className="min-h-[44px] sm:min-h-[38px] !px-3 sm:!px-3.5"
              >
                {item.tabLabel}
              </Button>
            );
          })}
        </div>

        <div aria-live="polite">
          <Label variant="muted" size="sm">
            {activePreview.badge} · {activePreview.location}
          </Label>
        </div>
      </div>

      {/* Gecombineerde desktop- en mobielweergave */}
      <div className="relative sm:pb-12 sm:pr-4">
        {/* Desktop browsermockup */}
        <div
          className="border overflow-hidden"
          style={{
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-elevated)',
          }}
          aria-label={`Voorbeeldwebsite voor ${activePreview.businessName}`}
        >
          {/* Browserbalk */}
          <div
            className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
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
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium tabular-nums truncate max-w-[195px] sm:max-w-[240px]"
              style={{
                borderRadius: 'var(--radius-xs)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--ink-muted)',
              }}
            >
              <Lock className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              <span className="truncate">{activePreview.domain}</span>
            </div>
            <Label variant="accent" size="sm">
              {activePreview.badge}
            </Label>
          </div>

          {/* Mini-website inhoud */}
          <div className="p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePreview.id}
                initial={panelMotion.enabled ? { opacity: 0, y: 4 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={panelMotion.enabled ? { opacity: 0, y: -3 } : { opacity: 0 }}
                transition={{
                  duration: panelMotion.enabled ? 0.18 : 0,
                  ease: panelMotion.ease,
                }}
              >
            {/* Mini-navigatie binnen de voorbeeldwebsite */}
            <div
              className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="text-sm font-semibold truncate"
                  style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                >
                  {activePreview.businessName}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-xs shrink-0 sm:hidden"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{activePreview.location}</span>
                </span>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-3 text-xs font-medium shrink-0"
                style={{ color: 'var(--ink-muted)' }}
              >
                {activePreview.navLinks.map((navLabel) => (
                  <span key={navLabel} className="whitespace-nowrap">
                    {navLabel}
                  </span>
                ))}
              </div>
            </div>

            {/* Sfeerfoto van lokale onderneming */}
            <div
              className="relative mb-3.5 aspect-[16/9] w-full overflow-hidden border"
              style={{
                borderRadius: 'var(--radius-md)',
                background:
                  'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-base) 100%)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {!imageFailed ? (
                <img
                  src={imageSrc}
                  alt={activePreview.imageAlt}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={markImageFailed}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center">
                  <Store
                    className="h-6 w-6 opacity-60"
                    style={{ color: 'var(--ink-muted)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {activePreview.businessName}
                  </span>
                </div>
              )}
            </div>

            {/* Tekstblok en actie van het voorbeeld; op sm+ is onderhoek gereserveerd voor telefoonmockup */}
            <div className="sm:min-h-[178px] sm:pr-44 xl:pr-48 space-y-2.5 pb-0.5 sm:pb-0">
              <p
                className="text-sm sm:text-base font-semibold leading-snug"
                style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
              >
                {activePreview.headline}
              </p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {activePreview.subline}
              </p>

              <div
                className="flex flex-col items-start gap-2.5 pt-2.5 border-t"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{activePreview.hoursValue}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{activePreview.location}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    {activePreview.cta}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{activePreview.secondaryLinkLabel}</span>
                    <ArrowRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Gesynchroniseerde mobiele weergave (onder op kleine schermen, rechtsonder zwevend op tablet/desktop) */}
        <div
          aria-hidden="true"
          className="animate-float-gentle relative z-10 mt-4 mx-auto w-[236px] sm:mt-0 sm:mx-0 sm:absolute sm:bottom-0 sm:right-0 sm:w-44 xl:w-48 border p-2"
          style={{
            borderRadius: 'var(--radius-device)',
            backgroundColor: 'var(--bg-dark)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          <div
            className="mx-auto mb-1.5 h-1 w-9 rounded-full opacity-35"
            style={{ backgroundColor: 'var(--ink-on-dark)' }}
          />
          <div
            className="p-2.5 overflow-hidden"
            style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePreview.id}
                initial={panelMotion.enabled ? { opacity: 0, y: 4 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={panelMotion.enabled ? { opacity: 0, y: -3 } : { opacity: 0 }}
                transition={{
                  duration: panelMotion.enabled ? 0.18 : 0,
                  ease: panelMotion.ease,
                }}
              >
            <Label as="p" variant="accent" size="sm">
              Mobielvriendelijk
            </Label>
            <p
              className="mt-1 text-xs font-semibold leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {activePreview.businessName}
            </p>

            {/* Miniatuurfoto in mobiele weergave voor directe herkenning */}
            <div
              className="mt-2 aspect-[16/6] w-full overflow-hidden border"
              style={{
                borderRadius: 'var(--radius-xs)',
                borderColor: 'var(--border-hairline)',
                background:
                  'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-base) 100%)',
              }}
            >
              {!imageFailed ? (
                <img
                  src={imageSrc}
                  alt=""
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={markImageFailed}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Store
                    className="h-3.5 w-3.5 opacity-55"
                    style={{ color: 'var(--ink-muted)' }}
                  />
                </div>
              )}
            </div>

            <ul
              className="mt-2 space-y-1.5 border-t pt-2"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {activePreview.mobileHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-1.5 text-xs leading-tight"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <Check
                    className="mt-0.5 h-3 w-3 shrink-0"
                    style={{ color: 'var(--accent)' }}
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div
              className="mt-2.5 flex items-center justify-center gap-1 py-1.5 text-xs font-semibold whitespace-nowrap"
              style={{
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Phone className="h-3 w-3" />
              <span>{activePreview.mobileCta}</span>
            </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p
        className="zg-caption mt-3 sm:mt-2 sm:max-w-[330px]"
        style={{ color: 'var(--ink-muted)' }}
      >
        {showcaseCaption}
      </p>
    </div>
  );
};
