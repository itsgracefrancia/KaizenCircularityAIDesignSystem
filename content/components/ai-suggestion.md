---
lead: A value the AI suggests, shown where it applies, with Approve, Modify and Reject.
---
# Examples

## Default

The `auto_awesome` mark before the value, then the three actions.

```example Default
<span class="ds-ai" role="group" aria-label="Suggested: 400 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>400 lb</span><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></span>
```

## Without Reject

Show reject off, where only Approve and Modify apply.

```example Without Reject
<span class="ds-ai" role="group" aria-label="Suggested: 400 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>400 lb</span><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button></span></span>
```

## Read-only

Show actions off, for a view where the suggestion can't be acted on.

```example Read-only
<span class="ds-ai" aria-label="Suggested: 400 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>400 lb</span></span>
```

## In a table row

In the cell it changes, with its actions in that row.

```example In a table row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:100px">Stock</div><div class="ds-cell" style="width:200px">Reorder</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:100px">1,250 lb</div><div class="ds-cell" style="width:200px"><span class="ds-ai" role="group" aria-label="Suggested: 400 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>400 lb</span><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></span></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:100px">86 lb</div><div class="ds-cell" style="width:200px">200 lb</div></div>
</div>
```

# Specs

```tree
AI suggestion   H, gap 10; hugs
├ Suggestion    H, gap 5
│  ├ Mark       auto_awesome, Small 16, filled, data/optimized
│  └ Value      body/default, text/primary
└ Actions       H, gap 5: Approve (check), Modify (edit), Reject (close)
                Default Compact icon-only buttons, 36 × 31
```

## Properties

| Property | Values |
|---|---|
| Value | The suggested value |
| Show actions | True (default), False |
| Show reject | True (default), False |

# Usage

## Usage

- Show the suggestion in the row or cell it changes, not in a separate block.
- Reject acts at once, without a dialog.
- Hide Reject where only Approve and Modify apply, and all the actions for a read-only view.
- A recommendation shown as a block is a [Section message](#/components/section-message) labelled System recommendation.

## Accessibility

- **Screen reader:** the mark carries no text, so name the suggestion, such as “Suggested: 400 lb”. Name the buttons Approve, Modify and Reject, and give each a [Tooltip](#/components/tooltip), as on every icon-only button.
- **Keyboard:** the three buttons are in the tab order, after the value.
- **Contrast:** the value is 17.2:1 in light mode and 14.4:1 in dark on a row; the mark is 4.9:1 and 3.8:1.

## Related

- [Section message](#/components/section-message)
- [Table](#/components/table)
- [Button](#/components/button)
- [Icon](#/components/icon)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | First version, with the `auto_awesome` icon |
