---
title: App bar
lead: The bar above the main area on every app screen: the page title and its context at the left, page and user controls at the right.
---
## Rules

On every app screen, above the main area. Header surface ({{token:background/panel}}), bottom 1 px {{token:border/default}}.

- **Left,** 10 apart: menu button (opens the [navigation drawer](#/patterns/navigation-drawer)) · page title (a [Chip](#/components/chip) with the page name) · [Context selector](#/components/context-selector) (the location or unit the page is about) · a grouping control, when the page has one.
- **Right,** 10 apart: page controls (a date range, a page action) · clock · notifications · avatar.

## Tablet

```tree
App Bar      1194 × 69   V, pad 20/0/10/0, fill background/panel, bottom 1 px border/default
└ Header     1194 × 39   H, space-between, pad 0/16 (space/page-margin), gap 10 (space/control-gap)
  ├ Left     H, gap 10   Menu button · Title chip · [Context selector] · [grouping control]
  └ Controls H, gap 10   [page controls] · Clock · Notifications · Avatar
```

| Slot | Part | Size | When |
|---|---|---|---|
| Menu | Button, Default, icon only, icon `dehaze` | 48 × 39 | Every app screen. Opens the navigation drawer |
| Title | Chip: `background/chip`, 1 px `border/default`, radius 5, `Heading` | 39 high, padding 0/16 | Every app screen |
| Context | Context selector: a code box and a name, both `Heading`, then `expand_more` | 39 high | A page about one location or unit |
| Page controls | Select or Date range picker; a Default button with an icon | 39 high | Dashboards, lists and flows |
| Clock | Clock: outline only, two lines in `Body` | 39 high, padding 0/16 | Always |
| Notifications | Button, Default, icon only, icon `notifications` | 48 × 39 | Always |
| Avatar | Avatar, Default: `background/chip`, 1 px `border/default`, radius 5, initials | 39 × 39 | Always |
