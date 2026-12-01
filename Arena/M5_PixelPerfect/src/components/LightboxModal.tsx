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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
    >
      <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-bg-surface border border-border-hairline shadow-2xl">
        <button
          id="closeLightbox"
          type="button"
          aria-label="Cerrar visor ampliado"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-lg bg-black/75 text-white font-mono text-xs uppercase tracking-wider border border-white/20 hover:bg-guards-red transition-colors cursor-pointer"
        >
          CERRAR ✕
        </button>

        <div className="max-h-[72vh] overflow-hidden bg-black flex items-center justify-center">
          <img
            src={item.src}
            alt={item.alt || 'Vista ampliada Porsche 911 Serie G'}
            onError={(e) => {
              if (item.fallback) {
                e.currentTarget.src = item.fallback;
              }
            }}
            className="w-full h-full max-h-[72vh] object-contain"
          />
        </div>

        <div className="p-4 sm:p-6 bg-bg-surface border-t border-border-hairline space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span id="lightboxTag" className="text-guards-red font-bold uppercase">
              {item.tag}
            </span>
            <span className="text-text-muted">{item.credit}</span>
          </div>
          <p className="text-sm sm:text-base text-text-primary leading-relaxed">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
