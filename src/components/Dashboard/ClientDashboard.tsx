import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  MousePointer, 
  Eye, 
  Target,
  ArrowUp,
  ArrowDown,
  Minus,
  DollarSign,
  Zap,
  Globe2,
  Award,
  Calendar,
  Download,
  BarChart3,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

export const ClientDashboard: React.FC = () => {
  const { selectedPeriod, seoData } = useApp();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Get client data based on user's client ID
  const clientData = user?.clientId ? seoData[user.clientId] : null;
  const ga4Data = clientData?.ga4Data;
  const monthlySummary = clientData?.monthlySummary;
  const keywords = clientData?.keywords || [];
  const workPlan = clientData?.workPlan || [];

  // Calculate KPIs for client view
  const kpis = clientData ? [
    {
      name: 'Sesiones Totales',
      value: ga4Data?.sessions.toLocaleString() || '0',
      change: Math.round(monthlySummary?.sessionsGrowth || 0),
      status: (ga4Data?.sessions || 0) >= 15000 ? 'good' : (ga4Data?.sessions || 0) >= 8000 ? 'warning' : 'critical',
      icon: MousePointer,
      description: 'Visitas totales a tu sitio web'
    },
    {
      name: 'Usuarios Únicos',
      value: ga4Data?.users.toLocaleString() || '0',
      change: Math.round((monthlySummary?.sessionsGrowth || 0) * 0.8),
      status: (ga4Data?.users || 0) >= 10000 ? 'good' : (ga4Data?.users || 0) >= 5000 ? 'warning' : 'critical',
      icon: Users,
      description: 'Personas diferentes que visitaron tu web'
    },
    {
      name: 'Conversiones',
      value: ga4Data?.conversions.toLocaleString() || '0',
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.6),
      status: (ga4Data?.conversions || 0) >= 100 ? 'good' : (ga4Data?.conversions || 0) >= 50 ? 'warning' : 'critical',
      icon: Target,
      description: 'Objetivos completados (compras, contactos, etc.)'
    },
    {
      name: 'Visibilidad SEO',
      value: `${monthlySummary?.visibilityScore || 0}%`,
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.3),
      status: (monthlySummary?.visibilityScore || 0) >= 70 ? 'good' : (monthlySummary?.visibilityScore || 0) >= 50 ? 'warning' : 'critical',
      icon: Eye,
      description: 'Porcentaje de keywords en primera página'
    },
    {
      name: 'Leads Generados',
      value: ga4Data?.leads.toLocaleString() || '0',
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.4),
      status: (ga4Data?.leads || 0) >= 50 ? 'good' : (ga4Data?.leads || 0) >= 25 ? 'warning' : 'critical',
      icon: Zap,
      description: 'Formularios completados y contactos'
    },
    {
      name: 'Revenue Estimado',
      value: `€${ga4Data?.revenue?.toLocaleString() || '0'}`,
      change: Math.round(monthlySummary?.organicGrowth || 0),
      status: (ga4Data?.revenue || 0) >= 30000 ? 'good' : (ga4Data?.revenue || 0) >= 15000 ? 'warning' : 'critical',
      icon: DollarSign,
      description: 'Ingresos estimados del tráfico orgánico'
    }
  ] : [];

  const getStatusColor = (status: string) => {
    if (status === 'good') return 'text-green-600';
    if (status === 'warning') return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBg = (status: string) => {
    if (status === 'good') return 'bg-green-50 border-green-200';
    if (status === 'warning') return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <ArrowUp className="h-4 w-4" />;
    if (change < 0) return <ArrowDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: BarChart3 },
    { id: 'keywords', name: 'Keywords', icon: Search },
    { id: 'traffic', name: 'Tráfico', icon: TrendingUp },
    { id: 'tasks', name: 'Tareas SEO', icon: Target }
  ];

  // Empty state for clients without data
  if (!clientData) {
    return (
      <div className="p-6">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Bienvenido a tu Dashboard SEO!</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Tu agencia SEO está preparando tu primer reporte mensual. 
            Una vez que esté listo, verás aquí todas tus métricas y evolución.
          </p>
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 max-w-md mx-auto">
            <h3 className="font-semibold text-blue-800 mb-2">📧 ¿Cuándo veré mis datos?</h3>
            <p className="text-sm text-blue-700">
              Tu manager SEO subirá tu primer reporte en los próximos días. 
              Recibirás un email cuando esté disponible.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          
          return (
            <div
              key={kpi.name}
              className={`p-6 rounded-xl border-2 transition-all hover:shadow-lg ${getStatusBg(kpi.status)}`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`h-8 w-8 ${getStatusColor(kpi.status)}`} />
                <div className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(kpi.status)}`}>
                  {getChangeIcon(kpi.change)}
                  {Math.abs(kpi.change)}%
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-sm font-medium text-gray-700">{kpi.name}</p>
                <p className="text-xs text-gray-500">{kpi.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Monthly Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">📊 Resumen del Mes - {selectedPeriod}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{monthlySummary?.top3Keywords || 0}</div>
            <div className="text-sm text-gray-600">Keywords Top 3</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{monthlySummary?.top10Keywords || 0}</div>
            <div className="text-sm text-gray-600">Keywords Top 10</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{monthlySummary?.visibilityScore || 0}%</div>
            <div className="text-sm text-gray-600">Visibilidad SEO</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">+{monthlySummary?.organicGrowth || 0}%</div>
            <div className="text-sm text-gray-600">Crecimiento</div>
          </div>
        </div>
      </div>

      {/* Top Winners */}
      {monthlySummary?.topWinners && monthlySummary.topWinners.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
          <h3 className="text-lg font-semibold text-green-800 mb-4">🏆 Keywords que Más Mejoraron</h3>
          <div className="space-y-3">
            {monthlySummary.topWinners.slice(0, 5).map((keyword, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{keyword.keyword}</p>
                  <p className="text-sm text-gray-600">{keyword.searchVolume.toLocaleString()} búsquedas/mes</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-green-600">+{keyword.positionChange}</span>
                  <p className="text-sm text-gray-600">Posición #{keyword.currentPosition}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderKeywordsTab = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Seguimiento de Keywords</h3>
          <span className="text-sm text-gray-500">{keywords.length} keywords monitorizadas</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Keyword</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Posición</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Cambio</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Volumen</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Categoría</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((keyword, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{keyword.keyword}</p>
                      <p className="text-sm text-gray-500">{keyword.intent}</p>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      keyword.currentPosition <= 3 ? 'bg-green-100 text-green-800' :
                      keyword.currentPosition <= 10 ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      #{keyword.currentPosition}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    {keyword.positionChange > 0 ? (
                      <span className="inline-flex items-center text-green-600 font-medium">
                        <ArrowUp className="h-4 w-4 mr-1" />
                        +{keyword.positionChange}
                      </span>
                    ) : keyword.positionChange < 0 ? (
                      <span className="inline-flex items-center text-red-600 font-medium">
                        <ArrowDown className="h-4 w-4 mr-1" />
                        {keyword.positionChange}
                      </span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-600 font-medium">
                    {keyword.searchVolume.toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      keyword.category === 'Commercial' ? 'bg-green-100 text-green-800' :
                      keyword.category === 'Service' ? 'bg-blue-100 text-blue-800' :
                      keyword.category === 'Blog' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {keyword.category}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTrafficTab = () => (
    <div className="space-y-6">
      {/* Traffic Sources */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Fuentes de Tráfico</h3>
        <div className="space-y-3">
          {(ga4Data?.channelData || []).map((channel, index) => (
            <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{channel.channel}</span>
                  <span className="text-sm text-gray-600">{channel.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${channel.percentage}%` }}
                  />
                </div>
              </div>
              <div className="text-right text-sm text-gray-600">
                <div>{channel.sessions.toLocaleString()} sesiones</div>
                <div>{channel.conversions} conversiones</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Country Distribution */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución Geográfica</h3>
        <div className="space-y-3">
          {(ga4Data?.countryData || []).map((country, index) => (
            <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
              <span className="text-xl">
                {country.country === 'España' ? '🇪🇸' : 
                 country.country === 'México' ? '🇲🇽' :
                 country.country === 'Argentina' ? '🇦🇷' :
                 country.country === 'Colombia' ? '🇨🇴' :
                 country.country === 'Chile' ? '🇨🇱' : '🌍'}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{country.country}</span>
                  <span className="text-sm text-gray-600">{country.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${country.percentage}%` }}
                  />
                </div>
              </div>
              <div className="text-right text-sm text-gray-600">
                <div>{country.sessions.toLocaleString()}</div>
                <div>{country.users.toLocaleString()} usuarios</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTasksTab = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tareas SEO en Progreso</h3>
        
        {workPlan.length === 0 ? (
          <div className="text-center py-8">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No hay tareas asignadas para este período</p>
          </div>
        ) : (
          <div className="space-y-4">
            {workPlan.map((task) => (
              <div key={task.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {task.type === 'content' ? '📝' : 
                       task.type === 'technical' ? '⚙️' : 
                       task.type === 'links' ? '🔗' : '📊'}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      task.impact === 'high' ? 'bg-red-100 text-red-800' :
                      task.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.impact === 'high' ? 'Alto' : task.impact === 'medium' ? 'Medio' : 'Bajo'} Impacto
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                    task.status === 'blocked' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status === 'completed' ? 'Completada' :
                     task.status === 'in-progress' ? 'En Progreso' :
                     task.status === 'blocked' ? 'Bloqueada' : 'Pendiente'}
                  </span>
                </div>
                
                <h4 className="font-medium text-gray-900 mb-2">{task.task}</h4>
                <p className="text-sm text-gray-600 mb-2">Responsable: {task.responsible}</p>
                
                {task.notes && (
                  <p className="text-sm text-gray-500 italic mb-2">{task.notes}</p>
                )}
                
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Calendar className="h-3 w-3" />
                  <span>Fecha límite: {task.dueDate.toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Mi Dashboard SEO
          </h1>
          <p className="text-gray-600">Período: {selectedPeriod}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="h-4 w-4" />
            Descargar Reporte
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverviewTab()}
      {activeTab === 'keywords' && renderKeywordsTab()}
      {activeTab === 'traffic' && renderTrafficTab()}
      {activeTab === 'tasks' && renderTasksTab()}
    </div>
  );
};