import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/Landing/LandingPage';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { ExecutiveDashboard } from './components/Dashboard/ExecutiveDashboard';
import { DetailedDashboard } from './components/Dashboard/DetailedDashboard';
import { ClientDashboard } from './components/Dashboard/ClientDashboard';
import { ImportWizard } from './components/ImportData/ImportWizard';
import { SOPManager } from './components/WorkPlan/SOPManager';
import { ClientSettings } from './components/Settings/ClientSettings';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider, useApp } from './contexts/AppContext';

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const { getClientForUser, setCurrentClient } = useApp();
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');

  // Auto-select client for client users
  useEffect(() => {
    if (user?.role === 'client') {
      const clientForUser = getClientForUser(user);
      if (clientForUser) {
        setCurrentClient(clientForUser);
      }
    }
  }, [user, getClientForUser, setCurrentClient]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Show landing page if no user and showLanding is true
  if (!user && showLanding) {
    return <LandingPage onAccessPanel={() => setShowLanding(false)} />;
  }

  // Show login if no user
  if (!user) {
    return <Login onBackToLanding={() => setShowLanding(true)} />;
  }

  const renderCurrentView = () => {
    // Client users see a different dashboard
    if (user?.role === 'client') {
      switch (currentView) {
        case 'dashboard':
          return <ClientDashboard />;
        case 'reports':
          return <ClientDashboard />;
        default:
          return <ClientDashboard />;
      }
    }
    
    // Manager/Admin users see full system
    switch (currentView) {
      case 'dashboard':
        return <ExecutiveDashboard />;
      case 'reports':
        return <DetailedDashboard />;
      case 'sop':
        return <SOPManager />;
      case 'import':
        return <ImportWizard />;
      case 'settings':
        return <ClientSettings />;
      default:
        return <ExecutiveDashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderCurrentView()}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;