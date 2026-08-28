import './ValueFlow.css';

interface FlowItem {
  city: string;
  action: string;
  metricLabel: string;
  metricValue: string;
  tone: 'gold' | 'cyan' | 'green';
}

const FLOW: FlowItem[] = [
  {
    city: '上海',
    action: '会员消费产生福利',
    metricLabel: '推荐人获得',
    metricValue: '¥7.20',
    tone: 'gold',
  },
  {
    city: '杭州',
    action: '主理人完成项目',
    metricLabel: '确值积分',
    metricValue: '+120',
    tone: 'cyan',
  },
  {
    city: '深圳',
    action: '新产品完成 L2 溯源',
    metricLabel: '福利贡献率',
    metricValue: '12%',
    tone: 'green',
  },
  {
    city: '成都',
    action: '公积资本入账',
    metricLabel: '新增',
    metricValue: '+¥28.80',
    tone: 'gold',
  },
  {
    city: '北京',
    action: '会员等级升级',
    metricLabel: '进度',
    metricValue: '68%',
    tone: 'cyan',
  },
  {
    city: '苏州',
    action: '合伙人分润到账',
    metricLabel: '公积',
    metricValue: '+¥462.00',
    tone: 'gold',
  },
];

export default function ValueFlow() {
  const items = [...FLOW, ...FLOW];
  return (
    <section className="value-flow" aria-label="价值流">
      <div className="value-flow__tag">
        <span className="value-flow__pulse" aria-hidden="true" />
        <span>价值流 · LIVE</span>
      </div>
      <div className="value-flow__viewport">
        <div className="value-flow__track">
          {items.map((it, i) => (
            <FlowChip key={i} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlowChip({ item }: { item: FlowItem }) {
  return (
    <span className="flow-chip" data-tone={item.tone}>
      <span className="flow-chip__city">{item.city}</span>
      <span className="flow-chip__dot">·</span>
      <span className="flow-chip__action">{item.action}</span>
      <span className="flow-chip__arrow">→</span>
      <span className="flow-chip__metric">
        {item.metricLabel} <b className="num">{item.metricValue}</b>
      </span>
    </span>
  );
}
