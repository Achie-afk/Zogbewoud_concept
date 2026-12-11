import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveTheme,
  getOppositeTheme,
  getActiveSectionId,
  getScrollProgress,
  isScrolledToBottom,
  extractPlaceholders,
  getWrappedFocusIndex,
  resolveNavigationTargetId,
  resolveHeroPreview,
  shouldHandleInPageAnchor,
  shouldPushHistoryState,
  getRevealMotionConfig,
  getPanelMotionConfig,
  MOTION_DURATION,
  recommendWebsitePackage,
  buildAdvisorContactLinks,
  validateContactInquiry,
  buildContactInquiryMessage,
  isRealWhatsAppNumber,
  sanitizeSingleLine,
  getArrowNavigationIndex,
} from './zogebouwd';
import { createApp } from '../../server';
import { isPublicIpAddress, resolvePublicWebhookAddress } from './outboundWebhook';
import { siteContent } from '../data/siteContent';
import {
  BUTTON_VARIANTS,
  BUTTON_SIZES,
  CARD_VARIANTS,
  CARD_PADDINGS,
  LABEL_VARIANTS,
  LABEL_SIZES,
  getButtonPresentation,
  getCardPresentation,
  getLabelPresentation,
} from '../components/ui/variants';

function collectTsxFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTsxFiles(fullPath));
    } else if (entry.name.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
  return files;
}

test('outbound webhook destinations reject non-public and mixed DNS answers', async () => {
  assert.equal(isPublicIpAddress('8.8.8.8'), true);
  assert.equal(isPublicIpAddress('2606:4700:4700::1111'), true);
  assert.equal(isPublicIpAddress('10.0.0.8'), false);
  assert.equal(isPublicIpAddress('127.0.0.1'), false);
  assert.equal(isPublicIpAddress('::ffff:127.0.0.1'), false);
  assert.equal(isPublicIpAddress('2001:db8::1'), false);

  const resolved = await resolvePublicWebhookAddress('webhook.example', async () => [
    { address: '8.8.8.8', family: 4 },
    { address: '2001:4860:4860::8888', family: 6 },
  ]);
  assert.deepEqual(resolved, { address: '8.8.8.8', family: 4 });

  const mixed = await resolvePublicWebhookAddress('webhook.example', async () => [
    { address: '8.8.8.8', family: 4 },
    { address: '10.0.0.8', family: 4 },
  ]);
  assert.equal(mixed, null);
});

test('resolveTheme defaults safely to modern-blue', () => {
  assert.equal(resolveTheme('modern-blue'), 'modern-blue');
  assert.equal(resolveTheme('warm-minimalism'), 'warm-minimalism');
  assert.equal(resolveTheme('unknown'), 'modern-blue');
  assert.equal(resolveTheme(null), 'modern-blue');
});

test('ZG-05 logo uses the PNG mark with white areas changed to black', () => {
  const pngPath = path.resolve(process.cwd(), 'public/zogebouwd-mark.png');
  assert.ok(fs.existsSync(pngPath));
  assert.ok(fs.statSync(pngPath).size > 1000);

  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(html.includes('href="/zogebouwd-mark.png"'));

  const logoSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Logo.tsx'),
    'utf8'
  );
  assert.ok(logoSrc.includes('src="/zogebouwd-mark.png"'));
  assert.ok(logoSrc.includes('draggable={false}'));
  assert.ok(logoSrc.includes('object-contain'));

  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('surface="light"'));
  assert.equal(headerSrc.includes('backgroundColor: \'var(--bg-dark)\''), false);
});

test('ZG-01 final brand direction uses Modern Blue consistently', () => {
  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes("const theme: ThemeId = 'modern-blue'"));
  assert.equal(appSrc.includes('<ThemeSwitcher'), false);
  assert.equal(appSrc.includes('handleThemeChange'), false);

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.ok(css.includes('Definitieve huisstijl: Modern Blue'));
  assert.ok(css.includes('html[data-theme="modern-blue"]'));
});

test('getOppositeTheme toggles between the two themes', () => {
  assert.equal(getOppositeTheme('modern-blue'), 'warm-minimalism');
  assert.equal(getOppositeTheme('warm-minimalism'), 'modern-blue');
});

test('getActiveSectionId selects the section containing the offset', () => {
  const sections = [
    { id: 'werkwijze', top: 400, bottom: 1000 },
    { id: 'voorbeelden', top: 1000, bottom: 1800 },
    { id: 'aanbod', top: 1800, bottom: 2600 },
  ];

  assert.equal(getActiveSectionId(sections, 140), null);
  assert.equal(getActiveSectionId(sections, 500), 'werkwijze');
  assert.equal(getActiveSectionId(sections, 1200), 'voorbeelden');
  assert.equal(getActiveSectionId(sections, 2800), 'aanbod');
  assert.equal(getActiveSectionId([], 140), null);
});

test('siteContent preserves required placeholders and honesty rules', () => {
  const placeholders = extractPlaceholders(siteContent);
  assert.ok(placeholders.includes('[invullen: prijzen incl. of excl. btw]'));
  assert.equal(placeholders.includes('[invullen: afspraak over eigenaarschap en overdracht]'), false);
  assert.ok(placeholders.includes('[invullen]'));
  assert.ok(placeholders.includes('[nog maken]'));

  const serialized = JSON.stringify(siteContent).toLowerCase();
  assert.equal(serialized.includes(' vof'), false);
  assert.equal(serialized.includes('b.v.'), false);
  assert.equal(serialized.includes('bv.'), false);
});

test('reusable UI component variants produce consistent token-backed styles and responsive sizes', () => {
  for (const variant of BUTTON_VARIANTS) {
    for (const size of BUTTON_SIZES) {
      const pres = getButtonPresentation({ variant, size });
      assert.ok(pres.className.includes('inline-flex'));
      assert.equal(pres.style.fontFamily, 'var(--font-sans)');
      if (variant === 'segment') {
        assert.equal(pres.style.borderRadius, 'var(--radius-sm)');
      } else if (variant !== 'link') {
        assert.equal(pres.style.borderRadius, 'var(--radius-md)');
      }
    }
  }
  assert.ok(getButtonPresentation({ fullWidth: true }).className.includes('w-full'));
  assert.equal(
    /(?:^|\s)inline-flex(?:\s|$)/.test(
      getButtonPresentation({ className: 'hidden sm:inline-flex' }).className
    ),
    false
  );
  assert.equal(getButtonPresentation({ variant: 'featured' }).style.backgroundColor, 'var(--featured-cta-bg)');
  assert.equal(getButtonPresentation({ variant: 'primary' }).style.backgroundColor, 'var(--accent)');
  assert.equal(getButtonPresentation({ variant: 'secondary' }).style.borderColor, 'var(--ink)');
  assert.equal(getButtonPresentation({ variant: 'ghost' }).style.backgroundColor, 'var(--bg-card)');
  assert.equal(getButtonPresentation({ variant: 'segment', active: true }).style.backgroundColor, 'var(--accent)');
  assert.equal(getButtonPresentation({ variant: 'segment', active: false }).style.backgroundColor, 'transparent');
  assert.equal(getButtonPresentation({ variant: 'segment' }).style.borderRadius, 'var(--radius-sm)');
  assert.ok(getButtonPresentation({ variant: 'segment', size: 'xs' }).className.includes('min-h-[44px]'));
  assert.ok(
    getButtonPresentation({ variant: 'link', size: 'xs' }).className.includes('min-h-[44px]')
  );

  for (const variant of CARD_VARIANTS) {
    for (const padding of CARD_PADDINGS) {
      const card = getCardPresentation({ variant, padding });
      assert.ok(card.className.includes('border'));
      assert.ok(card.style.borderRadius === 'var(--radius-lg)' || card.style.borderRadius === 'var(--radius-xl)');
    }
  }
  const featuredCard = getCardPresentation({ variant: 'featured' });
  assert.ok(featuredCard.className.includes('zg-on-dark'));
  assert.equal(featuredCard.style.backgroundColor, 'var(--bg-dark)');
  assert.equal(getCardPresentation({ padding: 'none' }).style.padding, undefined);

  for (const variant of LABEL_VARIANTS) {
    for (const size of LABEL_SIZES) {
      const lbl = getLabelPresentation({ variant, size });
      assert.ok(lbl.className.length > 0);
      assert.ok(lbl.style.color);
    }
  }
  assert.ok(getLabelPresentation({ variant: 'step' }).className.includes('tabular-nums'));
  assert.equal(getLabelPresentation({ variant: 'badge' }).style.borderRadius, 'var(--radius-xs)');
});

