import React, { useState } from 'react';
import { 
  ArrowUp, 
  ArrowDown, 
  ExternalLink, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  Target,
  Globe,
  Eye,
  Zap
} from 'lucide-react';
import { realKeywordsRankingData, calculateKeywordMetrics, getCountryDistribution, getCategoryDistribution } from '../../data/realKeywordsData';
import { useApp } from '../../contexts/AppContext';

export const KeywordRankingTable: React.FC = () => {
  const { currentClient, seoData } = useApp();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('positionChange');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get real data from processed files
  const clientData = currentClient ? seoData[currentClient.id] : null;
  const keywords = clientData?.keywords || [];
  
  // Calculate real metrics from processed data
  const metrics = keywords.length > 0 ? {
    totalKeywords: keywords.length,
    top3Keywords: keywords.filter(k => k.currentPosition <= 3).length,
    top10Keywords: keywords.filter(k => k.currentPosition <= 10).length,
    firstPageKeywords: keywords.filter(k => k.currentPosition <= 10).length,
    totalVolume: keywords.reduce((sum, k) => sum + k.searchVolume, 0),
    avgPosition: Math.round((keywords.reduce((sum, k) => sum + k.currentPosition, 0) / keywords.length) * 10) / 10,
    improvements: keywords.filter(k => k.positionChange > 0).length,
    declines: keywords.filter(k => k.positionChange < 0).length,
    topWinners: keywords.filter(k => k.positionChange > 0).sort((a, b) => b.positionChange - a.positionChange).slice(0, 5),
    topLosers: keywords.filter(k => k.positionChange < 0).sort((a, b) => a.positionChange - b.positionChange).slice(0, 3),
    visibilityScore: Math.round((keywords.filter(k => k.currentPosition <= 10).length / keywords.length) * 100 * 10) / 10
  } : {
    totalKeywords: 0,
    top3Keywords: 0,
    top10Keywords: 0,
    firstPageKeywords: 0,
    totalVolume: 0,
    avgPosition: 0,
    improvements: 0,
    declines: 0,
    topWinners: [],
    topLosers: [],
    visibilityScore: 0
  };
  
  // Calculate country and category distribution from real data
  const countryData = keywords.length > 0 ? 
    Object.entries(keywords.reduce((acc, keyword) => {
      const country = keyword.country === 'ES' ? 'España' : 
                     keyword.country === 'AR' ? 'Argentina' :
                     keyword.country === 'CL' ? 'Chile' :
                     keyword.country === 'AD' ? 'Andorra' :
                     keyword.country === 'CH' ? 'Suiza' : keyword.country;
      if (!acc[country]) {
        acc[country] = { count: 0, volume: 0, avgPosition: 0, improvements: 0 };
      }
      acc[country].count++;
      acc[country].volume += keyword.searchVolume;
      acc[country].avgPosition += keyword.currentPosition;
      if (keyword.positionChange > 0) acc[country].improvements++;
      return acc;
    }, {} as Record<string, any>)).map(([country, data]) => ({
      country,
      keywords: data.count,
      volume: data.volume,
      avgPosition: Math.round((data.avgPosition / data.count) * 10) / 10,
      improvements: data.improvements,
      percentage: Math.round((data.count / keywords.length) * 100 * 10) / 10
    })).sort((a, b) => b.keywords - a.keywords) : [];

  const categoryData = []; // Will implement if needed

  const filteredKeywords = keywords
    .filter(keyword => {
      if (filter === 'improvements' && keyword.positionChange <= 0) return false;
      if (filter === 'declines' && keyword.positionChange >= 0) return false;
      if (filter === 'top10' && keyword.currentPosition > 10) return false;
      if (filter === 'firstPage' && keyword.currentPosition > 10 && keyword.rankings['31st July 2025'] !== '1st Page') return false;
      if (selectedCountry !== 'all' && keyword.country !== selectedCountry) return false;
      if (selectedCategory !== 'all' && keyword.category !== selectedCategory) return false;
      return true;
    })
    .sort((a, b) => {
      let aValue, bValue;
      switch (sortBy) {
        case 'keyword':
          aValue = a.keyword.toLowerCase();
          bValue = b.keyword.toLowerCase();
          break;
        case 'position':
          aValue = a.currentPosition;
          bValue = b.currentPosition;
          break;
        case 'positionChange':
          aValue = a.positionChange;
          bValue = b.positionChange;
          break;
        case 'volume':
          aValue = a.searchVolume;
          bValue = b.searchVolume;
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const getPositionDisplay = (position: number, ranking: string) => {
    if (ranking === '1st Page' && position <= 10) {
      return `#${position}`;
    } else if (ranking === '1st Page') {
      return '1st Page';
    } else if (ranking === 'NA') {
      return 'N/A';
    } else {
      return `#${position}`;
    }
  };

  const getPositionColor = (position: number, ranking: string) => {
    if (ranking === '1st Page' || position <= 3) {
      return 'bg-green-100 text-green-800 border-green-200';
    } else if (position <= 10) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    } else if (position <= 20) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    } else {
      return 'bg-red-100 text-red-800 border-red-200';
    }
  };

  const getCountryFlag = (country: string) => {
    switch (country) {
      case 'ES': return '🇪🇸';
      case 'AR': return '🇦🇷';
      case 'CL': return '🇨🇱';
      case 'AD': return '🇦🇩';
      case 'CH': return '🇨🇭';
      default: return '🌍';
    }
  };

  const estimateTraffic = (volume: number, position: number, ranking: string) => {
    if (ranking === '1st Page' && position <= 3) return Math.round(volume * 0.35);
    if (ranking === '1st Page' && position <= 10) return Math.round(volume * 0.15);
    if (position <= 3) return Math.round(volume * 0.35);
    if (position <= 10) return Math.round(volume * 0.15);
    if (position <= 20) return Math.round(volume * 0.05);
    return Math.round(volume * 0.01);
  };

  return (
    <div className="space-y-6">
      {/* Empty state */}
      {filteredKeywords.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Sin Keywords Importadas</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Para ver el análisis detallado de keywords, necesitas importar tu archivo Excel 
            con la hoja "Keywords Ranking".
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            🔍 Importar Keywords
          </button>
        </div>
      )}

      {/* Métricas Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-6 w-6 text-green-600" />
            <h3 className="font-semibold text-green-800">Keywords Totales</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{metrics.totalKeywords}</p>
          <p className="text-sm text-green-600">Volumen total: {metrics.totalVolume.toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-6 w-6 text-blue-600" />
            <h3 className="font-semibold text-blue-800">Primera Página</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{metrics.firstPageKeywords}</p>
          <p className="text-sm text-blue-600">Visibilidad: {metrics.visibilityScore}%</p>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <ArrowUp className="h-6 w-6 text-purple-600" />
            <h3 className="font-semibold text-purple-800">Mejoras</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">{metrics.improvements}</p>
          <p className="text-sm text-purple-600">vs {metrics.declines} empeoramientos</p>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-6 w-6 text-orange-600" />
            <h3 className="font-semibold text-orange-800">Posición Media</h3>
          </div>
          <p className="text-3xl font-bold text-orange-600">#{metrics.avgPosition}</p>
          <p className="text-sm text-orange-600">Top 3: {metrics.top3Keywords} keywords</p>
        </div>
      </div>

      {/* Distribución por País y Categoría */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📍 Distribución por País</h3>
          <div className="space-y-3">
            {countryData.map((country, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{getCountryFlag(country.country === 'España' ? 'ES' : country.country === 'Argentina' ? 'AR' : country.country === 'Chile' ? 'CL' : country.country === 'Andorra' ? 'AD' : 'CH')}</span>
                  <div>
                    <p className="font-medium text-gray-900">{country.country}</p>
                    <p className="text-sm text-gray-600">{country.keywords} keywords • Pos. media: #{country.avgPosition}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{country.percentage}%</p>
                  <p className="text-sm text-green-600">+{country.improvements} mejoras</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🏷️ Distribución por Categoría</h3>
          <div className="space-y-3">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{category.category}</p>
                  <p className="text-sm text-gray-600">{category.keywords} keywords • Vol: {category.volume.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">#{category.avgPosition}</p>
                  <p className="text-sm text-green-600">+{category.improvements}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-700">Filtros:</span>
          </div>
          
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todas las keywords</option>
            <option value="improvements">Solo mejoras</option>
            <option value="declines">Solo empeoramientos</option>
            <option value="top10">Top 10</option>
            <option value="firstPage">Primera página</option>
          </select>

          <select 
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todos los países</option>
            <option value="ES">🇪🇸 España</option>
            <option value="AR">🇦🇷 Argentina</option>
            <option value="CL">🇨🇱 Chile</option>
            <option value="AD">🇦🇩 Andorra</option>
            <option value="CH">🇨🇭 Suiza</option>
          </select>

          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todas las categorías</option>
            <option value="Rental">Rental</option>
            <option value="Location">Location</option>
            <option value="Equipment">Equipment</option>
          </select>

          <div className="text-sm text-gray-600">
            Mostrando {filteredKeywords.length} de {realKeywordsRankingData.length} keywords
          </div>
        </div>

        {/* Tabla de Keywords */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th 
                  className="text-left py-3 px-4 font-medium text-gray-700 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    setSortBy('keyword');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Keyword {sortBy === 'keyword' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">URL</th>
                <th 
                  className="text-center py-3 px-4 font-medium text-gray-700 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    setSortBy('position');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Posición {sortBy === 'position' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="text-center py-3 px-4 font-medium text-gray-700 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    setSortBy('positionChange');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Cambio {sortBy === 'positionChange' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="text-center py-3 px-4 font-medium text-gray-700 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    setSortBy('volume');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Volumen {sortBy === 'volume' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Tráfico Est.</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">País</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Categoría</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Screenshot</th>
              </tr>
            </thead>
            <tbody>
              {filteredKeywords.map((keyword, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{keyword.keyword}</p>
                      <p className="text-sm text-gray-500">{keyword.intent}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <a 
                      href={keyword.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                    >
                      {keyword.url.replace('https://', '').substring(0, 35)}...
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getPositionColor(keyword.currentPosition, keyword.rankings['31st July 2025'])}`}>
                      {getPositionDisplay(keyword.currentPosition, keyword.rankings['31st July 2025'])}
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
                  <td className="text-center py-3 px-4">
                    <span className="font-medium text-blue-600">
                      {estimateTraffic(keyword.searchVolume, keyword.currentPosition, keyword.rankings['31st July 2025']).toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-400 block">visitas/mes</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getCountryFlag(keyword.country)}</span>
                      <span className="text-sm text-gray-600">{keyword.country}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      keyword.category === 'Rental' ? 'bg-green-100 text-green-800' :
                      keyword.category === 'Location' ? 'bg-blue-100 text-blue-800' :
                      keyword.category === 'Equipment' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {keyword.category}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <a 
                      href={keyword.screenshot} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                    >
                      <Eye className="h-4 w-4" />
                      Ver
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Winners y Losers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-green-600" />
            <h3 className="text-lg font-semibold text-green-800">🏆 Top Ganadoras</h3>
          </div>
          <div className="space-y-3">
            {metrics.topWinners.slice(0, 5).map((keyword, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-200">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{keyword.keyword}</p>
                  <p className="text-xs text-gray-600">{keyword.searchVolume.toLocaleString()} vol • {getCountryFlag(keyword.country)}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-green-600">+{keyword.positionChange}</span>
                  <p className="text-xs text-gray-600">#{keyword.currentPosition}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {metrics.topLosers.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-xl border border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="h-6 w-6 text-red-600" />
              <h3 className="text-lg font-semibold text-red-800">📉 Necesitan Atención</h3>
            </div>
            <div className="space-y-3">
              {metrics.topLosers.map((keyword, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{keyword.keyword}</p>
                    <p className="text-xs text-gray-600">{keyword.searchVolume.toLocaleString()} vol • {getCountryFlag(keyword.country)}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-red-600">{keyword.positionChange}</span>
                    <p className="text-xs text-gray-600">#{keyword.currentPosition}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};