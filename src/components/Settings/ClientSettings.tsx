import React, { useState } from 'react';
import { 
  Save, 
  Upload, 
  Palette, 
  Globe, 
  DollarSign, 
  Bell,
  Users,
  Shield,
  Download
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const ClientSettings: React.FC = () => {
  const { currentClient, setCurrentClient, language } = useApp();
  const [settings, setSettings] = useState({
    name: currentClient?.name || '',
    currency: currentClient?.currency || 'EUR',
    timezone: currentClient?.timezone || 'Europe/Madrid',
    primaryColor: currentClient?.brandColors.primary || '#2563EB',
    secondaryColor: currentClient?.brandColors.secondary || '#0D9488',
    thresholds: {
      sessions: { good: 10000, warning: 5000 },
      conversions: { good: 100, warning: 50 },
      visibility: { good: 75, warning: 50 }
    }
  });
  const [activeTab, setActiveTab] = useState('branding');

  const tabs = [
    { id: 'branding', name: 'Marca', icon: Palette },
    { id: 'thresholds', name: 'Umbrales', icon: Bell },
    { id: 'users', name: 'Usuarios', icon: Users },
    { id: 'export', name: 'Exportación', icon: Download }
  ];

  const currencies = [
    { code: 'EUR', name: 'Euro (€)', symbol: '€' },
    { code: 'USD', name: 'US Dollar ($)', symbol: '$' },
    { code: 'GBP', name: 'British Pound (£)', symbol: '£' },
    { code: 'ARS', name: 'Argentine Peso ($)', symbol: '$' },
    { code: 'CLP', name: 'Chilean Peso ($)', symbol: '$' }
  ];

  const timezones = [
    { value: 'Europe/Madrid', name: 'España (Madrid)' },
    { value: 'Europe/Paris', name: 'Francia (París)' },
    { value: 'America/Argentina/Buenos_Aires', name: 'Argentina (Buenos Aires)' },
    { value: 'America/Santiago', name: 'Chile (Santiago)' },
    { value: 'America/Sao_Paulo', name: 'Brasil (São Paulo)' }
  ];

  const handleSave = () => {
    if (currentClient) {
      const updatedClient = {
        ...currentClient,
        name: settings.name,
        currency: settings.currency,
        timezone: settings.timezone,
        brandColors: {
          primary: settings.primaryColor,
          secondary: settings.secondaryColor
        },
        thresholds: settings.thresholds
      };
      setCurrentClient(updatedClient);
    }
  };

  const renderBrandingTab = () => (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Básica</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del Cliente
            </label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => setSettings(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Nombre de la empresa"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logo
            </label>
            <div className="flex items-center gap-3">
              <img
                src={currentClient?.logo}
                alt="Logo"
                className="w-12 h-12 rounded-lg object-cover border border-gray-300"
              />
              <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 cursor-pointer">
                <Upload className="h-4 w-4" />
                Cambiar Logo
                <input type="file" accept="image/*" className="hidden" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Colors */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Colores de Marca</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Primario
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={settings.primaryColor}
                onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                placeholder="#2563EB"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Secundario
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={settings.secondaryColor}
                onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={settings.secondaryColor}
                onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                placeholder="#0D9488"
              />
            </div>
          </div>
        </div>

        {/* Color Preview */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Vista Previa</h4>
          <div className="flex gap-3">
            <div className="flex-1 p-3 rounded-lg text-white" style={{ backgroundColor: settings.primaryColor }}>
              <p className="font-medium">Color Primario</p>
              <p className="text-sm opacity-90">Botones, enlaces, destacados</p>
            </div>
            <div className="flex-1 p-3 rounded-lg text-white" style={{ backgroundColor: settings.secondaryColor }}>
              <p className="font-medium">Color Secundario</p>
              <p className="text-sm opacity-90">Acentos, iconos, gráficos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuración Regional</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <DollarSign className="inline h-4 w-4 mr-1" />
              Moneda
            </label>
            <select
              value={settings.currency}
              onChange={(e) => setSettings(prev => ({ ...prev, currency: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code}>
                  {currency.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Globe className="inline h-4 w-4 mr-1" />
              Zona Horaria
            </label>
            <select
              value={settings.timezone}
              onChange={(e) => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {timezones.map(tz => (
                <option key={tz.value} value={tz.value}>
                  {tz.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderThresholdsTab = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Umbrales de Semáforo</h3>
        <p className="text-gray-600 mb-6">Define los valores que determinarán el color de los indicadores en el dashboard.</p>
        
        <div className="space-y-6">
          {/* Sessions Threshold */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Sesiones Mensuales</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">🔴 Crítico (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.sessions.warning}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      sessions: { ...prev.thresholds.sessions, warning: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="5000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟡 Advertencia (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.sessions.good}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      sessions: { ...prev.thresholds.sessions, good: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="10000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟢 Excelente (más de)</label>
                <input
                  type="number"
                  value={settings.thresholds.sessions.good}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Conversions Threshold */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Conversiones Mensuales</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">🔴 Crítico (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.conversions.warning}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      conversions: { ...prev.thresholds.conversions, warning: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟡 Advertencia (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.conversions.good}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      conversions: { ...prev.thresholds.conversions, good: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="100"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟢 Excelente (más de)</label>
                <input
                  type="number"
                  value={settings.thresholds.conversions.good}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Visibility Threshold */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Visibilidad SEO (%)</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">🔴 Crítico (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.visibility.warning}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      visibility: { ...prev.thresholds.visibility, warning: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟡 Advertencia (menos de)</label>
                <input
                  type="number"
                  value={settings.thresholds.visibility.good}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    thresholds: {
                      ...prev.thresholds,
                      visibility: { ...prev.thresholds.visibility, good: parseInt(e.target.value) }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="75"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">🟢 Excelente (más de)</label>
                <input
                  type="number"
                  value={settings.thresholds.visibility.good}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Configuración del Cliente</h1>
          <p className="text-gray-600">Personaliza la configuración y apariencia de los reportes</p>
        </div>
        
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Save className="h-4 w-4" />
          Guardar Cambios
        </button>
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
      {activeTab === 'branding' && renderBrandingTab()}
      {activeTab === 'thresholds' && renderThresholdsTab()}
      {activeTab === 'users' && (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Gestión de Usuarios</h3>
          <p className="text-gray-600">La gestión de usuarios y permisos estará disponible próximamente.</p>
        </div>
      )}
      {activeTab === 'export' && (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <Download className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Configuración de Exportación</h3>
          <p className="text-gray-600">Las opciones de personalización de exportación PDF/PPTX estarán disponibles próximamente.</p>
        </div>
      )}
    </div>
  );
};