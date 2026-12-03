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

export interface HeroPreviewPage {
  label: string;
  headline: string;
  subline: string;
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
  pages: [HeroPreviewPage, HeroPreviewPage, HeroPreviewPage];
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
  customerAction: string;
  feedbackMoment: string;
}

export interface DemoProject {
  id: string;
  projectKind: 'concept' | 'client';
  badge: string;
  name: string;
  industry: string;
  tierId: 'start' | 'business' | 'maatwerk';
  tier: string;
  summary: string;
  goal: string;
  approach: string;
  intendedOutcome: string;
  accentHue: 'coffee' | 'floral' | 'bakery' | 'bike' | 'craft' | 'stay';
  domain: string;
  tagline: string;
  highlightLabel: string;
  highlightValue: string;
  features: string[];
  imageAlt: string;
  conceptNote: string;
}

export interface PricingTier {
  id: string;
  serviceKind: 'website' | 'optional-service';
  billingTypeLabel: string;
  name: string;
  bestFor: string;
  price: string;
  duration: string;
  description: string;
  details: string[];
  excluded: string[];
  featured?: boolean;
  featuredNote?: string;
}

export interface PricingComparisonRow {
  label: string;
  values: [string, string, string];
}

export interface PricingTransparencyNote {
  id: string;
  title: string;
  description: string;
}

