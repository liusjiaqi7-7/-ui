import './HallGates.css';

type Hall = 'member' | 'product' | 'industry';

interface HallCfg {
  key: Hall;
  title: string;
  subtitle: string;
  tone: string;
  cta: string;
  preview: string;
  badge?: string;
}

const HALLS: HallCfg[] = [
  {
    key: 'member',
    title: '会员客厅',
    subtitle: '资产 · 权益 · 成长',
    tone: 'warm',
    cta: '进入客厅',
    preview: '你的账本，正在被看见',
  },
  {
    key: 'product',
    title: '产品大厅',
    subtitle: '数字身份 · 溯源可信',
    tone: 'bright',
    cta: '走进商场',
    preview: 'AI 甄选 · 12% 平均福利率',
  },
  {
    key: 'industry',
    title: '产业大厅',
    subtitle: '主理人 · 项目 · 合伙',
    tone: 'cold',
    cta: '预约候补',
    preview: '门半开，光正透过来',
    badge: '预告',
  },
];

export default function HallGates() {
  return (
    <section className="halls" aria-label="三厅入口">
      <div className="halls__header">
        <div className="halls__title-row">
          <span className="halls__title">三厅入口</span>
          <span className="halls__sub">百从一变，一生三厅</span>
        </div>
        <ThreeFork />
      </div>

      <div className="halls__list">
        {HALLS.map((h) => (
          <HallGate key={h.key} cfg={h} />
        ))}
      </div>
    </section>
  );
}

function HallGate({ cfg }: { cfg: HallCfg }) {
  return (
    <button className={`hall hall--${cfg.tone}`} type="button" aria-label={cfg.title}>
      {/* 门内景 */}
      <div className="hall__scene" aria-hidden="true">
        <span className="hall__scene-glow" />
        {cfg.key === 'industry' && <span className="hall__mist" />}
      </div>

      {/* 门框 */}
      <div className="hall__frame" aria-hidden="true">
        {/* 左右门扇 */}
        <div className="hall__leaf hall__leaf--left" />
        <div className="hall__leaf hall__leaf--right" />
        {/* 门缝金光 */}
        <div className="hall__seam" />
      </div>

      {/* 文字信息 */}
      <div className="hall__info">
        <div className="hall__info-top">
          <span className="hall__name">{cfg.title}</span>
          {cfg.badge && <span className="hall__badge">{cfg.badge}</span>}
        </div>
        <span className="hall__sub">{cfg.subtitle}</span>
        <span className="hall__preview">「 {cfg.preview} 」</span>
      </div>

      <div className="hall__cta">
        <span>{cfg.cta}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </button>
  );
}

function ThreeFork() {
  return (
    <svg
      viewBox="0 0 120 24"
      className="halls__fork"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fork-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B08533" stopOpacity="0" />
          <stop offset="50%" stopColor="#B08533" />
          <stop offset="100%" stopColor="#8F6A24" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 12 L48 12 M48 12 L108 3 M48 12 L108 12 M48 12 L108 21"
        stroke="url(#fork-gold)"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="48" cy="12" r="1.8" fill="#B08533" />
    </svg>
  );
}
