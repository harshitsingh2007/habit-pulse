# HabitPulse Architecture

1. `src/config/`: Runtime port, storage defaults, and category constants.
2. `src/utils/`: Pure ISO date math, input validation, CSV/Markdown/table formatters.
3. `src/engine/`: Stateless analytics (streaks, calendar matrix, reminders, badges, digests).
4. `src/storage/` & `src/services/`: Atomic JSON file persistence and domain service methods.
5. `src/http/` & `public/`: Built-in Node HTTP API router and zero-dependency browser UI.
6. `bin/`: Terminal CLI interface sharing `HabitService`.
