import { Translation, Language } from '../types';

export const translations: Translation = {
  // Navigation
  'nav.dashboard': {
    es: 'Dashboard',
    ca: 'Tauler',
    en: 'Dashboard',
    fr: 'Tableau de bord'
  },
  'nav.reports': {
    es: 'Reportes',
    ca: 'Informes',
    en: 'Reports',
    fr: 'Rapports'
  },
  'nav.sop': {
    es: 'Plan de Trabajo',
    ca: 'Pla de Treball',
    en: 'Work Plan',
    fr: 'Plan de Travail'
  },
  'nav.import': {
    es: 'Importar',
    ca: 'Importar',
    en: 'Import',
    fr: 'Importer'
  },
  'nav.settings': {
    es: 'Configuración',
    ca: 'Configuració',
    en: 'Settings',
    fr: 'Paramètres'
  },

  // Dashboard
  'dashboard.executive': {
    es: 'Dashboard Ejecutivo',
    ca: 'Tauler Executiu',
    en: 'Executive Dashboard',
    fr: 'Tableau Exécutif'
  },
  'dashboard.detailed': {
    es: 'Dashboard Detallado',
    ca: 'Tauler Detallat',
    en: 'Detailed Dashboard',
    fr: 'Tableau Détaillé'
  },

  // KPIs
  'kpi.sessions': {
    es: 'Sesiones',
    ca: 'Sessions',
    en: 'Sessions',
    fr: 'Sessions'
  },
  'kpi.users': {
    es: 'Usuarios',
    ca: 'Usuaris',
    en: 'Users',
    fr: 'Utilisateurs'
  },
  'kpi.conversions': {
    es: 'Conversiones',
    ca: 'Conversions',
    en: 'Conversions',
    fr: 'Conversions'
  },
  'kpi.leads': {
    es: 'Leads',
    ca: 'Leads',
    en: 'Leads',
    fr: 'Prospects'
  },
  'kpi.visibility': {
    es: 'Visibilidad',
    ca: 'Visibilitat',
    en: 'Visibility',
    fr: 'Visibilité'
  },

  // Import
  'import.title': {
    es: 'Importar Datos SEO',
    ca: 'Importar Dades SEO',
    en: 'Import SEO Data',
    fr: 'Importer Données SEO'
  },
  'import.excel': {
    es: 'Archivo Excel',
    ca: 'Arxiu Excel',
    en: 'Excel File',
    fr: 'Fichier Excel'
  },
  'import.ga4': {
    es: 'Reportes GA4',
    ca: 'Informes GA4',
    en: 'GA4 Reports',
    fr: 'Rapports GA4'
  },

  // Work Plan
  'sop.title': {
    es: 'Plan de Trabajo SEO',
    ca: 'Pla de Treball SEO',
    en: 'SEO Work Plan',
    fr: 'Plan de Travail SEO'
  },
  'sop.pending': {
    es: 'Pendiente',
    ca: 'Pendent',
    en: 'Pending',
    fr: 'En attente'
  },
  'sop.inprogress': {
    es: 'En Progreso',
    ca: 'En Progrés',
    en: 'In Progress',
    fr: 'En cours'
  },
  'sop.completed': {
    es: 'Completado',
    ca: 'Completat',
    en: 'Completed',
    fr: 'Terminé'
  }
};

export const t = (key: string, lang: Language): string => {
  return translations[key]?.[lang] || key;
};