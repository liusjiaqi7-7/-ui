import TopBar from '../components/TopBar';
import AssetDashboard from '../components/AssetDashboard';
import ValueFlow from '../components/ValueFlow';
import HallGates from '../components/HallGates';
import GrowthPath from '../components/GrowthPath';
import Recommend from '../components/Recommend';
import RecentActivity from '../components/RecentActivity';
import BottomTabBar from '../components/BottomTabBar';
import './MemberHome.css';

export default function MemberHome() {
  return (
    <>
      <div className="starfield" aria-hidden="true" />

      <div className="app-shell">
        <TopBar benefitBalance={1268.4} unread={3} />

        <AssetDashboard
          capital={38620.86}
          benefit={1268.4}
          referrals={24}
          levelName="见习"
          levelProgress={0.68}
          contribution={0.124}
        />

        <ValueFlow />

        <HallGates />

        <GrowthPath />

        <Recommend />

        <RecentActivity />

        <div className="foot-mark">
          <div className="foot-mark__line" aria-hidden="true" />
          <span className="foot-mark__text">百由一生 · 数定天下</span>
          <div className="foot-mark__line" aria-hidden="true" />
        </div>
      </div>

      <BottomTabBar />
    </>
  );
}
