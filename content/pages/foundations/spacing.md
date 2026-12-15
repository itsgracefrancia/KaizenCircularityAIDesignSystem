---
title: Spacing
lead: Spacing comes from one scale in steps of 2. Nine spacing tokens name the layout values, and two heights size the controls.
---
## Rules

- Every padding and gap is a value on the spacing scale: 0 to 40 in steps of 2. {{decision:14 Dec 2026}}
- Use the spacing tokens for layout: screen margins, gutters, gaps between sections, columns, controls and cards. Each token points to a scale value.
- Inside parts, use scale values too. Odd values move to the nearest even one: 15 → 16, 5 → 6, 7.5 → 8, 9 → 10, 3 → 4. A 1 px inset beside a border stays. {{decision:14 Dec 2026}}
- The tokens have the same values on the tablet and the desktop.

:::caution Being updated
Some component and pattern pages still show 15 and 5. Each page moves to the scale when its group is updated.
:::

## Spacing tokens

{{spacing}}

## Inside components

Control padding 10/16 (Default) and 6/10 (Compact); fields 0/16 with a 10 gap (Default) and 0/10 with a 6 gap (Compact); table and menu rows 0/16; cards 10/16; dialog body 20.

## Spacing scale

{{spacing-scale}}

## Heights

- Two control heights: Default 39 and Compact 31, for buttons, fields and segmented controls. {{decision:14 Dec 2026}}
- The tablet uses Default. The desktop uses Compact in panels, dialogs and tables, and Default for page-level controls.
- Lozenges have their own heights: 19 on the tablet and 22 on the desktop, and 26 for Large on both. {{decision:14 Dec 2026}}
- So do table rows: 39 on the tablet and 40 on the desktop, and 48 on the desktop for two-line and editing rows. A table header is 39 and a group header 31 on both. Each height includes the row's line.

{{sizes}}
