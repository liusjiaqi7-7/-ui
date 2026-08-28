import './BrandMark.css';

interface BrandMarkProps {
  size?: number;
}

export default function BrandMark({ size = 36 }: BrandMarkProps) {
  return (
    <div
      className="brand-mark"
      style={{ width: size, height: size }}
      aria-label="百一SPACE"
    >
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id="bm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F1330" />
            <stop offset="100%" stopColor="#1E2657" />
          </linearGradient>
          <linearGradient id="bm-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7F5FF" />
            <stop offset="100%" stopColor="#B7BEE0" />
          </linearGradient>
          <linearGradient id="bm-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F1330" />
            <stop offset="100%" stopColor="#1E2657" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="64" height="64" rx="14" fill="url(#bm-bg)" />
        <path
          d="M18 12h18c7 0 12 4.2 12 10.2 0 4.4-2.6 7.8-6.6 9.2 5 1.3 8.1 5 8.1 10.2 0 6.2-5 10.4-12.4 10.4H18V12z"
          fill="url(#bm-fill)"
        />
        <path
          d="M27 20v9.4h9c3.2 0 5.3-1.9 5.3-4.7S39.2 20 36 20h-9zm0 15.6V44h9.6c3.5 0 5.8-1.6 5.8-4.5s-2.3-4.9-5.8-4.9H27z"
          fill="url(#bm-inner)"
        />
      </svg>
    </div>
  );
}
