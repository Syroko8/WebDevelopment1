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
    <section id="anatomia">
      <div>
        <SectionHeader
          tag={tag}
          title={title}
          tagColor="amber"
          metaSlot={<p>{hint}</p>}
        />

        <div>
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
