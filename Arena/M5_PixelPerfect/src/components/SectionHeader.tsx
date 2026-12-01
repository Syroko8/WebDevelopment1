import type { ReactNode } from 'react';
import type { AccentColor } from '../data/porscheData';

interface SectionHeaderProps {
  tag: string;
  title: string;
  tagColor?: AccentColor;
  leftSlot?: ReactNode;
  metaSlot?: ReactNode;
}

export function SectionHeader({
  tag,
  title,
  tagColor = 'amber',
  leftSlot,
  metaSlot,
}: SectionHeaderProps) {
  return (
    <div data-tag-color={tagColor}>
      <div>
        {leftSlot}
        <span>{tag}</span>
        <h2>{title}</h2>
      </div>
      {metaSlot}
    </div>
  );
}
