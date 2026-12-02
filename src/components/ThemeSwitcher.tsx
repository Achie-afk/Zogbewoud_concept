import React from 'react';
import { Palette } from 'lucide-react';
import { THEME_OPTIONS, ThemeId } from '../utils/zogebouwd';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onChange: (nextTheme: ThemeId) => void;
}

/**
 * Discreet intern hulpmiddel om beide huisstijlrichtingen naast elkaar te bekijken.
 * Verwijder de regel <ThemeSwitcher ... /> in App.tsx om dit uit te schakelen.
 */
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ theme, onChange }) => {
  return (
    <aside
      aria-label="Huisstijl vergelijken (intern)"
      className="fixed bottom-3 right-3 z-30 rounded-xl border p-1.5 shadow-lg backdrop-blur-md"
      style={{
        backgroundColor: 'var(--header-glass)',
        borderColor: 'var(--border-strong)',
        color: 'var(--ink)',
      }}
    >
      <div className="flex items-center gap-2 px-1.5 pb-1 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
        <Palette className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">Huisstijl vergelijken (intern)</span>
      </div>
      <div className="flex items-center gap-1" role="group" aria-label="Kies kleurthema">
        {THEME_OPTIONS.map((option) => {
          const active = theme === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              aria-pressed={active}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent-contrast)' : 'var(--ink)',
              }}
            >
              {option.shortLabel}
            </button>
          );
        })}
      </div>
    </aside>
  );
};
