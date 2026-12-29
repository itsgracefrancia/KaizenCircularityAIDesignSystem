---
lead: The card table's parts: a Table row for the header and each row, and a Table cell for each kind of content.
---
# Examples

## Card table

Table rows stacked in a card, the Header row first. The last row has no bottom line.

```example Card table {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Role</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div><div class="ds-cell" style="width:80px">Updated</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for F. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Admin</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div><div class="ds-cell" style="width:80px">Feb 23</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for A. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">AL</span>A. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Manager</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div><div class="ds-cell ds-cell--num" style="width:80px">86</div><div class="ds-cell" style="width:80px">Feb 23</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for B. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">BL</span>B. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-tag">Viewer</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Pending</span></div><div class="ds-cell ds-cell--num" style="width:80px">-</div><div class="ds-cell" style="width:80px">Feb 20</div></div>
</div>
```

## Row types

### Header

The column labels, on `background/table-header`. The row menu cell is empty: just its divider. {{decision:15 Dec 2026}}

```example Header row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for F. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div></div>
</div>
```

### Group header

A band over the header that names groups of columns, with a divider between groups.

```example Group header row {block}
<div class="ds-table">
<div class="ds-row ds-row--group"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell ds-cell--group" style="flex:1"></div><div class="ds-cell ds-cell--group" style="width:176px">Planned</div><div class="ds-cell ds-cell--group" style="width:176px">Actual</div></div>
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:80px">Time</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:80px">Time</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item A"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell" style="width:80px">9:05 AM</div><div class="ds-cell ds-cell--num" style="width:80px">1,240 lb</div><div class="ds-cell" style="width:80px">9:12 AM</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item B"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:80px">980 lb</div><div class="ds-cell" style="width:80px">9:40 AM</div><div class="ds-cell ds-cell--num" style="width:80px">-</div><div class="ds-cell" style="width:80px">-</div></div>
</div>
```

### Default

```example Default row {block}
<div class="ds-table">
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for F. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div></div>
</div>
```

### Two lines

A Text cell with its detail line. The row is 39 high on the tablet and 48 on the desktop.

```example Two lines {block}
<div class="ds-table">
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item C"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell ds-cell--stack" style="flex:1"><span>Item C</span><span class="sub">Warehouse 02</span></div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--information">In progress</span></div><div class="ds-cell ds-cell--num" style="width:80px">960 lb</div></div>
</div>
```

### Selected

The row that's open in a [Panel](#/components/panel).

```example Selected row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Sessions</div></div>
<div class="ds-row is-selected" aria-current="true"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for F. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">FL</span>F. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Enabled</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for A. Lastname"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1"><span class="ds-avatar">AL</span>A. Lastname</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--warning">Warning</span></div><div class="ds-cell ds-cell--num" style="width:80px">86</div></div>
</div>
```

### Editing

A row edited in place: Compact fields in the cells that change, and the row's own Cancel and Save in place of its last cells. The row is 39 high on the tablet and 48 on the desktop.

```example Editing row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell" style="width:130px">Category</div><div class="ds-cell" style="width:130px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:140px">Updated</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item E"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item E</div><div class="ds-cell" style="width:130px"><span class="ds-input ds-input--compact" style="width:130px">Category A<i class="i ds-input__after" data-i="expand_more"></i></span></div><div class="ds-cell" style="width:130px"><span class="ds-input ds-input--compact" style="width:130px">In progress<i class="i ds-input__after" data-i="expand_more"></i></span></div><div class="ds-cell ds-cell--num" style="width:80px">1,020 lb</div><div class="ds-cell" style="width:140px"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></div></div>
</div>
```

### Add

A Subtle button with `add`, after the row menu cell, for a new row. The row menu cell keeps its divider.

```example Add row {block}
<div class="ds-table">
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item A"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1"><button class="ds-btn ds-btn--subtle"><i class="i" data-i="add"></i>Add item</button></div></div>
</div>
```

### Totals

The last row: `Body strong` on the row's colour, with no fill. The row menu cell keeps its divider. {{decision:15 Dec 2026}}

```example Totals row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item A"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item B"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:80px">980 lb</div></div>
<div class="ds-row ds-row--total"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Total</div><div class="ds-cell ds-cell--num" style="width:80px">2,230 lb</div></div>
</div>
```

### Without a row menu

Row menu off, for a table with no row actions: the cells start 16 from the card's edge.

