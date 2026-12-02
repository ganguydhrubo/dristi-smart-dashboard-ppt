import { BatteryMedium, CloudSun, Wifi } from 'lucide-react';
import type { FormattedClock } from '../../utils/dristiLogic';
import type { LayoutPreset, TimeMode } from '../../types/dristi';

interface EInkStatusBarProps {
  clock: FormattedClock;
  timeMode: TimeMode;
  layoutPreset: LayoutPreset;
  activeAgentRunning: boolean;
}

export function EInkStatusBar({
  clock,
  timeMode,
  layoutPreset,
  activeAgentRunning,
}: EInkStatusBarProps) {
  return (
    <div className="h-[42px] px-4 border-b-[1.5px] border-[#141412] flex items-center justify-between gap-4 bg-[#E6E6DF] shrink-0">
      {/* Left: Time + Date in crisp tabular monospace */}
      <div className="flex items-baseline gap-2.5 min-w-0">
        <span
          className="font-mono text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#111110] tabular-nums"
          data-testid="eink-clock-time"
        >
          {clock.time}
          <span className="text-[11px] font-medium ml-0.5 tracking-normal">
            {clock.period}
          </span>
        </span>
        <span className="text-[11px] text-[#3F3F3B] font-medium whitespace-nowrap">
          {clock.weekday}, {clock.dateLabel}
        </span>
        <span className="text-[10px] font-mono text-[#5A5A54] whitespace-nowrap">
          · {timeMode === 'reference' ? 'Ref' : 'Live'}
        </span>
      </div>

      {/* Right: Weather + E-Ink Hardware Indicators */}
      <div className="flex items-center gap-3.5 shrink-0 text-[11px] text-[#1C1C1A]">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <CloudSun className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-mono font-medium tabular-nums">24°C</span>
          <span className="text-[#4E4E48]">BLR · AQI 42</span>
        </div>

        <span className="h-3 w-[1px] bg-[#141412]/25" aria-hidden="true" />

        <div className="flex items-center gap-2 font-mono text-[10px] text-[#2A2A27] whitespace-nowrap">
          <span>
            {activeAgentRunning ? 'Agent Active' : `${layoutPreset[0].toUpperCase()}${layoutPreset.slice(1)}`}
          </span>
          <Wifi className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          <span className="inline-flex items-center gap-0.5 tabular-nums">
            <BatteryMedium className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>94%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
