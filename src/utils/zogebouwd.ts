export type ThemeId = 'modern-blue' | 'warm-minimalism';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  shortLabel: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  { id: 'modern-blue', label: 'Modern Blue (Standaard)', shortLabel: 'Modern Blue' },
  { id: 'warm-minimalism', label: 'Warm Minimalism', shortLabel: 'Warm Minimalism' },
];

export function resolveTheme(value: unknown): ThemeId {
  return value === 'warm-minimalism' ? 'warm-minimalism' : 'modern-blue';
}

export function getOppositeTheme(theme: ThemeId): ThemeId {
  return theme === 'modern-blue' ? 'warm-minimalism' : 'modern-blue';
}

export interface SectionPosition {
  id: string;
  top: number;
  bottom: number;
}

export interface ActiveSectionOptions {
  atBottom?: boolean;
}

/**
 * Bepaalt welke navigatiesectie actief is op basis van de huidige scrollpositie.
 * Wanneer de bezoeker helemaal onderaan de pagina is, wordt de laatste sectie actief.
 */
export function getActiveSectionId(
  sections: SectionPosition[],
  scrollOffset = 140,
  options: ActiveSectionOptions = {}
): string | null {
  if (sections.length === 0) return null;
  if (options.atBottom) {
    return sections[sections.length - 1].id;
  }

  let activeId: string | null = null;
  for (const section of sections) {
    if (section.top <= scrollOffset && section.bottom > scrollOffset) {
      return section.id;
    }
    if (section.top <= scrollOffset) {
      activeId = section.id;
    }
  }
  return activeId;
}

/**
 * Bepaalt of de pagina tot (vrijwel) helemaal onderaan is gescrold.
 */
export function isScrolledToBottom(
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
  threshold = 8
): boolean {
  if (documentHeight <= 0 || viewportHeight <= 0) return false;
  if (documentHeight <= viewportHeight) return false;
  return scrollY + viewportHeight >= documentHeight - threshold;
}

/**
 * Berekent een begrensde leesvoortgang tussen 0 en 1.
 */
export function getScrollProgress(scrollY: number, maxScrollableY: number): number {
  if (maxScrollableY <= 0 || scrollY <= 0) return 0;
  return Math.min(1, scrollY / maxScrollableY);
}

/**
 * Haalt alle zichtbare tekstuele plaatshouders (tussen blokhaken) uit een tekst of datastructuur.
 */
export function extractPlaceholders(input: unknown): string[] {
  const found = new Set<string>();
  const pattern = /\[[^\]]+\]/g;

  const walk = (value: unknown) => {
    if (typeof value === 'string') {
      const matches = value.match(pattern);
      if (matches) {
        for (const m of matches) {
          found.add(m);
        }
      }
      return;
    }
    if (Array.isArray(value)) {
      for (const item of value) walk(item);
      return;
    }
    if (value && typeof value === 'object') {
      for (const prop of Object.values(value)) {
        walk(prop);
      }
    }
  };

  walk(input);
  return Array.from(found);
}

/**
 * Bepaalt de volgende focusindex bij Tab of Shift+Tab binnen een modale dialoog.
 */
export function getWrappedFocusIndex(
  currentIndex: number,
  total: number,
  shiftKey: boolean
): number {
  if (total <= 0) return -1;

  if (shiftKey) {
    if (currentIndex <= 0 || currentIndex >= total) {
      return total - 1;
    }
    return currentIndex - 1;
  }

  if (currentIndex < 0 || currentIndex >= total - 1) {
    return 0;
  }
  return currentIndex + 1;
}

/**
 * Normaliseert een interne anker-href naar het doel-ID op de pagina.
 */
export function resolveNavigationTargetId(href: string): string | null {
  if (!href || !href.startsWith('#')) return null;
  const id = href.slice(1).trim();
  return id.length > 0 ? id : null;
}

/**
 * Kiest een geldig branchevoorbeeld uit de hero-lijst of valt terug op het eerste item.
 */
