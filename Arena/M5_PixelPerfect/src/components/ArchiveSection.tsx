import type { LightboxItem, PhotoItem } from '../data/porscheData';
import { PhotoFrame } from './PhotoFrame';
import { SectionHeader } from './SectionHeader';

interface ArchiveSectionProps {
  tag: string;
  title: string;
  hint: string;
  items: PhotoItem[];
  onOpenLightbox: (item: LightboxItem) => void;
}

export function ArchiveSection({
  tag,
  title,
  hint,
  items,
  onOpenLightbox,
}: ArchiveSectionProps) {
  const [primaryItem, ...secondaryItems] = items;

  const openItem = (item: PhotoItem) => {
    onOpenLightbox({
      src: item.src,
      fallback: item.fallback,
      alt: item.alt,
      tag: item.tag,
      caption: item.caption,
      credit: item.credit,
    });
  };

  return (
    <section id="archivo">
      <div>
        <SectionHeader
          tag={tag}
          title={title}
          tagColor="amber"
          metaSlot={<p>{hint}</p>}
        />

        <div>
          {primaryItem && (
            <PhotoFrame
              src={primaryItem.src}
              fallbackSrc={primaryItem.fallback}
              alt={primaryItem.alt}
              tag={primaryItem.tag}
              caption={primaryItem.caption}
              credit={primaryItem.credit}
              accentColor={primaryItem.accentColor}
              size="large"
              onClick={() => openItem(primaryItem)}
            />
          )}

          <div>
            {secondaryItems.map((item) => (
              <PhotoFrame
                key={item.id}
                src={item.src}
                fallbackSrc={item.fallback}
                alt={item.alt}
                tag={item.tag}
                caption={item.caption}
                credit={item.credit}
                accentColor={item.accentColor}
                size="compact"
                onClick={() => openItem(item)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
