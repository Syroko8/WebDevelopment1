import type { ReactNode } from 'react';
import type { AccentColor } from '../data/porscheData';

interface SectionHeaderProps {
  tag: string;
  title: string;
  tagColor?: AccentColor;
  layout?: 'default' | 'wide';
  leftSlot?: ReactNode;
  metaSlot?: ReactNode;
}

export function SectionHeader({
  tag,
  title,
  tagColor = 'amber',
  layout = 'default',
  leftSlot,
  metaSlot,
}: SectionHeaderProps) {
  const layoutClass =
    layout === 'wide'
      ? 'flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12'
      : 'flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12';

  const tagColorClass =
    tagColor === 'red' ? 'text-guards-red' : 'text-vdo-amber';

  return (
    <div className={layoutClass}>
      <div>
        {leftSlot}
        <span
          className={`font-mono text-xs uppercase tracking-widest block mb-2 ${tagColorClass}`}
        >
          {tag}
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase">
          {title}
        </h2>
      </div>
      {metaSlot}
    </div>
  );
}
