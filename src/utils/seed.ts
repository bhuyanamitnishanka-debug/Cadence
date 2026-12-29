import { AppState, CURRENT_VERSION, DailyLog, Habit, Task } from '../types';
import { addDays, getDayOfWeek, getTodayISO } from './date';

function createSeededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const SAMPLE_NOTES: string[] = [
  'Protected the morning block before checking messages. Finished the draft with energy to spare.',
  'Long walk outside cleared the midday slump. Kept dinner light and read two quiet chapters.',
  'Energy dipped after lunch—switched to low-stakes organizing and resumed deep work at four.',
  'Noticeably calmer week when stretching happens right after waking up.',
  'Skipped the evening journal yesterday and felt scattered; glad to be back on rhythm tonight.',
  'Strong momentum on creative sketches. Three focused sessions beat an unfocused afternoon.',
  'Met a friend for coffee instead of rushing home. Restorative trade-off.',
  'Slept poorly but hit the essentials: hydration, a short walk, and twenty minutes of reading.',
  'Cleared the backlog before noon. Left the afternoon open for deliberate thinking.',
  'Small steady steps are compounding—reading every night now feels completely automatic.',
  'Rainy morning made it tempting to skip movement, did fifteen minutes indoors anyway.',
  'Best deep-work block of the month. Phone stayed in another room the entire session.',
  'Reviewed notes from last month and trimmed one task that no longer felt important.',
  'Took a proper screen-free break after dinner. Sleep quality felt much deeper.',
];