export function resolveHeroPreview<T extends { id: string }>(
  previews: readonly T[],
  selectedId: string
): T | null {
  if (previews.length === 0) return null;
  return previews.find((item) => item.id === selectedId) ?? previews[0];
}

export interface AnchorNavigationOptions {
  prefersReduced?: boolean;
  fallbackFocusId?: string;
  pushHistory?: boolean;
}

/**
 * Bepaalt of een interne ankerklik een nieuwe browsergeschiedenis-stap moet toevoegen
 * zodat de knoppen Vorige en Volgende tussen bezochte secties blijven werken.
 */
export function shouldPushHistoryState(currentHash: string, targetHref: string): boolean {
  if (!resolveNavigationTargetId(targetHref)) return false;
  return currentHash !== targetHref;
}

/**
 * Navigeert soepel naar een intern anker, houdt rekening met vaste headerruimte
 * en verplaatst toetsenbordfocus naar de doelkop zodat navigeren toegankelijk blijft.
 */
export function navigateToAnchor(
  href: string,
  options: AnchorNavigationOptions = {}
): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const targetId = resolveNavigationTargetId(href);
  if (!targetId) return false;

  const behavior: ScrollBehavior = options.prefersReduced ? 'auto' : 'smooth';
  const shouldPush =
    options.pushHistory !== false &&
    shouldPushHistoryState(window.location.hash, href);

  if (shouldPush) {
    window.history.pushState({ anchor: targetId }, '', href);
  } else if (window.location.hash !== href) {
    window.history.replaceState({ anchor: targetId }, '', href);
  }

  if (targetId === 'top') {
    window.scrollTo({ top: 0, behavior });
    document.getElementById('header-brand-link')?.focus({ preventScroll: true });
    return true;
  }

  const targetEl = document.getElementById(targetId);
  if (!targetEl) {
    if (options.fallbackFocusId) {
      document.getElementById(options.fallbackFocusId)?.focus();
    }
    return false;
  }

  targetEl.scrollIntoView({ behavior, block: 'start' });
  const focusTarget = targetEl.querySelector<HTMLElement>('h1, h2') ?? targetEl;
  if (!focusTarget.hasAttribute('tabindex')) {
    focusTarget.setAttribute('tabindex', '-1');
  }
  focusTarget.focus({ preventScroll: true });
  return true;
}

/**
 * Synchroniseert scrollpositie en toetsenbordfocus bij browser Vorige/Volgende (popstate).
 */
export function syncScrollToHash(
  hash: string,
  options: Pick<AnchorNavigationOptions, 'prefersReduced'> = {}
): boolean {
  const targetHref = hash && hash.startsWith('#') && hash.length > 1 ? hash : '#top';
  return navigateToAnchor(targetHref, {
    prefersReduced: options.prefersReduced,
    pushHistory: false,
  });
}

export interface AnchorClickEventLike {
  defaultPrevented: boolean;
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  preventDefault: () => void;
}

/**
 * Bepaalt of een klik op een interne ankerlink onderschept moet worden voor soepele navigatie.
 */
export function shouldHandleInPageAnchor(
  href: string,
  event: Pick<
    AnchorClickEventLike,
    'defaultPrevented' | 'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey'
  >
): boolean {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  return resolveNavigationTargetId(href) !== null;
}

/**
 * Gemeenschappelijke klikhandler voor interne ankerlinks met vloeiend scrollen en focusbeheer.
 */
export function handleInPageAnchorClick(
  event: AnchorClickEventLike,
  href: string,
  options: AnchorNavigationOptions = {}
): boolean {
  if (!shouldHandleInPageAnchor(href, event)) {
    return false;
  }
  event.preventDefault();
  return navigateToAnchor(href, options);
}

/**
 * Centrale rustige bewegingsconstanten voor subtiele, niet-afleidende animaties.
 */
export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

export const MOTION_DURATION = {
  fast: 0.18,
  base: 0.26,
  enter: 0.34,
} as const;

