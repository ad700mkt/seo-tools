import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
  ArrowRight, 
  CheckCircle, 
  Star, 
  TrendingUp, 
  Target, 
  Zap, 
  Globe, 
  BarChart3,
  Users,
  Award,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  Shield,
  Rocket,
  ChevronDown,
  ChevronUp,
  Building2,
  Crown,
  Sparkles,
  Calculator,
  Play,
  Menu,
  X,
  ExternalLink,
  Clock,
  Eye,
  Briefcase,
  TrendingDown
} from 'lucide-react';

export default function Welcome() {
  const [clientType, setClientType] = useState<'client' | 'agency'>('client');
  const [selectedWebsites, setSelectedWebsites] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    company_type: 'client',
    websites_count: 1,
    budget: '',
    sector: '',
    comments: ''
  });
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const websiteOptions = [
    { value: 1, label: '1 sitio web', price: 599, description: 'Perfecto para empresas individuales' },
    { value: 3, label: '3 sitios web', price: 1499, description: 'Ideal para agencias pequeñas', discount: '17%' },
    { value: 5, label: '5 sitios web', price: 2299, description: 'Para agencias en crecimiento', discount: '23%' },
    { value: 10, label: '10+ sitios web', price: null, description: 'Precios personalizados', discount: '30%+' }
  ];

  const clientPlans = [
    {
      id: 'starter',
      name: 'SEO Starter',
      basePrice: 599,
      description: 'Perfecto para empresas que empiezan con SEO',
      features: [
        '1 sitio web incluido',
        '100 keywords monitorizadas',
        '8 artículos de blog mensuales',
        '15 backlinks de calidad DR50+',
        'Auditoría técnica mensual',
        'Optimización on-page',
        'Dashboard cliente 24/7',
        'Reporte mensual PDF',
        'Soporte por email',
        'Core Web Vitals optimization'
      ],
      color: 'from-blue-500 to-blue-600',
      popular: false
    },
    {
      id: 'pro',
      name: 'SEO Professional',
      basePrice: 899,
      description: 'La opción más popular para empresas serias',
      features: [
        '1 sitio web incluido',
        '200 keywords monitorizadas',
        '12 artículos de blog mensuales',
        '25 backlinks alta autoridad DR60+',
        'Auditoría técnica completa',
        'Optimización on-page avanzada',
        'Schema markup completo',
        'Dashboard en tiempo real',
        'Link building estratégico',
        'Análisis competencia mensual',
        'Soporte prioritario',
        'Llamada mensual seguimiento'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'SEO Enterprise',
      basePrice: 1499,
      description: 'Solución completa para empresas grandes',
      features: [
        '1 sitio web incluido',
        '500+ keywords monitorizadas',
        '20 artículos de blog mensuales',
        '40 backlinks premium DR70+',
        'Auditoría técnica avanzada',
        'Optimización completa',
        'Manager SEO dedicado',
        'Reportes personalizados',
        'API completa integraciones',
        'Consultoría estratégica',
        'Soporte 24/7',
        'Training SEO para equipo'
      ],
      color: 'from-gold-500 to-yellow-600',
      popular: false
    }
  ];

  const agencyPlans = [
    {
      id: 'agency-starter',
      name: 'Pack Agencia Starter',
      clientsIncluded: 3,
      pricePerClient: 400,
      totalPrice: 1199,
      originalPrice: 1797,
      description: 'Perfecto para agencias que empiezan',
      features: [
        '3 clientes incluidos',
        '150 keywords por cliente',
        '10 artículos blog por cliente',
        '20 backlinks DR50+ por cliente',
        'Dashboard white-label',
        'Tu marca en reportes',
        'Credenciales automáticas',
        'Panel gestión centralizado',
        'Soporte agencia prioritario',
        'Márgenes 50-70%'
      ],
      color: 'from-emerald-500 to-emerald-600',
      popular: false,
      savings: 33
    },
    {
      id: 'agency-pro',
      name: 'Pack Agencia Professional',
      clientsIncluded: 5,
      pricePerClient: 360,
      totalPrice: 1799,
      originalPrice: 2495,
      description: 'La opción más popular para agencias',
      features: [
        '5 clientes incluidos',
        '200 keywords por cliente',
        '12 artículos blog por cliente',
        '30 backlinks DR60+ por cliente',
        'Dashboard white-label completo',
        'Tu marca y colores',
        'Subdomain personalizado',
        'API completa',
        'Account manager dedicado',
        'Training SEO para equipo',
        'Reportes personalizables',
        'Márgenes 55-75%'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true,
      savings: 28
    },
    {
      id: 'agency-enterprise',
      name: 'Pack Agencia Enterprise',
      clientsIncluded: 10,
      pricePerClient: 300,
      totalPrice: 2999,
      originalPrice: 4290,
      description: 'Para agencias grandes y escalables',
      features: [
        '10 clientes incluidos',
        '300+ keywords por cliente',
        '15 artículos blog por cliente',
        '40 backlinks DR70+ por cliente',
        'White-label 100% personalizado',
        'Tu dominio propio',
        'API completa + webhooks',
        'Integraciones CRM',
        'Account manager exclusivo',
        'Formación continua equipo',
        'Soporte 24/7 prioritario',
        'Consultoría estratégica',
        'Márgenes 60-80%'
      ],
      color: 'from-gold-500 to-yellow-600',
      popular: false,
      savings: 30
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      company: 'E-commerce Fashion',
      text: 'En 6 meses aumentamos el tráfico orgánico un 340%. Los reportes son súper claros y el equipo muy profesional.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      results: '+340% tráfico orgánico',
      type: 'client'
    },
    {
      name: 'Carlos Ruiz',
      company: 'Agencia Digital Pro',
      text: 'Como agencia, el white-label nos permite ofrecer SEO profesional a nuestros 8 clientes. El margen es excelente y los clientes están encantados.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      results: '8 clientes gestionados',
      type: 'agency'
    },
    {
      name: 'Ana Martín',
      company: 'Clínica Dental Premium',
      text: 'Pasamos de página 3 a top 3 en nuestras keywords principales. El ROI ha sido increíble, recuperamos la inversión en 2 meses.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      results: 'Top 3 en keywords principales',
      type: 'client'
    },
    {
      name: 'Pedro López',
      company: 'Marketing Solutions',
      text: 'Llevamos 15 clientes con su plataforma. El dashboard white-label es perfecto y nuestros clientes ven resultados reales cada mes.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      results: '15 clientes satisfechos',
      type: 'agency'
    }
  ];

  const faqs = [
    {
      question: '¿Cuál es la diferencia entre cliente final y agencia?',
      answer: 'Los clientes finales contratan para su propio sitio web. Las agencias pueden gestionar múltiples clientes con dashboard white-label, tu marca en reportes y mejores márgenes de beneficio.'
    },
    {
      question: '¿Cómo funciona el white-label para agencias?',
      answer: 'Tu marca aparece en todos los reportes, dashboard personalizado con tus colores, subdomain propio (tuagencia.seoreports.com) y credenciales automáticas para tus clientes.'
    },
    {
      question: '¿Qué margen puedo obtener como agencia?',
      answer: 'Típicamente las agencias cobran €800-1200 por cliente y pagan €300-400, obteniendo márgenes del 50-75% según el pack. Con 5 clientes puedes facturar €4000+ pagando €1799.'
    },
    {
      question: '¿Puedo empezar con pocos clientes y escalar?',
      answer: 'Sí, puedes empezar con el pack de 3 clientes y escalar cuando necesites más. Los cambios se aplican inmediatamente sin penalizaciones.'
    },
    {
      question: '¿Cuánto tiempo tarda en verse resultados?',
      answer: 'Los primeros resultados suelen verse entre 2-4 meses. El SEO es una estrategia a medio-largo plazo que genera resultados sostenibles y duraderos.'
    },
    {
      question: '¿Qué incluye exactamente cada pack?',
      answer: 'Cada pack incluye monitorización de keywords, creación de contenido, link building, auditorías técnicas y reportes mensuales. La diferencia está en la cantidad por cliente y funcionalidades adicionales.'
    },
    {
      question: '¿Hay garantías?',
      answer: 'Garantizamos transparencia total con reportes mensuales detallados. Si no estás satisfecho en los primeros 30 días, te devolvemos el dinero sin preguntas.'
    },
    {
      question: '¿Cómo acceden mis clientes a sus reportes?',
      answer: 'Cada cliente recibe credenciales únicas para acceder a su dashboard personalizado. Solo ven sus datos y reportes, con tu marca si eres agencia.'
    }
  ];

  const calculatePrice = (websites: number) => {
    if (clientType === 'client') {
      return websites * 599;
    } else {
      if (websites <= 3) return 1199;
      if (websites <= 5) return 1799;
      if (websites <= 10) return 2999;
      return null; // Custom pricing
    }
  };

  const calculateROI = (clientsCount: number, agencyPrice: number) => {
    const avgClientCharge = clientsCount <= 3 ? 900 : clientsCount <= 5 ? 850 : 800;
    const totalRevenue = clientsCount * avgClientCharge;
    const profit = totalRevenue - agencyPrice;
    const margin = Math.round((profit / totalRevenue) * 100);
    
    return {
      revenue: totalRevenue,
      profit,
      margin,
      avgClientCharge
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedFormData = { 
      ...formData, 
      company_type: clientType,
      websites_count: selectedWebsites,
      estimated_price: calculatePrice(selectedWebsites)
    };
    
    // Simulate form submission
    alert(`¡Gracias ${formData.name}! Te contactaremos en las próximas 24 horas para preparar tu ${clientType === 'agency' ? 'pack agencia' : 'estrategia SEO'} personalizada.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      website: '',
      company_type: 'client',
      websites_count: 1,
      budget: '',
      sector: '',
      comments: ''
    });
  };

  const currentPlans = clientType === 'agency' ? agencyPlans : clientPlans;
  const filteredTestimonials = testimonials.filter(t => t.type === clientType);

  return (
    <>
      <Head title="SEO Pro Agency - Servicios SEO Profesionales que Generan Resultados" />
      
      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">SEO Pro Agency</span>
              </div>
              
              <nav className="hidden md:flex items-center gap-8">
                <a href="#servicios" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Servicios</a>
                <a href="#precios" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Precios</a>
                <a href="#casos" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Casos de Éxito</a>
                <a href="#contacto" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Contacto</a>
                <Link 
                  href="/login"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all transform hover:scale-105 shadow-lg"
                >
                  <Shield className="h-4 w-4" />
                  Acceso Clientes
                </Link>
              </nav>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-gray-200 bg-white">
                <div className="flex flex-col space-y-3">
                  <a href="#servicios" className="text-gray-600 hover:text-blue-600 font-medium py-2">Servicios</a>
                  <a href="#precios" className="text-gray-600 hover:text-blue-600 font-medium py-2">Precios</a>
                  <a href="#casos" className="text-gray-600 hover:text-blue-600 font-medium py-2">Casos de Éxito</a>
                  <a href="#contacto" className="text-gray-600 hover:text-blue-600 font-medium py-2">Contacto</a>
                  <Link 
                    href="/login"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium w-fit"
                  >
                    <Shield className="h-4 w-4" />
                    Acceso Clientes
                  </Link>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 overflow-hidden">
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-bounce">
                <Sparkles className="h-4 w-4" />
                ¡Oferta de lanzamiento limitada - 30% descuento!
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Domina Google con nuestro
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> SEO profesional</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                Aumenta tu visibilidad en Google, genera más leads y haz crecer tu facturación con nuestros 
                servicios SEO profesionales. <strong>Dashboard en tiempo real incluido.</strong>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-lg shadow-xl transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center gap-2">
                    🚀 Solicitar Presupuesto Gratis
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button className="group px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 font-semibold text-lg transition-all duration-300 hover:shadow-lg">
                  <span className="flex items-center gap-2">
                    <Play className="h-5 w-5" />
                    Ver Demo en Vivo
                  </span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {[
                  { value: '+340%', label: 'Tráfico Orgánico Promedio', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
                  { value: '150+', label: 'Clientes Satisfechos', icon: Users, color: 'from-blue-500 to-indigo-500' },
                  { value: '24/7', label: 'Dashboard Disponible', icon: BarChart3, color: 'from-purple-500 to-violet-500' },
                  { value: '5 años', label: 'Experiencia SEO', icon: Award, color: 'from-orange-500 to-red-500' }
                ].map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className={`bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-105 delay-${index * 100}`}>
                      <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Client Type Toggle */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">¿Eres cliente final o agencia SEO?</h2>
            <p className="text-xl text-gray-600 mb-8">Tenemos precios especiales según tu tipo de negocio</p>
            
            <div className="inline-flex bg-gray-100 rounded-2xl p-2 shadow-inner">
              <button
                onClick={() => setClientType('client')}
                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  clientType === 'client'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Cliente Final
                </span>
              </button>
              <button
                onClick={() => setClientType('agency')}
                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  clientType === 'agency'
                    ? 'bg-white text-purple-600 shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Crown className="h-5 w-5" />
                  Agencia SEO
                </span>
              </button>
            </div>

            {/* Website Count Selector */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {clientType === 'agency' ? '¿Cuántos clientes quieres gestionar?' : '¿Cuántos sitios web necesitas posicionar?'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {websiteOptions.map((option) => {
                  const price = clientType === 'agency' ? 
                    (option.value <= 3 ? 1199 : option.value <= 5 ? 1799 : option.value <= 10 ? 2999 : null) :
                    option.value * 599;
                  
                  return (
                    <button
                      key={option.value}
                      onClick={() => setSelectedWebsites(option.value)}
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                        selectedWebsites === option.value
                          ? 'border-blue-500 bg-blue-50 shadow-lg'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-2">{option.value === 10 ? '10+' : option.value}</div>
                        <div className="text-sm text-gray-600 mb-3">{option.label}</div>
                        {price && (
                          <div className="text-2xl font-bold text-blue-600 mb-1">€{price.toLocaleString()}</div>
                        )}
                        {!price && (
                          <div className="text-lg font-bold text-purple-600 mb-1">Consultar</div>
                        )}
                        <div className="text-xs text-gray-500">{option.description}</div>
                        {option.discount && (
                          <div className="mt-2">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">
                              Ahorra {option.discount}
                            </span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Price Summary */}
              <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 max-w-md mx-auto">
                <h4 className="font-semibold text-blue-800 mb-2">💰 Resumen de Precios</h4>
                {calculatePrice(selectedWebsites) ? (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">{selectedWebsites} {clientType === 'agency' ? 'clientes' : 'sitios web'}:</span>
                      <span className="text-2xl font-bold text-blue-600">€{calculatePrice(selectedWebsites)?.toLocaleString()}/mes</span>
                    </div>
                    {clientType === 'agency' && (
                      <div className="text-sm text-green-600 font-medium">
                        Margen potencial: 50-70% (€{Math.round(selectedWebsites * 850 - (calculatePrice(selectedWebsites) || 0)).toLocaleString()}/mes)
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">Precios Personalizados</div>
                    <div className="text-sm text-purple-700">Contacta para descuentos especiales</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Servicios SEO Profesionales
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Todo lo que necesitas para dominar Google y generar más ventas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Target,
                  title: 'SEO Técnico',
                  description: 'Optimización completa de Core Web Vitals, schema markup y arquitectura web para máximo rendimiento',
                  color: 'from-blue-500 to-blue-600',
                  features: ['Core Web Vitals', 'Schema Markup', 'Velocidad de carga', 'Mobile-first']
                },
                {
                  icon: Zap,
                  title: 'Content Marketing',
                  description: 'Artículos optimizados que posicionan y convierten visitantes en clientes reales',
                  color: 'from-green-500 to-green-600',
                  features: ['Blog SEO', 'Landing pages', 'Copywriting', 'Keyword research']
                },
                {
                  icon: Globe,
                  title: 'Link Building',
                  description: 'Enlaces de alta autoridad que aumentan tu credibilidad ante Google y usuarios',
                  color: 'from-purple-500 to-purple-600',
                  features: ['Enlaces DR50+', 'Guest posting', 'Digital PR', 'Outreach']
                },
                {
                  icon: BarChart3,
                  title: 'Reportes Avanzados',
                  description: 'Dashboard en tiempo real con métricas detalladas y evolución mensual completa',
                  color: 'from-orange-500 to-orange-600',
                  features: ['Dashboard 24/7', 'Reportes PDF', 'API completa', 'White-label']
                }
              ].map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-1">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="precios" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {clientType === 'agency' ? 'Packs Especiales para Agencias SEO' : 'Planes SEO Profesionales'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {clientType === 'agency' 
                  ? 'Precios especiales para agencias con white-label completo y márgenes excelentes'
                  : 'Elige el plan que mejor se adapte a tu negocio. Todos incluyen dashboard personalizado y reportes mensuales.'
                }
              </p>
              
              {clientType === 'agency' && (
                <div className="mt-6 inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-6 py-3 rounded-full font-medium">
                  <Calculator className="h-5 w-5" />
                  Márgenes del 50-80% • White-label incluido • Gestión multi-cliente
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {currentPlans.map((plan) => {
                const isAgency = clientType === 'agency';
                const roi = isAgency ? calculateROI(
                  (plan as any).clientsIncluded || 1,
                  (plan as any).totalPrice || plan.basePrice
                ) : null;

                return (
                  <div 
                    key={plan.id}
                    className={`relative bg-white rounded-3xl shadow-2xl border-2 transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                      plan.popular ? 'border-purple-500 ring-4 ring-purple-100 transform scale-105' : 'border-gray-200'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
                          🔥 MÁS POPULAR
                        </span>
                      </div>
                    )}

                    {(plan as any).savings && (
                      <div className="absolute -top-3 -right-3">
                        <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                          {(plan as any).savings}% descuento
                        </span>
                      </div>
                    )}
                    
                    <div className="p-8">
                      <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                        {isAgency ? <Crown className="h-8 w-8 text-white" /> : <Rocket className="h-8 w-8 text-white" />}
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 mb-6">{plan.description}</p>
                      
                      {isAgency && (
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200 mb-6">
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-800">{(plan as any).clientsIncluded} clientes incluidos</div>
                            <div className="text-sm text-green-600">€{(plan as any).pricePerClient}/cliente</div>
                            <div className="text-xs text-green-500 font-medium">Margen: 50-75%</div>
                          </div>
                        </div>
                      )}
                      
                      <div className="mb-6">
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-gray-900">
                            €{isAgency ? (plan as any).totalPrice?.toLocaleString() : plan.basePrice?.toLocaleString()}
                          </span>
                          <span className="text-gray-600">/mes</span>
                        </div>
                        {(plan as any).originalPrice && (
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-lg text-gray-400 line-through">€{(plan as any).originalPrice?.toLocaleString()}</span>
                            <span className="text-sm text-green-600 font-medium">
                              ¡Ahorra €{((plan as any).originalPrice - (plan as any).totalPrice)?.toLocaleString()}!
                            </span>
                          </div>
                        )}
                      </div>

                      {/* ROI Calculator for Agency */}
                      {isAgency && roi && (
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200 mb-6">
                          <h4 className="font-semibold text-purple-800 mb-2">💰 Calculadora ROI</h4>
                          <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Ingresos potenciales:</span>
                              <span className="font-bold text-green-600">€{roi.revenue.toLocaleString()}/mes</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Tu inversión:</span>
                              <span className="text-gray-800">€{(plan as any).totalPrice?.toLocaleString()}/mes</span>
                            </div>
                            <div className="flex justify-between border-t border-purple-200 pt-1">
                              <span className="text-gray-600">Beneficio neto:</span>
                              <span className="font-bold text-purple-600">€{roi.profit.toLocaleString()}/mes</span>
                            </div>
                            <div className="text-center mt-2">
                              <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                                Margen: {roi.margin}%
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <button 
                        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                          plan.popular 
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-purple-200'
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        {plan.popular ? '🚀 Empezar Ahora' : 'Contratar Plan'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">¿Necesitas algo personalizado?</p>
              <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 font-medium transition-all hover:scale-105 shadow-lg">
                💬 Solicitar Plan Personalizado
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="casos" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Lo que dicen nuestros {clientType === 'agency' ? 'agencias partner' : 'clientes'}
              </h2>
              <p className="text-xl text-gray-600">
                Casos de éxito reales con resultados medibles
              </p>
            </div>

            {/* Testimonial Carousel */}
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                >
                  {filteredTestimonials.map((testimonial, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200 text-center">
                        <div className="flex items-center justify-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        
                        <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                        
                        <div className="flex items-center justify-center gap-4">
                          <img 
                            src={testimonial.avatar} 
                            alt={testimonial.name}
                            className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                          />
                          <div className="text-left">
                            <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                            <div className="text-blue-600 font-medium">{testimonial.company}</div>
                            <div className="text-sm font-bold text-green-600">{testimonial.results}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Testimonial Indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {filteredTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      currentTestimonial === index ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* All Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
                      />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{testimonial.name}</div>
                        <div className="text-xs text-gray-600">{testimonial.company}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-green-600">{testimonial.results}</div>
                      <div className="text-xs text-gray-500">
                        {testimonial.type === 'agency' ? 'Agencia' : 'Cliente'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contacto" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                ¿Listo para hacer crecer tu negocio?
              </h2>
              <p className="text-xl text-blue-100">
                Solicita tu auditoría SEO gratuita y descubre el potencial de tu web
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Tu nombre"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="tu@empresa.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="+34 123 456 789"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sitio web principal *
                    </label>
                    <input
                      type="url"
                      required
                      value={formData.website}
                      onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="https://tuempresa.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {clientType === 'agency' ? 'Número de clientes' : 'Sitios web a posicionar'}
                    </label>
                    <select
                      value={formData.websites_count}
                      onChange={(e) => setFormData(prev => ({ ...prev, websites_count: parseInt(e.target.value) }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value={1}>1 sitio web</option>
                      <option value={3}>3 sitios web</option>
                      <option value={5}>5 sitios web</option>
                      <option value={10}>10+ sitios web</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sector
                    </label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData(prev => ({ ...prev, sector: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="">Seleccionar sector...</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="servicios">Servicios Profesionales</option>
                      <option value="turismo">Turismo y Viajes</option>
                      <option value="inmobiliaria">Inmobiliaria</option>
                      <option value="salud">Salud y Bienestar</option>
                      <option value="tecnologia">Tecnología</option>
                      <option value="agencia">Agencia de Marketing</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuéntanos sobre tu proyecto
                  </label>
                  <textarea
                    value={formData.comments}
                    onChange={(e) => setFormData(prev => ({ ...prev, comments: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder={clientType === 'agency' 
                      ? "Describe tu agencia, número de clientes actuales, servicios que ofreces..."
                      : "Describe tus objetivos, competencia, situación actual..."
                    }
                  />
                </div>

                {/* Price Estimate */}
                {calculatePrice(formData.websites_count) && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                    <div className="text-center">
                      <div className="text-sm text-green-700 mb-1">Precio estimado para {formData.websites_count} {clientType === 'agency' ? 'clientes' : 'sitios web'}:</div>
                      <div className="text-2xl font-bold text-green-600">€{calculatePrice(formData.websites_count)?.toLocaleString()}/mes</div>
                      {clientType === 'agency' && (
                        <div className="text-sm text-green-600 mt-1">
                          Margen potencial: €{Math.round(formData.websites_count * 850 - (calculatePrice(formData.websites_count) || 0)).toLocaleString()}/mes
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-lg shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  🎯 Solicitar {clientType === 'agency' ? 'Pack Agencia' : 'Auditoría SEO'} Gratuita
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Preguntas Frecuentes
              </h2>
              <p className="text-xl text-gray-600">
                Resolvemos tus dudas sobre nuestros servicios SEO
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900">{faq.question}</span>
                    <div className="transition-transform duration-300">
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </button>
                  
                  <div className={`transition-all duration-300 overflow-hidden ${
                    expandedFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Preparado para dominar Google?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Únete a más de 150 {clientType === 'agency' ? 'agencias' : 'empresas'} que ya confían en nosotros para su SEO
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 font-semibold text-lg shadow-xl transform hover:scale-105 transition-all duration-300">
                <span className="flex items-center gap-2">
                  🚀 Empezar Ahora - Gratis
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 font-semibold text-lg transition-all duration-300 hover:scale-105">
                📞 Llamar: +34 900 123 456
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">SEO Pro Agency</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Agencia SEO especializada en resultados medibles y crecimiento sostenible para empresas y agencias.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Servicios</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition-colors cursor-pointer">SEO Técnico</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Content Marketing</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Link Building</li>
                  <li className="hover:text-white transition-colors cursor-pointer">SEO Local</li>
                  <li className="hover:text-white transition-colors cursor-pointer">White-label para Agencias</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Empresa</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition-colors cursor-pointer">Sobre Nosotros</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Casos de Éxito</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Blog SEO</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Contacto</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Partners</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Contacto</h4>
                <div className="space-y-2 text-gray-400">
                  <div className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail className="h-4 w-4" />
                    <span>hola@seopro.es</span>
                  </div>
                  <div className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone className="h-4 w-4" />
                    <span>+34 900 123 456</span>
                  </div>
                  <div className="flex items-center gap-2 hover:text-white transition-colors">
                    <Clock className="h-4 w-4" />
                    <span>Lun-Vie 9:00-18:00</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400">&copy; 2024 SEO Pro Agency. Todos los derechos reservados.</p>
              <div className="flex items-center gap-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidad</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Términos de Servicio</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}