import React from 'react';
import { TrendingUp, TrendingDown, Target, Zap, DollarSign } from 'lucide-react';
import { keywordPerformanceMetrics } from '../../data/realExcelData';

interface KeywordTrackingChartProps {
  selectedKeyword?: string;
}

export const KeywordTrackingChart: React.FC<KeywordTrackingChartProps> = ({ selectedKeyword }) => {
  const keywordData = selectedKeyword 
    ? keywordPerformanceMetrics.find(k => k.keyword === selectedKeyword)
    : keywordPerformanceMetrics[0];

  if (!keywordData) return null;

  const months = Object.keys(keywordData.positions);
  const maxPosition = Math.max(...Object.values(keywordData.positions));

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Evolución de Keyword</h3>
          <p className="text-sm text-gray-600">Tracking mensual de posiciones</p>
        </div>
        <div className="flex items-center gap-2">
          {keywordData.trend === 'improving' ? (
            <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">Mejorando</span>
            </div>
          ) : keywordData.trend === 'declining' ? (
            <div className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-1 rounded-full">
              <TrendingDown className="h-4 w-4" />
              <span className="text-sm font-medium">Bajando</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-3 py-1 rounded-full">
              <Target className="h-4 w-4" />
              <span className="text-sm font-medium">Estable</span>
            </div>
          )}
        </div>
      </div>

      {/* Keyword Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg mb-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900 mb-1">{keywordData.keyword}</h4>
            <p className="text-sm text-blue-600 mb-2">{keywordData.url}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-600">Vol: <strong>{keywordData.searchVolume.toLocaleString()}</strong></span>
              <span className="text-gray-600">KD: <strong>{keywordData.difficulty}</strong></span>
              <span className="text-gray-600">CPC: <strong>€{keywordData.cpc}</strong></span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">#{keywordData.positions['2024-07']}</div>
            <div className={`text-sm font-medium ${
              keywordData.totalImprovement > 0 ? 'text-green-600' : 
              keywordData.totalImprovement < 0 ? 'text-red-600' : 'text-gray-600'
            }`}>
              {keywordData.totalImprovement > 0 ? '+' : ''}{keywordData.totalImprovement} posiciones
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64 bg-gray-50 rounded-lg p-4 mb-6">
        <div className="absolute inset-4">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500">
            <span>#1</span>
            <span>#{Math.round(maxPosition / 4)}</span>
            <span>#{Math.round(maxPosition / 2)}</span>
            <span>#{Math.round(3 * maxPosition / 4)}</span>
            <span>#{maxPosition}</span>
          </div>
          
          {/* Chart area */}
          <div className="ml-8 h-full relative">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map(i => (
                <line
                  key={i}
                  x1="0"
                  y1={i * 50}
                  x2="400"
                  y2={i * 50}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              ))}
              
              {/* Position line */}
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={months.map((month, index) => {
                  const x = (index / (months.length - 1)) * 400;
                  const y = 200 - ((keywordData.positions[month] / maxPosition) * 200);
                  return `${x},${y}`;
                }).join(' ')}
              />
              
              {/* Data points */}
              {months.map((month, index) => {
                const x = (index / (months.length - 1)) * 400;
                const y = 200 - ((keywordData.positions[month] / maxPosition) * 200);
                return (
                  <g key={month}>
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="#2563eb"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y - 15}
                      textAnchor="middle"
                      className="text-xs font-medium fill-gray-700"
                    >
                      #{keywordData.positions[month]}
                    </text>
                  </g>
                );
              })}
            </svg>
            
            {/* X-axis labels */}
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              {months.map(month => (
                <span key={month}>{month.split('-')[1]}/24</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Tráfico Estimado</span>
          </div>
          <div className="text-2xl font-bold text-green-600">{keywordData.estimatedTraffic}</div>
          <div className="text-xs text-green-600">visitas/mes</div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Mejora Promedio</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {keywordData.avgMonthlyImprovement > 0 ? '+' : ''}{keywordData.avgMonthlyImprovement.toFixed(1)}
          </div>
          <div className="text-xs text-blue-600">posiciones/mes</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Valor Potencial</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">€{keywordData.potentialRevenue}</div>
          <div className="text-xs text-purple-600">revenue/mes</div>
        </div>
      </div>
    </div>
  );
};