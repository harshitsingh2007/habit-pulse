# Contributing to HabitPulse

1. Run syntax and test suites locally before opening changes:
   ```bash
   npm run check
   npm test
   ```
2. Keep frontend DOM updates strictly XSS-safe using `textContent` and `createElement`.
3. Add matching `node:test` coverage under `tests/` for every utility or route change.
