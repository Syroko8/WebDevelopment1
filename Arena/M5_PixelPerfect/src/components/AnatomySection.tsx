import type { AnatomyItem, LightboxItem } from '../data/porscheData';
import { PhotoFrame } from './PhotoFrame';
import { SectionHeader } from './SectionHeader';

interface AnatomySectionProps {
  tag: string;
  title: string;
  hint: string;
  items: AnatomyItem[];
  onOpenLightbox: (item: LightboxItem) => void;
}

export function AnatomySection({
  tag,
  title,
  hint,
  items,
  onOpenLightbox,
}: AnatomySectionProps) {
  return (
    <section id="anatomia" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={tag}
          title={title}
          tagColor="amber"
          metaSlot={
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {hint}
            </p>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item) => (
            <PhotoFrame
              key={item.id}
              src={item.src}
              fallbackSrc={item.fallback}
              alt={item.alt}
              tag={item.tag}
              title={item.title}
              caption={item.caption}
              credit={item.credit}
              accentColor={item.accentColor}
              size="anatomy"
              onClick={() =>
                onOpenLightbox({
                  src: item.src,
                  fallback: item.fallback,
                  alt: item.alt,
                  tag: item.lightboxTag,
                  caption: item.caption,
                  credit: item.credit,
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
