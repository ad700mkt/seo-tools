export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'client';
  clientId?: string;
  avatar?: string;
}

export interface Client {
  id: string;
  name: string;
  logo?: string;
  brandColors: {
    primary: string;
    secondary: string;
  };
  currency: string;
  timezone: string;
  thresholds: {
    sessions: { good: number; warning: number };
    conversions: { good: number; warning: number };
    visibility: { good: number; warning: number };
  };
}

export interface SEOData {
  id: string;
  clientId: string;
  period: string;
  keywords: KeywordData[];
  ga4Data: GA4Data;
  workPlan: WorkPlanItem[];
  monthlySummary: MonthlySummary;
  createdAt: Date;
}

export interface KeywordData {
  keyword: string;
  url: string;
  currentPosition: number;
  previousPosition: number;
  searchVolume: number;
  month: string;
  category: string;
  intent: string;
  country: string;
  positionChange: number;
}

export interface GA4Data {
  sessions: number;
  users: number;
  pageviews: number;
  avgEngagementTime: number;
  conversions: number;
  conversionRate: number;
  revenue?: number;
  leads: number;
  channelData: ChannelData[];
  countryData: CountryData[];
  topPages: PageData[];
}

export interface ChannelData {
  channel: string;
  sessions: number;
  users: number;
  conversions: number;
  percentage: number;
}

export interface CountryData {
  country: string;
  sessions: number;
  users: number;
  percentage: number;
}

export interface PageData {
  url: string;
  pageviews: number;
  uniquePageviews: number;
  avgTimeOnPage: number;
}

export interface WorkPlanItem {
  id: string;
  task: string;
  type: 'technical' | 'content' | 'links' | 'analysis';
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  responsible: string;
  impact: 'high' | 'medium' | 'low';
  effort: 'high' | 'medium' | 'low';
  startDate: Date;
  dueDate: Date;
  notes?: string;
  relatedKeywords?: string[];
  relatedUrls?: string[];
}

export interface MonthlySummary {
  totalKeywords: number;
  top3Keywords: number;
  top10Keywords: number;
  visibilityScore: number;
  topWinners: KeywordData[];
  topLosers: KeywordData[];
  organicGrowth: number;
  sessionsGrowth: number;
}

export interface ImportMapping {
  id: string;
  clientId: string;
  name: string;
  excelMapping: {
    keywordColumn: string;
    urlColumn: string;
    positionColumn: string;
    volumeColumn: string;
    categoryColumn: string;
  };
  ga4Mapping: {
    sessionsColumn: string;
    usersColumn: string;
    conversionsColumn: string;
  };
}

export type Language = 'es' | 'ca' | 'en' | 'fr';

export interface Translation {
  [key: string]: {
    es: string;
    ca: string;
    en: string;
    fr: string;
  };
}