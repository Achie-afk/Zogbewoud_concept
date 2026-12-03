import React from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { handleInPageAnchorClick, ThemeId } from '../utils/zogebouwd';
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
      className="zg-on-dark pt-14 pb-12 sm:pt-16 sm:pb-24"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--ink-on-dark)',
      }}
    >
      <div className="zg-container">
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

          {/* Contactgegevens (plaatshouders) */}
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
              {/* TODO: Vul telefoonnummer in */}
              <li>Telefoon: {footer.phonePlaceholder}</li>
              {/* TODO: Vul vestigingsadres in */}
              <li>Adres: {footer.addressPlaceholder}</li>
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
            <span aria-hidden="true">·</span>
            {/* TODO: Vul KVK-nummer en Btw-id in */}
            <span>{footer.legalLine}</span>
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
