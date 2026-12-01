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
  className,
  onClick,
}: PhotoFrameProps) {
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
        data-accent={accentColor}
        data-aspect={aspectClass}
        className={className}
      >
        <div>
          <div>
            <img
              src={src}
              alt={alt}
              onError={(e) => {
                e.currentTarget.src = fallbackSrc;
              }}
            />
            <span>+ AMPLIAR</span>
            <span>{credit}</span>
          </div>

          <div>
            <span>{tag}</span>
            {title && <h3>{title}</h3>}
            <p>{caption}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <figure
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      data-accent={accentColor}
      data-size={size}
      data-aspect={aspectClass}
      className={className}
    >
      <div>
        <img
          src={src}
          alt={alt}
          onError={(e) => {
            e.currentTarget.src = fallbackSrc;
          }}
        />
        <span>+ AMPLIAR</span>
      </div>

      <figcaption>
        <div>
          <span>{tag}</span>
          <span>{credit}</span>
        </div>
        <p>{caption}</p>
      </figcaption>
    </figure>
  );
}
