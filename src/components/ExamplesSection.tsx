import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BedDouble,
  Bike,
  Calendar,
  ChevronDown,
  Clock,
  Coffee,
  Croissant,
  Flower2,
  Info,
  MapPin,
  Paintbrush,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { siteContent, type DemoProject } from '../data/siteContent';
import { getArrowNavigationIndex, handleInPageAnchorClick } from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label, SectionHeader } from './ui';
import coffeeDemoImg from '../assets/images/demo_coffee_bar_1796288492421.webp';
import floralDemoImg from '../assets/images/demo_flower_shop_1796288493589.webp';
import bakeryDemoImg from '../assets/images/hero_bakery_preview_1796244703007.webp';
import workshopDemoImg from '../assets/images/hero_workshop_preview_1796244704024.webp';
import craftDemoImg from '../assets/images/demo_painter_craft_1796288872175.webp';
import stayDemoImg from '../assets/images/demo_coastal_guesthouse_1796288871506.webp';

interface ResponsiveProjectImage {
  src: string;
  srcSet: string;
}

const PROJECT_IMAGES: Record<DemoProject['accentHue'], ResponsiveProjectImage> = {
  coffee: {
    src: coffeeDemoImg,
    srcSet:
      '/images/responsive/demo_coffee_bar_1796288492421-480.webp 480w, /images/responsive/demo_coffee_bar_1796288492421-768.webp 768w, /images/responsive/demo_coffee_bar_1796288492421-1024.webp 1024w, /images/responsive/demo_coffee_bar_1796288492421-1100.webp 1100w',
  },
  floral: {
    src: floralDemoImg,
    srcSet:
      '/images/responsive/demo_flower_shop_1796288493589-480.webp 480w, /images/responsive/demo_flower_shop_1796288493589-768.webp 768w, /images/responsive/demo_flower_shop_1796288493589-1024.webp 1024w, /images/responsive/demo_flower_shop_1796288493589-1100.webp 1100w',
  },
  bakery: {
    src: bakeryDemoImg,
    srcSet:
      '/images/responsive/hero_bakery_preview_1796244703007-480.webp 480w, /images/responsive/hero_bakery_preview_1796244703007-768.webp 768w, /images/responsive/hero_bakery_preview_1796244703007-1024.webp 1024w, /images/responsive/hero_bakery_preview_1796244703007-1100.webp 1100w',
  },
  bike: {
    src: workshopDemoImg,
    srcSet:
      '/images/responsive/hero_workshop_preview_1796244704024-480.webp 480w, /images/responsive/hero_workshop_preview_1796244704024-768.webp 768w, /images/responsive/hero_workshop_preview_1796244704024-1024.webp 1024w, /images/responsive/hero_workshop_preview_1796244704024-1100.webp 1100w',
  },
  craft: {
    src: craftDemoImg,
    srcSet:
      '/images/responsive/demo_painter_craft_1796288872175-480.webp 480w, /images/responsive/demo_painter_craft_1796288872175-768.webp 768w, /images/responsive/demo_painter_craft_1796288872175-1024.webp 1024w, /images/responsive/demo_painter_craft_1796288872175-1100.webp 1100w',
  },
  stay: {
    src: stayDemoImg,
    srcSet:
      '/images/responsive/demo_coastal_guesthouse_1796288871506-480.webp 480w, /images/responsive/demo_coastal_guesthouse_1796288871506-768.webp 768w, /images/responsive/demo_coastal_guesthouse_1796288871506-1024.webp 1024w, /images/responsive/demo_coastal_guesthouse_1796288871506-1100.webp 1100w',
  },
};

const ACCENT_TOKENS: Record<
  DemoProject['accentHue'],
  { surface: string; bar: string; ink: string }
> = {
  coffee: {
    surface: 'var(--demo-coffee-surface)',
    bar: 'var(--demo-coffee-bar)',
    ink: 'var(--demo-coffee-ink)',
  },
  floral: {
    surface: 'var(--demo-floral-surface)',
    bar: 'var(--demo-floral-bar)',
    ink: 'var(--demo-floral-ink)',
  },
  bakery: {
    surface: 'var(--demo-bakery-surface)',
    bar: 'var(--demo-bakery-bar)',
    ink: 'var(--demo-bakery-ink)',
  },
  bike: {
    surface: 'var(--demo-bike-surface)',
    bar: 'var(--demo-bike-bar)',
    ink: 'var(--demo-bike-ink)',
  },
  craft: {
    surface: 'var(--demo-craft-surface)',
    bar: 'var(--demo-craft-bar)',
    ink: 'var(--demo-craft-ink)',
  },
  stay: {
    surface: 'var(--demo-stay-surface)',
    bar: 'var(--demo-stay-bar)',
    ink: 'var(--demo-stay-ink)',
  },
};

