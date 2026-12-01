import type { KeyboardEvent } from 'react';
import type { AccentColor } from '../data/porscheData';

interface PhotoFrameProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  tag: string;
  title?: string;
  caption: string;
  credit: string;
  accentColor?: AccentColor;
  aspectClass?: string;
  size?: 'large' | 'compact' | 'anatomy';
  className?: string;
  onClick: () => void;
}

export function PhotoFrame({
  src,
  fallbackSrc,
  alt,
  tag,
  title,
  caption,
  credit,
  accentColor = 'red',
  aspectClass,
  size = 'compact',
  className = '',
  onClick,
}: PhotoFrameProps) {
  const hoverBorderClass =
    accentColor === 'amber'
      ? 'hover:border-vdo-amber/60'
      : 'hover:border-guards-red/60';

  const tagColorClass =
    accentColor === 'amber' ? 'text-vdo-amber' : 'text-guards-red';

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  if (size === 'anatomy') {
    return (
      <article
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={`group cursor-pointer rounded-2xl overflow-hidden bg-bg-surface border border-border-hairline flex flex-col justify-between transition-colors ${hoverBorderClass} ${className}`.trim()}
      >
        <div>
          <div
            className={`relative ${aspectClass || 'aspect-[4/3]'} overflow-hidden bg-bg-elevated`}
          >
            <img
              src={src}
              alt={alt}
              onError={(e) => {
                e.currentTarget.src = fallbackSrc;
              }}
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
            />
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur text-white font-mono text-[10px] uppercase tracking-wider border border-white/15">
              + AMPLIAR
            </span>
            <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/65 backdrop-blur text-[10px] font-mono text-zinc-200">
              {credit}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <span
              className={`font-mono text-[11px] font-bold uppercase tracking-wider block mb-2 ${tagColorClass}`}
            >
              {tag}
            </span>
            {title && (
              <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase leading-snug mb-3">
                {title}
              </h3>
            )}
            <p className="text-sm text-text-muted leading-relaxed">{caption}</p>
          </div>
        </div>
      </article>
    );
  }

  const isLarge = size === 'large';

  return (
    <figure
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`group cursor-pointer rounded-2xl overflow-hidden bg-bg-surface border border-border-hairline transition-colors ${
        isLarge ? 'flex flex-col justify-between' : ''
      } ${hoverBorderClass} ${className}`.trim()}
    >
      <div
        className={`relative ${
          aspectClass ||
          (isLarge ? 'aspect-[16/11] lg:aspect-auto lg:flex-1' : 'aspect-[16/10]')
        } overflow-hidden bg-bg-elevated`}
      >
        <img
          src={src}
          alt={alt}
          onError={(e) => {
            e.currentTarget.src = fallbackSrc;
          }}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
        />
        <span
          className={`absolute ${
            isLarge ? 'top-3.5 right-3.5' : 'top-3 right-3'
          } px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur text-white font-mono text-[10px] uppercase tracking-wider border border-white/15`}
        >
          + AMPLIAR
        </span>
      </div>

      <figcaption
        className={`${
          isLarge ? 'p-5 sm:p-6 space-y-2.5' : 'p-4 sm:p-5 space-y-2'
        } bg-bg-surface border-t border-border-hairline`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className={`font-bold uppercase tracking-wider ${tagColorClass}`}>
            {tag}
          </span>
          <span className="text-text-muted">{credit}</span>
        </div>
        <p
          className={`${
            isLarge ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
          } text-text-primary leading-relaxed`}
        >
          {caption}
        </p>
      </figcaption>
    </figure>
  );
}
