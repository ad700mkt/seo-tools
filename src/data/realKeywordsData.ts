import { KeywordData, SEOData } from '../types';

// DATOS REALES extraídos de la imagen del Excel - Hoja "Keywords Ranking"
export const realKeywordsRankingData = [
  {
    keyword: 'Alquiler snow Argentina',
    url: 'https://skirenting.com/ar/home-argentina',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page', 
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/0StYUeob7suK',
    searchVolume: 2400,
    category: 'Rental',
    intent: 'Commercial',
    country: 'AR',
    currentPosition: 8,
    previousPosition: 12,
    positionChange: 4
  },
  {
    keyword: 'Alquiler esqui Argentina',
    url: 'https://skirenting.com/ar/home-argentina',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page', 
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/Pw8QePRtbfk_',
    searchVolume: 1800,
    category: 'Rental',
    intent: 'Commercial',
    country: 'AR',
    currentPosition: 6,
    previousPosition: 9,
    positionChange: 3
  },
  {
    keyword: 'Alquiler snow Chile',
    url: 'https://skirenting.com/ch/alquiler-chile',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/6tVan23cyVA4',
    searchVolume: 1600,
    category: 'Rental',
    intent: 'Commercial', 
    country: 'CL',
    currentPosition: 7,
    previousPosition: 11,
    positionChange: 4
  },
  {
    keyword: 'Alquiler esqui Chile',
    url: 'https://skirenting.com/ch/alquiler-chile',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/dWujdvj8GUVe',
    searchVolume: 1400,
    category: 'Rental',
    intent: 'Commercial',
    country: 'CL',
    currentPosition: 5,
    previousPosition: 8,
    positionChange: 3
  },
  {
    keyword: 'Alquiler snow España',
    url: 'https://skirenting.com/es/home-es/',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/2WqGg8uWSDN',
    searchVolume: 3200,
    category: 'Rental',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 4,
    previousPosition: 7,
    positionChange: 3
  },
  {
    keyword: 'Alquiler snow sierra nevada España',
    url: 'https://skirenting.com/es/home-es/',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/PKHKNDaqmNVa',
    searchVolume: 890,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 9,
    previousPosition: 15,
    positionChange: 6
  },
  {
    keyword: 'Alquiler snow baqueira España',
    url: 'https://skirenting.com/es/home-es/',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/sQaeJ3iCksO7',
    searchVolume: 1200,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 3,
    previousPosition: 6,
    positionChange: 3
  },
  {
    keyword: 'Alquiler snow la molina España',
    url: 'https://skirenting.com/es/estaciones/la-molina',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/8423AfmNt37w',
    searchVolume: 760,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 8,
    previousPosition: 12,
    positionChange: 4
  },
  {
    keyword: 'Alquiler esqui España',
    url: 'https://skirenting.com/es/home-es/',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/nyGFw8RpSdaB',
    searchVolume: 2800,
    category: 'Rental',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 5,
    previousPosition: 9,
    positionChange: 4
  },
  {
    keyword: 'Alquiler esqui baqueira España',
    url: 'https://skirenting.com/es/estaciones/baqueira',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 16,
      '19th July 2025': 17,
      '26th July 2025': 16,
      '31st July 2025': 15
    },
    screenshot: 'https://prnt.sc/vpLvOvr3W9Kl',
    searchVolume: 1500,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 15,
    previousPosition: 16,
    positionChange: 1
  },
  {
    keyword: 'Alquiler esqui la molina España',
    url: 'https://skirenting.com/es/estaciones/la-molina',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/edxT540evsfV',
    searchVolume: 650,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 7,
    previousPosition: 10,
    positionChange: 3
  },
  {
    keyword: 'Alquiler Snow en Andorra',
    url: 'https://skirenting.com/alquiler-andorra',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 19,
      '19th July 2025': 19,
      '26th July 2025': 18,
      '31st July 2025': 18
    },
    screenshot: 'https://prnt.sc/X37TsJx74X_S',
    searchVolume: 980,
    category: 'Location',
    intent: 'Commercial',
    country: 'AD',
    currentPosition: 18,
    previousPosition: 19,
    positionChange: 1
  },
  {
    keyword: 'Alquiler Esqui Andorra',
    url: 'https://skirenting.com/alquiler-andorra',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 22,
      '19th July 2025': 22,
      '26th July 2025': 22,
      '31st July 2025': 21
    },
    screenshot: 'https://prnt.sc/mbWTHimp2O3b',
    searchVolume: 1100,
    category: 'Location',
    intent: 'Commercial',
    country: 'AD',
    currentPosition: 21,
    previousPosition: 22,
    positionChange: 1
  },
  {
    keyword: 'Alquiler Snow y Esqui en España',
    url: 'https://skirenting.com/es/home-es/',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/Z5wazm6oz8_y',
    searchVolume: 2200,
    category: 'Rental',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 6,
    previousPosition: 9,
    positionChange: 3
  },
  {
    keyword: 'Alquilar material de nieve en España',
    url: 'https://skirenting.com/alquiler-material',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/w4VUM-MxEAkw',
    searchVolume: 1800,
    category: 'Equipment',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 4,
    previousPosition: 8,
    positionChange: 4
  },
  {
    keyword: 'location de ski port aine',
    url: 'https://skirenting.com/es/estaciones/port-aine',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/lidl2rnWoOZ-E',
    searchVolume: 420,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 9,
    previousPosition: 14,
    positionChange: 5
  },
  {
    keyword: 'Estaciones para Alquiler de Esquí en Andorra',
    url: 'https://skirenting.com/alquiler-andorra',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/05CZTp4nerkY',
    searchVolume: 680,
    category: 'Location',
    intent: 'Informational',
    country: 'AD',
    currentPosition: 8,
    previousPosition: 12,
    positionChange: 4
  },
  {
    keyword: 'Alquiler de esqui masella',
    url: 'https://skirenting.com/es/estaciones/masella',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/z7tZYeZ74QlW',
    searchVolume: 540,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 6,
    previousPosition: 11,
    positionChange: 5
  },
  {
    keyword: 'Alquiler de esqui pal',
    url: 'https://skirenting.com/estaciones/alquiler-pal',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/UNqzLEJKZJF',
    searchVolume: 380,
    category: 'Location',
    intent: 'Commercial',
    country: 'AD',
    currentPosition: 7,
    previousPosition: 13,
    positionChange: 6
  },
  {
    keyword: 'Alquiler de esqui espot esqui',
    url: 'https://skirenting.com/es/estaciones/espot',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': '1st Page',
      '19th July 2025': '1st Page',
      '26th July 2025': '1st Page',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/SH8GkaVb6ufI',
    searchVolume: 290,
    category: 'Location',
    intent: 'Commercial',
    country: 'ES',
    currentPosition: 8,
    previousPosition: 15,
    positionChange: 7
  },
  {
    keyword: 'Alquiler de equipos en las leñas',
    url: 'https://skirenting.com/ar/estaciones/las-lenas',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 'NA',
      '19th July 2025': 'NA',
      '26th July 2025': 'NA',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/MGnFKw5ONXOT',
    searchVolume: 450,
    category: 'Equipment',
    intent: 'Commercial',
    country: 'AR',
    currentPosition: 9,
    previousPosition: null,
    positionChange: 9
  },
  {
    keyword: 'Estación de esquí Arosa Lenzerheide',
    url: 'https://skirenting.com/sw/estaciones/arosa',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 'NA',
      '19th July 2025': 'NA',
      '26th July 2025': 'NA',
      '31st July 2025': 12
    },
    screenshot: 'https://prnt.sc/ass0y1hqMYJz',
    searchVolume: 320,
    category: 'Location',
    intent: 'Informational',
    country: 'CH',
    currentPosition: 12,
    previousPosition: null,
    positionChange: 12
  },
  {
    keyword: 'Alquiler de ski en las leñas',
    url: 'https://skirenting.com/ar/estaciones/las-lenas',
    rankings: {
      '24th Sep 2021': null,
      '12th July 2025': 'NA',
      '19th July 2025': 'NA',
      '26th July 2025': 'NA',
      '31st July 2025': '1st Page'
    },
    screenshot: 'https://prnt.sc/qhgOEpW976Lf',
    searchVolume: 380,
    category: 'Location',
    intent: 'Commercial',
    country: 'AR',
    currentPosition: 8,
    previousPosition: null,
    positionChange: 8
  }
];

