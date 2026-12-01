interface EvolutionPhotoProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  label: string;
  credit: string;
}

export function EvolutionPhoto({
  src,
  fallbackSrc,
  alt,
  label,
  credit,
}: EvolutionPhotoProps) {
  return (
    <figure className="lg:col-span-6 rounded-2xl overflow-hidden bg-bg-surface border border-border-hairline flex flex-col justify-between">
      <div className="relative aspect-[16/11] lg:aspect-auto lg:flex-1 overflow-hidden bg-bg-elevated">
        <img
          src={src}
          alt={alt}
          onError={(e) => {
            e.currentTarget.src = fallbackSrc;
          }}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
        />
        <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-2 text-white font-mono text-[11px]">
          <span className="px-2.5 py-1 rounded-md bg-guards-red font-bold uppercase">
            {label}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur border border-white/15">
            {credit}
          </span>
        </div>
      </div>
    </figure>
  );
}
