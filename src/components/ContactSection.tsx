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
  ContactSubmissionResponse,
  isRealWhatsAppNumber,
  PackageRecommendation,
  validateContactInquiry,
} from '../utils/zogebouwd';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label } from './ui';

interface ContactSectionProps {
  attachedAdvice?: PackageRecommendation | null;
  selectedPackageChoice?: string | null;
  onClearAttachedAdvice?: () => void;
  onOpenPrivacy?: (triggerId: string) => void;
}

interface InquiryResultState {
  status: 'sent' | 'prepared';
  reason?: ContactSubmissionResponse['reason'];
  notice: string;
  inquiry: ReturnType<typeof buildContactInquiryMessage>;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  attachedAdvice = null,
  selectedPackageChoice = null,
  onClearAttachedAdvice,
  onOpenPrivacy,
}) => {
  const { contact } = siteContent;
  const hasRealWhatsApp = isRealWhatsAppNumber(contact.whatsapp.phoneNumber);
  const { emailHref, whatsappHref } = buildAdvisorContactLinks(
    attachedAdvice,
    contact.email.href,
    contact.whatsapp.href
  );

  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [messageCopyStatus, setMessageCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [whatsappPlaceholderOpen, setWhatsappPlaceholderOpen] = useState(false);
  const emailTextRef = React.useRef<HTMLSpanElement>(null);
  const messagePreviewRef = React.useRef<HTMLPreElement>(null);

  const [name, setName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [packageChoice, setPackageChoice] = useState<string>(
    contact.form.packageOptions[0]
  );
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [messageManuallyEdited, setMessageManuallyEdited] = useState(false);
  const [errors, setErrors] = useState<ContactInquiryErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [directDeliveryConfigured, setDirectDeliveryConfigured] = useState<boolean | null>(null);
  const [submissionResult, setSubmissionResult] = useState<InquiryResultState | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { directDeliveryConfigured?: boolean } | null) => {
        if (active && typeof data?.directDeliveryConfigured === 'boolean') {
          setDirectDeliveryConfigured(data.directDeliveryConfigured);
        }
      })
      .catch(() => {
        if (active) setDirectDeliveryConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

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
      setSubmissionResult(null);
    } else if (selectedPackageChoice) {
      const matched =
        contact.form.packageOptions.find((opt) =>
          opt
            .toLowerCase()
            .startsWith(selectedPackageChoice.split('(')[0].trim().toLowerCase())
        ) ?? selectedPackageChoice;
      setPackageChoice(matched);
      setSubmissionResult(null);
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

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactInquiry({ name, replyTo });
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) {
      setSubmissionResult(null);
      if (validationErrors.name) {
        document.getElementById('contact-name')?.focus();
      } else if (validationErrors.replyTo) {
        document.getElementById('contact-reply-to')?.focus();
      }
      return;
    }

    const built = buildContactInquiryMessage(
      { name, replyTo, packageChoice, message },
      attachedAdvice,
      { whatsappPhone: contact.whatsapp.phoneNumber }
    );

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          replyTo,
          packageChoice,
          message,
          website: honeypot,
          attachedAdvice: attachedAdvice
            ? {
                tierId: attachedAdvice.tierId,
                packageName: attachedAdvice.packageName,
                priceIndication: attachedAdvice.priceIndication,
                maintenanceLabel: attachedAdvice.maintenanceLabel,
              }
            : null,
        }),
      });

      const data = (await response.json().catch(() => null)) as ContactSubmissionResponse | null;

      if (response.status === 400 && data?.errors) {
        setErrors(data.errors);
        setSubmissionResult(null);
        return;
      }

      if (response.status === 429) {
        setSubmitError(
          data?.message ??
            'Te veel aanvragen achter elkaar. Wacht even of stuur direct een e-mail.'
        );
        return;
      }

      if (response.ok && data?.status === 'sent') {
        setSubmissionResult({
          status: 'sent',
          notice:
            data.message ??
            'Je aanvraag is rechtstreeks verstuurd naar Ahmad en Abdulkarim.',
          inquiry: data.inquiry ?? built,
        });
        return;
      }

      setSubmissionResult({
        status: 'prepared',
        reason: data?.reason ?? 'no_transport_configured',
        notice:
          data?.message ??
          'Dit bericht is gecontroleerd en klaargezet, maar nog niet automatisch verzonden. Verstuur het hieronder direct zelf.',
        inquiry: data?.inquiry ?? built,
      });
    } catch {
      setSubmissionResult({
        status: 'prepared',
        reason: 'delivery_fallback',
        notice:
          'Er was geen directe verzendverbinding beschikbaar. Je bericht is wel bewaard en klaargezet om hieronder zelf te versturen.',
        inquiry: built,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!submissionResult) return;
    const ok = await copyTextWithFallback(submissionResult.inquiry.body);
    if (ok) {
      setMessageCopyStatus('copied');
      return;
    }

    if (messagePreviewRef.current && window.getSelection) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(messagePreviewRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setMessageCopyStatus('fallback');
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

                    {hasRealWhatsApp ? (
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
                    ) : (
                      <Button
                        id="whatsapp-placeholder-btn"
                        variant="secondary"
                        size="md"
                        ariaExpanded={whatsappPlaceholderOpen}
                        onClick={() => setWhatsappPlaceholderOpen((prev) => !prev)}
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>WhatsApp {contact.whatsapp.displayPlaceholder}</span>
                      </Button>
                    )}
                  </div>

                  {!hasRealWhatsApp && whatsappPlaceholderOpen && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-3 zg-caption border p-3"
                      style={{
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      Het zakelijke WhatsApp-nummer moet nog ingevuld worden. Gebruik tot die tijd
                      e-mail ({contact.email.address}) of het formulier hiernaast.
                    </p>
                  )}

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
                        setSubmissionResult(null);
                        setSubmitError(null);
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
                        setSubmissionResult(null);
                        setSubmitError(null);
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
                        setSubmissionResult(null);
                        setSubmitError(null);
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
                        setSubmissionResult(null);
                        setSubmitError(null);
                      }}
                      placeholder={contact.form.messagePlaceholder}
                      className="zg-input mt-1.5 px-3.5 py-2.5"
                    />
                  </div>

                  {/* Onzichtbaar anti-spamveld voor automatische bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Laat dit veld leeg</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="text-sm font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="pt-1 flex flex-col gap-2">
                    <Button
                      id="contact-submit-btn"
                      type="submit"
                      variant="primary"
                      size="md"
                      fullWidth
                      disabled={isSubmitting}
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? 'Bezig met verwerken...'
                          : directDeliveryConfigured
                            ? 'Aanvraag versturen'
                            : contact.form.submitLabel}
                      </span>
                    </Button>
                    <p className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
                      {directDeliveryConfigured
                        ? 'Je aanvraag wordt na controle rechtstreeks verstuurd.'
                        : contact.form.directNotice}
                    </p>
                    <div
                      className="mt-1 border-t pt-3 flex flex-col gap-1.5"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <p className="zg-caption" style={{ color: 'var(--ink-muted)' }}>
                        {contact.form.privacyNotice}
                      </p>
                      {onOpenPrivacy && (
                        <div>
                          <Button
                            id="contact-privacy-btn"
                            variant="link"
                            size="xs"
                            onClick={() => onOpenPrivacy('contact-privacy-btn')}
                          >
                            {contact.form.privacyButtonLabel}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </form>

                {submissionResult && (
                  <div
                    id="contact-form-confirmation"
                    role="status"
                    aria-live="polite"
                    className="mt-5 border p-4 space-y-3.5"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-surface)',
                      borderColor:
                        submissionResult.status === 'sent'
                          ? 'var(--accent)'
                          : 'var(--border-strong)',
                    }}
                  >
                    <div>
                      <Label variant="accent" size="sm">
                        {submissionResult.status === 'sent'
                          ? 'Rechtstreeks verzonden'
                          : 'Alleen klaargezet — nog niet verzonden'}
                      </Label>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                      >
                        {submissionResult.status === 'sent'
                          ? 'Je aanvraag is verstuurd naar ZoGebouwd'
                          : 'Kies hoe je jouw bericht nu wilt versturen'}
                      </p>
                      <p className="mt-1 zg-caption" style={{ color: 'var(--ink-secondary)' }}>
                        {submissionResult.notice}
                      </p>
                    </div>

                    {submissionResult.status === 'prepared' && (
                      <>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Button
                            id="prepared-email-btn"
                            href={submissionResult.inquiry.emailHref}
                            variant="primary"
                            size="sm"
                          >
                            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Open in e-mail</span>
                          </Button>
                          {hasRealWhatsApp && (
                            <Button
                              id="prepared-whatsapp-btn"
                              href={submissionResult.inquiry.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="secondary"
                              size="sm"
                            >
                              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Stuur via WhatsApp</span>
                            </Button>
                          )}
                          <Button
                            id="prepared-copy-btn"
                            variant="ghost"
                            size="sm"
                            onClick={handleCopyPreparedMessage}
                          >
                            {messageCopyStatus === 'copied' ? (
                              <Check
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: 'var(--accent)' }}
                                aria-hidden="true"
                              />
                            ) : (
                              <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>
                              {messageCopyStatus === 'copied'
                                ? 'Bericht gekopieerd'
                                : messageCopyStatus === 'fallback'
                                  ? 'Tekst geselecteerd'
                                  : 'Kopieer bericht'}
                            </span>
                          </Button>
                        </div>

                        <div
                          className="border p-3"
                          style={{
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-hairline)',
                          }}
                        >
                          <p className="zg-caption font-medium" style={{ color: 'var(--ink-muted)' }}>
                            Klaargezet bericht:
                          </p>
                          <pre
                            ref={messagePreviewRef}
                            className="mt-1.5 whitespace-pre-wrap break-words text-xs leading-relaxed"
                            style={{
                              color: 'var(--ink-secondary)',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            {submissionResult.inquiry.body}
                          </pre>
                        </div>
                      </>
                    )}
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
