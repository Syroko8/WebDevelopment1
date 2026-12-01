import { useEffect } from 'react';
import type { LightboxItem } from '../data/porscheData';

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      id="lightboxModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxTag"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div>
        <button
          id="closeLightbox"
          type="button"
          aria-label="Cerrar visor ampliado"
          onClick={onClose}
        >
          CERRAR ✕
        </button>

        <div>
          <img
            src={item.src}
            alt={item.alt || 'Vista ampliada Porsche 911 Serie G'}
            onError={(e) => {
              if (item.fallback) {
                e.currentTarget.src = item.fallback;
              }
            }}
          />
        </div>

        <div>
          <div>
            <span id="lightboxTag">{item.tag}</span>
            <span>{item.credit}</span>
          </div>
          <p>{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
