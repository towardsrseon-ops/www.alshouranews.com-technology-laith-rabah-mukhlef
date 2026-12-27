import { useState } from 'react';

interface ShouraLogoProps {
  variant?: 'default' | 'light' | 'compact';
  className?: string;
}

export function ShouraLogo({ variant = 'default', className = '' }: ShouraLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass =
    variant === 'compact'
      ? 'h-[40px]'
      : variant === 'light'
        ? 'h-[60px]'
        : 'h-[78px] sm:h-[96px] lg:h-[112px]';

  if (imgFailed) {
    return (
      <span
        className={`font-serif font-bold whitespace-nowrap select-none ${
          variant === 'compact' ? 'text-2xl' : 'text-4xl'
        } ${variant === 'light' ? 'text-white' : 'text-[#001F4A]'} ${className}`}
      >
        الشورى
      </span>
    );
  }

  return (
    <img
      src="/assets/alshoura/logo-2.png"
      alt="الشورى"
      onError={() => setImgFailed(true)}
      className={`w-auto object-contain select-none ${heightClass} ${
        variant === 'light' ? 'bg-white rounded-md px-3 py-1.5' : ''
      } ${className}`}
    />
  );
}
