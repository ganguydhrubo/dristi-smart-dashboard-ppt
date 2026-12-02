import {
  Bot,
  BriefcaseBusiness,
  CheckSquare,
  Heart,
  LayoutDashboard,
  SlidersHorizontal,
} from 'lucide-react';
import { SCREEN_ITEMS } from '../../data/seedData';
import type { ScreenId } from '../../types/dristi';

interface EInkNavBarProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  activeTaskCount: number;
  runningAgentCount: number;
}

const SCREEN_ICONS: Record<ScreenId, typeof LayoutDashboard> = {
  main: LayoutDashboard,
  productivity: CheckSquare,
  business: BriefcaseBusiness,
  agents: Bot,
  personal: Heart,
  widgets: SlidersHorizontal,
};

export function EInkNavBar({
  activeScreen,
  onSelectScreen,
  activeTaskCount,
  runningAgentCount,
}: EInkNavBarProps) {
  return (
    <nav
      aria-label="Dristi Dashboard Screens"
      className="h-[40px] border-t-[1.5px] border-[#141412] bg-[#E5E5DE] grid grid-cols-6 shrink-0"
    >
      {SCREEN_ITEMS.map((item, idx) => {
        const Icon = SCREEN_ICONS[item.id];
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectScreen(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex items-center justify-center gap-1.5 px-2 text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111110] cursor-pointer ${
              idx > 0 ? 'border-l border-[#141412]/25' : ''
            } ${
              isActive
                ? 'bg-[#141412] text-[#F1F1EC] font-semibold'
                : 'text-[#222220] hover:bg-[#DCDCD3]'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0 stroke-[1.8]" aria-hidden="true" />
            <span className="truncate">{item.shortLabel}</span>
            {item.id === 'productivity' && activeTaskCount > 0 && (
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  isActive ? 'text-[#DCDCD5]' : 'text-[#55554F]'
                }`}
              >
                ({activeTaskCount})
              </span>
            )}
            {item.id === 'agents' && runningAgentCount > 0 && (
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  isActive ? 'text-[#F1F1EC]' : 'text-[#141412] font-semibold'
                }`}
              >
                ·{runningAgentCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
