import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { 
    Building2, 
    Globe, 
    Mail, 
    Phone, 
    MapPin, 
    Palette,
    Save,
    ArrowRight,
    Upload,
    DollarSign,
    Clock,
    CheckCircle,
    Copy
} from 'lucide-react';

interface FormData {
    name: string;
    domain: string;
    industry: string;
    country: string;
    contact_email: string;
    contact_phone: string;
    address: string;
    currency: string;
    timezone: string;
    brand_colors: {
        primary: string;
        secondary: string;
    };
    logo?: File;
}

export default function CreateClient() {
    const [currentStep, setCurrentStep] = useState(1);
    const [logoPreview, setLogoPreview] = useState<string>('');
    const [showSuccess, setShowSuccess] = useState(false);

    const { data, setData, post, processing, errors } = useForm<FormData>({
        name: '',
        domain: '',
        industry: '',
        country: 'España',
        contact_email: '',
        contact_phone: '',
        address: '',
        currency: 'EUR',
        timezone: 'Europe/Madrid',
        brand_colors: {
            primary: '#2563EB',
            secondary: '#0D9488'
        }
    });

    const industries = [
        'E-commerce',
        'Turismo y Viajes', 
        'Inmobiliaria',
        'Salud y Bienestar',
        'Educación',
        'Tecnología',
        'Servicios Profesionales',
        'Restauración',
        'Deportes y Fitness',
        'Moda y Belleza',
        'Automoción',
        'Finanzas',
        'Otro'
    ];

    const countries = [
        'España',
        'Argentina', 
        'Chile',
        'México',
        'Colombia',
        'Perú',
        'Francia',
        'Andorra',
        'Suiza'
    ];

    const currencies = [
        { code: 'EUR', name: 'Euro (€)' },
        { code: 'USD', name: 'US Dollar ($)' },
        { code: 'ARS', name: 'Peso Argentino ($)' },
        { code: 'CLP', name: 'Peso Chileno ($)' },
        { code: 'MXN', name: 'Peso Mexicano ($)' },
        { code: 'COP', name: 'Peso Colombiano ($)' }
    ];

    const timezones = [
        { value: 'Europe/Madrid', name: 'España (Madrid)' },
        { value: 'America/Argentina/Buenos_Aires', name: 'Argentina (Buenos Aires)' },
        { value: 'America/Santiago', name: 'Chile (Santiago)' },
        { value: 'America/Mexico_City', name: 'México (Ciudad de México)' },
        { value: 'America/Bogota', name: 'Colombia (Bogotá)' },
        { value: 'America/Lima', name: 'Perú (Lima)' },
        { value: 'Europe/Paris', name: 'Francia (París)' },
        { value: 'Europe/Andorra', name: 'Andorra' },
        { value: 'Europe/Zurich', name: 'Suiza (Zurich)' }
    ];

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('logo', file);
            const reader = new FileReader();
            reader.onload = (e) => {
                setLogoPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/clients', {
            onSuccess: () => {
                setShowSuccess(true);
                setTimeout(() => {
                    window.location.href = '/clients';
                }, 2000);
            }
        });
    };

    const canContinueStep1 = data.name && data.domain && data.industry && data.contact_email;

    const renderStep1 = () => (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Building2 className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Información Básica del Cliente</h2>
                <p className="text-gray-600">Datos principales para crear la ficha del cliente</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Building2 className="inline h-4 w-4 mr-1" />
                        Nombre de la Empresa *
                    </label>
                    <input
                        type="text"
                        required
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="input-field"
                        placeholder="Ej: Ski Renting Baqueira"
                    />
                    {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Globe className="inline h-4 w-4 mr-1" />
                        Dominio Web *
                    </label>
                    <input
                        type="url"
                        required
                        value={data.domain}
                        onChange={(e) => setData('domain', e.target.value)}
                        className="input-field"
                        placeholder="https://ejemplo.com"
                    />
                    {errors.domain && <p className="text-red-600 text-sm mt-1">{errors.domain}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Industria *
                    </label>
                    <select
                        required
                        value={data.industry}
                        onChange={(e) => setData('industry', e.target.value)}
                        className="input-field"
                    >
                        <option value="">Seleccionar industria...</option>
                        {industries.map(industry => (
                            <option key={industry} value={industry}>{industry}</option>
                        ))}
                    </select>
                    {errors.industry && <p className="text-red-600 text-sm mt-1">{errors.industry}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MapPin className="inline h-4 w-4 mr-1" />
                        País *
                    </label>
                    <select
                        required
                        value={data.country}
                        onChange={(e) => setData('country', e.target.value)}
                        className="input-field"
                    >
                        {countries.map(country => (
                            <option key={country} value={country}>{country}</option>
                        ))}
                    </select>
                    {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Mail className="inline h-4 w-4 mr-1" />
                        Email de Contacto *
                    </label>
                    <input
                        type="email"
                        required
                        value={data.contact_email}
                        onChange={(e) => setData('contact_email', e.target.value)}
                        className="input-field"
                        placeholder="contacto@empresa.com"
                    />
                    {errors.contact_email && <p className="text-red-600 text-sm mt-1">{errors.contact_email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="inline h-4 w-4 mr-1" />
                        Teléfono
                    </label>
                    <input
                        type="tel"
                        value={data.contact_phone}
                        onChange={(e) => setData('contact_phone', e.target.value)}
                        className="input-field"
                        placeholder="+34 123 456 789"
                    />
                    {errors.contact_phone && <p className="text-red-600 text-sm mt-1">{errors.contact_phone}</p>}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    Dirección Completa
                </label>
                <textarea
                    value={data.address}
                    onChange={(e) => setData('address', e.target.value)}
                    className="input-field"
                    placeholder="Calle, número, código postal, ciudad"
                    rows={3}
                />
                {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
            </div>

            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    disabled={!canContinueStep1}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Continuar
                    <ArrowRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Palette className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Configuración Regional y Marca</h2>
                <p className="text-gray-600">Personaliza la configuración y apariencia</p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo de la Empresa</h3>
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                        {logoPreview ? (
                            <img src={logoPreview} alt="Logo preview" className="w-full h-full object-cover" />
                        ) : (
                            <Upload className="h-8 w-8 text-gray-400" />
                        )}
                    </div>
                    <div className="flex-1">
                        <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer w-fit transition-colors">
                            <Upload className="h-4 w-4" />
                            Subir Logo
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleLogoUpload}
                                className="hidden"
                            />
                        </label>
                        <p className="text-sm text-gray-600 mt-2">PNG, JPG hasta 2MB. Recomendado: 200x200px</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <DollarSign className="inline h-4 w-4 mr-1" />
                        Moneda *
                    </label>
                    <select
                        required
                        value={data.currency}
                        onChange={(e) => setData('currency', e.target.value)}
                        className="input-field"
                    >
                        {currencies.map(currency => (
                            <option key={currency.code} value={currency.code}>
                                {currency.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="inline h-4 w-4 mr-1" />
                        Zona Horaria *
                    </label>
                    <select
                        required
                        value={data.timezone}
                        onChange={(e) => setData('timezone', e.target.value)}
                        className="input-field"
                    >
                        {timezones.map(tz => (
                            <option key={tz.value} value={tz.value}>
                                {tz.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Colores de Marca</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Color Primario</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={data.brand_colors.primary}
                                onChange={(e) => setData('brand_colors', { ...data.brand_colors, primary: e.target.value })}
                                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                                type="text"
                                value={data.brand_colors.primary}
                                onChange={(e) => setData('brand_colors', { ...data.brand_colors, primary: e.target.value })}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Color Secundario</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={data.brand_colors.secondary}
                                onChange={(e) => setData('brand_colors', { ...data.brand_colors, secondary: e.target.value })}
                                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                                type="text"
                                value={data.brand_colors.secondary}
                                onChange={(e) => setData('brand_colors', { ...data.brand_colors, secondary: e.target.value })}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-lg text-white transition-all hover:scale-105" style={{ backgroundColor: data.brand_colors.primary }}>
                        <p className="font-medium">Color Primario</p>
                        <p className="text-sm opacity-90">Botones principales</p>
                    </div>
                    <div className="p-4 rounded-lg text-white transition-all hover:scale-105" style={{ backgroundColor: data.brand_colors.secondary }}>
                        <p className="font-medium">Color Secundario</p>
                        <p className="text-sm opacity-90">Acentos y gráficos</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-between">
                <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="btn-secondary"
                >
                    Volver
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 font-medium shadow-lg disabled:opacity-50 transition-all transform hover:scale-105"
                >
                    <Save className="h-4 w-4" />
                    {processing ? 'Creando...' : 'Crear Cliente'}
                </button>
            </div>
        </div>
    );

    if (showSuccess) {
        return (
            <AuthenticatedLayout
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Cliente Creado</h2>}
            >
                <Head title="Cliente Creado" />
                <div className="py-12">
                    <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="h-12 w-12 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Cliente Creado Exitosamente!</h2>
                            <p className="text-gray-600 mb-6">
                                El cliente <strong>{data.name}</strong> ha sido creado y ya puede acceder a su dashboard.
                            </p>
                            <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                                <h3 className="font-medium text-green-800 mb-2">🔐 Credenciales Generadas</h3>
                                <p className="text-sm text-green-700">
                                    Se han generado credenciales automáticas para el cliente. 
                                    Podrás verlas en la página del cliente.
                                </p>
                            </div>
                            <p className="text-sm text-gray-500">Redirigiendo a la lista de clientes...</p>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Crear Nuevo Cliente</h2>}
        >
            <Head title="Crear Cliente" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    {/* Progress Steps */}
                    <div className="flex items-center justify-center mb-8">
                        <div className="flex items-center">
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                                currentStep >= 1 ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110' : 'border-gray-300 text-gray-400'
                            }`}>
                                1
                            </div>
                            <span className={`ml-3 font-medium ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                                Datos Básicos
                            </span>
                            <div className={`w-20 h-1 mx-6 rounded transition-all ${currentStep > 1 ? 'bg-blue-600' : 'bg-gray-300'}`} />
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                                currentStep >= 2 ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110' : 'border-gray-300 text-gray-400'
                            }`}>
                                2
                            </div>
                            <span className={`ml-3 font-medium ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                                Configuración
                            </span>
                        </div>
                    </div>

                    <div className="card p-8">
                        <form onSubmit={handleSubmit}>
                            {currentStep === 1 && renderStep1()}
                            {currentStep === 2 && renderStep2()}
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}