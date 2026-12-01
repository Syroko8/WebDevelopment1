import { useEffect, useState } from 'react';
import {
  ANATOMY_ITEMS,
  ANATOMY_META,
  ARCHIVE_ITEMS,
  ARCHIVE_META,
  EVOLUTION_META,
  EVOLUTION_VARIANTS,
  FOOTER_DATA,
  HERO_DATA,
  NAV_ITEMS,
  type LightboxItem,
  type ThemeMode,
} from './data/porscheData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { ArchiveSection } from './components/ArchiveSection';
import { EvolutionSection } from './components/EvolutionSection';
import { AnatomySection } from './components/AnatomySection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('32');
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectVariant = (id: string) => {
    setSelectedVariantId(id);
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

      <main className="relative z-10 bg-bg-primary rounded-t-3xl border-t border-border-hairline shadow-curtain transition-colors duration-300">
        <ArchiveSection
          tag={ARCHIVE_META.tag}
          title={ARCHIVE_META.title}
          hint={ARCHIVE_META.hint}
          items={ARCHIVE_ITEMS}
          onOpenLightbox={handleOpenLightbox}
        />

        <EvolutionSection
          tag={EVOLUTION_META.tag}
          title={EVOLUTION_META.title}
          variants={EVOLUTION_VARIANTS}
          selectedVariantId={selectedVariantId}
          onSelectVariant={handleSelectVariant}
        />

        <AnatomySection
          tag={ANATOMY_META.tag}
          title={ANATOMY_META.title}
          hint={ANATOMY_META.hint}
          items={ANATOMY_ITEMS}
          onOpenLightbox={handleOpenLightbox}
        />

        <Footer
          summary={FOOTER_DATA.summary}
          backToTopLabel={FOOTER_DATA.backToTopLabel}
          onScrollToSection={handleScrollToSection}
        />
      </main>

      <LightboxModal item={lightboxItem} onClose={handleCloseLightbox} />
    </>
  );
}

export default App;