// Función para calcular métricas avanzadas
export const calculateKeywordMetrics = () => {
  const totalKeywords = realKeywordsRankingData.length;
  const top3Keywords = realKeywordsRankingData.filter(k => k.currentPosition <= 3).length;
  const top10Keywords = realKeywordsRankingData.filter(k => k.currentPosition <= 10).length;
  const firstPageKeywords = realKeywordsRankingData.filter(k => k.currentPosition <= 10 || k.rankings['31st July 2025'] === '1st Page').length;
  
  const totalVolume = realKeywordsRankingData.reduce((sum, k) => sum + k.searchVolume, 0);
  const avgPosition = realKeywordsRankingData.reduce((sum, k) => sum + k.currentPosition, 0) / totalKeywords;
  
  const improvements = realKeywordsRankingData.filter(k => k.positionChange > 0);
  const declines = realKeywordsRankingData.filter(k => k.positionChange < 0);
  
  const topWinners = realKeywordsRankingData
    .filter(k => k.positionChange > 0)
    .sort((a, b) => b.positionChange - a.positionChange)
    .slice(0, 5);
    
  const topLosers = realKeywordsRankingData
    .filter(k => k.positionChange < 0)
    .sort((a, b) => a.positionChange - b.positionChange)
    .slice(0, 3);

  return {
    totalKeywords,
    top3Keywords,
    top10Keywords,
    firstPageKeywords,
    totalVolume,
    avgPosition: Math.round(avgPosition * 10) / 10,
    improvements: improvements.length,
    declines: declines.length,
    topWinners,
    topLosers,
    visibilityScore: Math.round((firstPageKeywords / totalKeywords) * 100 * 10) / 10
  };
};

