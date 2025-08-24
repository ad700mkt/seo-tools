import React, { useState } from 'react';
import { ClientList } from '../ClientManagement/ClientList';
import { ClientCreation } from '../ClientManagement/ClientCreation';
import { MonthlyImportWizard } from './MonthlyImportWizard';
import { useApp } from '../../contexts/AppContext';

export const ImportWizard: React.FC = () => {
  const { clients, setClients, setCurrentClient } = useApp();
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'import'>('list');
  const [selectedClient, setSelectedClient] = useState<any>(null);

  const handleClientCreated = (newClient: any) => {
    setClients(prev => [...prev, newClient]);
    setSelectedClient(newClient);
    setCurrentClient(newClient);
    setCurrentView('import');
  };

  const handleSelectClient = (client: any) => {
    setSelectedClient(client);
    setCurrentClient(client);
    setCurrentView('import');
  };

  const handleImportComplete = () => {
    // Update client with new report data
    setClients(prev => prev.map(client => 
      client.id === selectedClient.id 
        ? { 
            ...client, 
            lastReportDate: new Date(),
            totalReports: (client.totalReports || 0) + 1
          }
        : client
    ));
    setCurrentView('list');
    setSelectedClient(null);
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedClient(null);
  };

  if (currentView === 'create') {
    return (
      <ClientCreation 
        onClientCreated={handleClientCreated}
        onCancel={() => setCurrentView('list')}
      />
    );
  }

  if (currentView === 'import' && selectedClient) {
    return (
      <MonthlyImportWizard
        client={selectedClient}
        onComplete={handleImportComplete}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <ClientList
      clients={clients}
      onSelectClient={handleSelectClient}
      onCreateClient={() => setCurrentView('create')}
    />
  );
};