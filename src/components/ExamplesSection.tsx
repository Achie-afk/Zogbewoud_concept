import React from 'react';
import { Coffee, Flower2, Croissant, Bike, MapPin, Calendar, ShoppingBag, Clock, Image as ImageIcon } from 'lucide-react';
import { siteContent, DemoProject } from '../data/siteContent';
import { Reveal } from './InteractiveElements';
import { Card, Label, SectionHeader } from './ui';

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
};

const ProjectIcon: React.FC<{ hue: DemoProject['accentHue']; color: string }> = ({ hue, color }) => {
  const props = { className: 'h-4 w-4 shrink-0', style: { color }, 'aria-hidden': true as const };
  switch (hue) {
    case 'coffee':
      return <Coffee {...props} />;
    case 'floral':
      return <Flower2 {...props} />;
    case 'bakery':
      return <Croissant {...props} />;
    case 'bike':
      return <Bike {...props} />;
  }
};

export const ExamplesSection: React.FC = () => {
  return (
    <section
      id={siteContent.examples.id}
      aria-labelledby="examples-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="zg-container">
        <SectionHeader
          id="examples-heading"
          eyebrow={siteContent.examples.eyebrow}
          title={siteContent.examples.title}
          subtitle={siteContent.examples.subtitle}
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {siteContent.examples.projects.map((project, index) => {
            const palette = ACCENT_TOKENS[project.accentHue];

            return (
              <Reveal key={project.id} delay={index * 0.07}>
                <Card
                  interactive
                  variant="default"
                  padding="md"
                  className="h-full"
                >
                  <article className="flex h-full flex-col justify-between gap-5">
                    <div>
                      {/* Rustige onomlijnde metadata boven voorbeeld */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          <Label variant="accent" size="sm">
                            {project.badge}
                          </Label>
                          <span aria-hidden="true" className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                            ·
                          </span>
                          <Label variant="muted" size="sm">
                            {project.tier}
                          </Label>
                        </div>
                      </div>

                      {/* Miniatuur-website volledig in CSS/SVG */}
                      <div
                        className="mt-4 overflow-hidden border"
                        style={{
                          borderRadius: 'var(--radius-md)',
                          borderColor: 'var(--border-hairline)',
                          background: palette.surface,
                        }}
                        aria-hidden="true"
                      >
                        {/* Mini browserbalk */}
                        <div
                          className="flex items-center justify-between border-b px-3.5 py-2"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-card)',
                          }}
                        >
                          <div className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full opacity-30" style={{ backgroundColor: 'var(--ink)' }} />
                            <span className="h-2 w-2 rounded-full opacity-20" style={{ backgroundColor: 'var(--ink)' }} />
                            <span className="h-2 w-2 rounded-full opacity-15" style={{ backgroundColor: 'var(--ink)' }} />
                          </div>
                          <span className="text-xs font-medium truncate" style={{ color: 'var(--ink-muted)' }}>
                            {project.domain}
                          </span>
                          <ProjectIcon hue={project.accentHue} color={palette.bar} />
                        </div>

                        {/* Miniatuur pagina-opbouw */}
                        <div className="p-4 sm:p-5">
                          <div className="grid grid-cols-12 gap-3.5 items-stretch">
                            <div className="col-span-7 flex flex-col justify-between">
                              <div>
                                <p
                                  className="text-xs font-semibold tracking-tight"
                                  style={{ color: palette.ink, fontFamily: 'var(--font-display)' }}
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
                                {project.accentHue === 'coffee' && <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'floral' && <ShoppingBag className="h-3.5 w-3.5 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'bakery' && <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'bike' && <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: palette.bar }} />}
                                <span>
                                  {project.highlightLabel}: {project.highlightValue}
                                </span>
                              </div>
                            </div>

                            {/* Herkenbaar fotovlak voor echte beelden later */}
                            <div
                              className="col-span-5 flex flex-col items-center justify-center border border-dashed p-2.5 text-center"
                              style={{
                                borderRadius: 'var(--radius-sm)',
                                borderColor: 'var(--border-strong)',
                                backgroundColor: 'var(--bg-card)',
                              }}
                            >
                              <ImageIcon className="h-4 w-4 opacity-50" style={{ color: 'var(--ink-muted)' }} />
                              <span className="mt-1 text-xs leading-snug font-medium" style={{ color: 'var(--ink-muted)' }}>
                                {project.photoPlaceholder}
                              </span>
                            </div>
                          </div>

                          {/* Mini functiestrook */}
                          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
                            {project.features.map((feat, featIndex) => (
                              <React.Fragment key={feat}>
                                <span
                                  className="text-xs font-medium"
                                  style={{ color: 'var(--ink-secondary)' }}
                                >
                                  {feat}
                                </span>
                                {featIndex < project.features.length - 1 && (
                                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                                    ·
                                  </span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Titel en uitleg */}
                    <div>
                      <h3 style={{ color: 'var(--ink)' }}>{project.name}</h3>
                      <p
                        className="zg-body mt-1.5"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.summary}
                      </p>
                    </div>
                  </article>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
