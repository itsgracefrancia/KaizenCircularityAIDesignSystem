---
lead: A floating bar of actions for the rows selected in a table. It shows while rows are selected.
---
# Examples

## Default

The count of selected rows, Change status and one bulk action.

```example Default
<div class="ds-bulkbar" role="toolbar" aria-label="Selected rows"><span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">2 selected</span></span></span><span class="ds-bulkbar__divider"></span><button class="ds-btn ds-btn--compact">Change status<i class="i" data-i="expand_more"></i></button><span class="ds-bulkbar__divider"></span><button class="ds-btn ds-btn--compact">Export</button></div>
```

## Without the menu

Show menu off hides Change status and its divider.

```example Without the menu
<div class="ds-bulkbar" role="toolbar" aria-label="Selected rows"><span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">2 selected</span></span></span><span class="ds-bulkbar__divider"></span><button class="ds-btn ds-btn--compact">Export</button></div>
```

## Over a table

It floats at the bottom centre of the screen, over the content, while rows are selected.

```example Over a table {block}
<div class="ds-bulk-demo">
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="width:19px"></div><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell" style="width:110px">Status</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span></div><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--information">In progress</span></div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span></div><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Complete</span></div><div class="ds-cell ds-cell--num" style="width:80px">86 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb"></span></div><div class="ds-cell" style="flex:1">Item C</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Pending</span></div><div class="ds-cell ds-cell--num" style="width:80px">-</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb"></span></div><div class="ds-cell" style="flex:1">Item D</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Pending</span></div><div class="ds-cell ds-cell--num" style="width:80px">-</div></div>
<div class="ds-row"><div class="ds-cell" style="width:19px"><span class="ds-cb"></span></div><div class="ds-cell" style="flex:1">Item E</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--neutral">Pending</span></div><div class="ds-cell ds-cell--num" style="width:80px">-</div></div>
</div>
<div class="ds-bulkbar" role="toolbar" aria-label="Selected rows"><span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">2 selected</span></span></span><span class="ds-bulkbar__divider"></span><button class="ds-btn ds-btn--compact">Change status<i class="i" data-i="expand_more"></i></button><span class="ds-bulkbar__divider"></span><button class="ds-btn ds-btn--compact">Export</button></div>
</div>
```

# Specs

```tree
Bulk action bar   hugs its content; padding 10/16, gap 10
                  background/control, 1 px border/default, radius 5, elevation/floating
├ Selection       a checked Checkbox with the count (“2 selected”)
├ Divider         1 × 24, border/divider
├ Change status   a Default Compact button with expand_more after its label
├ Divider
└ Action          one bulk action, a Default Compact button
```

It has the same look as the floating action panel.

## Properties

| Property | Values |
|---|---|
| Show menu | True (default), False: hides Change status and its divider |

# Usage

## Usage

- The bar floats at the bottom centre of a table screen, over the content, while rows are selected, and goes away when none are.
- Rows are selected with the [Table](#/components/table)'s Checkbox cells.
- The checkbox shows the count and clears the selection.
- Change status opens a [Dropdown menu](#/components/dropdown-menu).

## Accessibility

- **Screen reader:** give the bar `role="toolbar"` and a name, such as “Selected rows”. Announce the count when it changes, and name the checkbox so it says what it does: “Clear selection, 2 selected”.
- **Keyboard:** the bar's controls follow the table in the tab order; Change status opens its menu with Enter or Space.
- **Contrast:** the count is 17.2:1 in light mode and 13.9:1 in dark; the checked box is 3.5:1 and 4.3:1 against the bar.

## Related

- [Table](#/components/table)
- [Checkbox](#/components/checkbox)
- [Dropdown menu](#/components/dropdown-menu)
- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Padding on the even scale: 10/16 (was 10/15) |
| 4 Dec 2026 | First version |
