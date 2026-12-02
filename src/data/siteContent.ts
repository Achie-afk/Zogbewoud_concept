export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type HeroPreviewImageKey = 'salon' | 'bakery' | 'workshop';

export interface HeroHighlight {
  label: string;
  value: string;
}

export interface HeroPreviewItem {
  id: string;
  tabLabel: string;
  imageKey: HeroPreviewImageKey;
  imageAlt: string;
  badge: string;
  domain: string;
  businessName: string;
  location: string;
  navLinks: [string, string, string];
  headline: string;
  subline: string;
  hoursValue: string;
  cta: string;
  secondaryLinkLabel: string;
  mobileHighlights: [string, string];
  mobileCta: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DemoProject {
  id: string;
  badge: string;
  name: string;
  tier: string;
  summary: string;
  accentHue: 'coffee' | 'floral' | 'bakery' | 'bike';
  domain: string;
  tagline: string;
  highlightLabel: string;
  highlightValue: string;
  features: string[];
  photoPlaceholder: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  details: string[];
  featured?: boolean;
  featuredNote?: string;
}

export interface ValueBlock {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteContent = {
  brand: {
    name: 'ZoGebouwd',
    slogan: 'Professionele websites, persoonlijk gebouwd.',
    region: 'Middelburg en Goes',
    founders: 'Ahmad en Abdulkarim',
  },
  navigation: [
    { id: 'werkwijze', label: 'Werkwijze', href: '#werkwijze' },
    { id: 'voorbeelden', label: 'Voorbeelden', href: '#voorbeelden' },
    { id: 'aanbod', label: 'Aanbod', href: '#aanbod' },
    { id: 'vragen', label: 'Vragen', href: '#vragen' },
  ] satisfies NavItem[],
  headerCta: {
    label: 'Kennismaken',
    href: '#contact',
  },
  hero: {
    label: 'Webdesign uit Middelburg & Goes · Voor heel Zeeland',
    title: 'Professionele websites voor lokale ondernemers',
    subtitle:
      'Persoonlijk gebouwd door Ahmad en Abdulkarim. Voor kappers, horeca, garages, bouwbedrijven en winkels die zonder gedoe een snelle, overzichtelijke site nodig hebben.',
    primaryCta: {
      label: 'Plan een kennismaking',
      href: '#contact',
    },
    secondaryCta: {
      label: 'Bekijk de prijzen',
      href: '#aanbod',
    },
    reassuranceLine: 'Vrijblijvend gesprek bij jou op locatie · Duidelijke offerte vooraf',
    highlights: [
      {
        label: 'Voor wie',
        value: 'Lokale zaken & zzp',
      },
      {
        label: 'Aanpak',
        value: 'Bezoek in Zeeland',
      },
      {
        label: 'Richtprijs',
        value: 'Vanaf €200',
      },
    ] satisfies HeroHighlight[],
    showcaseLabel: 'Kies een branchevoorbeeld',
    showcaseCaption:
      'Voorbeeldweergave · We maken foto’s op locatie of gebruiken jouw eigen beeld.',
    previews: [
      {
        id: 'kapsalon',
        tabLabel: 'Kapsalon',
        imageKey: 'salon',
        imageAlt:
          'Interieur van een lichte kapsalon met houten kaptafels, spiegels en natuurlijk daglicht',
        badge: 'Voorbeeld',
        domain: 'kapsalondemarkt.nl',
        businessName: 'Kapsalon De Markt',
        location: 'Middelburg',
        navLinks: ['Behandelingen', 'Prijzen', 'Contact'],
        headline: 'Knippen en stylen zonder gedoe',
        subline: 'Dames, heren en baardverzorging in hartje Middelburg.',
        hoursValue: 'Di t/m za · 09:00 – 18:00',
        cta: 'Afspraak maken',
        secondaryLinkLabel: 'Bekijk tarieven',
        mobileHighlights: ['Knippen & baard', 'Online boeken'],
        mobileCta: 'Direct bellen',
      },
      {
        id: 'bakkerij',
        tabLabel: 'Bakkerij',
        imageKey: 'bakery',
        imageAlt:
          'Toonbank van een ambachtelijke bakkerij met vers desembrood en gebak in ochtendlicht',
        badge: 'Voorbeeld',
        domain: 'bakkerijhetovenhuis.nl',
        businessName: 'Bakkerij Het Ovenhuis',
        location: 'Goes',
        navLinks: ['Assortiment', 'Bestellen', 'Tijden'],
        headline: 'Elke ochtend vers desembrood',
        subline: 'Desembrood en Zeeuwse bolussen vers uit eigen oven.',
        hoursValue: 'Ma t/m za · 07:30 – 16:30',
        cta: 'Brood reserveren',
        secondaryLinkLabel: 'Dagmenu bekijken',
        mobileHighlights: ['Vers uit de oven', 'Vooraf bestellen'],
        mobileCta: 'Route & tijden',
      },
      {
        id: 'werkplaats',
        tabLabel: 'Werkplaats',
        imageKey: 'workshop',
        imageAlt:
          'Nette werkplaats met fiets op montagestandaard en gereedschap aan de wand bij daglicht',
        badge: 'Voorbeeld',
        domain: 'rijwielhuishaven.nl',
        businessName: 'Rijwielhuis De Haven',
        location: 'Zeeland',
        navLinks: ['Werkplaats', 'Tarieven', 'Route'],
        headline: 'Onderhoud en snelle reparatie',
        subline: 'E-bikes, stadsfietsen en onderhoud zonder lange wachttijd.',
        hoursValue: 'Di t/m vr · 08:30 – 17:30',
        cta: 'Werkplaats plannen',
        secondaryLinkLabel: 'Bekijk service',
        mobileHighlights: ['E-bikes & beurt', 'Direct plannen'],
        mobileCta: 'Direct bellen',
      },
    ] satisfies HeroPreviewItem[],
  },
  marquee: {
    label: 'Branches waar wij websites voor bouwen',
    industries: [
      'Kappers',
      'Barbershops',
      'Bakkers',
      'Garages',
      'Bouw & klus',
      'Hoveniers',
      'Restaurants',
      'Winkels',
      'Schoonmaak',
    ],
  },
  process: {
    id: 'werkwijze',
    eyebrow: 'Werkwijze',
    title: 'Eerst begrijpen, dan bouwen',
    intro:
      'Wij zijn Ahmad en Abdulkarim, twee developers uit Middelburg en Goes. We bouwen geen standaardtemplate, maar een website rondom jouw zaak. Daarom beginnen we met luisteren.',
    steps: [
      {
        number: '01',
        title: 'Kennismaken en uitzoeken',
        description:
          'We bellen of lopen binnen. Vooraf bekijken we je huidige site, Google-profiel, reviews en social media.',
      },
      {
        number: '02',
        title: 'Bij je op bezoek',
        description:
          'We komen naar je zaak om de sfeer, je klanten en je werk te zien. Zo past de site echt bij jou.',
      },
      {
        number: '03',
        title: 'Ontwerpen en bouwen',
        description:
          'Je krijgt een ontwerp en een offerte met precies wat erin zit. Daarna bouwen en testen we op telefoon, tablet en laptop.',
      },
      {
        number: '04',
        title: 'Live, en daarna',
        description:
          'Jij keurt alles goed, pas dan gaat de site online. Daarna houden wij hem bij, of regel je het zelf.',
      },
    ] satisfies ProcessStep[],
  },
  examples: {
    id: 'voorbeelden',
    eyebrow: 'Voorbeelden',
    title: 'Zo kan jouw zaak eruitzien',
    subtitle:
      'Verzonnen zaken, om te laten zien wat we bouwen. Echte klantprojecten komen hier zodra ze af zijn.',
    projects: [
      {
        id: 'koffiebar-de-kade',
        badge: 'Voorbeeld',
        name: 'Koffiebar De Kade',
        tier: 'Start-website',
        summary: 'Kaart, openingstijden en route naar de zaak in één helder overzicht.',
        accentHue: 'coffee',
        domain: 'koffiebardekade.nl',
        tagline: 'Vers gebrande koffie en huisgemaakte taart aan het water.',
        highlightLabel: 'Vandaag open',
        highlightValue: '08:30 – 17:00',
        features: ['Menukaart', 'Openingstijden', 'Google Maps route'],
        // TODO: Vervang door echte projectfoto zodra klantprojecten beschikbaar zijn
        photoPlaceholder: '[Hier komt een foto van de zaak]',
      },
      {
        id: 'bloemerij-lies',
        badge: 'Voorbeeld',
        name: 'Bloemerij Lies',
        tier: 'Business-website',
        summary: 'Seizoensboeketten tonen met een direct bestel- en bezorgformulier.',
        accentHue: 'floral',
        domain: 'bloemerijlies.nl',
        tagline: 'Veldboeketten en rouwwerk, met zorg samengesteld.',
        highlightLabel: 'Bestellen',
        highlightValue: 'Kies formaat & bezorgdag',
        features: ['Bestelformulier', 'Seizoensaanbod', 'WhatsApp-knop'],
        // TODO: Vervang door echte projectfoto zodra klantprojecten beschikbaar zijn
        photoPlaceholder: '[Hier komt een foto van boeketten]',
      },
      {
        id: 'bakkerij-het-ovenhuis',
        badge: 'Voorbeeld',
        name: 'Bakkerij Het Ovenhuis',
        tier: 'Business-website',
        summary: 'Dagelijks assortiment met een snelle reserveringsfunctie voor brood.',
        accentHue: 'bakery',
        domain: 'bakkerijhetovenhuis.nl',
        tagline: 'Desembrood en Zeeuwse bolussen, elke ochtend vers uit de oven.',
        highlightLabel: 'Brood reserveren',
        highlightValue: 'Afhalen vanaf 08:00',
        features: ['Brood reserveren', 'Allergenen-info', 'Meerdere pagina’s'],
        // TODO: Vervang door echte projectfoto zodra klantprojecten beschikbaar zijn
        photoPlaceholder: '[Hier komt een foto uit de bakkerij]',
      },
      {
        id: 'rijwielhuis-aan-de-haven',
        badge: 'Voorbeeld',
        name: 'Rijwielhuis Aan de Haven',
        tier: 'Maatwerk',
        summary: 'Online afsprakenplanner voor reparaties en onderhoudsbeurten.',
        accentHue: 'bike',
        domain: 'rijwielhuisaandehaven.nl',
        tagline: 'Onderhoud, e-bikes en snelle reparaties in de werkplaats.',
        highlightLabel: 'Werkplaats',
        highlightValue: 'Plan datum & tijdslot',
        features: ['Afsprakenplanner', 'Eigen database', 'Status-meldingen'],
        // TODO: Vervang door echte projectfoto zodra klantprojecten beschikbaar zijn
        photoPlaceholder: '[Hier komt een foto van de werkplaats]',
      },
    ] satisfies DemoProject[],
  },
  pricing: {
    id: 'aanbod',
    eyebrow: 'Aanbod',
    title: 'Websites die passen bij jouw zaak',
    subtitle:
      'Richtprijzen. Na de kennismaking krijg je een offerte met precies wat erin zit.',
    tiers: [
      {
        id: 'start',
        name: 'Start-website',
        price: '€200 – €250',
        duration: '1 tot 3 dagen',
        description:
          'Home, over ons, diensten, openingstijden, foto’s en contact. Met Google Maps, een WhatsApp-knop en links naar je social media.',
        details: [
          'Alles overzichtelijk op één of enkele blokken',
          'Google Maps route en WhatsApp-knop',
          'Snel en goed leesbaar op elke telefoon',
        ],
      },
      {
        id: 'business',
        name: 'Business-website',
        price: '€400 – €450',
        duration: '1 tot 2 weken',
        description:
          'Meerdere pagina’s, formulieren, offerteaanvragen en reserveren of afspraken maken. Met koppelingen en een database waar nodig.',
        details: [
          'Meerdere pagina’s op maat ingericht',
          'Formulieren, offertes of reserveringen',
          'Koppelingen en database waar nodig',
        ],
        featured: true,
        featuredNote: 'Past bij de meeste ondernemers',
      },
      {
        id: 'maatwerk',
        name: 'Maatwerk',
        price: 'vanaf €600',
        duration: '2 tot 4 weken',
        description:
          'Functies die we speciaal voor jou bouwen: gebruikersaccounts, een eigen database, betalingen of een bedrijfsproces dat online moet werken.',
        details: [
          'Gebruikersaccounts of klantportaal',
          'Eigen database en betalingen',
          'Bedrijfsproces op maat online',
        ],
      },
      {
        id: 'service',
        name: 'Website Service',
        price: '€35 – €40 per maand',
        duration: 'Maandelijks opzegbaar',
        description:
          'Hosting, beveiligingsupdates en kleine aanpassingen zoals openingstijden en foto’s, technische hulp en bugfixes. Grote wijzigingen worden apart berekend. Liever eenmalig betalen en zelf beheren? Dat kan ook.',
        details: [
          'Hosting en beveiligingsupdates',
          'Kleine aanpassingen, hulp en bugfixes',
          'Ook mogelijk als eenmalige oplevering',
        ],
      },
    ] satisfies PricingTier[],
    // TODO: Vul in of de richtprijzen inclusief of exclusief btw zijn
    vatNote: '[invullen: prijzen incl. of excl. btw]',
  },
  why: {
    id: 'waarom',
    eyebrow: 'Over ZoGebouwd',
    title: 'Waarom ZoGebouwd',
    subtitle: 'Geen groot bureau met tussenpersonen, maar rechtstreeks contact met de bouwers.',
    items: [
      {
        id: 'contact',
        title: 'Persoonlijk contact',
        description:
          'Je praat rechtstreeks met Ahmad en Abdulkarim. Korte lijnen, gewoon bellen of langskomen.',
      },
      {
        id: 'afspraken',
        title: 'Duidelijke afspraken',
        description:
          'Vooraf weet je precies wat de website kost, wanneer hij af is en wat er wel en niet in zit.',
      },
      {
        id: 'maatwerk',
        title: 'Maatwerk waar nodig',
        description:
          'Soms is een simpele pagina genoeg, en soms heb je een reserveringssysteem of database nodig. We bouwen wat past.',
      },
      {
        id: 'begeleiding',
        title: 'Begeleiding',
        description:
          'We helpen met kleuren, huisstijl, teksten en keuzes. Ook als de website eenmaal live staat.',
      },
    ] satisfies ValueBlock[],
  },
  faq: {
    id: 'vragen',
    eyebrow: 'Veelgestelde vragen',
    title: 'Vragen en antwoorden',
    subtitle: 'Eerlijke antwoorden op de vragen die ondernemers ons het vaakst stellen.',
    items: [
      {
        id: 'social-media',
        question: 'Ik heb al Instagram en Google Maps. Heb ik echt een website nodig?',
        answer:
          'Niet altijd. Soms is een goed ingevuld Google-profiel genoeg. Een website helpt als je meer wilt uitleggen, je prijzen wilt laten zien of klanten iets wilt laten aanvragen. Dat bespreken we eerlijk in het eerste gesprek.',
      },
      {
        id: 'aanleveren',
        question: 'Wat moet ik zelf aanleveren?',
        answer:
          'Je teksten of de informatie daarvoor, je logo en foto’s. Heb je die niet, dan denken we mee. Bij het bedrijfsbezoek kunnen we met jouw toestemming ook foto’s maken.',
      },
      {
        id: 'resultaat',
        question: 'Beloven jullie meer klanten of een plek bovenaan in Google?',
        answer:
          'Nee. Dat kan niemand eerlijk beloven. Wel bouwen we een snelle, duidelijke site die goed werkt op telefoons, en testen we formulieren, links en snelheid voordat hij online gaat.',
      },
      {
        id: 'ai',
        question: 'Gebruiken jullie AI?',
        answer:
          'Ja, als hulpmiddel bij het programmeren. Maar wij maken de keuzes en controleren alles zelf voordat het bij jou online komt.',
      },
      {
        id: 'eigendom',
        question: 'Wie is eigenaar van de website?',
        // TODO: Vul de definitieve afspraak over eigenaarschap, domeinnaam en broncode-overdracht in
        answer: '[invullen: afspraak over eigenaarschap en overdracht]',
      },
      {
        id: 'buiten-zeeland',
        question: 'Werken jullie ook buiten Zeeland?',
        answer:
          'Ja, maar onze focus ligt op Zeeland, omdat we daar langs kunnen komen. Buiten Zeeland doen we de kennismaking via videobellen.',
      },
    ] satisfies FaqItem[],
  },
  contact: {
    id: 'contact',
    eyebrow: 'Kennismaken',
    title: 'Zullen we een keer bij je langskomen?',
    // TODO: Vul het werkelijke aantal werkdagen reactietijd in
    subtitlePrefix: 'Het eerste gesprek is gratis en zonder verplichting. We reageren binnen ',
    responseTimePlaceholder: '[invullen]',
    subtitleSuffix: ' werkdagen.',
    expectationsTitle: 'Wat je van het gesprek mag verwachten',
    expectations: [
      'We komen bij je langs in Zeeland, of spreken elkaar via videobellen.',
      'We bekijken vooraf je huidige site, Google-profiel en wensen.',
      'Je ontvangt een eerlijk advies en vooraf een heldere richtprijs.',
    ],
    email: {
      label: 'Stuur een e-mail',
      address: 'info@zogebouwd.nl',
      href: 'mailto:info@zogebouwd.nl',
    },
    whatsapp: {
      label: 'App ons via WhatsApp',
      // TODO: Vervang 31600000000 door het echte zakelijke WhatsApp-nummer
      phoneNumber: '31600000000',
      displayPlaceholder: '[invullen: 06-nummer]',
      href: 'https://wa.me/31600000000',
    },
  },
  footer: {
    copyright: '© 2026 ZoGebouwd',
    // TODO: Vul KVK-nummer en Btw-id in zodra de inschrijving rond is
    legalLine: 'KVK [invullen] · Btw-id [invullen]',
    // TODO: Vul telefoonnummer en vestigingsadres in zodra definitief bekend
    phonePlaceholder: '[invullen: telefoonnummer]',
    addressPlaceholder: '[invullen: vestigingsadres]',
    // TODO: Maak de privacyverklaring pagina aan en vervang '#' door de echte route
    privacyLabel: 'Privacyverklaring',
    privacyStatus: '[nog maken]',
    privacyHref: '#',
  },
} as const;
