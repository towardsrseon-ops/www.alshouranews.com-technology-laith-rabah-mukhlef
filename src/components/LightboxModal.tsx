import { useEffect } from 'react';
import { X } from 'lucide-react';
import { FEATURED_ARTICLE } from '../data/articleData';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LightboxModal({ isOpen, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="عرض الصورة بالحجم الكامل"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="إغلاق"
        className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      <div
        className="max-w-3xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={FEATURED_ARTICLE.imageUrl}
          alt={FEATURED_ARTICLE.imageCaption}
          className="max-h-[78vh] w-auto rounded-sm shadow-2xl object-contain"
        />
        <p className="mt-3 text-[13.5px] text-white/90 text-center">
          {FEATURED_ARTICLE.imageCaption}
        </p>
      </div>
    </div>
  );
}
