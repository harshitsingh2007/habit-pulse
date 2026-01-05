import { DEFAULT_TARGET_DAYS_PER_WEEK, VALID_CADENCES } from '../config/defaults.js';
import { isValidDateKey } from './dateUtils.js';

export function normalizeSlug(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateHabitPayload(body = {}) {
  const errors = [];
  const data = {};

  if (typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push('Habit name must be at least 2 characters long.');
  } else {
    data.name = body.name.trim();
  }

  const cadence = body.cadence === undefined ? 'daily' : String(body.cadence).toLowerCase();
  if (!VALID_CADENCES.has(cadence)) {
    errors.push('Cadence must be one of: daily, weekdays, weekends.');
  } else {
    data.cadence = cadence;
  }

  const rawTarget = body.targetPerWeek ?? DEFAULT_TARGET_DAYS_PER_WEEK;
  const parsedTarget = Number(rawTarget);
  if (!Number.isInteger(parsedTarget) || parsedTarget < 1 || parsedTarget > 7) {
    errors.push('targetPerWeek must be an integer between 1 and 7.');
  } else {
    data.targetPerWeek = parsedTarget;
  }

  if (body.category !== undefined) {
    if (typeof body.category !== 'string' || body.category.trim().length === 0) {
      errors.push('Category must be a non-empty string when provided.');
    } else {
      data.category = body.category.trim().toLowerCase();
    }
  } else {
    data.category = 'general';
  }

  return { valid: errors.length === 0, errors, data };
}

export function validateCheckinPayload(body = {}) {
  const errors = [];
  const data = {};

  if (!isValidDateKey(body.date)) {
    errors.push('date must be a valid YYYY-MM-DD date string.');
  } else {
    data.date = body.date;
  }

  if (body.note !== undefined) {
    if (typeof body.note !== 'string') {
      errors.push('note must be a string.');
    } else {
      data.note = body.note.trim().slice(0, 140);
    }
  }

  return { valid: errors.length === 0, errors, data };
}
