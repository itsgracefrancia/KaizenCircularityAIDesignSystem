---
title: Page templates
lead: Every screen starts from one of these templates. Start from the nearest existing screen instead of a blank one.
---
## Templates

| Template | Layout | Use it for |
|---|---|---|
| A. Full-width body | One body column with the page margin at the sides; scrolls down | Dashboards and long lists |
| B. Side nav + content | A fixed-width side nav of grouped nav items, then the content column | Settings and configuration |
| C. List panel + content | A panel with a title, search and grouped options or filters (on the desktop, a card of grouped records), then the content column | Browsing records by group, with filters |
| D. Task flow | A side column (a context card over a list), the content under a progress tracker, and a floating action panel at the bottom right | Step-by-step tasks |
| E. Live page | A main card (a timeline, a table or a process flow) with its key under it, beside a right column of sections | Following work as it happens, with what needs attention beside it |
| F. Detail page | A row of KPI tiles, then two columns of cards and tables | One unit or item in depth |
| Sign-in | No app bar; one narrow column centred on the page | Sign-in, two-factor and password screens |
| TV board | No app bar; a header row, then table cards in the [TV text styles](#/foundations/typography) | Status boards on a shop-floor TV, read from across the room |
| Dialogs | Default, Full-screen, Loading ([Dialogs](#/patterns/dialogs)) | Forms, reviews and waits that block the page |
| Panel | At the right edge below the app bar, beside the content, which narrows ([Panel](#/components/panel)) | Viewing or editing one item while the page stays in view |

## Sizes

The main area is under the app bar: 1194 × 765 on the tablet, 1536 × 805 on the desktop. No desktop screen uses D or Sign-in yet, and no tablet screen uses E or F yet. A [Panel](#/components/panel) open at the right narrows the main area by its 400 (to 1136 on the desktop).

### A. Full-width body

```tree
Body   V, fill, fill background/page, vertical scroll
       Tablet: pad 10/16/10/16 (page-margin at the sides);
       gap 10 for a card grid, 20 for a KPI row then a table group
       Desktop: pad 10/16/16/16 (page-margin at the sides); gap 16
```

The table group is V, gap 10: filter bar → search → table, then pagination when the table pages. On the desktop, the body opens with a page header: the page's name in `Title` with its last update at the right (`Body`, `text/secondary`), or on a sheet its controls with the page's actions at the right.

### B. Side nav + content

**Tablet**

```tree
Main Area  H
├ Left     280, V, pad 10/16/20/16, gap 10, right 1 px border/default
│          fill background/panel
│          Section label (Label caps) + Menu items (full width, 250)
└ Content  914, V, pad 10/0/10/0, vertical scroll
   └ Body  V, pad 0/20/20/20 (content-gutter), gap 20 (section-gap)
```

**Desktop**

```tree
Main Area  H
├ Side nav 280, V, pad 10/16/20/16, gap 10, right 1 px border/default
│          fill background/panel
│          groups, items 2 apart: Section label (Label caps,
│          pad 4/10/2/10) + Compact Menu items (full width, 248)
└ Content  1256, V, pad 20 (content-gutter), gap 20 (section-gap),
           vertical scroll
```

### C. List panel + content

**Tablet**

```tree
Main Area      H
├ Filters Panel 265, V, pad 16/0/16/0, gap 16, background/panel,
│               right 1 px border/default, elevation/card
│  ├ Header     V, gap 6, pad 0/16: title row (Section title
│  │            + Subtle "+ Add") · Search field
│  ├ Section Rule  1 px background/skeleton, full width
│  └ Groups     V, gap 10, pad 0/16, a Section Rule between groups
└ Content       929, V, pad 10/0/20/0, vertical scroll
   └ Body       V, pad 0/20/0/20, gap 20, fill background/page
```

**Desktop**

```tree
Main Area    H, pad 20 (content-gutter), gap 16
├ List       280, V, a card: background/card, 1 px border/default, r5,
│            elevation/card
│  ├ Search  pad 12/16, bottom 1 px border/default: a Search field
│  ├ Groups  scrolls: group bands (28 high, background/table-header,
│  │         Label caps) over rows
│  └ Footer  pad 12/16, top 1 px border/default: a Subtle add button
└ Content    fills the rest (1200): a card
```

See [List panel](#/patterns/list-panel).

### D. Task flow

```tree
Main Area   H
├ Left      265: context card (flush: background/panel,
│           right + bottom border, pad 16, gap 20)
│           + list card: Upper Bar 52 over a list of cards
│           (gap 10; scrolls)
├ Content   929, V, pad 73/0/69/0, vertical scroll
│  ├ Upper Bar  pinned at the top, 72 high, pad 10/20, gradient fade;
│  │            holds the Progress tracker
│  └ Body       V, pad 0/20/20/20, gap 20
└ Floating action panel  pinned at the bottom right, 280 wide
     V, pad 10/16, gap 10, background/control, 1 px border/default, r5,
     elevation/floating
     Inverse button (full width) · Or Divider · Toggle row
     · Back (icon) + Primary "Next →"
```

### Sign-in

No app bar. A 293 column centred on `background/page`: logo, helper text, fields, Primary button (full width), Or Divider, sign-in buttons (gap 6), and the legal line at the bottom. Column gap 16. See [Sign-in screens](#/patterns/auth).

### E. Live page

```tree
Main Area       H, pad 10/16/10/16 (page-margin at the sides), gap 10
├ Main column   fills (1126), V, gap 10
│  ├ Main card  a timeline, a table or a process flow: background/card,
│  │            1 px border/default, r5, elevation/card
│  └ Key        the main card's colour key, under it
└ Right column  368, V, gap 20 (section-gap): sections, each
                a Section title over a card (V, gap 10)
```

### F. Detail page

```tree
Main Area      V, pad 10/16/10/16 (page-margin at the sides), gap 16
├ Key figures  H, gap 10 (card-gap): KPI tiles, 72 high with a value
└ Columns      H, gap 16
   ├ Left      fills (988), V, gap 16: cards and tables
   └ Right     500, V, gap 16: sections
```

### TV board

Drawn on the desktop only, at 1536 × 864. A TV board has no app bar and no menus: Back returns to the page it opened from.

```tree
Body          V, fill, background/page; no app bar
└ Content     V, pad 40/64 (64 at the sides), gap 24
   ├ TV header  H, 40 high: Back (Default, icon only) · the title, 24
   │            after it · the last update at the right (TV label,
   │            text/secondary)
   │            Title: the unit in TV label, text/primary, then the
   │            page's name in TV label, text/secondary, 16 apart
   └ TV body    V, gap 24: tables, each a card (background/card,
      │         1 px border/default, r5)
      ├ Header  56 high, pad 0/32, gap 32, background/table-header,
      │         bottom 1 px border/default; TV label, text/secondary
      └ Rows    88 high, pad 0/32, gap 32, bottom 1 px border/default;
                values in TV value, text/primary; a status as a
                Lozenge at TV size (52 high, an 18 dot, TV label); the
                next one in background/accent-subtle with an 8-wide
                background/accent bar
```