```example Without a row menu {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div></div>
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

### Button

A Default Compact [Button](#/components/button), for an action on that row's value.

```example Button cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:110px"></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">-</div><div class="ds-cell" style="width:110px"><button class="ds-btn ds-btn--compact">Weigh</button></div></div>
</div>
```

### AI suggestion

An [AI suggestion](#/components/ai-suggestion), beside the value it changes. That value's cell is an AI target.

```example AI suggestion cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:220px">Suggested</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num ds-cell--ai-target" style="width:80px">1,250 lb</div><div class="ds-cell" style="width:220px"><span class="ds-ai" role="group" aria-label="Suggested: 1,300 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>1,300 lb</span><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></span></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:80px">980 lb</div><div class="ds-cell" style="width:220px"></div></div>
</div>
```

### Row menu

The first column: the [Row menu](#/components/button) button and a divider. It opens the row's actions in a [Dropdown menu](#/components/dropdown-menu). In the Header, Add and Totals rows the cell is empty.

```example Row menu cells {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--menu"></div><div class="ds-cell" style="flex:1">Item</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--menu"><button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item A"><i class="i" data-i="more_horiz"></i></button></div><div class="ds-cell" style="flex:1">Item A</div></div>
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

## Cell states

### Tone

Success, Warning, Danger or Low tints a Text or Number cell and colours its value, from the middle of the gap before the cell to the middle of the gap after it.

```example Tones {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Target</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--success" style="width:80px">1,240 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--warning" style="width:80px">1,480 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item C</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--danger" style="width:80px">1,720 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item D</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--low" style="width:80px">640 lb</div></div>
</div>
```

### Edited

A value someone changed by hand: a mark in the cell's top-right corner.

```example Edited {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:80px">Updated</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num ds-cell--edited" style="width:80px">1,480 lb</div><div class="ds-cell" style="width:80px">Dec 4</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item C</div><div class="ds-cell ds-cell--num ds-cell--warning ds-cell--edited" style="width:80px">1,520 lb</div><div class="ds-cell" style="width:80px">Dec 4</div></div>
</div>
```

### Focused

The cell whose editor is open. The editor opens 6 below the cell, or 6 above it when there isn't room below.

```example Focused {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div><div class="ds-cell" style="width:80px">Updated</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num ds-cell--focused" style="width:80px">1,250 lb</div><div class="ds-cell" style="width:80px">Dec 4</div></div>
</div>
```

# Specs

## Anatomy

```tree
Table          a card: 1 px border/default, radius 5, elevation/card; full width
├ Table row    H, cells 16 apart (space/table-column-gap), padding 0/16
│              with a row menu, the row menu cell starts the row in place of the left padding
│              a 1 px border/default line at the bottom; the last row has none
└ Table cell   as high as its row, as wide as its column
```

## Heights

| Row | Tablet | Desktop | Token |
|---|---|---|---|
| Header | 39 | 39 | `size/table-header` |
| Default, Selected, Add, Totals | 39 | 40 | `size/table-row` |
| Two lines, Editing | 39 | 48 | `size/table-row-tall` |
| Group header | 31 | 31 | `size/table-group-header` |

Each height includes the row's 1 px line.

## Row types

| Type | Look |
|---|---|
| Header | `background/table-header`, the labels in Header cells. The row menu cell is empty |
| Group header | `background/table-header`: a group label over the columns it spans, in `Label caps`, `text/secondary`; a 1 px `border/default` divider between groups, in the middle of the gap |
| Default | `background/card` |
| Two lines | `background/card`; a Text cell shows its detail line |
| Selected | `background/accent-subtle` |
| Editing | Compact fields in the cells that change; Cancel (Default) and Save (Primary), Compact, 10 apart, in place of the last cells |
| Add | A Subtle button with `add`, after the row menu cell. The row menu cell is empty |
| Totals | `Body strong` on the row's colour, no fill. The row menu cell is empty |

## Cell types

| Type | Content |
|---|---|
| Header | The column label: `Label caps`, `text/secondary` |
| Number header | The same, right-aligned, over a number column |
| Group | A group label, as a Header cell. Show divider adds the divider before it |
| Text | `Body`, `text/primary`. Show detail adds a line in `Label`, `text/secondary` |
| Number | `Body`, right-aligned, the unit after a space. An empty cell shows “-” |
| Tag | A [Tag](#/components/tag), for a category |
| Lozenge | A [Lozenge](#/components/lozenge), for a status |
| Avatar | A 20 × 20 avatar and the name, 10 apart |
| Link | “View” in `text/accent` and a Small `open_in_new` in `text/accent`, 6 apart |
| Button | A Default Compact [Button](#/components/button) |
| Field | A Compact field, such as a [Select](#/components/select), in an Editing row |
| AI suggestion | An [AI suggestion](#/components/ai-suggestion) |
| Row menu | 40 wide: the Row menu button (28 × 28) with 6 on each side, and a 1 px `border/default` divider at its right edge |
| Checkbox | A [Checkbox](#/components/checkbox), 19 |

## Cell states

| State | Look |
|---|---|
| Tone | Success, Warning, Danger or Low: the meaning's subtle fill (`background/warning-subtle` …) from the middle of the gap before the cell to the middle of the gap after it, and the value in the meaning's text colour (`text/warning` …) |
| Edited | An 8 × 8 triangle in `text/primary`, in the top-right corner of that span |
| Focused | A 2 px `border/focus` ring round that span |
| AI target | A 2 px `border/ai` ring round that span |

## Properties

| Part | Property | Values |
|---|---|---|
| Table row | Type | Header (default), Group header, Default, Two lines, Selected, Editing, Add, Totals |
| Table row | Row menu | True (default), False |
| Table cell | Type | Header (default), Number header, Group, Text, Number, Tag, Lozenge, Avatar, Link, Button, Field, AI suggestion, Row menu, Checkbox |
| Table cell | Tone | None (default), Success, Warning, Danger, Low |
| Table cell | Label | The header's or group's text |
| Table cell | Value | The text, number or name |
| Table cell | Detail, Show detail | Hidden by default |
| Table cell | Link | “View” by default |
| Table cell | Edited, Focused, AI target | Off by default |
| Table cell | Show menu | On; off in the Header, Add and Totals rows |
| Table cell | Show divider | Group: on; off for the first group |

# Usage

:::decision 15 Dec 2026
A totals row is `Body strong` on the row's colour, with no fill.
:::

:::decision 15 Dec 2026
The header's row menu cell is empty, with just its divider. The Row menu button shows only on rows, where it opens the row's menu.
:::

## Usage

- Build a table from Table rows, the Header row first. Set each Table cell's type, and hide the cells a table doesn't need.
- A Table row keeps its columns' widths. For other widths, detach the row: its cells stay Table cells.
- A table used on several screens gets its own row, built from the Table row.
- Turn Row menu off for a table with no row actions.
- Selected marks the row that's open in a [Panel](#/components/panel).
- Edit a row in place with an Editing row when several of its values change together. Edit one value in its cell, Focused, with its editor 6 below the cell, or 6 above it when there isn't room below.
- A tone colours a value by its meaning: Success, Warning, Danger, or Low for a value below its range. See [Colour](#/foundations/colour).
- Edited marks a value someone changed by hand.
- Put an AI suggestion in the row it changes, and make the value it changes an AI target.
- Totals is the last row.
- Column widths, content, wide, empty and loading tables follow [Tables](#/patterns/tables).

## Accessibility

- **Screen reader:** use table semantics: the header row's cells are column headers, and a group header's cells span their columns. The header's row menu cell is an empty column header. Name each row menu and checkbox after its row, such as “Actions for Item A” and “Select Item A”. Mark the row that's open in a Panel with `aria-current="true"`. A tone, the Edited mark and an AI target carry no text: say what they mean in the cell's name or a [Tooltip](#/components/tooltip), such as “1,480 lb, near the limit, edited”.
- **Keyboard:** the row menus, links, buttons and checkboxes are in the tab order, row by row. In an Editing row, Tab moves through its fields to Cancel and Save, and Escape cancels.
- **Contrast:** cell text is 17.2:1 in light mode and 15.9:1 in dark; header labels are 4.6:1 and 8.0:1; detail lines 4.9:1 and 8.7:1; the row menu icon 5.3:1 and 5.6:1. A toned value on its tint: Success 5.7:1 and 5.9:1, Warning 4.7:1 and 6.0:1, Danger 5.2:1 and 5.4:1, Low 4.6:1 and 5.1:1. The AI target ring is 4.9:1 and 4.2:1. Known issues: the “View” link is 3.5:1 in light mode (4.9:1 in dark); on a Selected row a detail line is 4.3:1 and the link 3.1:1 in light mode; the Focused ring is 1.9:1 in light mode and 2.2:1 in dark.

## Related

- [Tables](#/patterns/tables)
- [AI suggestion](#/components/ai-suggestion)
- [Bulk action bar](#/components/bulk-action-bar)
- [Filter chip](#/components/filter-chip)
- [Lozenge](#/components/lozenge), [Tag](#/components/tag)
- [Pagination](#/components/pagination)
- [Panel](#/components/panel)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | A focused cell's editor opens 6 above the cell when there isn't room below, as menus do |
| 15 Dec 2026 | One table for the tablet and the desktop: rows are 39 high on the tablet and 40 on the desktop, 48 for two lines and editing. New rows: Group header, Two lines, Editing, Add and Totals, and Row menu on or off. New cells: Group, Button, Field and AI suggestion, and four cell states: Tone, Edited, Focused and AI target. The row menu cell holds the Row menu button and is empty in the header. Padding and the column gap are 16 (were 15), the link's gap 6 (was 5). Dates in words |
| 4 Dec 2026 | First version: Table row (Header, Default, Selected) and Table cell (ten types) |
