import React from 'react';
import { Coffee, Flower2, Croissant, Bike, MapPin, Calendar, ShoppingBag, Clock, Image as ImageIcon } from 'lucide-react';
import { siteContent, DemoProject } from '../data/siteContent';
import { Reveal, SpotlightCard } from './InteractiveElements';

const ACCENT_PALETTES: Record<
  DemoProject['accentHue'],
  { surface: string; bar: string; ink: string; chip: string }
> = {
  coffee: {
    surface: 'linear-gradient(145deg, rgba(120, 82, 52, 0.09) 0%, rgba(120, 82, 52, 0.02) 100%)',
    bar: '#6F4E37',
    ink: '#4A3423',
    chip: 'rgba(111, 78, 55, 0.11)',
  },
  floral: {
    surface: 'linear-gradient(145deg, rgba(47, 111, 78, 0.09) 0%, rgba(47, 111, 78, 0.02) 100%)',
    bar: '#2F6F4E',
    ink: '#1E4A33',
    chip: 'rgba(47, 111, 78, 0.11)',
  },
  bakery: {
    surface: 'linear-gradient(145deg, rgba(180, 108, 42, 0.09) 0%, rgba(180, 108, 42, 0.02) 100%)',
    bar: '#A65E22',
    ink: '#6E3C12',
    chip: 'rgba(166, 94, 34, 0.11)',
  },
  bike: {
    surface: 'linear-gradient(145deg, rgba(37, 99, 235, 0.08) 0%, rgba(15, 23, 42, 0.03) 100%)',
    bar: '#1E40AF',
    ink: '#1E3A8A',
    chip: 'rgba(30, 64, 175, 0.10)',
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
      className="py-20 sm:py-28 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="examples-heading" style={{ color: 'var(--ink)' }}>
              {siteContent.examples.title}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteContent.examples.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {siteContent.examples.projects.map((project, index) => {
            const palette = ACCENT_PALETTES[project.accentHue];

            return (
              <Reveal key={project.id} delay={index * 0.07}>
                <SpotlightCard
                  className="h-full rounded-2xl border p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-hairline)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <article className="flex h-full flex-col justify-between gap-5">
                    <div>
                      {/* Duidelijk Voorbeeld-label + pakket */}
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                        >
                          {project.badge}
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {project.tier}
                        </span>
                      </div>

                      {/* Miniatuur-website volledig in CSS/SVG */}
                      <div
                        className="mt-4 overflow-hidden rounded-xl border"
                        style={{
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
                          <span className="text-[11px] font-medium truncate" style={{ color: 'var(--ink-muted)' }}>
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
                                  style={{ color: palette.ink }}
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
                                className="mt-3.5 inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium w-fit"
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  color: 'var(--ink)',
                                }}
                              >
                                {project.accentHue === 'coffee' && <Clock className="h-3 w-3 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'floral' && <ShoppingBag className="h-3 w-3 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'bakery' && <Calendar className="h-3 w-3 shrink-0" style={{ color: palette.bar }} />}
                                {project.accentHue === 'bike' && <MapPin className="h-3 w-3 shrink-0" style={{ color: palette.bar }} />}
                                <span>
                                  {project.highlightLabel}: {project.highlightValue}
                                </span>
                              </div>
                            </div>

                            {/* Herkenbaar fotovlak voor echte beelden later */}
                            <div
                              className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-dashed p-2.5 text-center"
                              style={{
                                borderColor: 'var(--border-strong)',
                                backgroundColor: 'var(--bg-card)',
                              }}
                            >
                              <ImageIcon className="h-4 w-4 opacity-50" style={{ color: 'var(--ink-muted)' }} />
                              <span className="mt-1 text-[10px] leading-tight font-medium" style={{ color: 'var(--ink-muted)' }}>
                                {project.photoPlaceholder}
                              </span>
                            </div>
                          </div>

                          {/* Mini functiestrook */}
                          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
                            {project.features.map((feat, featIndex) => (
                              <React.Fragment key={feat}>
                                <span
                                  className="text-[11px] font-medium"
                                  style={{ color: 'var(--ink-secondary)' }}
                                >
                                  {feat}
                                </span>
                                {featIndex < project.features.length - 1 && (
                                  <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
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
                        className="mt-1.5 text-sm sm:text-[0.95rem] leading-relaxed"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.summary}
                      </p>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
