import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { LogIn, User, Lock, Globe, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [showDemo, setShowDemo] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/login');
  };

  const loginAsDemo = (email: string, password: string) => {
    setData('email', email);
    setData('password', password);
    setTimeout(() => {
      post('/login');
    }, 100);
  };

  return (
    <>
      <Head title="Acceso al Panel SEO - SEO Pro Agency" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
          {/* Back to Landing */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              ← Volver a la página principal
            </Link>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Acceso al Panel SEO</h1>
              <p className="text-gray-600">Inicia sesión para ver tus reportes y métricas</p>
            </div>

            {/* Demo Accounts */}
            {showDemo && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-6 border border-blue-200">
                <h3 className="text-sm font-medium text-blue-800 mb-3 flex items-center gap-2">
                  🎯 Cuentas Demo Disponibles:
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => loginAsDemo('manager@demo.com', 'demo123')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-blue-800">👨‍💼 SEO Manager</div>
                        <div className="text-xs text-blue-600">manager@demo.com</div>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => loginAsDemo('ski-renting-baqueira@client.seo', 'ski-renting-baqueira2024')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-blue-800">🏢 Cliente Demo</div>
                        <div className="text-xs text-blue-600">ski-renting-baqueira@client.seo</div>
                      </div>
                    </div>
                  </button>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg mt-3">
                  <div className="text-blue-800 text-xs">
                    <strong>🔑 Contraseñas:</strong>
                    <div className="mt-1 space-y-1">
                      <div>• Manager: <code className="bg-blue-200 px-1 rounded">demo123</code></div>
                      <div>• Cliente: <code className="bg-blue-200 px-1 rounded">ski-renting-baqueira2024</code></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="tu@empresa.com"
                  />
                </div>
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={data.remember}
                    onChange={(e) => setData('remember', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-700">
                    Recordarme
                  </label>
                </div>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {(errors.email || errors.password) && (
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
                  Credenciales inválidas. Verifica tu email y contraseña.
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {processing ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="h-5 w-5" />
                    Iniciar Sesión
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowDemo(!showDemo)}
                className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                {showDemo ? 'Ocultar' : 'Mostrar'} cuentas demo
              </button>
            </div>

            {/* Security Notice */}
            <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-green-600" />
                <span>Conexión segura SSL • Datos protegidos • GDPR compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}