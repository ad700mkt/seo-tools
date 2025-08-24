import React, { useState } from 'react';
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
  User,
  DollarSign,
  Clock,
  Key,
  Copy,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface ClientFormData {
  name: string;
  domain: string;
  industry: string;
  country: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  currency: string;
  timezone: string;
  primaryColor: string;
  secondaryColor: string;
  logo?: File;
}

interface ClientCreationProps {
  onClientCreated: (client: any) => void;
  onCancel: () => void;
}

export const ClientCreation: React.FC<ClientCreationProps> = ({ onClientCreated, onCancel }) => {
  const { createClientUser } = useAuth();
  const [formData, setFormData] = useState<ClientFormData>({
    name: '',
    domain: '',
    industry: '',
    country: 'España',
    contactEmail: '',
    contactPhone: '',
    address: '',
    currency: 'EUR',
    timezone: 'Europe/Madrid',
    primaryColor: '#2563EB',
    secondaryColor: '#0D9488'
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [clientCredentials, setClientCredentials] = useState<{ email: string; password: string } | null>(null);
  const [credentialsCopied, setCredentialsCopied] = useState(false);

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
    { code: 'EUR', name: 'Euro (€)', symbol: '€' },
    { code: 'USD', name: 'US Dollar ($)', symbol: '$' },
    { code: 'ARS', name: 'Peso Argentino ($)', symbol: '$' },
    { code: 'CLP', name: 'Peso Chileno ($)', symbol: '$' },
    { code: 'MXN', name: 'Peso Mexicano ($)', symbol: '$' },
    { code: 'COP', name: 'Peso Colombiano ($)', symbol: '$' }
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
      setFormData(prev => ({ ...prev, logo: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const defaultLogo = logoPreview || `https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2`;
    
    const clientId = formData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    const credentials = createClientUser(clientId, formData.name);
    setClientCredentials(credentials);
    
    const newClient = {
      id: clientId,
      name: formData.name,
      domain: formData.domain,
      industry: formData.industry,
      country: formData.country,
      contactEmail: formData.contactEmail,
      contactPhone: formData.contactPhone,
      address: formData.address,
      logo: defaultLogo,
      currency: formData.currency,
      timezone: formData.timezone,
      brandColors: {
        primary: formData.primaryColor,
        secondary: formData.secondaryColor
      },
      thresholds: {
        sessions: { good: 10000, warning: 5000 },
        conversions: { good: 100, warning: 50 },
        visibility: { good: 75, warning: 50 }
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      totalReports: 0,
      credentials: credentials
    };

    setCurrentStep(3);
    
    setTimeout(() => {
      onClientCreated(newClient);
    }, 100);
  };

  const copyCredentials = () => {
    if (clientCredentials) {
      const text = `Email: ${clientCredentials.email}\nContraseña: ${clientCredentials.password}`;
      navigator.clipboard.writeText(text);
      setCredentialsCopied(true);
      setTimeout(() => setCredentialsCopied(false), 2000);
    }
  };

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
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: Ski Renting Baqueira"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe className="inline h-4 w-4 mr-1" />
            Dominio Web *
          </label>
          <input
            type="url"
            required
            value={formData.domain}
            onChange={(e) => setFormData(prev => ({ ...prev, domain: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://ejemplo.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Industria *
          </label>
          <select
            required
            value={formData.industry}
            onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Seleccionar industria...</option>
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1" />
            País *
          </label>
          <select
            required
            value={formData.country}
            onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Mail className="inline h-4 w-4 mr-1" />
            Email de Contacto *
          </label>
          <input
            type="email"
            required
            value={formData.contactEmail}
            onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="contacto@empresa.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="inline h-4 w-4 mr-1" />
            Teléfono
          </label>
          <input
            type="tel"
            value={formData.contactPhone}
            onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="+34 123 456 789"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <MapPin className="inline h-4 w-4 mr-1" />
          Dirección Completa
        </label>
        <textarea
          value={formData.address}
          onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Calle, número, código postal, ciudad"
          rows={3}
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setCurrentStep(2)}
          disabled={!formData.name || !formData.domain || !formData.industry || !formData.contactEmail}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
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
            <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer w-fit">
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
            value={formData.currency}
            onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            value={formData.timezone}
            onChange={(e) => setFormData(prev => ({ ...prev, timezone: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                value={formData.primaryColor}
                onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={formData.primaryColor}
                onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color Secundario</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={formData.secondaryColor}
                onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={formData.secondaryColor}
                onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="p-4 rounded-lg text-white" style={{ backgroundColor: formData.primaryColor }}>
            <p className="font-medium">Color Primario</p>
            <p className="text-sm opacity-90">Botones principales</p>
          </div>
          <div className="p-4 rounded-lg text-white" style={{ backgroundColor: formData.secondaryColor }}>
            <p className="font-medium">Color Secundario</p>
            <p className="text-sm opacity-90">Acentos y gráficos</p>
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
        <button
          onClick={handleSubmit}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 font-medium shadow-lg"
        >
          <Save className="h-4 w-4" />
          Crear Cliente
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Cliente Creado Exitosamente!</h2>
        <p className="text-gray-600">Se han generado las credenciales de acceso para el cliente</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src={logoPreview || `https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2`} 
            alt={formData.name}
            className="w-16 h-16 rounded-xl object-cover border-2 border-white shadow-sm"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900">{formData.name}</h3>
            <p className="text-blue-600 font-medium">{formData.domain}</p>
            <p className="text-sm text-gray-600">{formData.industry} • {formData.country}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
        <div className="flex items-center gap-2 mb-4">
          <Key className="h-6 w-6 text-green-600" />
          <h3 className="text-lg font-semibold text-green-800">🔐 Credenciales del Cliente</h3>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-green-200 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email de Acceso:</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm font-mono">
                  {clientCredentials?.email}
                </code>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña:</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm font-mono">
                  {clientCredentials?.password}
                </code>
              </div>
            </div>
          </div>
          
          <button
            onClick={copyCredentials}
            className={`mt-3 flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              credentialsCopied 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {credentialsCopied ? (
              <>
                <CheckCircle className="h-4 w-4" />
                ¡Copiado!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copiar Credenciales
              </>
            )}
          </button>
        </div>
        
        <div className="bg-green-100 p-4 rounded-lg">
          <h4 className="font-medium text-green-800 mb-2">📧 Instrucciones para el Cliente:</h4>
          <ol className="text-sm text-green-700 space-y-1">
            <li>1. Envía estas credenciales al cliente por email seguro</li>
            <li>2. El cliente podrá acceder con estas credenciales</li>
            <li>3. Solo verá SUS reportes y datos específicos</li>
            <li>4. Acceso automático cuando subas nuevos reportes mensuales</li>
          </ol>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-200">
        <h3 className="text-lg font-semibold text-purple-800 mb-3">🚀 Próximos Pasos</h3>
        <div className="space-y-2 text-sm text-purple-700">
          <p>✅ Cliente creado y credenciales generadas</p>
          <p>📊 Ahora puedes subir el primer reporte mensual</p>
          <p>📧 Envía las credenciales al cliente</p>
          <p>🔄 Cada mes sube nuevos datos para actualizar su dashboard</p>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => {
            const newClient = {
              id: formData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
              name: formData.name,
              domain: formData.domain,
              industry: formData.industry,
              country: formData.country,
              contactEmail: formData.contactEmail,
              contactPhone: formData.contactPhone,
              address: formData.address,
              logo: logoPreview || `https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2`,
              currency: formData.currency,
              timezone: formData.timezone,
              brandColors: {
                primary: formData.primaryColor,
                secondary: formData.secondaryColor
              },
              thresholds: {
                sessions: { good: 10000, warning: 5000 },
                conversions: { good: 100, warning: 50 },
                visibility: { good: 75, warning: 50 }
              },
              isActive: true,
              createdAt: new Date(),
              updatedAt: new Date(),
              totalReports: 0,
              credentials: clientCredentials
            };
            onClientCreated(newClient);
          }}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg transform hover:scale-105 transition-all"
        >
          📊 Subir Primer Reporte Mensual
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
            currentStep >= 1 ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300 text-gray-400'
          }`}>
            1
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            Datos Básicos
          </span>
          <div className={`w-20 h-1 mx-6 rounded ${currentStep > 1 ? 'bg-blue-600' : 'bg-gray-300'}`} />
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
            currentStep >= 2 ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300 text-gray-400'
          }`}>
            2
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            Configuración
          </span>
          <div className={`w-20 h-1 mx-6 rounded ${currentStep > 2 ? 'bg-blue-600' : 'bg-gray-300'}`} />
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
            currentStep >= 3 ? 'bg-green-600 border-green-600 text-white' : 'border-gray-300 text-gray-400'
          }`}>
            3
          </div>
          <span className={`ml-3 font-medium ${currentStep >= 3 ? 'text-green-600' : 'text-gray-400'}`}>
            Credenciales
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
      </div>
    </div>
  );
};