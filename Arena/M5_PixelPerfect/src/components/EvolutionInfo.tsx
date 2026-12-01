import type { EvolutionVariant } from '../data/porscheData';

interface EvolutionInfoProps {
  variant: EvolutionVariant;
}

export function EvolutionInfo({ variant }: EvolutionInfoProps) {
  return (
    <div>
      <div>
        <div>
          <span>{variant.engineCode}</span>
          <span>{variant.years}</span>
        </div>
        <h3>{variant.title}</h3>
        <p>{variant.gearbox}</p>
        <p>{variant.milestone}</p>
      </div>

      <div>
        {variant.stats.map((stat) => (
          <div key={stat.label}>
            <div>
              <span>{stat.label}</span>
              <span>{stat.value}</span>
            </div>
            <div
              role="progressbar"
              aria-label={stat.label}
              aria-valuenow={stat.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              data-accent={stat.accentColor}
            >
              <div />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
