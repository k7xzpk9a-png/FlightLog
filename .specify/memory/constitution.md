# Carnet de vol Constitution

## Core Principles

### I. Offline-first PWA
The app must work fully offline on a phone. All data lives in IndexedDB; GitHub sync and JSON export are backups, never a requirement to log a flight.

### II. No build, no dependencies
Vanilla ES modules, plain CSS, hand-written service worker. No framework, no bundler, no new runtime dependency. Every shell file change bumps `CACHE_VERSION` in `sw.js`.

### III. Data is never lost
Stored flights are never rewritten destructively. Schema changes are additive (new fields default to 0/empty); renames are applied as idempotent normalisation on load/import, never by deleting data.

### IV. Simplicity and surgical changes
Minimum code that solves the request. Reuse helpers in `src/model.js`. Derived values (totals, bilans) are computed, never stored. Match existing style.

### V. Verifiable logic
Non-trivial computations in `src/model.js` keep one runnable check (`node` assert script). UI changes are checked in a browser at phone width.

## Governance
This constitution overrides ad-hoc preferences. Amendments update this file and its version.

**Version**: 1.0.0 | **Ratified**: 2026-12-16 | **Last Amended**: 2026-12-16
