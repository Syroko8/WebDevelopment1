import type { HeroData } from '../data/porscheData';

interface HeroSectionProps {
  hero: HeroData;
  onScrollToSection: (id: string) => void;
}

export function HeroSection({ hero, onScrollToSection }: HeroSectionProps) {
  return (
    <section id="inicio" aria-label="Presentación Porsche 911 Serie G">
      <div className="fixed inset-0 h-screen z-0 pointer-events-none overflow-hidden bg-[#09090b]">
        <img
          src={hero.bgImage}
          alt={hero.alt}
          onError={(e) => {
            e.currentTarget.src = hero.fallbackImage;
          }}
          className="animate-hero-focus w-full h-full object-cover object-center contrast-[1.06] will-change-[transform,filter,opacity]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/85"
        />
      </div>

      <div className="relative z-10 h-screen min-h-[600px] max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pb-12 flex flex-col justify-between text-white pointer-events-none">
        <div className="max-w-4xl">
          <h1 className="animate-hero-content [animation-delay:0.95s] font-display font-extrabold text-4xl sm:text-6xl lg:text-[78px] leading-[0.94] tracking-tight uppercase drop-shadow-md">
            <span className="block text-white">{hero.titleLine1}</span>
            <span className="block mt-1">
              {hero.titlePrefix}
              <span className="text-[#E11D48]">{hero.titleAccent}</span>
            </span>
          </h1>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pointer-events-auto">
          <blockquote className="animate-hero-content [animation-delay:1.15s] max-w-xl p-4 sm:p-5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 shadow-xl">
            <p className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-zinc-100 italic">
              {hero.quote}
            </p>
          </blockquote>

          <div className="animate-hero-content [animation-delay:1.3s] flex flex-wrap sm:flex-nowrap md:flex-col items-center md:items-end justify-between gap-3">
            <span className="font-mono text-[10px] sm:text-xs tracking-wider uppercase text-zinc-200 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15">
              {hero.credit}
            </span>

            <button
              type="button"
              onClick={() => onScrollToSection(hero.scrollTargetId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-guards-red text-white font-mono text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg cursor-pointer"
            >
              <span>{hero.scrollLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
