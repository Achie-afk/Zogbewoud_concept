import type React from 'react';
import { Palette } from 'lucide-react';
import { THEME_OPTIONS, type ThemeId } from '../utils/zogebouwd';
import { Button } from './ui';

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
      className="mx-auto my-4 w-fit sm:my-0 sm:fixed sm:bottom-3 sm:right-3 z-30 flex items-center gap-1.5 border p-1 sm:backdrop-blur-md"
      style={{
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--header-glass)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-floating)',
        color: 'var(--ink)',
      }}
    >
      <Palette
        className="ml-1.5 h-3.5 w-3.5 shrink-0 hidden sm:block"
        style={{ color: 'var(--ink-muted)' }}
        aria-hidden="true"
      />
      <div className="flex items-center gap-1" role="group" aria-label="Kies kleurthema">
        {THEME_OPTIONS.map((option) => {
          const active = theme === option.id;
          return (
            <Button
              key={option.id}
              variant="segment"
              size="xs"
              active={active}
              ariaPressed={active}
              onClick={() => onChange(option.id)}
              className="min-h-[44px] sm:min-h-[34px] !px-3 sm:!px-2.5"
            >
              {option.shortLabel}
            </Button>
          );
        })}
      </div>
    </aside>
  );
};
