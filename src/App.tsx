import { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { SideDrawer } from './components/SideDrawer';
import { ArticleView } from './components/ArticleView';
import { HomeView } from './components/HomeView';
import { SocialCardModal } from './components/SocialCardModal';
import { LightboxModal } from './components/LightboxModal';
import { InfoModal } from './components/InfoModal';
import { Footer } from './components/Footer';
import { INFO_MODALS } from './data/articleData';

export default function App() {
  const [viewMode, setViewMode] = useState<'article' | 'home'>('article');
  const [activeCategory, setActiveCategory] = useState<string>('society');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [socialCardOpen, setSocialCardOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeInfoKey, setActiveInfoKey] = useState<keyof typeof INFO_MODALS | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 140);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setReadingProgress(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleGoHome = () => {
    setViewMode('home');
    setActiveCategory('home');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = () => {
    setViewMode('article');
    setActiveCategory('society');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: string) => {
    if (categoryId === 'paper') {
      setPdfOpen(true);
      return;
    }
    setActiveCategory(categoryId);
    setViewMode('home');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionId: string) => {
    setViewMode('article');
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify('تم نسخ رابط الخبر إلى الحافظة.');
    } catch {
      notify('تعذر نسخ الرابط تلقائياً.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f2f2] text-black">
      <Header
        activeCategory={activeCategory}
        viewMode={viewMode}
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
        onOpenArticle={handleOpenArticle}
        onToggleSearch={() => setSearchOpen((v) => !v)}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenPdfDrawer={() => setPdfOpen(true)}
        onOpenInfo={(key) => setActiveInfoKey(key)}
        isScrolled={isScrolled}
        readingProgress={readingProgress}
      />

      <SearchBar
        isOpen={searchOpen}
        query={searchQuery}
        onChangeQuery={setSearchQuery}
        onClose={() => setSearchOpen(false)}
        onJumpToSection={handleJumpToSection}
      />

      <div className="flex-1">
        {viewMode === 'article' ? (
          <ArticleView
            onGoHome={handleGoHome}
            onSelectCategory={handleSelectCategory}
            onOpenLightbox={() => setLightboxOpen(true)}
            onOpenSocialCard={() => setSocialCardOpen(true)}
            onCopyLink={handleCopyLink}
            onJumpToSection={handleJumpToSection}
            onPrint={handlePrint}
            onNotify={notify}
          />
        ) : (
          <HomeView
            activeCategory={activeCategory}
            onOpenArticle={handleOpenArticle}
            onSelectCategory={handleSelectCategory}
          />
        )}
      </div>

      <Footer
        onGoHome={handleGoHome}
        onSelectCategory={handleSelectCategory}
        onOpenInfo={(key) => setActiveInfoKey(key)}
      />

      <SideDrawer
        menuOpen={menuOpen}
        pdfOpen={pdfOpen}
        onCloseMenu={() => setMenuOpen(false)}
        onClosePdf={() => setPdfOpen(false)}
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
        onOpenArticle={handleOpenArticle}
        onOpenInfo={(key) => setActiveInfoKey(key)}
        onPrint={handlePrint}
      />

      <SocialCardModal
        isOpen={socialCardOpen}
        onClose={() => setSocialCardOpen(false)}
        onNotify={notify}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      <InfoModal
        activeKey={activeInfoKey}
        onClose={() => setActiveInfoKey(null)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#001F4A] text-white border-2 border-[#D71112] px-5 py-2.5 rounded-full shadow-xl text-[13px] font-medium animate-fade-in no-print whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
