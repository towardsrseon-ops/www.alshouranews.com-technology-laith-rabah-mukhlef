import { ArrowLeft, ChevronsLeft, Clock } from 'lucide-react';
import {
  BREAKING_HEADLINES,
  FEATURED_ARTICLE,
  HOME_SECTIONS,
  MOST_READ_STORIES,
} from '../data/articleData';

interface HomeViewProps {
  activeCategory: string;
  onOpenArticle: () => void;
  onSelectCategory: (id: string) => void;
}

export function HomeView({
  activeCategory,
  onOpenArticle,
  onSelectCategory,
}: HomeViewProps) {
  const showAll = activeCategory === 'home';
  const filteredSection = !showAll ? HOME_SECTIONS[activeCategory] : null;

  return (
    <main className="max-w-[1100px] mx-auto px-2 sm:px-3 py-3 sm:py-4 space-y-6">
      {/* Breaking bar matching .breaking-swiper (background: --color-secondary #D71112) */}
      <div className="bg-[#D71112] text-white rounded-full overflow-hidden flex items-stretch shadow-sm">
        <div className="bg-[#001F4A] text-white px-4 py-2 text-[12.5px] font-bold flex items-center whitespace-nowrap shrink-0">
          عاجل
        </div>
        <button
          type="button"
          onClick={onOpenArticle}
          className="flex-1 px-4 py-2 text-right text-[13px] font-medium hover:underline truncate cursor-pointer"
        >
          {BREAKING_HEADLINES[0]}
        </button>
      </div>

      {/* Topstory + real print edition side banner matching alshouranews.com homepage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8">
          <button
            type="button"
            onClick={onOpenArticle}
            className="w-full h-full grid grid-cols-1 sm:grid-cols-12 rounded-[20px] overflow-hidden shadow-md group cursor-pointer text-right bg-[#001F4A]"
          >
            <div className="sm:col-span-6 bg-[#14171c] flex items-center justify-center overflow-hidden">
              <img
                src={FEATURED_ARTICLE.imageUrl}
                alt={FEATURED_ARTICLE.imageCaption}
                width={1037}
                height={1280}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[430px] object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-center text-white">
              <div className="inline-flex w-fit bg-[#D71112] text-white text-[12px] font-semibold px-3.5 py-0.5 rounded-full mb-3">
                {FEATURED_ARTICLE.category}
              </div>
              <h2 className="text-[19px] sm:text-[22px] font-bold leading-[1.45] mb-3 group-hover:text-[#E5BC62] transition-colors">
                {FEATURED_ARTICLE.title}
              </h2>
              <p className="text-[13px] text-white/80 leading-relaxed mb-4 line-clamp-3">
                {FEATURED_ARTICLE.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/80 tabular-nums pt-3 border-t border-white/15">
                <Clock className="w-3.5 h-3.5 text-[#E5BC62]" />
                <span>{FEATURED_ARTICLE.dateLabel}</span>
              </div>
            </div>
          </button>
        </div>

        <div className="lg:col-span-4 bg-white rounded-[20px] p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center">
          <img
            src="/assets/alshoura/ad-side-227.jpg"
            alt="غلاف صحيفة الشورى الورقية"
            className="w-full h-full max-h-[430px] object-contain rounded-[14px]"
          />
        </div>
      </div>

      {/* Wide Most Read box matching .box.wide-topread */}
      <div>
        <div className="shoura-box-title">
          <div className="inline-flex items-center gap-2.5">
            <span className="shoura-box-icon">
              <ChevronsLeft className="w-5 h-5" />
            </span>
            <h2 className="text-[18px] font-bold text-white leading-none">
              الأكثر قراءة
            </h2>
          </div>
        </div>
        <div className="bg-white rounded-[20px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
          {MOST_READ_STORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={onOpenArticle}
              className="text-right py-3 border-b border-[#f0f0f0] flex items-start gap-3 hover:bg-[#fafafa] transition-colors cursor-pointer group"
            >
              <span className="text-[34px] font-bold text-[#D71112] leading-none w-9 text-center shrink-0 tabular-nums">
                {item.rank}
              </span>
              <div className="min-w-0">
                <div className="text-[11px] text-[#777] mb-0.5">{item.category}</div>
                <h3 className="text-[14px] font-semibold text-black leading-snug group-hover:text-[#D71112] transition-colors">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sections Grid */}
      {(showAll
        ? Object.entries(HOME_SECTIONS)
        : filteredSection
          ? [[activeCategory, filteredSection] as const]
          : []
      ).map(([secKey, section]) => (
        <div key={secKey}>
          <div className="shoura-box-title">
            <div className="inline-flex items-center gap-2.5">
              <span className="shoura-box-icon">
                <ChevronsLeft className="w-5 h-5" />
              </span>
              <h2 className="text-[18px] font-bold text-white leading-none">
                {section.title}
              </h2>
            </div>
            {showAll && (
              <button
                type="button"
                onClick={() => onSelectCategory(secKey)}
                className="text-[12px] bg-black/20 hover:bg-[#D71112] text-white rounded-full px-3 h-[28px] inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>المزيد</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="bg-white rounded-[20px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] grid grid-cols-1 md:grid-cols-3 gap-4">
            {section.items.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={onOpenArticle}
                className="text-right border border-[#eeeeee] hover:border-[#D71112]/40 bg-[#fafafa] hover:bg-white rounded-[14px] p-4 transition-all flex flex-col justify-between gap-3 cursor-pointer group"
              >
                <div>
                  <div className="text-[11.5px] font-semibold text-[#D71112] mb-1.5">
                    {story.category}
                  </div>
                  <h3 className="text-[15px] font-bold text-[#001F4A] leading-snug group-hover:text-[#D71112] transition-colors">
                    {story.title}
                  </h3>
                  {story.summary && (
                    <p className="mt-2 text-[13px] text-[#555] leading-relaxed line-clamp-2">
                      {story.summary}
                    </p>
                  )}
                </div>
                <div className="text-[11.5px] text-[#777] tabular-nums pt-2 border-t border-[#eeeeee]">
                  {story.date}
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}

      {!showAll && !filteredSection && (
        <div className="bg-white rounded-[20px] p-8 text-center shadow-sm">
          <h2 className="text-[18px] font-bold text-[#001F4A] mb-2">
            هذا التقرير منشور في قسم منوعات ومجتمع
          </h2>
          <p className="text-[14px] text-[#555] mb-4">
            يمكنك العودة مباشرة لقراءة مقال ليث رباح الدين مخلف.
          </p>
          <button
            type="button"
            onClick={onOpenArticle}
            className="h-10 px-6 bg-[#001F4A] hover:bg-[#D71112] text-white text-[13.5px] font-semibold rounded-full transition-colors cursor-pointer"
          >
            فتح مقال ليث رباح الدين مخلف
          </button>
        </div>
      )}
    </main>
  );
}
