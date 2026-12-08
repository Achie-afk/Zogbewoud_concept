import type React from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Clock, Lock, MapPin, Phone, Store } from 'lucide-react';
import type { HeroPreviewImageKey, HeroPreviewItem } from '../data/siteContent';
import { getArrowNavigationIndex, getPanelMotionConfig } from '../utils/zogebouwd';
import { Button, Label } from './ui';
import salonPreviewImg from '../assets/images/hero_salon_preview_1796244703107.webp';
import bakeryPreviewImg from '../assets/images/hero_bakery_preview_1796244703007.webp';
import workshopPreviewImg from '../assets/images/hero_workshop_preview_1796244704024.webp';

interface ResponsivePreviewImage {
  src: string;
  srcSet: string;
}

const PREVIEW_IMAGES: Record<HeroPreviewImageKey, ResponsivePreviewImage> = {
  salon: {
    src: salonPreviewImg,
    srcSet:
      '/images/responsive/hero_salon_preview_1796244703107-480.webp 480w, /images/responsive/hero_salon_preview_1796244703107-768.webp 768w, /images/responsive/hero_salon_preview_1796244703107-1024.webp 1024w, /images/responsive/hero_salon_preview_1796244703107-1100.webp 1100w',
  },
  bakery: {
    src: bakeryPreviewImg,
    srcSet:
      '/images/responsive/hero_bakery_preview_1796244703007-480.webp 480w, /images/responsive/hero_bakery_preview_1796244703007-768.webp 768w, /images/responsive/hero_bakery_preview_1796244703007-1024.webp 1024w, /images/responsive/hero_bakery_preview_1796244703007-1100.webp 1100w',
  },
  workshop: {
    src: workshopPreviewImg,
    srcSet:
      '/images/responsive/hero_workshop_preview_1796244704024-480.webp 480w, /images/responsive/hero_workshop_preview_1796244704024-768.webp 768w, /images/responsive/hero_workshop_preview_1796244704024-1024.webp 1024w, /images/responsive/hero_workshop_preview_1796244704024-1100.webp 1100w',
  },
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
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [ctaFeedback, setCtaFeedback] = useState(false);
  const prefersReduced = useReducedMotion();
  const panelMotion = getPanelMotionConfig(Boolean(prefersReduced));
  const image = PREVIEW_IMAGES[activePreview.imageKey];
  const imageFailed = Boolean(failedImages[activePreview.imageKey]);
  const activePage = activePreview.pages[activePageIndex] ?? activePreview.pages[0];

  // Reset local showcase state when the active preview changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: activePreview.id is the reset trigger.
  useEffect(() => {
    setActivePageIndex(0);
    setCtaFeedback(false);
  }, [activePreview.id]);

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
    const nextIndex = getArrowNavigationIndex(e.key, index, previews.length, 'horizontal');
    if (nextIndex === null) return;
    e.preventDefault();
    const nextPreview = previews[nextIndex];
    if (!nextPreview) return;
    onSelectPreview(nextPreview.id);
    requestAnimationFrame(() => {
      document.getElementById(`hero-preview-tab-${nextPreview.id}`)?.focus();
    });
  };

  const handlePageKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    index: number
  ) => {
    const nextIndex = getArrowNavigationIndex(e.key, index, activePreview.pages.length, 'horizontal');
    if (nextIndex === null) return;
    e.preventDefault();
    setActivePageIndex(nextIndex);
    setCtaFeedback(false);
    requestAnimationFrame(() => {
      document.getElementById(`hero-demo-page-${activePreview.id}-${nextIndex}`)?.focus();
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
            {/* Interactieve mini-navigatie binnen de voorbeeldwebsite */}
            <div
              className="mb-3.5 flex flex-col gap-2 border-b pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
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
                role="group"
                aria-label={`Demo-navigatie voor ${activePreview.businessName}`}
                className="flex flex-wrap items-center gap-1"
              >
                {activePreview.pages.map((page, index) => (
                  <Button
                    key={page.label}
                    id={`hero-demo-page-${activePreview.id}-${index}`}
                    variant="link"
                    size="xs"
                    ariaCurrent={activePageIndex === index ? 'page' : undefined}
                    onClick={() => {
                      setActivePageIndex(index);
                      setCtaFeedback(false);
                    }}
                    onKeyDown={(e) => handlePageKeyDown(e, index)}
                    className="min-h-10 !px-2"
                  >
                    {page.label}
                  </Button>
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
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 90vw, 345px"
                  alt={activePreview.imageAlt}
                  width={1120}
                  height={625}
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={markImageFailed}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Voorbeeldafbeelding niet beschikbaar: ${activePreview.businessName}`}
                  className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center"
                >
                  <Store
                    className="h-6 w-6 opacity-60"
                    style={{ color: 'var(--ink-muted)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Voorbeeldafbeelding niet beschikbaar
                  </span>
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
            <div className="space-y-2.5 pb-0.5 sm:min-h-[178px] sm:pr-44 sm:pb-0 xl:pr-48">
              <div
                id={`hero-demo-content-${activePreview.id}`}
                aria-live="polite"
                aria-atomic="true"
              >
                <p
                  className="text-sm sm:text-base font-semibold leading-snug"
                  style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                >
                  {activePage.headline}
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {activePage.subline}
                </p>
              </div>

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
                  <Button
                    variant="primary"
                    size="xs"
                    ariaLabel={`Demo: ${activePreview.cta}`}
                    ariaControls={`hero-demo-feedback-${activePreview.id}`}
                    onClick={() => setCtaFeedback(true)}
                  >
                    {activePreview.cta}
                  </Button>
                  <Button
                    variant="link"
                    size="xs"
                    ariaControls={`hero-demo-content-${activePreview.id}`}
                    onClick={() => {
                      setActivePageIndex(1);
                      setCtaFeedback(false);
                    }}
                  >
                    <span>{activePreview.secondaryLinkLabel}</span>
                    <ArrowRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </Button>
                </div>
                <p
                  id={`hero-demo-feedback-${activePreview.id}`}
                  role="status"
                  aria-live="polite"
                  className="zg-caption"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {ctaFeedback ? 'Demo-actie: er wordt niets verstuurd of opgeslagen.' : ''}
                </p>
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
            <p className="mt-1 text-xs font-semibold leading-tight">
              {activePage.headline}
            </p>
            <p className="mt-1 text-xs leading-tight" style={{ color: 'var(--ink-secondary)' }}>
              {activePage.subline}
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
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 640px) 90vw, 345px"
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
