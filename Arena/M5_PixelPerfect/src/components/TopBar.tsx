import type { NavItem, ThemeMode } from '../data/porscheData';

interface TopBarProps {
  theme: ThemeMode;
  navItems: NavItem[];
  brandBadge: string;
  brandTitle: string;
  brandYears: string;
  onToggleTheme: () => void;
  onScrollToSection: (id: string) => void;
}

export function TopBar({
  theme,
  navItems,
  brandBadge,
  brandTitle,
  brandYears,
  onToggleTheme,
  onScrollToSection,
}: TopBarProps) {
  return (
    <header>
      <div>
        <button type="button" onClick={() => onScrollToSection('inicio')}>
          <span>{brandBadge}</span>
          <span>{brandTitle}</span>
          <span>{brandYears}</span>
        </button>

        <nav aria-label="Navegación principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onScrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          id="themeToggle"
          type="button"
          aria-label="Alternar tema oscuro y claro"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? (
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
          <span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
        </button>
      </div>
    </header>
  );
}
