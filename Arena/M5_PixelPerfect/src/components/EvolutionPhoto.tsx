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
    <figure>
      <div>
        <img
          src={src}
          alt={alt}
          onError={(e) => {
            e.currentTarget.src = fallbackSrc;
          }}
        />
        <div aria-hidden="true" />
        <div>
          <span>{label}</span>
          <span>{credit}</span>
        </div>
      </div>
    </figure>
  );
}
