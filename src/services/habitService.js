import { buildCalendarMatrix, findBestWeekday, summarizeWeeklyTotals } from '../engine/heatmapBuilder.js';
import { buildDailyReminders } from '../engine/reminderPlanner.js';
import { computeCompletionRate, computeCurrentStreak, computeLongestStreak } from '../engine/streakCalculator.js';
import { loadStore, saveStore } from '../storage/jsonStore.js';
import { addDays, formatUtcDateKey } from '../utils/dateUtils.js';
import { validateCheckinPayload, validateHabitPayload } from '../utils/validators.js';

export class HabitService {
  constructor(storePath) {
    this.storePath = storePath;
  }

  async listHabits({ includeArchived = false, category = '', referenceDate = formatUtcDateKey() } = {}) {
    const store = await loadStore(this.storePath);
    const weekStart = addDays(referenceDate, -6);

    return store.habits
      .filter((habit) => (includeArchived ? true : !habit.archived))
      .filter((habit) => (category ? habit.category === category.toLowerCase() : true))
      .map((habit) => ({
        ...habit,
        currentStreak: computeCurrentStreak(habit.checkins || [], referenceDate),
        longestStreak: computeLongestStreak(habit.checkins || []),
        weeklyRate: computeCompletionRate(habit.checkins || [], weekStart, referenceDate),
      }));
  }

  async createHabit(payload) {
    const validation = validateHabitPayload(payload);
    if (!validation.valid) {
      const error = new Error(validation.errors[0]);
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    const store = await loadStore(this.storePath);
    const duplicate = store.habits.some(
      (item) => !item.archived && item.name.toLowerCase() === validation.data.name.toLowerCase(),
    );
    if (duplicate) {
      const error = new Error('An active habit with that name already exists.');
      error.statusCode = 409;
      throw error;
    }

    const habit = {
      id: store.nextId,
      name: validation.data.name,
      category: validation.data.category,
      cadence: validation.data.cadence,
      targetPerWeek: validation.data.targetPerWeek,
      archived: false,
      checkins: [],
      notes: {},
      createdAt: new Date().toISOString(),
    };

    store.nextId += 1;
    store.habits.push(habit);
    await saveStore(this.storePath, store);
    return habit;
  }

  async logCheckin(habitId, payload) {
    const validation = validateCheckinPayload(payload);
    if (!validation.valid) {
      const error = new Error(validation.errors[0]);
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    const store = await loadStore(this.storePath);
    const habit = store.habits.find((item) => item.id === Number(habitId));
    if (!habit) {
      const error = new Error('Habit not found.');
      error.statusCode = 404;
      throw error;
    }

    if (!habit.checkins.includes(validation.data.date)) {
      habit.checkins.push(validation.data.date);
      habit.checkins.sort();
    }
    if (validation.data.note) {
      habit.notes = habit.notes || {};
      habit.notes[validation.data.date] = validation.data.note;
    }

    await saveStore(this.storePath, store);
    return habit;
  }

  async toggleCheckin(habitId, dateKey) {
    const validation = validateCheckinPayload({ date: dateKey });
    if (!validation.valid) {
      const error = new Error(validation.errors[0]);
      error.statusCode = 400;
      throw error;
    }

    const store = await loadStore(this.storePath);
    const habit = store.habits.find((item) => item.id === Number(habitId));
    if (!habit) {
      const error = new Error('Habit not found.');
      error.statusCode = 404;
      throw error;
    }

    const index = habit.checkins.indexOf(dateKey);
    if (index === -1) {
      habit.checkins.push(dateKey);
      habit.checkins.sort();
    } else {
      habit.checkins.splice(index, 1);
      if (habit.notes && habit.notes[dateKey]) {
        delete habit.notes[dateKey];
      }
    }

    await saveStore(this.storePath, store);
    return habit;
  }

  async archiveHabit(habitId, archived = true) {
    const store = await loadStore(this.storePath);
    const habit = store.habits.find((item) => item.id === Number(habitId));
    if (!habit) {
      const error = new Error('Habit not found.');
      error.statusCode = 404;
      throw error;
    }

    habit.archived = Boolean(archived);
    await saveStore(this.storePath, store);
    return habit;
  }

  async getSummaryReport(referenceDate = formatUtcDateKey()) {
    const store = await loadStore(this.storePath);
    const start28 = addDays(referenceDate, -27);
    return {
      referenceDate,
      activeHabits: store.habits.filter((h) => !h.archived).length,
      dueToday: buildDailyReminders(store.habits, referenceDate),
      weeklyTotals: summarizeWeeklyTotals(store.habits, referenceDate, 4),
      heatmap28Days: buildCalendarMatrix(store.habits, start28, referenceDate),
      bestWeekday: findBestWeekday(store.habits),
    };
  }
}
