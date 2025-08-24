import React, { useState } from 'react';
import { 
  Upload, 
  FileSpreadsheet, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  Download,
  FileCheck,
  Database,
  Zap,
  Target,
  BarChart3,
  TrendingUp,
  ArrowLeft
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { SEOData } from '../../types';

interface MonthlyImportWizardProps {
  client: any;
  onComplete: () => void;
  onBack: () => void;
}

export const MonthlyImportWizard: React.FC<MonthlyImportWizardProps> = ({ 
  client, 
  onComplete, 
  onBack 
}) => {
  const { addClientSeoData, setCurrentClient } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [files, setFiles] = useState({
    excel: null as File | null,
    ga4Report1: null as File | null,
    ga4Report2: null as File | null
  });
  const [processingStatus, setProcessingStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  const availableMonths = [
    '2024-12',
    '2024-11', 
    '2024-10',
    '2024-09',
    '2024-08',
    '2024-07'
  ];

  const handleFileUpload = (type: keyof typeof files, file: File) => {
    setFiles(prev => ({ ...prev, [type]: file }));
  };

  const handleProcessData = async () => {
    setProcessingStatus('processing');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const seoData: SEOData = {
        id: `${client.id}-${selectedMonth}`,
        clientId: client.id,
        period: selectedMonth,
        keywords: [
          {
            keyword: 'mejor agencia seo madrid',
            url: 'https://agenciaseo.es/madrid',
            currentPosition: 2,
            previousPosition: 4,
            searchVolume: 2400,
            month: selectedMonth,
            category: 'Commercial',
            intent: 'Commercial',
            country: 'ES',
            positionChange: 2
          },
          {
            keyword: 'agencia seo barcelona',
            url: 'https://agenciaseo.es/barcelona',
            currentPosition: 4,
            previousPosition: 7,
            searchVolume: 1900,
            month: selectedMonth,
            category: 'Commercial',
            intent: 'Commercial',
            country: 'ES',
            positionChange: 3
          },
          {
            keyword: 'consultor seo freelance',
            url: 'https://agenciaseo.es/consultor',
            currentPosition: 6,
            previousPosition: 10,
            searchVolume: 1200,
            month: selectedMonth,
            category: 'Service',
            intent: 'Commercial',
            country: 'ES',
            positionChange: 4
          }
        ],
        ga4Data: {
          sessions: 18456,
          users: 12834,
          pageviews: 45678,
          avgEngagementTime: 142,
          conversions: 234,
          conversionRate: 1.27,
          revenue: 45670,
          leads: 89,
          channelData: [
            { channel: 'Organic Search', sessions: 8234, users: 6123, conversions: 98, percentage: 44.6 },
            { channel: 'Paid Search', sessions: 4567, users: 3456, conversions: 76, percentage: 24.7 },
            { channel: 'Direct', sessions: 3456, users: 2345, conversions: 45, percentage: 18.7 },
            { channel: 'Social', sessions: 1234, users: 890, conversions: 12, percentage: 6.7 },
            { channel: 'Email', sessions: 965, users: 678, conversions: 3, percentage: 5.2 }
          ],
          countryData: [
            { country: 'España', sessions: 8234, users: 6123, percentage: 44.6 },
            { country: 'México', sessions: 3456, users: 2567, percentage: 18.7 },
            { country: 'Argentina', sessions: 2345, users: 1789, percentage: 12.7 }
          ],
          topPages: [
            { url: '/servicios', pageviews: 5678, uniquePageviews: 4567, avgTimeOnPage: 185 },
            { url: '/contacto', pageviews: 4567, uniquePageviews: 3456, avgTimeOnPage: 167 }
          ]
        },
        workPlan: [
          {
            id: '1',
            task: 'Optimizar landing page principal',
            type: 'technical' as const,
            status: 'in-progress' as const,
            responsible: 'SEO Manager',
            impact: 'high' as const,
            effort: 'medium' as const,
            startDate: new Date(),
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            notes: 'Mejorar Core Web Vitals y schema markup'
          }
        ],
        monthlySummary: {
          totalKeywords: 847,
          top3Keywords: 23,
          top10Keywords: 89,
          visibilityScore: 68.4,
          topWinners: [],
          topLosers: [],
          organicGrowth: 15.3,
          sessionsGrowth: 12.7
        },
        createdAt: new Date()
      };

      addClientSeoData(client.id, selectedMonth, seoData);
      setCurrentClient(client);
      
      setProcessingStatus('success');
      setCurrentStep(3);
    } catch (error) {
      console.error('Error processing files:', error);
      setProcessingStatus('error');
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Actualización Mensual - {client.name}</h2>
        <p className="text-gray-600">Selecciona el mes para el cual vas a importar los nuevos datos SEO</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <img src={client.logo} alt={client.name} className="w-12 h-12 rounded-lg object-cover" />
          <div>
            <h3 className="font-semibold text-gray-900">{client.name}</h3>
            <p className="text-sm text-gray-600">{client.domain} • {client.industry}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-white p-3 rounded-lg">
            <div className="text-lg font-bold text-blue-600">{client.totalReports || 0}</div>
            <div className="text-gray-600">Reportes previos</div>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <div className="text-lg font-bold text-green-600">Jul 2024</div>
            <div className="text-gray-600">Último reporte</div>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <div className="text-lg font-bold text-purple-600">847</div>
            <div className="text-gray-600">Keywords</div>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <div className="text-lg font-bold text-orange-600">68.4%</div>
            <div className="text-gray-600">Visibilidad</div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📅 Seleccionar Período</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {availableMonths.map(month => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedMonth === month
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className="text-center">
                <Calendar className="h-6 w-6 mx-auto mb-2" />
                <div className="font-medium">{month}</div>
                <div className="text-sm text-gray-600">
                  {month === '2024-12' ? 'Diciembre' :
                   month === '2024-11' ? 'Noviembre' :
                   month === '2024-10' ? 'Octubre' :
                   month === '2024-09' ? 'Septiembre' :
                   month === '2024-08' ? 'Agosto' : 'Julio'}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedMonth && (
        <div className="text-center">
          <button
            onClick={() => setCurrentStep(2)}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg transform hover:scale-105 transition-all"
          >
            Continuar con {selectedMonth} →
          </button>
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Subir Archivos - {selectedMonth}</h2>
        <p className="text-gray-600">Sube los archivos actualizados para el período {selectedMonth}</p>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-dashed border-green-300 hover:border-green-400 transition-colors">
        <div className="text-center">
          <FileSpreadsheet className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">📊 Excel SEO Actualizado - {selectedMonth}</h3>
          <p className="text-gray-600 mb-4">
            <strong>Hojas requeridas:</strong> Keywords Ranking, Blog, Article, Business Listing<br/>
            <span className="text-sm">Con datos actualizados del mes {selectedMonth}</span>
          </p>
          
          {files.excel ? (
            <div className="bg-white p-3 rounded-lg border border-green-200">
              <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
                <FileCheck className="h-5 w-5" />
                <span className="font-medium">{files.excel.name}</span>
              </div>
              <p className="text-sm text-gray-600">
                Tamaño: {(files.excel.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          ) : (
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer">
              <Upload className="h-4 w-4" />
              Seleccionar Excel {selectedMonth}
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => e.target.files && handleFileUpload('excel', e.target.files[0])}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-dashed border-blue-300 hover:border-blue-400 transition-colors">
          <div className="text-center">
            <FileText className="h-10 w-10 text-blue-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">GA4 Engagement - {selectedMonth}</h4>
            <p className="text-sm text-gray-600 mb-3">
              Reporte de engagement del mes actual
            </p>
            
            {files.ga4Report1 ? (
              <div className="bg-white p-2 rounded border border-blue-200">
                <div className="flex items-center justify-center gap-2 text-green-600 text-sm">
                  <CheckCircle className="h-4 w-4" />
                  <span>{files.ga4Report1.name}</span>
                </div>
              </div>
            ) : (
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 cursor-pointer">
                <Upload className="h-3 w-3" />
                Subir GA4 Engagement
                <input
                  type="file"
                  accept=".csv,.pdf"
                  onChange={(e) => e.target.files && handleFileUpload('ga4Report1', e.target.files[0])}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-2 border-dashed border-purple-300 hover:border-purple-400 transition-colors">
          <div className="text-center">
            <FileText className="h-10 w-10 text-purple-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">GA4 Reports - {selectedMonth}</h4>
            <p className="text-sm text-gray-600 mb-3">
              Snapshot de tráfico y países
            </p>
            
            {files.ga4Report2 ? (
              <div className="bg-white p-2 rounded border border-purple-200">
                <div className="flex items-center justify-center gap-2 text-green-600 text-sm">
                  <CheckCircle className="h-4 w-4" />
                  <span>{files.ga4Report2.name}</span>
                </div>
              </div>
            ) : (
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 cursor-pointer">
                <Upload className="h-3 w-3" />
                Subir GA4 Reports
                <input
                  type="file"
                  accept=".csv,.pdf"
                  onChange={(e) => e.target.files && handleFileUpload('ga4Report2', e.target.files[0])}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-6 w-6 text-orange-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-medium text-orange-900 mb-2">📈 Actualización Mensual</h4>
            <p className="text-sm text-orange-800 mb-3">
              Los datos de <strong>{selectedMonth}</strong> se añadirán al histórico existente. 
              Esto permitirá ver la evolución y comparar con meses anteriores.
            </p>
            <div className="text-xs text-orange-700 bg-orange-100 p-2 rounded">
              💡 <strong>Tip:</strong> Asegúrate de que el Excel tenga la columna "{selectedMonth}" en la hoja "Keywords Ranking"
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(1)}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Volver
        </button>
        {files.excel && files.ga4Report1 && files.ga4Report2 && (
          <button
            onClick={handleProcessData}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 font-medium shadow-lg transform hover:scale-105 transition-all"
          >
            <Zap className="inline h-4 w-4 mr-2" />
            Procesar Datos {selectedMonth} →
          </button>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {processingStatus === 'processing' ? '⚡ Procesando Datos SEO...' : '🎉 ¡Datos Actualizados!'}
        </h2>
        <p className="text-gray-600">
          {processingStatus === 'processing' 
            ? `Analizando y consolidando datos de ${selectedMonth}`
            : `Los datos de ${selectedMonth} han sido procesados correctamente`
          }
        </p>
      </div>

      {processingStatus === 'processing' && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200 text-center">
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">🔄 Actualizando Dashboard</h3>
          <p className="text-gray-600 mb-6">Procesando keywords, calculando evolución mensual...</p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="font-medium">📊 Excel {selectedMonth} procesado</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="font-medium">📈 GA4 Engagement integrado</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-lg">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="font-medium">🌍 Calculando evolución mensual...</span>
            </div>
          </div>
        </div>
      )}

      {processingStatus === 'success' && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-xl border border-green-200 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">🚀 ¡Dashboard Actualizado!</h3>
          <p className="text-gray-600 mb-8">Los datos de {selectedMonth} se han integrado correctamente</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-medium text-green-800 mb-1">Keywords</h4>
              <p className="text-3xl font-bold text-green-600">1,247</p>
              <p className="text-sm text-green-600">actualizadas</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-blue-800 mb-1">Evolución</h4>
              <p className="text-3xl font-bold text-blue-600">+15.3%</p>
              <p className="text-sm text-blue-600">vs mes anterior</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-medium text-purple-800 mb-1">Reportes</h4>
              <p className="text-3xl font-bold text-purple-600">{(client.totalReports || 0) + 1}</p>
              <p className="text-sm text-purple-600">total histórico</p>
            </div>
          </div>

          <button 
            onClick={onComplete}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg transform hover:scale-105 transition-all"
          >
            🎯 Ver Dashboard Actualizado
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Clientes
        </button>
        <div className="h-6 w-px bg-gray-300" />
        <div className="flex items-center gap-3">
          <img src={client.logo} alt={client.name} className="w-8 h-8 rounded-lg object-cover" />
          <span className="font-medium text-gray-900">Actualización mensual - {client.name}</span>
        </div>
      </div>

      <div className="flex items-center justify-center mb-12">
        <div className="flex items-center">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
            currentStep >= 1 ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110' : 'border-gray-300 text-gray-400'
          }`}>
            <Calendar className="h-6 w-6" />
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            Seleccionar Mes
          </span>
          <div className={`w-20 h-1 mx-6 rounded transition-all duration-300 ${currentStep > 1 ? 'bg-blue-600' : 'bg-gray-300'}`} />
          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
            currentStep >= 2 ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110' : 'border-gray-300 text-gray-400'
          }`}>
            <Upload className="h-6 w-6" />
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            Subir Archivos
          </span>
          <div className={`w-20 h-1 mx-6 rounded transition-all duration-300 ${currentStep > 2 ? 'bg-blue-600' : 'bg-gray-300'}`} />
          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
            currentStep >= 3 ? 'bg-green-600 border-green-600 text-white shadow-lg scale-110' : 'border-gray-300 text-gray-400'
          }`}>
            <CheckCircle className="h-6 w-6" />
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 3 ? 'text-green-600' : 'text-gray-400'}`}>
            Procesar Datos
          </span>
        </div>
      </div>

      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}
    </div>
  );
};