test('central design tokens cover spacing, radius, shadows, typography, and components reuse ui primitives without raw hex or sub-12px text', () => {
  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  for (const token of [
    '--space-section-y',
    '--space-container-x',
    '--space-card',
    '--radius-sm',
    '--radius-md',
    '--radius-lg',
    '--shadow-card',
    '--shadow-elevated',
    '--shadow-floating',
    '--font-display',
    '--font-sans',
    '--text-h1',
    '--text-h2',
    '--text-h3',
    '--text-lead',
    '--text-body',
    '--measure-prose',
  ]) {
    assert.ok(css.includes(token), `Missing central token ${token} in src/index.css`);
  }

  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('Plus+Jakarta+Sans:wght@600;700'));
  assert.ok(indexHtml.includes('Inter:wght@400;500;600'));

  const componentsDir = path.resolve(process.cwd(), 'src/components');
  const componentFiles = collectTsxFiles(componentsDir);

  for (const filePath of [...componentFiles, path.resolve(process.cwd(), 'src/App.tsx')]) {
    const content = fs.readFileSync(filePath, 'utf8');
    assert.equal(
      /#[0-9a-fA-F]{3,8}\b/.test(content),
      false,
      `Found raw hex color in ${path.basename(filePath)}`
    );
    assert.equal(
      /\bshadow-(sm|md|lg|xl|2xl)\b/.test(content),
      false,
      `Found hardcoded Tailwind shadow utility in ${path.basename(filePath)}`
    );
    assert.equal(
      content.includes('max-w-6xl'),
      false,
      `Found duplicated max-w-6xl container width in ${path.basename(filePath)}`
    );
    assert.equal(
      /text-\[(10|11)px\]/.test(content),
      false,
      `Found sub-12px text class in ${path.basename(filePath)}`
    );
  }

  for (const sectionFile of [
    'Header.tsx',
    'Hero.tsx',
    'HeroShowcase.tsx',
    'ProcessSection.tsx',
    'ExamplesSection.tsx',
    'PricingSection.tsx',
    'WhySection.tsx',
    'FaqSection.tsx',
    'ContactSection.tsx',
    'ThemeSwitcher.tsx',
  ]) {
    const content = fs.readFileSync(path.join(componentsDir, sectionFile), 'utf8');
    assert.ok(
      content.includes("from './ui'"),
      `${sectionFile} should import reusable UI components from ./ui`
    );
  }
});

test('header navigation links, contact CTA, and anchor scroll offset are properly configured', () => {
  assert.ok(siteContent.navigation.length >= 4);
  for (const item of siteContent.navigation) {
    assert.ok(item.href.startsWith('#'));
    assert.ok(item.label.length > 0);
  }
  assert.equal(siteContent.headerCta.href, '#contact');
  assert.equal(siteContent.headerCta.label, 'Bekijk contactmogelijkheden');

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.ok(css.includes('scroll-margin-top: var(--scroll-margin-header)'));
  assert.equal(css.includes('.zg-btn-primary'), false);
  assert.equal(css.includes('.zg-btn-secondary'), false);
  assert.equal(css.includes('.zg-card'), false);

  const headerSource = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Header.tsx'), 'utf8');
  assert.ok(headerSource.includes('fixed top-0'));
  assert.ok(headerSource.includes('data-scrolled'));
  assert.ok(headerSource.includes('mobile-nav-drawer'));
  assert.ok(headerSource.includes('getWrappedFocusIndex'));
  assert.ok(headerSource.includes('navigateToAnchor'));
  assert.ok(headerSource.includes('handleInPageAnchorClick'));
});

test('ZG-55 hero and header keep a calm, uncluttered first impression', () => {
  const headerSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  const heroSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Hero.tsx'),
    'utf8'
  );

  assert.equal(headerSource.includes('leesvoortgangslijn'), false);
  assert.equal(headerSource.includes('scrollProgress'), false);
  assert.equal(headerSource.includes('getScrollProgress'), false);
  assert.equal(heroSource.includes('animate-mesh-slow'), false);
  assert.equal(heroSource.includes('hero-mesh-1'), false);
  assert.equal(heroSource.includes('hero-mesh-2'), false);
  assert.equal(heroSource.includes('<dl'), false);
});

test('MagneticButton forwards id, disabled, and ARIA props cleanly', () => {
  const interactiveSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/InteractiveElements.tsx'),
    'utf8'
  );
  for (const prop of [
    'id={id}',
    'disabled={disabled}',
    'aria-expanded={ariaExpanded}',
    'aria-controls={ariaControls}',
    'aria-pressed={ariaPressed}',
    'aria-current={ariaCurrent}',
  ]) {
    assert.ok(
      interactiveSource.includes(prop),
      `MagneticButton missing forwarded attribute ${prop}`
    );
  }
});

test('getWrappedFocusIndex and resolveNavigationTargetId handle drawer focus and destinations cleanly', () => {
  assert.equal(getWrappedFocusIndex(0, 0, false), -1);
  assert.equal(getWrappedFocusIndex(-1, 5, false), 0);
  assert.equal(getWrappedFocusIndex(0, 5, false), 1);
  assert.equal(getWrappedFocusIndex(4, 5, false), 0);
  assert.equal(getWrappedFocusIndex(0, 5, true), 4);
  assert.equal(getWrappedFocusIndex(-1, 5, true), 4);
  assert.equal(getWrappedFocusIndex(3, 5, true), 2);

  assert.equal(resolveNavigationTargetId('#aanbod'), 'aanbod');
  assert.equal(resolveNavigationTargetId('#top'), 'top');
  assert.equal(resolveNavigationTargetId('#'), null);
  assert.equal(resolveNavigationTargetId('/privacy'), null);
});

test('project build config avoids __dirname and declares test script', () => {
  const viteConfig = fs.readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
  assert.equal(viteConfig.includes('__dirname'), false);
  assert.ok(viteConfig.includes('import.meta.dirname'));

  const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'));
  assert.ok(pkg.scripts?.test);
  assert.ok(fs.existsSync(path.resolve(process.cwd(), 'package-lock.json')));
});

test('ZG-08 hero communicates the offer with one clear contact action', () => {
  assert.equal(siteContent.hero.label, 'WEBDESIGN · ZEELAND');
  assert.equal(
    siteContent.hero.title,
    'Jouw bedrijf verdient een sterke online uitstraling.'
  );
  assert.equal(
    siteContent.hero.subtitle,
    'Wij ontwerpen en bouwen professionele websites die passen bij jouw onderneming.'
  );
  assert.equal(siteContent.hero.primaryCta.href, '#contact');
  assert.equal(siteContent.hero.primaryCta.label, 'Bespreek jouw website');
  assert.equal('secondaryCta' in siteContent.hero, false);
  assert.ok(siteContent.hero.previews.length >= 3);

  const selected = resolveHeroPreview(siteContent.hero.previews, 'bakkerij');
  assert.equal(selected?.id, 'bakkerij');
  assert.equal(selected?.location, 'Goes');

  const fallback = resolveHeroPreview(siteContent.hero.previews, 'onbekend');
  assert.equal(fallback?.id, siteContent.hero.previews[0].id);
  assert.equal(resolveHeroPreview([], 'kapsalon'), null);

  for (const preview of siteContent.hero.previews) {
    assert.equal(preview.badge, 'Voorbeeld');
    assert.equal(preview.mobileHighlights.length, 2);
  }

  const heroSource = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Hero.tsx'), 'utf8');
  assert.equal(heroSource.includes('border-dashed'), false);
  assert.equal(heroSource.includes('[Foto van jouw zaak]'), false);
  assert.equal(heroSource.includes('HeroShowcase'), false);
  assert.equal(heroSource.includes('secondaryCta'), false);
  assert.ok(heroSource.includes('aria-labelledby="hero-heading"'));
  assert.ok(heroSource.includes('handleInPageAnchorClick'));
  assert.ok(heroSource.includes('useReducedMotion'));
  assert.ok(heroSource.includes('prefersReduced: Boolean(prefersReduced)'));
  assert.ok(heroSource.includes('HERO_VIDEO_RESTART_INTERVAL_MS = 30_000'));
  assert.ok(heroSource.includes('video.currentTime = 0'));
});

test('ZG-09 scroll tracking, bottom activation, scroll progress, and anchor interception work reliably', () => {
  const sections = [
    { id: 'werkwijze', top: 400, bottom: 1000 },
    { id: 'aanbod', top: 1000, bottom: 2000 },
    { id: 'contact', top: 2300, bottom: 2700 },
  ];

  // Tall viewport scrolled to bottom before contact.top crosses scrollOffset
  assert.equal(getActiveSectionId(sections, 2100, { atBottom: true }), 'contact');
  assert.equal(getActiveSectionId(sections, 2100, { atBottom: false }), 'aanbod');

  assert.equal(isScrolledToBottom(2100, 900, 3000), true);
  assert.equal(isScrolledToBottom(2095, 900, 3000), true);
  assert.equal(isScrolledToBottom(1500, 900, 3000), false);
  assert.equal(isScrolledToBottom(0, 900, 800), false);

  assert.equal(getScrollProgress(0, 2000), 0);
  assert.equal(getScrollProgress(-10, 2000), 0);
  assert.equal(getScrollProgress(1000, 2000), 0.5);
  assert.equal(getScrollProgress(2500, 2000), 1);
  assert.equal(getScrollProgress(100, 0), 0);

  const normalClick = {
    defaultPrevented: false,
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
  };
  assert.equal(shouldHandleInPageAnchor('#aanbod', normalClick), true);
  assert.equal(shouldHandleInPageAnchor('#top', normalClick), true);
  assert.equal(shouldHandleInPageAnchor('mailto:info@zogebouwd.nl', normalClick), false);
  assert.equal(shouldHandleInPageAnchor('#aanbod', { ...normalClick, metaKey: true }), false);
  assert.equal(shouldHandleInPageAnchor('#aanbod', { ...normalClick, button: 1 }), false);
  assert.equal(shouldHandleInPageAnchor('#aanbod', { ...normalClick, defaultPrevented: true }), false);

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.ok(css.includes('main[id]'));

  const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSource.includes('isScrolledToBottom'));
  assert.ok(appSource.includes('tabIndex={-1}'));

  for (const file of ['Hero.tsx', 'PricingSection.tsx', 'Footer.tsx', 'Header.tsx']) {
    const src = fs.readFileSync(path.resolve(process.cwd(), 'src/components', file), 'utf8');
    assert.ok(src.includes('handleInPageAnchorClick'), `${file} should use handleInPageAnchorClick`);
  }
  const footerSource = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  assert.ok(footerSource.includes('footer-back-to-top'));
});

