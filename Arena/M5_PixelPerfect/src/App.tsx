import { useEffect, useState } from 'react';
import { HERO_DATA, NAV_ITEMS, type ThemeMode } from './data/porscheData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <TopBar
        theme={theme}
        navItems={NAV_ITEMS}
        brandBadge={HERO_DATA.brandBadge}
        brandTitle={HERO_DATA.brandTitle}
        brandYears={HERO_DATA.brandYears}
        onToggleTheme={handleToggleTheme}
        onScrollToSection={handleScrollToSection}
      />

      <HeroSection
        hero={HERO_DATA}
        onScrollToSection={handleScrollToSection}
      />

      <main />
    </>
  );
}

export default App;
