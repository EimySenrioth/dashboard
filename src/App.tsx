import { useState } from 'react';
import { Home, Users, Building2, Ambulance, Shield, FileText, LogOut, Bell, HelpCircle, User } from 'lucide-react';

// Componente de Tarjeta de Estadísticas
type StatCardProps = {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
};

const StatCard = ({ title, value, icon: Icon, color }: StatCardProps) => (
  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
      </div>
      <div className={`${color} p-4 rounded-full`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
    </div>
  </div>
);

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Usuarios"
              value="1,234"
              icon={Users}
              color="bg-blue-500"
            />
            <StatCard
              title="Delegaciones"
              value="48"
              icon={Building2}
              color="bg-green-500"
            />
            <StatCard
              title="Ambulancias"
              value="156"
              icon={Ambulance}
              color="bg-red-500"
            />
            <StatCard
              title="Guardias Activas"
              value="89"
              icon={Shield}
              color="bg-purple-500"
            />
          </div>

          {/* Secciones Adicionales */}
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

            {/* Resumen de Insumos */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Estado de Insumos</h2>
              <div className="space-y-4">
                {[
                  { name: 'Medicamentos', level: 85, color: 'bg-green-500' },
                  { name: 'Material Quirúrgico', level: 60, color: 'bg-yellow-500' },
                  { name: 'Equipamiento', level: 35, color: 'bg-red-500' },
                  { name: 'Insumos Básicos', level: 90, color: 'bg-green-500' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                      <span className="text-sm font-medium text-gray-700">{item.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${item.color} h-2 rounded-full transition-all`}
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