test('ZG-10 HeroShowcase delivers sharp, theme-matched, responsive website previews', () => {
  for (const preview of siteContent.hero.previews) {
    assert.equal(preview.pages.length, 3);
    assert.ok(preview.pages[0].subline.length > 10);
    assert.ok(preview.secondaryLinkLabel.length > 0);
  }

  const showcaseSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'),
    'utf8'
  );
  assert.equal(showcaseSource.includes('border-dashed'), false);
  assert.ok(showcaseSource.includes('aspect-[16/9]'));
  assert.ok(showcaseSource.includes('aspect-[16/6]'));
  assert.ok(showcaseSource.includes('sm:pr-44'));
  assert.ok(showcaseSource.includes('xl:pr-48'));
  assert.ok(showcaseSource.includes('var(--bg-card)'));
  assert.ok(showcaseSource.includes('var(--bg-dark)'));
});

test('ZG-20 hero demos provide usable responsive navigation and simulated actions without sending data', () => {
  const { hero } = siteContent;
  assert.ok(hero.showcaseCaption.toLowerCase().includes('interactieve demo'));
  assert.ok(hero.showcaseCaption.toLowerCase().includes('niet verstuurd'));

  for (const preview of hero.previews) {
    assert.equal(preview.badge, 'Voorbeeld');
    for (const page of preview.pages) {
      assert.ok(page.label.length > 0);
      assert.ok(page.headline.length > 0);
      assert.ok(page.subline.length > 0);
    }
  }

  const showcaseSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'),
    'utf8'
  );
  assert.ok(showcaseSource.includes('handlePageKeyDown'));
  assert.ok(showcaseSource.includes('ariaCurrent='));
  assert.ok(showcaseSource.includes('aria-live="polite"'));
  assert.ok(showcaseSource.includes('role="status"'));
  assert.ok(showcaseSource.includes('er wordt niets verstuurd of opgeslagen'));
  assert.ok(showcaseSource.includes('min-h-10'));
});

test('ZG-11 subtle animations support content, clamp motion, and respect reduced-motion', () => {
  const reducedReveal = getRevealMotionConfig(true, 0.1, 14);
  assert.deepEqual(reducedReveal, { enabled: false });

  const calmReveal = getRevealMotionConfig(false, 0.9, 40);
  assert.equal(calmReveal.enabled, true);
  if (calmReveal.enabled) {
    assert.equal(calmReveal.initial.y, 16);
    assert.equal(calmReveal.transition.delay, 0.24);
    assert.equal(calmReveal.transition.duration, MOTION_DURATION.enter);
    assert.equal(calmReveal.viewport.once, true);
  }

  const reducedPanel = getPanelMotionConfig(true);
  assert.equal(reducedPanel.enabled, false);
  assert.equal(reducedPanel.duration, 0);

  const normalPanel = getPanelMotionConfig(false);
  assert.equal(normalPanel.enabled, true);
  assert.ok(normalPanel.duration > 0 && normalPanel.duration <= 0.35);

  const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSource.includes('<MotionConfig reducedMotion="user">'));
  assert.ok(appSource.includes('useReducedMotion'));

  const faqSource = fs.readFileSync(path.resolve(process.cwd(), 'src/components/FaqSection.tsx'), 'utf8');
  assert.ok(faqSource.includes('aria-controls={panelId}'));
  assert.ok(faqSource.includes('aria-labelledby={buttonId}'));
  assert.ok(faqSource.includes('getPanelMotionConfig'));

  const showcaseSource = fs.readFileSync(path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'), 'utf8');
  assert.ok(showcaseSource.includes('AnimatePresence'));
  assert.ok(showcaseSource.includes('getPanelMotionConfig'));

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(css.includes('scroll-behavior: auto'));
  assert.ok(css.includes('animation-duration: 0.01ms !important'));
  assert.ok(css.includes('transition-duration: 0.01ms !important'));
});

test('ZG-12 page composition enforces unified container alignment, eyebrows, and surface contrast', () => {
  for (const sectionKey of ['process', 'examples', 'pricing', 'why', 'faq', 'contact'] as const) {
    assert.ok(
      siteContent[sectionKey].eyebrow.length > 0,
      `Missing eyebrow for section ${sectionKey}`
    );
  }
  assert.equal(siteContent.contact.expectations.length, 3);

  const sectionFiles = [
    'ProcessSection.tsx',
    'ExamplesSection.tsx',
    'PricingSection.tsx',
    'WhySection.tsx',
    'FaqSection.tsx',
    'ContactSection.tsx',
  ];
  for (const file of sectionFiles) {
    const src = fs.readFileSync(path.resolve(process.cwd(), 'src/components', file), 'utf8');
    assert.ok(src.includes('zg-section'), `${file} should use .zg-section for consistent spacing and dividers`);
    assert.ok(src.includes('zg-container'), `${file} should align to unified .zg-container`);
    assert.ok(src.includes('eyebrow'), `${file} should render its section eyebrow`);
  }

  const examplesSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'), 'utf8');
  assert.equal(examplesSrc.includes('variant="badge"'), false);

  const pricingSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/PricingSection.tsx'), 'utf8');
  assert.ok(pricingSrc.includes('variant="primary"'));
  assert.ok(pricingSrc.includes("'surface'") || pricingSrc.includes('variant="surface"'));

  const contactSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ContactSection.tsx'), 'utf8');
  assert.ok(contactSrc.includes('lg:border-l'));
});

test('ZG-21 process explains all collaboration stages, customer actions, and feedback moments responsively', () => {
  const processContent = siteContent.process;
  assert.equal(processContent.steps.length, 4);
  assert.match(processContent.steps[0].title.toLowerCase(), /kennismaken/);
  assert.match(processContent.steps.at(-1)?.title.toLowerCase() ?? '', /live|oplever/);

  for (const step of processContent.steps) {
    assert.ok(step.description.length > 0, `${step.title} should explain the stage`);
    assert.ok(step.customerAction.length > 0, `${step.title} should explain the customer's role`);
    assert.ok(step.feedbackMoment.length > 0, `${step.title} should explain its feedback moment`);
  }

  assert.ok(processContent.steps[2].feedbackMoment.toLowerCase().includes('offerte'));
  assert.ok(processContent.steps[3].feedbackMoment.toLowerCase().includes('goedkeuring'));

  const processSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ProcessSection.tsx'),
    'utf8'
  );
  assert.ok(processSrc.includes('Jouw bijdrage'));
  assert.ok(processSrc.includes('Afstemming en feedback'));
  assert.ok(processSrc.includes('sm:grid-cols-2'));
  assert.ok(processSrc.includes('min-w-0'));
});

test('ZG-22 about section introduces both founders with supported roles and their shared approach', () => {
  const { why } = siteContent;
  assert.equal(why.teamMembers.length, 2);
  assert.deepEqual(
    why.teamMembers.map((member) => member.name),
    ['Ahmad', 'Abdulkarim']
  );
  assert.ok(why.teamMembers.every((member) => member.role === 'Medeoprichter en developer'));
  assert.ok(why.teamMembers.every((member) => member.description.toLowerCase().includes('werkt samen')));
  assert.equal(why.approachTitle, 'Zo werken wij samen');

  const aboutSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/WhySection.tsx'),
    'utf8'
  );
  assert.ok(aboutSrc.includes('teamMembers.map'));
  assert.ok(aboutSrc.includes('Medeoprichters van ZoGebouwd'));
  assert.ok(aboutSrc.includes('approachTitle'));
  assert.ok(aboutSrc.includes('md:grid-cols-2'));
});

test('ZG-57 uses open layouts for process, about, and FAQ without stacked card surfaces', () => {
  const processSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ProcessSection.tsx'),
    'utf8'
  );
  const aboutSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/WhySection.tsx'),
    'utf8'
  );
  const faqSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/FaqSection.tsx'),
    'utf8'
  );

  assert.ok(processSrc.includes('customerAction'));
  assert.ok(processSrc.includes('feedbackMoment'));
  assert.ok(aboutSrc.includes('teamMembers.map'));
  assert.ok(aboutSrc.includes('why.items.map'));
  assert.ok(faqSrc.includes('siteContent.faq.items.map'));
  assert.ok(faqSrc.includes('aria-expanded={isOpen}'));
  assert.ok(faqSrc.includes('aria-controls={panelId}'));

  for (const [file, source] of [
    ['ProcessSection.tsx', processSrc],
    ['WhySection.tsx', aboutSrc],
    ['FaqSection.tsx', faqSrc],
  ]) {
    assert.equal(source.includes('<Card'), false, `${file} should not add card surfaces`);
  }
});

