import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

describe('habit-pulse CLI', () => {
  it('supports adding, listing, checking in, and exporting habits', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'habit-cli-'));
    const storePath = path.join(dir, 'cli-habits.json');
    const cliPath = path.resolve('bin/habit.js');
    const env = { ...process.env, HABIT_STORE_PATH: storePath };

    try {
      const addOut = await execFileAsync(process.execPath, [
        cliPath,
        'add',
        'Morning Hydration',
        '--category',
        'health',
        '--cadence',
        'daily',
      ], { env });
      assert.match(addOut.stdout, /Created habit #1: Morning Hydration/);

      const checkOut = await execFileAsync(process.execPath, [
        cliPath,
        'check',
        '1',
        '--date',
        '2026-01-25',
      ], { env });
      assert.match(checkOut.stdout, /Checked in #1/);

      const listOut = await execFileAsync(process.execPath, [cliPath, 'list'], { env });
      assert.match(listOut.stdout, /Morning Hydration/);

      const exportOut = await execFileAsync(process.execPath, [cliPath, 'export'], { env });
      assert.match(exportOut.stdout, /Morning Hydration,health,daily,5,1,no/);
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});
