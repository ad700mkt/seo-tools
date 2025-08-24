import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Flag, 
  Target,
  Plus,
  Filter,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  AlertCircle,
  Zap
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { WorkPlanItem } from '../../types';
import { realSEOData } from '../../data/mockData';

export const SOPManager: React.FC = () => {
  const { language, currentClient, seoData } = useApp();
  const [viewMode, setViewMode] = useState<'kanban' | 'list' | 'gantt'>('kanban');
  const [filter, setFilter] = useState<string>('all');
  const [showAddTask, setShowAddTask] = useState(false);

  // Get real work plan data from processed files
  const clientData = currentClient ? seoData[currentClient.id] : null;
  const tasks: WorkPlanItem[] = clientData?.workPlan || [];

  const getStatusIcon = (status: WorkPlanItem['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-600" />;
      case 'blocked':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: WorkPlanItem['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'blocked':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getImpactColor = (impact: WorkPlanItem['impact']) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  const getTypeIcon = (type: WorkPlanItem['type']) => {
    switch (type) {
      case 'content':
        return '📝';
      case 'technical':
        return '⚙️';
      case 'links':
        return '🔗';
      default:
        return '📊';
    }
  };

  const filterTasks = (tasks: WorkPlanItem[], filter: string) => {
    if (filter === 'all') return tasks;
    return tasks.filter(task => task.status === filter);
  };

  const renderKanbanView = () => {
    const columns = [
      { id: 'pending', title: 'Pendientes', status: 'pending' as const, color: 'border-gray-300' },
      { id: 'in-progress', title: 'En Progreso', status: 'in-progress' as const, color: 'border-blue-300' },
      { id: 'completed', title: 'Completadas', status: 'completed' as const, color: 'border-green-300' },
      { id: 'blocked', title: 'Bloqueadas', status: 'blocked' as const, color: 'border-red-300' }
    ];

    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {columns.map(column => {
          const columnTasks = tasks.filter(task => task.status === column.status);
          
          return (
            <div key={column.id} className={`bg-gray-50 rounded-lg p-4 border-t-4 ${column.color}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                <span className="bg-gray-200 text-gray-700 text-sm px-2 py-1 rounded-full">
                  {columnTasks.length}
                </span>
              </div>
              
              <div className="space-y-3">
                {columnTasks.map(task => (
                  <div key={task.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getTypeIcon(task.type)}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getImpactColor(task.impact)}`}>
                          {task.impact === 'high' ? 'Alto' : task.impact === 'medium' ? 'Medio' : 'Bajo'} Impacto
                        </span>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">{task.task}</h4>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <User className="h-3 w-3" />
                      <span>{task.responsible}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                      <Calendar className="h-3 w-3" />
                      <span>{task.dueDate.toLocaleDateString()}</span>
                    </div>
                    
                    {task.notes && (
                      <p className="text-xs text-gray-500 mb-2 italic">{task.notes}</p>
                    )}
                    
                    {task.relatedKeywords && task.relatedKeywords.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {task.relatedKeywords.slice(0, 2).map(keyword => (
                          <span key={keyword} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                            {keyword}
                          </span>
                        ))}
                        {task.relatedKeywords.length > 2 && (
                          <span className="text-xs text-gray-500">+{task.relatedKeywords.length - 2}</span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                
                {column.status === 'pending' && (
                  <button 
                    onClick={() => setShowAddTask(true)}
                    className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Agregar Tarea
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderListView = () => (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Estado</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Tarea</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Responsable</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Impacto</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Esfuerzo</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Fecha Límite</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Keywords</th>
            </tr>
          </thead>
          <tbody>
            {filterTasks(tasks, filter).map(task => (
              <tr key={task.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                <td className="py-3 px-4">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm border ${getStatusColor(task.status)}`}>
                    {getStatusIcon(task.status)}
                    <span className="capitalize">
                      {task.status === 'in-progress' ? 'En Progreso' : 
                       task.status === 'completed' ? 'Completada' :
                       task.status === 'blocked' ? 'Bloqueada' : 'Pendiente'}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-start gap-2">
                    <span className="text-base">{getTypeIcon(task.type)}</span>
                    <div>
                      <p className="font-medium text-gray-900">{task.task}</p>
                      {task.notes && <p className="text-sm text-gray-600 mt-1">{task.notes}</p>}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-700">{task.responsible}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(task.impact)}`}>
                    {task.impact === 'high' && <Zap className="h-3 w-3" />}
                    {task.impact === 'high' ? 'Alto' : task.impact === 'medium' ? 'Medio' : 'Bajo'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    task.effort === 'high' ? 'bg-red-100 text-red-700' :
                    task.effort === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {task.effort === 'high' ? 'Alto' : task.effort === 'medium' ? 'Medio' : 'Bajo'}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-700">
                  {task.dueDate.toLocaleDateString()}
                </td>
                <td className="py-3 px-4">
                  {task.relatedKeywords && (
                    <div className="flex flex-wrap gap-1">
                      {task.relatedKeywords.slice(0, 2).map(keyword => (
                        <span key={keyword} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {keyword}
                        </span>
                      ))}
                      {task.relatedKeywords.length > 2 && (
                        <span className="text-xs text-gray-500">+{task.relatedKeywords.length - 2}</span>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Plan de Trabajo SEO</h1>
          <p className="text-gray-600">Gestión de tareas y seguimiento de progreso - {currentClient?.name}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">Todas las tareas</option>
            <option value="pending">Pendientes</option>
            <option value="in-progress">En progreso</option>
            <option value="completed">Completadas</option>
            <option value="blocked">Bloqueadas</option>
          </select>
          
          <button 
            onClick={() => setShowAddTask(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Nueva Tarea
          </button>
        </div>
      </div>

      {/* View Mode Selector */}
      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        <button
          onClick={() => setViewMode('kanban')}
          className={`px-3 py-2 text-sm rounded-md transition-colors ${
            viewMode === 'kanban' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Kanban
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`px-3 py-2 text-sm rounded-md transition-colors ${
            viewMode === 'list' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Lista
        </button>
        <button
          onClick={() => setViewMode('gantt')}
          className={`px-3 py-2 text-sm rounded-md transition-colors ${
            viewMode === 'gantt' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Gantt
        </button>
      </div>

      {/* Content */}
      {viewMode === 'kanban' && renderKanbanView()}
      {viewMode === 'list' && renderListView()}
      {viewMode === 'gantt' && (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Vista Gantt</h3>
          <p className="text-gray-600">La vista de cronograma Gantt estará disponible próximamente.</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
              <p className="text-sm text-gray-600">Total Tareas</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {tasks.filter(t => t.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Completadas</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {tasks.filter(t => t.status === 'in-progress').length}
              </p>
              <p className="text-sm text-gray-600">En Progreso</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Flag className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {tasks.filter(t => t.impact === 'high').length}
              </p>
              <p className="text-sm text-gray-600">Alto Impacto</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};