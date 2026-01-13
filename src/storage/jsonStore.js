import fs from 'node:fs/promises';
import path from 'node:path';

export function createEmptyStore() {
  return {
    version: 1,
    nextId: 1,
    habits: [],
  };
}

export async function loadStore(storePath) {
  try {
    const raw = await fs.readFile(storePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.habits)) {
      return createEmptyStore();
    }
    return {
      version: parsed.version || 1,
      nextId: Number.isInteger(parsed.nextId) ? parsed.nextId : parsed.habits.length + 1,
      habits: parsed.habits,
    };
  } catch (err) {
    if (err.code === 'ENOENT') {
      return createEmptyStore();
    }
    throw err;
  }
}

export async function saveStore(storePath, data) {
  const dir = path.dirname(storePath);
  await fs.mkdir(dir, { recursive: true });
  const tempPath = `${storePath}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  await fs.rename(tempPath, storePath);
  return storePath;
}
