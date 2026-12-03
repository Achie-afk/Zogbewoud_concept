import React, { useEffect, useState } from 'react';
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  Check,
  Copy,
  X,
  Send,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import {
  buildAdvisorContactLinks,
  buildContactInquiryMessage,
  ContactInquiryErrors,
  PackageRecommendation,
  validateContactInquiry,
} from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label } from './ui';

interface ContactSectionProps {
  attachedAdvice?: PackageRecommendation | null;
  selectedPackageChoice?: string | null;
  onClearAttachedAdvice?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  attachedAdvice = null,
  selectedPackageChoice = null,
  onClearAttachedAdvice,
}) => {
  const { contact } = siteContent;
  const { emailHref, whatsappHref } = buildAdvisorContactLinks(
    attachedAdvice,
    contact.email.href,
    contact.whatsapp.href
  );

  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [messageCopyStatus, setMessageCopyStatus] = useState<'idle' | 'copied'>('idle');
  const emailTextRef = React.useRef<HTMLSpanElement>(null);

  const [name, setName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [packageChoice, setPackageChoice] = useState<string>(
    contact.form.packageOptions[0]
  );
  const [message, setMessage] = useState('');
  const [messageManuallyEdited, setMessageManuallyEdited] = useState(false);
  const [errors, setErrors] = useState<ContactInquiryErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<ReturnType<
    typeof buildContactInquiryMessage
  > | null>(null);

  useEffect(() => {
    if (attachedAdvice) {
      const matched =
        contact.form.packageOptions.find((opt) =>
          opt.toLowerCase().startsWith(attachedAdvice.packageName.toLowerCase())
        ) ?? `${attachedAdvice.packageName} (${attachedAdvice.priceIndication})`;
      setPackageChoice(matched);
      if (!messageManuallyEdited) {
        setMessage(
          `Keuzehulp-richtlijn: ${attachedAdvice.packageName} (${attachedAdvice.priceIndication}). ${attachedAdvice.maintenanceLabel}.`
        );
      }
      setPreparedInquiry(null);
    } else if (selectedPackageChoice) {
      const matched =
        contact.form.packageOptions.find((opt) =>
          opt
            .toLowerCase()
            .startsWith(selectedPackageChoice.split('(')[0].trim().toLowerCase())
        ) ?? selectedPackageChoice;
      setPackageChoice(matched);
      setPreparedInquiry(null);
    }
  }, [attachedAdvice, selectedPackageChoice, contact.form.packageOptions, messageManuallyEdited]);

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  useEffect(() => {
    if (messageCopyStatus === 'idle') return;
    const timer = window.setTimeout(() => setMessageCopyStatus('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [messageCopyStatus]);

  const copyTextWithFallback = async (text: string): Promise<boolean> => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Valt terug op execCommand hieronder
      }
    }
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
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
    const copiedToClipboard = await copyTextWithFallback(contact.email.address);
    if (copiedToClipboard) {
      setCopyStatus('copied');
      return;
    }

    if (emailTextRef.current && window.getSelection) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(emailTextRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setCopyStatus('fallback');
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactInquiry({ name, replyTo });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedInquiry(null);
      if (validationErrors.name) {
        document.getElementById('contact-name')?.focus();
      } else if (validationErrors.replyTo) {
        document.getElementById('contact-reply-to')?.focus();
      }
      return;
    }

    const built = buildContactInquiryMessage(
      { name, replyTo, packageChoice, message },
      attachedAdvice
    );
    setPreparedInquiry(built);
  };

  const handleCopyPreparedMessage = async () => {
    if (!preparedInquiry) return;
    const ok = await copyTextWithFallback(preparedInquiry.body);
    if (ok) {
      setMessageCopyStatus('copied');
    }
  };

  const copied = copyStatus === 'copied';

  const packageSelectOptions = contact.form.packageOptions.includes(
    packageChoice as (typeof contact.form.packageOptions)[number]
  )
    ? contact.form.packageOptions
    : [packageChoice, ...contact.form.packageOptions];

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
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Linkerkolom: kennismaking, directe kanalen en verwachtingen */}
              <div className="lg:col-span-6 space-y-7">
                <div>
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

                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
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

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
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
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h3 style={{ color: 'var(--ink)' }}>{contact.expectationsTitle}</h3>
                  <ul className="mt-3.5 space-y-3">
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

              {/* Rechterkolom: contactformulier met automatische overname van keuzehulp-advies */}
              <div
                className="lg:col-span-6 border-t pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 style={{ color: 'var(--ink)' }}>{contact.form.title}</h3>
                <p className="zg-body mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  {contact.form.subtitle}
                </p>

                {attachedAdvice && (
                  <div
                    id="contact-attached-advice"
                    className="mt-5 flex items-start justify-between gap-4 border p-4"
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
                        className="min-h-[44px] sm:min-h-[36px] shrink-0 !px-2.5"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Wis</span>
                      </Button>
                    )}
                  </div>
                )}

                <form
                  id="contact-form"
                  noValidate
                  onSubmit={handleFormSubmit}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                        setPreparedInquiry(null);
                      }}
                      placeholder={contact.form.namePlaceholder}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="zg-input mt-1.5 min-h-[44px] px-3.5 py-2.5"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-reply-to"
                      className="block text-sm font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {contact.form.replyToLabel}
                    </label>
                    <input
                      id="contact-reply-to"
                      name="replyTo"
                      type="text"
                      autoComplete="email"
                      value={replyTo}
                      onChange={(e) => {
                        setReplyTo(e.target.value);
                        if (errors.replyTo) {
                          setErrors((prev) => ({ ...prev, replyTo: undefined }));
                        }
                        setPreparedInquiry(null);
                      }}
                      placeholder={contact.form.replyToPlaceholder}
                      aria-invalid={errors.replyTo ? 'true' : undefined}
                      aria-describedby={errors.replyTo ? 'contact-reply-to-error' : undefined}
                      className="zg-input mt-1.5 min-h-[44px] px-3.5 py-2.5"
                    />
                    {errors.replyTo && (
                      <p
                        id="contact-reply-to-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        {errors.replyTo}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-package"
                      className="block text-sm font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {contact.form.packageLabel}
                    </label>
                    <select
                      id="contact-package"
                      name="packageChoice"
                      value={packageChoice}
                      onChange={(e) => {
                        setPackageChoice(e.target.value);
                        setPreparedInquiry(null);
                      }}
                      className="zg-input mt-1.5 min-h-[44px] px-3.5 py-2.5"
                    >
                      {packageSelectOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setMessageManuallyEdited(true);
                        setPreparedInquiry(null);
                      }}
                      placeholder={contact.form.messagePlaceholder}
                      className="zg-input mt-1.5 px-3.5 py-2.5"
                    />
                  </div>

                  <div className="pt-1 flex flex-col gap-2">
                    <Button
                      id="contact-submit-btn"
                      type="submit"
                      variant="primary"
                      size="md"
                      fullWidth
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{contact.form.submitLabel}</span>
                    </Button>
                    <p className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
                      {contact.form.directNotice}
                    </p>
                  </div>
                </form>

                {preparedInquiry && (
                  <div
                    id="contact-form-confirmation"
                    role="status"
                    aria-live="polite"
                    className="mt-5 border p-4 space-y-3.5"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--accent-border)',
                    }}
                  >
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                      >
                        Je bericht staat klaar om te versturen
                      </p>
                      <p className="mt-1 zg-caption" style={{ color: 'var(--ink-secondary)' }}>
                        Kies hieronder hoe je de aanvraag direct naar Ahmad en Abdulkarim wilt sturen.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Button
                        id="prepared-email-btn"
                        href={preparedInquiry.emailHref}
                        variant="primary"
                        size="sm"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Open in e-mail</span>
                      </Button>
                      <Button
                        id="prepared-whatsapp-btn"
                        href={preparedInquiry.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                      >
                        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Stuur via WhatsApp</span>
                      </Button>
                      <Button
                        id="prepared-copy-btn"
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyPreparedMessage}
                      >
                        {messageCopyStatus === 'copied' ? (
                          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {messageCopyStatus === 'copied'
                            ? 'Bericht gekopieerd'
                            : 'Kopieer bericht'}
                        </span>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