test('ZG-23 makes verified contact and project expectations easy to find without presenting placeholders as facts', () => {
  assert.equal(siteContent.contact.email.address, 'info@zogebouwd.nl');
  assert.ok(siteContent.contact.subtitle.includes('gratis'));
  assert.ok(siteContent.contact.expectations.length > 0);
  assert.ok(
    siteContent.faq.items
      .find((item) => item.id === 'eigendom')
      ?.answer.includes('nog niet op de website vastgelegd')
  );
  assert.ok(siteContent.examples.honestyNotice.toLowerCase().includes('geen verzonnen reviews'));

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  assert.ok(contactSrc.includes('href="#werkwijze"'));
  assert.ok(contactSrc.includes('href="#aanbod"'));
  assert.ok(contactSrc.includes('{hasRealWhatsApp && ('));
  assert.equal(contactSrc.includes('contact.whatsapp.displayPlaceholder'), false);
  assert.equal(contactSrc.includes('responseTimePlaceholder'), false);

  const footerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Footer.tsx'),
    'utf8'
  );
  assert.equal(footerSrc.includes('footer.phonePlaceholder'), false);
  assert.equal(footerSrc.includes('footer.addressPlaceholder'), false);
  assert.ok(footerSrc.includes("footer.legalLine.includes('[invullen]')"));

  const examplesSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'),
    'utf8'
  );
  assert.ok(examplesSrc.includes('{examples.honestyNotice}'));
});

test('ZG-24 FAQ answers stay concise and disclose their panels accessibly', () => {
  const { items } = siteContent.faq;
  assert.ok(items.length >= 8);
  assert.ok(items.every((item) => item.question.length > 0 && item.answer.length <= 200));
  assert.match(items.find((item) => item.id === 'kosten')?.answer ?? '', /€200|€400|€600/);
  assert.match(items.find((item) => item.id === 'onderhoud')?.answer ?? '', /optioneel/);
  assert.match(
    items.find((item) => item.id === 'eigendom')?.answer ?? '',
    /nog niet op de website vastgelegd/
  );
  assert.equal(items.some((item) => item.answer.includes('[invullen]')), false);

  const faqSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/FaqSection.tsx'),
    'utf8'
  );
  for (const requiredPattern of [
    'type="button"',
    'aria-expanded={isOpen}',
    'aria-controls={panelId}',
    'aria-labelledby={buttonId}',
    'aria-hidden={!isOpen}',
    'id={panelId}',
    'onKeyDown={(e) => handleAccordionKeyDown(e, index)}',
  ]) {
    assert.ok(faqSrc.includes(requiredPattern), `FAQ is missing ${requiredPattern}`);
  }
  assert.equal(faqSrc.includes('{isOpen && ('), false);
  assert.equal(getArrowNavigationIndex('ArrowDown', 0, items.length, 'vertical'), 1);
  assert.equal(getArrowNavigationIndex('ArrowUp', 0, items.length, 'vertical'), items.length - 1);
  assert.equal(getArrowNavigationIndex('Home', items.length - 1, items.length, 'vertical'), 0);
  assert.equal(getArrowNavigationIndex('End', 0, items.length, 'vertical'), items.length - 1);
});

test('ZG-25 CTA labels describe their destinations and preserve contact context', () => {
  assert.equal(siteContent.headerCta.href, '#contact');
  assert.equal(siteContent.headerCta.label, 'Bekijk contactmogelijkheden');
  assert.equal(siteContent.hero.primaryCta.href, '#contact');
  assert.equal(siteContent.hero.primaryCta.label, 'Bespreek jouw website');
  assert.equal('secondaryCta' in siteContent.hero, false);
  assert.equal(siteContent.pricing.advisor.ctaLabel, 'Bespreek mijn advies');

  const pricingSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingSection.tsx'),
    'utf8'
  );
  assert.ok(pricingSrc.includes('<span>Bespreek dit pakket</span>'));
  assert.ok(pricingSrc.includes('onSelectPackage?.('));
  assert.ok(pricingSrc.includes('href="#contact"'));

  const advisorSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PackageAdvisor.tsx'),
    'utf8'
  );
  assert.ok(advisorSrc.includes('{advisor.ctaLabel}'));
  assert.ok(advisorSrc.includes('onContactWithAdvice(recommendation)'));

  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('setAttachedAdvice(recommendation)'));
  assert.ok(appSrc.includes("navigateToAnchor('#contact'"));
});

test('ZG-26 contact details provide working email links without unverified contact claims', () => {
  assert.equal(siteContent.contact.email.href, 'mailto:info@zogebouwd.nl');
  assert.equal(siteContent.contact.subtitle.toLowerCase().includes('werkdagen'), false);
  assert.equal(isRealWhatsAppNumber(siteContent.contact.whatsapp.phoneNumber), false);

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  assert.match(
    contactSrc,
    /<a\s+href=\{emailHref\}[\s\S]*?\{contact\.email\.address\}[\s\S]*?<\/a>/
  );
  assert.ok(contactSrc.includes('{hasRealWhatsApp && ('));
  assert.equal(contactSrc.includes('responseTimePlaceholder'), false);

  const footerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Footer.tsx'),
    'utf8'
  );
  assert.ok(footerSrc.includes('href={contact.email.href}'));
});

test('ZG-27 contact form marks only necessary fields required and keeps validation and privacy feedback', () => {
  const { form } = siteContent.contact;
  assert.ok(form.nameLabel.endsWith('(verplicht)'));
  assert.ok(form.replyToLabel.endsWith('(verplicht)'));
  assert.ok(form.messageLabel.toLowerCase().includes('optioneel'));
  assert.ok(form.privacyNotice.length > 0);

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  for (const id of ['contact-name', 'contact-reply-to']) {
    const input = contactSrc.match(new RegExp(`<input\\s+id="${id}"[\\s\\S]*?\\/>`))?.[0];
    assert.ok(input?.match(/\brequired\b/), `${id} should be marked required`);
  }
  assert.ok(contactSrc.includes('noValidate'));
  assert.ok(contactSrc.includes('validateContactInquiry'));
  assert.ok(contactSrc.includes('aria-invalid={errors.name ?'));
  assert.ok(contactSrc.includes('aria-describedby={errors.replyTo ?'));
  assert.ok(contactSrc.includes('role="alert"'));
  assert.ok(contactSrc.includes('{contact.form.privacyNotice}'));
  assert.ok(contactSrc.includes('contact-form-confirmation'));
  assert.ok(contactSrc.includes('Alleen klaargezet — nog niet verzonden'));
  assert.ok(contactSrc.includes('Rechtstreeks verzonden'));

  const errors = validateContactInquiry({ name: '', replyTo: '' });
  assert.ok(errors.name);
  assert.ok(errors.replyTo);
});

test('ZG-28 contact is described as no-obligation, mobile-reachable, and clear about next steps', () => {
  const { contact, headerCta } = siteContent;
  assert.ok(contact.subtitle.toLowerCase().includes('gratis'));
  assert.ok(contact.subtitle.toLowerCase().includes('zonder verplichting'));
  assert.ok(contact.expectations.some((item) => item.includes('videobellen')));
  assert.ok(contact.expectations.some((item) => item.includes('eerlijk advies')));
  assert.ok(contact.expectations.some((item) => item.includes('richtprijs')));
  assert.equal(headerCta.href, '#contact');

  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('id="mobile-menu-trigger"'));
  assert.ok(headerSrc.includes('id="mobile-nav-drawer"'));
  assert.ok(headerSrc.includes('href={siteContent.headerCta.href}'));
  assert.ok(headerSrc.includes('handleDrawerNavClick(e, siteContent.headerCta.href)'));

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  assert.ok(contactSrc.includes('href={emailHref}'));
  assert.ok(contactSrc.includes('id="contact-form"'));
  assert.equal(contactSrc.includes('responseTimePlaceholder'), false);
});

test('ZG-29 mobile controls meet touch target size and the navigation drawer can scroll', () => {
  const compactButton = getButtonPresentation({ size: 'xs' }).className;
  const compactLink = getButtonPresentation({ variant: 'link', size: 'xs' }).className;
  assert.match(compactButton, /min-h-\[44px\]\s+sm:min-h-\[32px\]/);
  assert.match(compactLink, /min-h-\[44px\]\s+sm:min-h-\[36px\]/);

  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.match(headerSrc, /id="mobile-nav-drawer"[\s\S]*?overflow-y-auto overscroll-contain/);
});

test('ZG-30 tablet widths keep the compact navigation until the desktop header breakpoint', () => {
  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes("window.matchMedia('(min-width: 1024px)')"));
  assert.ok(headerSrc.includes('hidden lg:flex'));
  assert.ok(headerSrc.includes('lg:hidden !px-0 h-11 w-11'));
  assert.ok(headerSrc.includes('fixed inset-0 z-50 lg:hidden'));
});

test('ZG-47 responsive checks cover mobile, tablet, desktop, and wide layouts', () => {
  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('sm:inline-flex'));
  assert.ok(headerSrc.includes('lg:hidden'));
  assert.ok(headerSrc.includes('lg:flex'));

  const pricingSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingSection.tsx'),
    'utf8'
  );
  assert.ok(pricingSrc.includes('md:grid-cols-2'));
  assert.ok(pricingSrc.includes('lg:grid-cols-3'));

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.ok(css.includes('overflow-x: clip'));
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
});

