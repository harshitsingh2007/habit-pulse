import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createEmptyStore, loadStore, saveStore } from '../src/storage/jsonStore.js';

describe('jsonStore', () => {
  it('returns an empty store when file does not exist', async () => {
    const missing = path.join(os.tmpdir(), `missing-habits-${Date.now()}.json`);
    const store = await loadStore(missing);
    assert.deepEqual(store, createEmptyStore());
  });

  it('persists and reloads store atomically', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'habit-store-'));
    const target = path.join(dir, 'nested', 'habits.json');
    try {
      await saveStore(target, { version: 1, nextId: 2, habits: [{ id: 1, name: 'Run' }] });
      const loaded = await loadStore(target);
      assert.equal(loaded.nextId, 2);
      assert.equal(loaded.habits[0].name, 'Run');
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});
