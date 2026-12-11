import type React from 'react';
import { useState } from 'react';
import { ChevronDown, Store } from 'lucide-react';
import { siteContent, type DemoProject } from '../data/siteContent';
import { Button, SectionHeader } from './ui';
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

const FEATURED_PROJECT_IDS: ReadonlySet<string> = new Set([
  'koffiebar-de-kade',
  'bloemerij-lies',
  'rijwielhuis-aan-de-haven',
]);

export const ExamplesSection: React.FC = () => {
  const { examples } = siteContent;
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [failedImages, setFailedImages] = useState<Partial<Record<string, boolean>>>({});

  const featuredProjects = examples.projects.filter((project) => FEATURED_PROJECT_IDS.has(project.id));
  const additionalProjects = examples.projects.filter((project) => !FEATURED_PROJECT_IDS.has(project.id));

  const renderProject = (project: DemoProject) => {
    const image = PROJECT_IMAGES[project.accentHue];
    const imageFailed = Boolean(failedImages[project.id]);

    return (
      <article key={project.id} className="min-w-0">
        <div
          className="aspect-[4/3] overflow-hidden"
          style={{
            borderRadius: 'var(--radius-md)',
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
                setFailedImages((previous) => ({
                  ...previous,
                  [project.id]: true,
                }))
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={`Afbeelding niet beschikbaar: ${project.industry}`}
              className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
            >
              <Store className="h-6 w-6 opacity-55" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
              <span className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
                Afbeelding niet beschikbaar · {project.industry}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 style={{ color: 'var(--ink)' }}>{project.name}</h3>
            <p className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
              {project.industry}
            </p>
          </div>
          <p className="zg-body mt-2" style={{ color: 'var(--ink-secondary)' }}>
            {project.summary}
          </p>

          <details className="group mt-4 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
            <summary
              className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span>Meer over dit concept</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                style={{ color: 'var(--ink-muted)' }}
                aria-hidden="true"
              />
            </summary>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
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
        </div>
      </article>
    );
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

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map(renderProject)}
        </div>

        {additionalProjects.length > 0 && (
          <>
            <div className="mt-8 flex justify-center">
              <Button
                id="examples-show-more"
                type="button"
                variant="secondary"
                size="md"
                ariaExpanded={showAllProjects}
                ariaControls="additional-projects"
                onClick={() => setShowAllProjects((isShowing) => !isShowing)}
              >
                {showAllProjects ? 'Minder voorbeelden' : 'Meer voorbeelden'}
              </Button>
            </div>

            <div
              id="additional-projects"
              role="region"
              aria-label="Aanvullende demo-concepten"
              hidden={!showAllProjects}
              className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              {additionalProjects.map(renderProject)}
            </div>
          </>
        )}

        <div className="mt-10 space-y-2 border-t pt-6" style={{ borderColor: 'var(--border-hairline)' }}>
          <p className="zg-body max-w-[var(--measure-prose)]" style={{ color: 'var(--ink-secondary)' }}>
            {examples.honestyNotice}
          </p>
          <p className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
            {examples.legendLive}
          </p>
        </div>
      </div>
    </section>
  );
};
