interface SocialIconsProps {
  size?: 'xs' | 'sm' | 'md';
  nowrap?: boolean;
}

const ITEMS = [
  {
    label: 'فيسبوك',
    href: 'https://www.facebook.com/ShouraNews',
    cls: 'shoura-social-fb',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[56%] h-[56%] fill-white" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4z" />
      </svg>
    ),
  },
  {
    label: 'تويتر إكس',
    href: 'https://twitter.com/ShouraNews',
    cls: 'shoura-social-x',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[52%] h-[52%] fill-white" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'يوتيوب',
    href: 'https://youtube.com/@shouranews?feature',
    cls: 'shoura-social-yt',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[58%] h-[58%] fill-white" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
  {
    label: 'إنستغرام',
    href: 'https://www.instagram.com/alshoura_news',
    cls: 'shoura-social-ig',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[56%] h-[56%] fill-white" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.7 3.7 0 0 1-1.4-.9 3.7 3.7 0 0 1-.9-1.4c-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1m0-2.2C8.7 0 8.3 0 7 .1 5.7.1 4.8.3 4 .6c-.8.3-1.5.7-2.2 1.4A6 6 0 0 0 .6 4.2C.3 5 .1 5.9.1 7.2 0 8.5 0 8.9 0 12.2s0 3.7.1 5c.1 1.3.2 2.2.5 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .5 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.2-.2 3-.5a6 6 0 0 0 2.2-1.4c.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.5-3 .1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.2-2.2-.5-3a6 6 0 0 0-1.4-2.2A6 6 0 0 0 19.8.6c-.8-.3-1.7-.5-3-.5C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
      </svg>
    ),
  },
  {
    label: 'نبض',
    href: 'https://nabd.com/source/1453-7f6f3b/%D8%B5%D8%AD%D9%8A%D9%81%D8%A9+%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89',
    cls: 'shoura-social-nbd',
    icon: <span className="text-[9.5px] font-bold text-white leading-none">نبض</span>,
  },
  {
    label: 'واتساب',
    href: 'https://whatsapp.com/channel/0029Vap1z6R8Pgs8zGLnFz0T',
    cls: 'shoura-social-wa',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[58%] h-[58%] fill-white" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    ),
  },
  {
    label: 'تيك توك',
    href: 'https://www.tiktok.com/@alshoura_egypt',
    cls: 'shoura-social-tt',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[54%] h-[54%] fill-white" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    label: 'تيليجرام',
    href: 'https://t.me/ELSHOURAEgypt',
    cls: 'shoura-social-tg',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[56%] h-[56%] fill-white" aria-hidden="true">
        <path d="M21.9 4.3c.3-1.3-.8-2.3-2-1.8L2.8 9.2c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 10.2-6.4c.5-.3 1 .4.5.8l-8.2 7.5-.3 4.2c.4 0 .7-.2 1-.4l2.4-2.3 4.9 3.6c.9.5 1.6.2 1.8-.8l2.3-15.1z" />
      </svg>
    ),
  },
  {
    label: 'لينكدإن',
    href: 'https://www.linkedin.com/in/%D8%AC%D8%B1%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89-elshoura-news-7729742a6/',
    cls: 'shoura-social-in',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[52%] h-[52%] fill-white" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9z" />
      </svg>
    ),
  },
  {
    label: 'بينتريست',
    href: 'https://www.pinterest.com/shouranews/',
    cls: 'shoura-social-pt',
    icon: (
      <svg viewBox="0 0 384 512" className="w-[46%] h-[54%] fill-white" aria-hidden="true">
        <path d="M204 6.5C101.4 6.5 0 74.9 0 185.6C0 256 39.6 296 63.6 296c9.9 0 15.6-27.6 15.6-35.4c0-9.3-23.7-29.1-23.7-67.8c0-80.4 61.2-137.4 140.4-137.4c68.1 0 118.5 38.7 118.5 109.8c0 53.1-21.3 152.7-90.3 152.7c-24.9 0-46.2-18-46.2-43.8c0-37.8 26.4-74.4 26.4-113.4c0-66.2-93.9-54.2-93.9 25.8c0 16.8 2.1 35.4 9.6 50.7c-13.8 59.4-42 147.9-42 209.1c0 18.9 2.7 37.5 4.5 56.4c3.4 3.8 1.7 3.4 6.9 1.5c50.4-69 48.6-82.5 71.4-172.8c12.3 23.4 44.1 36 69.3 36c106.2 0 153.9-103.5 153.9-196.8C384 71.3 298.2 6.5 204 6.5" />
      </svg>
    ),
  },
];

export function SocialIcons({ size = 'md', nowrap = false }: SocialIconsProps) {
  const sizeClass =
    size === 'xs'
      ? 'w-[22px] h-[22px] sm:w-[27px] sm:h-[27px]'
      : size === 'sm'
        ? 'w-[28px] h-[28px]'
        : 'w-[30px] h-[30px]';
  return (
    <div
      className={`flex items-center justify-center ${
        nowrap ? 'flex-nowrap gap-1 sm:gap-1.5' : 'flex-wrap gap-1.5'
      }`}
    >
      {ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener nofollow"
          title={`تابع الشورى على ${item.label}`}
          aria-label={item.label}
          className={`${sizeClass} ${item.cls} rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 hover:!bg-[#D71112] shrink-0`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
