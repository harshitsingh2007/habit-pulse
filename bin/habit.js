#!/usr/bin/env node
import { DEFAULT_STORE_PATH } from '../src/config/defaults.js';
import { HabitService } from '../src/services/habitService.js';
import { loadStore } from '../src/storage/jsonStore.js';
import { buildHabitsCsv } from '../src/utils/csvExport.js';
import { formatUtcDateKey } from '../src/utils/dateUtils.js';

function printHelp() {
  console.log(`habit-pulse CLI

Usage:
  habit-pulse add "<name>" [--category <cat>] [--cadence daily|weekdays|weekends] [--target 5]
  habit-pulse check <id> [--date YYYY-MM-DD] [--note "..."]
  habit-pulse list [--all]
  habit-pulse stats [--date YYYY-MM-DD]
  habit-pulse export
  habit-pulse --help`);
}

function getFlagValue(args, name) {
  const idx = args.indexOf(name);
  if (idx !== -1 && idx + 1 < args.length) {
    return args[idx + 1];
  }
  return undefined;
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === '--help' || command === '-h') {
    printHelp();
    return;
  }

  const service = new HabitService(DEFAULT_STORE_PATH);

  if (command === 'add') {
    const name = args[1];
    const category = getFlagValue(args, '--category');
    const cadence = getFlagValue(args, '--cadence');
    const rawTarget = getFlagValue(args, '--target');
    const created = await service.createHabit({
      name,
      category,
      cadence,
      targetPerWeek: rawTarget ? Number(rawTarget) : undefined,
    });
    console.log(`Created habit #${created.id}: ${created.name} (${created.cadence})`);
    return;
  }

  if (command === 'check') {
    const id = Number(args[1]);
    const date = getFlagValue(args, '--date') || formatUtcDateKey();
    const note = getFlagValue(args, '--note');
    const updated = await service.logCheckin(id, { date, note });
    console.log(`Checked in #${updated.id} (${updated.name}) for ${date}`);
    return;
  }

  if (command === 'list') {
    const includeArchived = args.includes('--all');
    const habits = await service.listHabits({ includeArchived });
    if (habits.length === 0) {
      console.log('No habits tracked yet.');
      return;
    }
    for (const h of habits) {
      console.log(`#${h.id} | ${h.name} | streak=${h.currentStreak}d (best=${h.longestStreak}d) | ${h.weeklyRate}% 7d`);
    }
    return;
  }

  if (command === 'stats') {
    const date = getFlagValue(args, '--date') || formatUtcDateKey();
    const summary = await service.getSummaryReport(date);
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  if (command === 'export') {
    const store = await loadStore(service.storePath);
    process.stdout.write(buildHabitsCsv(store.habits));
    return;
  }

  console.error(`Unknown command: ${command}`);
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
