import './RecentActivity.css';

interface Activity {
  id: string;
  time: string;
  title: string;
  desc: string;
  amount: string;
  tone: 'gold' | 'cyan' | 'green' | 'neutral';
  sign: '+' | '-' | '';
}

const RECENT: Activity[] = [
  {
    id: '1',
    time: '刚刚',
    title: '推荐福利到账',
    desc: '来自「云溪茶山 · 明前龙井」订单',
    amount: '¥42.60',
    tone: 'gold',
    sign: '+',
  },
  {
    id: '2',
    time: '2 小时前',
    title: '公积资本入账',
    desc: '本月贡献率 12.4%',
    amount: '¥286.40',
    tone: 'gold',
    sign: '+',
  },
  {
    id: '3',
    time: '昨天',
    title: '福利抵扣支付',
    desc: '「一域康 · 亚麻籽油」订单核销',
    amount: '¥58.00',
    tone: 'neutral',
    sign: '-',
  },
  {
    id: '4',
    time: '3 天前',
    title: '等级进度更新',
    desc: '距离「消费主理人」还差 32 分',
    amount: '68%',
    tone: 'cyan',
    sign: '',
  },
];

export default function RecentActivity() {
  return (
    <section className="recent" aria-label="近期动态">
      <div className="recent__head">
        <h2 className="recent__title">近期动态</h2>
        <button className="recent__more" type="button">
          全部
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <ul className="recent__list">
        {RECENT.map((a) => (
          <li key={a.id} className="recent__item">
            <span className={`recent__dot recent__dot--${a.tone}`} aria-hidden="true" />
            <div className="recent__body">
              <div className="recent__row">
                <span className="recent__t">{a.title}</span>
                <span
                  className={`recent__amount recent__amount--${a.tone} num`}
                >
                  {a.sign}
                  {a.amount}
                </span>
              </div>
              <div className="recent__row recent__row--sub">
                <span className="recent__d">{a.desc}</span>
                <span className="recent__time">{a.time}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
