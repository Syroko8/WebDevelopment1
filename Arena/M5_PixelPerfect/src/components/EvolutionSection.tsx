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
    <section id="evolucion">
      <div>
        <SectionHeader
          tag={tag}
          title={title}
          tagColor="red"
          metaSlot={
            <EvolutionPicker
              variants={variants}
              selectedId={activeVariant.id}
              onSelect={onSelectVariant}
            />
          }
        />

        <div>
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
