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
    <div
      role="tablist"
      aria-label="Etapas del Porsche 911 Serie G"
      className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-bg-surface border border-border-hairline"
    >
      {variants.map((variant) => {
        const isSelected = variant.id === selectedId;
        return (
          <button
            key={variant.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(variant.id)}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              isSelected
                ? 'bg-guards-red text-white font-bold'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {variant.tabLabel}
          </button>
        );
      })}
    </div>
  );
}
