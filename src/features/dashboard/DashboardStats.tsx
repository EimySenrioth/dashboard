import StatCard from '../../components/StatCard';
import { Users, Building2, Ambulance, Shield } from 'lucide-react';

const DashboardStats = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <StatCard title="Total Usuarios" value="1,234" icon={Users} color="bg-blue-500" />
    <StatCard title="Delegaciones" value="48" icon={Building2} color="bg-green-500" />
    <StatCard title="Ambulancias" value="156" icon={Ambulance} color="bg-red-500" />
    <StatCard title="Guardias Activas" value="89" icon={Shield} color="bg-purple-500" />
  </div>
);

export default DashboardStats;
