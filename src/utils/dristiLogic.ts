import type {
  AgentStatus,
  AgentTask,
  HabitItem,
  TaskCategory,
  TaskFilter,
  TaskItem,
  TaskPriority,
  TimeMode,
  WidgetConfig,
  WidgetId,
} from '../types/dristi';

export const TASKS_STORAGE_KEY = 'dristi_tasks_v1';
export const WIDGETS_STORAGE_KEY = 'dristi_widgets_v1';
export const HABITS_STORAGE_KEY = 'dristi_habits_v1';

export interface CreateTaskInput {
  title: string;
  priority: TaskPriority;
  category: TaskCategory;
  dueLabel?: string;
}

export function addTask(tasks: TaskItem[], input: CreateTaskInput, now = Date.now()): TaskItem[] {
  const trimmed = input.title.trim();
  if (!trimmed) {
    return tasks;
  }
  const newTask: TaskItem = {
    id: `task-${now}-${Math.random().toString(36).slice(2, 6)}`,
    title: trimmed,
    completed: false,
    priority: input.priority,
    category: input.category,
    dueLabel: input.dueLabel?.trim() || 'Today',
    createdAt: now,
  };
  return [newTask, ...tasks];
}

export function toggleTask(tasks: TaskItem[], taskId: string): TaskItem[] {
  return tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
}

export function deleteTask(tasks: TaskItem[], taskId: string): TaskItem[] {
  return tasks.filter((task) => task.id !== taskId);
}

export function clearCompletedTasks(tasks: TaskItem[]): TaskItem[] {
  return tasks.filter((task) => !task.completed);
}

export function filterTasks(tasks: TaskItem[], filter: TaskFilter): TaskItem[] {
  if (filter === 'active') return tasks.filter((t) => !t.completed);
  if (filter === 'completed') return tasks.filter((t) => t.completed);
  return tasks;
}

export function getTaskStats(tasks: TaskItem[]): {
  total: number;
  completed: number;
  active: number;
  completionPct: number;
} {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const completionPct = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, active, completionPct };
}

export function parseStoredTasks(raw: string | null, fallback: TaskItem[]): TaskItem[] {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const valid = parsed.filter(
      (item): item is TaskItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as TaskItem).id === 'string' &&
        typeof (item as TaskItem).title === 'string' &&
        typeof (item as TaskItem).completed === 'boolean'
    );
    return valid;
  } catch {
    return fallback;
  }
}

export function transitionAgentStatus(
  agents: AgentTask[],
  agentId: string,
  status: AgentStatus,
  updates?: Partial<Pick<AgentTask, 'progress' | 'currentStep' | 'lastRunLabel' | 'outputSummary'>>
): AgentTask[] {
  return agents.map((agent) => {
    if (agent.id !== agentId) return agent;
    return {
      ...agent,
      status,
      ...updates,
    };
  });
}

export function createCustomAgentTask(
  name: string,
  prompt: string,
  now = Date.now()
): AgentTask | null {
  const cleanName = name.trim();
  const cleanPrompt = prompt.trim();
  if (!cleanName || !cleanPrompt) return null;

  return {
    id: `agent-custom-${now}`,
    name: cleanName,
    role: 'Custom Workflow',
    prompt: cleanPrompt,
    status: 'queued',
    progress: 10,
    currentStep: 'Queued in Dristi runtime',
    steps: [
      'Parsing workspace context & signals',
      `Executing: ${cleanName}`,
      'Formatting monochrome E-Ink summary',
    ],
    lastRunLabel: 'Just now',
    durationSec: 6,
    outputSummary: `Completed "${cleanName}". Analyzed workspace data for "${cleanPrompt}" — 3 priority actions queued and synced to your E-Ink brief.`,
  };
}

export function toggleWidgetVisibility(
  widgets: WidgetConfig[],
  widgetId: WidgetId
): WidgetConfig[] {
  return widgets.map((w) =>
    w.id === widgetId ? { ...w, visible: !w.visible } : w
  );
}

export function moveWidget(
  widgets: WidgetConfig[],
  widgetId: WidgetId,
  direction: 'up' | 'down'
): WidgetConfig[] {
  const sorted = [...widgets].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((w) => w.id === widgetId);
  if (idx === -1) return widgets;

  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= sorted.length) return widgets;

  const swapped = [...sorted];
  const temp = swapped[idx];
  swapped[idx] = swapped[targetIdx];
  swapped[targetIdx] = temp;

  return swapped.map((item, order) => ({ ...item, order }));
}

export function getVisibleWidgets(widgets: WidgetConfig[]): WidgetConfig[] {
  return [...widgets]
    .filter((w) => w.visible)
    .sort((a, b) => a.order - b.order);
}

export function toggleHabit(habits: HabitItem[], habitId: string): HabitItem[] {
  return habits.map((habit) => {
    if (habit.id !== habitId) return habit;
    const nextDone = !habit.completedToday;
    const nextHistory = [...habit.weekHistory.slice(0, 6), nextDone];
    return {
      ...habit,
      completedToday: nextDone,
      streakDays: nextDone ? habit.streakDays + 1 : Math.max(0, habit.streakDays - 1),
      weekHistory: nextHistory,
    };
  });
}

export function getHabitCompletionRate(habits: HabitItem[]): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = habits.length;
  const completed = habits.filter((h) => h.completedToday).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export interface FormattedClock {
  time: string;
  period: string;
  dateLabel: string;
  weekday: string;
}

export function formatDristiClock(mode: TimeMode, date: Date): FormattedClock {
  if (mode === 'reference') {
    return {
      time: '09:41',
      period: 'AM',
      dateLabel: '01 Dec 2026',
      weekday: 'Tuesday',
    };
  }

  const hours24 = date.getHours();
  const minutes = date.getMinutes();
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const time = `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return {
    time,
    period,
    dateLabel: `${String(date.getDate()).padStart(2, '0')} ${months[date.getMonth()]} ${date.getFullYear()}`,
    weekday: weekdays[date.getDay()],
  };
}
