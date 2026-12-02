import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Presentation } from 'lucide-react';
import { DeviceFrame } from './components/DeviceFrame';
import { DristiLogo } from './components/DristiLogo';
import { HardwareControlDock } from './components/HardwareControlDock';
import { EInkNavBar } from './components/eink/EInkNavBar';
import { EInkStatusBar } from './components/eink/EInkStatusBar';
import { PitchDeckView } from './components/pitch/PitchDeckView';
import { AiAgentsScreen } from './components/screens/AiAgentsScreen';
import { BusinessGtmScreen } from './components/screens/BusinessGtmScreen';
import { CustomWidgetsScreen } from './components/screens/CustomWidgetsScreen';
import { MainDashboardScreen } from './components/screens/MainDashboardScreen';
import { PersonalLifeScreen } from './components/screens/PersonalLifeScreen';
import { ProductivityScreen } from './components/screens/ProductivityScreen';
import { INITIAL_PITCH_SLIDES } from './data/pitchDeckData';
import {
  DEFAULT_WIDGETS,
  INITIAL_AGENTS,
  INITIAL_HABITS,
  INITIAL_TASKS,
} from './data/seedData';
import type {
  AgentTask,
  HabitItem,
  LayoutPreset,
  ScreenId,
  TaskCategory,
  TaskItem,
  TaskPriority,
  TimeMode,
  WidgetConfig,
  WidgetId,
} from './types/dristi';
import type { PitchSlide } from './types/pitchDeck';
import {
  HABITS_STORAGE_KEY,
  TASKS_STORAGE_KEY,
  WIDGETS_STORAGE_KEY,
  addTask,
  clearCompletedTasks,
  createCustomAgentTask,
  deleteTask,
  formatDristiClock,
  moveWidget,
  parseStoredTasks,
  toggleHabit,
  toggleTask,
  toggleWidgetVisibility,
  transitionAgentStatus,
} from './utils/dristiLogic';
import {
  PITCH_DECK_STORAGE_KEY,
  addSlideBullet,
  parseStoredSlides,
  removeSlideBullet,
  updateSlideBullet,
  updateSlideFields,
} from './utils/pitchDeckLogic';

