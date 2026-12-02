import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveTheme,
  getOppositeTheme,
  getActiveSectionId,
  extractPlaceholders,
  getWrappedFocusIndex,
  resolveNavigationTargetId,
} from './zogebouwd';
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

test('resolveTheme defaults safely to modern-blue', () => {
  assert.equal(resolveTheme('modern-blue'), 'modern-blue');
  assert.equal(resolveTheme('warm-minimalism'), 'warm-minimalism');
  assert.equal(resolveTheme('unknown'), 'modern-blue');
  assert.equal(resolveTheme(null), 'modern-blue');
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
  assert.ok(placeholders.includes('[invullen: afspraak over eigenaarschap en overdracht]'));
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
  assert.ok(getButtonPresentation({ variant: 'segment', size: 'xs' }).className.includes('min-h-[32px]'));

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
  assert.ok(siteContent.headerCta.label.length > 0);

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
  assert.ok(headerSource.includes('resolveNavigationTargetId'));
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
