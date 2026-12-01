import type { EvolutionVariant } from '../data/porscheData';

interface EvolutionPickerProps {
  variants: EvolutionVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function EvolutionPicker({
  variants,
  selectedId,
  onSelect,
}: EvolutionPickerProps) {
  return (
    <div role="tablist" aria-label="Etapas del Porsche 911 Serie G">
      {variants.map((variant) => {
        const isSelected = variant.id === selectedId;
        return (
          <button
            key={variant.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(variant.id)}
          >
            {variant.tabLabel}
          </button>
        );
      })}
    </div>
  );
}
