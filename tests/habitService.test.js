import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { HabitService } from '../src/services/habitService.js';
import { buildHabitsCsv } from '../src/utils/csvExport.js';

describe('HabitService and CSV export', () => {
  it('creates habits, prevents duplicates, logs check-ins, and computes summaries', async () => {
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'habit-pulse-'));
    const storePath = path.join(tempDir, 'habits.json');

    try {
      const service = new HabitService(storePath);
      const created = await service.createHabit({ name: 'Read 20 pages', category: 'learning' });
      assert.equal(created.id, 1);

      await assert.rejects(() => service.createHabit({ name: 'read 20 pages' }), { statusCode: 409 });

      await service.logCheckin(1, { date: '2026-01-14', note: 'Clean Architecture ch. 5' });
      await service.logCheckin(1, { date: '2026-01-15' });

      const listed = await service.listHabits({ referenceDate: '2026-01-15' });
      assert.equal(listed[0].currentStreak, 2);

      const csv = buildHabitsCsv(listed);
      assert.match(csv, /Read 20 pages,learning,daily,5,2,no/);

      const report = await service.getSummaryReport('2026-01-15');
      assert.equal(report.activeHabits, 1);
    } finally {
      await fs.rm(tempDir, { recursive: true, force: true });
    }
  });
});
