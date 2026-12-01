import type { EvolutionVariant } from '../data/porscheData';

interface EvolutionInfoProps {
  variant: EvolutionVariant;
}

export function EvolutionInfo({ variant }: EvolutionInfoProps) {
  return (
    <div className="lg:col-span-6 rounded-2xl bg-bg-surface border border-border-hairline p-6 sm:p-8 flex flex-col justify-between gap-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-vdo-amber mb-2">
          <span>{variant.engineCode}</span>
          <span className="text-text-muted">{variant.years}</span>
        </div>
        <h3 className="font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight">
          {variant.title}
        </h3>
        <div className="mt-2.5 inline-flex items-center px-2.5 py-1 rounded-md bg-bg-elevated border border-border-hairline font-mono text-[11px] uppercase tracking-wider text-text-primary">
          {variant.gearbox}
        </div>
        <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
          {variant.milestone}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {variant.stats.map((stat) => {
          const barColorClass =
            stat.accentColor === 'amber' ? 'bg-vdo-amber' : 'bg-guards-red';

          return (
            <div
              key={stat.label}
              className="p-4 rounded-xl bg-bg-elevated border border-border-hairline"
            >
              <div className="flex items-baseline justify-between font-mono mb-2.5">
                <span className="text-[11px] uppercase text-text-muted">
                  {stat.label}
                </span>
                <span className="text-lg sm:text-xl font-bold text-text-primary">
                  {stat.value}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={stat.label}
                aria-valuenow={stat.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="w-full h-2 rounded-full bg-bg-primary overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColorClass}`}
                  style={{ width: `${stat.percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
