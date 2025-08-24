import React from 'react';
import { 
  Building2, 
  Plus, 
  Globe, 
  Mail, 
  MapPin,
  Calendar,
  TrendingUp,
  Users,
  Eye
} from 'lucide-react';

interface Client {
  id: string;
  name: string;
  domain: string;
  industry: string;
  country: string;
  logo: string;
  contactEmail: string;
  isActive: boolean;
  createdAt: Date;
  lastReportDate?: Date;
  totalReports?: number;
}

interface ClientListProps {
  clients: Client[];
  onSelectClient: (client: Client) => void;
  onCreateClient: () => void;
}

export const ClientList: React.FC<ClientListProps> = ({ 
  clients, 
  onSelectClient, 
  onCreateClient 
}) => {
  const getCountryFlag = (country: string) => {
    switch (country) {
      case 'España': return '🇪🇸';
      case 'Argentina': return '🇦🇷';
      case 'Chile': return '🇨🇱';
      case 'México': return '🇲🇽';
      case 'Colombia': return '🇨🇴';
      case 'Perú': return '🇵🇪';
      case 'Francia': return '🇫🇷';
      case 'Andorra': return '🇦🇩';
      case 'Suiza': return '🇨🇭';
      default: return '🌍';
    }
  };

  if (clients.length === 0) {
    return (
      <div className="p-6">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Building2 className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Bienvenido a SEO Reports!</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Para comenzar, crea la ficha de tu primer cliente. Luego podrás importar 
            sus datos SEO y generar reportes profesionales cada mes.
          </p>
          <button 
            onClick={onCreateClient}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg transform hover:scale-105 transition-all mx-auto"
          >
            <Plus className="h-5 w-5" />
            Crear Primer Cliente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Clientes</h1>
          <p className="text-gray-600">Administra tus clientes y sus reportes SEO</p>
        </div>
        <button 
          onClick={onCreateClient}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Nuevo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map(client => (
          <div 
            key={client.id}
            onClick={() => onSelectClient(client)}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                />
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {client.name}
                  </h3>
                  <p className="text-sm text-gray-600">{client.industry}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg">{getCountryFlag(client.country)}</span>
                <div className={`w-3 h-3 rounded-full ${client.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>{client.domain}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{client.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Creado: {client.createdAt.toLocaleDateString()}</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">{client.totalReports || 0}</div>
                <div className="text-xs text-gray-500">Reportes</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">
                  {client.lastReportDate ? client.lastReportDate.toLocaleDateString().split('/')[1] : '-'}
                </div>
                <div className="text-xs text-gray-500">Último mes</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">
                  {client.isActive ? 'Activo' : 'Inactivo'}
                </div>
                <div className="text-xs text-gray-500">Estado</div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <button className="w-full text-center text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:bg-blue-50 py-2 rounded-lg transition-colors">
                Ver Dashboard →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};