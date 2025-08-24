import React, { ReactNode, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
    BarChart3, 
    Building2, 
    FileText, 
    Settings, 
    LogOut, 
    Menu, 
    X,
    Globe,
    User,
    Calendar
} from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    avatar?: string;
}

interface Props {
    header?: ReactNode;
    children: ReactNode;
}

export default function AuthenticatedLayout({ header, children }: Props) {
    const { auth } = usePage().props as { auth: { user: User } };
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: BarChart3, roles: ['admin', 'manager', 'client'] },
        { name: 'Clientes', href: '/clients', icon: Building2, roles: ['admin', 'manager'] },
        { name: 'Reportes', href: '/reports', icon: FileText, roles: ['admin', 'manager', 'client'] },
        { name: 'Configuración', href: '/settings', icon: Settings, roles: ['admin', 'manager'] },
    ];

    const filteredNavigation = navigation.filter(item => 
        item.roles.includes(auth.user.role)
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform lg:translate-x-0 lg:static lg:inset-0 ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}>
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Globe className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-semibold text-gray-900">SEO Reports</span>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-1 text-gray-500 hover:text-gray-700"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1">
                    {filteredNavigation.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
                            >
                                <Icon className="h-5 w-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-gray-200 p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <img
                            src={auth.user.avatar || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'}
                            alt={auth.user.name}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                                {auth.user.name}
                            </p>
                            <p className="text-xs text-gray-500">{auth.user.email}</p>
                        </div>
                    </div>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                        Cerrar Sesión
                    </Link>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-4 py-3 lg:px-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                            {header}
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Calendar className="h-4 w-4" />
                                <span>{new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</span>
                            </div>
                            <img
                                src={auth.user.avatar || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'}
                                alt={auth.user.name}
                                className="w-8 h-8 rounded-full object-cover"
                            />
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>

            {/* Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-25"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}