test('ZG-46 functional smoke coverage verifies navigation, forms, and interactive controls', () => {
  assert.ok(siteContent.navigation.every((item) => item.href.startsWith('#')));
  assert.equal(siteContent.hero.primaryCta.href, '#contact');
  assert.equal(siteContent.hero.primaryCta.label, 'Bespreek jouw website');
  assert.equal('secondaryCta' in siteContent.hero, false);

  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('id="mobile-menu-trigger"'));
  assert.ok(headerSrc.includes('id="mobile-nav-drawer"'));
  assert.ok(headerSrc.includes('handleDrawerNavClick'));

  const pricingSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingSection.tsx'),
    'utf8'
  );
  assert.ok(pricingSrc.includes('onSelectPackage'));
  assert.ok(pricingSrc.includes("handleInPageAnchorClick(e, '#contact'"));

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  assert.ok(contactSrc.includes('id="contact-form"'));
  assert.ok(contactSrc.includes('validateContactInquiry'));
  assert.ok(contactSrc.includes('role="alert"'));
  assert.ok(contactSrc.includes('contact-form-confirmation'));

  const faqSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/FaqSection.tsx'),
    'utf8'
  );
  assert.ok(faqSrc.includes('aria-expanded'));
  assert.ok(faqSrc.includes('getArrowNavigationIndex'));
});

test('ZG-45 complete visitor journey provides a clear, short next-step route', () => {
  const processSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ProcessSection.tsx'),
    'utf8'
  );
  assert.ok(processSrc.includes('Volgende stappen in de gebruikersreis'));
  assert.ok(processSrc.includes('Bekijk het aanbod'));
  assert.ok(processSrc.includes('Bekijk voorbeelden'));
  assert.ok(processSrc.includes('Neem contact op'));
  assert.ok(processSrc.includes("href: '#aanbod'"));
  assert.ok(processSrc.includes("href: '#voorbeelden'"));
  assert.ok(processSrc.includes("href: '#contact'"));
  assert.ok(processSrc.includes('handleInPageAnchorClick'));

  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes("navigateToAnchor('#contact'"));
});

test('ZG-44 footer redesign provides a clear contact CTA and professional information hierarchy', () => {
  const footerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Footer.tsx'),
    'utf8'
  );
  assert.ok(footerSrc.includes('footer-contact-cta'));
  assert.ok(footerSrc.includes('Klaar om jouw volgende website stap te zetten?'));
  assert.ok(footerSrc.includes('Bespreek jouw website'));
  assert.ok(footerSrc.includes("handleInPageAnchorClick(e, '#contact'"));
  assert.ok(footerSrc.includes('grid gap-10 md:grid-cols-12'));
  assert.ok(footerSrc.includes('footer-back-to-top'));
  assert.ok(footerSrc.includes('var(--featured-cta-bg'));
});

test('ZG-36 image payload stays optimized and below-the-fold examples load lazily', () => {
  const imageDir = path.resolve(process.cwd(), 'src/assets/images');
  const imageFiles = fs.readdirSync(imageDir).filter((file) => /\.(webp|jpe?g)$/i.test(file));
  assert.ok(imageFiles.length > 0);
  assert.ok(imageFiles.every((file) => file.endsWith('.webp')));

  const totalImageBytes = imageFiles.reduce(
    (total, file) => total + fs.statSync(path.join(imageDir, file)).size,
    0
  );
  assert.ok(
    totalImageBytes <= 1.5 * 1024 * 1024,
    `Image payload is ${(totalImageBytes / 1024 / 1024).toFixed(2)} MiB; expected <= 1.5 MiB`
  );

  const examplesSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'),
    'utf8'
  );
  const heroSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'),
    'utf8'
  );
  assert.ok(examplesSrc.includes('loading="lazy"'));
  assert.ok(heroSrc.includes('fetchPriority="high"'));
});

test('ZG-43 image fallbacks are understandable and accessible', () => {
  const examplesSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'),
    'utf8'
  );
  assert.ok(examplesSrc.includes('Afbeelding niet beschikbaar'));
  assert.ok(examplesSrc.includes(
    'aria-label={`Afbeelding niet beschikbaar: ${project.industry}`}'
  ));

  const heroSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'),
    'utf8'
  );
  assert.ok(heroSrc.includes('Voorbeeldafbeelding niet beschikbaar'));
  assert.ok(heroSrc.includes(
    'aria-label={`Voorbeeldafbeelding niet beschikbaar: ${activePreview.businessName}`}'
  ));

  const contactSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ContactSection.tsx'),
    'utf8'
  );
  assert.ok(contactSrc.includes('role="alert"'));
  assert.ok(contactSrc.includes('CircleAlert'));
  assert.ok(contactSrc.includes("backgroundColor: 'var(--bg-surface)'"));
});

test('ZG-09/ZG-11/ZG-12/ZG-34 audit checks: browser history navigation and contrast', () => {
  // 1. Browser history state push vs replace logic
  assert.equal(shouldPushHistoryState('', '#werkwijze'), true);
  assert.equal(shouldPushHistoryState('#werkwijze', '#aanbod'), true);
  assert.equal(shouldPushHistoryState('#aanbod', '#aanbod'), false);
  assert.equal(shouldPushHistoryState('#aanbod', ''), false);

  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('popstate'));
  assert.ok(appSrc.includes('syncScrollToHash'));

  // 2. Marquee is a static, responsive list without duplicated loop content.
  const marqueeSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Marquee.tsx'), 'utf8');
  assert.ok(marqueeSrc.includes('<ul'));
  assert.ok(marqueeSrc.includes('industries.map'));
  assert.equal(marqueeSrc.includes('marquee-toggle-btn'), false);
  assert.equal(marqueeSrc.includes('animate-marquee'), false);
  assert.equal(marqueeSrc.includes('useState'), false);
  assert.equal(marqueeSrc.includes('useReducedMotion'), false);

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.equal(css.includes('@keyframes meshDrift'), false);
  assert.equal(css.includes('@keyframes floatGentle'), false);
  assert.equal(css.includes('@keyframes marqueeScroll'), false);
  assert.equal(css.includes('.animate-mesh-slow'), false);
  assert.equal(css.includes('.animate-float-gentle'), false);
  assert.equal(css.includes('.animate-marquee'), false);
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));

  const showcaseSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'),
    'utf8'
  );
  assert.equal(showcaseSrc.includes('animate-float-gentle'), false);

  const processSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ProcessSection.tsx'),
    'utf8'
  );
  assert.ok(processSrc.includes('prefersReduced ? ('));
  assert.ok(processSrc.includes('<AnimatedProcessProgress target={containerRef} />'));

  // 3. WCAG 2.1 contrast helper over actual token colors in both themes
  const channelLum = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const hexLum = (hex: string) => {
    const h = hex.replace('#', '');
    return (
      0.2126 * channelLum(parseInt(h.slice(0, 2), 16)) +
      0.7152 * channelLum(parseInt(h.slice(2, 4), 16)) +
      0.0722 * channelLum(parseInt(h.slice(4, 6), 16))
    );
  };
  const contrastRatio = (fg: string, bg: string) => {
    const l1 = hexLum(fg);
    const l2 = hexLum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };

  const modernBlueCss = css.split('html[data-theme="warm-minimalism"]')[0];
  assert.ok(modernBlueCss.includes('--light-gray: #f4f5f7;'));
  assert.ok(modernBlueCss.includes('--dark: #171a21;'));
  assert.ok(modernBlueCss.includes('--blue: #2563eb;'));
  assert.ok(modernBlueCss.includes('--spotlight-color: rgba(23, 26, 33, 0.07);'));
  assert.ok(modernBlueCss.includes('--hero-mesh-1: rgba(23, 26, 33, 0.12);'));
  assert.ok(modernBlueCss.includes('--hero-mesh-2: rgba(23, 26, 33, 0.08);'));
  assert.ok(css.includes('--slate: #505e73;'));
  assert.ok(css.includes('--logo-accent: #7a6d5d;'));

  const aaTextPairs: Array<[string, string, string]> = [
    ['modern-blue ink / bg-base', '#171a21', '#ffffff'],
    ['modern-blue ink / bg-surface', '#171a21', '#f4f5f7'],
    ['modern-blue ink-secondary / bg-base', '#334155', '#ffffff'],
    ['modern-blue ink-secondary / bg-surface', '#334155', '#f4f5f7'],
    ['modern-blue ink-muted / bg-base', '#505e73', '#ffffff'],
    ['modern-blue ink-muted / bg-surface', '#505e73', '#f4f5f7'],
    ['modern-blue accent / bg-base', '#2563eb', '#ffffff'],
    ['modern-blue accent / bg-surface', '#2563eb', '#f4f5f7'],
    ['modern-blue accent-contrast / accent', '#ffffff', '#2563eb'],
    ['modern-blue accent-hover / accent-contrast', '#ffffff', '#1d4ed8'],
    ['modern-blue focus / bg-dark', '#ffffff', '#171a21'],
    ['modern-blue ink-on-dark-muted / bg-dark', '#cbd5e1', '#171a21'],
    ['warm ink / bg-base', '#252525', '#f3f0e9'],
    ['warm ink-muted / bg-base', '#55514b', '#f3f0e9'],
    ['warm ink-muted / bg-surface', '#55514b', '#ddd7cc'],
    ['warm accent-contrast / accent', '#f3f0e9', '#252525'],
    ['warm ink-on-dark-muted / bg-dark', '#ddd7cc', '#252525'],
  ];
  for (const [label, fg, bg] of aaTextPairs) {
    assert.ok(contrastRatio(fg, bg) >= 4.5, `${label} contrast must be >= 4.5:1`);
  }
  assert.ok(
    contrastRatio('#60a5fa', '#171a21') >= 3.0,
    'modern-blue logo accent on dark surface must be >= 3:1'
  );
  assert.ok(contrastRatio('#7a6d5d', '#f3f0e9') >= 3.0, 'warm logo accent graphic >= 3.0:1');

  const controlBorder = css.match(/--control-border:\s*(#[\da-f]{6});/i)?.[1];
  assert.ok(controlBorder, 'Missing explicit control border color');
  for (const [label, background] of [
    ['modern-blue base', '#ffffff'],
    ['modern-blue surface', '#f4f5f7'],
    ['warm-minimalism base', '#f3f0e9'],
    ['warm-minimalism surface', '#ddd7cc'],
  ]) {
    assert.ok(
      contrastRatio(controlBorder, background) >= 3.0,
      `${label} control border contrast must be >= 3:1`
    );
  }
  assert.ok(css.includes('border: 1px solid var(--control-border);'));
  assert.ok(css.includes('.zg-input::placeholder'));
  assert.ok(css.includes('opacity: 1;'));
});

