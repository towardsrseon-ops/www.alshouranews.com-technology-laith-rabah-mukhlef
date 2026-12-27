import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { FEATURED_ARTICLE } from '../data/articleData';

interface SocialCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

function wrapArabicText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = words[0] || '';

  for (let i = 1; i < words.length; i++) {
    const testLine = `${currentLine} ${words[i]}`;
    if (ctx.measureText(testLine).width > maxWidth) {
      lines.push(currentLine);
      currentLine = words[i];
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export function SocialCardModal({ isOpen, onClose, onNotify }: SocialCardModalProps) {
  const [format, setFormat] = useState<'square' | 'portrait'>('portrait');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadPng = async () => {
    setExporting(true);
    try {
      const width = 1080;
      const height = format === 'square' ? 1080 : 1350;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      await document.fonts.ready;

      const loadImage = (src: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.onload = () => resolve(im);
          im.onerror = () => reject(new Error('Image load failed'));
          im.src = src;
        });

      const [img, logoImg] = await Promise.all([
        loadImage(FEATURED_ARTICLE.imageUrl),
        loadImage('/assets/alshoura/logo-2.png'),
      ]);

      // Clean layout: Top masthead | Unobstructed crisp photo | Solid navy caption bar
      const headerH = 116;
      const redBarH = 6;
      const footerH = format === 'square' ? 270 : 300;
      const photoTop = headerH + redBarH;
      const photoH = height - photoTop - footerH;

      // Dark backdrop for photo band
      ctx.fillStyle = '#14171c';
      ctx.fillRect(0, photoTop, width, photoH);

      // Fit portrait cleanly inside photo band WITHOUT cropping face or darkening it
      const scaleContain = Math.min(width / img.width, photoH / img.height);
      const drawW = img.width * scaleContain;
      const drawH = img.height * scaleContain;
      const drawX = (width - drawW) / 2;
      const drawY = photoTop + (photoH - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Top white masthead strip
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, headerH);
      ctx.fillStyle = '#D71112';
      ctx.fillRect(0, headerH, width, redBarH);

      const logoH = 84;
      const logoW = (logoImg.width / logoImg.height) * logoH;
      ctx.drawImage(logoImg, width - 48 - logoW, 16, logoW, logoH);

      ctx.direction = 'rtl';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#001F4A';
      ctx.font = '600 22px Alexandria, sans-serif';
      ctx.fillText(FEATURED_ARTICLE.dateLabel, 48, 66);

      // Bottom solid navy headline panel (no overlay on photo!)
      ctx.fillStyle = '#001F4A';
      ctx.fillRect(0, height - footerH, width, footerH);
      ctx.fillStyle = '#D71112';
      ctx.fillRect(0, height - footerH, width, 5);

      const badgeText = 'تكنولوجيا وتحول رقمي';
      ctx.font = '700 22px Alexandria, sans-serif';
      const badgeW = ctx.measureText(badgeText).width + 42;
      const badgeY = height - footerH + 28;
      ctx.fillStyle = '#D71112';
      ctx.fillRect(width - 48 - badgeW, badgeY, badgeW, 38);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(badgeText, width - 48 - badgeW / 2, badgeY + 27);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      const fontSize = format === 'square' ? 38 : 42;
      const lineHeight = format === 'square' ? 58 : 64;
      ctx.font = `700 ${fontSize}px Alexandria, sans-serif`;
      const lines = wrapArabicText(ctx, FEATURED_ARTICLE.title, width - 96);
      const startY = badgeY + 86;
      lines.slice(0, 3).forEach((line, i) => {
        ctx.fillText(line, width - 48, startY + i * lineHeight);
      });

      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(48, height - 58, width - 96, 1.5);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '500 20px Alexandria, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('www.alshouranews.com', width - 48, height - 26);
      ctx.textAlign = 'left';
      ctx.fillText('رئيس التحرير: محمود الشويخ', 48, height - 26);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `alshoura-laith-rabah-aldin-${format}.png`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      link.remove();
      onNotify('تم تنزيل بطاقة منشور صحيفة الشورى بصورة واضحة.');
    } catch {
      onNotify('تعذر تصدير الصورة حالياً. يمكنك التقاط لقطة شاشة للبطاقة.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 animate-fade-in no-print overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="بطاقة منشور صحيفة الشورى"
    >
      <div
        className="bg-white rounded-[20px] max-w-xl w-full shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#001F4A] text-white px-5 py-3.5 flex items-center justify-between border-b-[3px] border-[#D71112]">
          <h3 className="text-[15.5px] font-bold">بطاقة منشور صحيفة الشورى</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-full hover:bg-[#D71112] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 bg-[#f2f2f2]">
          <div className="flex items-center justify-center gap-1 p-1 bg-white rounded-full w-fit mx-auto mb-4 shadow-sm">
            <button
              type="button"
              onClick={() => setFormat('portrait')}
              className={`px-4 py-1.5 text-[12.5px] font-semibold rounded-full transition-colors cursor-pointer ${
                format === 'portrait'
                  ? 'bg-[#D71112] text-white'
                  : 'text-[#001F4A] hover:bg-[#f2f2f2]'
              }`}
            >
              طولي (4:5)
            </button>
            <button
              type="button"
              onClick={() => setFormat('square')}
              className={`px-4 py-1.5 text-[12.5px] font-semibold rounded-full transition-colors cursor-pointer ${
                format === 'square'
                  ? 'bg-[#D71112] text-white'
                  : 'text-[#001F4A] hover:bg-[#f2f2f2]'
              }`}
            >
              مربع (1:1)
            </button>
          </div>

          {/* 3-band unobstructed card: White Masthead | Clear Full Photo | Navy Headline */}
          <div
            className={`flex flex-col mx-auto overflow-hidden rounded-[14px] shadow-lg bg-[#001F4A] ${
              format === 'square' ? 'aspect-square max-w-[440px]' : 'aspect-[4/5] max-w-[400px]'
            }`}
          >
            {/* Top White Masthead */}
            <div className="bg-white border-b-[3px] border-[#D71112] px-4 py-2 flex items-center justify-between shrink-0">
              <img
                src="/assets/alshoura/logo-2.png"
                alt="الشورى"
                className="h-[36px] w-auto object-contain"
              />
              <span className="text-[11px] text-[#001F4A] font-semibold">
                {FEATURED_ARTICLE.dateLabel}
              </span>
            </div>

            {/* 100% Unobstructed Sharp Portrait */}
            <div className="flex-1 min-h-0 bg-[#14171c] flex items-center justify-center overflow-hidden">
              <img
                src={FEATURED_ARTICLE.imageUrl}
                alt={FEATURED_ARTICLE.imageCaption}
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Solid Navy Headline Bar */}
            <div className="bg-[#001F4A] border-t-[3px] border-[#D71112] px-4 py-3 text-white text-right shrink-0">
              <div className="inline-flex bg-[#D71112] text-white text-[10.5px] font-bold px-2.5 py-0.5 mb-1.5">
                تكنولوجيا وتحول رقمي
              </div>
              <h4 className="text-[14.5px] sm:text-[15.5px] font-bold leading-[1.4] mb-2">
                {FEATURED_ARTICLE.title}
              </h4>
              <div className="pt-1.5 border-t border-white/20 flex items-center justify-between text-[10px] text-white/85">
                <span>alshouranews.com</span>
                <span>رئيس التحرير: محمود الشويخ</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-white border-t border-[#e5e7eb] flex items-center justify-between gap-3">
          <span className="text-[12px] text-[#555]">
            الصورة واضحة بالكامل بدون أي تغطية
          </span>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={exporting}
            className="h-9 px-5 bg-[#001F4A] hover:bg-[#D71112] disabled:opacity-60 text-white text-[13px] font-semibold rounded-full inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? 'جاري التصدير...' : 'تنزيل PNG'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
