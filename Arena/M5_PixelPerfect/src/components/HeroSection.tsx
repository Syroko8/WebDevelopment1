import type { HeroData } from '../data/porscheData';

interface HeroSectionProps {
  hero: HeroData;
  onScrollToSection: (id: string) => void;
}

export function HeroSection({ hero, onScrollToSection }: HeroSectionProps) {
  return (
    <section id="inicio" aria-label="Presentación Porsche 911 Serie G">
      <div>
        <img
          src={hero.bgImage}
          alt={hero.alt}
          onError={(e) => {
            e.currentTarget.src = hero.fallbackImage;
          }}
        />
        <div aria-hidden="true" />
      </div>

      <div>
        <div>
          <h1>
            <span>{hero.titleLine1}</span>
            <span>
              {hero.titlePrefix}
              <span>{hero.titleAccent}</span>
            </span>
          </h1>
        </div>

        <div>
          <blockquote>
            <p>{hero.quote}</p>
          </blockquote>

          <div>
            <span>{hero.credit}</span>

            <button
              type="button"
              onClick={() => onScrollToSection(hero.scrollTargetId)}
            >
              <span>{hero.scrollLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
