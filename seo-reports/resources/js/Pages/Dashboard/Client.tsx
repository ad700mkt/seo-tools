import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { 
    TrendingUp, 
    TrendingDown, 
    Users, 
    MousePointer, 
    Eye, 
    Target,
    ArrowUp,
    ArrowDown,
    Minus,
    DollarSign,
    Zap,
    Calendar,
    Download,
    BarChart3
} from 'lucide-react';

interface Client {
    id: number;
    name: string;
    domain: string;
    logo?: string;
    brand_colors: {
        primary: string;
        secondary: string;
    };
}

interface Report {
    id: number;
    period: string;
    keywords: Array<{
        keyword: string;
        current_position: number;
        previous_position: number;
        search_volume: number;
        position_change: number;
        category: string;
        intent: string;
    }>;
    ga4_data: {
        sessions: number;
        users: number;
        conversions: number;
        leads: number;
        revenue: number;
        channels: Array<{
            channel: string;
            sessions: number;
            percentage: number;
        }>;
    };
    work_plan_items: Array<{
        task: string;
        status: string;
        responsible: string;
        due_date: string;
    }>;
}

interface MonthlySummary {
    total_keywords: number;
    top3_keywords: number;
    top10_keywords: number;
    visibility_score: number;
    organic_growth: number;
    sessions_growth: number;
}

interface Props {
    client?: Client;
    reports: Report[];
    latestReport?: Report;
    monthlySummary?: MonthlySummary;
    message?: string;
}

