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
    <section
      id="archivo"
      className="py-16 sm:py-24 border-b border-border-hairline scroll-mt-16"
    >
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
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
              className="lg:col-span-7"
              onClick={() => openItem(primaryItem)}
            />
          )}

          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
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
