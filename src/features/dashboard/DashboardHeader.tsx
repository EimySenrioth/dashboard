import { Bell, HelpCircle, User } from 'lucide-react';

const DashboardHeader = () => (
  <header className="bg-white shadow-sm">
    <div className="flex items-center justify-between px-8 py-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen general</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-6 h-6 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <HelpCircle className="w-6 h-6 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <User className="w-6 h-6 text-gray-600" />
        </button>
      </div>
    </div>
  </header>

);

export default DashboardHeader;