export type RevealMotionConfig =
  | { enabled: false }
  | {
      enabled: true;
      initial: { opacity: 0; y: number };
      whileInView: { opacity: 1; y: 0 };
      viewport: { once: true; amount: number };
      transition: {
        duration: number;
        delay: number;
        ease: typeof MOTION_EASE;
      };
    };

/**
 * Geeft begrensde scroll-reveal configuratie terug en schakelt beweging volledig uit bij reduced-motion.
 */
export function getRevealMotionConfig(
  prefersReduced: boolean,
  delay = 0,
  y = 12
): RevealMotionConfig {
  if (prefersReduced) {
    return { enabled: false };
  }

  const clampedDelay = Math.max(0, Math.min(0.24, delay));
  const clampedY = Math.max(0, Math.min(16, y));

  return {
    enabled: true,
    initial: { opacity: 0, y: clampedY },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: {
      duration: MOTION_DURATION.enter,
      delay: clampedDelay,
      ease: MOTION_EASE,
    },
  };
}

export interface PanelMotionConfig {
  enabled: boolean;
  duration: number;
  ease: typeof MOTION_EASE;
}

/**
 * Geeft rustige overgangsinstellingen terug voor panelen en accordeons.
 */
export function getPanelMotionConfig(prefersReduced: boolean): PanelMotionConfig {
  return {
    enabled: !prefersReduced,
    duration: prefersReduced ? 0 : MOTION_DURATION.base,
    ease: MOTION_EASE,
  };
}

export type AdvisorScopeAnswer = 'single' | 'multi' | 'custom';
export type AdvisorInteractionAnswer = 'contact' | 'forms' | 'portal';
export type AdvisorMaintenanceAnswer = 'self' | 'service' | 'unsure';
export type AdvisorTimelineAnswer = 'fast' | 'normal' | 'flexible';

export interface AdvisorAnswers {
  scope?: AdvisorScopeAnswer;
  interaction?: AdvisorInteractionAnswer;
  maintenance?: AdvisorMaintenanceAnswer;
  timeline?: AdvisorTimelineAnswer;
}

export type RecommendedTierId = 'start' | 'business' | 'maatwerk';

export interface PackageRecommendation {
  tierId: RecommendedTierId;
  packageName: string;
  priceIndication: string;
  durationIndication: string;
  maintenanceLabel: string;
  maintenanceNote: string;
  summary: string;
  answerSummary: string[];
  reasons: string[];
  timelineCaveat: string | null;
  disclaimer: string;
}

const PACKAGE_META: Record<
  RecommendedTierId,
  { name: string; price: string; duration: string; scopeSummary: string }
> = {
  start: {
    name: 'Start-website',
    price: '€200 – €250 eenmalig',
    duration: '1 tot 3 dagen',
    scopeSummary:
      'Eén overzichtspagina met jouw aanbod, foto’s, openingstijden en directe contactknoppen (bellen, appen en Google Maps).',
  },
  business: {
    name: 'Business-website',
    price: '€400 – €450 eenmalig',
    duration: '1 tot 2 weken',
    scopeSummary:
      'Meerdere aparte pagina’s voor jouw diensten en bedrijf, inclusief contact-, offerte- of reserveringsformulieren.',
  },
  maatwerk: {
    name: 'Maatwerk',
    price: 'vanaf €600 eenmalig',
    duration: '2 tot 4 weken',
    scopeSummary:
      'Speciaal gebouwde onderdelen op maat, zoals een klantportaal, afsprakenplanner, eigen gegevensopslag of online betalingen.',
  },
};

const SCOPE_ANSWER_LABEL: Record<AdvisorScopeAnswer, string> = {
  single: 'Opbouw: alles overzichtelijk op één pagina',
  multi: 'Opbouw: meerdere losse pagina’s',
  custom: 'Opbouw: uitgebreide site met eigen bedrijfsfuncties',
};

