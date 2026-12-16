# Implementation Plan: Interface style iOS

**Branch**: `003-style-ios` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

## Summary

Restyle by rewriting `styles.css` around iOS 17/18 UIKit tokens (light + dark via `prefers-color-scheme`), keeping every existing class name so views barely change. Inset grouped lists come from CSS alone (`.card + .card` merge with an inset hairline, `:has()` for corner radii). Markup changes are limited to: SVG tab icons, nav-bar back labels, `index.html` meta tags.

## Technical Context

**Language/Version**: CSS (Safari 16+), vanilla JS

**Primary Dependencies**: none (system font, inline SVG)

**Storage**: n/a

**Testing**: browser at 375 px, light and dark; existing `check.mjs` scripts for regressions

**Target Platform**: iPhone home-screen PWA; desktop browsers centred

**Constraints**: no webfont, no dependency, cache bump

## Constitution Check

| Principle | Status |
|---|---|
| I. Offline-first | Pass |
| II. No build, no deps | Pass: CSS + inline SVG; cache v11 |
| III. Data never lost | Pass: style only |
| IV. Simplicity | Pass: class names kept; grouped lists via CSS, no view rewrites |
| V. Verifiable | Pass: visual check both schemes + model checks unchanged |

## Project Structure

```text
styles.css              # full rewrite: tokens, grouped lists, nav/tab bars, controls
src/ui/nav.js           # SF-style inline SVG icons
src/views/add-flight.js # back button label
src/views/flight.js     # back button label
index.html              # color-scheme, theme-color per scheme, status bar style
sw.js                   # CACHE_VERSION v11
```

## Design (research summary — see research.md)

- Tokens: `--bg` systemGroupedBackground, `--surface` secondarySystemGroupedBackground, `--text` label, `--muted` secondaryLabel, `--border` separator, `--accent` systemBlue, `--good/--warn/--bad` green/orange/red. Old variable names kept so inline `var(--bad)` still works.
- Lists: radius 10, padding 11×16, hairline separator inset 16 px, chevron on `.card--tap`, `--press` highlight on `:active`.
- Bars: 49 px tab bar / 44 px nav bar, `saturate(180%) blur(20px)` material, 0.5 px separator.
- Controls: segmented track `--fill3`, white thumb with shadow; buttons filled / tinted / plain; inputs 17 px (no iOS zoom), borderless on `--surface`.
- Rejected: collapsing large title on scroll (JS, low value); iOS 26 Liquid Glass radii (user asked iOS look, 17/18 is the familiar one); moving “+” into the nav bar (slower entry).

## Complexity Tracking

None.