test('ZG-13 interactive states cover hover, dark-surface focus-visible, active feedback, keyboard arrow nav, and action feedback', () => {
  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  for (const selector of [
    'cursor: pointer;',
    'cursor: not-allowed;',
    '.zg-on-dark :focus-visible',
    '.zg-control-accent',
    '.zg-control-outline',
    '.zg-control-featured',
    '.zg-control-ghost',
    '.zg-control-segment[data-active="false"]',
    '.zg-control-link',
    '.zg-nav-link',
    '.zg-drawer-link',
    '.zg-faq-trigger',
  ]) {
    assert.ok(css.includes(selector), `Missing ZG-13 interactive rule ${selector} in src/index.css`);
  }

  for (const variant of BUTTON_VARIANTS) {
    const pres = getButtonPresentation({ variant, active: false });
    assert.ok(pres.className.includes('zg-control'), `Button variant ${variant} missing .zg-control class`);
  }

  const buttonSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ui/Button.tsx'), 'utf8');
  assert.ok(buttonSrc.includes('onKeyDown={onKeyDown}'));
  assert.ok(buttonSrc.includes('data-active={dataActive}'));

  const interactiveSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/InteractiveElements.tsx'), 'utf8');
  assert.ok(interactiveSrc.includes('onKeyDown={onKeyDown}'));

  const utilsSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/utils/zogebouwd.ts'), 'utf8');
  assert.ok(utilsSrc.includes('ArrowRight'));
  assert.ok(utilsSrc.includes('ArrowLeft'));
  assert.ok(utilsSrc.includes('ArrowDown'));
  assert.ok(utilsSrc.includes('ArrowUp'));

  const showcaseSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/HeroShowcase.tsx'), 'utf8');
  assert.ok(showcaseSrc.includes('getArrowNavigationIndex'));
  assert.ok(showcaseSrc.includes('aria-live="polite"'));

  const faqSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/FaqSection.tsx'), 'utf8');
  assert.ok(faqSrc.includes('getArrowNavigationIndex'));
  assert.ok(faqSrc.includes('zg-faq-trigger'));

  const contactSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ContactSection.tsx'), 'utf8');
  assert.ok(contactSrc.includes('copy-email-btn'));
  assert.ok(contactSrc.includes('Gekopieerd'));
  assert.ok(contactSrc.includes('aria-live="polite"'));

  const footerSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  assert.ok(footerSrc.includes('privacyNotice'));
  assert.ok(footerSrc.includes('Wordt binnenkort toegevoegd.'));
});

test('ZG-59 pricing and package choice uses one clear action hierarchy', () => {
  const pricingSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingSection.tsx'),
    'utf8'
  );
  const advisorSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PackageAdvisor.tsx'),
    'utf8'
  );

  assert.equal(pricingSrc.includes("tier.id === 'business'"), false);
  assert.ok(pricingSrc.includes('variant="primary"'));
  assert.ok(pricingSrc.includes('Bespreek jouw website'));
  assert.ok(pricingSrc.includes('advisorOpen'));
  assert.ok(pricingSrc.includes('setAdvisorOpen(true)'));
  assert.ok(pricingSrc.includes('id="keuzehulp"'));
  assert.ok(pricingSrc.includes('ariaControls="keuzehulp"'));
  assert.ok(pricingSrc.includes('{advisorOpen &&'));
  assert.equal(pricingSrc.includes('featuredNote'), false);
  assert.equal(pricingSrc.includes('<table'), false);
  assert.equal(pricingSrc.includes('Pakketten direct vergelijken'), false);
  assert.ok(advisorSrc.includes('role="radiogroup"'));
  assert.ok(advisorSrc.includes('advisor-contact-btn'));
});

test('ZG-14 services clearly explain target audience, package differences, and included vs non-included work', () => {
  const { pricing } = siteContent;
  assert.ok(pricing.includedHeading.length > 0);
  assert.ok(pricing.excludedHeading.length > 0);

  const websiteTiers = pricing.tiers.filter((t) => t.serviceKind === 'website');
  const optionalTiers = pricing.tiers.filter((t) => t.serviceKind === 'optional-service');
  assert.equal(websiteTiers.length, 3);
  assert.equal(optionalTiers.length, 1);

  for (const tier of pricing.tiers) {
    assert.ok(tier.bestFor.length > 10, `Tier ${tier.id} should explain who it fits`);
    assert.ok(tier.details.length >= 3, `Tier ${tier.id} should list included items`);
    assert.ok(tier.excluded.length >= 2, `Tier ${tier.id} should explicitly list excluded/optional items`);
  }

  assert.equal(pricing.transparencyNotes.length, 3);

  const pricingSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/PricingSection.tsx'), 'utf8');
  assert.ok(pricingSrc.includes('excludedHeading'));
  assert.ok(pricingSrc.includes('includedHeading'));
  assert.ok(pricingSrc.includes('transparencyNotes'));
  assert.equal(pricingSrc.includes('uppercase'), false);
});

test('ZG-16 package presentation stays concise and removes duplicate comparison blocks', () => {
  const pricingSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingSection.tsx'),
    'utf8'
  );
  assert.equal(pricingSrc.includes('Pakketten direct vergelijken'), false);
  assert.equal(pricingSrc.includes('Overzichtelijke vergelijkingstabel'), false);
  assert.equal(pricingSrc.includes('quick-fit-'), false);
  assert.equal(pricingSrc.includes('compare-tab-'), false);
  assert.ok(pricingSrc.includes('oneTimeTiers.map'));
  assert.ok(pricingSrc.includes('serviceTier.name'));
});

test('ZG-15 pricing cards clearly separate one-time build vs optional monthly service and state caveats', () => {
  const { pricing } = siteContent;
  assert.ok(pricing.oneTimeGroup.title.toLowerCase().includes('eenmalig'));
  assert.ok(pricing.monthlyGroup.title.toLowerCase().includes('maandelijks'));
  assert.ok(pricing.caveatsHeading.toLowerCase().includes('voorbehouden'));

  for (const tier of pricing.tiers) {
    if (tier.serviceKind === 'website') {
      assert.ok(tier.billingTypeLabel.toLowerCase().includes('eenmalig'));
    } else {
      assert.ok(tier.billingTypeLabel.toLowerCase().includes('maandelijks'));
      assert.ok(tier.billingTypeLabel.toLowerCase().includes('optioneel'));
    }
  }

  const pricingSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/PricingSection.tsx'), 'utf8');
  assert.ok(pricingSrc.includes('oneTimeGroup'));
  assert.ok(pricingSrc.includes('monthlyGroup'));
  assert.ok(pricingSrc.includes('caveatsHeading'));
});

