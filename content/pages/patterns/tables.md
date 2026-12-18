---
title: Tables
lead: The card table: a card with a 1 px border, radius 5 and card elevation, a header band, then rows. A table fills its body.
---
```example Card table {block}
<div class="ds-table">
  <div class="ds-row ds-row--head">
    <div class="ds-cell ds-cell--menu"></div>
    <div class="ds-cell" style="flex:1">Name</div>
    <div class="ds-cell" style="width:110px">Role</div>
    <div class="ds-cell" style="width:110px">Status</div>
    <div class="ds-cell ds-cell--num" style="width:80px">Sessions</div>
    <div class="ds-cell" style="width:80px">Updated</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for [Name]"><i class="i" data-i="more_horiz"></i></button></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">AB</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Admin</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">X,XXX</div>
    <div class="ds-cell" style="width:80px">Feb 23</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for [Name]"><i class="i" data-i="more_horiz"></i></button></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">CD</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Manager</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">XXX</div>
    <div class="ds-cell" style="width:80px">Feb 23</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for [Name]"><i class="i" data-i="more_horiz"></i></button></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">EF</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Viewer</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Neutral</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">-</div>
    <div class="ds-cell" style="width:80px">Feb 23</div>
  </div>
</div>
```

## Rules

- **The card table:** a card with a 1 px border, radius 5 and card elevation. A header band ({{token:background/table-header}}, column labels in the overline style, secondary text), then rows on {{token:background/card}}, each with a bottom 1 px border. Header and rows have 16 side padding and 16 between columns; a row menu cell takes the place of the left padding. Rows are 39 high on the tablet and 40 on the desktop, 48 for two lines and editing; the header is 39 on both.
- **Columns:** fixed widths; a header label and its cells share one width. A cell's text stays left. Size the columns so the total fits the body.
- **Content:** body text; secondary details in secondary text. Numbers right-aligned, with the unit after a space (6.00 %, $ XX.XX / lb). An empty numeric cell shows “-”. A status is a [Lozenge](#/components/lozenge) and a category a [Tag](#/components/tag).
- **Parts:** a table is built from the [Table](#/components/table) row and cell components.
- **Row menu:** the first column is the Row menu button and a divider; in the header the cell is empty. It opens the row's action menu, a [Dropdown menu](#/components/dropdown-menu) ([Menus](#/patterns/menus)).
- **Cell parts:** Tags (6 apart), a Lozenge, avatar + name, a Compact field for an editable value, a Compact button, “View” + `open_in_new` (opens a dialog), an [AI suggestion](#/components/ai-suggestion), a sparkline.
- **Tones and marks:** a cell can be tinted by its meaning (Success, Warning, Danger or Low), marked Edited when someone changed it by hand, or ringed in violet as the value an AI suggestion changes. The suggestion sits in the same row.
- **Totals:** the last row, in `Body strong`, with no fill.
- **Grouped columns:** a Group header band over the header names groups of columns.
- **Full width:** a table fills its body. A **wide table** scrolls sideways inside the body: a left part with the row menu and the first column stays, with sticky-edge elevation; a right part with the other columns scrolls; the header row is split the same way.
- **Above and below:** the [filter bar and search](#/patterns/filter-bar) above, [Pagination](#/components/pagination) below.
- **Empty:** the table keeps its header band and shows a Wide [Empty state](#/components/empty-state) under it. When filters or a search match nothing, its action clears them. {{decision:4 Dec 2026}}
- **Loading:** while rows load, the table shows [Skeleton](#/components/skeleton) rows in its columns.
- **One row at a time:** a row, or its Edit action, can open a [Panel](#/components/panel) beside the table; the row it shows stays selected.

:::decision 3 Dec 2026
The card table is the table design on every platform.
:::

:::do
<div class="ds-table" style="max-width:230px"><div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell ds-cell--num" style="width:70px">Share</div></div><div class="ds-row"><div class="ds-cell" style="flex:1">[Name]</div><div class="ds-cell ds-cell--num" style="width:70px">6.00 %</div></div><div class="ds-row"><div class="ds-cell" style="flex:1">[Name]</div><div class="ds-cell ds-cell--num" style="width:70px">-</div></div></div>
---
Right-align numbers, with a space before the unit. An empty numeric cell shows “-”.
:::
:::dont
<div class="ds-table" style="max-width:230px"><div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:70px">Share</div></div><div class="ds-row"><div class="ds-cell" style="flex:1">[Name]</div><div class="ds-cell" style="width:70px">6.00%</div></div><div class="ds-row"><div class="ds-cell" style="flex:1">[Name]</div><div class="ds-cell" style="width:70px"></div></div></div>
---
Don't left-align numbers, drop the space before the unit or leave an empty cell blank.
:::

## Variants

- **Editable tables:** an Editing row, with Compact fields and its own Cancel and Save; or one value at a time, its cell focused and its editor 6 below, or 6 above when there isn't room below.
- **Reorderable lists:** `drag_handle`, then `do_not_disturb_on`, then the row's controls, and “+ Add” at the right end of the section title.
- **Spreadsheet tables:** rows such as Min, Target and Max, with columns whose headers keep their own case (`Symbol`).
- **Collapsible tables:** a title band with `arrow_drop_down` that the card collapses to.

## Sizes

```tree
Table            V, gap 0, full width, 1 px border/default, r5, elevation/card
├ Row (header)   39 high on both platforms, H, pad 0/16, gap 16 (space/table-column-gap), background/table-header, bottom 1 px border/default
│                labels Label caps, text/secondary
└ Row × n        39 high on the tablet, 40 on the desktop (48 for two lines and editing); the same padding and gap, background/card, bottom 1 px border/default
```

- Wide tables keep the row menu and the first column in a fixed left part with `elevation/sticky-edge`; the rest scrolls.
