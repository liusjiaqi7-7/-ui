import './AssetDashboard.css';

interface AssetDashboardProps {
  capital: number;
  benefit: number;
  referrals: number;
  levelName: string;
  levelProgress: number;
  contribution: number;
}

function formatCurrency(v: number) {
  return v.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function AssetDashboard({
  capital,
  benefit,
  referrals,
  levelName,
  levelProgress,
  contribution,
}: AssetDashboardProps) {
  const [yuan, cent] = formatCurrency(capital).split('.');

  return (
    <section className="asset-card" aria-label="账户总览">
      {/* 顶部光晕 */}
      <span className="asset-card__aura" aria-hidden="true" />
      <span className="asset-card__grid" aria-hidden="true" />

      <div className="asset-card__inner">
        <header className="asset-card__head">
          <div className="asset-card__label-row">
            <span className="asset-card__label">公积资本</span>
            <span className="asset-card__eye" aria-label="切换可见">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                <path
                  d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </span>
          </div>

          <div className="asset-card__amount">
            <span className="asset-card__unit">¥</span>
            <span className="asset-card__yuan num">{yuan}</span>
            <span className="asset-card__cent num">.{cent}</span>
          </div>

          <div className="asset-card__trend">
            <span className="asset-card__trend-item">
              <span className="asset-card__trend-dot" data-tone="cyan" />
              <span className="asset-card__trend-label">本月收益</span>
              <span className="asset-card__trend-num num">+¥286.40</span>
            </span>
            <span className="asset-card__trend-item">
              <span className="asset-card__trend-dot" data-tone="green" />
              <span className="asset-card__trend-label">贡献率</span>
              <span className="asset-card__trend-num num">
                {(contribution * 100).toFixed(1)}%
              </span>
            </span>
          </div>
        </header>

        {/* 金线分隔 */}
        <div className="asset-card__divider" aria-hidden="true" />

        <div className="asset-card__grid-stats">
          <StatCell
            title="福利余额"
            valueNode={
              <>
                <span className="stat-cell__unit">¥</span>
                <span className="num">{formatCurrency(benefit)}</span>
              </>
            }
            tone="gold"
          />
          <StatCell
            title="推荐人数"
            valueNode={<span className="num">{referrals}</span>}
            suffix="人"
            tone="cyan"
          />
          <StatCell
            title="等级"
            valueNode={<span>{levelName}</span>}
            tone="purple"
            progress={levelProgress}
          />
        </div>
      </div>
    </section>
  );
}

interface StatCellProps {
  title: string;
  valueNode: React.ReactNode;
  suffix?: string;
  tone: 'gold' | 'cyan' | 'purple';
  progress?: number;
}

function StatCell({ title, valueNode, suffix, tone, progress }: StatCellProps) {
  return (
    <div className="stat-cell" data-tone={tone}>
      <div className="stat-cell__title">{title}</div>
      <div className="stat-cell__value">
        {valueNode}
        {suffix && <span className="stat-cell__suffix">{suffix}</span>}
      </div>
      {typeof progress === 'number' && (
        <div className="stat-cell__bar" aria-hidden="true">
          <span
            className="stat-cell__bar-fill"
            style={{ width: `${Math.min(100, progress * 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
