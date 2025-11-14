import React from 'react';
import { Building2, Ambulance, MapPin } from 'lucide-react';

export const DelegationStats: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Delegaciones</h2>
        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          1 Activas
        </div>
      </div>

      {/* Mini estadísticas */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <Building2 className="w-5 h-5 text-blue-600 mx-auto mb-1" />
          <p className="text-2xl font-bold text-blue-900">1</p>
          <p className="text-xs text-blue-600">Delegaciones</p>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <Ambulance className="w-5 h-5 text-red-600 mx-auto mb-1" />
          <p className="text-2xl font-bold text-red-900">2</p>
          <p className="text-xs text-red-600">Ambulancias</p>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <MapPin className="w-5 h-5 text-green-600 mx-auto mb-1" />
          <p className="text-2xl font-bold text-green-900">1</p>
          <p className="text-xs text-green-600">Estados</p>
        </div>
      </div>

      {/* Lista de delegaciones */}
      <div className="space-y-3">
        <div className="p-4 bg-linear-to-r from-blue-50 to-white hover:from-blue-100 hover:to-blue-50 rounded-lg transition-all border border-blue-200">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
          <p className="font-bold text-gray-800">Delegación Ameca, Jalisco</p>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
            <MapPin className="w-3 h-3" />
            <span>Jalisco</span>
          </div>
              </div>
            </div>
          </div>
          
          {/* Ambulancias de la delegación */}
          <div className="ml-15 space-y-2">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center gap-2">
          <Ambulance className="w-4 h-4 text-red-500" />
          <div>
            <p className="text-sm font-semibold text-gray-700">Toyota Corolla</p>
            <p className="text-xs text-gray-500">Placa: 1234dfde23</p>
          </div>
              </div>
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>

            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center gap-2">
          <Ambulance className="w-4 h-4 text-red-500" />
          <div>
            <p className="text-sm font-semibold text-gray-700">Toyota Corolla</p>
            <p className="text-xs text-gray-500">Placa: 1234dfde23</p>
          </div>
              </div>
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
          </div>

          {/* Contador de ambulancias */}
          <div className="mt-3 ml-15 flex items-center gap-2 text-sm">
            <div className="flex-1 bg-blue-100 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
            <span className="text-xs font-semibold text-blue-700">2 ambulancias</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DelegationStats;
