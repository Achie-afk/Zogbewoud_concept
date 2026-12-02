import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveTheme,
  getOppositeTheme,
  getActiveSectionId,
  extractPlaceholders,
} from './zogebouwd';
import { siteContent } from '../data/siteContent';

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
