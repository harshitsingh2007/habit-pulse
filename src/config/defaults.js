import path from 'node:path';

export const DEFAULT_PORT = Number.parseInt(process.env.PORT || '4100', 10) || 4100;

export const DEFAULT_STORE_PATH = path.resolve(
  process.env.HABIT_STORE_PATH || path.join(process.cwd(), 'data', 'habits.json'),
);

export const VALID_CADENCES = new Set(['daily', 'weekdays', 'weekends']);

export const DEFAULT_TARGET_DAYS_PER_WEEK = 5;