const INTERACTION_ANSWER_LABEL: Record<AdvisorInteractionAnswer, string> = {
  contact: 'Actie: direct bellen, appen en route bekijken',
  forms: 'Actie: offerte- of reserveringsformulier',
  portal: 'Actie: klantportaal, inloggen of online betalen',
};

const MAINTENANCE_ANSWER_LABEL: Record<AdvisorMaintenanceAnswer, string> = {
  self: 'Onderhoud: na oplevering zelf regelen (eenmalig)',
  service: 'Onderhoud: Website Service (€35 – €40/mnd, optioneel)',
  unsure: 'Onderhoud: voorkeur bespreken tijdens kennismaking',
};

const TIMELINE_ANSWER_LABEL: Record<AdvisorTimelineAnswer, string> = {
  fast: 'Planning: zo snel mogelijk (enkele dagen)',
  normal: 'Planning: binnen 1 tot 2 weken',
  flexible: 'Planning: ruimte voor maatwerk (2 tot 4 weken)',
};

/**
 * Berekent een eerlijk, niet-bindend pakketadvies op basis van alle vier antwoorden in de keuzehulp.
 */
export function recommendWebsitePackage(
  answers: AdvisorAnswers
): PackageRecommendation | null {
  const { scope, interaction, maintenance, timeline } = answers;
  if (!scope || !interaction || !maintenance || !timeline) {
    return null;
  }

  let tierId: RecommendedTierId = 'start';
  if (interaction === 'portal' || scope === 'custom') {
    tierId = 'maatwerk';
  } else if (scope === 'multi' || interaction === 'forms') {
    tierId = 'business';
  }

  const meta = PACKAGE_META[tierId];
  const reasons: string[] = [];

  if (tierId === 'maatwerk') {
    reasons.push(
      interaction === 'portal'
        ? 'Voor klantaccounts, inloggen of online betalingen is maatwerkbouw nodig.'
        : 'Je kiest voor een uitgebreide website met functies op maat rond je bedrijfsproces.'
    );
  } else if (tierId === 'business') {
    reasons.push(
      scope === 'multi' && interaction === 'forms'
        ? 'Meerdere losse pagina’s combineren met offerte- of reserveringsformulieren past precies bij Business.'
        : interaction === 'forms'
          ? 'Omdat je aanvragen of reserveringen via een formulier wilt ontvangen, is Business het passende startpunt.'
          : 'Meerdere aparte pagina’s voor je diensten en bedrijf vallen binnen de Business-website.'
    );
  } else {
    reasons.push(
      'Eén heldere pagina met directe contactknoppen en route sluit zonder overbodige extra’s aan bij de Start-website.'
    );
  }

  let maintenanceLabel = 'Onderhoud later kiezen (optioneel)';
  let maintenanceNote =
    'Tijdens de kennismaking bekijken we vrijblijvend of zelf beheren of Website Service (€35 – €40 per maand) het handigst is.';

  if (maintenance === 'service') {
    maintenanceLabel = 'Website Service (€35 – €40 per maand, optioneel)';
    maintenanceNote =
      'Je wilt hosting en kleine aanpassingen uitbesteden; Website Service is hiervoor een vrijwillige aanvulling die maandelijks opzegbaar blijft.';
  } else if (maintenance === 'self') {
    maintenanceLabel = 'Eenmalige oplevering (geen maandabonnement)';
    maintenanceNote =
      'Je betaalt alleen voor de bouw en regelt kleine zaken daarna zelf, zonder vaste maandkosten bij ZoGebouwd.';
  }
  reasons.push(maintenanceNote);

  let timelineCaveat: string | null = null;
  if (tierId === 'maatwerk' && (timeline === 'fast' || timeline === 'normal')) {
    timelineCaveat =
      'Planning: voor maatwerk functies zoals een portaal of betalingen is doorgaans 2 tot 4 weken bouwtijd nodig.';
  } else if (tierId === 'business' && timeline === 'fast') {
    timelineCaveat =
      interaction === 'forms'
        ? 'Planning: meerdere pagina’s en formulieren vragen meestal 1 tot 2 weken om zorgvuldig op te leveren en te testen.'
        : 'Planning: meerdere losse pagina’s vragen meestal 1 tot 2 weken om zorgvuldig op te leveren en te testen.';
  } else {
    reasons.push(
      `De verwachte bouwtijd van ${meta.duration} past goed bij jouw gewenste planning.`
    );
  }

  const answerSummary = [
    SCOPE_ANSWER_LABEL[scope],
    INTERACTION_ANSWER_LABEL[interaction],
    MAINTENANCE_ANSWER_LABEL[maintenance],
    TIMELINE_ANSWER_LABEL[timeline],
  ];

  return {
    tierId,
    packageName: meta.name,
    priceIndication: meta.price,
    durationIndication: meta.duration,
    maintenanceLabel,
    maintenanceNote,
    summary: meta.scopeSummary,
    answerSummary,
    reasons,
    timelineCaveat,
    disclaimer:
      'Dit advies is een vrijblijvende richtlijn op basis van jouw antwoorden en geen bindende offerte. Na een kennismaking ontvang je vooraf een vaste prijsopgave.',
  };
}

