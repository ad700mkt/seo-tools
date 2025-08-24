import React, { useState } from 'react';
import { 
  BarChart3, 
  FileText, 
  Upload, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Globe,
  User,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [periodDropdownOpen, setPeriodDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const { language, setLanguage, selectedPeriod, setSelectedPeriod, currentClient } = useApp();

  const navigation = [
    { 
      id: 'dashboard', 
      name: t('nav.dashboard', language), 
      icon: BarChart3, 
      roles: ['admin', 'manager', 'client'] 
    },
    { 
      id: 'reports', 
      name: t('nav.reports', language), 
      icon: FileText, 
      roles: ['admin', 'manager', 'client'] 
    },
    { 
      id: 'sop', 
      name: t('nav.sop', language), 
      icon: Calendar, 
      roles: ['admin', 'manager'] 
    },
    { 
      id: 'import', 
      name: t('nav.import', language), 
      icon: Upload, 
      roles: ['admin', 'manager'] 
    },
    { 
      id: 'settings', 
      name: t('nav.settings', language), 
      icon: Settings, 
      roles: ['admin', 'manager'] 
    },
  ];

  const availableNavigation = navigation.filter(item => 
    item.roles.includes(user?.role || 'client')
  );

  const periods = [
    '2024-12',
    '2024-11',
    '2024-10',
    '2024-09',
    '2024-08',
    '2024-07'
  ];

  // Get client info based on user role
  const displayClient = user?.role === 'client' 
    ? { 
        name: user.name.replace('Cliente - ', ''),
        logo: user.avatar || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
      }
    : currentClient;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-gray-900">SEO Reports</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-gray-500 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Client Info */}
        {displayClient ? (
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img 
                src={displayClient.logo} 
                alt={displayClient.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {displayClient.name}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.role === 'admin' ? 'Administrador' : 
                   user?.role === 'manager' ? 'SEO Manager' : 'Cliente'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-500">
                {user?.role === 'client' ? 'Esperando reportes...' : 'Sin cliente seleccionado'}
              </p>
              <p className="text-xs text-blue-600">
                {user?.role === 'client' ? 'Tu agencia subirá los datos' : 'Crea tu primer cliente'}
              </p>
            </div>
          </div>
        )}

        <nav className="flex-1 px-4 py-4 space-y-1">
          {availableNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors text-left
                  ${currentView === item.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
              >
                <Menu className="h-5 w-5" />
              </button>
              
              <h1 className="text-lg font-semibold text-gray-900">
                {availableNavigation.find(item => item.id === currentView)?.name}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Period Selector */}
              {user?.role !== 'client' && (
                <div className="relative">
                <button
                  onClick={() => setPeriodDropdownOpen(!periodDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Calendar className="h-4 w-4" />
                  {selectedPeriod}
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {periodDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {periods.map(period => (
                      <button
                        key={period}
                        onClick={() => {
                          setSelectedPeriod(period);
                          setPeriodDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              )}

              {/* Language Selector */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                {(['es', 'ca', 'en', 'fr'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-1 text-xs rounded-md transition-colors ${
                      language === lang
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* User Avatar */}
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-25"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};