import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CloudRain,
  CloudSun,
  Play,
  Sun,
  Wind,
} from 'lucide-react';
import {
  DAILY_QUOTE,
  GTM_BY_TIMEFRAME,
  MARKET_TICKERS,
  SCHEDULE_EVENTS,
  WEATHER_FORECAST,
} from '../../data/seedData';
import type {
  AgentTask,
  HabitItem,
  LayoutPreset,
  ScreenId,
  TaskItem,
  WidgetConfig,
  WidgetId,
} from '../../types/dristi';
import { getHabitCompletionRate, getTaskStats, getVisibleWidgets } from '../../utils/dristiLogic';

interface MainDashboardScreenProps {
  layoutPreset: LayoutPreset;
  widgets: WidgetConfig[];
  tasks: TaskItem[];
  agents: AgentTask[];
  habits: HabitItem[];
  onToggleTask: (taskId: string) => void;
  onRunAgent: (agentId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

function Sparkline({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 52;
  const h = 16;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="shrink-0">
      <polyline
        fill="none"
        stroke="#141412"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

function WeatherGlyph({ condition }: { condition: string }) {
  if (condition === 'Clear') return <Sun className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />;
  if (condition === 'Light Rain') return <CloudRain className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />;
  if (condition === 'Breezy') return <Wind className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />;
  return <CloudSun className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />;
}

export function MainDashboardScreen({
  layoutPreset,
  widgets,
  tasks,
  agents,
  habits,
  onToggleTask,
  onRunAgent,
  onNavigate,
}: MainDashboardScreenProps) {
  const visibleWidgets = getVisibleWidgets(widgets);
  const maxSlots = layoutPreset === 'focus' ? 4 : layoutPreset === 'dense' ? 8 : 6;
  const displayedWidgets = visibleWidgets.slice(0, maxSlots);

  const taskStats = getTaskStats(tasks);
  const habitStats = getHabitCompletionRate(habits);
  const gtm30 = GTM_BY_TIMEFRAME['30D'];
  const featuredAgent =
    agents.find((a) => a.status === 'running' || a.status === 'queued') ?? agents[0];

  if (displayedWidgets.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <h2 className="font-display text-[17px] font-bold text-[#141412]">
          No Widgets Enabled
        </h2>
        <p className="mt-1.5 text-[12px] text-[#4C4C46] max-w-[340px]">
          Your main E-Ink canvas is clear. Enable one or more modules in Custom Widgets to build your daily briefing.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('widgets')}
          className="mt-4 px-4 py-1.5 text-[12px] font-semibold bg-[#141412] text-[#F2F2EC] rounded-[4px] hover:bg-[#2B2B27] cursor-pointer"
        >
          Customize Widgets
        </button>
      </div>
    );
  }

  const gridClass =
    layoutPreset === 'focus'
      ? 'grid-cols-2 grid-rows-2'
      : layoutPreset === 'dense'
      ? 'grid-cols-4 grid-rows-2'
      : 'grid-cols-3 grid-rows-2';

  const isDense = layoutPreset === 'dense';
  const isFocus = layoutPreset === 'focus';

  const renderWidget = (id: WidgetId) => {
    switch (id) {
      case 'tasks': {
        const limit = isFocus ? 5 : isDense ? 3 : 4;
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1 mb-1.5 shrink-0">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                Priority Tasks
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('productivity')}
                className="font-mono text-[10px] text-[#3F3F3B] hover:text-[#111110] underline underline-offset-2 cursor-pointer"
              >
                {taskStats.completed}/{taskStats.total} done
              </button>
            </div>
            <ul className="space-y-1 flex-1 flex flex-col justify-between overflow-hidden">
              {tasks.slice(0, limit).map((task) => (
                <li key={task.id} className="flex items-start gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    aria-label={`${task.completed ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
                    className={`mt-[1px] w-3.5 h-3.5 rounded-[2px] border border-[#141412] flex items-center justify-center shrink-0 cursor-pointer ${
                      task.completed ? 'bg-[#141412] text-[#F1F1EC]' : 'bg-transparent'
                    }`}
                  >
                    {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[11px] leading-[1.2] truncate ${
                        task.completed ? 'line-through text-[#66665F]' : 'text-[#141412] font-medium'
                      }`}
                    >
                      {task.title}
                    </p>
                    {!isDense && (
                      <p className="text-[9px] font-mono text-[#5B5B55] leading-tight tabular-nums">
                        {task.category} · {task.dueLabel}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      case 'markets': {
        const rows = isDense ? MARKET_TICKERS.slice(0, 3) : MARKET_TICKERS;
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1 mb-1 shrink-0">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                India Markets
              </h2>
              <span className="font-mono text-[10px] text-[#55554F]">NSE · MCX</span>
            </div>
            <div className="flex-1 flex flex-col justify-between divide-y divide-[#141412]/12 overflow-hidden">
              {rows.map((ticker) => (
                <div
                  key={ticker.symbol}
                  className="py-[2px] first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold text-[#141412] leading-[1.15] truncate">
                      {ticker.symbol}
                    </p>
                    {!isDense && (
                      <p className="text-[9px] text-[#5E5E58] leading-[1.1]">{ticker.name}</p>
                    )}
                  </div>
                  {!isDense && <Sparkline data={ticker.sparkline} />}
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <p className="text-[10.5px] font-semibold text-[#141412] leading-[1.15]">
                      {ticker.price}
                    </p>
                    <p className="text-[9px] text-[#3A3A36] leading-[1.1] inline-flex items-center justify-end gap-0.5">
                      {ticker.up ? (
                        <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="w-2.5 h-2.5" aria-hidden="true" />
                      )}
                      <span>{ticker.change}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'schedule': {
        const limit = isFocus ? 4 : 3;
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1 mb-1.5 shrink-0">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                Today Schedule
              </h2>
              <span className="font-mono text-[10px] text-[#55554F] tabular-nums">
                {SCHEDULE_EVENTS.length} blocks
              </span>
            </div>
            <ul className="space-y-1.5 flex-1">
              {SCHEDULE_EVENTS.slice(0, limit).map((ev) => (
                <li
                  key={ev.id}
                  className={`flex items-start gap-2 ${
                    ev.active ? 'bg-[#141412] text-[#F1F1EC] px-2 py-1 rounded-[3px]' : ''
                  }`}
                >
                  <span
                    className={`font-mono text-[10.5px] font-semibold tabular-nums shrink-0 mt-[1px] ${
                      ev.active ? 'text-[#F1F1EC]' : 'text-[#141412]'
                    }`}
                  >
                    {ev.time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium leading-tight truncate">{ev.title}</p>
                    {!isDense && (
                      <p
                        className={`text-[9.5px] truncate ${
                          ev.active ? 'text-[#D6D6CE]' : 'text-[#5A5A54]'
                        }`}
                      >
                        {ev.location} · {ev.duration}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      case 'agents': {
        const statusLabel =
          featuredAgent.status[0].toUpperCase() + featuredAgent.status.slice(1);
        const busy = featuredAgent.status === 'queued' || featuredAgent.status === 'running';
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1 mb-1.5">
                <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                  AI Agent Pulse
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('agents')}
                  className="font-mono text-[10px] text-[#3F3F3B] hover:text-[#111110] underline underline-offset-2 cursor-pointer"
                >
                  Console
                </button>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[11.5px] font-semibold text-[#141412] truncate">
                  {featuredAgent.name}
                </p>
                <span className="font-mono text-[10px] font-semibold text-[#141412] shrink-0">
                  {statusLabel}
                </span>
              </div>
              <p className="mt-1 text-[10.5px] leading-[1.35] text-[#32322F] line-clamp-3">
                {busy ? featuredAgent.currentStep : featuredAgent.outputSummary}
              </p>
            </div>

            <div className="pt-1.5 border-t border-[#141412]/15 flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] text-[#585852] tabular-nums truncate">
                {busy ? `Progress ${featuredAgent.progress}%` : `Last run ${featuredAgent.lastRunLabel}`}
              </span>
              <button
                type="button"
                disabled={busy}
                onClick={() => onRunAgent(featuredAgent.id)}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-[#141412] text-[#F1F1EC] rounded-[3px] hover:bg-[#2C2C28] disabled:opacity-50 cursor-pointer shrink-0"
              >
                <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                <span>{busy ? 'Active' : 'Run'}</span>
              </button>
            </div>
          </div>
        );
      }

      case 'gtm': {
        return (
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1 mb-1.5">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                GTM Revenue
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('business')}
                className="font-mono text-[10px] text-[#3F3F3B] hover:text-[#111110] underline underline-offset-2 cursor-pointer"
              >
                30D View
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-[9.5px] text-[#5A5A54]">Monthly Recurring</p>
                <p className="font-mono text-[17px] font-semibold text-[#111110] tabular-nums leading-tight">
                  {gtm30.mrr}
                </p>
                <p className="font-mono text-[10px] text-[#3A3A36] tabular-nums">
                  {gtm30.mrrDelta} MoM
                </p>
              </div>
              <div>
                <p className="text-[9.5px] text-[#5A5A54]">Net Retention</p>
                <p className="font-mono text-[17px] font-semibold text-[#111110] tabular-nums leading-tight">
                  {gtm30.ndr}
                </p>
                <p className="font-mono text-[10px] text-[#3A3A36] tabular-nums">
                  Pipe {gtm30.pipeline}
                </p>
              </div>
            </div>
            {/* Mini Monochrome Bar Strip with Week Ticks */}
            <div className="mt-1.5 pt-1.5 border-t border-[#141412]/15">
              <div className="flex items-end gap-1.5 h-[36px]">
                {gtm30.trendPoints.map((pt) => (
                  <div key={pt.label} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                    <div
                      style={{ height: `${Math.max(24, pt.value)}%` }}
                      className="w-full bg-[#141412] rounded-t-[1px]"
                    />
                    <span className="font-mono text-[8.5px] text-[#55554F] leading-none">
                      {pt.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'weather': {
        return (
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1.5 mb-1.5">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                Bengaluru Weather
              </h2>
              <span className="font-mono text-[10px] text-[#55554F] tabular-nums">AQI 42</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[22px] font-semibold leading-none text-[#111110] tabular-nums">
                  24°C
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#454540]">Partly Cloudy · Humidity 54%</p>
              </div>
              <CloudSun className="w-7 h-7 stroke-[1.5] text-[#141412] shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 pt-1.5 border-t border-[#141412]/15 grid grid-cols-3 gap-1 text-center">
              {WEATHER_FORECAST.slice(0, 3).map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-0.5">
                  <span className="font-mono text-[9.5px] text-[#5A5A54]">{d.day}</span>
                  <WeatherGlyph condition={d.condition} />
                  <span className="font-mono text-[10px] font-medium text-[#141412] tabular-nums">
                    {d.high}°/{d.low}°
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'habits': {
        return (
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1.5 mb-1.5">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                Daily Habits
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('personal')}
                className="font-mono text-[10px] text-[#3F3F3B] hover:text-[#111110] underline underline-offset-2 cursor-pointer"
              >
                {habitStats.completed}/{habitStats.total}
              </button>
            </div>
            <ul className="space-y-1 flex-1">
              {habits.slice(0, 4).map((h) => (
                <li key={h.id} className="flex items-center justify-between text-[10.5px]">
                  <span className={h.completedToday ? 'line-through text-[#66665F]' : 'text-[#141412]'}>
                    {h.name}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#474742]">
                    {h.streakDays}d
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-1.5 h-2 w-full border border-[#141412] rounded-[2px] overflow-hidden">
              <div
                style={{ width: `${habitStats.percent}%` }}
                className="h-full bg-[#141412] transition-all"
              />
            </div>
          </div>
        );
      }

      case 'quote': {
        return (
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center justify-between border-b border-[#141412]/20 pb-1.5 mb-1.5">
              <h2 className="font-display text-[12px] font-bold tracking-[-0.01em] text-[#111110]">
                Focus Reflection
              </h2>
              <span className="font-mono text-[10px] text-[#55554F]">Daily</span>
            </div>
            <blockquote className="text-[12px] leading-[1.45] font-medium text-[#181816] italic">
              “{DAILY_QUOTE.text}”
            </blockquote>
            <p className="font-mono text-[10px] text-[#52524C] text-right">
              — {DAILY_QUOTE.author}
            </p>
          </div>
        );
      }
    }
  };

  return (
    <div
      data-testid="screen-main"
      className={`flex-1 grid ${gridClass} bg-[#141412]/20 gap-[1px] overflow-hidden`}
    >
      {displayedWidgets.map((widget) => (
        <article
          key={widget.id}
          data-testid={`widget-${widget.id}`}
          className="eink-paper p-2.5 overflow-hidden flex flex-col"
        >
          {renderWidget(widget.id)}
        </article>
      ))}
    </div>
  );
}
