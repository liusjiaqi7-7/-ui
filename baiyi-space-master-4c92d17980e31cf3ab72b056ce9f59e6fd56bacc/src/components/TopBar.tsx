import BrandMark from './BrandMark';
import './TopBar.css';

interface TopBarProps {
  benefitBalance: number;
  unread?: number;
}

export default function TopBar({ benefitBalance, unread = 3 }: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="top-bar__brand">
        <BrandMark size={38} />
        <div className="top-bar__title">
          <span className="top-bar__name">百一SPACE</span>
          <span className="top-bar__slogan">百由一生 · 数定天下</span>
        </div>
      </div>

      <div className="top-bar__actions">
        <button className="top-bar__pill" aria-label="福利余额">
          <span className="top-bar__pill-label">福利</span>
          <span className="top-bar__pill-num num">
            ¥
            {benefitBalance.toLocaleString('zh-CN', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </button>

        <button className="top-bar__icon" aria-label="消息">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path
              d="M6 8a6 6 0 1 1 12 0v3.6l1.2 3.4H4.8L6 11.6V8z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M10 18a2 2 0 1 0 4 0"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          {unread > 0 && <span className="top-bar__badge">{unread}</span>}
        </button>
      </div>
    </header>
  );
}