export function createStarterState(todayISO: string = getTodayISO()): AppState {
  const createdStart = addDays(todayISO, -95);
  const rand = createSeededRandom(20261229);

  const habits: Habit[] = [
    {
      id: 'h-deep-work',
      name: 'Deep focus session',
      description: 'Uninterrupted work block with notifications silenced.',
      category: 'Focus',
      timeOfDay: 'Morning',
      type: 'numeric',
      targetValue: 90,
      unit: 'min',
      stepSize: 15,
      scheduleDays: [1, 2, 3, 4, 5],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-hydration',
      name: 'Daily hydration',
      description: 'Steady water intake from morning through early evening.',
      category: 'Health',
      timeOfDay: 'Anytime',
      type: 'numeric',
      targetValue: 8,
      unit: 'glasses',
      stepSize: 1,
      scheduleDays: [0, 1, 2, 3, 4, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-reading',
      name: 'Read non-fiction',
      description: 'Quiet book time away from screens before bed.',
      category: 'Learning',
      timeOfDay: 'Evening',
      type: 'numeric',
      targetValue: 30,
      unit: 'min',
      stepSize: 10,
      scheduleDays: [0, 1, 2, 3, 4, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-walk',
      name: 'Outdoor walk',
      description: 'Brisk loop in natural daylight without headphones.',
      category: 'Health',
      timeOfDay: 'Afternoon',
      type: 'boolean',
      scheduleDays: [0, 1, 2, 3, 4, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-meditation',
      name: 'Morning stillness',
      description: 'Ten quiet minutes of breathing before opening a laptop.',
      category: 'Mindfulness',
      timeOfDay: 'Morning',
      type: 'boolean',
      scheduleDays: [0, 1, 2, 3, 4, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-writing',
      name: 'Journal & sketch notes',
      description: 'Capture one clear observation, idea, or outline.',
      category: 'Craft',
      timeOfDay: 'Evening',
      type: 'boolean',
      scheduleDays: [1, 2, 3, 4, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-mobility',
      name: 'Mobility & stretch',
      description: 'Hip, shoulder, and spine reset after sitting.',
      category: 'Health',
      timeOfDay: 'Afternoon',
      type: 'numeric',
      targetValue: 15,
      unit: 'min',
      stepSize: 5,
      scheduleDays: [1, 3, 5, 6],
      createdAt: createdStart,
      archived: false,
    },
    {
      id: 'h-inbox-zero',
      name: 'Evening desk reset',
      description: 'Archived older experiment—paused for the season.',
      category: 'Focus',
      timeOfDay: 'Evening',
      type: 'boolean',
      scheduleDays: [1, 2, 3, 4, 5],
      createdAt: createdStart,
      archived: true,
    },
  ];

  // Baseline completion probabilities per habit with gentle upward trend over time
  const baseRates: Record<string, number> = {
    'h-deep-work': 0.78,
    'h-hydration': 0.84,
    'h-reading': 0.76,
    'h-walk': 0.72,
    'h-meditation': 0.68,
    'h-writing': 0.65,
    'h-mobility': 0.62,
  };

  const logs: Record<string, DailyLog> = {};
  let noteIndex = 0;

  for (let offset = 90; offset >= 1; offset--) {
    const iso = addDays(todayISO, -offset);
    const weekday = getDayOfWeek(iso);
    const momentumBoost = ((90 - offset) / 90) * 0.14;
    // Occasional softer weekend or busy day
    const dayMood = rand() < 0.11 ? -0.35 : rand() > 0.86 ? 0.18 : 0;

    const habitValues: Record<string, boolean | number> = {};

    for (const habit of habits) {
      if (habit.archived) continue;
      if (!habit.scheduleDays.includes(weekday)) continue;

      const prob = Math.min(
        0.96,
        Math.max(0.15, (baseRates[habit.id] ?? 0.7) + momentumBoost + dayMood)
      );
      const hit = rand() < prob;

      if (habit.type === 'boolean') {
        habitValues[habit.id] = hit;
      } else {
        const target = habit.targetValue || 1;
        const step = habit.stepSize || 1;
        if (hit) {
          habitValues[habit.id] = target;
        } else if (rand() < 0.55) {
          const partialSteps = Math.max(
            1,
            Math.floor(((0.3 + rand() * 0.5) * target) / step)
          );
          habitValues[habit.id] = Math.min(target - step, partialSteps * step);
        } else {
          habitValues[habit.id] = 0;
        }
      }
    }

    // Add editorial notes on roughly 1 in 4 days, plus the last few days
    const shouldHaveNote =
      offset === 1 || offset === 2 || offset === 4 || offset === 7 || rand() < 0.16;

    logs[iso] = {
      habitValues,
      note: shouldHaveNote ? SAMPLE_NOTES[noteIndex++ % SAMPLE_NOTES.length] : '',
    };
  }

  // Partial progress for today so the user sees an active day ready to finish
  const todayWeekday = getDayOfWeek(todayISO);
  const todayValues: Record<string, boolean | number> = {
    'h-hydration': 5,
    'h-meditation': true,
  };
  if ([1, 2, 3, 4, 5].includes(todayWeekday)) {
    todayValues['h-deep-work'] = 60;
  }

  logs[todayISO] = {
    habitValues: todayValues,
    note: '',
  };

  const now = Date.now();
  const tasks: Task[] = [
    {
      id: 't-1',
      title: 'Draft quarterly personal priorities memo',
      date: todayISO,
      completed: false,
      priority: 'high',
      createdAt: now - 3600_000 * 4,
    },
    {
      id: 't-2',
      title: 'Review reading highlights and export notes',
      date: todayISO,
      completed: true,
      priority: 'normal',
      createdAt: now - 3600_000 * 3,
    },
    {
      id: 't-3',
      title: 'Plan weekend hike route and pack gear',
      date: todayISO,
      completed: false,
      priority: 'normal',
      createdAt: now - 3600_000 * 2,
    },
    {
      id: 't-4',
      title: 'Archive finished project folder',
      date: addDays(todayISO, -1),
      completed: true,
      priority: 'normal',
      createdAt: now - 86400_000,
    },
    {
      id: 't-5',
      title: 'Call dentist to confirm spring check-up',
      date: addDays(todayISO, -1),
      completed: true,
      priority: 'high',
      createdAt: now - 86400_000 + 1000,
    },
    {
      id: 't-6',
      title: 'Sketch layout ideas for study corner',
      date: addDays(todayISO, -2),
      completed: true,
      priority: 'normal',
      createdAt: now - 86400_000 * 2,
    },
  ];

  return {
    version: CURRENT_VERSION,
    habits,
    logs,
    tasks,
    seeded: true,
  };
}

export function createEmptyState(): AppState {
  return {
    version: CURRENT_VERSION,
    habits: [],
    logs: {},
    tasks: [],
    seeded: false,
  };
}
