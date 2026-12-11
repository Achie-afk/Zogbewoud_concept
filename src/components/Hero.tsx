import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick } from '../utils/zogebouwd';
import { Button } from './ui';

const HERO_VIDEO_RESTART_INTERVAL_MS = 30_000;

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const shouldPlayVideo = prefersReduced === false && !videoUnavailable;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldPlayVideo) return;

    const playVideo = () => {
      void video.play().catch(() => setVideoUnavailable(true));
    };

    playVideo();
    const restartInterval = window.setInterval(() => {
      if (video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      video.currentTime = 0;
      playVideo();
    }, HERO_VIDEO_RESTART_INTERVAL_MS);

    return () => window.clearInterval(restartInterval);
  }, [shouldPlayVideo]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden bg-[var(--bg-base)] pt-[4.25rem]"
      style={{ minHeight: 'min(52rem, 100svh)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[4.25rem] overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 18%, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 55%), linear-gradient(135deg, var(--logo-mark-bg) 0%, var(--bg-dark) 76%)',
          }}
        />

        {shouldPlayVideo && (
          <video
            ref={videoRef}
            aria-hidden="true"
            autoPlay
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            onError={() => setVideoUnavailable(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/hero-logo-blue.mp4" type="video/mp4" />
          </video>
        )}

        <div
          className="absolute inset-0"
          style={{
            background: shouldPlayVideo
              ? 'radial-gradient(ellipse at center, color-mix(in srgb, var(--bg-dark) 92%, transparent) 0%, color-mix(in srgb, var(--bg-dark) 68%, transparent) 48%, transparent 82%), linear-gradient(110deg, color-mix(in srgb, var(--logo-mark-bg) 82%, transparent) 0%, color-mix(in srgb, var(--bg-dark) 76%, transparent) 100%)'
              : 'transparent',
          }}
        />
      </div>

      <div className="zg-container zg-on-dark relative flex flex-1 items-center justify-center py-14 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="mb-5 text-xs font-semibold tracking-[0.18em] sm:text-sm"
            style={{ color: 'var(--ink-on-dark-muted)' }}
          >
            {siteContent.hero.label}
          </p>

          <h1
            id="hero-heading"
            className="mx-auto max-w-[20ch] text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[1.05] tracking-[-0.035em]"
            style={{
              color: 'var(--ink-on-dark)',
              fontFamily: 'var(--font-display)',
            }}
          >
            {siteContent.hero.title}
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:mt-7 sm:text-lg"
            style={{ color: 'var(--ink-on-dark-muted)' }}
          >
            {siteContent.hero.subtitle}
          </p>

          <Button
            href={siteContent.hero.primaryCta.href}
            onClick={(e) =>
              handleInPageAnchorClick(e, siteContent.hero.primaryCta.href, {
                prefersReduced: Boolean(prefersReduced),
              })
            }
            variant="primary"
            size="lg"
            className="mt-8 min-h-14 px-6 sm:mt-9"
          >
            <span>{siteContent.hero.primaryCta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
