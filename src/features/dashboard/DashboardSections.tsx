import { Users } from 'lucide-react';
import DashboardSupplies from './DashboardSupplies';

const DashboardSections = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {/* Actividad Reciente */}
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Actividad Reciente</h2>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">Nuevo usuario registrado</p>
              <p className="text-sm text-gray-500">Hace {i} hora(s)</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <DashboardSupplies />
  </div>
);

export default DashboardSections;
