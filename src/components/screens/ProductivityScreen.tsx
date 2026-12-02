import { useEffect, useState, type FormEvent } from 'react';
import { Check, Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { SCHEDULE_EVENTS } from '../../data/seedData';
import type { TaskCategory, TaskFilter, TaskItem, TaskPriority } from '../../types/dristi';
import { filterTasks, getTaskStats } from '../../utils/dristiLogic';

interface ProductivityScreenProps {
  tasks: TaskItem[];
  onAddTask: (title: string, priority: TaskPriority, category: TaskCategory) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onClearCompleted: () => void;
}

const FOCUS_DEFAULT_SEC = 25 * 60;

export function ProductivityScreen({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
}: ProductivityScreenProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('high');
  const [category, setCategory] = useState<TaskCategory>('Work');
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [errorMsg, setErrorMsg] = useState('');

  // Interactive Pomodoro Focus Timer
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_DEFAULT_SEC);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const stats = getTaskStats(tasks);
  const visibleTasks = filterTasks(tasks, filter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Enter a task title before adding.');
      return;
    }
    setErrorMsg('');
    onAddTask(title, priority, category);
    setTitle('');
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const timerProgressPct = Math.round(
    ((FOCUS_DEFAULT_SEC - secondsLeft) / FOCUS_DEFAULT_SEC) * 100
  );

  return (
    <div data-testid="screen-productivity" className="flex-1 grid grid-cols-[1.6fr_1fr] overflow-hidden">
      {/* Left: Task Queue & Persistence Manager */}
      <div className="flex flex-col p-3.5 border-r-[1.5px] border-[#141412] overflow-hidden">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#141412]/25">
          <div>
            <h1 className="font-display text-[14px] font-bold text-[#111110] leading-tight">
              Task Queue
            </h1>
            <p className="font-mono text-[10px] text-[#50504A] tabular-nums">
              {stats.active} active · {stats.completed} completed · {stats.completionPct}% done
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <div role="group" aria-label="Filter tasks" className="inline-flex border border-[#141412] rounded-[3px] overflow-hidden">
              {(['all', 'active', 'completed'] as TaskFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`px-2 py-0.5 text-[10px] font-medium capitalize cursor-pointer ${
                    filter === f
                      ? 'bg-[#141412] text-[#F2F2EC]'
                      : 'bg-transparent text-[#1C1C1A] hover:bg-[#DCDCD3]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            {stats.completed > 0 && (
              <button
                type="button"
                onClick={onClearCompleted}
                className="px-2 py-0.5 text-[10px] font-medium text-[#3C3C38] hover:text-[#111110] underline underline-offset-2 cursor-pointer whitespace-nowrap"
              >
                Clear Done
              </button>
            )}
          </div>
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-1.5" noValidate>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Add a priority task..."
            aria-label="New task title"
            className="flex-1 min-w-0 h-[30px] px-2.5 text-[11.5px] bg-[#F4F4EE] border border-[#141412] rounded-[3px] text-[#111110] placeholder:text-[#6E6E67] focus:outline-2 focus:outline-[#141412]"
          />
          <select
            aria-label="Task priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="h-[30px] px-1.5 text-[10.5px] font-mono bg-[#F4F4EE] border border-[#141412] rounded-[3px] text-[#111110]"
          >
            <option value="high">High</option>
            <option value="medium">Med</option>
            <option value="low">Low</option>
          </select>
          <select
            aria-label="Task category"
            value={category}
            onChange={(e) => setCategory(e.target.value as TaskCategory)}
            className="h-[30px] px-1.5 text-[10.5px] font-mono bg-[#F4F4EE] border border-[#141412] rounded-[3px] text-[#111110]"
          >
            <option value="Work">Work</option>
            <option value="Strategy">Strategy</option>
            <option value="Personal">Personal</option>
          </select>
          <button
            type="submit"
            className="h-[30px] px-2.5 inline-flex items-center gap-1 text-[11px] font-semibold bg-[#141412] text-[#F2F2EC] rounded-[3px] hover:bg-[#2E2E2A] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </form>
        {errorMsg && (
          <p role="alert" className="mt-1 text-[10px] font-mono text-[#141412]">
            {errorMsg}
          </p>
        )}

        {/* Task List */}
        <div className="mt-2.5 flex-1 overflow-y-auto eink-scroll pr-1">
          {visibleTasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-6 border border-dashed border-[#141412]/35 rounded-[4px]">
              <p className="text-[12px] font-semibold text-[#181816]">No matching tasks</p>
              <p className="text-[10.5px] text-[#55554F] mt-0.5">
                {filter === 'completed'
                  ? 'Check off a task to track completed work.'
                  : 'Add your next priority above — saved automatically.'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#141412]/15">
              {visibleTasks.map((task) => (
                <li
                  key={task.id}
                  className="py-1.5 flex items-center justify-between gap-2 group"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-label={`${task.completed ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
                      className={`mt-[2px] w-4 h-4 rounded-[2px] border-[1.5px] border-[#141412] flex items-center justify-center shrink-0 cursor-pointer ${
                        task.completed ? 'bg-[#141412] text-[#F2F2EC]' : 'bg-[#F4F4EE]'
                      }`}
                    >
                      {task.completed && (
                        <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[11.5px] leading-snug truncate ${
                          task.completed
                            ? 'line-through text-[#6B6B64]'
                            : 'text-[#111110] font-medium'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="font-mono text-[9.5px] text-[#565650] tabular-nums">
                        {task.category} · {task.priority.toUpperCase()} · {task.dueLabel}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={`Delete task: ${task.title}`}
                    className="p-1 text-[#5A5A54] hover:text-[#111110] hover:bg-[#DCDCD3] rounded-[3px] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Right: Deep Work Focus Timer & Timeline */}
      <div className="flex flex-col p-3.5 justify-between overflow-hidden bg-[#E7E7E0]">
        <div>
          <div className="flex items-center justify-between pb-1.5 border-b border-[#141412]/25">
            <h2 className="font-display text-[12.5px] font-bold text-[#111110]">
              Deep Work Session
            </h2>
            <span className="font-mono text-[10px] text-[#55554F]">
              {timerRunning ? 'Active' : 'Standby'}
            </span>
          </div>

          <div className="mt-3 text-center py-2.5 px-3 border border-[#141412] rounded-[4px] bg-[#EFEFE9]">
            <p
              className="font-mono text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#111110] tabular-nums"
              data-testid="focus-timer-value"
            >
              {mins}:{secs}
            </p>
            <div className="mt-2.5 h-2 w-full border border-[#141412] rounded-[2px] overflow-hidden bg-[#E5E5DE]">
              <div
                style={{ width: `${timerProgressPct}%` }}
                className="h-full bg-[#141412] transition-all"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3 py-1 text-[10.5px] font-semibold bg-[#141412] text-[#F2F2EC] rounded-[3px] hover:bg-[#2C2C28] cursor-pointer"
              >
                {timerRunning ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>Start Focus</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(FOCUS_DEFAULT_SEC);
                }}
                aria-label="Reset focus timer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-medium border border-[#141412] text-[#141412] rounded-[3px] hover:bg-[#DCDCD3] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Compact Schedule Timeline */}
        <div className="mt-3 flex-1 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between pb-1 border-b border-[#141412]/20 mb-1.5">
            <h2 className="font-display text-[12px] font-bold text-[#111110]">Focus Blocks</h2>
            <span className="font-mono text-[9.5px] text-[#55554F]">IST</span>
          </div>
          <ul className="space-y-1.5 overflow-hidden">
            {SCHEDULE_EVENTS.map((ev) => (
              <li key={ev.id} className="flex items-baseline gap-2 text-[10.5px]">
                <span className="font-mono font-semibold text-[#141412] tabular-nums shrink-0">
                  {ev.time}
                </span>
                <span className="text-[#262623] truncate flex-1">{ev.title}</span>
                <span className="font-mono text-[9.5px] text-[#5B5B55] shrink-0">
                  {ev.duration}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
