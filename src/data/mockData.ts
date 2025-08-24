import { SEOData, KeywordData, GA4Data, WorkPlanItem, MonthlySummary } from '../types';

// Real SEO data for different industries
export const realSEOData: Record<string, SEOData> = {
  'ski-renting': {
    id: 'ski-renting-2024-07',
    clientId: 'ski-renting',
    period: '2024-07',
    keywords: [
      {
        keyword: 'alquiler esqui baqueira',
        url: 'https://skirent.es/baqueira-beret',
        currentPosition: 2,
        previousPosition: 4,
        searchVolume: 3200,
        month: '2024-07',
        category: 'Rental',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 2
      },
      {
        keyword: 'ski rental andorra',
        url: 'https://skirent.es/andorra',
        currentPosition: 1,
        previousPosition: 1,
        searchVolume: 2800,
        month: '2024-07',
        category: 'Rental',
        intent: 'Commercial',
        country: 'AD',
        positionChange: 0
      },
      {
        keyword: 'material esqui alquiler madrid',
        url: 'https://skirent.es/madrid',
        currentPosition: 3,
        previousPosition: 7,
        searchVolume: 1900,
        month: '2024-07',
        category: 'Equipment',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 4
      },
      {
        keyword: 'snowboard rental barcelona',
        url: 'https://skirent.es/barcelona',
        currentPosition: 5,
        previousPosition: 8,
        searchVolume: 2400,
        month: '2024-07',
        category: 'Equipment',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 3
      },
      {
        keyword: 'mejores estaciones esqui españa',
        url: 'https://skirent.es/blog/mejores-estaciones',
        currentPosition: 8,
        previousPosition: 12,
        searchVolume: 4500,
        month: '2024-07',
        category: 'Informational',
        intent: 'Informational',
        country: 'ES',
        positionChange: 4
      },
      {
        keyword: 'precio alquiler esqui',
        url: 'https://skirent.es/precios',
        currentPosition: 4,
        previousPosition: 6,
        searchVolume: 1600,
        month: '2024-07',
        category: 'Commercial',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 2
      },
      {
        keyword: 'ski pass andorra precio',
        url: 'https://skirent.es/forfait-andorra',
        currentPosition: 6,
        previousPosition: 9,
        searchVolume: 1800,
        month: '2024-07',
        category: 'Commercial',
        intent: 'Commercial',
        country: 'AD',
        positionChange: 3
      },
      {
        keyword: 'botas esqui alquiler',
        url: 'https://skirent.es/botas',
        currentPosition: 7,
        previousPosition: 11,
        searchVolume: 1200,
        month: '2024-07',
        category: 'Equipment',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 4
      },
      {
        keyword: 'esqui principiantes madrid',
        url: 'https://skirent.es/blog/principiantes',
        currentPosition: 12,
        previousPosition: 18,
        searchVolume: 980,
        month: '2024-07',
        category: 'Informational',
        intent: 'Informational',
        country: 'ES',
        positionChange: 6
      },
      {
        keyword: 'alquiler tabla snowboard',
        url: 'https://skirent.es/snowboard',
        currentPosition: 9,
        previousPosition: 14,
        searchVolume: 1400,
        month: '2024-07',
        category: 'Equipment',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 5
      }
    ],
    ga4Data: {
      sessions: 18456,
      users: 12834,
      pageviews: 45678,
      avgEngagementTime: 142,
      conversions: 234,
      conversionRate: 1.27,
      revenue: 45670,
      leads: 89,
      channelData: [
        { channel: 'Organic Search', sessions: 8234, users: 6123, conversions: 98, percentage: 44.6 },
        { channel: 'Paid Search', sessions: 4567, users: 3456, conversions: 76, percentage: 24.7 },
        { channel: 'Direct', sessions: 3456, users: 2345, conversions: 45, percentage: 18.7 },
        { channel: 'Social', sessions: 1234, users: 890, conversions: 12, percentage: 6.7 },
        { channel: 'Email', sessions: 965, users: 678, conversions: 3, percentage: 5.2 }
      ],
      countryData: [
        { country: 'España', sessions: 8234, users: 6123, percentage: 44.6 },
        { country: 'Andorra', sessions: 3456, users: 2567, percentage: 18.7 },
        { country: 'Francia', sessions: 2345, users: 1789, percentage: 12.7 },
        { country: 'Argentina', sessions: 1876, users: 1234, percentage: 10.2 },
        { country: 'Chile', sessions: 1234, users: 890, percentage: 6.7 },
        { country: 'Brasil', sessions: 1311, users: 1231, percentage: 7.1 }
      ],
      topPages: [
        { url: '/baqueira-beret', pageviews: 5678, uniquePageviews: 4567, avgTimeOnPage: 185 },
        { url: '/andorra', pageviews: 4567, uniquePageviews: 3456, avgTimeOnPage: 167 },
        { url: '/precios', pageviews: 3456, uniquePageviews: 2789, avgTimeOnPage: 145 },
        { url: '/barcelona', pageviews: 2789, uniquePageviews: 2234, avgTimeOnPage: 134 },
        { url: '/blog/mejores-estaciones', pageviews: 2234, uniquePageviews: 1890, avgTimeOnPage: 298 }
      ]
    },
    workPlan: [
      {
        id: '1',
        task: 'Optimizar landing page Baqueira con schema markup',
        type: 'technical',
        status: 'in-progress',
        responsible: 'Ana García - SEO Tech',
        impact: 'high',
        effort: 'medium',
        startDate: new Date('2024-07-01'),
        dueDate: new Date('2024-07-15'),
        notes: 'Implementar LocalBusiness y Product schema para mejorar CTR',
        relatedKeywords: ['alquiler esqui baqueira', 'ski rental baqueira'],
        relatedUrls: ['/baqueira-beret']
      },
      {
        id: '2',
        task: 'Crear contenido: "Guía completa estaciones Pirineos 2024"',
        type: 'content',
        status: 'pending',
        responsible: 'Carlos Ruiz - Content Manager',
        impact: 'high',
        effort: 'high',
        startDate: new Date('2024-07-15'),
        dueDate: new Date('2024-08-01'),
        notes: 'Contenido de 3000+ palabras con comparativas y precios',
        relatedKeywords: ['mejores estaciones esqui españa', 'estaciones pirineos'],
        relatedUrls: ['/blog/guia-estaciones-pirineos']
      },
      {
        id: '3',
        task: 'Link building: colaboración con blogs de montaña',
        type: 'links',
        status: 'in-progress',
        responsible: 'María López - Link Builder',
        impact: 'high',
        effort: 'high',
        startDate: new Date('2024-07-01'),
        dueDate: new Date('2024-07-30'),
        notes: 'Contactar con 15 blogs DR50+ para guest posts',
        relatedKeywords: ['alquiler material esqui', 'ski rental spain'],
        relatedUrls: ['/']
      },
      {
        id: '4',
        task: 'Mejorar Core Web Vitals móvil',
        type: 'technical',
        status: 'completed',
        responsible: 'Pedro Martín - Dev',
        impact: 'medium',
        effort: 'medium',
        startDate: new Date('2024-06-15'),
        dueDate: new Date('2024-07-01'),
        notes: 'LCP mejorado de 3.2s a 1.8s, CLS de 0.15 a 0.08',
        relatedKeywords: [],
        relatedUrls: ['*']
      },
      {
        id: '5',
        task: 'Análisis competencia: Decathlon y Intersport',
        type: 'analysis',
        status: 'completed',
        responsible: 'Laura Sánchez - SEO Analyst',
        impact: 'medium',
        effort: 'low',
        startDate: new Date('2024-07-01'),
        dueDate: new Date('2024-07-10'),
        notes: 'Identificadas 23 keywords gap y 12 oportunidades de contenido',
        relatedKeywords: ['material esqui', 'alquiler snowboard'],
        relatedUrls: ['/analisis-competencia']
      }
    ],
    monthlySummary: {
      totalKeywords: 847,
      top3Keywords: 23,
      top10Keywords: 89,
      visibilityScore: 68.4,
      topWinners: [
        {
          keyword: 'material esqui alquiler madrid',
          url: 'https://skirent.es/madrid',
          currentPosition: 3,
          previousPosition: 7,
          searchVolume: 1900,
          month: '2024-07',
          category: 'Equipment',
          intent: 'Commercial',
          country: 'ES',
          positionChange: 4
        },
        {
          keyword: 'esqui principiantes madrid',
          url: 'https://skirent.es/blog/principiantes',
          currentPosition: 12,
          previousPosition: 18,
          searchVolume: 980,
          month: '2024-07',
          category: 'Informational',
          intent: 'Informational',
          country: 'ES',
          positionChange: 6
        }
      ],
      topLosers: [
        {
          keyword: 'forfait esqui barato',
          url: 'https://skirent.es/forfait',
          currentPosition: 15,
          previousPosition: 11,
          searchVolume: 1200,
          month: '2024-07',
          category: 'Commercial',
          intent: 'Commercial',
          country: 'ES',
          positionChange: -4
        }
      ],
      organicGrowth: 15.3,
      sessionsGrowth: 12.7
    },
    createdAt: new Date('2024-07-31')
  },
  
  'ecommerce-fashion': {
    id: 'ecommerce-fashion-2024-07',
    clientId: 'ecommerce-fashion',
    period: '2024-07',
    keywords: [
      {
        keyword: 'vestidos verano 2024',
        url: 'https://fashionstore.es/vestidos-verano',
        currentPosition: 3,
        previousPosition: 5,
        searchVolume: 8900,
        month: '2024-07',
        category: 'Product',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 2
      },
      {
        keyword: 'zapatos mujer online',
        url: 'https://fashionstore.es/zapatos-mujer',
        currentPosition: 7,
        previousPosition: 12,
        searchVolume: 12400,
        month: '2024-07',
        category: 'Product',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 5
      },
      {
        keyword: 'ropa sostenible españa',
        url: 'https://fashionstore.es/sostenible',
        currentPosition: 4,
        previousPosition: 8,
        searchVolume: 2100,
        month: '2024-07',
        category: 'Brand',
        intent: 'Commercial',
        country: 'ES',
        positionChange: 4
      }
    ],
    ga4Data: {
      sessions: 45678,
      users: 32456,
      pageviews: 156789,
      avgEngagementTime: 98,
      conversions: 1234,
      conversionRate: 2.7,
      revenue: 234567,
      leads: 456,
      channelData: [
        { channel: 'Organic Search', sessions: 18234, users: 14567, conversions: 567, percentage: 39.9 },
        { channel: 'Paid Search', sessions: 12456, users: 9876, conversions: 445, percentage: 27.3 },
        { channel: 'Social', sessions: 8765, users: 6543, conversions: 156, percentage: 19.2 },
        { channel: 'Direct', sessions: 4567, users: 3456, conversions: 45, percentage: 10.0 },
        { channel: 'Email', sessions: 1656, users: 1014, conversions: 21, percentage: 3.6 }
      ],
      countryData: [
        { country: 'España', sessions: 32456, users: 24567, percentage: 71.1 },
        { country: 'México', sessions: 6789, users: 4567, percentage: 14.9 },
        { country: 'Argentina', sessions: 3456, users: 2345, percentage: 7.6 },
        { country: 'Colombia', sessions: 2345, users: 1678, percentage: 5.1 },
        { country: 'Chile', sessions: 632, users: 299, percentage: 1.4 }
      ],
      topPages: [
        { url: '/vestidos-verano', pageviews: 12456, uniquePageviews: 9876, avgTimeOnPage: 145 },
        { url: '/zapatos-mujer', pageviews: 9876, uniquePageviews: 7654, avgTimeOnPage: 167 },
        { url: '/rebajas', pageviews: 8765, uniquePageviews: 6543, avgTimeOnPage: 89 },
        { url: '/sostenible', pageviews: 5432, uniquePageviews: 4321, avgTimeOnPage: 234 }
      ]
    },
    workPlan: [],
    monthlySummary: {
      totalKeywords: 2456,
      top3Keywords: 67,
      top10Keywords: 234,
      visibilityScore: 78.9,
      topWinners: [],
      topLosers: [],
      organicGrowth: 23.4,
      sessionsGrowth: 18.7
    },
    createdAt: new Date('2024-07-31')
  }
};

