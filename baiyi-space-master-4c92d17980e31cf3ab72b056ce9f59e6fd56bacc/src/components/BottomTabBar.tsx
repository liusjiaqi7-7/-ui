import { useState } from 'react';
import './BottomTabBar.css';

type TabKey = 'home' | 'product' | 'industry' | 'me';

interface TabDef {
  key: TabKey;
  label: string;
  hint?: string;
  Icon: React.FC<{ active: boolean }>;
}

const HomeIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
    <path
      d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8z"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinejoin="round"
    />
  </svg>
);

const ProductIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
    <path
      d="M5 8h14l-1 11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 8z"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinejoin="round"
    />
    <path
      d="M9 8V6a3 3 0 0 1 6 0v2"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinecap="round"
    />
  </svg>
);

const IndustryIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
    <path
      d="M4 20V9l8-5 8 5v11"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinejoin="round"
    />
    <path
      d="M9 20v-6h6v6"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinejoin="round"
    />
  </svg>
);

const MeIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
    <circle
      cx="12"
      cy="8"
      r="4"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
    />
    <path
      d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"
      stroke="currentColor"
      strokeWidth={active ? 1.8 : 1.4}
      strokeLinecap="round"
    />
  </svg>
);

const TABS: TabDef[] = [
  { key: 'home', label: '首页', Icon: HomeIcon },
  { key: 'product', label: '产品', Icon: ProductIcon },
  { key: 'industry', label: '产业', hint: '预告', Icon: IndustryIcon },
  { key: 'me', label: '我的', Icon: MeIcon },
];

export default function BottomTabBar() {
  const [active, setActive] = useState<TabKey>('home');
  return (
    <nav className="tabbar" aria-label="主导航">
      <div className="tabbar__inner">
        {TABS.map((t) => {
          const isActive = active === t.key;
          const Icon = t.Icon;
          return (
            <button
              key={t.key}
              className={`tab${isActive ? ' tab--active' : ''}`}
              onClick={() => setActive(t.key)}
              type="button"
            >
              <span className="tab__icon">
                <Icon active={isActive} />
              </span>
              <span className="tab__label">
                {t.label}
                {t.hint && <em className="tab__hint">{t.hint}</em>}
              </span>
              {isActive && <span className="tab__glow" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <span className="tabbar__handle" aria-hidden="true" />
    </nav>
  );
}
