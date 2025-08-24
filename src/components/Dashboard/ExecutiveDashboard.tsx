import React from 'react';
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
  Plus
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { t } from '../../utils/translations';

export const ExecutiveDashboard: React.FC = () => {
  const { language, currentClient, selectedPeriod, seoData } = useApp();
  const { user } = useAuth();
  
  const clientData = currentClient ? seoData[currentClient.id] : null;
  const ga4Data = clientData?.ga4Data;
  const monthlySummary = clientData?.monthlySummary;
  const keywords = clientData?.keywords || [];

  const kpis = clientData ? [
    {
      name: t('kpi.sessions', language),
      value: ga4Data?.sessions.toLocaleString() || '0',
      change: Math.round(monthlySummary?.sessionsGrowth || 0),
      status: (ga4Data?.sessions || 0) >= (currentClient?.thresholds?.sessions?.good || 10000) ? 'good' : 
              (ga4Data?.sessions || 0) >= (currentClient?.thresholds?.sessions?.warning || 5000) ? 'warning' : 'critical',
      icon: MousePointer,
      target: currentClient?.thresholds?.sessions?.good || 30000,
      description: 'Sesiones totales del mes'
    },
    {
      name: t('kpi.users', language),
      value: ga4Data?.users.toLocaleString() || '0',
      change: Math.round((monthlySummary?.sessionsGrowth || 0) * 0.8),
      status: (ga4Data?.users || 0) >= 15000 ? 'good' : (ga4Data?.users || 0) >= 8000 ? 'warning' : 'critical',
      icon: Users,
      target: 20000,
      description: 'Usuarios únicos'
    },
    {
      name: t('kpi.conversions', language),
      value: ga4Data?.conversions.toLocaleString() || '0',
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.6),
      status: (ga4Data?.conversions || 0) >= (currentClient?.thresholds?.conversions?.good || 100) ? 'good' : 
              (ga4Data?.conversions || 0) >= (currentClient?.thresholds?.conversions?.warning || 50) ? 'warning' : 'critical',
      icon: Target,
      target: currentClient?.thresholds?.conversions?.good || 400,
      description: 'Conversiones totales'
    },
    {
      name: t('kpi.leads', language),
      value: ga4Data?.leads.toLocaleString() || '0',
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.4),
      status: (ga4Data?.leads || 0) >= 80 ? 'good' : (ga4Data?.leads || 0) >= 40 ? 'warning' : 'critical',
      icon: Zap,
      target: 200,
      description: 'Leads generados (generate_lead)'
    },
    {
      name: t('kpi.visibility', language),
      value: `${monthlySummary?.visibilityScore || 0}%`,
      change: Math.round((monthlySummary?.organicGrowth || 0) * 0.3),
      status: (monthlySummary?.visibilityScore || 0) >= (currentClient?.thresholds?.visibility?.good || 75) ? 'good' : 
              (monthlySummary?.visibilityScore || 0) >= (currentClient?.thresholds?.visibility?.warning || 50) ? 'warning' : 'critical',
      icon: Eye,
      target: currentClient?.thresholds?.visibility?.good || 75,
      description: 'Visibilidad SEO promedio'
    },
    {
      name: 'Revenue',
      value: `${currentClient?.currency === 'EUR' ? '€' : '$'}${ga4Data?.revenue?.toLocaleString() || '0'}`,
      change: Math.round(monthlySummary?.organicGrowth || 0),
      status: (ga4Data?.revenue || 0) >= 50000 ? 'good' : (ga4Data?.revenue || 0) >= 25000 ? 'warning' : 'critical',
      icon: DollarSign,
      target: 80000,
      description: 'Ingresos del mes'
    }
  ] : [];

  const getStatusColor = (status: string, change: number) => {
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

  if (!currentClient) {
    if (user?.role === 'client') {
      return (
        <div className="p-6">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Bienvenido a tu Dashboard SEO!</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Tu agencia SEO subirá aquí tus reportes mensuales. 
              Una vez que esté disponible tu primer reporte, verás todas las métricas y evolución de tu sitio web.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 max-w-md mx-auto">
              <p className="text-sm text-blue-800">
                <strong>📧 ¿No ves datos?</strong><br/>
                Contacta con tu agencia SEO para que suba tu primer reporte mensual.
              </p>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="p-6">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Bienvenido a SEO Reports!</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Para comenzar, crea la ficha de tu primer cliente y luego sube sus datos SEO mensuales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              <Plus className="h-4 w-4" />
              🏢 Crear Primer Cliente
            </button>
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              📖 Ver Documentación
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('dashboard.executive', language)}
          </h1>
          <p className="text-gray-600 mt-1">Resumen ejecutivo - {selectedPeriod}</p>
        </div>
        
        {currentClient && (
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
            <img
              src={currentClient.logo}
              alt={currentClient.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <div>
              <p className="font-medium text-gray-900">{currentClient.name}</p>
              <p className="text-sm text-blue-600 font-medium">Período: {selectedPeriod}</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          const progressPercentage = Math.min(
            (parseInt(kpi.value.replace(/[^\d]/g, '')) / kpi.target) * 100, 
            100
          );
          
          return (
            <div
              key={kpi.name}
              className={`p-6 rounded-xl border-2 transition-all hover:shadow-lg hover:scale-105 ${getStatusBg(kpi.status)}`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`h-8 w-8 ${getStatusColor(kpi.status, kpi.change)}`} />
                <div className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(kpi.status, kpi.change)}`}>
                  {getChangeIcon(kpi.change)}
                  {Math.abs(kpi.change)}%
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-sm font-medium text-gray-700">{kpi.name}</p>
                <p className="text-xs text-gray-500">{kpi.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      kpi.status === 'good' ? 'bg-green-500' : 
                      kpi.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400">Meta: {kpi.target.toLocaleString()}</p>
              </div>
            </div>
          );
        })}
      </div>

      {clientData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-6 w-6 text-green-600" />
              <h3 className="text-lg font-semibold text-green-800">🏆 Top Ganadoras</h3>
            </div>
            <div className="space-y-3">
              {keywords.filter(k => k.positionChange > 0).slice(0, 5).map((keyword, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{keyword.keyword}</p>
                    <p className="text-xs text-gray-600">{keyword.searchVolume.toLocaleString()} vol</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-green-600">+{keyword.positionChange}</span>
                    <p className="text-xs text-gray-600">#{keyword.currentPosition}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-6 w-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-blue-800">📊 Resumen del Mes</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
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
        </div>
      )}
    </div>
  );
};