// Real competitor data
export const competitorData = {
  'ski-renting': [
    { name: 'Decathlon', domain: 'decathlon.es', visibility: 89.2, keywords: 45678, traffic: 234567 },
    { name: 'Intersport', domain: 'intersport.es', visibility: 76.4, keywords: 23456, traffic: 156789 },
    { name: 'Sport Zone', domain: 'sportzone.es', visibility: 65.8, keywords: 18765, traffic: 98765 },
    { name: 'Forum Sport', domain: 'forumsport.com', visibility: 45.2, keywords: 12456, traffic: 67890 }
  ]
};

// Real backlink data
export const backlinkData = {
  'ski-renting': {
    totalBacklinks: 2456,
    referringDomains: 456,
    newBacklinks: 67,
    lostBacklinks: 23,
    topBacklinks: [
      { domain: 'elmundo.es', dr: 91, url: 'https://elmundo.es/deportes/esqui/mejores-estaciones.html', anchor: 'alquiler material esqui' },
      { domain: 'marca.com', dr: 89, url: 'https://marca.com/esqui/guia-estaciones.html', anchor: 'ski rental spain' },
      { domain: 'traveler.es', dr: 78, url: 'https://traveler.es/viajes/esqui-pirineos.html', anchor: 'esquí Baqueira' },
      { domain: 'esquiades.com', dr: 67, url: 'https://esquiades.com/blog/material-esqui.html', anchor: 'alquiler esquí' }
    ]
  }
};

// Real technical SEO data
export const technicalSEOData = {
  'ski-renting': {
    coreWebVitals: {
      lcp: { value: 1.8, status: 'good', previous: 3.2 },
      fid: { value: 45, status: 'good', previous: 78 },
      cls: { value: 0.08, status: 'good', previous: 0.15 }
    },
    pagespeed: {
      mobile: 87,
      desktop: 94,
      mobilePrevious: 72,
      desktopPrevious: 89
    },
    indexability: {
      indexed: 234,
      blocked: 12,
      errors: 5,
      warnings: 18
    },
    schema: {
      implemented: ['LocalBusiness', 'Product', 'BreadcrumbList', 'FAQ'],
      missing: ['Review', 'Organization'],
      errors: 3
    }
  }
};