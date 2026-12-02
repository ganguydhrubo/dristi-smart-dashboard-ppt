import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addTask,
  clearCompletedTasks,
  createCustomAgentTask,
  deleteTask,
  filterTasks,
  formatDristiClock,
  getHabitCompletionRate,
  getTaskStats,
  getVisibleWidgets,
  moveWidget,
  parseStoredTasks,
  toggleHabit,
  toggleTask,
  toggleWidgetVisibility,
  transitionAgentStatus,
} from './dristiLogic';
import {
  DEFAULT_WIDGETS,
  INITIAL_AGENTS,
  INITIAL_HABITS,
  INITIAL_TASKS,
} from '../data/seedData';

test('task CRUD: add, toggle, delete, clearCompleted, and stats', () => {
  const added = addTask(
    INITIAL_TASKS,
    { title: '  Ship firmware OTA  ', priority: 'high', category: 'Work', dueLabel: '18:00' },
    1700000000000
  );
  assert.equal(added.length, INITIAL_TASKS.length + 1);
  assert.equal(added[0].title, 'Ship firmware OTA');
  assert.equal(added[0].completed, false);

  // Empty title should be ignored
  const unchanged = addTask(added, { title: '   ', priority: 'low', category: 'Work' });
  assert.equal(unchanged.length, added.length);

  // Toggle newly added task complete
  const toggled = toggleTask(added, added[0].id);
  assert.equal(toggled[0].completed, true);

  // Filter checks
  assert.equal(filterTasks(toggled, 'completed').length, 2);
  assert.equal(filterTasks(toggled, 'active').length, toggled.length - 2);

  // Stats check
  const stats = getTaskStats(toggled);
  assert.equal(stats.total, 6);
  assert.equal(stats.completed, 2);
  assert.equal(stats.completionPct, 33);

  // Delete specific task
  const afterDelete = deleteTask(toggled, added[0].id);
  assert.equal(afterDelete.length, INITIAL_TASKS.length);

  // Clear completed
  const activeOnly = clearCompletedTasks(afterDelete);
  assert.equal(activeOnly.every((t) => !t.completed), true);
});

test('parseStoredTasks validates persisted JSON safely', () => {
  const serialized = JSON.stringify(INITIAL_TASKS);
  const restored = parseStoredTasks(serialized, []);
  assert.equal(restored.length, INITIAL_TASKS.length);
  assert.equal(restored[0].title, INITIAL_TASKS[0].title);

  // Corrupt JSON falls back cleanly
  const fallback = parseStoredTasks('{not-valid-json', INITIAL_TASKS);
  assert.equal(fallback.length, INITIAL_TASKS.length);
});

test('AI agent lifecycle transitions Queued -> Running -> Completed', () => {
  const targetId = INITIAL_AGENTS[1].id;
  const queued = transitionAgentStatus(INITIAL_AGENTS, targetId, 'queued', {
    progress: 12,
    currentStep: 'Queued in Dristi runtime',
  });
  assert.equal(queued[1].status, 'queued');
  assert.equal(queued[1].progress, 12);

  const running = transitionAgentStatus(queued, targetId, 'running', {
    progress: 55,
    currentStep: 'Enriching firmographics',
  });
  assert.equal(running[1].status, 'running');
  assert.equal(running[1].progress, 55);

  const completed = transitionAgentStatus(running, targetId, 'completed', {
    progress: 100,
    currentStep: 'Briefing published',
    lastRunLabel: 'Just now',
  });
  assert.equal(completed[1].status, 'completed');
  assert.equal(completed[1].progress, 100);

  const custom = createCustomAgentTask('Investor Q&A', 'Summarize runway and CAC payback', 12345);
  assert.ok(custom);
  assert.equal(custom.status, 'queued');
  assert.equal(createCustomAgentTask('', 'Prompt'), null);
});

test('widget visibility toggle and reordering preserve deterministic order', () => {
  const hiddenTasks = toggleWidgetVisibility(DEFAULT_WIDGETS, 'tasks');
  assert.equal(hiddenTasks.find((w) => w.id === 'tasks')?.visible, false);

  const movedUp = moveWidget(DEFAULT_WIDGETS, 'markets', 'up');
  const visible = getVisibleWidgets(movedUp);
  assert.equal(visible[0].id, 'markets');
  assert.equal(visible[1].id, 'tasks');
});

test('habits toggling updates streak and completion rate', () => {
  const before = getHabitCompletionRate(INITIAL_HABITS);
  assert.equal(before.completed, 2);

  const next = toggleHabit(INITIAL_HABITS, 'hab-3');
  const after = getHabitCompletionRate(next);
  assert.equal(after.completed, 3);
  assert.equal(next.find((h) => h.id === 'hab-3')?.streakDays, 9);
});

test('clock formatting distinguishes reference time vs live system time', () => {
  const ref = formatDristiClock('reference', new Date('2026-05-14T18:05:00'));
  assert.equal(ref.time, '09:41');
  assert.equal(ref.period, 'AM');
  assert.equal(ref.dateLabel, '01 Dec 2026');

  const live = formatDristiClock('live', new Date('2026-05-14T18:05:00'));
  assert.equal(live.time, '06:05');
  assert.equal(live.period, 'PM');
  assert.equal(live.dateLabel, '14 May 2026');
});