test('ZG-17 Keuzehulp asks understandable questions, derives non-binding advice from answers, and pre-fills contact handoff', () => {
  const { advisor } = siteContent.pricing;
  assert.equal(advisor.questions.length, 4);
  for (const question of advisor.questions) {
    assert.equal(question.options.length, 3);
    assert.ok(question.prompt.endsWith('?'));
  }

  // Incomplete answers do not guess an outcome
  assert.equal(recommendWebsitePackage({}), null);
  assert.equal(recommendWebsitePackage({ scope: 'single', interaction: 'contact' }), null);

  // Start-website recommendation
  const startRec = recommendWebsitePackage({
    scope: 'single',
    interaction: 'contact',
    maintenance: 'self',
    timeline: 'fast',
  });
  assert.equal(startRec?.tierId, 'start');
  assert.equal(startRec?.timelineCaveat, null);
  assert.ok(startRec?.summary.length > 20);
  assert.equal(startRec?.answerSummary.length, 4);
  assert.ok(startRec?.maintenanceLabel.toLowerCase().includes('geen maandabonnement'));
  assert.ok(startRec?.disclaimer.toLowerCase().includes('geen bindende offerte'));

  // Multi-page without forms on fast timeline should not mention forms in caveat
  const multiNoFormFast = recommendWebsitePackage({
    scope: 'multi',
    interaction: 'contact',
    maintenance: 'self',
    timeline: 'fast',
  });
  assert.equal(multiNoFormFast?.tierId, 'business');
  assert.equal(multiNoFormFast?.timelineCaveat?.includes('formulieren'), false);

  // Business-website recommendation + honest fast timeline caveat
  const businessRec = recommendWebsitePackage({
    scope: 'multi',
    interaction: 'forms',
    maintenance: 'service',
    timeline: 'fast',
  });
  assert.equal(businessRec?.tierId, 'business');
  assert.ok(businessRec?.maintenanceLabel.includes('Website Service'));
  assert.ok(businessRec?.timelineCaveat?.includes('1 tot 2 weken'));

  // Portal/accounts trigger Maatwerk even on smaller scope selection
  const maatwerkRec = recommendWebsitePackage({
    scope: 'single',
    interaction: 'portal',
    maintenance: 'unsure',
    timeline: 'normal',
  });
  assert.equal(maatwerkRec?.tierId, 'maatwerk');
  assert.ok(maatwerkRec?.timelineCaveat?.includes('2 tot 4 weken'));

  // Contact link prefill preserves defaults when null and includes non-binding wording when provided
  const plainLinks = buildAdvisorContactLinks(null, 'mailto:info@zogebouwd.nl', 'https://wa.me/31600000000');
  assert.equal(plainLinks.emailHref, 'mailto:info@zogebouwd.nl');
  assert.equal(plainLinks.whatsappHref, 'https://wa.me/31600000000');

  const prefilledLinks = buildAdvisorContactLinks(businessRec, 'mailto:info@zogebouwd.nl', 'https://wa.me/31600000000');
  assert.ok(prefilledLinks.emailHref.includes('Business-website'));
  assert.ok(decodeURIComponent(prefilledLinks.whatsappHref).includes('vrijblijvende richtlijn'));

  // Contact form validation and advisor summary transfer
  const invalidErrors = validateContactInquiry({ name: 'A', replyTo: 'geen-adres' });
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.replyTo);

  assert.deepEqual(validateContactInquiry({ name: 'Bakkerij Piet', replyTo: 'piet@bakkerij.nl' }), {});
  assert.deepEqual(validateContactInquiry({ name: 'Schilder Jan', replyTo: '06-12345678' }), {});

  const preparedMsg = buildContactInquiryMessage(
    {
      name: 'Bakkerij Piet',
      replyTo: 'piet@bakkerij.nl',
      packageChoice: 'Business-website (€400 – €450 eenmalig)',
      message: 'Graag kennismaken.',
    },
    businessRec
  );
  assert.ok(preparedMsg.body.includes('Bakkerij Piet'));
  assert.ok(preparedMsg.body.includes('Business-website'));
  assert.ok(preparedMsg.emailHref.startsWith('mailto:info@zogebouwd.nl'));
  assert.ok(preparedMsg.whatsappHref.startsWith('https://wa.me/31600000000'));

  const advisorSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/PackageAdvisor.tsx'), 'utf8');
  assert.ok(advisorSrc.includes("from './ui'"));
  assert.ok(advisorSrc.includes('role="radiogroup"'));
  assert.ok(advisorSrc.includes('advisor-contact-btn'));
  assert.ok(advisorSrc.includes('recommendation.summary'));
  assert.ok(advisorSrc.includes('recommendation.disclaimer'));
  assert.equal(advisorSrc.includes('uppercase'), false);

  const contactSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ContactSection.tsx'), 'utf8');
  assert.ok(contactSrc.includes('contact-form'));
  assert.ok(contactSrc.includes('contact-attached-advice'));
  assert.ok(contactSrc.includes('validateContactInquiry'));
  assert.ok(contactSrc.includes('buildContactInquiryMessage'));
});

test('ZG-58 portfolio highlights the selected examples and keeps demo content honest', () => {
  const { examples } = siteContent;
  assert.equal(examples.projects.length, 6);
  assert.ok(examples.honestyNotice.toLowerCase().includes('geen verzonnen reviews'));
  assert.equal('filterOptions' in examples, false);

  const featuredProjectIds = [
    'koffiebar-de-kade',
    'bloemerij-lies',
    'rijwielhuis-aan-de-haven',
  ];
  assert.deepEqual(
    examples.projects
      .filter((project) => featuredProjectIds.includes(project.id))
      .map((project) => project.name),
    ['Koffiebar De Kade', 'Bloemerij Lies', 'Rijwielhuis Aan de Haven']
  );
  assert.deepEqual(
    examples.projects
      .filter((project) => !featuredProjectIds.includes(project.id))
      .map((project) => project.name),
    ['Bakkerij Het Ovenhuis', 'Schildersbedrijf De Schelde', 'Kustverblijf Duinzicht']
  );

  for (const tierId of ['start', 'business', 'maatwerk'] as const) {
    assert.equal(
      examples.projects.filter((p) => p.tierId === tierId).length,
      2,
      `Expected 2 demo examples for tier ${tierId}`
    );
  }

  const serializedProjects = JSON.stringify(examples.projects).toLowerCase();
  assert.equal(serializedProjects.includes('%'), false);
  assert.equal(serializedProjects.includes('★'), false);
  assert.equal(serializedProjects.includes('/5'), false);
  assert.equal(serializedProjects.includes('review'), false);

  for (const project of examples.projects) {
    assert.equal(project.projectKind, 'concept');
    assert.equal(project.badge, 'Demo-concept');
    assert.ok(project.conceptNote.toLowerCase().includes('concept'));
    assert.ok(project.imageAlt.length > 10);
  }

  const examplesSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'), 'utf8');
  assert.equal(examplesSrc.includes('border-dashed'), false);
  assert.equal(examplesSrc.includes('variant="badge"'), false);
  assert.ok(examplesSrc.includes('FEATURED_PROJECT_IDS'));
  assert.ok(examplesSrc.includes('ariaExpanded={showAllProjects}'));
  assert.ok(examplesSrc.includes('ariaControls="additional-projects"'));
  assert.ok(examplesSrc.includes('Meer voorbeelden'));
  assert.ok(examplesSrc.includes('Minder voorbeelden'));
  assert.equal(examplesSrc.includes('activeFilter'), false);
  assert.equal(examplesSrc.includes('filterOptions'), false);
  assert.ok(examplesSrc.includes('referrerPolicy="no-referrer"'));
  assert.ok(examplesSrc.includes('loading="lazy"'));
  assert.ok(examplesSrc.includes('srcSet={image.srcSet}'));
});

test('ZG-19 project presentations explain each concept goal, approach, and intended outcome without claiming real results', () => {
  const { examples } = siteContent;
  assert.ok(examples.detailDisclaimer.toLowerCase().includes('geen gemeten klantresultaat'));

  for (const project of examples.projects) {
    assert.ok(project.goal.length > 0, `${project.name} should explain its project goal`);
    assert.ok(project.approach.length > 0, `${project.name} should explain its concept approach`);
    assert.ok(project.intendedOutcome.length > 0, `${project.name} should explain its intended outcome`);
    assert.equal(project.projectKind, 'concept');
    assert.ok(project.conceptNote.toLowerCase().includes('concept'));
  }

  const examplesSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ExamplesSection.tsx'),
    'utf8'
  );
  assert.ok(examplesSrc.includes('<details'));
  assert.ok(examplesSrc.includes('<summary'));
  assert.ok(examplesSrc.includes('project.goal'));
  assert.ok(examplesSrc.includes('project.approach'));
  assert.ok(examplesSrc.includes('project.intendedOutcome'));
  assert.ok(examplesSrc.includes('{examples.detailDisclaimer}'));
});

test('ZG-48 final quality audit verifies release-critical links and application structure', () => {
  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSrc.includes('id="inhoud"'));
  assert.ok(appSrc.includes('<Header'));
  assert.ok(appSrc.includes('<main'));
  assert.ok(appSrc.includes('<Footer'));

  const requiredSectionIds = ['#werkwijze', '#voorbeelden', '#aanbod', '#vragen', '#contact'];
  const configuredTargets = new Set([
    ...siteContent.navigation.map((item) => item.href),
    `#${siteContent.contact.id}`,
  ]);
  for (const id of requiredSectionIds) {
    assert.ok(configuredTargets.has(id), `Missing configured section target ${id}`);
  }

  const serverSrc = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
  assert.ok(serverSrc.includes("app.get('/api/health'"));
  assert.ok(serverSrc.includes("app.post('/api/contact'"));
  assert.ok(serverSrc.includes('X-Content-Type-Options'));
  assert.ok(serverSrc.includes('Content-Security-Policy'));
});

