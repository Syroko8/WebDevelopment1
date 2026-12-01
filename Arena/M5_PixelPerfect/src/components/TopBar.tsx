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
    <header className="animate-hero-content [animation-delay:0.8s] fixed top-0 inset-x-0 z-50 nav-glass border-b border-border-hairline transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onScrollToSection('inicio')}
          className="flex items-center gap-2 shrink-0 group cursor-pointer focus:outline-none"
        >
          <span className="px-2 py-1 rounded-md bg-guards-red/15 border border-guards-red/40 text-guards-red font-mono text-xs font-bold tracking-tight">
            {brandBadge}
          </span>
          <span className="font-display font-extrabold text-sm sm:text-base tracking-tight uppercase">
            {brandTitle}
          </span>
          <span className="font-mono text-xs text-text-muted">{brandYears}</span>
        </button>

        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-3 sm:gap-6 lg:gap-8 overflow-x-auto no-scrollbar py-2 px-1 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-muted"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onScrollToSection(item.id)}
              className="whitespace-nowrap hover:text-text-primary transition-colors py-1 cursor-pointer"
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
          className="shrink-0 px-3 py-2 rounded-lg bg-bg-surface border border-border-hairline text-text-primary hover:border-vdo-amber transition-colors cursor-pointer flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider"
        >
          {theme === 'dark' ? (
            <svg
              className="w-3.5 h-3.5 text-vdo-amber"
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
              className="w-3.5 h-3.5 text-text-primary"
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
