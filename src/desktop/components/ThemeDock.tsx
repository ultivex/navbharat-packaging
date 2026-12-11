import { Moon, Sun } from 'lucide-react';
import { THEMES, type ColorMode, type ThemeId } from '../themes';

interface ThemeDockProps {
  themeId: ThemeId;
  colorMode: ColorMode;
  onSelectTheme: (id: ThemeId) => void;
  onToggleMode: () => void;
}

export function ThemeDock({ themeId, colorMode, onSelectTheme, onToggleMode }: ThemeDockProps) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      <div
        className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 px-2.5 py-1.5 rounded-2xl sm:rounded-full border shadow-xl backdrop-blur-md"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      >
        <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-wider px-2" style={{ color: 'var(--muted)' }}>
          Theme
        </span>

        {(Object.keys(THEMES) as ThemeId[]).map((id) => {
          const t = THEMES[id];
          const active = themeId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTheme(id)}
              title={t.name}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent-fg)' : 'var(--text)',
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                style={{ backgroundColor: t.swatch }}
              />
              <span className="hidden lg:inline">{t.name}</span>
            </button>
          );
        })}

        <div className="w-px h-5 mx-1" style={{ backgroundColor: 'var(--border)' }} />

        <button
          type="button"
          onClick={onToggleMode}
          aria-label="Toggle Light/Dark Mode"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-alt)',
            color: 'var(--text)',
          }}
        >
          {colorMode === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Light</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
