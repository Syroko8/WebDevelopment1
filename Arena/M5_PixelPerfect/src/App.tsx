import { useEffect, useState } from 'react';
import {
  ARCHIVE_ITEMS,
  ARCHIVE_META,
  HERO_DATA,
  NAV_ITEMS,
  type LightboxItem,
  type ThemeMode,
} from './data/porscheData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { ArchiveSection } from './components/ArchiveSection';
import { LightboxModal } from './components/LightboxModal';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenLightbox = (item: LightboxItem) => {
    setLightboxItem(item);
  };

  const handleCloseLightbox = () => {
    setLightboxItem(null);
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

      <main>
        <ArchiveSection
          tag={ARCHIVE_META.tag}
          title={ARCHIVE_META.title}
          hint={ARCHIVE_META.hint}
          items={ARCHIVE_ITEMS}
          onOpenLightbox={handleOpenLightbox}
        />
      </main>

      <LightboxModal item={lightboxItem} onClose={handleCloseLightbox} />
    </>
  );
}

export default App;
