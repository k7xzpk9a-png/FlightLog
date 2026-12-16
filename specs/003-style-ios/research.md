# Research: style iOS

Source: subagent web research of Apple HIG (color, typography, layout, lists-and-tables, tab-bars, segmented-controls, toggles, materials) — https://developer.apple.com/design/human-interface-guidelines/

- **Colors (UIKit dynamic, light / dark)**: grouped bg #F2F2F7 / #000; cells #FFF / #1C1C1E; label #000 / #FFF; secondaryLabel rgba(60,60,67,.6) / rgba(235,235,245,.6); separator rgba(60,60,67,.29) / rgba(84,84,88,.6); fill3 rgba(118,118,128,.12) / .24; blue #007AFF / #0A84FF; green #34C759 / #30D158; orange #FF9500 / #FF9F0A; red #FF3B30 / #FF453A; indigo #5856D6 / #5E5CE6; press #D1D1D6 / #3A3A3C.
- **Type (official HIG table)**: Large Title 34/41, Title 1 28/34, Headline 17/22 semibold, Body 17/22, Subheadline 15/20, Footnote 13/18, Caption 2 11/13. Font: `-apple-system` stack, tabular numbers.
- **Metrics (community, iOS 17/18)**: inset grouped radius 10, margin 16, row ≥ 44, padding 11×16, separator inset 16; nav bar 44 + safe area; tab bar 49 + safe area, label 10 px/500; segmented 32 high, radius 9, thumb radius 7 + shadow; buttons large 50 / radius 12.
- **Rules applied**: no card borders/shadows/gradients; tap highlight transparent + `:active` press colour; `:focus-visible` kept; inputs ≥ 16 px; native pickers; SF-like SVG icons (stroke ≈ 1.8, round caps); `prefers-reduced-motion` respected.
- **Decision**: 44 px min touch height kept on segmented buttons (spec FR-006) instead of iOS's 32 px visual height.
