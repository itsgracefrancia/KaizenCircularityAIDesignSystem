---
title: Choice rows
lead: Full-width Radio cards for a choice between a few options.
---
## Rules

- Radio cards at full width, all with card elevation. The checked card is raised ({{token:background/control-raised}}), the others outlined.
- In a page's list the rows sit 6 apart. In a dialog or a panel the cards fill the form column and stack 10 apart, as on the [Radio card](#/components/radio-card) page.
- A choice that needs more input holds it: the fields go inside the checked card, under its label, 10 apart, and show only while it's checked.

## Sizes

Radio cards: padding 10/16, gap 16, `elevation/card`. One line is 37 high on the tablet and 38 on the desktop; with a description, 56 and 58. A checked card that holds fields grows to fit them.

- **Tablet:** choice rows in a page's list, 6 apart, for choices such as the two-factor method.
- **Desktop:** in dialogs, 360 wide (the column of a 400 dialog), 10 apart.
