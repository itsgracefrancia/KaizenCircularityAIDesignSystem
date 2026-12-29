---
title: Navigation drawer
lead: The app's main menu: an overlay at the left that opens from the menu button. One column on the desktop, up to three on the tablet.
---
## Rules

- Opens from the menu button as an overlay at the left. It dims the page (black 50 %) and closes on a click outside.
- The logo at the top, on both platforms. {{decision:22 Dec 2026}}
- Groups, each a `Label caps` label over nav items; Settings and Sign out at the bottom, Sign out in destructive text. A group with one item has no label.
- On the tablet, a nested level opens as a further column. On the desktop the drawer stays one column: a section with many pages, such as Admin, is one item that opens a page with a side nav ([Page templates](#/patterns/page-templates), B).

## Sizes

| Part | Value |
|---|---|
| Widths | One column 270 on both platforms; on the tablet, two 540 and three 810 |
| Opening | At the top left, slides in over 50 ms, black 50 % behind, closes on a click outside |
| Column | V, padding 20/16, gap 10, `background/panel`, right 1 px `border/divider`. The first column carries `elevation/sticky-edge` |
| Header | The [logo](#/components/logo) on both platforms: the mark (AI=On) at 39 × 39 and the wordmark (AI=Off) at 164 × 20, gap 16, 39 high, no padding |
| Groups | A section label (`Label caps`, `text/tertiary`; padding 0/10 on the tablet, 4/10/2/10 on the desktop) over [Menu items](#/components/menu-item) (full width, 238), 2 apart on the desktop. A spacer pushes the Settings group to the bottom |
| Items | On the tablet, Menu item with an icon (39) or a text icon (43). On the desktop, Compact Menu items without icons (31). Sign out uses `text/danger`, with `logout` on the tablet |
