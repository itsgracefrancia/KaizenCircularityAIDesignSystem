---
title: Page templates
lead: Every screen starts from one of these templates. Start from the nearest existing screen instead of a blank one.
---
## Templates

| Template | Layout | Use it for |
|---|---|---|
| A. Full-width body | One body column with the page margin at the sides; scrolls down | Dashboards and long lists |
| B. Side nav + content | A fixed-width side nav of grouped nav items, then the content column | Settings and configuration |
| C. List panel + content | A panel with a title, search and grouped options or filters, then the content column | Browsing records by group, with filters |
| D. Task flow | A side column (a context card over a list), the content under a progress tracker, and a floating action panel at the bottom right | Step-by-step tasks |
| Sign-in | No app bar; one narrow column centred on the page | Sign-in, two-factor and password screens |
| Dialogs | Default, Full-screen, Loading ([Dialogs](#/patterns/dialogs)) | Forms, reviews and waits that block the page |
| Panel | At the right edge below the app bar, beside the content, which narrows ([Panel](#/components/panel)) | Viewing or editing one item while the page stays in view |

## Tablet

The main area is 1194 × 765 under the app bar.

### A. Full-width body

```tree
Body   V, fill, pad 10/15/10/15 (page-margin at the sides), fill surface/page, vertical scroll
       gap 10 for a card grid, 20 for a KPI row then a table group
```

The table group is V, gap 10: filter bar → search → table.

### B. Side nav + content

```tree
Main Area  H
├ Left     280, V, pad 10/15/20/15, gap 10, right 1 px border/default
│          fill surface/navigation (surface/overlay for configuration)
│          Section label (overline/default) + Menu items (full width, 250)
└ Content  914, V, pad 10/0/10/0, vertical scroll
   └ Body  V, pad 0/20/20/20 (content-gutter), gap 20 (section-gap)
```

### C. List panel + content

```tree
Main Area      H
├ Filters Panel 265, V, pad 15/0/15/0, gap 15, surface/overlay, right 1 px border/default, elevation/card
│  ├ Header     V, gap 5, pad 0/15: title row (label/header + Subtle "+ Add") · Search field
│  ├ Section Rule  1 px surface/rule, full width
│  └ Groups     V, gap 10, pad 0/15, a Section Rule between groups
└ Content       929, V, pad 10/0/20/0, vertical scroll
   └ Body       V, pad 0/20/0/20, gap 20, fill surface/page
```

### D. Task flow

```tree
Main Area   H
├ Left      265: context card (flush: surface/overlay, right + bottom border, pad 15, gap 20)
│           + list card: Upper Bar 52 over a list of cards (gap 10; scrolls)
├ Content   929, V, pad 73/0/69/0, vertical scroll
│  ├ Upper Bar  pinned at the top, 72 high, pad 10/20, gradient fade; holds the Progress tracker
│  └ Body       V, pad 0/20/20/20, gap 20
└ Floating action panel  pinned at the bottom right, 280 wide
     V, pad 10/15, gap 10, surface/hover, 1 px border/default, r5, elevation/floating
     Inverse button (full width) · Or Divider · Toggle row · Back (icon) + Primary "Next →"
```

### Sign-in

No app bar. A 293 column centred on `surface/page`: logo, helper text, fields, Primary button (full width), Or Divider, sign-in buttons (gap 5), and the legal line at the bottom. Column gap 15. See [Sign-in screens](#/patterns/auth).
