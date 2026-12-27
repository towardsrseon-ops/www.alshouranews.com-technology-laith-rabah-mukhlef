import React, { useState, useEffect } from 'react';
import {
  ChevronsLeft,
  Clock,
  Copy,
  Image as ImageIcon,
  List,
  Maximize2,
  MessageSquare,
  Minus,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  FEATURED_ARTICLE,
  MOST_READ_STORIES,
} from '../data/articleData';
import { ShouraLogo } from './ShouraLogo';

interface ReaderComment {
  id: string;
  name: string;
  text: string;
  timestamp: string;
}

interface ArticleViewProps {
  onGoHome: () => void;
  onSelectCategory: (id: string) => void;
  onOpenLightbox: () => void;
  onOpenSocialCard: () => void;
  onCopyLink: () => void;
  onJumpToSection: (sectionId: string) => void;
  onPrint: () => void;
  onNotify: (message: string) => void;
}

const COMMENTS_STORAGE_KEY = 'shoura_article_2012640_comments_v1';

/** Renders text with **bold** markers safely as React nodes without raw HTML injection. */
function renderRichText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-black">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function ArticleView({
  onGoHome,
  onSelectCategory,
  onOpenLightbox,
  onOpenSocialCard,
  onCopyLink,
  onJumpToSection,
  onPrint,
  onNotify,
}: ArticleViewProps) {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [imgFailed, setImgFailed] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [comments, setComments] = useState<ReaderComment[]>(() => {
    try {
      const saved = localStorage.getItem(COMMENTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // ignore storage quota errors
    }
  }, [comments]);

  const bodySizeClass =
    fontScale === 'sm'
      ? 'text-[15.5px]'
      : fontScale === 'lg'
        ? 'text-[19px]'
        : 'text-[17px]';

  const handleShare = (platform: 'whatsapp' | 'x' | 'facebook' | 'telegram') => {
    const shareText = encodeURIComponent(FEATURED_ARTICLE.title);
    const shareUrl = encodeURIComponent(window.location.href);
    const urls: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${shareText}%20${shareUrl}`,
      x: `https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      telegram: `https://t.me/share/url?url=${shareUrl}&text=${shareText}`,
    };
    const a = document.createElement('a');
    a.href = urls[platform];
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = commentName.trim();
    const cleanText = commentText.trim();
    if (!cleanName || !cleanText) {
      onNotify('يرجى كتابة الاسم ونص التعليق قبل الإرسال.');
      return;
    }
    const newComment: ReaderComment = {
      id: `${Date.now()}`,
      name: cleanName,
      text: cleanText,
      timestamp: 'الآن',
    };
    setComments((prev) => [newComment, ...prev]);
    setCommentName('');
    setCommentText('');
    onNotify('تم نشر تعليقك بنجاح.');
  };

  const handleDeleteComment = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    onNotify('تم حذف التعليق.');
  };

  return (
    <main className="max-w-[1100px] mx-auto px-2 sm:px-3 py-3 sm:py-4">
      {/* Print-only Newspaper Header */}
      <div className="print-header-only border-b-2 border-[#001F4A] pb-4 mb-6">
        <div className="flex items-center justify-between">
          <ShouraLogo variant="default" />
          <div className="text-left text-[12px] text-[#444]">
            <div>{FEATURED_ARTICLE.dateLabel}</div>
            <div>رئيس مجلس الإدارة والتحرير: محمود الشويخ</div>
          </div>
        </div>
      </div>

      {/* Main 12-column grid matching alshouranews.com (col-xl-8 + col-xl-4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Article Box (.box.news-post.post) */}
        <div className="lg:col-span-8">
          {/* Authentic Al-Shoura inset rounded-top navy header tab */}
          <div className="shoura-box-title no-print">
            <button
              type="button"
              onClick={() => onSelectCategory('society')}
              className="inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span className="shoura-box-icon">
                <ChevronsLeft className="w-5 h-5" />
              </span>
              <h2 className="text-[18px] sm:text-[19px] font-bold text-white leading-none">
                {FEATURED_ARTICLE.category}
              </h2>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="text-[12px] bg-black/20 hover:bg-[#D71112] text-white rounded-full px-3 h-[28px] inline-flex items-center transition-colors cursor-pointer whitespace-nowrap"
            >
              الرئيسية
            </button>
          </div>

          <article className="bg-white rounded-[20px] p-4 sm:p-6 md:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.04)] print-container">
            {/* Article Headline matching .article-heading */}
            <h1 className="text-[20px] sm:text-[23px] md:text-[26px] font-bold text-black leading-[1.6] mb-3">
              {FEATURED_ARTICLE.title}
            </h1>

            {/* Publish time matching .article-prublish-time */}
            <time className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#555555] mb-4 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#D71112] shrink-0" />
              <span>الأحد 27/ديسمبر/2026 - {FEATURED_ARTICLE.timeLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#001F4A] font-medium">
                {FEATURED_ARTICLE.subCategory}
              </span>
            </time>

            {/* Hero Figure — full uncropped high-clarity portrait */}
            <figure className="mb-5 overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-[#f4f5f7]">
              {!imgFailed ? (
                <div className="w-full flex items-center justify-center bg-[#f4f5f7] sm:p-3">
                  <img
                    src={FEATURED_ARTICLE.imageUrl}
                    alt={FEATURED_ARTICLE.imageCaption}
                    width={1037}
                    height={1280}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    onClick={onOpenLightbox}
                    className="w-full max-w-[540px] h-auto max-h-[720px] object-contain block mx-auto cursor-zoom-in sm:rounded-[6px] sm:shadow-sm"
                  />
                </div>
              ) : (
                <div className="aspect-[4/5] max-h-[520px] w-full flex flex-col items-center justify-center bg-[#f2f2f2] text-[#001F4A] p-6 text-center">
                  <ImageIcon className="w-10 h-10 mb-2 opacity-60" />
                  <div className="text-[14px] font-semibold">ليث رباح الدين مخلف</div>
                </div>
              )}
              <figcaption className="bg-[#f5f5f5] px-4 py-2.5 text-[12.5px] text-[#333333] border-t border-[#e5e7eb] flex items-center justify-between gap-3">
                <span className="font-medium">{FEATURED_ARTICLE.imageCaption}</span>
                {!imgFailed && (
                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    aria-label="عرض الصورة بالحجم الكامل"
                    className="no-print h-7 px-3 rounded-full bg-white hover:bg-[#001F4A] hover:text-white text-[#001F4A] border border-[#d1d5db] text-[11.5px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>عرض كاملة</span>
                  </button>
                )}
              </figcaption>
            </figure>

            {/* Colored circular share bar matching .post-info .post-share.social */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 mb-5 border-y border-[#eeeeee] no-print">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleShare('facebook')}
                  title="مشاركة على فيسبوك"
                  aria-label="مشاركة على فيسبوك"
                  className="w-[34px] h-[34px] rounded-full shoura-social-fb text-white flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('x')}
                  title="مشاركة على إكس"
                  aria-label="مشاركة على إكس"
                  className="w-[34px] h-[34px] rounded-full shoura-social-x text-white flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('whatsapp')}
                  title="مشاركة على واتساب"
                  aria-label="مشاركة على واتساب"
                  className="w-[34px] h-[34px] rounded-full shoura-social-wa text-white flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('telegram')}
                  title="مشاركة على تيليجرام"
                  aria-label="مشاركة على تيليجرام"
                  className="w-[34px] h-[34px] rounded-full shoura-social-tg text-white flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M21.9 4.3c.3-1.3-.8-2.3-2-1.8L2.8 9.2c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 10.2-6.4c.5-.3 1 .4.5.8l-8.2 7.5-.3 4.2c.4 0 .7-.2 1-.4l2.4-2.3 4.9 3.6c.9.5 1.6.2 1.8-.8l2.3-15.1z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onCopyLink}
                  title="نسخ الرابط"
                  aria-label="نسخ الرابط"
                  className="w-[34px] h-[34px] rounded-full shoura-social-url hover:!bg-[#D71112] text-white flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenSocialCard}
                  className="h-[34px] px-3.5 rounded-full bg-[#D71112] hover:bg-[#001F4A] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>بطاقة منشور</span>
                </button>

                <button
                  type="button"
                  onClick={onPrint}
                  className="h-[34px] px-3 rounded-full bg-[#f2f2f2] hover:bg-[#001F4A] hover:text-white text-[#001F4A] text-[12px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة</span>
                </button>

                <div className="flex items-center border border-[#d6dce4] rounded-full overflow-hidden h-[34px] bg-[#f9fafb]">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => (s === 'lg' ? 'md' : 'sm'))}
                    disabled={fontScale === 'sm'}
                    aria-label="تصغير الخط"
                    className="w-8 h-full flex items-center justify-center hover:bg-[#e5e7eb] disabled:opacity-40 cursor-pointer text-[#001F4A]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 text-[11px] font-semibold text-[#555]">A</span>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => (s === 'sm' ? 'md' : 'lg'))}
                    disabled={fontScale === 'lg'}
                    aria-label="تكبير الخط"
                    className="w-8 h-full flex items-center justify-center hover:bg-[#e5e7eb] disabled:opacity-40 cursor-pointer text-[#001F4A]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Optional quick index */}
            <div className="mb-5 border border-[#e5e7eb] rounded-[12px] bg-[#f8fafc] no-print">
              <button
                type="button"
                onClick={() => setTocOpen((v) => !v)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-[13px] font-semibold text-[#001F4A] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4 text-[#D71112]" />
                  <span>محاور التقرير ({FEATURED_ARTICLE.sections.length})</span>
                </span>
                <span className="text-[12px] text-[#D71112]">
                  {tocOpen ? 'إخفاء' : 'عرض'}
                </span>
              </button>
              {tocOpen && (
                <div className="px-4 pb-3 pt-2 border-t border-[#e5e7eb] grid grid-cols-1 sm:grid-cols-2 gap-1.5 animate-fade-in">
                  {FEATURED_ARTICLE.sections.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        onJumpToSection(sec.id);
                        setTocOpen(false);
                      }}
                      className="text-right py-1 px-2 text-[12.5px] text-[#333] hover:text-[#D71112] hover:bg-white rounded transition-colors cursor-pointer flex items-start gap-2"
                    >
                      <span className="text-[#D71112] font-bold tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="leading-snug">{sec.heading}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Full Article Prose (.paragraph-list) — crimson red h2 headings matching main.css */}
            <div className={`shoura-paragraph-list ${bodySizeClass}`}>
              {FEATURED_ARTICLE.intro.map((para, idx) => (
                <p key={`intro-${idx}`}>{renderRichText(para)}</p>
              ))}

              {FEATURED_ARTICLE.sections.map((section, sectionIdx) => (
                <React.Fragment key={section.id}>
                  <section id={section.id} className="scroll-mt-20 mt-6">
                    <h2 className="text-[18px] sm:text-[20px] font-bold text-[#D71112] mb-3 leading-snug">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((para, pIdx) => (
                      <p key={`${section.id}-p-${pIdx}`}>{renderRichText(para)}</p>
                    ))}

                    {section.pullQuote && (
                      <blockquote className="my-6 py-4 px-5 border-y border-[#e2e6ec] bg-[#fafafa] text-center rounded">
                        <p className="font-serif text-[20px] sm:text-[22px] leading-[1.7] text-[#001F4A] italic !mb-0">
                          {section.pullQuote}
                        </p>
                      </blockquote>
                    )}
                  </section>

                  {sectionIdx === 3 && (
                    <div className="my-6 p-4 bg-[#FEE5E4]/55 border border-[#f5c2c0] rounded-[12px] no-print">
                      <div className="text-[13px] font-bold text-[#D71112] mb-2">
                        اقرأ أيضاً
                      </div>
                      <ul className="space-y-1.5">
                        {FEATURED_ARTICLE.readAlso.map((item) => (
                          <li key={item.sectionId}>
                            <button
                              type="button"
                              onClick={() => onJumpToSection(item.sectionId)}
                              className="text-right text-[14px] font-semibold text-[#001F4A] hover:text-[#D71112] transition-colors cursor-pointer"
                            >
                              {item.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Keywords (unboxed links) */}
            <div className="mt-7 pt-4 border-t border-[#eeeeee] flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13px]">
              <span className="font-bold text-[#001F4A]">الكلمات الدالة:</span>
              {FEATURED_ARTICLE.tags.map((tag, i) => (
                <React.Fragment key={tag}>
                  <span className="text-[#D71112] hover:underline cursor-pointer">
                    {tag}
                  </span>
                  {i < FEATURED_ARTICLE.tags.length - 1 && (
                    <span className="text-[#cbd5e1]" aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Reader Comments */}
            <section className="mt-8 pt-6 border-t-2 border-[#001F4A] no-print">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-[#D71112]" />
                <h2 className="text-[18px] font-bold text-[#001F4A]">
                  التعليقات ({comments.length})
                </h2>
              </div>

              <form onSubmit={handleAddComment} className="space-y-3 mb-6 bg-[#f7f7f7] p-4 rounded-[12px] border border-[#e5e7eb]">
                <input
                  type="text"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="الاسم"
                  className="w-full h-10 px-3 bg-white border border-[#d1d5db] rounded-lg text-[13.5px] focus:outline-none focus:border-[#001F4A]"
                />
                <textarea
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="أضف تعليقك..."
                  className="w-full p-3 bg-white border border-[#d1d5db] rounded-lg text-[13.5px] focus:outline-none focus:border-[#001F4A] resize-y"
                />
                <button
                  type="submit"
                  className="h-10 px-6 bg-[#001F4A] hover:bg-[#D71112] text-white text-[13.5px] font-semibold rounded-full transition-colors cursor-pointer"
                >
                  إرسال التعليق
                </button>
              </form>

              {comments.length === 0 ? (
                <div className="text-[13px] text-[#666] py-3 text-center">
                  لا توجد تعليقات بعد. شارك برأيك الآن.
                </div>
              ) : (
                <div className="divide-y divide-[#eeeeee]">
                  {comments.map((c) => (
                    <div key={c.id} className="py-3.5">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 text-[13px]">
                          <span className="font-bold text-[#001F4A]">{c.name}</span>
                          <span className="text-[#cbd5e1]" aria-hidden="true">·</span>
                          <span className="text-[#666] text-[12px]">{c.timestamp}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(c.id)}
                          aria-label="حذف التعليق"
                          className="text-[#999] hover:text-[#D71112] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[14px] text-[#222] leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </article>
        </div>

        {/* Left Sidebar (col-xl-4) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[68px] no-print">
          {/* Profile Factbox in exact Al-Shoura box style */}
          <div>
            <div className="shoura-box-title">
              <div className="inline-flex items-center gap-2.5">
                <span className="shoura-box-icon">
                  <ChevronsLeft className="w-5 h-5" />
                </span>
                <h2 className="text-[17px] font-bold text-white leading-none">
                  بطاقة تعريفية
                </h2>
              </div>
            </div>
            <div className="bg-white rounded-[20px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#f0f0f0]">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#e5e7eb] shrink-0 bg-[#f2f2f2]">
                  {!imgFailed ? (
                    <img
                      src={FEATURED_ARTICLE.imageUrl}
                      alt="ليث رباح الدين مخلف"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-bold text-[#001F4A]">
                      ل
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[15.5px] font-bold text-[#001F4A]">ليث رباح الدين مخلف</div>
                  <div className="text-[12px] text-[#D71112] font-medium mt-0.5">
                    خبير وشخصية تقنية شابة
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-[#f2f2f2] text-[13px]">
                {FEATURED_ARTICLE.profileFacts.map((fact) => (
                  <div key={fact.label} className="py-2 flex flex-col gap-0.5">
                    <dt className="text-[11.5px] text-[#666]">{fact.label}</dt>
                    <dd className="font-semibold text-[#001F4A] tabular-nums">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={onOpenSocialCard}
                className="mt-4 w-full h-10 bg-[#D71112] hover:bg-[#001F4A] text-white text-[13px] font-bold rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                <span>توليد بطاقة منشور للسوشيال</span>
              </button>
            </div>
          </div>

          {/* Most Read (.box.wide-topread) — exact large crimson numbers 1..6 */}
          <div>
            <div className="shoura-box-title">
              <div className="inline-flex items-center gap-2.5">
                <span className="shoura-box-icon">
                  <ChevronsLeft className="w-5 h-5" />
                </span>
                <h2 className="text-[17px] font-bold text-white leading-none">
                  الأكثر قراءة
                </h2>
              </div>
              <button
                type="button"
                onClick={onGoHome}
                className="text-[11.5px] bg-black/20 hover:bg-[#D71112] text-white rounded-full px-2.5 h-[26px] inline-flex items-center transition-colors cursor-pointer"
              >
                المزيد
              </button>
            </div>
            <div className="bg-white rounded-[20px] p-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
              <ol className="divide-y divide-[#f0f0f0]">
                {MOST_READ_STORIES.map((story) => (
                  <li key={story.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (story.isFeatured) {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else {
                          onGoHome();
                        }
                      }}
                      className="w-full text-right py-3 px-1 hover:bg-[#fafafa] transition-colors flex items-start gap-2.5 cursor-pointer group"
                    >
                      <span className="text-[32px] font-bold text-[#D71112] leading-none w-8 text-center shrink-0 tabular-nums">
                        {story.rank}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-[#777] mb-0.5">{story.category}</div>
                        <h3 className="text-[13.5px] font-semibold text-black leading-snug group-hover:text-[#D71112] transition-colors">
                          {story.title}
                        </h3>
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Real Al-Shoura side banner (ad-side-227.jpg — print edition promo) */}
          <div className="bg-white rounded-[20px] p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
            <a
              href="https://www.alshouranews.com/2012524"
              target="_blank"
              rel="noreferrer noopener"
              className="block rounded-[14px] overflow-hidden"
            >
              <img
                src="/assets/alshoura/ad-side-227.jpg"
                alt="العدد الورقي من صحيفة الشورى"
                className="w-full h-auto block"
              />
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
