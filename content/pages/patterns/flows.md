---
title: Flows
lead: A progress tracker shows where you are; the button that moves forward is always at the bottom right.
---
## Rules

- A progress tracker shows the steps: each a label over a bar. Current and visited bars are accent, unvisited bars {{token:border/default}}; a visited step shows a check.
- The button that moves forward is always at the bottom right: the floating action panel in task flows, the footer in dialogs. Back or Cancel sits at the left of the same bar.

## Tablet

- The flow's progress tracker is a set of progress segments: steps in a grey container (`background/stepper`, radius 8, `elevation/card`), each a label over a 4 px bar. Current and Visited bars are `background/accent`, Unvisited bars `border/default`. A Visited step shows the check icon.
- On the Review step the bars stay `background/accent`, as on every other step. {{decision:22 Dec 2026}}