test('pre-launch checks: shared keyboard nav helper, single-line sanitization, server /api/contact endpoint, and accessibility polish', () => {
  assert.equal(getArrowNavigationIndex('ArrowRight', 0, 3, 'horizontal'), 1);
  assert.equal(getArrowNavigationIndex('ArrowLeft', 0, 3, 'horizontal'), 2);
  assert.equal(getArrowNavigationIndex('ArrowDown', 1, 3, 'horizontal'), null);
  assert.equal(getArrowNavigationIndex('ArrowDown', 1, 3, 'vertical'), 2);
  assert.equal(getArrowNavigationIndex('ArrowUp', 0, 3, 'both'), 2);
  assert.equal(getArrowNavigationIndex('Home', 2, 3, 'horizontal'), 0);
  assert.equal(getArrowNavigationIndex('End', 0, 3, 'horizontal'), 2);
  assert.equal(getArrowNavigationIndex('ArrowRight', 0, 0, 'horizontal'), null);

  assert.equal(sanitizeSingleLine('Hallo\r\nWereld\t!\x00'), 'Hallo Wereld !');
  assert.equal(sanitizeSingleLine('a'.repeat(50), 12), 'a'.repeat(12));

  const serverSrc = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
  assert.ok(serverSrc.includes('/api/health'));
  assert.ok(serverSrc.includes('/api/contact'));
  assert.ok(serverSrc.includes('validateContactInquiry'));
  assert.ok(serverSrc.includes('isPrivateOrLoopbackHost'));
  assert.ok(serverSrc.includes('no_transport_configured'));

  const contactSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/ContactSection.tsx'), 'utf8');
  assert.ok(contactSrc.includes('/api/contact'));
  assert.ok(contactSrc.includes('Alleen klaargezet — nog niet verzonden'));
  assert.ok(contactSrc.includes('Rechtstreeks verzonden'));

  const logoSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Logo.tsx'), 'utf8');
  assert.equal(logoSrc.includes('aria-label="ZoGebouwd"'), false);

  const footerSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  assert.ok(footerSrc.includes("footer.privacyHref === '#'"));

  const envExample = fs.readFileSync(path.resolve(process.cwd(), '.env.example'), 'utf8');
  assert.ok(envExample.includes('RESEND_API_KEY='));
  assert.ok(envExample.includes('CONTACT_WEBHOOK_URL='));

  assert.equal(isRealWhatsAppNumber('31600000000'), false);
  assert.equal(isRealWhatsAppNumber('[invullen: 06-nummer]'), false);
  assert.equal(isRealWhatsAppNumber('31612345678'), true);

  assert.ok(contactSrc.includes('isRealWhatsAppNumber'));
  assert.equal(contactSrc.includes('whatsapp-placeholder-btn'), false);
  assert.ok(contactSrc.includes('contact-privacy-btn'));

  const privacyDialogSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/PrivacyDialog.tsx'), 'utf8');
  assert.ok(privacyDialogSrc.includes('role="dialog"'));
  assert.ok(privacyDialogSrc.includes('getWrappedFocusIndex'));
  assert.ok(privacyDialogSrc.includes('privacy-dialog-close'));

  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.equal(css.includes('.zg-container-narrow'), false);
  assert.equal(css.includes('--container-narrow'), false);
});

test('contact API validates input, blocks bots, reports unconfigured delivery honestly, and enforces rate limits', async () => {
  const originalEnvironment = {
    NODE_ENV: process.env.NODE_ENV,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL,
  };
  process.env.NODE_ENV = 'test';
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;
  delete process.env.CONTACT_WEBHOOK_URL;

  const app = await createApp({ serveFrontend: false });
  const server = await new Promise<import('node:http').Server>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Expected ephemeral TCP port');
    }
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(healthRes.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(healthRes.headers.get('x-frame-options'), null);
    assert.match(
      healthRes.headers.get('content-security-policy') ?? '',
      /default-src 'self'/
    );
    assert.match(
      healthRes.headers.get('content-security-policy') ?? '',
      /frame-ancestors 'self' https:\/\/aistudio\.google\.com/
    );
    assert.match(
      healthRes.headers.get('content-security-policy') ?? '',
      /script-src 'self' 'unsafe-inline'/
    );
    assert.equal(
      healthRes.headers.get('permissions-policy'),
      'camera=(), microphone=(), geolocation=()'
    );
    const viteCfg = fs.readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    assert.ok(viteCfg.includes('allowedHosts: true'));
    const healthJson = (await healthRes.json()) as { ok: boolean; directDeliveryConfigured: boolean };
    assert.equal(healthJson.ok, true);
    assert.equal(typeof healthJson.directDeliveryConfigured, 'boolean');

    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', replyTo: 'geen-mail' }),
    });
    assert.equal(badRes.status, 400);
    const badJson = (await badRes.json()) as { ok: boolean; errors?: { name?: string; replyTo?: string } };
    assert.equal(badJson.ok, false);
    assert.ok(badJson.errors?.name);
    assert.ok(badJson.errors?.replyTo);

    const botRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        replyTo: 'bot@example.com',
        website: 'https://spam.example',
      }),
    });
    assert.equal(botRes.status, 200);
    const botJson = (await botRes.json()) as { ok: boolean; reason?: string };
    assert.equal(botJson.ok, true);
    assert.equal(botJson.reason, 'ignored');

    const validRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bakkerij De Zeeland',
        replyTo: 'info@zeelandbakker.nl',
        packageChoice: 'Business-website (€400 – €450 eenmalig)',
        message: 'Graag kennismaken volgende week.',
      }),
    });
    assert.equal(validRes.status, 503);
    const validJson = (await validRes.json()) as {
      ok: boolean;
      status: string;
      reason?: string;
      inquiry?: { subject: string; body: string; emailHref: string };
    };
    assert.equal(validJson.ok, false);
    assert.equal(validJson.status, 'not_configured');
    assert.equal(validJson.reason, 'no_transport_configured');
    assert.ok(validJson.inquiry?.body.includes('Bakkerij De Zeeland'));
    assert.ok(validJson.inquiry?.emailHref.startsWith('mailto:info@zogebouwd.nl'));

    let sawRateLimit = false;
    for (let i = 0; i < 12; i++) {
      const burstRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Forwarded-For': `198.51.100.${i}`,
        },
        body: JSON.stringify({ name: 'Test', replyTo: 'test@bedrijf.nl' }),
      });
      if (burstRes.status === 429) {
        sawRateLimit = true;
        break;
      }
    }
    assert.equal(sawRateLimit, true);
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test('contact API only reports sent after provider confirmation and distinguishes production readiness', async () => {
  const originalEnvironment = {
    NODE_ENV: process.env.NODE_ENV,
    PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL,
    TRUST_PROXY_HOPS: process.env.TRUST_PROXY_HOPS,
  };
  const originalFetch = globalThis.fetch;
  process.env.NODE_ENV = 'production';
  process.env.PUBLIC_SITE_URL = 'https://website.example';
  process.env.RESEND_API_KEY = 'test-api-key';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.nl';
  process.env.CONTACT_FROM_EMAIL = 'website@example.nl';
  process.env.TRUST_PROXY_HOPS = '1';
  delete process.env.CONTACT_WEBHOOK_URL;

  const app = await createApp({ serveFrontend: false });
  const server = await new Promise<import('node:http').Server>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Expected ephemeral TCP port');
    }
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const readyResponse = await fetch(`${baseUrl}/api/health`);
    assert.match(
      readyResponse.headers.get('content-security-policy') ?? '',
      /script-src 'self'(?:;|$)/
    );
    const readyJson = (await readyResponse.json()) as {
      ready: boolean;
      missingConfiguration: string[];
    };
    assert.equal(readyResponse.status, 200);
    assert.equal(readyJson.ready, true);
    assert.deepEqual(readyJson.missingConfiguration, []);

    globalThis.fetch = async (input, init) =>
      String(input).startsWith(baseUrl)
        ? originalFetch(input, init)
        : new Response(null, { status: 202 });
    const successResponse = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.10',
      },
      body: JSON.stringify({ name: 'Test Bezoeker', replyTo: 'test@example.nl' }),
    });
    const successJson = (await successResponse.json()) as {
      ok: boolean;
      status: string;
      inquiry?: unknown;
    };
    assert.equal(successResponse.status, 200);
    assert.equal(successJson.ok, true);
    assert.equal(successJson.status, 'sent');
    assert.equal(successJson.inquiry, undefined);

    globalThis.fetch = async (input, init) =>
      String(input).startsWith(baseUrl)
        ? originalFetch(input, init)
        : new Response(null, { status: 503 });
    const failedResponse = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.10',
      },
      body: JSON.stringify({ name: 'Test Bezoeker', replyTo: 'test@example.nl' }),
    });
    const failedJson = (await failedResponse.json()) as {
      ok: boolean;
      status: string;
      reason?: string;
    };
    assert.equal(failedResponse.status, 502);
    assert.equal(failedJson.ok, false);
    assert.equal(failedJson.status, 'failed');
    assert.equal(failedJson.reason, 'delivery_fallback');

    delete process.env.PUBLIC_SITE_URL;
    delete process.env.TRUST_PROXY_HOPS;
    const healthResponse = await fetch(`${baseUrl}/api/health`);
    const healthJson = (await healthResponse.json()) as {
      ready: boolean;
      missingConfiguration: string[];
    };
    assert.equal(healthResponse.status, 503);
    assert.equal(healthJson.ready, false);
    assert.ok(healthJson.missingConfiguration.includes('PUBLIC_SITE_URL'));
    assert.ok(healthJson.missingConfiguration.includes('TRUST_PROXY_HOPS'));
    assert.equal(JSON.stringify(healthJson).includes('test-api-key'), false);
  } finally {
    globalThis.fetch = originalFetch;
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});


