import { useEffect } from 'react';
import { X } from 'lucide-react';
import { INFO_MODALS } from '../data/articleData';

interface InfoModalProps {
  activeKey: keyof typeof INFO_MODALS | null;
  onClose: () => void;
}

export function InfoModal({ activeKey, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!activeKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeKey, onClose]);

  if (!activeKey) return null;

  const info = INFO_MODALS[activeKey];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 animate-fade-in no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
    >
      <div
        className="bg-white rounded-[20px] max-w-lg w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#001F4A] text-white px-5 py-3.5 flex items-center justify-between border-b-[3px] border-[#D71112]">
          <h3 className="text-[16px] font-bold">{info.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-full hover:bg-[#D71112] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-[14.5px] text-[#222] leading-relaxed">
          {info.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="px-5 py-3 bg-[#f7f7f7] border-t border-[#e5e7eb] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-6 bg-[#001F4A] hover:bg-[#D71112] text-white text-[13px] font-semibold rounded-full transition-colors cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
