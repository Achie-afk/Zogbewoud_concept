import React from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick, type ThemeId } from '../utils/zogebouwd';
import { Logo } from './Logo';
import { Label } from './ui';

interface FooterProps {
  theme: ThemeId;
  onOpenPrivacy?: (triggerId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onOpenPrivacy }) => {
  const { brand, navigation, contact, footer } = siteContent;
  const prefersReduced = useReducedMotion();
  const [privacyNotice, setPrivacyNotice] = React.useState(false);

  return (
    <footer
      className="zg-on-dark pt-12 pb-10 sm:pt-16 sm:pb-16"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--ink-on-dark)',
      }}
    >
      <div className="zg-container">
        <div
          className="mb-10 flex flex-col items-start justify-between gap-5 border-b pb-8 sm:flex-row sm:items-end sm:gap-8"
          style={{ borderColor: 'var(--border-on-dark)' }}
        >
          <div className="max-w-2xl">
            <Label as="p" variant="on-dark" size="sm">
              Vrijblijvend kennismaken
            </Label>
            <p
              className="mt-2 font-semibold leading-tight"
              style={{
                color: 'var(--ink-on-dark)',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
              }}
            >
              Klaar om jouw volgende website stap te zetten?
            </p>
          </div>
          <a
            id="footer-contact-cta"
            href="#contact"
            onClick={(e) =>
              handleInPageAnchorClick(e, '#contact', {
                prefersReduced: Boolean(prefersReduced),
              })
            }
            className="zg-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
            style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--featured-cta-bg)',
              color: 'var(--featured-cta-ink)',
            }}
          >
            Bespreek jouw website
          </a>
        </div>

        <div className="grid gap-10 md:grid-cols-12">
          {/* Merk en slogan */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              onClick={(e) =>
                handleInPageAnchorClick(e, '#top', {
                  prefersReduced: Boolean(prefersReduced),
                })
              }
              className="inline-flex items-center py-1 transition-opacity hover:opacity-85 active:opacity-70"
              style={{ borderRadius: 'var(--radius-sm)' }}
              aria-label="ZoGebouwd, terug naar boven"
            >
              <Logo variant="full" surface="dark" theme={theme} />
            </a>
            <p
              className="zg-body max-w-sm"
              style={{ color: 'var(--ink-on-dark-muted)' }}
            >
              {brand.slogan}
            </p>
            <Label as="p" variant="on-dark">
              {brand.region}
            </Label>
          </div>

          {/* Navigatie ankers */}
          <div className="md:col-span-3">
            <p
              className="zg-label"
              style={{ color: 'var(--ink-on-dark)', fontFamily: 'var(--font-display)', fontWeight: 600 }}
            >
              Pagina
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) =>
                      handleInPageAnchorClick(e, item.href, {
                        prefersReduced: Boolean(prefersReduced),
                      })
                    }
                    className="font-medium underline-offset-4 hover:underline transition-opacity hover:opacity-90 active:opacity-70"
                    style={{ color: 'var(--ink-on-dark-muted)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) =>
                    handleInPageAnchorClick(e, '#contact', {
                      prefersReduced: Boolean(prefersReduced),
                    })
                  }
                  className="font-medium underline-offset-4 hover:underline transition-opacity hover:opacity-90 active:opacity-70"
                  style={{ color: 'var(--ink-on-dark-muted)' }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contactgegevens */}
          <div className="md:col-span-4">
            <p
              className="zg-label"
              style={{ color: 'var(--ink-on-dark)', fontFamily: 'var(--font-display)', fontWeight: 600 }}
            >
              Contact
            </p>
            <ul
              className="mt-4 space-y-2.5 text-sm leading-relaxed"
              style={{ color: 'var(--ink-on-dark-muted)' }}
            >
              <li>
                <a
                  href={contact.email.href}
                  className="font-medium underline underline-offset-4 transition-opacity hover:opacity-85 active:opacity-70"
                  style={{ color: 'var(--ink-on-dark)' }}
                >
                  {contact.email.address}
                </a>
              </li>
              <li>Werkgebied: {brand.region}</li>
            </ul>
          </div>
        </div>

        {/* Onderste juridische balk */}
        <div
          className="zg-caption mt-12 flex flex-col gap-3 border-t pt-7 sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: 'var(--border-on-dark)',
            color: 'var(--ink-on-dark-muted)',
          }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>{footer.copyright}</span>
            {!footer.legalLine.includes('[invullen]') && (
              <>
                <span aria-hidden="true">·</span>
                <span>{footer.legalLine}</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {/* TODO: Vervang privacyHref '#' door de echte privacyverklaring en verwijder "[nog maken]" */}
            {footer.privacyHref === '#' ? (
              <button
                id="footer-privacy-btn"
                type="button"
                onClick={() => {
                  setPrivacyNotice((prev) => !prev);
                  onOpenPrivacy?.('footer-privacy-btn');
                }}
                aria-expanded={privacyNotice}
                aria-label="Privacyverklaring, moet nog gemaakt worden"
                className="underline underline-offset-4 transition-opacity hover:opacity-90 active:opacity-70 text-left"
                style={{ color: 'var(--ink-on-dark-muted)' }}
              >
                {footer.privacyLabel} {footer.privacyStatus}
              </button>
            ) : (
              <a
                href={footer.privacyHref}
                className="underline underline-offset-4 transition-opacity hover:opacity-90 active:opacity-70"
                style={{ color: 'var(--ink-on-dark-muted)' }}
              >
                {footer.privacyLabel}
              </a>
            )}

            {privacyNotice && (
              <span role="status" aria-live="polite" style={{ color: 'var(--ink-on-dark)' }}>
                Wordt binnenkort toegevoegd.
              </span>
            )}

            <a
              id="footer-back-to-top"
              href="#top"
              onClick={(e) =>
                handleInPageAnchorClick(e, '#top', {
                  prefersReduced: Boolean(prefersReduced),
                })
              }
              className="group inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline transition-opacity hover:opacity-90 active:opacity-70 whitespace-nowrap"
              style={{ color: 'var(--ink-on-dark)' }}
            >
              <span>Naar boven</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
