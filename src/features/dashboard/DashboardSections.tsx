import GuardsStats from './GuardsStats';
import DelegationStats from './DelegationStats';

const DashboardSections = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <GuardsStats />
    <DelegationStats />
  </div>
);

export default DashboardSections;
