# HabitPulse CLI Guide

Run CLI commands via `node bin/habit.js <command>` or after linking `npm link`:

- `habit-pulse add "<name>" --category coding --cadence daily --target 5`
- `habit-pulse check <id> --date 2026-01-15 --note "Solved 3 graph problems"`
- `habit-pulse list [--all]`
- `habit-pulse stats [--date 2026-01-15]`
- `habit-pulse export`

Set \HABIT_STORE_PATH\ to isolate local test or backup data files.
