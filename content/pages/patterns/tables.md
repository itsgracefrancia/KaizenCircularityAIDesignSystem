---
title: Tables
lead: The card table: a card with a 1 px border, radius 5 and card elevation, a header band, then rows. A table fills its body.
---
```example Card table {block}
<div class="ds-table">
  <div class="ds-row ds-row--head">
    <div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div>
    <div class="ds-cell" style="flex:1">Name</div>
    <div class="ds-cell" style="width:110px">Role</div>
    <div class="ds-cell" style="width:110px">Status</div>
    <div class="ds-cell ds-cell--num" style="width:80px">Sessions</div>
    <div class="ds-cell" style="width:80px">Updated</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">AB</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Admin</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">X,XXX</div>
    <div class="ds-cell" style="width:80px">02/23/25</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">CD</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Manager</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">XXX</div>
    <div class="ds-cell" style="width:80px">02/23/25</div>
  </div>
  <div class="ds-row">
    <div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div>
    <div class="ds-cell" style="flex:1"><span class="ds-avatar">EF</span>[Name]</div>
    <div class="ds-cell" style="width:110px"><span class="ds-tag">Viewer</span></div>
    <div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Neutral</span></div>
    <div class="ds-cell ds-cell--num" style="width:80px">-</div>
    <div class="ds-cell" style="width:80px">02/23/25</div>
  </div>
</div>
```

## Rules

- **The card table:** a card with a 1 px border, radius 5 and card elevation. A header band ({{token:background/table-header}}, column labels in the overline style, secondary text), then rows on {{token:background/card}}, each with a bottom 1 px border. Header and rows have 15 side padding and 15 between columns. Row height is per platform.
- **Columns:** fixed widths; a header label and its cells share one width. A cell's text stays left. Size the columns so the total fits the body.
- **Content:** body text; secondary details in secondary text. Numbers right-aligned, with the unit after a space (6.00 %, $ XX.XX / lb). An empty numeric cell shows “-”. A status is a [Lozenge](#/components/lozenge) and a category a [Tag](#/components/tag).
- **Parts:** a table is built from the [Table](#/components/table) row and cell components.
- **Row menu:** the first column is a `more_horiz` icon and a divider, in the header too. It opens the row's action menu, a [Dropdown menu](#/components/dropdown-menu) ([Menus](#/patterns/menus)).
- **Cell parts:** Tags (5 apart), a Lozenge, avatar + name, a compact number field or select for an editable value, “View” + `open_in_new` (opens a dialog), a sparkline.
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

- **Editable tables:** an input in each cell.
- **Reorderable lists:** `drag_handle`, then `do_not_disturb_on`, then the row's controls, and “+ Add” at the right end of the section title.
- **Spreadsheet tables:** rows such as Min, Target and Max, with columns whose headers keep their own case (`overline/element`).
- **Collapsible tables:** a title band with `arrow_drop_down` that the card collapses to.

## Tablet

```tree
Table            V, gap 0, full width, 1 px border/default, r5, elevation/card
├ Row (header)   39 high, H, pad 0/15, gap 15 (space/table-column-gap), background/table-header, bottom 1 px border/default
│                labels overline/default, text/secondary
└ Row × n        39 high, the same padding and gap, background/card, bottom 1 px border/default
```

- Wide tables keep the row menu and the first column in a fixed left part with `elevation/sticky-edge`; the rest scrolls.
