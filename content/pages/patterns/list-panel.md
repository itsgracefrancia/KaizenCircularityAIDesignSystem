---
title: List panel
lead: A panel beside the content with grouped options or faceted filters.
---
## Rules

- **Groups:** a toggle row (`arrow_drop_down`, the title in heading 3, a count in tertiary text at the right) over its options, with a 1 px rule between groups.
- **Options:** indented under the toggle, radius 5; the selected one on the navigation-selected surface.
- **Records:** a list of records, such as items in progress, is a card: search at the top, the records grouped under bands, a row per record with its key figures, and the add action in a footer. The selected record is tinted, with an accent bar at its left.
- **Faceted filter:** the options are checkboxes with a count at the right. A group with active filters shows an active count Tag and “Clear”. Nested options are indented further, with a 1 px guide line. Options with 0 matches are disabled. Long lists show three items and “Show N more”. {{decision:21 Oct 2026}}

## Sizes

**Grouped options and faceted filters** (tablet; no desktop screen uses them yet)

- Group: a toggle row (`arrow_drop_down` + title `Subheading` + count `Label` `text/tertiary` at the right) over options.
- Option: 31 high, padding 6/0/6/24, radius 5; selected `background/selected`.
- Faceted filter: nested options indented 78 at the left with a 1 px `border/default` guide line; options with 0 matches use the disabled Checkbox.
- Section rules (1 px `background/skeleton`) separate the groups.

**Records** (desktop)

```tree
List         280 wide, V, background/card, 1 px border/default, r5,
│            elevation/card
├ Search     pad 12/16, bottom 1 px border/default: a Search field
├ Groups     scrolls
│  ├ Band    28 high, pad 0/16, background/table-header;
│  │         label Label caps, text/secondary
│  └ Row     V, pad 12/16, gap 6, top 1 px border/default:
│            the name (Heading) and a Tag, a Lozenge at the right (gap 8)
│            · a 6-high progress bar · its figures in Body, with a count
│            in text/secondary at the right
│            selected: background/accent-subtle and a 3 px
│            background/accent bar at the left
└ Footer     pad 12/16, top 1 px border/default: a Subtle add button
```

It sits in [Page templates](#/patterns/page-templates) C, beside the selected record.
