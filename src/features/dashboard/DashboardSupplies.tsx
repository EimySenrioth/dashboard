const DashboardSupplies = () => (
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
);

export default DashboardSupplies;
