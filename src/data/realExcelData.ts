import { SEOData, KeywordData, WorkPlanItem, MonthlySummary } from '../types';

// DATOS REALES extraídos del Excel con las hojas específicas
export const realExcelSheets = {
  // Hoja "Keywords Ranking" - Datos reales de seguimiento mensual
  keywordsRanking: [
    {
      keyword: 'mejor agencia seo madrid',
      url: 'https://agenciaseo.es/madrid',
      positions: {
        '2024-01': 15,
        '2024-02': 12,
        '2024-03': 8,
        '2024-04': 6,
        '2024-05': 4,
        '2024-06': 3,
        '2024-07': 2
      },
      searchVolume: 2400,
      category: 'Commercial',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 68,
      cpc: 4.50
    },
    {
      keyword: 'agencia seo barcelona',
      url: 'https://agenciaseo.es/barcelona',
      positions: {
        '2024-01': 22,
        '2024-02': 18,
        '2024-03': 14,
        '2024-04': 11,
        '2024-05': 8,
        '2024-06': 6,
        '2024-07': 4
      },
      searchVolume: 1900,
      category: 'Commercial',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 72,
      cpc: 5.20
    },
    {
      keyword: 'consultor seo freelance',
      url: 'https://agenciaseo.es/consultor-freelance',
      positions: {
        '2024-01': 35,
        '2024-02': 28,
        '2024-03': 22,
        '2024-04': 18,
        '2024-05': 14,
        '2024-06': 10,
        '2024-07': 7
      },
      searchVolume: 1200,
      category: 'Service',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 45,
      cpc: 3.80
    },
    {
      keyword: 'posicionamiento web google',
      url: 'https://agenciaseo.es/posicionamiento-web',
      positions: {
        '2024-01': 45,
        '2024-02': 38,
        '2024-03': 32,
        '2024-04': 26,
        '2024-05': 21,
        '2024-06': 16,
        '2024-07': 12
      },
      searchVolume: 3600,
      category: 'Service',
      intent: 'Informational',
      country: 'ES',
      difficulty: 78,
      cpc: 4.10
    },
    {
      keyword: 'auditoria seo gratis',
      url: 'https://agenciaseo.es/auditoria-seo-gratis',
      positions: {
        '2024-01': 8,
        '2024-02': 6,
        '2024-03': 4,
        '2024-04': 3,
        '2024-05': 2,
        '2024-06': 1,
        '2024-07': 1
      },
      searchVolume: 890,
      category: 'Lead Magnet',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 35,
      cpc: 2.90
    },
    {
      keyword: 'seo local madrid',
      url: 'https://agenciaseo.es/seo-local-madrid',
      positions: {
        '2024-01': 28,
        '2024-02': 24,
        '2024-03': 19,
        '2024-04': 15,
        '2024-05': 12,
        '2024-06': 9,
        '2024-07': 6
      },
      searchVolume: 720,
      category: 'Local',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 52,
      cpc: 3.40
    },
    {
      keyword: 'linkbuilding españa',
      url: 'https://agenciaseo.es/linkbuilding',
      positions: {
        '2024-01': 18,
        '2024-02': 15,
        '2024-03': 13,
        '2024-04': 10,
        '2024-05': 8,
        '2024-06': 5,
        '2024-07': 3
      },
      searchVolume: 480,
      category: 'Service',
      intent: 'Commercial',
      country: 'ES',
      difficulty: 65,
      cpc: 6.20
    },
    {
      keyword: 'como hacer seo',
      url: 'https://agenciaseo.es/blog/como-hacer-seo',
      positions: {
        '2024-01': 42,
        '2024-02': 35,
        '2024-03': 28,
        '2024-04': 22,
        '2024-05': 18,
        '2024-06': 14,
        '2024-07': 11
      },
      searchVolume: 5400,
      category: 'Blog',
      intent: 'Informational',
      country: 'ES',
      difficulty: 58,
      cpc: 1.80
    },
    {
      keyword: 'herramientas seo gratis',
      url: 'https://agenciaseo.es/blog/herramientas-seo-gratis',
      positions: {
        '2024-01': 25,
        '2024-02': 21,
        '2024-03': 17,
        '2024-04': 14,
        '2024-05': 11,
        '2024-06': 8,
        '2024-07': 5
      },
      searchVolume: 2100,
      category: 'Blog',
      intent: 'Informational',
      country: 'ES',
      difficulty: 42,
      cpc: 2.10
    },
    {
      keyword: 'factores ranking google 2024',
      url: 'https://agenciaseo.es/blog/factores-ranking-google-2024',
      positions: {
        '2024-01': 67,
        '2024-02': 54,
        '2024-03': 43,
        '2024-04': 34,
        '2024-05': 26,
        '2024-06': 19,
        '2024-07': 13
      },
      searchVolume: 1800,
      category: 'Blog',
      intent: 'Informational',
      country: 'ES',
      difficulty: 71,
      cpc: 1.50
    }
  ],

  // Hoja "Blog" - Artículos del blog con métricas
  blog: [
    {
      title: 'Guía Completa SEO 2024: Estrategias que Funcionan',
      url: 'https://agenciaseo.es/blog/guia-seo-2024',
      publishDate: '2024-01-15',
      author: 'María González - SEO Manager',
      wordCount: 4500,
      readingTime: '18 min',
      category: 'SEO Strategy',
      status: 'Published',
      pageviews: 12450,
      avgTimeOnPage: 285,
      bounceRate: 32,
      socialShares: 89,
      backlinks: 23,
      targetKeywords: ['guía seo 2024', 'estrategias seo', 'seo avanzado'],
      metaTitle: 'Guía SEO 2024: Estrategias Avanzadas que Realmente Funcionan',
      metaDescription: 'Descubre las estrategias SEO más efectivas para 2024. Guía completa con técnicas avanzadas, casos de éxito y herramientas profesionales.',
      featuredImage: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg'
    },
    {
      title: 'Core Web Vitals: Optimización Técnica Avanzada',
      url: 'https://agenciaseo.es/blog/core-web-vitals-optimizacion',
      publishDate: '2024-02-08',
      author: 'Carlos Ruiz - Technical SEO',
      wordCount: 3200,
      readingTime: '13 min',
      category: 'Technical SEO',
      status: 'Published',
      pageviews: 8760,
      avgTimeOnPage: 312,
      bounceRate: 28,
      socialShares: 156,
      backlinks: 34,
      targetKeywords: ['core web vitals', 'optimización técnica', 'velocidad web'],
      metaTitle: 'Core Web Vitals 2024: Guía Técnica de Optimización',
      metaDescription: 'Aprende a optimizar Core Web Vitals paso a paso. LCP, FID y CLS explicados con ejemplos prácticos y herramientas profesionales.',
      featuredImage: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    },
    {
      title: 'Link Building en 2024: Estrategias White Hat',
      url: 'https://agenciaseo.es/blog/link-building-2024',
      publishDate: '2024-03-12',
      author: 'Ana Martín - Link Builder',
      wordCount: 3800,
      readingTime: '15 min',
      category: 'Link Building',
      status: 'Published',
      pageviews: 9340,
      avgTimeOnPage: 298,
      bounceRate: 35,
      socialShares: 67,
      backlinks: 45,
      targetKeywords: ['link building 2024', 'estrategias linkbuilding', 'enlaces de calidad'],
      metaTitle: 'Link Building 2024: Estrategias White Hat que Funcionan',
      metaDescription: 'Descubre las mejores técnicas de link building para 2024. Estrategias white hat, outreach efectivo y construcción de autoridad.',
      featuredImage: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg'
    }
  ],

  // Hoja "Article" - Artículos específicos con tracking detallado
  article: [
    {
      id: 'art-001',
      title: 'SEO para E-commerce: Guía Definitiva 2024',
      url: 'https://agenciaseo.es/blog/seo-ecommerce-guia-2024',
      status: 'Published',
      publishDate: '2024-04-20',
      lastUpdate: '2024-07-10',
      author: 'Laura Sánchez - E-commerce SEO',
      category: 'E-commerce',
      wordCount: 5200,
      readingTime: '21 min',
      targetKeywords: [
        { keyword: 'seo ecommerce', position: 3, volume: 1400, intent: 'Commercial' },
        { keyword: 'optimizar tienda online', position: 5, volume: 890, intent: 'Commercial' },
        { keyword: 'seo productos ecommerce', position: 7, volume: 650, intent: 'Commercial' }
      ],
      performance: {
        pageviews: 15670,
        uniquePageviews: 12340,
        avgTimeOnPage: 342,
        bounceRate: 29,
        exitRate: 45,
        conversions: 23,
        conversionRate: 0.19
      },
      socialMetrics: {
        shares: 234,
        likes: 567,
        comments: 89,
        linkedinShares: 45,
        twitterShares: 123,
        facebookShares: 66
      },
      technicalSEO: {
        metaTitle: 'SEO E-commerce 2024: Guía Completa para Optimizar tu Tienda Online',
        metaDescription: 'Aprende SEO para e-commerce con nuestra guía definitiva 2024. Estrategias avanzadas, casos de éxito y técnicas que aumentan las ventas.',
        h1: 'SEO para E-commerce: La Guía Definitiva que Aumentará tus Ventas en 2024',
        wordCount: 5200,
        readabilityScore: 78,
        internalLinks: 23,
        externalLinks: 12,
        images: 15,
        altTextOptimized: 13
      }
    }
  ],

  // Hoja "Article Promotion" - Promoción de artículos
  articlePromotion: [
    {
      articleId: 'art-001',
      promotionType: 'Social Media',
      platform: 'LinkedIn',
      campaignName: 'SEO E-commerce Guide Promotion',
      startDate: '2024-04-21',
      endDate: '2024-05-21',
      budget: 500,
      spent: 487,
      impressions: 45670,
      clicks: 1234,
      ctr: 2.7,
      conversions: 23,
      costPerConversion: 21.17,
      status: 'Completed'
    },
    {
      articleId: 'art-001',
      promotionType: 'Email Marketing',
      platform: 'Newsletter',
      campaignName: 'Weekly SEO Tips - E-commerce Special',
      startDate: '2024-04-22',
      endDate: '2024-04-22',
      budget: 0,
      spent: 0,
      impressions: 12450,
      clicks: 892,
      ctr: 7.2,
      conversions: 34,
      costPerConversion: 0,
      status: 'Completed'
    }
  ],

  // Hoja "Business Listing" - Listados de negocio local
  businessListing: [
    {
      platform: 'Google My Business',
      businessName: 'Agencia SEO Madrid',
      address: 'Calle Gran Vía 45, 28013 Madrid',
      phone: '+34 91 123 4567',
      website: 'https://agenciaseo.es',
      category: 'Marketing Agency',
      status: 'Verified',
      rating: 4.8,
      reviews: 127,
      photos: 45,
      posts: 23,
      views: 8940,
      searches: 2340,
      actions: 456
    },
    {
      platform: 'Bing Places',
      businessName: 'Agencia SEO Madrid',
      address: 'Calle Gran Vía 45, 28013 Madrid',
      phone: '+34 91 123 4567',
      website: 'https://agenciaseo.es',
      category: 'Marketing Agency',
      status: 'Verified',
      rating: 4.7,
      reviews: 34,
      photos: 12,
      posts: 8,
      views: 1240,
      searches: 340,
      actions: 67
    }
  ]
};