export interface ValueBlock {
  id: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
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
    label: 'Bekijk contactmogelijkheden',
    href: '#contact',
  },
  hero: {
    label: 'Webdesign uit Middelburg & Goes · Voor heel Zeeland',
    title: 'Professionele websites voor lokale ondernemers',
    subtitle:
      'Persoonlijk gebouwd door Ahmad en Abdulkarim. Voor kappers, horeca, garages, bouwbedrijven en winkels die zonder gedoe een snelle, overzichtelijke site nodig hebben.',
    primaryCta: {
      label: 'Bekijk contactmogelijkheden',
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
      'Interactieve demo · Alle bedrijven en inhoud zijn voorbeelden; acties worden niet verstuurd of opgeslagen.',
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
        pages: [
          {
            label: 'Behandelingen',
            headline: 'Knippen en stylen zonder gedoe',
            subline: 'Voorbeeldindeling voor knippen, stylen en baardverzorging.',
          },
          {
            label: 'Prijzen',
            headline: 'Tarieven op aanvraag',
            subline: 'Voorbeeld van een tarievenpagina; er zijn geen echte prijzen opgenomen.',
          },
          {
            label: 'Contact',
            headline: 'Afspraak maken',
            subline: 'Voorbeeld van een contactpagina; de demo verstuurt geen afspraak.',
          },
        ],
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
        pages: [
          {
            label: 'Assortiment',
            headline: 'Brood en gebak',
            subline: 'Fictief assortiment als voorbeeld; aanbod en openingstijden zijn niet echt.',
          },
          {
            label: 'Bestellen',
            headline: 'Brood reserveren',
            subline: 'Voorbeeldstap voor reserveren; deze demo verstuurt geen bestelling.',
          },
          {
            label: 'Tijden',
            headline: 'Openingstijden',
            subline: 'Voorbeeldweergave van openingstijden; controleer gegevens voordat ze live gaan.',
          },
        ],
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
        pages: [
          {
            label: 'Werkplaats',
            headline: 'Onderhoud en reparatie',
            subline: 'Voorbeeld van diensten voor fietsenonderhoud; de inhoud is fictief.',
          },
          {
            label: 'Tarieven',
            headline: 'Tarieven op aanvraag',
            subline: 'Voorbeeld van een tarievenpagina; er zijn geen echte prijzen of offertes.',
          },
          {
            label: 'Route',
            headline: 'Contact en route',
            subline: 'Voorbeeldroute naar contact; deze demo verstuurt niets.',
          },
        ],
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
        customerAction:
          'Vertel wat je bedrijf doet, wie je klanten zijn en wat je met de website wilt bereiken. Deel eventueel je huidige website of voorbeelden.',
        feedbackMoment:
          'Tijdens het eerste gesprek verkennen we je doelen en bespreken we welke informatie al beschikbaar is.',
      },
      {
        number: '02',
        title: 'Bij je op bezoek',
        description:
          'We komen naar je zaak om de sfeer, je klanten en je werk te zien. Zo past de site echt bij jou.',
        customerAction:
          'Laat zien hoe je zaak werkt en welke sfeer, diensten of producten belangrijk zijn om uit te lichten.',
        feedbackMoment:
          'We bespreken samen wat we hebben gezien en welke indruk en inhoud in het ontwerp terug moeten komen.',
      },
      {
        number: '03',
        title: 'Ontwerpen en bouwen',
        description:
          'Je krijgt een ontwerp en een offerte met precies wat erin zit. Daarna bouwen en testen we op telefoon, tablet en laptop.',
        customerAction:
          'Bekijk het ontwerp en de offerte en geef je reactie voordat we verder bouwen.',
        feedbackMoment:
          'We stemmen het ontwerp en de afgesproken inhoud af. Extra wensen buiten de offerte bespreken we eerst opnieuw.',
      },
      {
        number: '04',
        title: 'Live, en daarna',
        description:
          'Jij keurt alles goed, pas dan gaat de site online. Daarna houden wij hem bij, of regel je het zelf.',
        customerAction:
          'Controleer de geteste website en geef goedkeuring voor publicatie. Kies daarna zelf beheren of de optionele service.',
        feedbackMoment:
          'We bespreken de laatste feedback en de overdracht. De website gaat pas live na jouw goedkeuring.',
      },
    ] satisfies ProcessStep[],
  },
  examples: {
    id: 'voorbeelden',
    eyebrow: 'Voorbeelden & concepten',
    title: 'Zo kan jouw zaak eruitzien',
    subtitle:
      'Onderstaande voorbeelden zijn eigen demo-concepten van fictieve zaken. Zo beoordeel je direct onze stijl en opbouw. Echte klantprojecten plaatsen we hier pas zodra ze opgeleverd zijn.',
    legendConcept: 'Demo-concept: fictieve zaak als stijlvoorbeeld',
    legendLive: 'Klantprojecten: volgen na eerste opleveringen',
    honestyNotice:
      'Geen verzonnen reviews of cijfers: alle getoonde voorbeelden zijn zelf ontworpen concepten. Pas wanneer we websites bij echte klanten live zetten, delen we hun werk en eventuele echte ervaringen met toestemming.',
    detailDisclaimer:
      'Dit is een fictief demo-concept. De beoogde uitkomst is een ontwerpdoel, geen gemeten klantresultaat of werkende dienst.',
    filterLabel: 'Filter voorbeelden op pakket',
    filterOptions: [
      { id: 'all', label: 'Alle concepten', shortLabel: 'Alle' },
      { id: 'start', label: 'Start-website', shortLabel: 'Start' },
      { id: 'business', label: 'Business-website', shortLabel: 'Business' },
      { id: 'maatwerk', label: 'Maatwerk', shortLabel: 'Maatwerk' },
    ] as const,
    projects: [
      {
        id: 'koffiebar-de-kade',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Koffiebar De Kade',
        industry: 'Horeca',
        tierId: 'start',
        tier: 'Start-website',
        summary: 'Kaart, openingstijden en route naar de zaak in één helder overzicht op één pagina.',
        goal: 'Bezoekers snel laten zien wat de koffiebar aanbiedt, wanneer die open is en hoe ze er komen.',
        approach: 'Een compacte pagina brengt de menukaart, openingstijden en route-informatie samen.',
        intendedOutcome: 'Bezoekers kunnen de belangrijkste informatie vinden voordat ze langskomen.',
        accentHue: 'coffee',
        domain: 'koffiebardekade.nl',
        tagline: 'Vers gebrande koffie en huisgemaakte taart aan het water.',
        highlightLabel: 'Vandaag open',
        highlightValue: '08:30 – 17:00',
        features: ['Menukaart op de pagina', 'Openingstijden', 'Google Maps route'],
        imageAlt: 'Conceptfoto van een gezellige koffiebar met espresso en gebak aan het raam',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
      {
        id: 'bloemerij-lies',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Bloemerij Lies',
        industry: 'Winkel',
        tierId: 'business',
        tier: 'Business-website',
        summary: 'Seizoensboeketten op meerdere pagina’s met een direct bestel- en bezorgformulier.',
        goal: 'Het wisselende aanbod boeketten en de bestelopties overzichtelijk presenteren.',
        approach: 'Aparte pagina’s tonen het seizoensaanbod en leiden naar een formulier voor formaat en bezorgdag.',
        intendedOutcome: 'Bezoekers kunnen het aanbod bekijken en hun gewenste bestelling doorgeven.',
        accentHue: 'floral',
        domain: 'bloemerijlies.nl',
        tagline: 'Veldboeketten en rouwwerk, met zorg samengesteld.',
        highlightLabel: 'Bestellen',
        highlightValue: 'Kies formaat & bezorgdag',
        features: ['Bestelformulier', 'Seizoensaanbod', 'WhatsApp-knop'],
        imageAlt: 'Conceptfoto van een lokale bloemist met verse boeketten in aardewerken vazen',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
      {
        id: 'bakkerij-het-ovenhuis',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Bakkerij Het Ovenhuis',
        industry: 'Ambacht',
        tierId: 'business',
        tier: 'Business-website',
        summary: 'Dagelijks assortiment over meerdere pagina’s met een snelle reserveringsfunctie voor brood.',
        goal: 'Het assortiment, allergeneninformatie en de mogelijkheid om brood te reserveren duidelijk tonen.',
        approach: 'Meerdere pagina’s ordenen het assortiment en laten zien hoe een reserveringsformulier kan werken.',
        intendedOutcome: 'Bezoekers kunnen producten vergelijken en zien hoe ze brood zouden reserveren.',
        accentHue: 'bakery',
        domain: 'bakkerijhetovenhuis.nl',
        tagline: 'Desembrood en Zeeuwse bolussen, elke ochtend vers uit de oven.',
        highlightLabel: 'Brood reserveren',
        highlightValue: 'Afhalen vanaf 08:00',
        features: ['Brood reserveren', 'Allergenen-info', 'Meerdere pagina’s'],
        imageAlt: 'Conceptfoto van een ambachtelijke bakkerij met vers desembrood op de toonbank',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
      {
        id: 'rijwielhuis-aan-de-haven',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Rijwielhuis Aan de Haven',
        industry: 'Werkplaats',
        tierId: 'maatwerk',
        tier: 'Maatwerk',
        summary: 'Online afsprakenplanner met eigen planning en statusmeldingen voor reparaties en onderhoud.',
        goal: 'Klanten laten zien hoe ze een reparatieafspraak kunnen aanvragen en de voortgang kunnen volgen.',
        approach: 'Een demo van een afsprakenplanner brengt een datumkeuze en statusmeldingen samen.',
        intendedOutcome: 'Klanten zien in het concept welke stappen een afspraak en reparatie kunnen doorlopen.',
        accentHue: 'bike',
        domain: 'rijwielhuisaandehaven.nl',
        tagline: 'Onderhoud, e-bikes en snelle reparaties in de werkplaats.',
        highlightLabel: 'Werkplaats',
        highlightValue: 'Plan datum & tijdslot',
        features: ['Afsprakenplanner', 'Eigen gegevensopslag', 'Status-meldingen'],
        imageAlt: 'Conceptfoto van een opgeruimde fietswerkplaats met gereedschap en montagestandaard',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
      {
        id: 'schildersbedrijf-de-schelde',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Schildersbedrijf De Schelde',
        industry: 'Bouw & vakwerk',
        tierId: 'start',
        tier: 'Start-website',
        summary: 'Duidelijke éénpagina-site met uitgevoerd buitenschilderwerk, werkgebied in Zeeland en snelle bel- of offerteknop.',
        goal: 'Diensten, werkgebied en voorbeelden van schilderwerk op één plek inzichtelijk maken.',
        approach: 'Een compacte pagina combineert conceptbeelden met diensten, werkgebied en contactopties.',
        intendedOutcome: 'Bezoekers kunnen beoordelen of het aanbod bij hun klus past en zien hoe ze contact opnemen.',
        accentHue: 'craft',
        domain: 'schildersbedrijfdeschelde.nl',
        tagline: 'Binnen- en buitenschilderwerk voor woningen en monumenten in Zeeland.',
        highlightLabel: 'Werkgebied',
        highlightValue: 'Walcheren & De Bevelanden',
        features: ['Projectfoto’s op 1 pagina', 'Werkgebied & diensten', 'Direct bellen of appen'],
        imageAlt: 'Conceptfoto van strak geschilderde kozijnen en schilderwerk aan een Zeeuwse gevel',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
      {
        id: 'kustverblijf-duinzicht',
        projectKind: 'concept',
        badge: 'Demo-concept',
        name: 'Kustverblijf Duinzicht',
        industry: 'Verblijf & verhuur',
        tierId: 'maatwerk',
        tier: 'Maatwerk',
        summary: 'Directe kamerboeking op een eigen site met beschikbaarheidskalender, gastomgeving en iDEAL-aanbetaling.',
        goal: 'Laten zien hoe gasten informatie over het verblijf en een mogelijke boekingsroute kunnen vinden.',
        approach: 'Het concept brengt accommodatie-informatie samen met voorbeelden van beschikbaarheid en een boekingsstroom.',
        intendedOutcome: 'Gasten zien hoe een rechtstreekse boeking eruit zou kunnen zien; er wordt geen echte beschikbaarheid getoond.',
        accentHue: 'stay',
        domain: 'kustverblijfduinzicht.nl',
        tagline: 'Kleinschalig overnachten achter de duinen, direct geboekt zonder tussenplatform.',
        highlightLabel: 'Beschikbaarheid',
        highlightValue: 'Kies aankomst & vertrek',
        features: ['Eigen boekingskalender', 'Gastomgeving', 'Online aanbetaling'],
        imageAlt: 'Conceptfoto van een lichte gastenverblijfkamer met uitzicht op de duinen',
        conceptNote: 'Fictieve zaak · Stijlvoorbeeld (concept)',
      },
    ] satisfies DemoProject[],
  },
  pricing: {
    id: 'aanbod',
    eyebrow: 'Diensten & prijzen',
    title: 'Duidelijke prijzen voor bouw en onderhoud',
    subtitle:
      'Eenmalige pakketten om je website te bouwen en een vrijwillig onderhoudspakket voor daarna. Na de kennismaking krijg je een vaste offerte met alle afspraken vooraf.',
    includedHeading: 'Wel inbegrepen',
    excludedHeading: 'Niet inbegrepen',
    oneTimeGroup: {
      title: '1. Eenmalige websitepakketten',
      subtitle: 'Je betaalt één keer voor ontwerp, bouw en testen. Geen verplicht abonnement.',
    },
    monthlyGroup: {
      title: '2. Optionele maandelijkse service',
      subtitle: 'Alleen als je techniek en kleine aanpassingen wilt uitbesteden. Zelf beheren na oplevering kan ook.',
    },
    tiers: [
      {
        id: 'start',
        serviceKind: 'website',
        billingTypeLabel: 'Eenmalige bouw',
        name: 'Start-website',
        bestFor: 'Voor zzp’ers en lokale zaken die snel goed vindbaar willen zijn.',
        price: '€200 – €250',
        duration: '1 tot 3 dagen',
        description:
          'Eén overzichtelijke pagina met alles wat klanten direct zoeken: wie je bent, je aanbod, openingstijden, foto’s en hoe ze contact opnemen.',
        details: [
          '1 overzichtspagina met vaste onderdelen',
          'Google Maps route, openingstijden en WhatsApp-knop',
          'Goed leesbaar en getest op telefoon, tablet en laptop',
        ],
        excluded: [
          'Meerdere losse pagina’s of uitgebreide offerteformulieren',
          'Domeinnaam, hosting en doorlopende aanpassingen (optioneel bij te kiezen)',
        ],
      },
      {
        id: 'business',
        serviceKind: 'website',
        billingTypeLabel: 'Eenmalige bouw',
        name: 'Business-website',
        bestFor: 'Voor ondernemers die losse pagina’s en aanvragen via de site willen.',
        price: '€400 – €450',
        duration: '1 tot 2 weken',
        description:
          'Meerdere pagina’s die logisch zijn opgebouwd rond jouw diensten, inclusief formulieren voor offertes, aanvragen of reserveringen.',
        details: [
          'Meerdere pagina’s op maat (zoals diensten, aanbod en contact)',
          'Offerte-, contact- of reserveringsformulier met melding in je mail',
          'Koppelingen en opslag van aanvragen waar nodig',
        ],
        excluded: [
          'Inlogaccounts voor klanten of online iDEAL-betalingen',
          'Domeinnaam, hosting en maandelijks onderhoud (optioneel bij te kiezen)',
        ],
        featured: true,
        featuredNote: 'Past bij de meeste ondernemers',
      },
      {
        id: 'maatwerk',
        serviceKind: 'website',
        billingTypeLabel: 'Eenmalige bouw',
        name: 'Maatwerk',
        bestFor: 'Voor bedrijven met klantportalen, reserveringssystemen of betalingen.',
        price: 'vanaf €600',
        duration: '2 tot 4 weken',
        description:
          'Speciaal gebouwde onderdelen die verder gaan dan een gewone website, volledig afgestemd op hoe jouw bedrijf werkt.',
        details: [
          'Klantportaal, gebruikersaccounts of eigen inlogomgeving',
          'Online betalingen en gekoppelde bedrijfsprocessen',
          'Eigen gegevensopslag en functies getest voor livegang',
        ],
        excluded: [
          'Doorlopende kosten van externe diensten (zoals betaalprovider of domein)',
          'Grote uitbreidingen die pas na de afgesproken offerte bijkomen',
        ],
      },
      {
        id: 'service',
        serviceKind: 'optional-service',
        billingTypeLabel: 'Maandelijkse service (optioneel)',
        name: 'Website Service',
        bestFor: 'Optioneel onderhoudspakket naast een website (nooit verplicht).',
        price: '€35 – €40 per maand',
        duration: 'Maandelijks opzegbaar',
        description:
          'Wil je na livegang geen omkijken naar techniek, hosting en kleine wijzigingen? Dan regelen wij dat maandelijks voor je. Liever eenmalig opleveren en zelf beheren? Dat is altijd mogelijk.',
        details: [
          'Hosting, beveiligingsupdates en controle dat de site blijft werken',
          'Kleine aanpassingen (teksten, openingstijden, foto’s) en foutjes oplossen',
          'Rechtstreeks hulp via e-mail of app, maandelijks opzegbaar',
        ],
        excluded: [
          'Grote nieuwe functies, extra pagina’s of herontwerp (vooraf apart afgesproken)',
          'Externe kosten voor betaaldiensten of losse zakelijke e-mailpakketten',
        ],
      },
    ] satisfies PricingTier[],
    comparison: {
      title: 'Pakketten snel vergelijken',
      subtitle: 'Kies hieronder wat je nodig hebt of vergelijk alle onderdelen naast elkaar. Website Service blijft altijd optioneel.',
      quickFitLabel: 'Wat past bij mijn situatie?',
      quickFitOptions: [
        {
          tierId: 'start',
          label: 'Snel vindbaar op 1 pagina',
          advice: 'Start-website past het best: €200 – €250 eenmalig (1 tot 3 dagen).',
        },
        {
          tierId: 'business',
          label: 'Pagina’s & offertes ontvangen',
          advice: 'Business-website past het best: €400 – €450 eenmalig (1 tot 2 weken).',
        },
        {
          tierId: 'maatwerk',
          label: 'Portaal, inloggen of betalen',
          advice: 'Maatwerk past het best: vanaf €600 eenmalig (2 tot 4 weken).',
        },
      ] as const,
      columns: [
        { id: 'start', label: 'Start-website', shortLabel: 'Start' },
        { id: 'business', label: 'Business-website', shortLabel: 'Business' },
        { id: 'maatwerk', label: 'Maatwerk', shortLabel: 'Maatwerk' },
      ] as const,
      rows: [
        {
          label: 'Betaling bouw',
          values: ['Eenmalig', 'Eenmalig', 'Eenmalig'],
        },
        {
          label: 'Opbouw',
          values: [
            '1 overzichtspagina',
            'Meerdere losse pagina’s',
            'Meerdere pagina’s + eigen functies',
          ],
        },
        {
          label: 'Contact & aanvragen',
          values: [
            'Bellen, e-mail en WhatsApp-knop',
            'Offerte-, contact- of reserveringsformulier',
            'Uitgebreide planning of boekingssysteem',
          ],
        },
        {
          label: 'Inloggen & betalen',
          values: [
            'Niet inbegrepen',
            'Niet inbegrepen',
            'Klantportaal en online betalingen mogelijk',
          ],
        },
        {
          label: 'Onderhoud & hosting daarna',
          values: [
            'Zelf regelen of optioneel Website Service (€35 – €40/mnd)',
            'Zelf regelen of optioneel Website Service (€35 – €40/mnd)',
            'Zelf regelen of optioneel Website Service (€35 – €40/mnd)',
          ],
        },
        {
          label: 'Domein & externe kosten',
          values: [
            'Eigen domeinnaam & hosting apart',
            'Eigen domeinnaam & hosting apart',
            'Domein & betaalprovider (zoals iDEAL) apart',
          ],
        },
        {
          label: 'Doorlooptijd',
          values: ['1 tot 3 dagen', '1 tot 2 weken', '2 tot 4 weken'],
        },
        {
          label: 'Richtprijs (bouw)',
          values: ['€200 – €250 eenmalig', '€400 – €450 eenmalig', 'vanaf €600 eenmalig'],
        },
      ] satisfies PricingComparisonRow[],
    },
    caveatsHeading: 'Voorbehouden en eventuele extra kosten',
    transparencyNotes: [
      {
        id: 'optional-service',
        title: 'Geen verplichte abonnementen',
        description:
          'Website Service (€35 – €40 per maand) is helemaal vrijwillig. Je kiest vooraf tussen maandelijks gemak of eenmalige oplevering zonder maandkosten.',
      },
      {
        id: 'external-costs',
        title: 'Domeinnaam & externe diensten apart',
        description:
          'Kosten van externe partijen — zoals een eigen domeinnaam, zakelijke e-mail of betaalprovider (bijvoorbeeld iDEAL) — vallen buiten het pakket en benoemen we vooraf.',
      },
      {
        id: 'clear-quote',
        title: 'Richtprijzen en meerwerk vooraf afgesproken',
        description:
          'De genoemde bedragen zijn richtprijzen. De vaste prijs spreken we af in de offerte. Grote extra wensen achteraf bouwen we nooit zonder nieuw overleg.',
      },
    ] satisfies PricingTransparencyNote[],
    // TODO: Vul in of de richtprijzen inclusief of exclusief btw zijn
    vatNote: '[invullen: prijzen incl. of excl. btw]',
    advisor: {
      id: 'keuzehulp',
      eyebrow: 'Keuzehulp',
      title: 'Twijfel je welk pakket past?',
      subtitle:
        'Beantwoord 4 korte vragen over jouw zaak en wensen. Je ziet direct welk pakket als richtlijn het beste aansluit.',
      progressLabel: 'Beantwoord alle 4 vragen voor een persoonlijk advies',
      completedLabel: 'Advies op basis van jouw antwoorden',
      emptyTitle: 'Jouw pakketadvies verschijnt hier',
      emptyDescription:
        'Kies links bij alle vier de vragen het antwoord dat het beste bij jouw bedrijf past.',
      resultBadge: 'Vrijblijvend advies',
      ctaLabel: 'Bespreek mijn advies',
      resetLabel: 'Antwoorden wissen',
      questions: [
        {
          id: 'scope' as const,
          number: '01',
          prompt: 'Hoeveel informatie wil je op de website kwijt?',
          options: [
            {
              value: 'single' as const,
              label: 'Alles overzichtelijk op één pagina',
              hint: 'Wie je bent, diensten, foto’s, tijden en contact bij elkaar.',
            },
            {
              value: 'multi' as const,
              label: 'Meerdere losse pagina’s voor mijn diensten',
              hint: 'Bijvoorbeeld aparte pagina’s voor aanbod, voorbeelden en over ons.',
            },
            {
              value: 'custom' as const,
              label: 'Een uitgebreide site met eigen bedrijfsfuncties',
              hint: 'Speciaal gebouwd rond hoe jouw bedrijf werkt.',
            },
          ],
        },
        {
          id: 'interaction' as const,
          number: '02',
          prompt: 'Wat moeten klanten op de website kunnen doen?',
          options: [
            {
              value: 'contact' as const,
              label: 'Direct bellen, appen of de route bekijken',
              hint: 'Duidelijke knoppen naar telefoon, WhatsApp en Google Maps.',
            },
            {
              value: 'forms' as const,
              label: 'Een offerte aanvragen of afspraak/reservering sturen',
              hint: 'Formulieren die overzichtelijk in je e-mail binnenkomen.',
            },
            {
              value: 'portal' as const,
              label: 'Inloggen in een eigen account, portaal of online betalen',
              hint: 'Klantportaal, gebruikersaccounts of iDEAL-betalingen.',
            },
          ],
        },
        {
          id: 'maintenance' as const,
          number: '03',
          prompt: 'Hoe wil je het onderhoud na oplevering regelen?',
          options: [
            {
              value: 'self' as const,
              label: 'Eén keer betalen en daarna zelf regelen',
              hint: 'Geen vast maandbedrag bij ZoGebouwd na livegang.',
            },
            {
              value: 'service' as const,
              label: 'Ontzorgen met hosting en kleine aanpassingen',
              hint: 'Via Website Service (€35 – €40 per maand, maandelijks opzegbaar).',
            },
            {
              value: 'unsure' as const,
              label: 'Weet ik nog niet, wil ik graag bespreken',
              hint: 'We kijken in het gesprek wat het handigst en voordeligst is.',
            },
          ],
        },
        {
          id: 'timeline' as const,
          number: '04',
          prompt: 'Wanneer wil je ongeveer met de site live gaan?',
          options: [
            {
              value: 'fast' as const,
              label: 'Zo snel mogelijk (binnen enkele dagen)',
              hint: 'Snel online met de belangrijkste informatie.',
            },
            {
              value: 'normal' as const,
              label: 'Binnen één tot twee weken',
              hint: 'Tijd voor meerdere pagina’s en formulieren.',
            },
            {
              value: 'flexible' as const,
              label: 'Ik heb ruimte voor maatwerk (twee tot vier weken)',
              hint: 'Meer bouwtijd voor eigen functies en uitgebreid testen.',
            },
          ],
        },
      ],
    },
  },
  why: {
    id: 'waarom',
    eyebrow: 'Over ZoGebouwd',
    title: 'De mensen achter ZoGebouwd',
    subtitle:
      'Ahmad en Abdulkarim zijn de medeoprichters en developers van ZoGebouwd. Je hebt rechtstreeks contact met de mensen die je website ontwerpen, bouwen en testen.',
    teamMembers: [
      {
        name: 'Ahmad',
        role: 'Medeoprichter en developer',
        description:
          'Werkt samen met Abdulkarim aan websites die aansluiten op de wensen en zaak van de ondernemer.',
      },
      {
        name: 'Abdulkarim',
        role: 'Medeoprichter en developer',
        description:
          'Werkt samen met Ahmad aan websites die aansluiten op de wensen en zaak van de ondernemer.',
      },
    ] satisfies TeamMember[],
    approachTitle: 'Zo werken wij samen',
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
          'Niet altijd. Soms volstaat een goed Google-profiel. Een website is handig als je je aanbod wilt uitleggen, prijzen wilt tonen of aanvragen wilt ontvangen.',
      },
      {
        id: 'aanleveren',
        question: 'Wat moet ik zelf aanleveren?',
        answer:
          'Lever je teksten of informatie, logo en foto’s aan. Ontbreekt iets, dan denken we mee. Foto’s maken we alleen met jouw toestemming.',
      },
      {
        id: 'kosten',
        question: 'Wat kost een website?',
        answer:
          'Richtprijzen: Start €200–€250, Business €400–€450 en maatwerk vanaf €600 (eenmalig). De vaste prijs en eventuele externe kosten staan vooraf in de offerte.',
      },
      {
        id: 'doorlooptijd',
        question: 'Hoe lang duurt het bouwen?',
        answer:
          'Richtlijnen: Start 1–3 dagen, Business 1–2 weken en maatwerk 2–4 weken. De definitieve planning bespreken we vooraf.',
      },
      {
        id: 'onderhoud',
        question: 'Is onderhoud verplicht?',
        answer:
          'Nee. Website Service kost €35–€40 per maand en is optioneel. Je kunt je website ook zelf beheren; domein- en andere externe kosten zijn apart.',
      },
      {
        id: 'resultaat',
        question: 'Beloven jullie meer klanten of een plek bovenaan in Google?',
        answer:
          'Nee. We beloven geen extra klanten of hoge Google-positie. We bouwen een snelle site die goed werkt op mobiel en testen links en formulieren.',
      },
      {
        id: 'ai',
        question: 'Gebruiken jullie AI?',
        answer:
          'Ja, als programmeerhulpmiddel. Wij maken de keuzes en controleren het resultaat zelf voordat het live gaat.',
      },
      {
        id: 'eigendom',
        question: 'Wie is eigenaar van de website?',
        answer:
          'De afspraken over domeinnaam, bestanden en broncode zijn nog niet op de website vastgelegd. Vraag hiernaar voordat je akkoord gaat met een opdracht.',
      },
      {
        id: 'buiten-zeeland',
        question: 'Werken jullie ook buiten Zeeland?',
        answer:
          'Ja. Onze focus ligt op Zeeland; voor een kennismaking buiten Zeeland gebruiken we videobellen.',
      },
    ] satisfies FaqItem[],
  },
  contact: {
    id: 'contact',
    eyebrow: 'Kennismaken',
    title: 'Zullen we een keer bij je langskomen?',
    subtitle:
      'Het eerste gesprek is gratis en zonder verplichting. Je ontvangt vooraf een heldere richtprijs.',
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
    form: {
      title: 'Stuur je aanvraag direct mee',
      subtitle:
        'Vul hieronder je gegevens in. Het gekozen pakket of keuzehulp-advies wordt automatisch meegenomen.',
      nameLabel: 'Naam of bedrijfsnaam (verplicht)',
      namePlaceholder: 'Bijv. Bakkerij Het Ovenhuis',
      replyToLabel: 'E-mailadres of telefoonnummer (verplicht)',
      replyToPlaceholder: 'bijv. naam@bedrijf.nl of 06-12345678',
      packageLabel: 'Onderwerp of pakketinteresse',
      packageOptions: [
        'Algemene kennismaking (nog geen voorkeur)',
        'Start-website (€200 – €250 eenmalig)',
        'Business-website (€400 – €450 eenmalig)',
        'Maatwerk (vanaf €600 eenmalig)',
        'Website Service (€35 – €40 per maand, optioneel)',
      ],
      messageLabel: 'Korte toelichting (optioneel)',
      messagePlaceholder: 'Vertel kort wat voor bedrijf je hebt of wat de site moet kunnen.',
      submitLabel: 'Aanvraag klaarzetten',
      directNotice:
        'Na controle staat jouw bericht meteen klaar om via je eigen e-mail of klembord te versturen.',
      privacyNotice:
        'Privacy bij dit formulier: we gebruiken je naam, contactgegeven en bericht alleen om te reageren op je kennismaking of offerte. Geen reclame- of trackingcookies.',
      privacyButtonLabel: 'Bekijk privacy-overzicht',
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
    privacyOverview: {
      title: 'Privacy bij het contactformulier',
      statusBadge: 'Conceptoverzicht · definitieve privacyverklaring [nog maken]',
      intro:
        'ZoGebouwd vraagt via deze website alleen de gegevens die nodig zijn om persoonlijk op jouw aanvraag te reageren. De definitieve juridische privacyverklaring wordt vóór officiële livegang gekoppeld.',
      points: [
        {
          label: 'Welke gegevens we vragen',
          detail:
            'Je naam of bedrijfsnaam, je e-mailadres of telefoonnummer, en eventueel het gekozen pakket of je korte toelichting.',
        },
        {
          label: 'Waarvoor we dit gebruiken',
          detail:
            'Uitsluitend om contact met je op te nemen voor een kennismaking of om een vrijblijvende offerte te maken. We sturen geen nieuwsbrieven en verkopen geen gegevens.',
        },
        {
          label: 'Cookies en metingen',
          detail:
            'Deze website plaatst geen advertentie- of trackingcookies. Er worden geen bezoekersprofielen opgebouwd.',
        },
        {
          label: 'Jouw rechten',
          detail:
            'Je kunt altijd vragen om je gegevens in te zien, aan te passen of te laten verwijderen door te mailen naar info@zogebouwd.nl.',
        },
      ],
      pendingTitle: 'Nog in te vullen vóór officiële livegang',
      pendingItems: [
        'KVK-nummer, Btw-id en vestigingsadres toevoegen zodra definitief bekend.',
        'Exacte bewaartermijn van e-mails/aanvragen en gekozen verzenddienst vastleggen in de definitieve privacyverklaring.',
      ],
    },
  },
} as const;
