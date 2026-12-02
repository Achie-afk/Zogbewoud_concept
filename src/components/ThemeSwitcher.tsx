import React from 'react';
import { Palette } from 'lucide-react';
import { THEME_OPTIONS, ThemeId } from '../utils/zogebouwd';
import { Label } from './ui';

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
      className="fixed bottom-3 right-3 z-30 border p-1.5 backdrop-blur-md"
      style={{
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--header-glass)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-floating)',
        color: 'var(--ink)',
      }}
    >
      <div className="flex items-center gap-2 px-1.5 pb-1">
        <Palette className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
        <Label variant="muted" size="sm" className="whitespace-nowrap">
          Huisstijl vergelijken (intern)
        </Label>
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
              className="px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150"
              style={{
                borderRadius: 'var(--radius-sm)',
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
