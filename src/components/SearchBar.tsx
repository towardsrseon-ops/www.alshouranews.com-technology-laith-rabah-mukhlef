import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { FEATURED_ARTICLE } from '../data/articleData';

interface SearchBarProps {
  isOpen: boolean;
  query: string;
  onChangeQuery: (q: string) => void;
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function SearchBar({
  isOpen,
  query,
  onChangeQuery,
  onClose,
  onJumpToSection,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim();
  const matches = trimmed
    ? FEATURED_ARTICLE.sections.filter(
        (sec) =>
          sec.heading.includes(trimmed) ||
          sec.paragraphs.some((p) => p.includes(trimmed))
      )
    : [];

  return (
    <div className="max-w-[1100px] mx-auto px-2 sm:px-3 mb-4 animate-fade-in no-print">
      <div className="bg-white rounded-[16px] shadow-sm border border-[#E2E6EC] p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (matches.length > 0) {
              onJumpToSection(matches[0].id);
              onClose();
            }
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => onChangeQuery(e.target.value)}
              placeholder="إكتب كلمة البحث هنا..."
              className="w-full h-11 pr-10 pl-4 rounded-full border border-[#CBD5E1] focus:border-[#D71112] focus:outline-none text-[14px] text-[#000000] bg-[#f8fafc]"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-6 bg-[#001F4A] hover:bg-[#D71112] text-white text-[13.5px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            بحث
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="w-11 h-11 flex items-center justify-center bg-[#f2f2f2] hover:bg-[#D71112] hover:text-white text-[#333] rounded-full transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {trimmed && (
          <div className="mt-3 pt-3 border-t border-[#EEF1F5]">
            {matches.length > 0 ? (
              <div className="space-y-1">
                <div className="text-[12px] text-[#64748B] mb-2">
                  تم العثور على {matches.length} {matches.length === 1 ? 'نتيجة' : 'نتائج'} داخل المقال:
                </div>
                {matches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onJumpToSection(m.id);
                      onClose();
                    }}
                    className="w-full text-right px-3 py-2 rounded-lg hover:bg-[#FEE5E4] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-[13.5px] font-semibold text-[#D71112]">
                      {m.heading}
                    </span>
                    <span className="text-[12px] text-[#555] shrink-0">عرض الفقرة</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-[13px] text-[#64748B]">
                لا توجد نتائج مطابقة لعبارة «{trimmed}» داخل هذا التقرير.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
