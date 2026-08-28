import './Recommend.css';

interface Product {
  id: string;
  name: string;
  vendor: string;
  origin: string;
  contribution: number;
  level: 'L1' | 'L2' | 'L3';
  master?: string;
  hue: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '云溪茶山 · 明前龙井',
    vendor: '云溪茶业',
    origin: '浙江 · 西湖',
    contribution: 12,
    level: 'L3',
    master: '陈山长',
    hue: 'linear-gradient(160deg,#2b3a2f,#101815)',
  },
  {
    id: 'p2',
    name: '一域康 · 冷榨亚麻籽油',
    vendor: '一域康食品',
    origin: '内蒙 · 呼伦贝尔',
    contribution: 9.4,
    level: 'L2',
    master: '哈斯',
    hue: 'linear-gradient(160deg,#3a331a,#1c1a10)',
  },
  {
    id: 'p3',
    name: '百川米业 · 稻花香2号',
    vendor: '百川米业',
    origin: '黑龙江 · 五常',
    contribution: 8.2,
    level: 'L1',
    hue: 'linear-gradient(160deg,#22303f,#0f151d)',
  },
];

const LEVEL_TONE: Record<Product['level'], string> = {
  L1: 'cyan',
  L2: 'green',
  L3: 'gold',
};

export default function Recommend() {
  return (
    <section className="rec" aria-label="AI 推荐">
      <div className="rec__head">
        <h2 className="rec__title">AI 甄选 · 为你</h2>
        <span className="rec__sub">基于你的溯源偏好与消费轨迹</span>
      </div>

      <div className="rec__row">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const tone = LEVEL_TONE[p.level];
  return (
    <article className={`prod prod--${tone}`}>
      <div className="prod__thumb" style={{ background: p.hue }}>
        <span className={`prod__level prod__level--${tone}`}>{p.level}</span>
        <span className="prod__seal" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
            <path
              d="M4 10l2 2 4-6M14 10l2 2 4-6M9 20l3-4 3 4"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className="prod__topline" aria-hidden="true" />

      <div className="prod__meta">
        <div className="prod__name" title={p.name}>
          {p.name}
        </div>
        <div className="prod__vendor">
          {p.vendor} · {p.origin}
        </div>

        <div className="prod__row">
          <div className="prod__contribution">
            <span className="prod__contribution-label">福利贡献率</span>
            <span className="prod__contribution-num num">{p.contribution}%</span>
          </div>
        </div>

        {p.master && (
          <div className="prod__master">
            <span className="prod__master-hint">主理人背书</span>
            <span className="prod__master-name">✎ {p.master}</span>
          </div>
        )}
      </div>
    </article>
  );
}
