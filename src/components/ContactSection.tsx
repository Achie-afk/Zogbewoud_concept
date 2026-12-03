import React, { useEffect, useState } from 'react';
import { Mail, MessageCircle, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  buildAdvisorContactLinks,
  PackageRecommendation,
} from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label } from './ui';

interface ContactSectionProps {
  attachedAdvice?: PackageRecommendation | null;
  onClearAttachedAdvice?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  attachedAdvice = null,
  onClearAttachedAdvice,
}) => {
  const { contact } = siteContent;
  const { emailHref, whatsappHref } = buildAdvisorContactLinks(
    attachedAdvice,
    contact.email.href,
    contact.whatsapp.href
  );
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const emailTextRef = React.useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const fallbackExecCopy = (): boolean => {
    try {
      const helper = document.createElement('textarea');
      helper.value = contact.email.address;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(helper);
      return succeeded;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    let copiedToClipboard = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(contact.email.address);
        copiedToClipboard = true;
      } catch {
        copiedToClipboard = fallbackExecCopy();
      }
    } else {
      copiedToClipboard = fallbackExecCopy();
    }

    if (copiedToClipboard) {
      setCopyStatus('copied');
      return;
    }

    // Laatste vangnet: selecteer het e-mailadres zichtbaar als het klembord geblokkeerd is
    if (emailTextRef.current && window.getSelection) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(emailTextRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setCopyStatus('fallback');
  };

  const copied = copyStatus === 'copied';

  return (
    <section
      id={contact.id}
      aria-labelledby="contact-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="zg-container">
        <Reveal>
          <Card variant="feature" padding="lg">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <Label as="p" variant="eyebrow" className="mb-3">
                  {contact.eyebrow}
                </Label>
                <h2 id="contact-heading" className="max-w-xl" style={{ color: 'var(--ink)' }}>
                  {contact.title}
                </h2>

                {/* TODO: Vul de echte reactietijd in werkdagen in */}
                <p className="zg-lead mt-4">
                  {contact.subtitlePrefix}
                  <span className="font-medium" style={{ color: 'var(--ink)' }}>
                    {contact.responseTimePlaceholder}
                  </span>
                  {contact.subtitleSuffix}
                </p>

                {attachedAdvice && (
                  <div
                    id="contact-attached-advice"
                    className="mt-6 flex items-start justify-between gap-4 border p-4"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="min-w-0">
                      <p
                        className="text-xs font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        Meegenomen uit de keuzehulp (vrijblijvende richtlijn)
                      </p>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                      >
                        {attachedAdvice.packageName} · {attachedAdvice.priceIndication}
                      </p>
                      <p className="mt-0.5 zg-caption" style={{ color: 'var(--ink-muted)' }}>
                        {attachedAdvice.maintenanceLabel} — geen bindende offerte.
                      </p>
                    </div>
                    {onClearAttachedAdvice && (
                      <Button
                        id="clear-attached-advice-btn"
                        variant="ghost"
                        size="xs"
                        onClick={onClearAttachedAdvice}
                        ariaLabel="Verwijder keuzehulp-advies"
                        className="min-h-[40px] shrink-0 !px-2.5"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Wis</span>
                      </Button>
                    )}
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    href={emailHref}
                    variant="primary"
                    size="md"
                    magnetic
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contact.email.label}</span>
                  </Button>

                  {/* TODO: Vervang het WhatsApp-nummer 31600000000 door het echte nummer */}
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    magnetic
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contact.whatsapp.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 opacity-75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Label
                    as="div"
                    variant="muted"
                    className="flex flex-wrap items-center gap-x-1.5 gap-y-2"
                  >
                    <span>E-mail:</span>
                    <span ref={emailTextRef}>{contact.email.address}</span>
                  </Label>

                  <Button
                    id="copy-email-btn"
                    variant="ghost"
                    size="xs"
                    onClick={handleCopyEmail}
                    ariaLabel={
                      copied
                        ? 'E-mailadres gekopieerd naar klembord'
                        : copyStatus === 'fallback'
                          ? 'E-mailadres geselecteerd om te kopiëren'
                          : `Kopieer e-mailadres ${contact.email.address}`
                    }
                    className="min-h-[44px] sm:min-h-[36px] !px-3 sm:!px-2.5"
                  >
                    {copied ? (
                      <Check
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {copied
                        ? 'Gekopieerd'
                        : copyStatus === 'fallback'
                          ? 'Geselecteerd'
                          : 'Kopieer'}
                    </span>
                  </Button>

                  <span aria-hidden="true" className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                    ·
                  </span>

                  {/* TODO: Vervang de WhatsApp-plaatshouder door het echte 06-nummer */}
                  <Label variant="muted">
                    WhatsApp: {contact.whatsapp.displayPlaceholder}
                  </Label>

                  <span className="sr-only" aria-live="polite">
                    {copied
                      ? `${contact.email.address} gekopieerd naar het klembord.`
                      : copyStatus === 'fallback'
                        ? `${contact.email.address} geselecteerd.`
                        : ''}
                  </span>
                </div>
              </div>

              <div
                className="lg:col-span-5 border-t pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 style={{ color: 'var(--ink)' }}>{contact.expectationsTitle}</h3>
                <ul className="mt-4 space-y-3.5">
                  {contact.expectations.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 zg-body"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