export default function ClientDashboard({ client, reports, latestReport, monthlySummary, message }: Props) {
    if (message || !client || !latestReport) {
        return (
            <AuthenticatedLayout
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Mi Dashboard SEO</h2>}
            >
                <Head title="Dashboard Cliente" />
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="text-center py-16">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Target className="h-12 w-12 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Bienvenido a tu Dashboard SEO!</h2>
                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                {message || 'Tu agencia SEO subirá aquí tus reportes mensuales. Una vez disponible, verás todas las métricas de tu sitio web.'}
                            </p>
                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 max-w-md mx-auto">
                                <h3 className="font-semibold text-blue-800 mb-2">📧 ¿No ves datos?</h3>
                                <p className="text-sm text-blue-700">
                                    Contacta con tu agencia SEO para que suba tu primer reporte mensual.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    const kpis = [
        {
            name: 'Sesiones Totales',
            value: latestReport.ga4_data.sessions.toLocaleString(),
            change: monthlySummary?.sessions_growth || 0,
            status: latestReport.ga4_data.sessions >= 15000 ? 'good' : latestReport.ga4_data.sessions >= 8000 ? 'warning' : 'critical',
            icon: MousePointer,
            description: 'Visitas totales a tu sitio web'
        },
        {
            name: 'Usuarios Únicos',
            value: latestReport.ga4_data.users.toLocaleString(),
            change: Math.round((monthlySummary?.sessions_growth || 0) * 0.8),
            status: latestReport.ga4_data.users >= 10000 ? 'good' : latestReport.ga4_data.users >= 5000 ? 'warning' : 'critical',
            icon: Users,
            description: 'Personas diferentes que visitaron tu web'
        },
        {
            name: 'Conversiones',
            value: latestReport.ga4_data.conversions.toLocaleString(),
            change: Math.round((monthlySummary?.organic_growth || 0) * 0.6),
            status: latestReport.ga4_data.conversions >= 100 ? 'good' : latestReport.ga4_data.conversions >= 50 ? 'warning' : 'critical',
            icon: Target,
            description: 'Objetivos completados (compras, contactos, etc.)'
        },
        {
            name: 'Visibilidad SEO',
            value: `${monthlySummary?.visibility_score || 0}%`,
            change: Math.round((monthlySummary?.organic_growth || 0) * 0.3),
            status: (monthlySummary?.visibility_score || 0) >= 70 ? 'good' : (monthlySummary?.visibility_score || 0) >= 50 ? 'warning' : 'critical',
            icon: Eye,
            description: 'Porcentaje de keywords en primera página'
        },
        {
            name: 'Leads Generados',
            value: latestReport.ga4_data.leads.toLocaleString(),
            change: Math.round((monthlySummary?.organic_growth || 0) * 0.4),
            status: latestReport.ga4_data.leads >= 50 ? 'good' : latestReport.ga4_data.leads >= 25 ? 'warning' : 'critical',
            icon: Zap,
            description: 'Formularios completados y contactos'
        },
        {
            name: 'Revenue Estimado',
            value: `€${latestReport.ga4_data.revenue.toLocaleString()}`,
            change: Math.round(monthlySummary?.organic_growth || 0),
            status: latestReport.ga4_data.revenue >= 30000 ? 'good' : latestReport.ga4_data.revenue >= 15000 ? 'warning' : 'critical',
            icon: DollarSign,
            description: 'Ingresos estimados del tráfico orgánico'
        }
    ];

    const getStatusColor = (status: string) => {
        if (status === 'good') return 'text-green-600';
        if (status === 'warning') return 'text-yellow-600';
        return 'text-red-600';
    };

    const getStatusBg = (status: string) => {
        if (status === 'good') return 'bg-green-50 border-green-200';
        if (status === 'warning') return 'bg-yellow-50 border-yellow-200';
        return 'bg-red-50 border-red-200';
    };

    const getChangeIcon = (change: number) => {
        if (change > 0) return <ArrowUp className="h-4 w-4" />;
        if (change < 0) return <ArrowDown className="h-4 w-4" />;
        return <Minus className="h-4 w-4" />;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between w-full">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Mi Dashboard SEO
                    </h2>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">Período: {latestReport.period}</span>
                        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <Download className="h-4 w-4" />
                            Descargar Reporte
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Mi Dashboard SEO" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Client Header */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                        <div className="flex items-center gap-4">
                            <img
                                src={client.logo || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'}
                                alt={client.name}
                                className="w-16 h-16 rounded-xl object-cover border-2 border-white shadow-sm"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
                                <p className="text-blue-600 font-medium">{client.domain}</p>
                                <p className="text-sm text-gray-600">Último reporte: {latestReport.period}</p>
                            </div>
                        </div>
                    </div>

                    {/* KPIs Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {kpis.map((kpi) => {
                            const Icon = kpi.icon;
                            
                            return (
                                <div
                                    key={kpi.name}
                                    className={`p-6 rounded-xl border-2 transition-all hover:shadow-lg hover:scale-105 ${getStatusBg(kpi.status)}`}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <Icon className={`h-8 w-8 ${getStatusColor(kpi.status)}`} />
                                        <div className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(kpi.status)}`}>
                                            {getChangeIcon(kpi.change)}
                                            {Math.abs(kpi.change)}%
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                                        <p className="text-sm font-medium text-gray-700">{kpi.name}</p>
                                        <p className="text-xs text-gray-500">{kpi.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Monthly Summary */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                        <h3 className="text-lg font-semibold text-blue-800 mb-4">📊 Resumen del Mes - {latestReport.period}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-2xl font-bold text-green-600">{monthlySummary?.top3_keywords || 0}</div>
                                <div className="text-sm text-gray-600">Keywords Top 3</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-2xl font-bold text-blue-600">{monthlySummary?.top10_keywords || 0}</div>
                                <div className="text-sm text-gray-600">Keywords Top 10</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-2xl font-bold text-purple-600">{monthlySummary?.visibility_score || 0}%</div>
                                <div className="text-sm text-gray-600">Visibilidad SEO</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-2xl font-bold text-orange-600">+{monthlySummary?.organic_growth || 0}%</div>
                                <div className="text-sm text-gray-600">Crecimiento</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Traffic Sources */}
                        <div className="card p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fuentes de Tráfico</h3>
                            <div className="space-y-3">
                                {latestReport.ga4_data.channels.map((channel, index) => (
                                    <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-medium text-gray-900">{channel.channel}</span>
                                                <span className="text-sm text-gray-600">{channel.percentage}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                                <div
                                                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-500"
                                                    style={{ width: `${channel.percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                        <div className="text-right text-sm text-gray-600">
                                            <div>{channel.sessions.toLocaleString()} sesiones</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Work Plan */}
                        <div className="card p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tareas SEO en Progreso</h3>
                            
                            {latestReport.work_plan_items.length === 0 ? (
                                <div className="text-center py-8">
                                    <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-gray-600">No hay tareas asignadas para este período</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {latestReport.work_plan_items.map((task, index) => (
                                        <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                                            <div className="flex items-start justify-between mb-2">
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                    task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                                    task.status === 'blocked' ? 'bg-red-100 text-red-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {task.status === 'completed' ? 'Completada' :
                                                     task.status === 'in-progress' ? 'En Progreso' :
                                                     task.status === 'blocked' ? 'Bloqueada' : 'Pendiente'}
                                                </span>
                                            </div>
                                            
                                            <h4 className="font-medium text-gray-900 mb-2">{task.task}</h4>
                                            <p className="text-sm text-gray-600 mb-2">Responsable: {task.responsible}</p>
                                            
                                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                                <Calendar className="h-3 w-3" />
                                                <span>Fecha límite: {new Date(task.due_date).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}