/**
 * Stelt veilige vooraf ingevulde contactlinks samen op basis van een keuzehulp-advies.
 */
export function buildAdvisorContactLinks(
  recommendation: PackageRecommendation | null,
  emailHref: string,
  whatsappHref: string
): { emailHref: string; whatsappHref: string } {
  if (!recommendation) {
    return { emailHref, whatsappHref };
  }

  const subject = `Kennismaking ZoGebouwd – indicatie ${recommendation.packageName}`;
  const summaryLines = [
    'Hallo Ahmad en Abdulkarim,',
    '',
    `Ik heb de keuzehulp ingevuld en kwam uit op: ${recommendation.packageName} (${recommendation.priceIndication}, vrijblijvende richtlijn).`,
    `Voorkeur voor onderhoud: ${recommendation.maintenanceLabel}.`,
    ...recommendation.answerSummary.map((line) => `- ${line}`),
    '',
    'Ik wil graag vrijblijvend bespreken wat bij mijn bedrijf past.',
  ].join('\n');

  const mailSeparator = emailHref.includes('?') ? '&' : '?';
  const waSeparator = whatsappHref.includes('?') ? '&' : '?';

  return {
    emailHref: `${emailHref}${mailSeparator}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryLines)}`,
    whatsappHref: `${whatsappHref}${waSeparator}text=${encodeURIComponent(summaryLines)}`,
  };
}

export interface ContactInquiryInput {
  name: string;
  replyTo: string;
  packageChoice: string;
  message: string;
}

export interface ContactInquiryErrors {
  name?: string;
  replyTo?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Controleert invoer van het contactformulier op geldige naam en e-mailadres of telefoonnummer.
 */
export function validateContactInquiry(
  input: Pick<ContactInquiryInput, 'name' | 'replyTo'>
): ContactInquiryErrors {
  const errors: ContactInquiryErrors = {};
  const trimmedName = input.name.trim();
  const trimmedReplyTo = input.replyTo.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Vul je naam of bedrijfsnaam in (minimaal 2 tekens).';
  }

  const digitCount = trimmedReplyTo.replace(/\D/g, '').length;
  const looksLikePhone =
    digitCount >= 8 && /^[+\d\s()-]+$/.test(trimmedReplyTo);
  const looksLikeEmail = EMAIL_PATTERN.test(trimmedReplyTo);

  if (!trimmedReplyTo) {
    errors.replyTo = 'Vul een e-mailadres of telefoonnummer in zodat we kunnen reageren.';
  } else if (!looksLikeEmail && !looksLikePhone) {
    errors.replyTo =
      'Vul een geldig e-mailadres (bijv. naam@bedrijf.nl) of telefoonnummer in.';
  }

