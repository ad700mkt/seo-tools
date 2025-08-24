import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SEOData } from '../types';

interface Client {
  id: string;
  name: string;
  domain: string;
  logo: string;
  industry: string;
  country: string;
  currency: string;
  timezone: string;
  brandColors: {
    primary: string;
    secondary: string;
  };
  thresholds: {
    sessions: { good: number; warning: number };
    conversions: { good: number; warning: number };
    visibility: { good: number; warning: number };
  };
}

interface AppContextType {
  language: 'es' | 'ca' | 'en' | 'fr';
  setLanguage: (lang: 'es' | 'ca' | 'en' | 'fr') => void;
  selectedPeriod: string;
  setSelectedPeriod: (period: string) => void;
  currentClient: Client | null;
  setCurrentClient: (client: Client | null) => void;
  clients: Client[];
  setClients: (clients: Client[]) => void;
  seoData: Record<string, SEOData>;
  setSeoData: (data: Record<string, SEOData>) => void;
  addClientSeoData: (clientId: string, period: string, data: SEOData) => void;
  getClientForUser: (user: any) => Client | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<'es' | 'ca' | 'en' | 'fr'>('es');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-07');
  const [currentClient, setCurrentClient] = useState<Client | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [seoData, setSeoData] = useState<Record<string, SEOData>>({});

  const addClientSeoData = (clientId: string, period: string, data: SEOData) => {
    setSeoData(prev => ({
      ...prev,
      [clientId]: data
    }));
  };

  const getClientForUser = (user: any): Client | null => {
    if (user?.role === 'client' && user?.clientId) {
      return clients.find(client => client.id === user.clientId) || null;
    }
    return currentClient;
  };

  const value = {
    language,
    setLanguage,
    selectedPeriod,
    setSelectedPeriod,
    currentClient,
    setCurrentClient,
    clients,
    setClients,
    seoData,
    setSeoData,
    addClientSeoData,
    getClientForUser,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};