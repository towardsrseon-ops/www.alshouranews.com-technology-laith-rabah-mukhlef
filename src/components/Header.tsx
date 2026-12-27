import { Calendar, Home, Menu, Search } from 'lucide-react';
import { ShouraLogo } from './ShouraLogo';
import { SocialIcons } from './SocialIcons';
import { NAV_CATEGORIES } from '../data/articleData';

interface HeaderProps {
  activeCategory: string;
  viewMode: 'article' | 'home';
  onSelectCategory: (categoryId: string) => void;
  onGoHome: () => void;
  onOpenArticle: () => void;
  onToggleSearch: () => void;
  onOpenMenu: () => void;
  onOpenPdfDrawer: () => void;
  onOpenInfo: (key: 'advertise') => void;
  isScrolled: boolean;
  readingProgress: number;
}

/** Main nav items matching alshouranews.com exact navbar order */
const HEADER_NAV_IDS = ['home', 'egypt', 'accidents', 'files', 'sports', 'art', 'gov', 'economy'];

export function Header({
  activeCategory,
  viewMode,
  onSelectCategory,
  onGoHome,
  onToggleSearch,
  onOpenMenu,
  onOpenPdfDrawer,
  onOpenInfo,
  isScrolled,
  readingProgress,
}: HeaderProps) {
  const navItems = HEADER_NAV_IDS.map((id) => NAV_CATEGORIES.find((c) => c.id === id)).filter(
    Boolean
  ) as typeof NAV_CATEGORIES;

  return (
    <div className="relative mb-5">
      {/* Authentic ice-blue background strip behind header (header:before) */}
      <div
        className="w-full h-[calc(100%-26px)] bg-[#C9EEF8] absolute top-0 left-0 right-0 z-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-2 sm:px-3 pt-2">
        {/* Top bar: date + 10 colored social icons */}
        <div className="hidden md:flex items-center justify-between gap-4 px-2 py-1.5 mb-1">
          <div className="flex items-center gap-1.5 text-[12px] text-[#333333] font-medium whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-[#001F4A] shrink-0" />
            <span>الأحد 27 ديسمبر 2026</span>
          </div>
          <SocialIcons size="sm" />
        </div>

        {/* Middle white masthead card (rounded-t-[20px]): real logo + real 728x90 banner */}
        <div className="bg-white rounded-t-[20px] px-4 py-3 md:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-[#EEF1F5]">
          <button
            type="button"
            onClick={onGoHome}
            className="cursor-pointer focus:outline-none shrink-0"
            title="الشورى"
          >
            <ShouraLogo variant="default" />
          </button>

          {/* Official 728x90 MUST leaderboard banner matching alshouranews.com */}
          <a
            href="https://must.edu.eg/ar/"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden md:block w-full max-w-[728px] h-[90px] overflow-hidden rounded-sm shrink"
            title="جامعة مصر للعلوم والتكنولوجيا"
          >
            <img
              src="/assets/alshoura/ad-top-132.jpg"
              alt="جامعة مصر للعلوم والتكنولوجيا"
              className="w-full h-full object-cover object-center"
            />
          </a>
        </div>

        {/* Bottom navy navbar (rounded-b-[20px]) */}
        <header
          className={`${
            isScrolled
              ? 'fixed top-0 inset-x-0 z-40 px-2 sm:px-3 pt-0'
              : 'relative z-40'
          }`}
        >
          <div
            className={`bg-[#001F4A] text-white flex items-center justify-between overflow-hidden h-[52px] ${
              isScrolled
                ? 'max-w-[1100px] mx-auto rounded-b-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)]'
                : 'rounded-b-[20px]'
            }`}
          >
            {/* Mobile bar */}
            <div className="flex lg:hidden items-center justify-between w-full h-full px-2">
              <button
                type="button"
                onClick={onOpenMenu}
                aria-label="فتح القائمة"
                className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#D71112] rounded-full transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onGoHome}
                className="bg-white h-full px-3 flex items-center cursor-pointer"
                aria-label="الشورى - الرئيسية"
              >
                <ShouraLogo variant="compact" />
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onOpenPdfDrawer}
                  className="bg-[#C9EEF8] hover:bg-[#faed17] h-[36px] px-1.5 rounded-sm hidden sm:flex items-center cursor-pointer transition-colors"
                  title="الشورى PDF"
                >
                  <img
                    src="/assets/alshoura/logo-pdf.png"
                    alt="الشورى PDF"
                    className="h-[28px] w-auto object-contain"
                  />
                </button>
                <button
                  type="button"
                  onClick={onToggleSearch}
                  aria-label="بحث"
                  className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#D71112] rounded-full transition-colors cursor-pointer"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Desktop bar */}
            <div className="hidden lg:flex items-center justify-between w-full h-full">
              <div className="flex items-center h-full">
                {isScrolled && (
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="bg-white h-full px-2.5 flex items-center shrink-0 cursor-pointer"
                    title="الشورى"
                  >
                    <ShouraLogo variant="compact" />
                  </button>
                )}

                <nav aria-label="أقسام الصحيفة" className="flex items-center h-full">
                  {navItems.map((cat) => {
                    const isHome = cat.id === 'home';
                    const isActive =
                      viewMode === 'home'
                        ? activeCategory === cat.id
                        : isHome;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => (isHome ? onGoHome() : onSelectCategory(cat.id))}
                        className={`h-full px-3 text-[13.5px] font-semibold flex items-center whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-[#D71112] text-white'
                            : 'text-white hover:bg-[#D71112]'
                        }`}
                      >
                        {isHome ? (
                          <>
                            <Home className="w-5 h-5" />
                            <span className="sr-only">الرئيسية</span>
                          </>
                        ) : (
                          cat.label
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Left controls: circular menu/search + official للإعلان + الشورى PDF buttons */}
              <div className="flex items-center h-full shrink-0">
                <div className="flex items-center gap-1.5 px-2.5">
                  <button
                    type="button"
                    onClick={onOpenMenu}
                    aria-label="القائمة الرئيسية"
                    title="القائمة"
                    className="w-[38px] h-[38px] rounded-full border-2 border-white text-white hover:bg-[#D71112] hover:border-[#D71112] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Menu className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onToggleSearch}
                    aria-label="بحث"
                    title="بحث"
                    className="w-[38px] h-[38px] rounded-full border-2 border-white text-white hover:bg-[#D71112] hover:border-[#D71112] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenInfo('advertise')}
                  title="الشورى أعلن معنا"
                  className="bg-[#C9EEF8] hover:bg-[#faed17] h-full px-2.5 flex items-center justify-center border-r border-[#001F4A]/15 transition-colors cursor-pointer shrink-0"
                >
                  <img
                    src="/assets/alshoura/advertise.webp"
                    alt="للإعلان"
                    className="h-[34px] w-auto object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={onOpenPdfDrawer}
                  title="الشورى PDF"
                  className="bg-[#C9EEF8] hover:bg-[#faed17] h-full px-2.5 flex items-center justify-center border-r border-[#001F4A]/15 transition-colors cursor-pointer shrink-0"
                >
                  <img
                    src="/assets/alshoura/logo-pdf.png"
                    alt="الشورى PDF"
                    className="h-[42px] w-auto object-contain"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Reading progress hairline inside scrolled sticky bar */}
          {viewMode === 'article' && isScrolled && (
            <div className="max-w-[1080px] mx-auto h-[3px] bg-transparent overflow-hidden">
              <div
                className="h-full bg-[#D71112] transition-[width] duration-150"
                style={{ width: `${readingProgress}%` }}
              />
            </div>
          )}
        </header>

        {/* Mobile date strip below rounded navbar */}
        <div className="flex md:hidden items-center justify-between px-2 pt-2 text-[11.5px] text-[#444]">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#001F4A]" />
            <span>الأحد 27 ديسمبر 2026</span>
          </div>
          <span className="text-[#D71112] font-semibold">بوابة الشورى</span>
        </div>

        {/* Floating Side Sponsor Banners matching .sponser-cont on wide screens */}
        <div className="sponser-floating hidden 2xl:block pointer-events-none no-print">
          <div className="fixed top-[200px] right-[max(12px,calc(50%-720px))] w-[150px] z-20 pointer-events-auto">
            <a
              href="https://shamsieh.education/website/%D9%85%D8%AF%D8%A7%D8%B1%D8%B3-%D8%B7%D9%8A%D8%A8%D9%87-%D8%A7%D9%84%D8%AF%D9%88%D9%84%D9%8A%D9%87-%D8%A7%D9%83%D8%AA%D9%88%D8%A8%D8%B1"
              target="_blank"
              rel="noreferrer noopener"
              className="block rounded overflow-hidden shadow-md border border-white hover:shadow-lg transition-shadow"
            >
              <img
                src="/assets/alshoura/ad-right-203.jpg"
                alt="مدارس طيبة الدولية"
                className="w-full h-auto block"
              />
            </a>
          </div>
          <div className="fixed top-[200px] left-[max(12px,calc(50%-720px))] w-[150px] z-20 pointer-events-auto">
            <a
              href="https://www.skills.edu.eg/"
              target="_blank"
              rel="noreferrer noopener"
              className="block rounded overflow-hidden shadow-md border border-white hover:shadow-lg transition-shadow"
            >
              <img
                src="/assets/alshoura/ad-left-116.jpg"
                alt="مدرسة سكيلز الدولية"
                className="w-full h-auto block"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
