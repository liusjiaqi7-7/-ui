import './GrowthPath.css';

const LEVELS = [
  { name: '普通会员', reached: true },
  { name: '消费主理人', reached: false, current: true },
  { name: '产业主理人', reached: false },
  { name: '合伙人', reached: false },
  { name: '城市合作商', reached: false },
];

export default function GrowthPath() {
  return (
    <section className="growth" aria-label="成长路径">
      <div className="growth__head">
        <div>
          <h2 className="growth__title">成长路径</h2>
          <span className="growth__sub">
            距离下一个身份 · 消费 <b className="num">¥1,860</b>
          </span>
        </div>
        <button type="button" className="growth__more">
          查看权益
        </button>
      </div>

      <div className="growth__stage">
        {/* 螺旋金线 */}
        <svg
          className="growth__spiral"
          viewBox="0 0 320 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="grow-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B08533" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#B08533" stopOpacity="1" />
              <stop offset="100%" stopColor="#8F6A24" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            d="M4 70 Q40 70 60 46 T120 22 T190 40 T260 20 T316 30"
            stroke="url(#grow-gold)"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M4 82 Q40 82 60 58 T120 34 T190 52 T260 32 T316 42"
            stroke="rgba(176,133,51,0.28)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="2 4"
            strokeLinecap="round"
          />
          {/* 光点 */}
          <circle cx="60" cy="46" r="2.2" fill="#B08533">
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>

        {/* 节点 */}
        <ol className="growth__nodes">
          {LEVELS.map((lv, i) => (
            <li
              key={lv.name}
              className={`growth__node${lv.reached ? ' is-reached' : ''}${lv.current ? ' is-current' : ''}`}
              style={{ left: `${(i / (LEVELS.length - 1)) * 100}%` }}
            >
              <span className="growth__node-dot" aria-hidden="true" />
              <span className="growth__node-name">{lv.name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