const ProjectIcon: React.FC<{ hue: DemoProject['accentHue']; color: string }> = ({
  hue,
  color,
}) => {
  const props = {
    className: 'h-4 w-4 shrink-0',
    style: { color },
    'aria-hidden': true as const,
  };
  switch (hue) {
    case 'coffee':
      return <Coffee {...props} />;
    case 'floral':
      return <Flower2 {...props} />;
    case 'bakery':
      return <Croissant {...props} />;
    case 'bike':
      return <Bike {...props} />;
    case 'craft':
      return <Paintbrush {...props} />;
    case 'stay':
      return <BedDouble {...props} />;
  }
};

type FilterTier = 'all' | 'start' | 'business' | 'maatwerk';

export const ExamplesSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { examples } = siteContent;
  const [activeFilter, setActiveFilter] = useState<FilterTier>('all');
  const [failedImages, setFailedImages] = useState<Partial<Record<string, boolean>>>({});

  const visibleProjects =
    activeFilter === 'all'
      ? examples.projects
      : examples.projects.filter((project) => project.tierId === activeFilter);

  const handleFilterKeyDown = (e: React.KeyboardEvent<HTMLElement>, index: number) => {
    const options = examples.filterOptions;
    const nextIndex = getArrowNavigationIndex(e.key, index, options.length, 'horizontal');
    if (nextIndex === null) return;
    e.preventDefault();
    const nextOption = options[nextIndex];
    if (!nextOption) return;
    setActiveFilter(nextOption.id);
    requestAnimationFrame(() => {
      document.getElementById(`examples-filter-${nextOption.id}`)?.focus();
    });
  };

  return (
    <section
      id={examples.id}
      aria-labelledby="examples-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="zg-container">
        <SectionHeader
          id="examples-heading"
          eyebrow={examples.eyebrow}
          title={examples.title}
          subtitle={examples.subtitle}
        />

        {/* Duidelijke uitleg van status + filter op pakkettype */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label={examples.filterLabel}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 border p-1"
            style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {examples.filterOptions.map((opt, idx) => {
              const active = activeFilter === opt.id;
              return (
                <Button
                  key={opt.id}
                  id={`examples-filter-${opt.id}`}
                  variant="segment"
                  size="sm"
                  active={active}
                  ariaPressed={active}
                  onClick={() => setActiveFilter(opt.id)}
                  onKeyDown={(e) => handleFilterKeyDown(e, idx)}
                  className="min-h-[44px] sm:min-h-[38px] !px-3.5"
                >
                  {opt.shortLabel}
                </Button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-1 zg-caption"
            style={{ color: 'var(--ink-muted)' }}
            aria-live="polite"
          >
            <span>
              <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                {visibleProjects.length}
              </strong>{' '}
              {visibleProjects.length === 1 ? 'demo-concept' : 'demo-concepten'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{examples.legendConcept}</span>
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 flex flex-col items-center gap-4 border p-6 text-center sm:p-8"
            style={{
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <Info
              className="h-6 w-6"
              style={{ color: 'var(--accent)' }}
              aria-hidden="true"
            />
            <div>
              <h3 style={{ color: 'var(--ink)' }}>Geen demo-concepten gevonden</h3>
              <p className="zg-body mt-2" style={{ color: 'var(--ink-secondary)' }}>
                Er zijn momenteel geen voorbeelden voor dit pakkettype. Kies een ander
                pakkettype of bekijk alle demo-concepten.
              </p>
            </div>
            <Button
              id="examples-show-all"
              variant="secondary"
              size="sm"
              onClick={() => setActiveFilter('all')}
              className="min-h-[44px]"
            >
              Bekijk alle demo-concepten
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2">
            {visibleProjects.map((project, index) => {
              const palette = ACCENT_TOKENS[project.accentHue];
              const image = PROJECT_IMAGES[project.accentHue];
              const imageFailed = Boolean(failedImages[project.id]);

              return (
                <Reveal key={project.id} delay={index * 0.06}>
                <Card
                  interactive
                  variant="default"
                  padding="md"
                  className="h-full min-w-0"
                >
                  <article className="flex h-full min-w-0 flex-col justify-between gap-5">
                    <div className="min-w-0">
                      {/* Rustige onomlijnde status- en type-aanduiding */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex flex-wrap items-center gap-2">
                          <Label variant="accent" size="sm">
                            {project.badge}
                          </Label>
                          <span
                            aria-hidden="true"
                            className="text-xs"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            ·
                          </span>
                          <Label variant="muted" size="sm">
                            {project.tier}
                          </Label>
                          <span
                            aria-hidden="true"
                            className="text-xs"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            ·
                          </span>
                          <Label variant="muted" size="sm">
                            {project.industry}
                          </Label>
                        </div>
                      </div>

                      {/* Miniatuur-website om stijl en mogelijkheden te beoordelen */}
                      <div
                        className="mt-4 min-w-0 overflow-hidden border"
                        style={{
                          borderRadius: 'var(--radius-md)',
                          borderColor: 'var(--border-hairline)',
                          background: palette.surface,
                        }}
                      >
                        {/* Mini browserbalk met duidelijke concept-aanduiding */}
                        <div
                          className="flex min-w-0 items-center justify-between gap-2 border-b px-3.5 py-2"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-card)',
                          }}
                        >
                          <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                            <span
                              className="h-2 w-2 rounded-full opacity-30"
                              style={{ backgroundColor: 'var(--ink)' }}
                            />
                            <span
                              className="h-2 w-2 rounded-full opacity-20"
                              style={{ backgroundColor: 'var(--ink)' }}
                            />
                            <span
                              className="h-2 w-2 rounded-full opacity-15"
                              style={{ backgroundColor: 'var(--ink)' }}
                            />
                          </div>
                          <span
                            className="min-w-0 flex-1 text-center text-xs font-medium truncate"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            Concept: {project.domain}
                          </span>
                          <ProjectIcon hue={project.accentHue} color={palette.bar} />
                        </div>

                        {/* Miniatuur pagina-opbouw: op mobiel foto eerst op volle breedte voor maximale scherpte */}
                        <div className="p-4 sm:p-5">
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 sm:items-stretch">
                            <div className="order-2 min-w-0 sm:order-1 sm:col-span-7 flex flex-col justify-between">
                              <div>
                                <p
                                  className="text-xs font-semibold tracking-tight"
                                  style={{
                                    color: palette.ink,
                                    fontFamily: 'var(--font-display)',
                                  }}
                                >
                                  {project.name}
                                </p>
                                <p
                                  className="mt-1.5 text-xs leading-relaxed"
                                  style={{ color: 'var(--ink-secondary)' }}
                                >
                                  {project.tagline}
                                </p>
                              </div>

                              <div
                                className="mt-3.5 inline-flex items-center gap-2 border-t pt-2.5 text-xs font-medium w-fit"
                                style={{
                                  borderColor: 'var(--border-hairline)',
                                  color: 'var(--ink)',
                                }}
                              >
                                {project.accentHue === 'coffee' && (
                                  <Clock
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: palette.bar }}
                                    aria-hidden="true"
                                  />
                                )}
                                {project.accentHue === 'floral' && (
                                  <ShoppingBag
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: palette.bar }}
                                    aria-hidden="true"
                                  />
                                )}
                                {(project.accentHue === 'bakery' ||
                                  project.accentHue === 'stay') && (
                                  <Calendar
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: palette.bar }}
                                    aria-hidden="true"
                                  />
                                )}
                                {(project.accentHue === 'bike' ||
                                  project.accentHue === 'craft') && (
                                  <MapPin
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: palette.bar }}
                                    aria-hidden="true"
                                  />
                                )}
                                <span>
                                  {project.highlightLabel}: {project.highlightValue}
                                </span>
                              </div>
                            </div>

                            {/* Scherpe conceptfoto met nette terugvalcontainer */}
                            <div
                              className="order-1 sm:order-2 sm:col-span-5 aspect-[4/3] overflow-hidden border"
                              style={{
                                borderRadius: 'var(--radius-sm)',
                                borderColor: 'var(--border-hairline)',
                                backgroundColor: 'var(--bg-card)',
                              }}
                            >
                              {!imageFailed ? (
                                <img
                                  src={image.src}
                                  srcSet={image.srcSet}
                                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                                  alt={project.imageAlt}
                                  width={960}
                                  height={717}
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  decoding="async"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [project.id]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div
                                  role="img"
                                  aria-label={`Afbeelding niet beschikbaar: ${project.industry}`}
                                  className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"
                                >
                                  <Store
                                    className="h-4 w-4 opacity-55"
                                    style={{ color: palette.bar }}
                                    aria-hidden="true"
                                  />
                                  <span
                                    className="text-xs font-medium leading-tight"
                                    style={{ color: 'var(--ink-muted)' }}
                                  >
                                    Afbeelding niet beschikbaar
                                  </span>
                                  <span
                                    className="text-xs leading-tight"
                                    style={{ color: 'var(--ink-muted)' }}
                                  >
                                    {project.industry}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Mini functiestrook + expliciete conceptvermelding */}
                          <div
                            className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              {project.features.map((feat, featIndex) => (
                                <React.Fragment key={feat}>
                                  <span
                                    className="text-xs font-medium"
                                    style={{ color: 'var(--ink-secondary)' }}
                                  >
                                    {feat}
                                  </span>
                                  {featIndex < project.features.length - 1 && (
                                    <span
                                      aria-hidden="true"
                                      className="text-xs"
                                      style={{ color: 'var(--ink-muted)' }}
                                    >
                                      ·
                                    </span>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Titel, uitleg, conceptvermelding en directe koppeling naar het pakket */}
                    <div className="space-y-3">
                      <div>
                        <h3 style={{ color: 'var(--ink)' }}>{project.name}</h3>
                        <p
                          className="zg-body mt-1.5"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <details
                        className="group border-t pt-3"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <summary
                          className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                          style={{
                            borderRadius: 'var(--radius-xs)',
                            color: 'var(--accent)',
                          }}
                        >
                          <span>Bekijk projectdoel, aanpak en uitkomst</span>
                          <ChevronDown
                            className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div>
                            <h4 className="zg-label" style={{ color: 'var(--ink)' }}>
                              Projectdoel
                            </h4>
                            <p className="zg-body mt-1" style={{ color: 'var(--ink-secondary)' }}>
                              {project.goal}
                            </p>
                          </div>
                          <div>
                            <h4 className="zg-label" style={{ color: 'var(--ink)' }}>
                              Aanpak in dit concept
                            </h4>
                            <p className="zg-body mt-1" style={{ color: 'var(--ink-secondary)' }}>
                              {project.approach}
                            </p>
                          </div>
                          <div className="sm:col-span-2">
                            <h4 className="zg-label" style={{ color: 'var(--ink)' }}>
                              Beoogde uitkomst
                            </h4>
                            <p className="zg-body mt-1" style={{ color: 'var(--ink-secondary)' }}>
                              {project.intendedOutcome}
                            </p>
                            <p className="zg-caption mt-2" style={{ color: 'var(--ink-muted)' }}>
                              {examples.detailDisclaimer}
                            </p>
                          </div>
                        </div>
                      </details>

                      <div
                        className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <span
                          className="zg-caption"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {project.conceptNote}
                        </span>
                        <Button
                          href="#aanbod"
                          onClick={(e) =>
                            handleInPageAnchorClick(e, '#aanbod', {
                              prefersReduced: Boolean(prefersReduced),
                            })
                          }
                          variant="link"
                          size="sm"
                        >
                          <span>Bekijk {project.tier}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </div>
                  </article>
                </Card>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Eerlijke verklaring onder het portfolio: geen verzonnen resultaten of reviews */}
        <div
          className="mt-10 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-start sm:justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-start gap-2.5 max-w-[var(--measure-prose)]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: 'var(--accent)' }}
              aria-hidden="true"
            />
            <p className="zg-body" style={{ color: 'var(--ink-secondary)' }}>
              {examples.honestyNotice}
            </p>
          </div>
          <Label variant="muted" size="sm" className="shrink-0">
            {examples.legendLive}
          </Label>
        </div>
      </div>
    </section>
  );
};
