import React, { useState, useMemo } from 'react';
import { Select } from './ui';
import {
  BookOpen,
  Calendar,
  Clock,
  Users,
  Send,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  MessageSquare,
  Smartphone,
  ExternalLink,
  ChevronRight,
  Eye,
  Check,
  X,
  Heart,
  Flame,
  HelpCircle,
  Settings,
  Filter,
  Save,
  Bell,
  Search,
  Info,
  Copy,
  PartyPopper,
  Feather,
  Globe,
  Zap,
  ListChecks,
  ChevronLeft,
  Loader2,
  Wand2,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { ChurchTenant } from '../types/gloria';
import { PageHeader, PageHeaderAction, UnderlineTabs } from './ui';

export type DevotionalTone = 'pastoral' | 'exhortative_soft' | 'celebrative' | 'contemplative';
export type DevotionalDay =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

export interface DevotionalScripture {
  reference: string;
  quote: string;
}

export interface DevotionalContent {
  title: string;
  devotional: string;
  pushTitle: string;
  pushBody: string;
  scriptures: DevotionalScripture[];
}

export interface DevotionalAgendaItem {
  devotionalId: string;
  scheduleDate: string;
  dayOfWeek: DevotionalDay;
  scheduledAt: string;
  status: 'pending' | 'in_review' | 'approved' | 'sent' | 'error';
  audience: 'all' | 'youth' | 'women' | 'men' | 'kids';
  mode: 'automatic' | 'review';
  pushEnabled: boolean;
  whatsappEnabled: boolean;
  pushResult: 'delivered' | 'pending' | 'not_enabled' | 'error';
  whatsappResult: 'delivered' | 'pending' | 'not_enabled' | 'error';
  title?: string;
  isLate?: boolean;
  content?: DevotionalContent;
  reactions: {
    amen: number;
    edified: number;
    challenged: number;
    peace: number;
    reflect: number;
  };
  comments: Array<{
    id: string;
    authorName: string;
    role?: string;
    message: string;
    createdAt: string;
  }>;
}

export interface DevotionalDayConfig {
  dayOfWeek: DevotionalDay;
  titleHint: string;
  biblicalContext: string;
  tone: DevotionalTone;
}

export interface DevotionalWeeklyPlan {
  devotionalWeeklyPlanId: string;
  weekStartDate: string;
  isEnabled: boolean;
  themeWeek: string;
  daysOfWeek: DevotionalDay[];
  sendTime: string;
  timezone: string;
  audience: 'all' | 'youth' | 'women' | 'men' | 'kids';
  mode: 'automatic' | 'review';
  channels: {
    pushEnabled: boolean;
    whatsappEnabled: boolean;
  };
  dayConfigs: DevotionalDayConfig[];
}

export interface DevotionalHistoryItem {
  id: string;
  devotionalId: string;
  scheduleDate: string;
  attemptedAt: string;
  audience: string;
  themeWeek: string;
  title: string;
  overall: 'sent' | 'partial' | 'error';
  pushResult: 'delivered' | 'not_enabled' | 'error';
  whatsappResult: 'delivered' | 'not_enabled' | 'error';
}

interface DevotionalViewProps {
  church: ChurchTenant;
  onOpenAssistant?: (title: string, data: any) => void;
}

const ALL_DAYS: DevotionalDay[] = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

const ALL_TONES: Array<{
  id: DevotionalTone;
  title: string;
  subtitle: string;
  icon: any;
}> = [
  {
    id: 'pastoral',
    title: 'Pastoral',
    subtitle: 'Cuidado y guía edificante',
    icon: Heart,
  },
  {
    id: 'exhortative_soft',
    title: 'Exhortativo',
    subtitle: 'Llamado a la acción y fervor',
    icon: Flame,
  },
  {
    id: 'celebrative',
    title: 'Celebrativo',
    subtitle: 'Gozo, alabanza y gratitud',
    icon: PartyPopper,
  },
  {
    id: 'contemplative',
    title: 'Reflexivo',
    subtitle: 'Paz interior y meditación',
    icon: Feather,
  },
];

export interface TimezoneOption {
  id: string;
  label: string;
  offset: string;
  country: string;
}

export const AVAILABLE_TIMEZONES: TimezoneOption[] = [
  { id: 'America/Sao_Paulo', label: 'São Paulo / Brasília', offset: 'UTC-3', country: 'Brasil' },
  { id: 'America/Santiago', label: 'Santiago de Chile', offset: 'UTC-3', country: 'Chile' },
  { id: 'America/Bogota', label: 'Bogotá / Medellín', offset: 'UTC-5', country: 'Colombia' },
  { id: 'America/Mexico_City', label: 'Ciudad de México', offset: 'UTC-6', country: 'México' },
  { id: 'America/Lima', label: 'Lima / Callao', offset: 'UTC-5', country: 'Perú' },
  { id: 'America/Buenos_Aires', label: 'Buenos Aires / Córdoba', offset: 'UTC-3', country: 'Argentina' },
  { id: 'America/Caracas', label: 'Caracas / Maracaibo', offset: 'UTC-4', country: 'Venezuela' },
  { id: 'America/La_Paz', label: 'La Paz / Santa Cruz', offset: 'UTC-4', country: 'Bolivia' },
  { id: 'America/Guayaquil', label: 'Guayaquil / Quito', offset: 'UTC-5', country: 'Ecuador' },
  { id: 'America/Asuncion', label: 'Asunción', offset: 'UTC-3', country: 'Paraguay' },
  { id: 'America/Montevideo', label: 'Montevideo', offset: 'UTC-3', country: 'Uruguay' },
  { id: 'America/Panama', label: 'Ciudad de Panamá', offset: 'UTC-5', country: 'Panamá' },
  { id: 'America/Costa_Rica', label: 'San José', offset: 'UTC-6', country: 'Costa Rica' },
  { id: 'America/Guatemala', label: 'Ciudad de Guatemala', offset: 'UTC-6', country: 'Guatemala' },
  { id: 'America/Santo_Domingo', label: 'Santo Domingo', offset: 'UTC-4', country: 'Rep. Dominicana' },
  { id: 'America/New_York', label: 'Nueva York / Miami', offset: 'UTC-5', country: 'Estados Unidos' },
  { id: 'America/Chicago', label: 'Chicago / Dallas', offset: 'UTC-6', country: 'Estados Unidos' },
  { id: 'America/Los_Angeles', label: 'Los Ángeles / San Francisco', offset: 'UTC-8', country: 'Estados Unidos' },
  { id: 'Europe/Madrid', label: 'Madrid / Barcelona', offset: 'UTC+1', country: 'España' },
];

export const TIME_PRESETS = ['05:30', '06:00', '06:30', '07:00', '07:30', '08:00', '19:00', '20:00'];

export const SUGGESTED_THEMES = [
  'Mayordomía Fiel y Crecimiento en la Gracia',
  'El Poder de la Oración Perseverante en el Hogar',
  'Caminando por Fe y Obediencia en Cristo',
  'El Fruto del Espíritu en la Vida Cotidiana',
  'Sabiduría Divina y Paz en las Finanzas Bíblicas',
  'Fortaleza Espiritual y Esperanza en Tiempos de Prueba',
  'La Gracia Transformadora del Evangelio',
];

export const DAY_SUGGESTIONS: Record<string, { title: string; context: string; tone: DevotionalTone }> = {
  MONDAY: {
    title: 'Fundamento Bíblico: Fidelidad y Generosidad',
    context: '2 Corintios 9:6-8 sobre sembrar con generosidad y alegría en el reino de Dios.',
    tone: 'pastoral',
  },
  TUESDAY: {
    title: 'Paz de Dios en Medio de la Incertidumbre',
    context: 'Filipenses 4:6-7 sobre presentar nuestras oraciones confiadas delante del Padre.',
    tone: 'contemplative',
  },
  WEDNESDAY: {
    title: 'Lámpara es a Mis Pies Tu Palabra',
    context: 'Salmos 119:105 sobre la guía divina para tomar decisiones sabias en la familia.',
    tone: 'pastoral',
  },
  THURSDAY: {
    title: 'Administradores Fieles de la Multiforme Gracia',
    context: '1 Pedro 4:10 sobre poner cada talento al servicio mutuo de la comunidad.',
    tone: 'exhortative_soft',
  },
  FRIDAY: {
    title: 'Más que Vencedores en Todo Tiempo',
    context: 'Romanos 8:31-39 sobre la certeza inquebrantable del amor de Cristo Jesús.',
    tone: 'celebrative',
  },
  SATURDAY: {
    title: 'Descanso en Su Gracia y Comunión Familiar',
    context: 'Mateo 11:28-30 sobre venir a Jesús y hallar verdadero reposo para el alma.',
    tone: 'contemplative',
  },
  SUNDAY: {
    title: 'Adoración en Espíritu y Verdad en la Casa de Dios',
    context: 'Hebreos 10:23-25 sobre mantener firme la profesión de fe y congregarse con gozo.',
    tone: 'celebrative',
  },
};

export const getWeekRangeLabel = (mondayStr: string) => {
  try {
    const parts = mondayStr.split('-').map(Number);
    if (parts.length === 3) {
      const mon = new Date(parts[0], parts[1] - 1, parts[2]);
      const sun = new Date(mon);
      sun.setDate(mon.getDate() + 6);
      const fmt = (d: Date) => d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
      return `${fmt(mon)} al ${fmt(sun)}`;
    }
  } catch (_) {}
  return mondayStr;
};

export const shiftWeek = (currentMonday: string, deltaWeeks: number): string => {
  try {
    const parts = currentMonday.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + deltaWeeks * 7);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch (_) {
    return currentMonday;
  }
};

const INITIAL_PLAN: DevotionalWeeklyPlan = {
  devotionalWeeklyPlanId: 'plan-w41-2026',
  weekStartDate: '2026-10-05',
  isEnabled: true,
  themeWeek: 'Mayordomía Fiel y Crecimiento en la Gracia',
  daysOfWeek: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
  sendTime: '07:00',
  timezone: 'America/Santiago (UTC-3)',
  audience: 'all',
  mode: 'review',
  channels: {
    pushEnabled: true,
    whatsappEnabled: true,
  },
  dayConfigs: [
    {
      dayOfWeek: 'MONDAY',
      titleHint: 'El Principio de la Siembra y la Cosecha',
      biblicalContext: '2 Corintios 9:6-8 sobre la generosidad voluntaria en el corazón del creyente',
      tone: 'pastoral',
    },
    {
      dayOfWeek: 'TUESDAY',
      titleHint: 'Paz en Medio de la Ansiedad Financiera',
      biblicalContext: 'Filipenses 4:6-7 sobre presentar nuestras oraciones confiadas delante de Dios',
      tone: 'contemplative',
    },
    {
      dayOfWeek: 'WEDNESDAY',
      titleHint: 'Lámpara es a Mis Pies Tu Palabra',
      biblicalContext: 'Salmos 119:105 sobre la dirección divina para la toma de decisiones en el hogar',
      tone: 'pastoral',
    },
    {
      dayOfWeek: 'THURSDAY',
      titleHint: 'Administradores Fieles de la Multiforme Gracia',
      biblicalContext: '1 Pedro 4:10 sobre poner los talentos ministeriales al servicio de la congregación',
      tone: 'exhortative_soft',
    },
    {
      dayOfWeek: 'FRIDAY',
      titleHint: 'Más que Vencedores en Todo Tiempo',
      biblicalContext: 'Romanos 8:31-39 sobre la certeza inquebrantable de la fidelidad del Señor',
      tone: 'celebrative',
    },
  ],
};

const PREVIOUS_WEEK_PLAN: DevotionalWeeklyPlan = {
  ...INITIAL_PLAN,
  weekStartDate: '2026-09-28',
  themeWeek: 'El Poder de la Oración Perseverante',
  dayConfigs: [
    {
      dayOfWeek: 'MONDAY',
      titleHint: 'Clama a Mí y Yo te Responderé',
      biblicalContext: 'Jeremías 33:3 sobre la búsqueda constante de la presencia divina',
      tone: 'pastoral',
    },
    {
      dayOfWeek: 'TUESDAY',
      titleHint: 'Constantes en la Oración con Acción de Gracias',
      biblicalContext: 'Colosenses 4:2 sobre la perseverancia en la intercesión',
      tone: 'exhortative_soft',
    },
    {
      dayOfWeek: 'WEDNESDAY',
      titleHint: 'Juventud Ferviente en el Espíritu',
      biblicalContext: '1 Timoteo 4:12 sobre ser ejemplo de pureza y fe',
      tone: 'celebrative',
    },
    {
      dayOfWeek: 'THURSDAY',
      titleHint: 'Acercándonos Confiadamente al Trono de la Gracia',
      biblicalContext: 'Hebreos 4:16 sobre hallar oportuno socorro en tiempo de prueba',
      tone: 'contemplative',
    },
    {
      dayOfWeek: 'FRIDAY',
      titleHint: 'Orando en Todo Tiempo con Súplica',
      biblicalContext: 'Efesios 6:18 sobre la armadura y la vigilia espiritual',
      tone: 'pastoral',
    },
  ],
};

const INITIAL_AGENDA: DevotionalAgendaItem[] = [
  {
    devotionalId: 'dev-1',
    scheduleDate: '2026-10-05',
    dayOfWeek: 'MONDAY',
    scheduledAt: '2026-10-05T07:00:00Z',
    status: 'sent',
    audience: 'all',
    mode: 'review',
    pushEnabled: true,
    whatsappEnabled: true,
    pushResult: 'delivered',
    whatsappResult: 'delivered',
    title: 'El Principio de la Siembra y la Cosecha',
    isLate: false,
    content: {
      title: 'El Principio de la Siembra y la Cosecha',
      devotional:
        'La verdadera mayordomía bíblica no nace de la imposición ni de la escasez, sino de un corazón rendido ante la infinita gracia del Señor. Cuando sembramos con generosidad espiritual, tiempo, talentos y recursos materiales, participamos activamente de la edificación del Reino celestial. Recuerda hoy que Dios no solo bendice al dador alegre, sino que multiplica cada semilla sembrada con fe.',
      pushTitle: '📖 Devocional de Hoy: Sembrar con Alegría',
      pushBody: 'Dios es poderoso para hacer que abunde en vosotros toda gracia. Reflexiona en 2 Corintios 9:6-8.',
      scriptures: [
        {
          reference: '2 Corintios 9:6-7',
          quote:
            'Pero esto digo: El que siembra escasamente, también segará escasamente; y el que siembra generosamente, generosamente también segará. Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre.',
        },
      ],
    },
    reactions: {
      amen: 48,
      edified: 32,
      challenged: 14,
      peace: 25,
      reflect: 19,
    },
    comments: [
      {
        id: 'c1',
        authorName: 'María Eugenia Silva',
        role: 'Tesorería Central',
        message: '¡Amén! Un recordatorio oportuno para comenzar la semana con el corazón alineado a Su voluntad.',
        createdAt: '2026-10-05T07:35:00Z',
      },
      {
        id: 'c2',
        authorName: 'Carlos Mendoza',
        role: 'Ministerio de Alabanza',
        message: 'Tremenda palabra pastoral para no mirar las circunstancias sino al Dios de la provisión.',
        createdAt: '2026-10-05T08:12:00Z',
      },
      {
        id: 'c3',
        authorName: 'Claudia Valenzuela',
        role: 'Ministerio Infantil',
        message: 'Compartido también con los maestros de escuela bíblica. ¡Bendiciones!',
        createdAt: '2026-10-05T08:50:00Z',
      },
    ],
  },
  {
    devotionalId: 'dev-2',
    scheduleDate: '2026-10-06',
    dayOfWeek: 'TUESDAY',
    scheduledAt: '2026-10-06T07:00:00Z',
    status: 'in_review',
    audience: 'all',
    mode: 'review',
    pushEnabled: true,
    whatsappEnabled: true,
    pushResult: 'pending',
    whatsappResult: 'pending',
    title: 'Paz en Medio de la Ansiedad Financiera',
    isLate: true,
    content: {
      title: 'Paz en Medio de la Ansiedad Financiera',
      devotional:
        'En temporadas de incertidumbre económica y compromisos urgentes, nuestra naturaleza humana tiende a la angustia. No obstante, el apóstol Pablo nos exhorta a transformar cada inquietud en una oración confiada. La paz de Dios, que sobrepasa todo entendimiento, no elimina mágicamente los desafíos, pero custodia nuestros pensamientos y emociones en Cristo Jesús.',
      pushTitle: '🕊️ Devocional: Por nada estéis afanosos',
      pushBody: 'Sean conocidas vuestras peticiones delante de Dios en toda oración. Filipenses 4:6-7.',
      scriptures: [
        {
          reference: 'Filipenses 4:6-7',
          quote:
            'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.',
        },
      ],
    },
    reactions: {
      amen: 0,
      edified: 0,
      challenged: 0,
      peace: 0,
      reflect: 0,
    },
    comments: [],
  },
  {
    devotionalId: 'dev-3',
    scheduleDate: '2026-10-07',
    dayOfWeek: 'WEDNESDAY',
    scheduledAt: '2026-10-07T07:00:00Z',
    status: 'in_review',
    audience: 'all',
    mode: 'review',
    pushEnabled: true,
    whatsappEnabled: true,
    pushResult: 'pending',
    whatsappResult: 'pending',
    title: 'Lámpara es a Mis Pies Tu Palabra',
    isLate: false,
    content: {
      title: 'Lámpara es a Mis Pies Tu Palabra',
      devotional:
        'Tomar decisiones cotidianas requiere discernimiento espiritual. La Palabra viva de Dios no es un manual de normas rígidas, sino una antorcha que ilumina el siguiente paso en la senda. Cuando buscamos Su consejo antes de cualquier resolución ministerial o familiar, caminamos seguros bajo Su cobertura protectora.',
      pushTitle: '💡 Devocional: Luz en tu Camino',
      pushBody: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino. Salmos 119:105.',
      scriptures: [
        {
          reference: 'Salmo 119:105',
          quote: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.',
        },
      ],
    },
    reactions: { amen: 0, edified: 0, challenged: 0, peace: 0, reflect: 0 },
    comments: [],
  },
  {
    devotionalId: 'dev-4',
    scheduleDate: '2026-10-08',
    dayOfWeek: 'THURSDAY',
    scheduledAt: '2026-10-08T07:00:00Z',
    status: 'pending',
    audience: 'all',
    mode: 'review',
    pushEnabled: true,
    whatsappEnabled: true,
    pushResult: 'pending',
    whatsappResult: 'pending',
    title: 'Administradores Fieles de la Multiforme Gracia',
    isLate: false,
    content: {
      title: 'Administradores Fieles de la Multiforme Gracia',
      devotional:
        'Cada hermano y hermana en la congregación ha recibido un don particular otorgado por el Espíritu Santo. No somos dueños de estos dones, sino administradores comisionados. Servir con diligencia y sin jactancia honra al Padre y robustece los lazos de amor fraternal en el cuerpo de Cristo.',
      pushTitle: '🛡️ Devocional: Administradores de Gracia',
      pushBody: 'Cada uno según el don que ha recibido, minístrelo a los otros. 1 Pedro 4:10.',
      scriptures: [
        {
          reference: '1 Pedro 4:10',
          quote:
            'Cada uno según el don que ha recibido, minístrelo a los otros, como buenos administradores de la multiforme gracia de Dios.',
        },
      ],
    },
    reactions: { amen: 0, edified: 0, challenged: 0, peace: 0, reflect: 0 },
    comments: [],
  },
  {
    devotionalId: 'dev-5',
    scheduleDate: '2026-10-09',
    dayOfWeek: 'FRIDAY',
    scheduledAt: '2026-10-09T07:00:00Z',
    status: 'pending',
    audience: 'all',
    mode: 'review',
    pushEnabled: true,
    whatsappEnabled: true,
    pushResult: 'pending',
    whatsappResult: 'pending',
    title: 'Más que Vencedores en Todo Tiempo',
    isLate: false,
    content: {
      title: 'Más que Vencedores en Todo Tiempo',
      devotional:
        'Al cerrar la semana de trabajo y labores, reflexionamos en la victoria inalterable que tenemos en Cristo. Ni la escasez, ni la tribulación ni peligro alguno podrá separarnos del amor de Dios. Descansa en Su fidelidad este fin de semana.',
      pushTitle: '✨ Devocional: Victoria en Cristo',
      pushBody: '¿Quién nos separará del amor de Cristo? Antes, en todas estas cosas somos más que vencedores. Romanos 8:37.',
      scriptures: [
        {
          reference: 'Romanos 8:31, 37',
          quote:
            '¿Qué, pues, diremos a esto? Si Dios es por nosotros, ¿quién contra nosotros? Antes, en todas estas cosas somos más que vencedores por medio de aquel que nos amó.',
        },
      ],
    },
    reactions: { amen: 0, edified: 0, challenged: 0, peace: 0, reflect: 0 },
    comments: [],
  },
];

const INITIAL_HISTORY: DevotionalHistoryItem[] = [
  {
    id: 'hist-1',
    devotionalId: 'dev-old-1',
    scheduleDate: '2026-10-02',
    attemptedAt: '2026-10-02T07:00:15Z',
    audience: 'Todos',
    themeWeek: 'El Poder de la Oración Perseverante',
    title: 'Clama a Mí y Yo te Responderé',
    overall: 'sent',
    pushResult: 'delivered',
    whatsappResult: 'delivered',
  },
  {
    id: 'hist-2',
    devotionalId: 'dev-old-2',
    scheduleDate: '2026-10-01',
    attemptedAt: '2026-10-01T07:00:22Z',
    audience: 'Todos',
    themeWeek: 'El Poder de la Oración Perseverante',
    title: 'Constantes en la Oración con Acción de Gracias',
    overall: 'sent',
    pushResult: 'delivered',
    whatsappResult: 'delivered',
  },
  {
    id: 'hist-3',
    devotionalId: 'dev-old-3',
    scheduleDate: '2026-09-30',
    attemptedAt: '2026-09-30T07:00:40Z',
    audience: 'Jóvenes',
    themeWeek: 'El Poder de la Oración Perseverante',
    title: 'Juventud Ferviente en el Espíritu',
    overall: 'sent',
    pushResult: 'delivered',
    whatsappResult: 'delivered',
  },
  {
    id: 'hist-4',
    devotionalId: 'dev-old-4',
    scheduleDate: '2026-09-29',
    attemptedAt: '2026-09-29T07:01:10Z',
    audience: 'Todos',
    themeWeek: 'El Poder de la Oración Perseverante',
    title: 'Acercándonos Confiadamente al Trono de la Gracia',
    overall: 'partial',
    pushResult: 'delivered',
    whatsappResult: 'error',
  },
];

export const DevotionalView: React.FC<DevotionalViewProps> = ({ church, onOpenAssistant }) => {
  // Navigation Tabs: Configuración, Agenda Semanal, Historial de Envíos
  const [selectedTab, setSelectedTab] = useState<'config' | 'agenda' | 'history'>('config');

  // Plan State
  const [plan, setPlan] = useState<DevotionalWeeklyPlan>(INITIAL_PLAN);
  const [agenda, setAgenda] = useState<DevotionalAgendaItem[]>(INITIAL_AGENDA);
  const [history, setHistory] = useState<DevotionalHistoryItem[]>(INITIAL_HISTORY);

  // Filters for Agenda
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [audienceFilter, setAudienceFilter] = useState<string>('all');
  const [channelFilter, setChannelFilter] = useState<string>('all');

  // Config validation error
  const [configValidationError, setConfigValidationError] = useState<string | null>(null);
  const [isSavingPlan, setIsSavingPlan] = useState(false);

  // Review Modal State
  const [reviewingItem, setReviewingItem] = useState<DevotionalAgendaItem | null>(null);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDevotional, setEditedDevotional] = useState('');
  const [editedScriptureRef, setEditedScriptureRef] = useState('');
  const [editedScriptureQuote, setEditedScriptureQuote] = useState('');
  const [editedPushTitle, setEditedPushTitle] = useState('');
  const [editedPushBody, setEditedPushBody] = useState('');
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Community Insights Modal State
  const [communityItem, setCommunityItem] = useState<DevotionalAgendaItem | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Metrics
  const totalAgendaCount = agenda.length;
  const inReviewCount = agenda.filter((i) => i.status === 'in_review').length;
  const sentCount = agenda.filter((i) => i.status === 'sent').length;
  const errorCount = agenda.filter((i) => i.status === 'error').length;

  // Filtered Agenda Items
  const filteredAgenda = useMemo(() => {
    return agenda.filter((item) => {
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchAudience = audienceFilter === 'all' || item.audience === audienceFilter;
      const matchChannel =
        channelFilter === 'all' ||
        (channelFilter === 'push' && item.pushEnabled) ||
        (channelFilter === 'whatsapp' && item.whatsappEnabled);
      return matchStatus && matchAudience && matchChannel;
    });
  }, [agenda, statusFilter, audienceFilter, channelFilter]);

  // Open Review Dialog
  const handleOpenReview = (item: DevotionalAgendaItem) => {
    setReviewingItem(item);
    setEditedTitle(item.content?.title || item.title || '');
    setEditedDevotional(item.content?.devotional || '');
    setEditedScriptureRef(item.content?.scriptures[0]?.reference || '');
    setEditedScriptureQuote(item.content?.scriptures[0]?.quote || '');
    setEditedPushTitle(item.content?.pushTitle || '');
    setEditedPushBody(item.content?.pushBody || '');
  };

  // Save Edits in Pastoral Review
  const handleSaveReview = () => {
    if (!reviewingItem) return;
    setAgenda((prev) =>
      prev.map((item) => {
        if (item.devotionalId === reviewingItem.devotionalId) {
          return {
            ...item,
            title: editedTitle,
            content: {
              title: editedTitle,
              devotional: editedDevotional,
              pushTitle: editedPushTitle,
              pushBody: editedPushBody,
              scriptures: [
                {
                  reference: editedScriptureRef,
                  quote: editedScriptureQuote,
                },
              ],
            },
          };
        }
        return item;
      })
    );
    showToast('Borrador pastoral actualizado con éxito.');
    setReviewingItem(null);
  };

  // Approve Devotional
  const handleApproveDevotional = () => {
    if (!reviewingItem) return;
    setAgenda((prev) =>
      prev.map((item) => {
        if (item.devotionalId === reviewingItem.devotionalId) {
          return {
            ...item,
            status: 'approved',
            title: editedTitle,
            isLate: false,
            content: {
              title: editedTitle,
              devotional: editedDevotional,
              pushTitle: editedPushTitle,
              pushBody: editedPushBody,
              scriptures: [
                {
                  reference: editedScriptureRef,
                  quote: editedScriptureQuote,
                },
              ],
            },
          };
        }
        return item;
      })
    );
    showToast(`Devocional "${editedTitle}" aprobado para envío automático.`);
    setReviewingItem(null);
  };

  // Regenerate Devotional using pastoral helper
  const handleRegenerate = (devotionalId: string) => {
    setIsRegenerating(true);
    setTimeout(() => {
      setAgenda((prev) =>
        prev.map((item) => {
          if (item.devotionalId === devotionalId) {
            return {
              ...item,
              title: `Renovación: ${item.title || 'Llamados a la Gracia'}`,
              content: item.content
                ? {
                    ...item.content,
                    title: `Renovación: ${item.content.title}`,
                    devotional:
                      'Una nueva perspectiva pastoral sobre este pasaje: Cuando permitimos que la presencia de Dios dirija nuestras decisiones cotidianas, experimentamos descanso verdadero y gozo inagotable en cada área de la congregación.',
                  }
                : undefined,
            };
          }
          return item;
        })
      );
      setIsRegenerating(false);
      showToast('Devocional regenerado con nueva iluminación pastoral.');
      if (reviewingItem) {
        setReviewingItem(null);
      }
    }, 800);
  };

  // Add Comment in Community sheet
  const handleAddCommunityComment = () => {
    if (!communityItem || !newCommentText.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      authorName: church.pastorName || 'Pastor Principal',
      role: 'Pastoral',
      message: newCommentText.trim(),
      createdAt: new Date().toISOString(),
    };
    setAgenda((prev) =>
      prev.map((item) => {
        if (item.devotionalId === communityItem.devotionalId) {
          return {
            ...item,
            comments: [newComment, ...item.comments],
          };
        }
        return item;
      })
    );
    setCommunityItem((prev) => (prev ? { ...prev, comments: [newComment, ...prev.comments] } : null));
    setNewCommentText('');
    showToast('Comentario pastoral publicado.');
  };

  // Toggle Day Selection in Configuration
  const handleToggleDay = (day: DevotionalDay) => {
    const isSelected = plan.daysOfWeek.includes(day);
    let newDays: DevotionalDay[];
    if (isSelected) {
      if (plan.daysOfWeek.length <= 1) {
        showToast('Debes mantener al menos un día activo en la semana.');
        return;
      }
      newDays = plan.daysOfWeek.filter((d) => d !== day);
    } else {
      newDays = [...plan.daysOfWeek, day];
    }

    // Ensure day config exists for newly activated days
    let newConfigs = [...plan.dayConfigs];
    if (!isSelected && !newConfigs.some((cfg) => cfg.dayOfWeek === day)) {
      newConfigs.push({
        dayOfWeek: day,
        titleHint: '',
        biblicalContext: '',
        tone: 'pastoral',
      });
    }

    setPlan({
      ...plan,
      daysOfWeek: newDays,
      dayConfigs: newConfigs,
    });
  };

  // Update specific day config field
  const handleUpdateDayConfig = (
    day: DevotionalDay,
    field: 'titleHint' | 'biblicalContext' | 'tone',
    value: string
  ) => {
    const updatedConfigs = plan.dayConfigs.map((cfg) => {
      if (cfg.dayOfWeek === day) {
        return { ...cfg, [field]: value };
      }
      return cfg;
    });

    if (!updatedConfigs.some((cfg) => cfg.dayOfWeek === day)) {
      updatedConfigs.push({
        dayOfWeek: day,
        titleHint: field === 'titleHint' ? value : '',
        biblicalContext: field === 'biblicalContext' ? value : '',
        tone: field === 'tone' ? (value as DevotionalTone) : 'pastoral',
      });
    }

    setPlan({
      ...plan,
      dayConfigs: updatedConfigs,
    });
  };

  // Copy from Previous Week (devotional_copy_previous_week)
  const handleCopyPreviousWeek = () => {
    setPlan({
      ...plan,
      themeWeek: PREVIOUS_WEEK_PLAN.themeWeek,
      daysOfWeek: PREVIOUS_WEEK_PLAN.daysOfWeek,
      dayConfigs: PREVIOUS_WEEK_PLAN.dayConfigs.map((cfg) => ({ ...cfg })),
    });
    showToast('Configuración copiada exitosamente desde la semana anterior.');
  };

  // Auto-fill biblical suggestions for all active days
  const handleAutoFillBiblicalSuggestions = () => {
    const updated = plan.dayConfigs.map((cfg) => {
      const suggestion = DAY_SUGGESTIONS[cfg.dayOfWeek];
      if (suggestion) {
        return {
          ...cfg,
          titleHint: cfg.titleHint.trim() ? cfg.titleHint : suggestion.title,
          biblicalContext: cfg.biblicalContext.trim() ? cfg.biblicalContext : suggestion.context,
          tone: cfg.tone || suggestion.tone,
        };
      }
      return cfg;
    });

    setPlan({
      ...plan,
      dayConfigs: updated,
    });
    showToast('Sugerencias bíblicas aplicadas a los días activos.');
  };

  // Suggest single day
  const handleSuggestSingleDay = (day: DevotionalDay) => {
    const suggestion = DAY_SUGGESTIONS[day];
    if (!suggestion) return;
    handleUpdateDayConfig(day, 'titleHint', suggestion.title);
    handleUpdateDayConfig(day, 'biblicalContext', suggestion.context);
    handleUpdateDayConfig(day, 'tone', suggestion.tone);
    showToast(`Sugerencia bíblica aplicada a ${getDayNameEs(day)}.`);
  };

  // Clear single day
  const handleClearSingleDay = (day: DevotionalDay) => {
    handleUpdateDayConfig(day, 'titleHint', '');
    handleUpdateDayConfig(day, 'biblicalContext', '');
    showToast(`Campos de ${getDayNameEs(day)} restablecidos.`);
  };

  // Navigate / Change plan week
  const handleChangeWeek = (delta: number) => {
    const newMonday = shiftWeek(plan.weekStartDate, delta);
    setPlan({
      ...plan,
      weekStartDate: newMonday,
      devotionalWeeklyPlanId: `plan-${newMonday}`,
    });
    showToast(`Visualizando semana del ${newMonday}`);
  };

  // Validate Plan on Save (validateDevotionalPlan)
  const handleSavePlan = () => {
    if (plan.isEnabled) {
      if (!plan.themeWeek.trim()) {
        setConfigValidationError('El tema de la semana es obligatorio.');
        return;
      }

      if (plan.daysOfWeek.length === 0) {
        setConfigValidationError('Selecciona al menos un día de la semana.');
        return;
      }

      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(plan.sendTime.trim())) {
        setConfigValidationError('Hora inválida. Usa el selector de horario (formato HH:mm).');
        return;
      }

      if (!plan.audience) {
        setConfigValidationError('Selecciona la audiencia.');
        return;
      }

      if (!plan.channels.pushEnabled && !plan.channels.whatsappEnabled) {
        setConfigValidationError('Habilita al menos un canal de envío (Notificación Push o WhatsApp).');
        return;
      }

      // Check completeness for each active day
      for (const day of plan.daysOfWeek) {
        const cfg = plan.dayConfigs.find((c) => c.dayOfWeek === day);
        const dayName = getDayNameEs(day);
        if (!cfg || !cfg.titleHint.trim()) {
          setConfigValidationError(`Completa el título sugerido para ${dayName}.`);
          return;
        }
        if (!cfg.biblicalContext.trim()) {
          setConfigValidationError(`Completa el contexto bíblico para ${dayName}.`);
          return;
        }
      }
    }

    setConfigValidationError(null);
    setIsSavingPlan(true);

    setTimeout(() => {
      setIsSavingPlan(false);
      showToast('Configuración del plan semanal guardada con éxito.');
      setSelectedTab('agenda');
    }, 550);
  };

  const getDayNameEs = (day: string) => {
    switch (day) {
      case 'MONDAY':
        return 'Lunes';
      case 'TUESDAY':
        return 'Martes';
      case 'WEDNESDAY':
        return 'Miércoles';
      case 'THURSDAY':
        return 'Jueves';
      case 'FRIDAY':
        return 'Viernes';
      case 'SATURDAY':
        return 'Sábado';
      case 'SUNDAY':
        return 'Domingo';
      default:
        return day;
    }
  };

  const getAudienceLabel = (aud: string) => {
    switch (aud) {
      case 'all':
        return 'Toda la congregación';
      case 'youth':
        return 'Jóvenes';
      case 'women':
        return 'Damas';
      case 'men':
        return 'Caballeros';
      case 'kids':
        return 'Niños';
      default:
        return aud;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-60 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-gloria-subtitle animate-fade-in border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header matching Gloria Finance devotional_screen.dart */}
      <PageHeader
        eyebrow="Vida Espiritual & Discipulado · Gloria Finance"
        title="Devocionales"
        subtitle="Planificación semanal, revisión doctrinal, entrega multicanal e interacciones comunitarias."
        icon={<BookOpen className="w-5 h-5" />}
        actions={
          <>
            <PageHeaderAction
              variant={selectedTab === 'config' ? 'primary' : 'secondary'}
              icon={<Settings className="w-4 h-4" />}
              onClick={() => setSelectedTab('config')}
            >
              Configurar Plan
            </PageHeaderAction>
            {onOpenAssistant && (
              <PageHeaderAction
                variant="outline"
                icon={<Sparkles className="w-4 h-4 text-amber-500" />}
                onClick={() =>
                  onOpenAssistant('Plan de Devocionales', {
                    plan,
                    agendaSummary: {
                      totalAgendaCount,
                      inReviewCount,
                      sentCount,
                    },
                  })
                }
              >
                Asistencia Doctrinal AI
              </PageHeaderAction>
            )}
          </>
        }
      />

      {/* Overview Metric Panel (DevotionalOverviewPanel) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#462371]" />
              <h3 className="font-bold text-slate-900 text-sm font-gloria-title">
                Semana: {plan.weekStartDate} ({getWeekRangeLabel(plan.weekStartDate)})
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-purple-50 text-[#462371] text-[10px] font-bold uppercase">
                {plan.mode === 'review' ? 'Con revisión pastoral' : 'Automático'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-gloria-subtitle">
              {plan.daysOfWeek.length} días configurados · {getAudienceLabel(plan.audience)} · {plan.sendTime} hrs ·{' '}
              {plan.timezone}
            </p>
          </div>

          <button
            onClick={() => setSelectedTab('config')}
            className="text-xs text-[#462371] hover:underline font-bold flex items-center gap-1 font-gloria-title"
          >
            <span>Ajustar días, contextos y canales</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Cards: Total, En revisión, Enviados, Errores */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-500 block font-gloria-title">
              Total Programados
            </span>
            <span className="text-xl font-black text-slate-900 font-mono mt-0.5 block">
              {totalAgendaCount}
            </span>
            <span className="text-[10px] text-slate-400">Días activos en la semana</span>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
            <span className="text-[10px] uppercase font-bold text-amber-800 block font-gloria-title">
              En Revisión
            </span>
            <span className="text-xl font-black text-amber-900 font-mono mt-0.5 block">
              {inReviewCount}
            </span>
            <span className="text-[10px] text-amber-700">Requieren aprobación del pastor</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
            <span className="text-[10px] uppercase font-bold text-emerald-800 block font-gloria-title">
              Enviados
            </span>
            <span className="text-xl font-black text-emerald-900 font-mono mt-0.5 block">
              {sentCount}
            </span>
            <span className="text-[10px] text-emerald-700">Despachados a la congregación</span>
          </div>

          <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200/70">
            <span className="text-[10px] uppercase font-bold text-rose-800 block font-gloria-title">
              Errores
            </span>
            <span className="text-xl font-black text-rose-900 font-mono mt-0.5 block">
              {errorCount}
            </span>
            <span className="text-[10px] text-rose-700">Fallas de entrega</span>
          </div>
        </div>
      </div>

      {/* Tabs Controller: Configuración, Agenda Semanal, Historial de Envíos */}
      <UnderlineTabs<'config' | 'agenda' | 'history'>
        activeTab={selectedTab}
        onChange={setSelectedTab}
        tabs={[
          {
            id: 'config',
            label: 'Configuración',
            icon: <Settings className="w-4 h-4" />,
          },
          {
            id: 'agenda',
            label: 'Agenda Semanal',
            icon: <Calendar className="w-4 h-4" />,
          },
          {
            id: 'history',
            label: 'Historial de Envíos',
            icon: <Clock className="w-4 h-4" />,
          },
        ]}
      />

      {/* ========================================================================= */}
      {/* TAB 1: AGENDA SEMANAL                                                     */}
      {/* ========================================================================= */}
      {selectedTab === 'agenda' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-700 font-gloria-title">Filtrar Agenda:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs focus:outline-none focus:border-[#462371]"
              >
                <option value="all">Todos los estados</option>
                <option value="in_review">En revisión</option>
                <option value="approved">Aprobados</option>
                <option value="sent">Enviados</option>
                <option value="pending">Pendientes</option>
              </Select>

              <Select
                value={audienceFilter}
                onChange={(e) => setAudienceFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs focus:outline-none focus:border-[#462371]"
              >
                <option value="all">Toda la congregación</option>
                <option value="youth">Jóvenes</option>
                <option value="women">Damas</option>
                <option value="men">Caballeros</option>
                <option value="kids">Niños</option>
              </Select>

              <Select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs focus:outline-none focus:border-[#462371]"
              >
                <option value="all">Todos los canales</option>
                <option value="push">Notificación App (Push)</option>
                <option value="whatsapp">Mensaje WhatsApp</option>
              </Select>
            </div>
          </div>

          {/* Agenda Day Cards List */}
          <div className="space-y-3">
            {filteredAgenda.map((item) => {
              const isSent = item.status === 'sent';
              const isInReview = item.status === 'in_review';
              const isApproved = item.status === 'approved';

              return (
                <div
                  key={item.devotionalId}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#462371]/40 transition-all space-y-3 text-xs"
                >
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#462371] flex items-center justify-center font-bold text-xs shrink-0 font-gloria-title">
                        {getDayNameEs(item.dayOfWeek).slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm font-gloria-title">
                            {getDayNameEs(item.dayOfWeek)} · {item.scheduleDate}
                          </h4>
                          {item.isLate && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold flex items-center gap-1 font-gloria-title">
                              <AlertTriangle className="w-3 h-3 text-rose-600" />
                              Aprobación urgente
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 font-gloria-subtitle">
                          Programado para {plan.sendTime} hrs · Audiencia: {getAudienceLabel(item.audience)}
                        </p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-gloria-title ${
                          isSent
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : isInReview
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : isApproved
                            ? 'bg-blue-50 text-blue-800 border border-blue-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {isSent
                          ? 'Enviado'
                          : isInReview
                          ? 'En revisión pastoral'
                          : isApproved
                          ? 'Aprobado para despacho'
                          : 'Pendiente'}
                      </span>
                    </div>
                  </div>

                  {/* Devotional Body / Preview */}
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm font-gloria-title">
                      {item.content?.title || item.title || 'Sin título asignado'}
                    </h5>
                    <p className="text-slate-600 mt-1 line-clamp-2 font-gloria-subtitle leading-relaxed">
                      {item.content?.devotional}
                    </p>
                    {item.content?.scriptures[0] && (
                      <p className="text-[11px] text-purple-900 font-semibold mt-1">
                        📖 {item.content.scriptures[0].reference}
                      </p>
                    )}
                  </div>

                  {/* Channels & Action Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 text-[11px]">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-slate-500 font-medium">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        <span>Push App:</span>
                        <strong className={item.pushResult === 'delivered' ? 'text-emerald-600' : 'text-slate-700'}>
                          {item.pushResult === 'delivered' ? 'Entregado' : 'Habilitado'}
                        </strong>
                      </span>

                      <span className="flex items-center gap-1 text-slate-500 font-medium">
                        <Send className="w-3.5 h-3.5 text-slate-400" />
                        <span>WhatsApp:</span>
                        <strong
                          className={item.whatsappResult === 'delivered' ? 'text-emerald-600' : 'text-slate-700'}
                        >
                          {item.whatsappResult === 'delivered' ? 'Entregado' : 'Habilitado'}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Community Feedback Button */}
                      <button
                        onClick={() => setCommunityItem(item)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold flex items-center gap-1.5 transition-colors font-gloria-title"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#462371]" />
                        <span>Comunidad ({item.reactions.amen + item.reactions.edified + item.comments.length})</span>
                      </button>

                      {/* Regenerate Button */}
                      <button
                        onClick={() => handleRegenerate(item.devotionalId)}
                        disabled={isRegenerating}
                        title="Regenerar devocional con IA"
                        className="p-1.5 rounded-xl border border-slate-200 hover:bg-purple-50 text-[#462371] transition-colors"
                      >
                        <RotateCcw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      </button>

                      {/* Review / Detail Button */}
                      <button
                        onClick={() => handleOpenReview(item)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#462371] hover:bg-purple-900 text-white font-bold flex items-center gap-1 transition-all font-gloria-title shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Revisar / Editar</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: HISTORIAL DE ENVÍOS                                                */}
      {/* ========================================================================= */}
      {selectedTab === 'history' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden text-xs">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-sm font-gloria-title">Registro de Envíos Históricos</h3>
                <p className="text-[11px] text-slate-500 font-gloria-subtitle">
                  Auditoría completa de entregas automáticas y respuestas de servidores
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] font-gloria-title">
                  <tr>
                    <th className="py-3 px-4">Fecha Programada</th>
                    <th className="py-3 px-4">Título del Devocional</th>
                    <th className="py-3 px-4">Tema Semanal</th>
                    <th className="py-3 px-4">Audiencia</th>
                    <th className="py-3 px-4 text-center">Canales</th>
                    <th className="py-3 px-4 text-center">Resultado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-gloria-subtitle">
                  {history.map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/90 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {h.scheduleDate}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white font-gloria-title">
                        {h.title}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{h.themeWeek}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{h.audience}</td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5 text-[10px]">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">Push</span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">WhatsApp</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            h.overall === 'sent'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {h.overall === 'sent' ? '100% Entregado' : 'Parcial'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: CONFIGURACIÓN SEMANAL (100% FIEL A GLORIA FINANCE)                 */}
      {/* ========================================================================= */}
      {selectedTab === 'config' && (
        <div className="space-y-5 text-xs font-sans">
          {/* Validation Alert */}
          {configValidationError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between gap-3 animate-fade-in shadow-xs">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{configValidationError}</span>
              </div>
              <button
                onClick={() => setConfigValidationError(null)}
                className="p-1 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors"
                title="Cerrar advertencia"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 0. Selector y Navegación de Semana a Planificar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100/70 text-[#462371] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-[#462371]" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block font-gloria-title">
                  Semana a Planificar
                </span>
                <h4 className="font-bold text-slate-900 text-sm font-gloria-title">
                  Semana del {getWeekRangeLabel(plan.weekStartDate)}
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-stretch md:self-auto">
              <button
                type="button"
                onClick={() => handleChangeWeek(-1)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1 transition-colors font-gloria-title"
                title="Semana anterior"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl">
                <span className="text-[11px] text-slate-500 font-medium">Lunes:</span>
                <input
                  type="date"
                  value={plan.weekStartDate}
                  onChange={(e) => {
                    if (e.target.value) {
                      setPlan({
                        ...plan,
                        weekStartDate: e.target.value,
                        devotionalWeeklyPlanId: `plan-${e.target.value}`,
                      });
                    }
                  }}
                  className="bg-transparent text-xs font-bold font-mono text-slate-900 focus:outline-none cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={() => handleChangeWeek(1)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1 transition-colors font-gloria-title"
                title="Semana siguiente"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={handleCopyPreviousWeek}
                className="px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs font-gloria-title"
                title="Copiar configuración de la semana anterior"
              >
                <Copy className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copiar semana anterior</span>
              </button>
            </div>
          </div>

          {/* 1. Summary Card (_SummaryCard) */}
          <div className="p-4 rounded-2xl bg-[#f8f5fc] border border-purple-200/80 space-y-1.5">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-[#462371] text-sm font-gloria-title">
                Semana: {plan.weekStartDate}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-purple-200 text-[#462371] font-bold text-[10px] font-gloria-title">
                {plan.daysOfWeek.length} Días activos
              </span>
            </div>
            <p className="text-slate-700 font-gloria-subtitle text-xs">
              Se enviarán <strong>{plan.daysOfWeek.length}</strong> devocionales a <strong>{getAudienceLabel(plan.audience)}</strong> a las <strong>{plan.sendTime} hrs</strong> ({plan.timezone}).
            </p>
            {plan.mode === 'review' ? (
              <p className="text-[11px] text-[#462371] font-semibold pt-1 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#462371] shrink-0" />
                <span>Los devocionales no se enviarán hasta ser aprobados por la supervisión pastoral.</span>
              </p>
            ) : (
              <p className="text-[11px] text-emerald-700 font-semibold pt-1 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>En modo automático, los devocionales se despacharán a la hora fijada sin requerir intervención.</span>
              </p>
            )}
          </div>

          {/* 2. Quick Guide Card (_QuickGuideCard) */}
          <div className="p-3.5 rounded-xl bg-[#f8f8fb] border border-slate-200 flex items-start gap-2.5 text-slate-600 font-gloria-subtitle text-[11px] leading-relaxed">
            <Info className="w-4 h-4 text-[#462371] shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block mb-0.5 font-gloria-title">Guía rápida de planificación:</strong>
              <p>
                <strong>Activar plan semanal:</strong> enciende o apaga los devocionales de esta semana.<br />
                <strong>Forma de envío:</strong> Automático envía sin aprobación; Con revisión requiere aprobación pastoral antes del despacho.
              </p>
            </div>
          </div>

          {/* 3. Main Config Sections: 2 Columns on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Card: Service Switch, Theme, Time, Timezone & Audience */}
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              {/* Service Switch (Activar esta semana) */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-bold text-slate-900 font-gloria-title text-sm">
                    Activar esta semana
                  </h4>
                  <p className="text-[11px] text-slate-500 font-gloria-subtitle">
                    Enciende o apaga el flujo de devocionales de esta semana
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plan.isEnabled}
                    onChange={(e) => setPlan({ ...plan, isEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#462371]"></div>
                </label>
              </div>

              {/* Theme of the Week */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-900 text-xs font-gloria-title">
                    Tema de la semana <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {plan.themeWeek.length} caracteres
                  </span>
                </div>
                <input
                  type="text"
                  value={plan.themeWeek}
                  onChange={(e) => setPlan({ ...plan, themeWeek: e.target.value })}
                  placeholder="ej: Mayordomía Fiel y Crecimiento en la Gracia"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900 focus:outline-none focus:border-[#462371] text-xs transition-colors"
                />

                {/* Suggestions chips for Theme */}
                <div className="mt-2 space-y-1">
                  <span className="text-[10px] text-slate-400 block">Sugerencias bíblicas frecuentes:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_THEMES.slice(0, 4).map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setPlan({ ...plan, themeWeek: theme })}
                        className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-purple-50 hover:text-[#462371] text-slate-600 text-[10px] transition-colors border border-slate-200 text-left truncate max-w-xs"
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Send Time & Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Send Time */}
                <div>
                  <label className="font-bold text-slate-900 block mb-1 text-xs font-gloria-title">
                    Hora de envío (HH:mm) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={plan.sendTime}
                      onChange={(e) => setPlan({ ...plan, sendTime: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold font-mono text-slate-900 focus:outline-none focus:border-[#462371] text-xs"
                    />
                  </div>

                  {/* Time Presets */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {TIME_PRESETS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setPlan({ ...plan, sendTime: t })}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                          plan.sendTime === t
                            ? 'bg-emerald-600 text-white font-bold'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Audience Dropdown */}
                <div>
                  <label className="font-bold text-slate-900 block mb-1 text-xs font-gloria-title">
                    Audiencia <span className="text-rose-500">*</span>
                  </label>
                  <Select
                    value={plan.audience}
                    onChange={(e) => setPlan({ ...plan, audience: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900 focus:outline-none focus:border-[#462371] text-xs"
                  >
                    <option value="all">Todos (Toda la congregación)</option>
                    <option value="youth">Jóvenes (Ministerio Juvenil)</option>
                    <option value="women">Damas (Ministerio Femenino)</option>
                    <option value="men">Caballeros (Hombres de Valor)</option>
                    <option value="kids">Niños (Escuela Dominical)</option>
                  </Select>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Destinatarios del mensaje devocional
                  </span>
                </div>
              </div>

              {/* Timezone Selector (Field from gloria_finance_front) */}
              <div className="pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-900 text-xs font-gloria-title flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#462371]" />
                    <span>Zona horaria de la iglesia</span>
                  </label>
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Hora local: {new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <Select
                  value={plan.timezone}
                  onChange={(e) => setPlan({ ...plan, timezone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900 focus:outline-none focus:border-[#462371] text-xs"
                >
                  {AVAILABLE_TIMEZONES.map((tz) => (
                    <option key={tz.id} value={tz.id}>
                      {tz.label} ({tz.offset}) — {tz.country}
                    </option>
                  ))}
                </Select>
                <span className="text-[10px] text-slate-500 mt-1 block font-gloria-subtitle">
                  Hora local de la iglesia: {plan.timezone}
                </span>
              </div>
            </div>

            {/* Right Card: Operation Mode (DevotionalModeSelector) & Delivery Channels (_ChannelToggleRow) */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              {/* Operation Mode Selector matching DevotionalModeSelector */}
              <div>
                <label className="font-bold text-slate-900 block mb-2 text-xs font-gloria-title">
                  Cómo se envía
                </label>
                <div className="space-y-2">
                  {/* Automatic Mode */}
                  <div
                    onClick={() => setPlan({ ...plan, mode: 'automatic' })}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      plan.mode === 'automatic'
                        ? 'border-[#462371] bg-purple-50/50 shadow-xs ring-1 ring-[#462371]/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          plan.mode === 'automatic'
                            ? 'border-[#462371] bg-[#462371]'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {plan.mode === 'automatic' && (
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs font-gloria-title">
                            Automático
                          </span>
                          <Zap className={`w-4 h-4 ${plan.mode === 'automatic' ? 'text-[#462371]' : 'text-slate-400'}`} />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-tight font-gloria-subtitle">
                          Se genera y se envía directo sin aprobación previa
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Pastoral Review Mode */}
                  <div
                    onClick={() => setPlan({ ...plan, mode: 'review' })}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      plan.mode === 'review'
                        ? 'border-[#462371] bg-purple-50/50 shadow-xs ring-1 ring-[#462371]/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          plan.mode === 'review'
                            ? 'border-[#462371] bg-[#462371]'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {plan.mode === 'review' && (
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs font-gloria-title">
                            Con revisión pastoral
                          </span>
                          <ListChecks className={`w-4 h-4 ${plan.mode === 'review' ? 'text-[#462371]' : 'text-slate-400'}`} />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-tight font-gloria-subtitle">
                          Se genera y espera tu aprobación pastoral antes de despachar
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Channels matching _ChannelToggleRow */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="font-bold text-slate-900 block text-xs font-gloria-title">
                  Canales de Entrega
                </label>

                {/* Push Row */}
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Smartphone className="w-4 h-4 text-[#462371] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs font-gloria-title">
                        Notificación por app móvil
                      </h5>
                      <p className="text-[10px] text-slate-500 leading-tight">
                        Se envía dentro de la app para la experiencia del miembro.
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={plan.channels.pushEnabled}
                      onChange={(e) =>
                        setPlan({
                          ...plan,
                          channels: { ...plan.channels, pushEnabled: e.target.checked },
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#462371]"></div>
                  </label>
                </div>

                {/* WhatsApp Row */}
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Send className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs font-gloria-title">
                        Mensaje por WhatsApp
                      </h5>
                      <p className="text-[10px] text-slate-500 leading-tight">
                        Se envía por WhatsApp a miembros con consentimiento.
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={plan.channels.whatsappEnabled}
                      onChange={(e) =>
                        setPlan({
                          ...plan,
                          channels: { ...plan.channels, whatsappEnabled: e.target.checked },
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#462371]"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Días de la semana Selector (FilterChips matching Gloria Finance) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm font-gloria-title">
                  Días de la semana
                </h4>
                <p className="text-[11px] text-slate-500 font-gloria-subtitle">
                  Selecciona los días en los que se despachará el devocional a la congregación
                </p>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] text-slate-400 font-medium">Preajustes:</span>
                <button
                  type="button"
                  onClick={() => {
                    const days: DevotionalDay[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
                    setPlan({ ...plan, daysOfWeek: days });
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold font-gloria-title transition-colors"
                >
                  Lun a Vie
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const days: DevotionalDay[] = [...ALL_DAYS];
                    setPlan({ ...plan, daysOfWeek: days });
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold font-gloria-title transition-colors"
                >
                  Toda la semana (7 días)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const days: DevotionalDay[] = ['SATURDAY', 'SUNDAY'];
                    setPlan({ ...plan, daysOfWeek: days });
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold font-gloria-title transition-colors"
                >
                  Fin de semana
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const days: DevotionalDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY'];
                    setPlan({ ...plan, daysOfWeek: days });
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold font-gloria-title transition-colors"
                >
                  Lun, Mié, Vie
                </button>
              </div>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ALL_DAYS.map((day) => {
                const isSelected = plan.daysOfWeek.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleToggleDay(day)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border font-gloria-title ${
                      isSelected
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    )}
                    <span>{getDayNameEs(day)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Configuración por Día (_DayConfigGrid & _DayConfigCard) */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm font-gloria-title">
                  Configuración por día
                </h4>
                <p className="text-[11px] text-slate-500 font-gloria-subtitle">
                  Define el título sugerido, pasaje bíblico y tono pastoral para cada devocional
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAutoFillBiblicalSuggestions}
                  className="px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 transition-colors font-gloria-title shadow-2xs"
                  title="Completar automáticamente títulos y pasajes basados en el tema de la semana"
                >
                  <Wand2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Sugerir bíblicos con IA</span>
                </button>
                <span className="text-[11px] text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-xl">
                  {plan.daysOfWeek.length} días configurados
                </span>
              </div>
            </div>

            {/* Grid of Day Config Cards (3 columns on Desktop, 1 on Mobile matching _DayConfigGrid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {plan.daysOfWeek.map((day) => {
                const config = plan.dayConfigs.find((c) => c.dayOfWeek === day) || {
                  dayOfWeek: day,
                  titleHint: '',
                  biblicalContext: '',
                  tone: 'pastoral' as DevotionalTone,
                };

                const isComplete =
                  config.titleHint.trim().length > 0 &&
                  config.biblicalContext.trim().length > 0 &&
                  config.tone.trim().length > 0;

                const activeToneObj =
                  ALL_TONES.find((t) => t.id === config.tone) || ALL_TONES[0];

                return (
                  <div
                    key={day}
                    className="bg-white p-4.5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3.5 flex flex-col justify-between transition-all hover:border-slate-300"
                  >
                    <div className="space-y-3">
                      {/* Card Header: Day Title & Completo/Incompleto Badge */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#462371]" />
                          <h5 className="font-bold text-slate-900 text-sm font-gloria-title">
                            {getDayNameEs(day)}
                          </h5>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-gloria-title border ${
                            isComplete
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          {isComplete ? 'Completo' : 'Incompleto'}
                        </span>
                      </div>

                      {/* Field 1: Título sugerido (devotional_day_title_hint) */}
                      <div>
                        <label className="font-bold text-slate-700 block mb-1 text-[11px] font-gloria-title">
                          Título sugerido <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={config.titleHint}
                          onChange={(e) =>
                            handleUpdateDayConfig(day, 'titleHint', e.target.value)
                          }
                          placeholder="ej: El Principio de la Siembra y la Cosecha"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#462371] font-medium text-slate-900 transition-colors"
                        />
                      </div>

                      {/* Field 2: Contexto bíblico (devotional_day_biblical_context - maxLines: 4) */}
                      <div>
                        <label className="font-bold text-slate-700 block mb-1 text-[11px] font-gloria-title">
                          Contexto bíblico <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={4}
                          value={config.biblicalContext}
                          onChange={(e) =>
                            handleUpdateDayConfig(day, 'biblicalContext', e.target.value)
                          }
                          placeholder="ej: 2 Corintios 9:6-8 sobre la generosidad voluntaria en el corazón del creyente..."
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#462371] font-gloria-subtitle leading-relaxed text-slate-800 transition-colors"
                        />
                      </div>

                      {/* Field 3: Tono del mensaje (devotional_day_tone) */}
                      <div>
                        <label className="font-bold text-slate-700 block mb-1.5 text-[11px] font-gloria-title">
                          Tono del mensaje
                        </label>

                        {/* Tone Selector matching DevotionalToneSelector */}
                        <div className="grid grid-cols-2 gap-1.5">
                          {ALL_TONES.map((tone) => {
                            const isSelected = config.tone === tone.id;
                            const IconComp = tone.icon;
                            return (
                              <button
                                key={tone.id}
                                type="button"
                                onClick={() =>
                                  handleUpdateDayConfig(day, 'tone', tone.id)
                                }
                                className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                                  isSelected
                                    ? 'bg-purple-100/70 border-[#462371] text-[#462371] font-bold shadow-2xs'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'bg-[#462371] text-white'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  <IconComp className="w-3.5 h-3.5" />
                                </div>
                                <span className="text-[11px] truncate">{tone.title}</span>
                              </button>
                            );
                          })}
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1 italic font-gloria-subtitle">
                          {activeToneObj.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Day Card Footer Quick Actions */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <button
                        type="button"
                        onClick={() => handleSuggestSingleDay(day)}
                        className="text-[#462371] hover:underline font-bold flex items-center gap-1 font-gloria-title"
                      >
                        <Sparkles className="w-3 h-3 text-[#462371]" />
                        <span>Sugerir con IA</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClearSingleDay(day)}
                        className="text-slate-400 hover:text-rose-600 flex items-center gap-1 transition-colors"
                        title="Limpiar campos de este día"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Limpiar</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6. Form Save Action Button matching Gloria Finance */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setSelectedTab('agenda')}
              className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-xs transition-colors font-gloria-subtitle"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={isSavingPlan}
              onClick={handleSavePlan}
              className={`px-7 py-3 rounded-xl bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white font-bold text-xs shadow-md shadow-purple-950/20 transition-all hover:scale-[1.01] font-gloria-title flex items-center gap-2 ${
                isSavingPlan ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isSavingPlan ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Guardando...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Guardar configuración</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: PASTORAL REVIEW & EDIT (DevotionalReviewScreen)                  */}
      {/* ========================================================================= */}
      {reviewingItem && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in font-sans">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200 text-xs">
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
              <div>
                <span className="text-[10px] font-bold text-[#462371] uppercase tracking-wider block font-gloria-title">
                  Supervisión Doctrinal · {getDayNameEs(reviewingItem.dayOfWeek)} {reviewingItem.scheduleDate}
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-gloria-title">
                  Revisión Pastoral del Devocional
                </h3>
              </div>
              <button
                onClick={() => setReviewingItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              {/* Title */}
              <div>
                <label className="font-bold text-slate-900 block mb-1 font-gloria-title">
                  Título del Devocional <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold text-sm focus:outline-none focus:border-[#462371]"
                />
              </div>

              {/* Devotional Body */}
              <div>
                <label className="font-bold text-slate-900 block mb-1 font-gloria-title">
                  Mensaje & Reflexión Pastoral <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={5}
                  value={editedDevotional}
                  onChange={(e) => setEditedDevotional(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371] font-gloria-subtitle leading-relaxed text-xs"
                />
              </div>

              {/* Scripture Reference & Quote */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-1">
                  <label className="font-bold text-slate-900 block mb-1 font-gloria-title">
                    Cita Bíblica
                  </label>
                  <input
                    type="text"
                    value={editedScriptureRef}
                    onChange={(e) => setEditedScriptureRef(e.target.value)}
                    placeholder="ej: Filipenses 4:6-7"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold focus:outline-none focus:border-[#462371]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="font-bold text-slate-900 block mb-1 font-gloria-title">
                    Texto del Pasaje
                  </label>
                  <input
                    type="text"
                    value={editedScriptureQuote}
                    onChange={(e) => setEditedScriptureQuote(e.target.value)}
                    placeholder="Texto bíblico completo..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                  />
                </div>
              </div>

              {/* Push Notification preview */}
              <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200/60 space-y-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#462371]" />
                  <h4 className="font-bold text-[#462371] text-xs font-gloria-title">
                    Vista Previa Notificación Push (Teléfono del Miembro)
                  </h4>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={editedPushTitle}
                    onChange={(e) => setEditedPushTitle(e.target.value)}
                    placeholder="Título de la notificación"
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#462371]"
                  />
                  <input
                    type="text"
                    value={editedPushBody}
                    onChange={(e) => setEditedPushBody(e.target.value)}
                    placeholder="Cuerpo breve de la notificación"
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#462371]"
                  />
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleRegenerate(reviewingItem.devotionalId)}
                className="px-4 py-2 rounded-xl border border-purple-200 bg-white hover:bg-purple-50 text-[#462371] font-bold flex items-center gap-1.5 transition-colors font-gloria-title"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Regenerar con IA</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveReview}
                  className="px-4 py-2 rounded-xl text-slate-700 hover:bg-slate-200 font-bold transition-colors font-gloria-title"
                >
                  Guardar Borrador
                </button>
                <button
                  type="button"
                  onClick={handleApproveDevotional}
                  className="px-5 py-2.5 rounded-xl bg-[#3bd501] hover:bg-[#32b901] text-slate-900 font-bold text-xs shadow-sm transition-all hover:scale-[1.01] font-gloria-title flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Aprobar para Envío</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: COMMUNITY INSIGHTS (DevotionalCommunityInsightsSheet)            */}
      {/* ========================================================================= */}
      {communityItem && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in font-sans">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200 text-xs">
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
              <div>
                <span className="text-[10px] font-bold text-[#462371] uppercase tracking-wider block font-gloria-title">
                  Retroalimentación de la Congregación
                </span>
                <h3 className="text-base font-bold text-slate-900 font-gloria-title">
                  {communityItem.title}
                </h3>
              </div>
              <button
                onClick={() => setCommunityItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-5">
              {/* Spiritual Reactions Grid */}
              <div>
                <h4 className="font-bold text-slate-900 text-xs font-gloria-title mb-2.5">
                  Reacciones Espirituales de los Miembros
                </h4>
                <div className="grid grid-cols-5 gap-2 text-center">
                  <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-200/60">
                    <span className="text-lg">🙏</span>
                    <span className="font-bold text-slate-900 text-sm block mt-1 font-mono">
                      {communityItem.reactions.amen}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Amén</span>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60">
                    <span className="text-lg">💡</span>
                    <span className="font-bold text-slate-900 text-sm block mt-1 font-mono">
                      {communityItem.reactions.edified}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Edificado</span>
                  </div>

                  <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/60">
                    <span className="text-lg">⚡</span>
                    <span className="font-bold text-slate-900 text-sm block mt-1 font-mono">
                      {communityItem.reactions.challenged}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Desafiado</span>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60">
                    <span className="text-lg">🕊️</span>
                    <span className="font-bold text-slate-900 text-sm block mt-1 font-mono">
                      {communityItem.reactions.peace}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Paz</span>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/60">
                    <span className="text-lg">📖</span>
                    <span className="font-bold text-slate-900 text-sm block mt-1 font-mono">
                      {communityItem.reactions.reflect}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Reflexión</span>
                  </div>
                </div>
              </div>

              {/* Congregational Comments */}
              <div>
                <h4 className="font-bold text-slate-900 text-xs font-gloria-title mb-2.5">
                  Testimonios & Comentarios ({communityItem.comments.length})
                </h4>
                {communityItem.comments.length === 0 ? (
                  <p className="text-slate-400 italic text-center py-6">
                    Aún no hay comentarios para este devocional.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {communityItem.comments.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 font-gloria-title">
                              {c.authorName}
                            </span>
                            {c.role && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-100 text-[#462371] font-semibold">
                                {c.role}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-700 font-gloria-subtitle leading-relaxed">{c.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pastoral Response Box */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <label className="font-bold text-slate-900 text-xs font-gloria-title block">
                  Publicar Comentario Pastoral o Aliento
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Escribir una palabra de bendición o responder a la congregación..."
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddCommunityComment();
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddCommunityComment}
                    className="px-4 py-2 bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white font-bold rounded-xl transition-colors font-gloria-title shadow-xs shadow-purple-950/20"
                  >
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
