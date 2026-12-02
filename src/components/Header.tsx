import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { ThemeId } from '../utils/zogebouwd';
import { Logo } from './Logo';

interface HeaderProps {
  activeSection: string | null;
  theme: ThemeId;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, theme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled ? 'py-2.5 backdrop-blur-md border-b' : 'py-4 border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--header-glass)' : 'transparent',
          borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg py-1 focus-visible:outline-2"
            aria-label="ZoGebouwd, terug naar boven"
          >
            <Logo variant="full" surface="light" theme={theme} />
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Hoofdnavigatie"
            className="hidden md:flex items-center gap-7"
          >
            {siteContent.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className="group relative py-1.5 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150"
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
            <a
              href={siteContent.headerCta.href}
              className="hidden md:inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <span>{siteContent.headerCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigatiemenu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border transition-colors"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--ink)',
              }}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobiel navigatiemenu"
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:hidden"
          style={{
            backgroundColor: 'var(--bg-base)',
            color: 'var(--ink)',
          }}
        >
          <div className="flex items-center justify-between">
            <a
              href="#top"
              onClick={handleLinkClick}
              aria-label="ZoGebouwd, terug naar boven"
            >
              <Logo variant="full" surface="light" theme={theme} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Sluit navigatiemenu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink)',
              }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobiele navigatie" className="my-auto flex flex-col gap-3">
            {siteContent.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'location' : undefined}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 text-xl font-semibold transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-5 w-5 opacity-60" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <a
              href={siteContent.headerCta.href}
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <span>{siteContent.headerCta.label}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
