import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  getScrollProgress,
  getWrappedFocusIndex,
  handleInPageAnchorClick,
  navigateToAnchor,
  type ThemeId,
} from '../utils/zogebouwd';
import { Logo } from './Logo';
import { Button } from './ui';

interface HeaderProps {
  activeSection: string | null;
  theme: ThemeId;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, theme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const maxScrollableY = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(getScrollProgress(window.scrollY, maxScrollableY));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.body.style.overflow = '';
        setMobileOpen(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const closeMenuAndRestoreFocus = useCallback(() => {
    document.body.style.overflow = '';
    setMobileOpen(false);
    requestAnimationFrame(() => {
      document.getElementById('mobile-menu-trigger')?.focus();
    });
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById('mobile-menu-close')?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenuAndRestoreFocus();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const currentIndex = focusables.indexOf(document.activeElement as HTMLElement);
        const nextIndex = getWrappedFocusIndex(currentIndex, focusables.length, e.shiftKey);
        if (nextIndex >= 0) {
          e.preventDefault();
          focusables[nextIndex].focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, closeMenuAndRestoreFocus]);

  const handleDrawerNavClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);

    if (typeof window !== 'undefined') {
      requestAnimationFrame(() => {
        navigateToAnchor(href, {
          prefersReduced: Boolean(prefersReduced),
          fallbackFocusId: 'mobile-menu-trigger',
        });
      });
    }
  };

  return (
    <>
      <header
        data-scrolled={scrolled ? 'true' : 'false'}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled ? 'py-2.5 backdrop-blur-md border-b' : 'py-3 sm:py-4 border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--header-glass)' : 'transparent',
          borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
          boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
        }}
      >
        <div className="zg-container flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            id="header-brand-link"
            href="#top"
            onClick={(e) =>
              handleInPageAnchorClick(e, '#top', {
                prefersReduced: Boolean(prefersReduced),
              })
            }
            className="inline-flex items-center whitespace-nowrap shrink-0 px-2 py-1.5 focus-visible:outline-2"
            style={{
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-dark)',
            }}
            aria-label="ZoGebouwd, terug naar boven"
          >
            <Logo variant="full" surface="dark" theme={theme} />
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Hoofdnavigatie"
            className="hidden lg:flex items-center gap-5 lg:gap-7"
          >
            {siteContent.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) =>
                    handleInPageAnchorClick(e, item.href, {
                      prefersReduced: Boolean(prefersReduced),
                    })
                  }
                  aria-current={isActive ? 'location' : undefined}
                  className="zg-nav-link group relative py-1.5 text-[0.9375rem] font-medium whitespace-nowrap shrink-0"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-transform duration-200 origin-left ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (plus mobile menu button on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              href={siteContent.headerCta.href}
              onClick={(e) =>
                handleInPageAnchorClick(e, siteContent.headerCta.href, {
                  prefersReduced: Boolean(prefersReduced),
                })
              }
              variant="primary"
              size="sm"
              ariaCurrent={activeSection === siteContent.contact.id ? 'location' : undefined}
              className="hidden sm:inline-flex"
            >
              <span>{siteContent.headerCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              id="mobile-menu-trigger"
              variant="ghost"
              size="sm"
              onClick={() => setMobileOpen(true)}
              ariaLabel="Open navigatiemenu"
              ariaExpanded={mobileOpen}
              ariaControls="mobile-nav-drawer"
              className="lg:hidden !px-0 h-11 w-11"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Subtiele leesvoortgangslijn langs onderrand van vaste header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left"
          style={{
            backgroundColor: 'var(--accent)',
            opacity: scrolled ? 0.85 : 0,
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenuAndRestoreFocus}
              className="absolute inset-0"
              style={{ backgroundColor: 'var(--backdrop-scrim)' }}
            />

            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobiel navigatiemenu"
              initial={prefersReduced ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative ml-auto flex h-full w-full sm:max-w-sm flex-col justify-between overflow-y-auto overscroll-contain border-l p-6"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink)',
                boxShadow: 'var(--shadow-elevated)',
              }}
            >
              <div className="flex items-center justify-between">
                <a
                  href="#top"
                  onClick={(e) => handleDrawerNavClick(e, '#top')}
                  className="py-1"
                  style={{ borderRadius: 'var(--radius-sm)' }}
                  aria-label="ZoGebouwd, terug naar boven"
                >
                  <Logo variant="full" surface="light" theme={theme} />
                </a>
                <Button
                  id="mobile-menu-close"
                  variant="ghost"
                  size="sm"
                  onClick={closeMenuAndRestoreFocus}
                  ariaLabel="Sluit navigatiemenu"
                  className="!px-0 h-11 w-11"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>

              <nav aria-label="Mobiele navigatie" className="my-auto flex flex-col gap-2.5">
                {siteContent.navigation.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleDrawerNavClick(e, item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className="zg-drawer-link group flex min-h-[56px] items-center justify-between px-4 py-3.5 text-xl font-semibold"
                      style={{
                        borderRadius: 'var(--radius-lg)',
                        backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                        color: isActive ? 'var(--accent)' : 'var(--ink)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-5 w-5 opacity-60 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <Button
                  href={siteContent.headerCta.href}
                  onClick={(e) => handleDrawerNavClick(e, siteContent.headerCta.href)}
                  variant="primary"
                  size="lg"
                  fullWidth
                >
                  <span>{siteContent.headerCta.label}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
