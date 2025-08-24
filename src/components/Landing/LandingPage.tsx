import React, { useState } from 'react';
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
  ExternalLink
} from 'lucide-react';

interface LandingPageProps {
  onAccessPanel: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onAccessPanel }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    budget: '',
    sector: '',
    comments: ''
  });
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '299',
      period: '/mes',
      description: 'Perfecto para pequeñas empresas que empiezan con SEO',
      features: [
        '50 keywords monitorizadas',
        '5 artículos de blog mensuales',
        '10 backlinks de calidad',
        'Auditoría técnica básica',
        'Reporte mensual en PDF',
        'Soporte por email'
      ],
      color: 'from-blue-500 to-blue-600',
      popular: false
    },
    {
      id: 'pro',
      name: 'Professional',
      price: '599',
      period: '/mes',
      description: 'La opción más popular para empresas en crecimiento',
      features: [
        '150 keywords monitorizadas',
        '10 artículos de blog mensuales',
        '25 backlinks de alta autoridad',
        'Auditoría técnica completa',
        'Optimización on-page',
        'Dashboard en tiempo real',
        'Soporte prioritario',
        'Llamada mensual de seguimiento'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      id: 'premium',
      name: 'Enterprise',
      price: '1299',
      period: '/mes',
      description: 'Solución completa para empresas grandes',
      features: [
        '500+ keywords monitorizadas',
        '20 artículos de blog mensuales',
        '50 backlinks premium',
        'Auditoría técnica avanzada',
        'Optimización completa',
        'Manager SEO dedicado',
        'Reportes personalizados',
        'Soporte 24/7',
        'Estrategia SEO personalizada'
      ],
      color: 'from-gold-500 to-yellow-600',
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      company: 'E-commerce Fashion',
      text: 'En 6 meses aumentamos el tráfico orgánico un 340%. Los reportes son súper claros y el equipo muy profesional.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    },
    {
      name: 'Carlos Ruiz',
      company: 'Inmobiliaria Premium',
      text: 'Pasamos de página 3 a top 3 en nuestras keywords principales. El ROI ha sido increíble.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    },
    {
      name: 'Ana Martín',
      company: 'Clínica Dental',
      text: 'El dashboard nos permite ver el progreso en tiempo real. Muy recomendable para cualquier negocio.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    }
  ];

  const faqs = [
    {
      question: '¿Cuánto tiempo tarda en verse resultados?',
      answer: 'Los primeros resultados suelen verse entre 2-4 meses. El SEO es una estrategia a medio-largo plazo que genera resultados sostenibles y duraderos.'
    },
    {
      question: '¿Qué incluye exactamente cada plan?',
      answer: 'Cada plan incluye monitorización de keywords, creación de contenido, link building, auditorías técnicas y reportes mensuales. La diferencia está en la cantidad y profundidad de cada servicio.'
    },
    {
      question: '¿Puedo cambiar de plan en cualquier momento?',
      answer: 'Sí, puedes actualizar o reducir tu plan en cualquier momento. Los cambios se aplican en el siguiente ciclo de facturación.'
    },
    {
      question: '¿Cómo accedo a mi dashboard de cliente?',
      answer: 'Una vez contratado el servicio, recibirás credenciales de acceso únicas para ver tu dashboard personalizado con todos tus reportes y métricas.'
    },
    {
      question: '¿Trabajáis con todos los sectores?',
      answer: 'Sí, tenemos experiencia en e-commerce, servicios profesionales, turismo, salud, inmobiliaria, tecnología y muchos otros sectores.'
    },
    {
      question: '¿Qué garantías ofrecéis?',
      answer: 'Garantizamos transparencia total con reportes mensuales detallados. Si no estás satisfecho en los primeros 30 días, te devolvemos el dinero.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se enviaría al CRM/base de datos
    alert('¡Gracias! Te contactaremos en las próximas 24 horas para preparar tu estrategia SEO personalizada.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      website: '',
      budget: '',
      sector: '',
      comments: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">SEO Pro Agency</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#servicios" className="text-gray-600 hover:text-blue-600 font-medium">Servicios</a>
              <a href="#precios" className="text-gray-600 hover:text-blue-600 font-medium">Precios</a>
              <a href="#casos" className="text-gray-600 hover:text-blue-600 font-medium">Casos de Éxito</a>
              <a href="#contacto" className="text-gray-600 hover:text-blue-600 font-medium">Contacto</a>
              <button 
                onClick={onAccessPanel}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                <Shield className="h-4 w-4" />
                Acceso Clientes
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Potencia tu negocio con nuestro
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> SEO mensual</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Aumenta tu visibilidad en Google, genera más leads y haz crecer tu facturación con nuestros 
              servicios SEO profesionales. Dashboard en tiempo real incluido.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-lg shadow-lg transform hover:scale-105 transition-all">
                🚀 Solicitar Presupuesto Gratis
              </button>
              <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 font-semibold text-lg transition-all">
                📞 Agendar Llamada
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="text-3xl font-bold text-blue-600 mb-2">+340%</div>
                <div className="text-sm text-gray-600">Tráfico Orgánico Promedio</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
                <div className="text-sm text-gray-600">Clientes Satisfechos</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-sm text-gray-600">Dashboard Disponible</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="text-3xl font-bold text-orange-600 mb-2">5 años</div>
                <div className="text-sm text-gray-600">Experiencia SEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planes SEO */}
      <section id="precios" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Planes SEO Mensuales
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Elige el plan que mejor se adapte a tu negocio. Todos incluyen dashboard personalizado y reportes mensuales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-xl border-2 transition-all hover:scale-105 ${
                  plan.popular ? 'border-purple-500 ring-4 ring-purple-100' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                      🔥 MÁS POPULAR
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Rocket className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">€{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.popular ? '🚀 Empezar Ahora' : 'Contratar Plan'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">¿Necesitas algo personalizado?</p>
            <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 font-medium">
              💬 Solicitar Plan Personalizado
            </button>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="casos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl text-gray-600">
              Casos de éxito reales con resultados medibles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              ¿Listo para hacer crecer tu negocio?
            </h2>
            <p className="text-xl text-blue-100">
              Solicita tu auditoría SEO gratuita y descubre el potencial de tu web
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+34 123 456 789"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sitio web *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.website}
                    onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://tuempresa.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Presupuesto mensual
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar rango...</option>
                    <option value="300-600">€300 - €600</option>
                    <option value="600-1200">€600 - €1,200</option>
                    <option value="1200-2500">€1,200 - €2,500</option>
                    <option value="2500+">€2,500+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sector
                  </label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData(prev => ({ ...prev, sector: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar sector...</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="servicios">Servicios Profesionales</option>
                    <option value="turismo">Turismo y Viajes</option>
                    <option value="inmobiliaria">Inmobiliaria</option>
                    <option value="salud">Salud y Bienestar</option>
                    <option value="tecnologia">Tecnología</option>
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe tus objetivos, competencia, situación actual..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-lg shadow-lg transform hover:scale-105 transition-all"
              >
                🎯 Solicitar Auditoría SEO Gratuita
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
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
              <div key={index} className="bg-gray-50 rounded-xl border border-gray-200">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </button>
                
                {expandedFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Preparado para dominar Google?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Únete a más de 150 empresas que ya confían en nosotros para su SEO
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 font-semibold text-lg shadow-lg transform hover:scale-105 transition-all">
              🚀 Empezar Ahora - Gratis
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 font-semibold text-lg transition-all">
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
              <p className="text-gray-400">
                Agencia SEO especializada en resultados medibles y crecimiento sostenible.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li>SEO Técnico</li>
                <li>Content Marketing</li>
                <li>Link Building</li>
                <li>SEO Local</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Sobre Nosotros</li>
                <li>Casos de Éxito</li>
                <li>Blog SEO</li>
                <li>Contacto</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>hola@seopro.es</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+34 900 123 456</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SEO Pro Agency. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};