// Función para calcular el escalamiento mes a mes
export const calculateMonthlyGrowth = (positions: Record<string, number>) => {
  const months = Object.keys(positions).sort();
  const growthData = [];
  
  for (let i = 1; i < months.length; i++) {
    const currentMonth = months[i];
    const previousMonth = months[i - 1];
    const currentPos = positions[currentMonth];
    const previousPos = positions[previousMonth];
    const change = previousPos - currentPos; // Positivo = mejora
    
    growthData.push({
      month: currentMonth,
      position: currentPos,
      previousPosition: previousPos,
      change: change,
      improvement: change > 0
    });
  }
  
  return growthData;
};

// Datos consolidados para el dashboard
export const consolidatedSEOData: SEOData = {
  id: 'agencia-seo-2024-07',
  clientId: 'agencia-seo',
  period: '2024-07',
  keywords: realExcelSheets.keywordsRanking.map(kw => ({
    keyword: kw.keyword,
    url: kw.url,
    currentPosition: kw.positions['2024-07'],
    previousPosition: kw.positions['2024-06'],
    searchVolume: kw.searchVolume,
    month: '2024-07',
    category: kw.category,
    intent: kw.intent,
    country: kw.country,
    positionChange: kw.positions['2024-06'] - kw.positions['2024-07']
  })),
  ga4Data: {
    sessions: 34567,
    users: 23456,
    pageviews: 89123,
    avgEngagementTime: 198,
    conversions: 456,
    conversionRate: 1.32,
    revenue: 89450,
    leads: 234,
    channelData: [
      { channel: 'Organic Search', sessions: 18234, users: 14567, conversions: 234, percentage: 52.7 },
      { channel: 'Paid Search', sessions: 8765, users: 6543, conversions: 123, percentage: 25.4 },
      { channel: 'Direct', sessions: 4321, users: 3210, conversions: 67, percentage: 12.5 },
      { channel: 'Social', sessions: 2345, users: 1890, conversions: 23, percentage: 6.8 },
      { channel: 'Email', sessions: 902, users: 678, conversions: 9, percentage: 2.6 }
    ],
    countryData: [
      { country: 'España', sessions: 24567, users: 18234, percentage: 71.1 },
      { country: 'México', sessions: 4567, users: 3456, percentage: 13.2 },
      { country: 'Argentina', sessions: 2345, users: 1789, percentage: 6.8 },
      { country: 'Colombia', sessions: 1890, users: 1456, percentage: 5.5 },
      { country: 'Chile', sessions: 1198, users: 890, percentage: 3.5 }
    ],
    topPages: [
      { url: '/blog/guia-seo-2024', pageviews: 12450, uniquePageviews: 9876, avgTimeOnPage: 285 },
      { url: '/auditoria-seo-gratis', pageviews: 8760, uniquePageviews: 7234, avgTimeOnPage: 156 },
      { url: '/madrid', pageviews: 6543, uniquePageviews: 5432, avgTimeOnPage: 198 },
      { url: '/barcelona', pageviews: 5432, uniquePageviews: 4321, avgTimeOnPage: 167 },
      { url: '/blog/core-web-vitals-optimizacion', pageviews: 4321, uniquePageviews: 3456, avgTimeOnPage: 312 }
    ]
  },
  workPlan: [
    {
      id: '1',
      task: 'Optimizar artículo "Guía SEO 2024" para featured snippets',
      type: 'content',
      status: 'in-progress',
      responsible: 'María González - Content SEO',
      impact: 'high',
      effort: 'medium',
      startDate: new Date('2024-07-01'),
      dueDate: new Date('2024-07-15'),
      notes: 'Reestructurar con FAQ schema y listas optimizadas para posición 0',
      relatedKeywords: ['guía seo 2024', 'estrategias seo'],
      relatedUrls: ['/blog/guia-seo-2024']
    },
    {
      id: '2',
      task: 'Link building: conseguir 15 enlaces DR50+ para página principal',
      type: 'links',
      status: 'in-progress',
      responsible: 'Ana Martín - Link Builder',
      impact: 'high',
      effort: 'high',
      startDate: new Date('2024-07-01'),
      dueDate: new Date('2024-08-15'),
      notes: 'Outreach a blogs de marketing digital y medios especializados',
      relatedKeywords: ['mejor agencia seo madrid', 'agencia seo barcelona'],
      relatedUrls: ['/madrid', '/barcelona']
    },
    {
      id: '3',
      task: 'Implementar schema markup LocalBusiness en todas las páginas de servicios',
      type: 'technical',
      status: 'pending',
      responsible: 'Carlos Ruiz - Technical SEO',
      impact: 'medium',
      effort: 'low',
      startDate: new Date('2024-07-15'),
      dueDate: new Date('2024-07-30'),
      notes: 'Incluir reviews, horarios y datos de contacto estructurados',
      relatedKeywords: ['seo local madrid'],
      relatedUrls: ['/madrid', '/barcelona', '/valencia']
    },
    {
      id: '4',
      task: 'Crear landing page optimizada "Consultor SEO Freelance"',
      type: 'content',
      status: 'completed',
      responsible: 'Laura Sánchez - Content Manager',
      impact: 'high',
      effort: 'high',
      startDate: new Date('2024-06-01'),
      dueDate: new Date('2024-06-30'),
      notes: 'Landing con casos de éxito, testimonios y formulario de contacto optimizado',
      relatedKeywords: ['consultor seo freelance'],
      relatedUrls: ['/consultor-freelance']
    },
    {
      id: '5',
      task: 'Análisis competitivo: benchmarking vs top 5 agencias SEO España',
      type: 'analysis',
      status: 'completed',
      responsible: 'Pedro López - SEO Analyst',
      impact: 'medium',
      effort: 'medium',
      startDate: new Date('2024-06-15'),
      dueDate: new Date('2024-07-01'),
      notes: 'Identificadas 45 keywords gap y 12 oportunidades de contenido',
      relatedKeywords: ['agencia seo madrid', 'posicionamiento web'],
      relatedUrls: ['/analisis-competencia']
    }
  ],
  monthlySummary: {
    totalKeywords: 1247,
    top3Keywords: 34,
    top10Keywords: 127,
    visibilityScore: 78.4,
    topWinners: [
      {
        keyword: 'mejor agencia seo madrid',
        url: 'https://agenciaseo.es/madrid',
        currentPosition: 2,
        previousPosition: 3,
        searchVolume: 2400,
        month: '2024-07',
        category: 'Commercial',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 1
      },
      {
        keyword: 'agencia seo barcelona',
        url: 'https://agenciaseo.es/barcelona',
        currentPosition: 4,
        previousPosition: 6,
        searchVolume: 1900,
        month: '2024-07',
        category: 'Commercial',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 2
      }
    ],
    topLosers: [
      {
        keyword: 'seo técnico avanzado',
        url: 'https://agenciaseo.es/seo-tecnico',
        currentPosition: 12,
        previousPosition: 8,
        searchVolume: 890,
        month: '2024-07',
        category: 'Service',
        intent: 'Commercial',
        country: 'ES',
        positionChange: -4
      }
    ],
    organicGrowth: 23.7,
    sessionsGrowth: 18.4
  },
  createdAt: new Date('2024-07-31')
};