type AppMode = 'pitch' | 'device';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>('pitch');

  // Pitch Deck state (persisted in localStorage)
  const [slides, setSlides] = useState<PitchSlide[]>(() =>
    parseStoredSlides(
      typeof window !== 'undefined'
        ? window.localStorage.getItem(PITCH_DECK_STORAGE_KEY)
        : null,
      INITIAL_PITCH_SLIDES
    )
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isEditingSlide, setIsEditingSlide] = useState(false);
  const [isPresentingDeck, setIsPresentingDeck] = useState(false);

  // Interactive E-Ink Device state
  const [activeScreen, setActiveScreen] = useState<ScreenId>('main');
  const [layoutPreset, setLayoutPreset] = useState<LayoutPreset>('executive');
  const [timeMode, setTimeMode] = useState<TimeMode>('reference');
  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  const [tasks, setTasks] = useState<TaskItem[]>(() =>
    parseStoredTasks(
      typeof window !== 'undefined' ? window.localStorage.getItem(TASKS_STORAGE_KEY) : null,
      INITIAL_TASKS
    )
  );

  const [widgets, setWidgets] = useState<WidgetConfig[]>(() =>
    typeof window !== 'undefined'
      ? loadStoredJson<WidgetConfig[]>(WIDGETS_STORAGE_KEY, DEFAULT_WIDGETS)
      : DEFAULT_WIDGETS
  );

  const [habits, setHabits] = useState<HabitItem[]>(() =>
    typeof window !== 'undefined'
      ? loadStoredJson<HabitItem[]>(HABITS_STORAGE_KEY, INITIAL_HABITS)
      : INITIAL_HABITS
  );

  const [agents, setAgents] = useState<AgentTask[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(INITIAL_AGENTS[0].id);

  const agentTimersRef = useRef<Map<string, number[]>>(new Map());

  // Sync persisted stores
  useEffect(() => {
    try {
      window.localStorage.setItem(PITCH_DECK_STORAGE_KEY, JSON.stringify(slides));
    } catch {
      // Ignore storage quota errors
    }
  }, [slides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WIDGETS_STORAGE_KEY, JSON.stringify(widgets));
    } catch {
      // Ignore storage quota errors
    }
  }, [widgets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
    } catch {
      // Ignore storage quota errors
    }
  }, [habits]);

  useEffect(() => {
    if (timeMode !== 'live') return;
    setNowDate(new Date());
    const id = window.setInterval(() => setNowDate(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [timeMode]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    const timersMap = agentTimersRef.current;
    return () => {
      timersMap.forEach((handles) => handles.forEach((h) => window.clearTimeout(h)));
      timersMap.clear();
    };
  }, []);

  // Pitch Deck handlers
  const handleUpdateSlideField = useCallback(
    (
      slideId: string,
      patch: Partial<
        Pick<
          PitchSlide,
          | 'kicker'
          | 'title'
          | 'subtitle'
          | 'epistemicNote'
          | 'calloutTitle'
          | 'calloutText'
          | 'citation'
          | 'speakerNotes'
        >
      >
    ) => {
      setSlides((prev) => updateSlideFields(prev, slideId, patch));
    },
    []
  );

  const handleUpdateSlideBullet = useCallback(
    (
      slideId: string,
      bulletId: string,
      patch: { label?: string; detail?: string; tag?: string }
    ) => {
      setSlides((prev) => updateSlideBullet(prev, slideId, bulletId, patch));
    },
    []
  );

  const handleAddSlideBullet = useCallback(
    (slideId: string, label: string, detail: string) => {
      setSlides((prev) => addSlideBullet(prev, slideId, label, detail));
    },
    []
  );

  const handleRemoveSlideBullet = useCallback((slideId: string, bulletId: string) => {
    setSlides((prev) => removeSlideBullet(prev, slideId, bulletId));
  }, []);

  const handleResetSlide = useCallback((slideId: string) => {
    const original = INITIAL_PITCH_SLIDES.find((s) => s.id === slideId);
    if (!original) return;
    setSlides((prev) => prev.map((s) => (s.id === slideId ? original : s)));
  }, []);

  const handleResetDeck = useCallback(() => {
    setSlides(INITIAL_PITCH_SLIDES);
  }, []);

  // Device handlers
  const triggerEInkRefresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  const handleSelectScreen = useCallback(
    (nextScreen: ScreenId) => {
      if (nextScreen === activeScreen) return;
      setActiveScreen(nextScreen);
      triggerEInkRefresh();
    },
    [activeScreen, triggerEInkRefresh]
  );

  const handleChangeLayoutPreset = useCallback(
    (preset: LayoutPreset) => {
      if (preset === layoutPreset) return;
      setLayoutPreset(preset);
      triggerEInkRefresh();
    },
    [layoutPreset, triggerEInkRefresh]
  );

  const handleToggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  const handleAddTask = useCallback(
    (title: string, priority: TaskPriority, category: TaskCategory) => {
      setTasks((prev) => addTask(prev, { title, priority, category, dueLabel: 'Today' }));
    },
    []
  );

  const handleToggleTask = useCallback((taskId: string) => {
    setTasks((prev) => toggleTask(prev, taskId));
  }, []);

  const handleDeleteTask = useCallback((taskId: string) => {
    setTasks((prev) => deleteTask(prev, taskId));
  }, []);

  const handleClearCompleted = useCallback(() => {
    setTasks((prev) => clearCompletedTasks(prev));
  }, []);

  const handleToggleHabit = useCallback((habitId: string) => {
    setHabits((prev) => toggleHabit(prev, habitId));
  }, []);

  const handleToggleWidget = useCallback((widgetId: WidgetId) => {
    setWidgets((prev) => toggleWidgetVisibility(prev, widgetId));
  }, []);

  const handleMoveWidget = useCallback((widgetId: WidgetId, direction: 'up' | 'down') => {
    setWidgets((prev) => moveWidget(prev, widgetId, direction));
  }, []);

  const handleResetWidgets = useCallback(() => {
    setWidgets(DEFAULT_WIDGETS);
    setLayoutPreset('executive');
    triggerEInkRefresh();
  }, [triggerEInkRefresh]);

  const scheduleAgentLifecycle = useCallback(
    (agentId: string, steps: string[]) => {
      const existing = agentTimersRef.current.get(agentId);
      if (existing) {
        existing.forEach((h) => window.clearTimeout(h));
      }

      const handles: number[] = [];

      setAgents((prev) =>
        transitionAgentStatus(prev, agentId, 'queued', {
          progress: 14,
          currentStep: 'Queued in Dristi scheduler',
        })
      );

      handles.push(
        window.setTimeout(() => {
          setAgents((prev) =>
            transitionAgentStatus(prev, agentId, 'running', {
              progress: 38,
              currentStep: steps[0] ?? 'Gathering context',
            })
          );
        }, 700)
      );

      handles.push(
        window.setTimeout(() => {
          setAgents((prev) =>
            transitionAgentStatus(prev, agentId, 'running', {
              progress: 68,
              currentStep: steps[1] ?? 'Analyzing signals',
            })
          );
        }, 1450)
      );

      handles.push(
        window.setTimeout(() => {
          setAgents((prev) =>
            transitionAgentStatus(prev, agentId, 'running', {
              progress: 92,
              currentStep: steps[2] ?? 'Writing E-Ink summary',
            })
          );
        }, 2150)
      );

      handles.push(
        window.setTimeout(() => {
          setAgents((prev) =>
            transitionAgentStatus(prev, agentId, 'completed', {
              progress: 100,
              currentStep: 'Briefing published to E-Ink display',
              lastRunLabel: 'Just now',
            })
          );
          triggerEInkRefresh();
          agentTimersRef.current.delete(agentId);
        }, 2800)
      );

      agentTimersRef.current.set(agentId, handles);
    },
    [triggerEInkRefresh]
  );

  const handleRunAgent = useCallback(
    (agentId: string) => {
      const target = agents.find((a) => a.id === agentId);
      if (!target) return;
      scheduleAgentLifecycle(agentId, target.steps);
    },
    [agents, scheduleAgentLifecycle]
  );

  const handleDispatchCustomAgent = useCallback(
    (name: string, prompt: string) => {
      const created = createCustomAgentTask(name, prompt);
      if (!created) return;
      setAgents((prev) => [created, ...prev]);
      setSelectedAgentId(created.id);
      scheduleAgentLifecycle(created.id, created.steps);
    },
    [scheduleAgentLifecycle]
  );

  const clock = useMemo(() => formatDristiClock(timeMode, nowDate), [timeMode, nowDate]);
  const activeTaskCount = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks]
  );
  const runningAgentCount = useMemo(
    () => agents.filter((a) => a.status === 'queued' || a.status === 'running').length,
    [agents]
  );

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'main':
        return (
          <MainDashboardScreen
            layoutPreset={layoutPreset}
            widgets={widgets}
            tasks={tasks}
            agents={agents}
            habits={habits}
            onToggleTask={handleToggleTask}
            onRunAgent={handleRunAgent}
            onNavigate={handleSelectScreen}
          />
        );
      case 'productivity':
        return (
          <ProductivityScreen
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onClearCompleted={handleClearCompleted}
          />
        );
      case 'business':
        return <BusinessGtmScreen />;
      case 'agents':
        return (
          <AiAgentsScreen
            agents={agents}
            selectedAgentId={selectedAgentId}
            onSelectAgent={setSelectedAgentId}
            onRunAgent={handleRunAgent}
            onDispatchCustomAgent={handleDispatchCustomAgent}
          />
        );
      case 'personal':
        return (
          <PersonalLifeScreen
            habits={habits}
            onToggleHabit={handleToggleHabit}
          />
        );
      case 'widgets':
        return (
          <CustomWidgetsScreen
            widgets={widgets}
            layoutPreset={layoutPreset}
            onChangeLayoutPreset={handleChangeLayoutPreset}
            onToggleWidget={handleToggleWidget}
            onMoveWidget={handleMoveWidget}
            onResetWidgets={handleResetWidgets}
            onNavigate={handleSelectScreen}
          />
        );
    }
  };

  const displaySurface = (
    <>
      <EInkStatusBar
        clock={clock}
        timeMode={timeMode}
        layoutPreset={layoutPreset}
        activeAgentRunning={runningAgentCount > 0}
      />
      <div className="flex-1 flex flex-col overflow-hidden">{renderActiveScreen()}</div>
      <EInkNavBar
        activeScreen={activeScreen}
        onSelectScreen={handleSelectScreen}
        activeTaskCount={activeTaskCount}
        runningAgentCount={runningAgentCount}
      />
    </>
  );

  const jumpToSlide = (index: number) => {
    setAppMode('pitch');
    setActiveSlideIndex(index);
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden bg-gradient-to-b from-[#EBE8E1] via-[#E6E2D9] to-[#DAD5CA] print:h-auto print:overflow-visible print:bg-white">
      {/* Studio Desk Horizon Seam (only shown in Live Device mode) */}
      {appMode === 'device' && (
        <div
          aria-hidden="true"
          className="print:hidden pointer-events-none fixed inset-x-0 bottom-0 h-[34vh] bg-gradient-to-b from-[#DDD8CE] to-[#CFCAC0] border-t border-[#C7C1B5]/70"
        />
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="print:hidden relative z-10 w-full px-5 sm:px-8 h-[56px] border-b border-[#D4CFC3] bg-[#F1EEE7]/90 flex items-center justify-between gap-8 shrink-0">
        <DristiLogo variant="header" />

        <nav
          aria-label="Primary Workspace Navigation"
          className="flex items-center gap-6 text-[13px] font-medium text-[#54514A]"
        >
          <button
            type="button"
            onClick={() => setAppMode('pitch')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] ${
              appMode === 'pitch'
                ? 'text-[#141412] border-[#141412] font-semibold'
                : 'border-transparent hover:text-[#141412]'
            }`}
          >
            Pitch Deck
          </button>
          <button
            type="button"
            onClick={() => setAppMode('device')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] ${
              appMode === 'device'
                ? 'text-[#141412] border-[#141412] font-semibold'
                : 'border-transparent hover:text-[#141412]'
            }`}
          >
            Live Device
          </button>
          <button
            type="button"
            onClick={() => jumpToSlide(3)}
            className="hidden md:inline-block py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] border-transparent hover:text-[#141412]"
          >
            Hardware
          </button>
          <button
            type="button"
            onClick={() => jumpToSlide(6)}
            className="hidden md:inline-block py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] border-transparent hover:text-[#141412]"
          >
            Market
          </button>
          <button
            type="button"
            onClick={() => jumpToSlide(12)}
            className="hidden md:inline-block py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] border-transparent hover:text-[#141412]"
          >
            Financials
          </button>
        </nav>

        {appMode === 'pitch' ? (
          <button
            type="button"
            onClick={() => setIsPresentingDeck(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#F6F5F0] bg-[#181816] hover:bg-[#2E2E2A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181816]"
          >
            <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Present Deck</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#F6F5F0] bg-[#181816] hover:bg-[#2E2E2A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181816]"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Fullscreen Display</span>
          </button>
        )}
      </header>

      {/* Main Content Area */}
      {appMode === 'pitch' ? (
        <PitchDeckView
          slides={slides}
          activeIndex={activeSlideIndex}
          onChangeIndex={setActiveSlideIndex}
          isEditing={isEditingSlide}
          onToggleEditing={() => setIsEditingSlide((v) => !v)}
          isPresenting={isPresentingDeck}
          onTogglePresenting={() => setIsPresentingDeck((v) => !v)}
          onUpdateField={handleUpdateSlideField}
          onUpdateBullet={handleUpdateSlideBullet}
          onAddBullet={handleAddSlideBullet}
          onRemoveBullet={handleRemoveSlideBullet}
          onResetSlide={handleResetSlide}
          onResetDeck={handleResetDeck}
          liveDemoPreview={displaySurface}
          onOpenLiveDevice={() => setAppMode('device')}
        />
      ) : (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-6 pt-3 pb-6 gap-5 overflow-y-auto">
          <DeviceFrame
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            refreshTick={refreshTick}
            onTriggerRefresh={triggerEInkRefresh}
          >
            {displaySurface}
          </DeviceFrame>

          <HardwareControlDock
            timeMode={timeMode}
            onChangeTimeMode={setTimeMode}
            layoutPreset={layoutPreset}
            onChangeLayoutPreset={handleChangeLayoutPreset}
            onTriggerRefresh={triggerEInkRefresh}
            onToggleFullscreen={handleToggleFullscreen}
          />
        </main>
      )}
    </div>
  );
}
