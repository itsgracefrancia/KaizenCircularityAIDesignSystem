---
title: Navigation drawer
lead: The app's main menu: an overlay at the left that opens from the menu button, up to three columns deep.
---
## Rules

- Opens from the menu button as an overlay at the left. It dims the page (black 50 %) and closes on a click outside.
- The logo at the top; groups, each an overline label over nav items; Settings and Sign out at the bottom, Sign out in destructive text.
- A nested level opens as a further column.

## Tablet

| Part | Value |
|---|---|
| Widths | One column 270, two 540, three 810 |
| Opening | At the top left, slides in over 50 ms, black 50 % behind, closes on a click outside |
| Column | V, padding 20/15, gap 10, `surface/navigation`, right 1 px `border/divider`. The first column carries `elevation/sticky-edge` |
| Header | Logo: the mark (AI=On, 39) and the wordmark (AI=Off), gap 15 |
| Groups | A section label (`overline/default`, `text/tertiary`, padding 0/10) over [Menu items](#/components/menu-item) (full width, 240). A spacer pushes the Settings group to the bottom |
| Items | Menu item with an icon (39) or a Text Icon (43). Sign out uses `text/destructive` and `logout` |