  return errors;
}

/**
 * Controleert of het ingestelde WhatsApp-nummer een echt telefoonnummer is in plaats van de testplaatshouder.
 */
export function isRealWhatsAppNumber(phoneNumber: string): boolean {
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.length < 9) return false;
  if (phoneNumber.includes('[invullen')) return false;
  if (/^3160+$/.test(digits) || /^060+$/.test(digits)) return false;
  return true;
}

/**
 * Stelt een compleet, leesbaar bericht samen uit het contactformulier en een eventueel keuzehulp-advies.
 */
export function buildContactInquiryMessage(
  input: ContactInquiryInput,
  recommendation: PackageRecommendation | null,
  options: { whatsappPhone?: string } = {}
): { subject: string; body: string; emailHref: string; whatsappHref: string } {
  const cleanName = input.name.trim() || 'Ondernemer';
  const cleanReplyTo = input.replyTo.trim();
  const cleanPackage = input.packageChoice.trim() || 'Algemene kennismaking';
  const cleanMessage = input.message.trim();

  const subject = `Kennismaking ZoGebouwd – ${cleanPackage} (${cleanName})`;
  const lines = [
    'Hallo Ahmad en Abdulkarim,',
    '',
    `Naam / bedrijf: ${cleanName}`,
    `Bereikbaar via: ${cleanReplyTo || 'zie afzender'}`,
    `Interesse / pakket: ${cleanPackage}`,
  ];

  if (recommendation) {
    lines.push(
      `Keuzehulp-indicatie: ${recommendation.packageName} (${recommendation.priceIndication}, vrijblijvende richtlijn)`,
      `Onderhoudsvoorkeur: ${recommendation.maintenanceLabel}`
    );
  }

  if (cleanMessage) {
    lines.push('', 'Toelichting:', cleanMessage);
  }

  const waDigits = (options.whatsappPhone ?? '31600000000').replace(/\D/g, '') || '31600000000';
  const body = lines.join('\n');
  return {
    subject,
    body,
    emailHref: `mailto:info@zogebouwd.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsappHref: `https://wa.me/${waDigits}?text=${encodeURIComponent(body)}`,
  };
}

export type ContactSubmissionStatus =
  | 'sent'
  | 'prepared'
  | 'not_configured'
  | 'failed';

export interface ContactSubmissionResponse {
  ok: boolean;
  status: ContactSubmissionStatus;
  channel?: 'email' | 'webhook';
  reason?: 'no_transport_configured' | 'delivery_fallback' | 'rate_limited' | 'ignored';
  message?: string;
  errors?: ContactInquiryErrors;
  inquiry?: {
    subject: string;
    body: string;
    emailHref: string;
    whatsappHref: string;
  };
}

/**
 * Verwijdert regeleinden en stuurtekens uit eenregelige formuliervelden of e-mailonderwerpen.
 */
export function sanitizeSingleLine(value: string, maxLength = 160): string {
  return value
    .replace(/[\r\n\t\x00-\x1f\x7f]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export type ArrowOrientation = 'horizontal' | 'vertical' | 'both';

/**
 * Berekent het volgende indexnummer voor cyclische toetsenbordnavigatie met pijltjestoetsen, Home en End.
 */
export function getArrowNavigationIndex(
  key: string,
  currentIndex: number,
  total: number,
  orientation: ArrowOrientation = 'horizontal'
): number | null {
  if (total <= 0) return null;

  const allowHorizontal = orientation === 'horizontal' || orientation === 'both';
  const allowVertical = orientation === 'vertical' || orientation === 'both';

  if ((allowHorizontal && key === 'ArrowRight') || (allowVertical && key === 'ArrowDown')) {
    return (currentIndex + 1) % total;
  }
  if ((allowHorizontal && key === 'ArrowLeft') || (allowVertical && key === 'ArrowUp')) {
    return (currentIndex - 1 + total) % total;
  }
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return total - 1;
  }
  return null;
}
