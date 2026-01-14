import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildHabitsCsv } from '../src/utils/csvExport.js';
import { renderHabitAsciiTable } from '../src/utils/tableFormat.js';

describe('csvExport and tableFormat', () => {
  it('escapes commas and quotes in CSV output', () => {
    const csv = buildHabitsCsv([
      {
        id: 1,
        name: 'Study "Algorithms", Graphs',
        category: 'coding',
        cadence: 'daily',
        targetPerWeek: 5,
        checkins: ['2026-01-04'],
        archived: false,
      },
    ]);
    assert.match(csv, /"Study ""Algorithms"", Graphs"/);
  });

  it('formats ASCII summary table or empty state text', () => {
    assert.equal(renderHabitAsciiTable([]), 'No habits recorded.');
    const table = renderHabitAsciiTable([
      { id: 1, name: 'Journaling', cadence: 'daily', currentStreak: 4, longestStreak: 9 },
    ]);
    assert.match(table, /Journaling/);
    assert.match(table, /4d/);
  });
});
