import { ShouraLogo } from './ShouraLogo';
import { SocialIcons } from './SocialIcons';
import { FOOTER_EXTRA_CATEGORIES, NAV_CATEGORIES } from '../data/articleData';

interface FooterProps {
  onGoHome: () => void;
  onSelectCategory: (id: string) => void;
  onOpenInfo: (key: 'about' | 'privacy' | 'contact' | 'advertise') => void;
}

export function Footer({ onGoHome, onSelectCategory, onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-[#001F4A] text-white mt-12 pt-8 pb-6 no-print">
      <div className="max-w-[1100px] mx-auto px-4">
        {/* Top row: Logo + All 10 colored social icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/15">
          <button
            type="button"
            onClick={onGoHome}
            className="cursor-pointer focus:outline-none"
            title="الشورى"
          >
            <ShouraLogo variant="light" />
          </button>

          <SocialIcons size="md" />
        </div>

        {/* Section links */}
        <div className="py-5 border-b border-white/15">
          <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2.5 text-[13.5px]">
            {[...NAV_CATEGORIES, ...FOOTER_EXTRA_CATEGORIES].map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => (cat.id === 'home' ? onGoHome() : onSelectCategory(cat.id))}
                  className="text-white hover:text-[#D71112] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom row matching alshouranews.com */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-white/85">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInfo('about')}
                className="hover:text-[#D71112] transition-colors cursor-pointer"
              >
                من نحن
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('privacy')}
                className="hover:text-[#D71112] transition-colors cursor-pointer"
              >
                سياسة الخصوصية
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                className="hover:text-[#D71112] transition-colors cursor-pointer"
              >
                اتصل بنا
              </button>
            </div>
            <div className="text-white/70 text-[12px]" dir="ltr">
              ©2026 alshouranews.com All Rights Reserved.
            </div>
          </div>

          <a
            href="https://synceg.com"
            target="_blank"
            rel="noreferrer noopener"
            title="sync solutions"
            className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors"
            dir="ltr"
          >
            <span className="text-[11px]">Powered by</span>
            <img
              src="/assets/alshoura/sync.svg"
              alt="sync solutions"
              className="h-[18px] w-auto object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