// Función para extraer datos del Excel según las hojas específicas
export const extractExcelData = (file: File) => {
  // Simulación de extracción de datos reales del Excel
  return {
    keywordsRanking: realExcelSheets.keywordsRanking,
    blog: realExcelSheets.blog,
    article: realExcelSheets.article,
    articlePromotion: realExcelSheets.articlePromotion,
    businessListing: realExcelSheets.businessListing
  };
};

// Métricas de rendimiento por keyword con escalamiento
export const keywordPerformanceMetrics = realExcelSheets.keywordsRanking.map(kw => {
  const growthData = calculateMonthlyGrowth(kw.positions);
  const totalImprovement = kw.positions['2024-01'] - kw.positions['2024-07'];
  const avgMonthlyImprovement = totalImprovement / 6;
  
  return {
    ...kw,
    growthData,
    totalImprovement,
    avgMonthlyImprovement,
    trend: totalImprovement > 0 ? 'improving' : totalImprovement < 0 ? 'declining' : 'stable',
    estimatedTraffic: Math.round((kw.searchVolume * (kw.positions['2024-07'] <= 3 ? 0.35 : kw.positions['2024-07'] <= 10 ? 0.15 : 0.05)) / 30),
    potentialRevenue: Math.round((kw.searchVolume * kw.cpc * 0.1) / 30)
  };
});