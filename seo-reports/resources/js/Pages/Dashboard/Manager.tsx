import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { 
    Building2, 
    Plus, 
    TrendingUp, 
    Users, 
    FileText, 
    Eye,
    Calendar,
    BarChart3,
    Globe,
    Mail,
    MapPin
} from 'lucide-react';

interface Client {
    id: number;
    name: string;
    domain: string;
    industry: string;
    country: string;
    logo?: string;
    is_active: boolean;
    reports_count: number;
    reports: Array<{
        id: number;
        period: string;
        status: string;
    }>;
}

interface Report {
    id: number;
    title: string;
    period: string;
    status: string;
    client: {
        name: string;
    };
}

interface Props {
    clients: Client[];
    recentReports: Report[];
    stats: {
        total_clients: number;
        active_clients: number;
        total_reports: number;
        published_reports: number;
    };
}

export default function ManagerDashboard({ clients, recentReports, stats }: Props) {
    const getCountryFlag = (country: string) => {
        const flags: Record<string, string> = {
            'España': '🇪🇸',
            'Argentina': '🇦🇷',
            'Chile': '🇨🇱',
            'México': '🇲🇽',
            'Colombia': '🇨🇴',
            'Francia': '🇫🇷',
            'Andorra': '🇦🇩',
        };
        return flags[country] || '🌍';
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            'draft': 'bg-gray-100 text-gray-800',
            'processing': 'bg-blue-100 text-blue-800',
            'completed': 'bg-green-100 text-green-800',
            'published': 'bg-purple-100 text-purple-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between w-full">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Dashboard SEO Manager
                    </h2>
                    <Link
                        href="/clients/create"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus className="h-4 w-4" />
                        Nuevo Cliente
                    </Link>
                </div>
            }
        >
            <Head title="Dashboard Manager" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Welcome Message */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                                <BarChart3 className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">¡Bienvenido a SEO Reports!</h1>
                                <p className="text-blue-700">Gestiona tus clientes y reportes SEO desde un solo lugar</p>
                            </div>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Building2 className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{stats.total_clients}</p>
                                    <p className="text-sm text-gray-600">Total Clientes</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <Users className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{stats.active_clients}</p>
                                    <p className="text-sm text-gray-600">Clientes Activos</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <FileText className="h-6 w-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{stats.total_reports}</p>
                                    <p className="text-sm text-gray-600">Total Reportes</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                    <Eye className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{stats.published_reports}</p>
                                    <p className="text-sm text-gray-600">Publicados</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Clients List */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900">Mis Clientes</h3>
                                    <Link
                                        href="/clients"
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                    >
                                        Ver todos →
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                {clients.length === 0 ? (
                                    <div className="text-center py-8">
                                        <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-600 mb-4">No tienes clientes aún</p>
                                        <Link
                                            href="/clients/create"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            <Plus className="h-4 w-4" />
                                            Crear Primer Cliente
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {clients.slice(0, 5).map((client) => (
                                            <Link
                                                key={client.id}
                                                href={`/clients/${client.id}`}
                                                className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors"
                                            >
                                                <img
                                                    src={client.logo || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'}
                                                    alt={client.name}
                                                    className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                                                />
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="font-medium text-gray-900">{client.name}</h4>
                                                        <span className="text-lg">{getCountryFlag(client.country)}</span>
                                                        <div className={`w-2 h-2 rounded-full ${client.is_active ? 'bg-green-500' : 'bg-gray-400'}`} />
                                                    </div>
                                                    <p className="text-sm text-gray-600">{client.industry}</p>
                                                    <p className="text-xs text-gray-500">{client.reports_count} reportes</p>
                                                </div>
                                                {client.reports[0] && (
                                                    <div className="text-right">
                                                        <p className="text-sm font-medium text-gray-900">{client.reports[0].period}</p>
                                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(client.reports[0].status)}`}>
                                                            {client.reports[0].status}
                                                        </span>
                                                    </div>
                                                )}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Reports */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900">Reportes Recientes</h3>
                                    <Link
                                        href="/reports"
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                    >
                                        Ver todos →
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                {recentReports.length === 0 ? (
                                    <div className="text-center py-8">
                                        <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-600 mb-4">No hay reportes aún</p>
                                        <p className="text-sm text-gray-500">Crea un cliente y sube su primer reporte</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {recentReports.map((report) => (
                                            <Link
                                                key={report.id}
                                                href={`/reports/${report.id}`}
                                                className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors"
                                            >
                                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                    <FileText className="h-5 w-5 text-blue-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-gray-900">{report.title}</h4>
                                                    <p className="text-sm text-gray-600">{report.client.name}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Calendar className="h-3 w-3 text-gray-400" />
                                                        <span className="text-xs text-gray-500">{report.period}</span>
                                                    </div>
                                                </div>
                                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                                                    {report.status}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200">
                        <h3 className="text-lg font-semibold text-purple-800 mb-4">🚀 Acciones Rápidas</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Link
                                href="/clients/create"
                                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-all hover:scale-105"
                            >
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Plus className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Nuevo Cliente</p>
                                    <p className="text-sm text-gray-600">Crear ficha de cliente</p>
                                </div>
                            </Link>
                            
                            <button className="flex items-center gap-3 p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-all hover:scale-105">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <FileText className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Subir Reporte</p>
                                    <p className="text-sm text-gray-600">Datos SEO mensuales</p>
                                </div>
                            </button>
                            
                            <button className="flex items-center gap-3 p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-all hover:scale-105">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <BarChart3 className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Ver Analytics</p>
                                    <p className="text-sm text-gray-600">Métricas globales</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}