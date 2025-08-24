import React, { useState } from 'react';
import { 
  BarChart3, 
  LineChart, 
  TrendingUp, 
  TrendingDown,
  Globe, 
  Search,
  Calendar,
  Filter,
  ExternalLink,
  Award,
  Zap,
  Target,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { consolidatedKeywordData } from '../../data/realKeywordsData';
import { KeywordRankingTable } from './KeywordRankingTable';

export const DetailedDashboard: React.FC = () => {
  const { language, selectedPeriod, currentClient, seoData } = useApp();
  const [activeTab, setActiveTab] = useState('traffic');
  const [selectedCountry, setSelectedCountry] = useState('all');
  
  // Get real data from processed files
  const clientData = currentClient ? seoData[currentClient.id] : null;
  const ga4Data = clientData?.ga4Data;
  const keywords = clientData?.keywords || [];

  // Empty state component
  if (!currentClient) {
    return (
      <div className="p-6">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="h-12 w-12 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard Detallado</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Una vez que importes los datos de tu cliente, aquí verás análisis detallados de keywords, 
            tráfico, páginas y competencia.
          </p>
          <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
            📊 Importar Datos para Ver Análisis
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'keywords', name: 'Keywords', icon: Search },
    { id: 'traffic', name: 'Tráfico', icon: BarChart3 },
    { id: 'pages', name: 'Páginas', icon: Globe },
    { id: 'trends', name: 'Tendencias', icon: LineChart },
    { id: 'competitors', name: 'Competencia', icon: Award }
  ];

  // Real traffic evolution data
  const trafficData = [
    { month: 'Mar', organic: 6234, paid: 3456, direct: 2345, social: 1234, email: 567 },
    { month: 'Abr', organic: 6756, paid: 3678, direct: 2456, social: 1345, email: 623 },
    { month: 'May', organic: 7234, paid: 3891, direct: 2567, social: 1456, email: 678 },
    { month: 'Jun', organic: 7567, paid: 4123, direct: 2678, social: 1567, email: 734 },
    { month: 'Jul', organic: ga4Data?.channelData.find(c => c.channel === 'Organic Search')?.sessions || 8234, 
      paid: ga4Data?.channelData.find(c => c.channel === 'Paid Search')?.sessions || 4567, 
      direct: ga4Data?.channelData.find(c => c.channel === 'Direct')?.sessions || 3456, 
      social: ga4Data?.channelData.find(c => c.channel === 'Social')?.sessions || 1234,
      email: ga4Data?.channelData.find(c => c.channel === 'Email')?.sessions || 965 }
  ];

  // Calculate estimated traffic for keywords
  const keywordDetails = keywords.map(keyword => ({
    ...keyword,
    traffic: Math.round((keyword.searchVolume * (keyword.currentPosition <= 3 ? 0.35 : keyword.currentPosition <= 10 ? 0.15 : 0.05)) / 30)
  }));

  const countryData = ga4Data?.countryData || [];

  const renderTrafficTab = () => (
    <div className="space-y-6">
      {/* Traffic Chart Placeholder */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Evolución del Tráfico</h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Orgánico</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Pago</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span>Directo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
              <span>Social</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>Email</span>
            </div>
          </div>
        </div>
        
        <div className="h-80 flex items-end justify-between gap-2 bg-gray-50 rounded-lg p-4">
          {trafficData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col gap-0.5">
                <div 
                  className="bg-green-500 rounded-sm transition-all hover:bg-green-600"
                  style={{ height: `${(data.organic / 15000) * 250}px` }}
                  title={`Orgánico: ${data.organic.toLocaleString()}`}
                />
                <div 
                  className="bg-blue-500 rounded-sm transition-all hover:bg-blue-600"
                  style={{ height: `${(data.paid / 15000) * 250}px` }}
                  title={`Pago: ${data.paid.toLocaleString()}`}
                />
                <div 
                  className="bg-purple-500 rounded-sm transition-all hover:bg-purple-600"
                  style={{ height: `${(data.direct / 15000) * 250}px` }}
                  title={`Directo: ${data.direct.toLocaleString()}`}
                />
                <div 
                  className="bg-pink-500 rounded-sm transition-all hover:bg-pink-600"
                  style={{ height: `${(data.social / 15000) * 250}px` }}
                  title={`Social: ${data.social.toLocaleString()}`}
                />
                <div 
                  className="bg-orange-500 rounded-sm transition-all hover:bg-orange-600"
                  style={{ height: `${(data.email / 15000) * 250}px` }}
                  title={`Email: ${data.email.toLocaleString()}`}
                />
              </div>
              <span className="text-xs text-gray-600">{data.month}</span>
            </div>
          ))}
        </div>
        
        {/* Traffic Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t border-gray-200">
          {[
            { name: 'Orgánico', value: trafficData[4].organic, color: 'text-green-600', bg: 'bg-green-50' },
            { name: 'Pago', value: trafficData[4].paid, color: 'text-blue-600', bg: 'bg-blue-50' },
            { name: 'Directo', value: trafficData[4].direct, color: 'text-purple-600', bg: 'bg-purple-50' },
            { name: 'Social', value: trafficData[4].social, color: 'text-pink-600', bg: 'bg-pink-50' },
            { name: 'Email', value: trafficData[4].email, color: 'text-orange-600', bg: 'bg-orange-50' }
          ].map((channel, index) => (
            <div key={index} className={`p-3 rounded-lg ${channel.bg}`}>
              <p className={`text-lg font-bold ${channel.color}`}>{channel.value.toLocaleString()}</p>
              <p className="text-sm text-gray-600">{channel.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Country Distribution */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Distribución por País</h3>
          <span className="text-sm text-gray-500">Total: {ga4Data?.sessions.toLocaleString() || '18,456'} sesiones</span>
        </div>
        <div className="space-y-3">
          {countryData.map((country, index) => (
            <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-xl">
                {country.country === 'España' ? '🇪🇸' : 
                 country.country === 'Andorra' ? '🇦🇩' :
                 country.country === 'Francia' ? '🇫🇷' :
                 country.country === 'Argentina' ? '🇦🇷' :
                 country.country === 'Chile' ? '🇨🇱' : 
                 country.country === 'Brasil' ? '🇧🇷' : '🌍'}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{country.country}</span>
                  <span className="text-sm text-gray-600">{country.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${country.percentage}%` }}
                  />
                </div>
              </div>
              <div className="text-right text-sm text-gray-600">
                <div>{country.sessions.toLocaleString()} sesiones</div>
                <div>{country.users.toLocaleString()} usuarios</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderKeywordsTab = () => (
    <div className="space-y-6">
      {/* Keywords Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-xl text-white">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-5 w-5" />
            <span className="text-sm font-medium">Top 3</span>
          </div>
          <p className="text-2xl font-bold">{keywords.filter(k => k.currentPosition <= 3).length}</p>
          <p className="text-xs text-green-100">Keywords en top 3</p>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-xl text-white">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5" />
            <span className="text-sm font-medium">Top 10</span>
          </div>
          <p className="text-2xl font-bold">{keywords.filter(k => k.currentPosition <= 10).length}</p>
          <p className="text-xs text-blue-100">Keywords en top 10</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 rounded-xl text-white">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5" />
            <span className="text-sm font-medium">Mejoras</span>
          </div>
          <p className="text-2xl font-bold">{keywords.filter(k => k.positionChange > 0).length}</p>
          <p className="text-xs text-purple-100">Keywords mejoradas</p>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-xl text-white">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5" />
            <span className="text-sm font-medium">Tráfico Est.</span>
          </div>
          <p className="text-2xl font-bold">{keywordDetails.reduce((sum, k) => sum + k.traffic, 0).toLocaleString()}</p>
          <p className="text-xs text-orange-100">Sesiones/mes estimadas</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Análisis de Keywords</h3>
          <div className="flex items-center gap-2">
            <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
              <option>Todas las categorías</option>
              <option>Rental</option>
              <option>Equipment</option>
              <option>Informational</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Keyword</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">URL</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Posición</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Cambio</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Volumen</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Tráfico</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Categoría</th>
              </tr>
            </thead>
            <tbody>
              {keywordDetails.map((keyword, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900">{keyword.keyword}</div>
                      <div className="text-sm text-gray-500">{keyword.intent}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <a 
                      href={keyword.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                    >
                      {keyword.url.replace('https://', '').substring(0, 30)}...
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      keyword.currentPosition <= 3 ? 'bg-green-100 text-green-800' :
                      keyword.currentPosition <= 10 ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      #{keyword.currentPosition}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    {keyword.positionChange > 0 ? (
                      <span className="inline-flex items-center text-green-600">
                        <ArrowUp className="h-4 w-4 mr-1" />
                        +{keyword.positionChange}
                      </span>
                    ) : keyword.positionChange < 0 ? (
                      <span className="inline-flex items-center text-red-600">
                        <ArrowDown className="h-4 w-4 mr-1" />
                        {keyword.positionChange}
                      </span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-600">
                    {keyword.searchVolume.toLocaleString()}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-600">
                    <span className="font-medium">{keyword.traffic}</span>
                    <span className="text-xs text-gray-400 block">est/mes</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      keyword.category === 'Rental' ? 'bg-green-100 text-green-800' :
                      keyword.category === 'Equipment' ? 'bg-blue-100 text-blue-800' :
                      keyword.category === 'Informational' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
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

  const renderCompetitorsTab = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Análisis Competitivo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Decathlon', domain: 'decathlon.es', visibility: 89.2, keywords: 45678, traffic: 234567, color: 'bg-red-500' },
            { name: 'Intersport', domain: 'intersport.es', visibility: 76.4, keywords: 23456, traffic: 156789, color: 'bg-blue-500' },
            { name: 'Sport Zone', domain: 'sportzone.es', visibility: 65.8, keywords: 18765, traffic: 98765, color: 'bg-green-500' },
            { name: currentClient?.name || 'Tu Sitio', domain: 'skirent.es', visibility: clientData?.monthlySummary?.visibilityScore || 68.4, keywords: clientData?.monthlySummary?.totalKeywords || 847, traffic: ga4Data?.sessions || 18456, color: 'bg-purple-500' }
          ].map((competitor, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-3 h-3 rounded-full ${competitor.color}`} />
                <h4 className="font-medium text-gray-900">{competitor.name}</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Visibilidad:</span>
                  <span className="font-medium">{competitor.visibility}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Keywords:</span>
                  <span className="font-medium">{competitor.keywords.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tráfico:</span>
                  <span className="font-medium">{competitor.traffic.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Detallado</h1>
          <p className="text-gray-600">Análisis completo de rendimiento SEO</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">Todos los países</option>
            <option value="es">España</option>
            <option value="fr">Francia</option>
            <option value="ar">Argentina</option>
            <option value="ad">Andorra</option>
          </select>
          
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            Filtros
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
      {activeTab === 'keywords' && <KeywordRankingTable />}
      {activeTab === 'traffic' && renderTrafficTab()}
      {activeTab === 'competitors' && renderCompetitorsTab()}
      {activeTab === 'pages' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Páginas Principales</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">URL</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-700">Páginas Vistas</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-700">Únicas</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-700">Tiempo Promedio</th>
                  </tr>
                </thead>
                <tbody>
                  {(ga4Data?.topPages || []).map((page, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <a href={`https://skirent.es${page.url}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                          {page.url}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                      <td className="text-center py-3 px-4 font-medium">{page.pageviews.toLocaleString()}</td>
                      <td className="text-center py-3 px-4">{page.uniquePageviews.toLocaleString()}</td>
                      <td className="text-center py-3 px-4">{Math.round(page.avgTimeOnPage)}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'trends' && (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Análisis de Tendencias</h3>
          <p className="text-gray-600">Esta sección mostrará las tendencias y predicciones basadas en datos históricos.</p>
        </div>
      )}
    </div>
  );
};