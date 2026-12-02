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

/**
 * Bepaalt welke navigatiesectie actief is op basis van de huidige scrollpositie.
 */
export function getActiveSectionId(
  sections: SectionPosition[],
  scrollOffset = 140
): string | null {
  if (sections.length === 0) return null;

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
