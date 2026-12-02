import { BookOpen, Check, CloudRain, CloudSun, Sun, Wind } from 'lucide-react';
import { DAILY_QUOTE, READING_LIST, WEATHER_FORECAST } from '../../data/seedData';
import type { HabitItem } from '../../types/dristi';
import { getHabitCompletionRate } from '../../utils/dristiLogic';

interface PersonalLifeScreenProps {
  habits: HabitItem[];
  onToggleHabit: (habitId: string) => void;
}

const WEEK_INITIALS = ['W', 'T', 'F', 'S', 'S', 'M', 'T'];

function ForecastIcon({ condition }: { condition: string }) {
  if (condition === 'Clear') return <Sun className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />;
  if (condition === 'Light Rain') return <CloudRain className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />;
  if (condition === 'Breezy') return <Wind className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />;
  return <CloudSun className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />;
}

export function PersonalLifeScreen({ habits, onToggleHabit }: PersonalLifeScreenProps) {
  const rate = getHabitCompletionRate(habits);

  return (
    <div data-testid="screen-personal" className="flex-1 grid grid-cols-[1.28fr_1fr] overflow-hidden">
      {/* Left: Daily Rituals & Habit Streaks */}
      <div className="flex flex-col p-3.5 border-r-[1.5px] border-[#141412] overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-[#141412]/25">
          <div>
            <h1 className="font-display text-[14px] font-bold text-[#111110] leading-tight">
              Personal & Daily Rituals
            </h1>
            <p className="font-mono text-[10px] text-[#52524C] tabular-nums">
              {rate.completed} of {rate.total} completed today · {rate.percent}% daily cadence
            </p>
          </div>
          <div className="w-24 h-2.5 border border-[#141412] rounded-[2px] overflow-hidden bg-[#F2F2EC]">
            <div
              style={{ width: `${rate.percent}%` }}
              className="h-full bg-[#141412] transition-all"
            />
          </div>
        </div>

        {/* Habit Table Header */}
        <div className="mt-2.5 flex items-center justify-between text-[9.5px] font-mono text-[#5B5B55] px-1">
          <span>Habit & Target</span>
          <div className="flex items-center gap-3">
            <span className="w-[106px] flex justify-between px-0.5">
              {WEEK_INITIALS.map((d, i) => (
                <span key={`${d}-${i}`}>{d}</span>
              ))}
            </span>
            <span className="w-9 text-right">Streak</span>
          </div>
        </div>

        {/* Interactive Habit Rows */}
        <ul className="mt-1 flex-1 divide-y divide-[#141412]/16 overflow-y-auto eink-scroll">
          {habits.map((habit) => (
            <li key={habit.id} className="py-2 px-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onToggleHabit(habit.id)}
                  aria-label={`${habit.completedToday ? 'Uncheck' : 'Complete'} habit: ${habit.name}`}
                  aria-pressed={habit.completedToday}
                  className={`w-4 h-4 rounded-[2px] border-[1.5px] border-[#141412] flex items-center justify-center shrink-0 cursor-pointer ${
                    habit.completedToday ? 'bg-[#141412] text-[#F2F2EC]' : 'bg-[#F4F4EE]'
                  }`}
                >
                  {habit.completedToday && (
                    <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                  )}
                </button>
                <div className="min-w-0">
                  <p
                    className={`text-[11.5px] font-medium truncate ${
                      habit.completedToday ? 'line-through text-[#66665F]' : 'text-[#111110]'
                    }`}
                  >
                    {habit.name}
                  </p>
                  <p className="font-mono text-[9.5px] text-[#5B5B55]">{habit.target}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* 7-Day Monochrome Matrix */}
                <div className="w-[106px] flex items-center justify-between" aria-hidden="true">
                  {habit.weekHistory.map((done, idx) => (
                    <span
                      key={idx}
                      className={`w-3 h-3 rounded-[2px] border border-[#141412] ${
                        done ? 'bg-[#141412]' : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
                <span className="w-9 text-right font-mono text-[10.5px] font-semibold text-[#141412] tabular-nums">
                  {habit.streakDays}d
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Mindful Reflection Strip */}
        <div className="mt-2 pt-2 border-t border-[#141412]/25 flex items-baseline justify-between gap-3">
          <p className="text-[10.5px] italic text-[#2B2B28] truncate">
            “{DAILY_QUOTE.text}”
          </p>
          <span className="font-mono text-[9.5px] text-[#55554F] shrink-0">
            — {DAILY_QUOTE.author}
          </span>
        </div>
      </div>

      {/* Right: Bengaluru Weather Forecast & Reading Queue */}
      <div className="flex flex-col p-3.5 justify-between bg-[#E7E7E0] overflow-hidden">
        {/* 5-Day Forecast */}
        <div>
          <div className="flex items-center justify-between pb-1.5 border-b border-[#141412]/25">
            <h2 className="font-display text-[12.5px] font-bold text-[#111110]">
              Bengaluru Forecast
            </h2>
            <span className="font-mono text-[10px] text-[#55554F] tabular-nums">
              24°C · AQI 42
            </span>
          </div>

          <ul className="mt-2 divide-y divide-[#141412]/15">
            {WEATHER_FORECAST.map((d) => (
              <li key={d.day} className="py-1.5 flex items-center justify-between text-[11px]">
                <span className="font-mono font-semibold text-[#111110] w-8">{d.day}</span>
                <span className="inline-flex items-center gap-1.5 text-[#30302C] flex-1">
                  <ForecastIcon condition={d.condition} />
                  <span>{d.condition}</span>
                </span>
                <span className="font-mono text-[10px] text-[#5A5A54] tabular-nums w-9 text-right">
                  {d.rainChance}%
                </span>
                <span className="font-mono font-semibold text-[#111110] tabular-nums w-14 text-right">
                  {d.high}° / {d.low}°
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reading Queue */}
        <div className="pt-2.5 border-t border-[#141412]/25">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-[12px] font-bold text-[#111110] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reading Shelf</span>
            </h2>
            <span className="font-mono text-[9.5px] text-[#55554F]">E-Ink Sync</span>
          </div>

          <div className="space-y-2.5">
            {READING_LIST.map((book) => (
              <div key={book.title}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-semibold text-[#111110] truncate">{book.title}</p>
                  <span className="font-mono text-[10px] text-[#3F3F3A] tabular-nums shrink-0">
                    {book.progressPct}%
                  </span>
                </div>
                <p className="text-[9.5px] text-[#595953] mb-1">
                  {book.author} · {book.pagesLeft} pages left
                </p>
                <div className="h-1.5 w-full border border-[#141412] rounded-[1px] overflow-hidden bg-[#F2F2EC]">
                  <div
                    style={{ width: `${book.progressPct}%` }}
                    className="h-full bg-[#141412]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
