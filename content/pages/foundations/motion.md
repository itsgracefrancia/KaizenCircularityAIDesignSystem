---
title: Motion and interaction
lead: Motion is short and rare. The drawer slides in, cards collapse, and everything else changes at once.
---
:::platform Tablet and desktop
The same motion and the same behaviour on both platforms. {{decision:14 Dec 2026}}
:::

## Motion

| What | Motion |
|---|---|
| The navigation drawer | Slides in from the left, 50 ms |
| Collapsing a card or group | Animates, 50 ms |
| Dialogs, menus and page changes | Instant |
| Spinner, Skeleton shimmer, indeterminate Progress bar | Loop until the content arrives; still when motion is reduced |

## What opens what

| From | Opens | Behaviour |
|---|---|---|
| Menu button | Navigation drawer | Slides in at the top left over a black 50 % scrim; a click outside closes it |
| Side nav item | Its page | Instant |
| Add, Edit and View buttons | The dialog | Opens at once over a black 50 % scrim |
| Row menu button, filter chip | The action or filter menu | Opens 6 below its anchor, or 6 above it when there isn't room below, with no scrim; a click outside closes it |
| Collapse arrow on a card | The collapsed card | Animates, 50 ms |
| A flow's Next | The next step | Instant |
| A row or its Edit action | [Panel](#/components/panel) | Opens at the right edge below the app bar, beside the content, with no scrim; its close button and Cancel close it |
| Date picker, Time picker | The calendar or the time menu | Opens 6 below the field, or 6 above it when there isn't room below, with no scrim; picking a value or a click outside closes it |
| Hover or keyboard focus on an element | [Tooltip](#/components/tooltip) | Opens after a short delay; closes when the pointer or focus leaves |
| An action or event | [Flag](#/components/flag) | Appears at the bottom left; Success and Information may close after 8 s |

Dialogs close from the close button and from Cancel.

:::decision 3 Dec 2026
Every dialog and the drawer open over a black background at 50 %.
:::

## Below or above

Menus, lists, calendars, popovers and a table cell's editor open 6 below the control that opens them. When there isn't room below in the visible scroll area and there's more room above, they open 6 above. If they fit neither way, they open on the side with more room, no taller than that room, and scroll. {{decision:18 Dec 2026}}
