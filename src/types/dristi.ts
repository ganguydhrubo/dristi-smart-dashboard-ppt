export type ScreenId =
  | 'main'
  | 'productivity'
  | 'business'
  | 'agents'
  | 'personal'
  | 'widgets';

export type LayoutPreset = 'executive' | 'focus' | 'dense';

export type TimeMode = 'reference' | 'live';

export type TaskPriority = 'high' | 'medium' | 'low';

export type TaskCategory = 'Work' | 'Strategy' | 'Personal';

export type TaskFilter = 'all' | 'active' | 'completed';

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  category: TaskCategory;
  dueLabel: string;
  createdAt: number;
}

export type AgentStatus = 'idle' | 'queued' | 'running' | 'completed';

export interface AgentTask {
  id: string;
  name: string;
  role: string;
  prompt: string;
  status: AgentStatus;
  progress: number;
  currentStep: string;
  steps: string[];
  lastRunLabel: string;
  durationSec: number;
  outputSummary: string;
}

export interface HabitItem {
  id: string;
  name: string;
  target: string;
  streakDays: number;
  completedToday: boolean;
  weekHistory: boolean[];
}

export type WidgetId =
  | 'tasks'
  | 'markets'
  | 'schedule'
  | 'agents'
  | 'gtm'
  | 'weather'
  | 'habits'
  | 'quote';

export interface WidgetConfig {
  id: WidgetId;
  title: string;
  description: string;
  visible: boolean;
  order: number;
}

export type GtmTimeframe = '7D' | '30D' | '90D' | 'YTD';

export interface GtmSnapshot {
  timeframe: GtmTimeframe;
  mrr: string;
  mrrDelta: string;
  pipeline: string;
  pipelineDelta: string;
  ndr: string;
  ndrDelta: string;
  runway: string;
  conversionRate: string;
  trendPoints: { label: string; value: number }[];
  channels: {
    name: string;
    leads: number;
    conversion: string;
    arr: string;
  }[];
  topDeals: {
    account: string;
    stage: string;
    value: string;
    closeDate: string;
  }[];
}

export interface MarketTicker {
  symbol: string;
  name: string;
  price: string;
  change: string;
  up: boolean;
  sparkline: number[];
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  location: string;
  duration: string;
  active?: boolean;
}

export interface ForecastDay {
  day: string;
  condition: 'Clear' | 'Partly Cloudy' | 'Light Rain' | 'Breezy';
  high: number;
  low: number;
  rainChance: number;
}

export interface ReadingItem {
  title: string;
  author: string;
  progressPct: number;
  pagesLeft: number;
}