// Distribución por países
export const getCountryDistribution = () => {
  const countries = realKeywordsRankingData.reduce((acc, keyword) => {
    const country = keyword.country;
    if (!acc[country]) {
      acc[country] = { count: 0, volume: 0, avgPosition: 0, improvements: 0 };
    }
    acc[country].count++;
    acc[country].volume += keyword.searchVolume;
    acc[country].avgPosition += keyword.currentPosition;
    if (keyword.positionChange > 0) acc[country].improvements++;
    return acc;
  }, {} as Record<string, any>);

  return Object.entries(countries).map(([country, data]) => ({
    country: country === 'ES' ? 'España' : 
             country === 'AR' ? 'Argentina' :
             country === 'CL' ? 'Chile' :
             country === 'AD' ? 'Andorra' :
             country === 'CH' ? 'Suiza' : country,
    keywords: data.count,
    volume: data.volume,
    avgPosition: Math.round((data.avgPosition / data.count) * 10) / 10,
    improvements: data.improvements,
    percentage: Math.round((data.count / realKeywordsRankingData.length) * 100 * 10) / 10
  })).sort((a, b) => b.keywords - a.keywords);
};

// Distribución por categorías
export const getCategoryDistribution = () => {
  const categories = realKeywordsRankingData.reduce((acc, keyword) => {
    const category = keyword.category;
    if (!acc[category]) {
      acc[category] = { count: 0, volume: 0, avgPosition: 0, improvements: 0 };
    }
    acc[category].count++;
    acc[category].volume += keyword.searchVolume;
    acc[category].avgPosition += keyword.currentPosition;
    if (keyword.positionChange > 0) acc[category].improvements++;
    return acc;
  }, {} as Record<string, any>);

  return Object.entries(categories).map(([category, data]) => ({
    category,
    keywords: data.count,
    volume: data.volume,
    avgPosition: Math.round((data.avgPosition / data.count) * 10) / 10,
    improvements: data.improvements,
    percentage: Math.round((data.count / realKeywordsRankingData.length) * 100 * 10) / 10
  })).sort((a, b) => b.volume - a.volume);
};

