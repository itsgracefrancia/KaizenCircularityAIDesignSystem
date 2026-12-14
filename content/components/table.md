---
lead: The card table's parts: a Table row for the header and each row, and a Table cell for each kind of content.
---
# Examples

## Card table

Table rows stacked in a card, the Header row first. The last row has no bottom line.

```example Card table {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Role</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div><div class="ds-cell" style="width:80px">Updated</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Admin</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div><div class="ds-cell" style="width:80px">02/23/25</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">AL</span>A. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Manager</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div><div class="ds-cell ds-cell--num" style="width:80px">86</div><div class="ds-cell" style="width:80px">02/23/25</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">BL</span>B. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Viewer</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Pending</span></div><div class="ds-cell ds-cell--num" style="width:80px">-</div><div class="ds-cell" style="width:80px">02/23/25</div></div>
</div>
```

## Row types

### Header

The column labels, on `background/table-header`.

```example Header row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div></div>
</div>
```

### Default

```example Default row {block}
<div class="ds-table">
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div></div>
</div>
```

### Selected

The row that's open in a [Panel](#/components/panel).

```example Selected row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div></div>
<div class="ds-row is-selected" aria-current="true"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">AL</span>A. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div><div class="ds-cell ds-cell--num" style="width:80px">86</div></div>
</div>
```

## Cell types

### Header and Number header

Column labels. A Number header is right-aligned, over a number column.

```example Header cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:100px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:100px">1,250 lb</div></div>
</div>
```

### Text

Body text, with an optional detail line.

```example Text cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="width:160px">Item</div><div class="ds-cell" style="flex:1">Source</div></div>
<div class="ds-row"><div class="ds-cell" style="width:160px">Item A</div><div class="ds-cell ds-cell--stack" style="flex:1"><span>Source A</span><span class="sub">Warehouse 01</span></div></div>
</div>
```

### Number

Right-aligned, with the unit after a space. An empty numeric cell shows “-”.

```example Number cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:100px">Share</div><div class="ds-cell ds-cell--num" style="width:100px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:100px">6.00 %</div><div class="ds-cell ds-cell--num" style="width:100px">1,250 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:100px">-</div><div class="ds-cell ds-cell--num" style="width:100px">86 lb</div></div>
</div>
```

### Tag and Lozenge

A category as a [Tag](#/components/tag) and a status as a [Lozenge](#/components/lozenge).

```example Tag and Lozenge cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell" style="width:110px">Category</div><div class="ds-cell" style="width:110px">Status</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Category A</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--information">In progress</span></div></div>
</div>
```

### Avatar

An avatar and the person's name.

```example Avatar cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Role</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Admin</span></div></div>
</div>
```

### Link

“View” and `open_in_new`: opens a dialog.

```example Link cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Report</div><div class="ds-cell" style="width:70px"></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Monthly summary</div><div class="ds-cell" style="width:70px"><span class="ds-cell__link">View<i class="i" data-i="open_in_new"></i></span></div></div>
</div>
```

### Row menu

The first column, in the header too: `more_horiz` and a divider. It opens the row's actions in a [Dropdown menu](#/components/dropdown-menu).

```example Row menu cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1">Item</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><i class="i" data-i="more_horiz"></i><span class="ds-cell__divider"></span></div><div class="ds-cell" style="flex:1">Item A</div></div>
</div>
```

### Checkbox

Selects rows for the [Bulk action bar](#/components/bulk-action-bar).

```example Checkbox cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="width:19px"></div><div class="ds-cell" style="flex:1">Item</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb is-on" role="checkbox" aria-checked="true" aria-label="Select Item A"><i class="i" data-i="check"></i></span></div><div class="ds-cell" style="flex:1">Item A</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb" role="checkbox" aria-checked="false" aria-label="Select Item B"></span></div><div class="ds-cell" style="flex:1">Item B</div></div>
</div>
```

# Specs

## Anatomy

```tree
Table          a card: 1 px border/default, radius 5, elevation/card; full width
├ Table row    39 high, padding 0/15, cells 15 apart (space/table-column-gap)
│              a 1 px border/default line at the bottom; the last row has none
│              Header background/table-header · Default background/card · Selected background/accent-subtle
└ Table cell   at least 39 high, as wide as its column
```

## Cell types

| Type | Content |
|---|---|
| Header | The column label: `overline/default`, `text/secondary` |
| Number header | The same, right-aligned, over a number column |
| Text | `body/default`, `text/primary`. Show detail adds a line in `body/small`, `text/secondary`; the row stays 39 high |
| Number | `body/default`, right-aligned, the unit after a space. An empty cell shows “-” |
| Tag | A [Tag](#/components/tag), for a category |
| Lozenge | A [Lozenge](#/components/lozenge), for a status |
| Avatar | A 20 × 20 avatar and the name, 10 apart |
| Link | “View” in `text/accent` and a Small `open_in_new` in `text/accent`, 5 apart |
| Row menu | `more_horiz` (Default 19, `icon/default`) and a 1 px `border/default` divider the height of the row, 15 apart: 35 wide |
| Checkbox | A [Checkbox](#/components/checkbox), 19 |

## Properties

| Part | Property | Values |
|---|---|---|
| Table row | Type | Header (default), Default, Selected |
| Table cell | Type | Header (default), Number header, Text, Number, Tag, Lozenge, Avatar, Link, Row menu, Checkbox |
| Table cell | Label | The header's text |
| Table cell | Value | The text, number or name |
| Table cell | Detail, Show detail | Hidden by default |

# Usage

## Usage

- Build a table from Table rows, the Header row first. Set each Table cell's type and width, and hide the cells a table doesn't need.
- A table used on several screens gets its own row, built from the Table row.
- Selected marks the row that's open in a [Panel](#/components/panel).
- Column widths, content, wide, empty and loading tables follow [Tables](#/patterns/tables).

## Accessibility

- **Screen reader:** use table semantics: the header row's cells are column headers. Name each row menu and checkbox after its row, such as “Actions for Item A” and “Select Item A”. Mark the row that's open in a Panel with `aria-current="true"`.
- **Keyboard:** the row menus, links and checkboxes are in the tab order, row by row.
- **Contrast:** cell text is 17.2:1 in light mode and 14.4:1 in dark; header labels are 4.6:1 and 7.3:1; detail lines 4.9:1 and 7.9:1; the row menu icon 5.3:1 and 5.0:1. Known issues: the “View” link is 3.5:1 in light mode (4.4:1 in dark), and on a Selected row a detail line is 4.3:1 and the link 3.1:1 in light mode.

## Related

- [Tables](#/patterns/tables)
- [Bulk action bar](#/components/bulk-action-bar)
- [Filter chip](#/components/filter-chip)
- [Lozenge](#/components/lozenge), [Tag](#/components/tag)
- [Pagination](#/components/pagination)
- [Panel](#/components/panel)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | First version: Table row (Header, Default, Selected) and Table cell (ten types) |
