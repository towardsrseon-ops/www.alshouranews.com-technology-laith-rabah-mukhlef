import { Printer, X } from 'lucide-react';
import { SocialIcons } from './SocialIcons';
import { FEATURED_ARTICLE, FOOTER_EXTRA_CATEGORIES, NAV_CATEGORIES } from '../data/articleData';

interface SideDrawerProps {
  menuOpen: boolean;
  pdfOpen: boolean;
  onCloseMenu: () => void;
  onClosePdf: () => void;
  onSelectCategory: (id: string) => void;
  onGoHome: () => void;
  onOpenArticle: () => void;
  onOpenInfo: (key: 'advertise' | 'about' | 'contact' | 'privacy') => void;
  onPrint: () => void;
}

export function SideDrawer({
  menuOpen,
  pdfOpen,
  onCloseMenu,
  onClosePdf,
  onSelectCategory,
  onGoHome,
  onOpenArticle,
  onOpenInfo,
  onPrint,
}: SideDrawerProps) {
  return (
    <>
      {/* Right menu drawer matching data-pushbar-direction="right" */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-black/55 animate-fade-in no-print"
          onClick={onCloseMenu}
          role="dialog"
          aria-modal="true"
          aria-label="قائمة أقسام صحيفة الشورى"
        >
          <aside
            className="w-[310px] max-w-[86vw] h-full bg-white shadow-2xl flex flex-col animate-slide-right overflow-y-auto p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#C9EEF8] rounded-[20px] px-4 py-3 flex items-center justify-between mb-3">
              <img
                src="/assets/alshoura/logo-2.png"
                alt="الشورى"
                className="h-[46px] w-auto object-contain"
              />
              <button
                type="button"
                onClick={onCloseMenu}
                aria-label="إغلاق القائمة"
                className="w-8 h-8 rounded-full bg-white/80 hover:bg-[#D71112] hover:text-white text-[#001F4A] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenInfo('advertise');
                }}
                className="bg-[#C9EEF8] hover:bg-[#faed17] rounded-lg py-2 px-2 flex items-center justify-center cursor-pointer transition-colors"
              >
                <img
                  src="/assets/alshoura/advertise.webp"
                  alt="للإعلان"
                  className="h-[30px] w-auto object-contain"
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenArticle();
                }}
                className="bg-[#001F4A] hover:bg-[#D71112] text-white text-[13px] font-bold rounded-lg py-2 px-2 cursor-pointer transition-colors"
              >
                التقرير الخاص
              </button>
            </div>

            <ul className="flex-1 divide-y divide-[#f0f0f0]">
              {[...NAV_CATEGORIES, ...FOOTER_EXTRA_CATEGORIES].map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onCloseMenu();
                      if (cat.id === 'home') onGoHome();
                      else onSelectCategory(cat.id);
                    }}
                    className="w-full text-right px-4 py-2.5 text-[14px] font-medium text-[#001F4A] hover:bg-[#FEE5E4] hover:text-[#D71112] transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-3 border-t border-[#E2E6EC]">
              <SocialIcons size="sm" />
            </div>
          </aside>
        </div>
      )}

      {/* Left PDF drawer matching data-pushbar-direction="left" */}
      {pdfOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 animate-fade-in no-print"
          onClick={onClosePdf}
          role="dialog"
          aria-modal="true"
          aria-label="العدد الورقي PDF"
        >
          <aside
            className="w-[330px] max-w-[92vw] h-full bg-white shadow-2xl flex flex-col animate-slide-left overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="m-3 bg-[#C9EEF8] rounded-[20px] px-4 py-3 flex items-center justify-between">
              <img
                src="/assets/alshoura/logo-pdf.png"
                alt="الشورى PDF"
                className="h-[44px] w-auto object-contain"
              />
              <button
                type="button"
                onClick={onClosePdf}
                aria-label="إغلاق"
                className="w-8 h-8 rounded-full bg-white hover:bg-[#D71112] hover:text-white text-[#001F4A] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 pb-5 flex-1 flex flex-col">
              <img
                src="/assets/alshoura/ad-side-227.jpg"
                alt="غلاف العدد الورقي من صحيفة الشورى"
                className="w-full h-auto rounded-lg border border-[#E2E6EC] shadow-sm"
              />

              <div className="mt-4 pt-3 border-t border-[#E2E6EC]">
                <div className="text-[12px] text-[#555] mb-2 font-semibold">
                  ملف العدد الإلكتروني:
                </div>
                <div className="text-[13.5px] font-bold text-[#001F4A] leading-snug mb-3">
                  {FEATURED_ARTICLE.title}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClosePdf();
                    setTimeout(onPrint, 120);
                  }}
                  className="w-full py-2.5 bg-[#001F4A] hover:bg-[#D71112] text-white text-[13.5px] font-semibold rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة التقرير أو حفظه كـ PDF</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