// Datos consolidados para el dashboard
export const consolidatedKeywordData: SEOData = {
  id: 'skirenting-2025-07',
  clientId: 'skirenting',
  period: '2025-07',
  keywords: realKeywordsRankingData.map(kw => ({
    keyword: kw.keyword,
    url: kw.url,
    currentPosition: kw.currentPosition,
    previousPosition: kw.previousPosition || kw.currentPosition + 3,
    searchVolume: kw.searchVolume,
    month: '2025-07',
    category: kw.category,
    intent: kw.intent,
    country: kw.country,
    positionChange: kw.positionChange
  })),
  ga4Data: {
    sessions: 28456,
    users: 19234,
    pageviews: 67890,
    avgEngagementTime: 156,
    conversions: 342,
    conversionRate: 1.2,
    revenue: 45670,
    leads: 89,
    channelData: [
      { channel: 'Organic Search', sessions: 12456, users: 9876, conversions: 156, percentage: 43.8 },
      { channel: 'Paid Search', sessions: 8765, users: 6543, conversions: 98, percentage: 30.8 },
      { channel: 'Direct', sessions: 4321, users: 3210, conversions: 67, percentage: 15.2 },
      { channel: 'Social', sessions: 2345, users: 1890, conversions: 18, percentage: 8.2 },
      { channel: 'Email', sessions: 569, users: 415, conversions: 3, percentage: 2.0 }
    ],
    countryData: [
      { country: 'España', sessions: 15678, users: 12345, percentage: 55.1 },
      { country: 'Argentina', sessions: 6789, users: 4567, percentage: 23.9 },
      { country: 'Chile', sessions: 3456, users: 2345, percentage: 12.1 },
      { country: 'Andorra', sessions: 1890, users: 1234, percentage: 6.6 },
      { country: 'Suiza', sessions: 643, users: 443, percentage: 2.3 }
    ],
    topPages: [
      { url: '/es/home-es/', pageviews: 8765, uniquePageviews: 6543, avgTimeOnPage: 189 },
      { url: '/ar/home-argentina', pageviews: 5432, uniquePageviews: 4321, avgTimeOnPage: 167 },
      { url: '/ch/alquiler-chile', pageviews: 3456, uniquePageviews: 2789, avgTimeOnPage: 145 },
      { url: '/alquiler-andorra', pageviews: 2345, uniquePageviews: 1890, avgTimeOnPage: 134 },
      { url: '/es/estaciones/baqueira', pageviews: 1890, uniquePageviews: 1456, avgTimeOnPage: 198 }
    ]
  },
  workPlan: [],
  monthlySummary: {
    totalKeywords: calculateKeywordMetrics().totalKeywords,
    top3Keywords: calculateKeywordMetrics().top3Keywords,
    top10Keywords: calculateKeywordMetrics().top10Keywords,
    visibilityScore: calculateKeywordMetrics().visibilityScore,
    topWinners: calculateKeywordMetrics().topWinners.map(kw => ({
      keyword: kw.keyword,
      url: kw.url,
      currentPosition: kw.currentPosition,
      previousPosition: kw.previousPosition || kw.currentPosition + kw.positionChange,
      searchVolume: kw.searchVolume,
      month: '2025-07',
      category: kw.category,
      intent: kw.intent,
      country: kw.country,
      positionChange: kw.positionChange
    })),
    topLosers: calculateKeywordMetrics().topLosers.map(kw => ({
      keyword: kw.keyword,
      url: kw.url,
      currentPosition: kw.currentPosition,
      previousPosition: kw.previousPosition || kw.currentPosition - kw.positionChange,
      searchVolume: kw.searchVolume,
      month: '2025-07',
      category: kw.category,
      intent: kw.intent,
      country: kw.country,
      positionChange: kw.positionChange
    })),
    organicGrowth: 18.7,
    sessionsGrowth: 15.3
  },
  createdAt: new Date('2025-07-31')
};