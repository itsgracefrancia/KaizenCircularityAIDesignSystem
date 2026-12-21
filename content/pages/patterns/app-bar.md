---
title: App bar
lead: The bar above the main area on every app screen: the page title and its context at the left, page and user controls at the right.
---
## Rules

On every app screen, above the main area. Header surface ({{token:background/panel}}), bottom 1 px {{token:border/default}}.

- **Left,** 10 apart: menu button (opens the [navigation drawer](#/patterns/navigation-drawer)) · Back, on a page opened from another page rather than from the drawer · page title (a [Chip](#/components/chip) with the page name) · [Context selector](#/components/context-selector) (the location or unit the page is about) · a grouping control, when the page has one.
- **Right,** 10 apart: page controls (a date range, a page action, a button to a related page) · live figures, when the product has them ([KPI tile](#/components/kpi-tile), App bar) · clock · notifications · avatar.
- **Back** returns to the page it was opened from. Its name says where: “Back to Overview”.

## Sizes

```tree
App bar      the screen's width; fill background/panel,
             bottom 1 px border/default
             69 high on the tablet (20 above the controls, 10 below)
             59 high on the desktop (10 above and below)
└ Header     39 high, H, space-between, pad 0/16 (space/page-margin),
             gap 10 (space/control-gap)
  ├ Left     H, gap 10: Menu button · [Back] · Title chip
  │          · [Context selector] · [grouping control]
  └ Controls H, gap 10: [page controls] · [live figures] · Clock
             · Notifications · Avatar
```

| Slot | Part | Size | When |
|---|---|---|---|
| Menu | Button, Default, icon only, icon `dehaze` | 48 × 39 | Every app screen. Opens the navigation drawer |
| Back | Button, Default, icon only, icon `arrow_left_alt` | 48 × 39 | A page opened from another page, not from the drawer |
| Title | Chip: `background/chip`, 1 px `border/default`, radius 5, `Heading` | 39 high, padding 0/16 | Every app screen |
| Context | Context selector: a code box and a name, both `Heading`, then `expand_more` | 352 × 39 | A page about one location or unit |
| Page controls | Select or Date range picker; a Default button with an icon, or with a related page's name | 39 high | Dashboards, lists and flows; a button to a page people often switch to |
| Live figures | KPI tile, App bar: a label over the value in its tone, then the unit and the target | 39 high, padding 0/16, 10 apart | Figures people check all day, such as the current shift's totals. On the desktop, on every screen |
| Clock | Clock: outline only, two lines in `Body` | 39 high, padding 0/16 | Always |
| Notifications | Button, Default, icon only, icon `notifications` | 48 × 39 | Always |
| Avatar | Avatar, Default: `background/chip`, 1 px `border/default`, radius 5, initials | 39 × 39 | Always |
