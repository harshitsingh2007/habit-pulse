import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createAppServer } from '../src/server.js';

describe('habit-pulse HTTP API and static UI', () => {
  it('serves health, habit CRUD, check-ins, summary reports, CSV export, and UI index', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'habit-http-'));
    const storePath = path.join(dir, 'habits.json');
    const server = createAppServer({ storePath });

    await new Promise((resolve) => server.listen(0, resolve));
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    try {
      const healthRes = await fetch(`${baseUrl}/api/health`);
      assert.equal(healthRes.status, 200);
      assert.equal((await healthRes.json()).status, 'ok');

      const createRes = await fetch(`${baseUrl}/api/habits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Practice SQL', category: 'coding', targetPerWeek: 6 }),
      });
      assert.equal(createRes.status, 201);
      const created = await createRes.json();

      const toggleRes = await fetch(`${baseUrl}/api/habits/${created.id}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: '2026-01-20' }),
      });
      assert.equal(toggleRes.status, 200);
      const toggled = await toggleRes.json();
      assert.deepEqual(toggled.checkins, ['2026-01-20']);

      const reportRes = await fetch(`${baseUrl}/api/reports/summary?date=2026-01-20`);
      assert.equal(reportRes.status, 200);
      const report = await reportRes.json();
      assert.equal(report.activeHabits, 1);

      const csvRes = await fetch(`${baseUrl}/api/export.csv`);
      assert.equal(csvRes.status, 200);
      const csvText = await csvRes.text();
      assert.match(csvText, /Practice SQL/);

      const uiRes = await fetch(`${baseUrl}/`);
      assert.equal(uiRes.status, 200);
      const html = await uiRes.text();
      assert.match(html, /HabitPulse/);
    } finally {
      await new Promise((resolve) => server.close(resolve));
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});
