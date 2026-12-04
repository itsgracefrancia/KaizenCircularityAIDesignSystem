---
title: Flows
lead: A stepper shows where you are; the button that moves forward is always at the bottom right.
---
## Rules

- A stepper shows the steps: each a label over a bar. Active and complete bars are accent, locked bars {{token:border/default}}; a complete step shows a check.
- The button that moves forward is always at the bottom right: the floating action panel in task flows, the footer in dialogs. Back or Cancel sits at the left of the same bar.

## Tablet

- The flow stepper is a set of progress segments: steps in a grey container (`surface/stepper`, radius 8, `elevation/card`), each a label over a 4 px bar. Active and Complete bars are `accent/primary`, Locked bars `border/default`. A Complete step shows the check icon.
- On the Review step the bars turn green. {{decision:9 Oct 2026}}
