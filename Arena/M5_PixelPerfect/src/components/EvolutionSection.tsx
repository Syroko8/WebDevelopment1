import type { EvolutionVariant } from '../data/porscheData';
import { EvolutionInfo } from './EvolutionInfo';
import { EvolutionPhoto } from './EvolutionPhoto';
import { EvolutionPicker } from './EvolutionPicker';
import { SectionHeader } from './SectionHeader';

interface EvolutionSectionProps {
  tag: string;
  title: string;
  variants: EvolutionVariant[];
  selectedVariantId: string;
  onSelectVariant: (id: string) => void;
}

export function EvolutionSection({
  tag,
  title,
  variants,
  selectedVariantId,
  onSelectVariant,
}: EvolutionSectionProps) {
  const activeVariant =
    variants.find((variant) => variant.id === selectedVariantId) ?? variants[0];

  return (
    <section
      id="evolucion"
      className="py-16 sm:py-24 border-b border-border-hairline scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={tag}
          title={title}
          tagColor="red"
          layout="wide"
          metaSlot={
            <EvolutionPicker
              variants={variants}
              selectedId={activeVariant.id}
              onSelect={onSelectVariant}
            />
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <EvolutionPhoto
            src={activeVariant.img}
            fallbackSrc={activeVariant.fallback}
            alt={activeVariant.alt}
            label={activeVariant.imgLabel}
            credit={activeVariant.credit}
          />
          <EvolutionInfo variant={activeVariant} />
        </div>
      </div>
    </section>
  );
}
