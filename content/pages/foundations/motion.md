---
title: Motion and interaction
lead: Motion is short and rare. The drawer slides in, cards collapse, and everything else changes at once.
---
## Motion

| What | Motion |
|---|---|
| The navigation drawer | Slides in from the left, 50 ms |
| Collapsing a card or group | Animates, 50 ms |
| Dialogs, menus and page changes | Instant |

## What opens what

| From | Opens | Behaviour |
|---|---|---|
| Menu button | Navigation drawer | Slides in at the top left over a black 50 % scrim; a click outside closes it |
| Side nav item | Its page | Instant |
| Add, Edit and View buttons | The dialog | Opens at once over a black 50 % scrim |
| Row menu button, filter chip | The action or filter menu | Opens 5 below its anchor, with no scrim; a click outside closes it |
| Collapse arrow on a card | The collapsed card | Animates, 50 ms |
| A flow's Next | The next step | Instant |

Dialogs close from the close button and from Cancel.

:::decision 3 Dec 2026
Every dialog and the drawer open over a black background at 50 %.
:::
