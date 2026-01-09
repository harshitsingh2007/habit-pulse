import { addDays, getWeekdayName } from '../utils/dateUtils.js';
import { computeCurrentStreak } from './streakCalculator.js';

export function isScheduledForDate(habit, dateKey) {
  const weekday = getWeekdayName(dateKey);
  if (!weekday) return false;
  if (habit.cadence === 'weekdays') {
    return weekday !== 'Sat' && weekday !== 'Sun';
  }
  if (habit.cadence === 'weekends') {
    return weekday === 'Sat' || weekday === 'Sun';
  }
  return true;
}

export function buildDailyReminders(habits, referenceDate) {
  const pending = [];

  for (const habit of habits) {
    if (habit.archived || !isScheduledForDate(habit, referenceDate)) {
      continue;
    }
    const checkins = habit.checkins || [];
    if (checkins.includes(referenceDate)) {
      continue;
    }
    const streak = computeCurrentStreak(checkins, addDays(referenceDate, -1));
    pending.push({
      id: habit.id,
      name: habit.name,
      category: habit.category || 'general',
      streakAtRisk: streak,
    });
  }

  return pending.sort((a, b) => b.streakAtRisk - a.streakAtRisk || a.name.localeCompare(b.name));
}
