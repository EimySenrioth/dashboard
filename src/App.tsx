import { useState } from 'react';
import { Home, Users, Building2, Ambulance, Shield, FileText, LogOut, Bell, HelpCircle, User } from 'lucide-react';
import GuardsStats from './features/dashboard/GuardsStats';
import DelegationStats from './features/dashboard/DelegationStats';
import DashboardStats from './features/dashboard/DashboardStats';


// Componente de Navegación Lateral
type SidebarProps = {
  activeItem: string;
  setActiveItem: (item: string) => void;
};

const Sidebar = ({ activeItem, setActiveItem }: SidebarProps) => {
  const menuItems = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'usuarios', label: 'Usuarios', icon: Users },
    { id: 'delegaciones', label: 'Delegaciones', icon: Building2 },
    { id: 'ambulancias', label: 'Ambulancias', icon: Ambulance },
    { id: 'guardias', label: 'Guardias', icon: Shield },
    { id: 'insumos', label: 'Insumos', icon: FileText },
  ];

  return (
    <div className="w-64 bg-white h-screen shadow-lg flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b">
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-white rounded-full flex items-center justify-center">
              <div className="w-8 h-2 bg-white"></div>
              <div className="w-2 h-8 bg-white absolute"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Menú de navegación */}
      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              activeItem === item.id
                ? 'bg-red-50 text-red-600'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Cerrar sesión */}
      <div className="p-4 border-t">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Cerrar sesión</span>
        </button>
      </div>
    </div>
  );
};

// Componente Principal del Dashboard
const Dashboard = () => {
  const [activeItem, setActiveItem] = useState('inicio');

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      
      {/* Contenido Principal */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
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

        {/* Contenido del Dashboard */}
        <main className="p-8">
          {/* Tarjetas de Estadísticas */}
          <DashboardStats />

          {/* Secciones Adicionales actualizadas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GuardsStats />
            <DelegationStats />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
