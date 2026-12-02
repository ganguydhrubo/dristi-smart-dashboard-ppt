import { ArrowDown, ArrowUp, Eye, EyeOff, RotateCcw } from 'lucide-react';
import type { LayoutPreset, ScreenId, WidgetConfig, WidgetId } from '../../types/dristi';

interface CustomWidgetsScreenProps {
  widgets: WidgetConfig[];
  layoutPreset: LayoutPreset;
  onChangeLayoutPreset: (preset: LayoutPreset) => void;
  onToggleWidget: (widgetId: WidgetId) => void;
  onMoveWidget: (widgetId: WidgetId, direction: 'up' | 'down') => void;
  onResetWidgets: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const PRESETS: { id: LayoutPreset; label: string; spec: string }[] = [
  { id: 'executive', label: 'Executive', spec: '3×2 balanced grid (6 slots)' },
  { id: 'focus', label: 'Focus', spec: '2×2 calm view (4 slots)' },
  { id: 'dense', label: 'Dense', spec: '4×2 telemetry grid (8 slots)' },
];

export function CustomWidgetsScreen({
  widgets,
  layoutPreset,
  onChangeLayoutPreset,
  onToggleWidget,
  onMoveWidget,
  onResetWidgets,
  onNavigate,
}: CustomWidgetsScreenProps) {
  const sorted = [...widgets].sort((a, b) => a.order - b.order);
  const visibleCount = sorted.filter((w) => w.visible).length;

  return (
    <div data-testid="screen-widgets" className="flex-1 flex flex-col p-3.5 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b-[1.5px] border-[#141412]">
        <div>
          <h1 className="font-display text-[14px] font-bold text-[#111110] leading-tight">
            Custom Widgets & Layout
          </h1>
          <p className="font-mono text-[10px] text-[#52524C] tabular-nums">
            {visibleCount} of {sorted.length} modules active on Main Dashboard
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetWidgets}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-medium border border-[#141412] text-[#141412] rounded-[3px] hover:bg-[#DCDCD3] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('main')}
            className="px-2.5 py-1 text-[10.5px] font-semibold bg-[#141412] text-[#F2F2EC] rounded-[3px] hover:bg-[#2B2B27] cursor-pointer whitespace-nowrap"
          >
            Preview Dashboard
          </button>
        </div>
      </div>

      {/* Layout Preset Selector */}
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {PRESETS.map((preset) => {
          const active = layoutPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeLayoutPreset(preset.id)}
              aria-pressed={active}
              className={`text-left px-2.5 py-1.5 rounded-[3px] border cursor-pointer transition-colors ${
                active
                  ? 'bg-[#141412] text-[#F2F2EC] border-[#141412]'
                  : 'bg-[#F2F2EC] text-[#141412] border-[#141412]/40 hover:bg-[#E3E3DB]'
              }`}
            >
              <p className="font-display text-[11.5px] font-bold leading-tight">{preset.label}</p>
              <p
                className={`font-mono text-[9.5px] mt-0.5 ${
                  active ? 'text-[#D6D6CE]' : 'text-[#55554F]'
                }`}
              >
                {preset.spec}
              </p>
            </button>
          );
        })}
      </div>

      {/* Widget Toggle & Ordering List */}
      <div className="mt-2.5 flex-1 overflow-y-auto eink-scroll pr-1">
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {sorted.map((widget, idx) => (
            <li
              key={widget.id}
              className={`px-2.5 py-1.5 border rounded-[3px] flex items-center justify-between gap-2 ${
                widget.visible
                  ? 'border-[#141412] bg-[#F3F3ED]'
                  : 'border-[#141412]/30 bg-[#E6E6DF] opacity-75'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[9.5px] text-[#55554F] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[11.5px] font-semibold text-[#111110] truncate">
                    {widget.title}
                  </p>
                </div>
                <p className="text-[9.5px] text-[#565650] truncate">{widget.description}</p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onMoveWidget(widget.id, 'up')}
                  aria-label={`Move ${widget.title} up`}
                  className="p-1 border border-[#141412]/35 rounded-[2px] hover:bg-[#DCDCD3] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowUp className="w-3 h-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={idx === sorted.length - 1}
                  onClick={() => onMoveWidget(widget.id, 'down')}
                  aria-label={`Move ${widget.title} down`}
                  className="p-1 border border-[#141412]/35 rounded-[2px] hover:bg-[#DCDCD3] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowDown className="w-3 h-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWidget(widget.id)}
                  aria-pressed={widget.visible}
                  aria-label={`${widget.visible ? 'Hide' : 'Show'} ${widget.title} widget`}
                  className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[9.5px] font-semibold rounded-[2px] border cursor-pointer ${
                    widget.visible
                      ? 'bg-[#141412] text-[#F2F2EC] border-[#141412]'
                      : 'bg-transparent text-[#2B2B28] border-[#141412]/50 hover:bg-[#DCDCD3]'
                  }`}
                >
                  {widget.visible ? (
                    <>
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      <span>On</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" aria-hidden="true" />
                      <span>Off</span>
                    </>
                  )}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
