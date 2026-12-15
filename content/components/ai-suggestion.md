---
lead: A value or a decision the AI suggests, with Approve, Modify and Reject: inline where it applies, or as a decision card.
---
# Examples

## Default

The `auto_awesome` mark and the value in violet, then the three actions.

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

Beside the value it changes, which is an AI target. Its actions stay in that row.

```example In a table row {block}
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:100px">Reorder</div><div class="ds-cell" style="width:220px">Suggested</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num ds-cell--ai-target" style="width:100px">200 lb</div><div class="ds-cell" style="width:220px"><span class="ds-ai" role="group" aria-label="Suggested: 400 lb"><span class="ds-ai__value"><i class="i" data-i="auto_awesome"></i>400 lb</span><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></span></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:100px">200 lb</div><div class="ds-cell" style="width:220px"></div></div>
</div>
```

## Chip

A short AI label that opens the recommendation behind it.

```example Chip
<button class="ds-ai-chip"><i class="i" data-i="auto_awesome"></i>2 suggestions</button>
```

## Decision cards

Decisions the AI proposes, one card each, under the count waiting. A collapsed card shows the proposal and its detail; an expanded one adds the reason.

```example Decision cards {block}
<div class="ds-decisions">
<span class="ds-ai-pending" role="status"><i class="i" data-i="auto_awesome"></i>3 waiting for approval</span>
<div class="ds-decision ds-decision--open" role="group" aria-label="Move to Dock 2"><div class="ds-decision__proposal"><span class="ds-decision__title">Move to Dock 2</span><span class="ds-badge ds-badge--information-bold">Due 9:05 AM</span></div><div class="ds-decision__reason">Dock 2 is free at 9:05 AM and nearest to the next pickup.</div><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></div>
<div class="ds-decision" role="group" aria-label="Hold Order 4"><div class="ds-decision__proposal"><span class="ds-decision__title">Hold Order 4</span><span class="ds-decision__detail">Due 9:40 AM</span></div><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></div>
<div class="ds-decision" role="group" aria-label="Raise the target to 1,300 lb"><div class="ds-decision__proposal"><span class="ds-decision__title">Raise the target to 1,300 lb</span><span class="ds-decision__detail">Item A</span></div><span class="ds-ai__actions"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Approve"><i class="i" data-i="check"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Modify"><i class="i" data-i="edit"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Reject"><i class="i" data-i="close"></i></button></span></div>
</div>
```

# Specs

## Anatomy

```tree
AI suggestion   H, gap 10; hugs
├ Suggestion    H, gap 6
│  ├ Mark       auto_awesome, Small 16, filled, icon/ai
│  └ Value      Reading, text/ai
└ Actions       H, gap 6: Approve (check), Modify (edit), Reject (close)
                Default Compact icon-only buttons, 36 × 31
```

## Chip

```tree
Chip      26 high (size/lozenge-large), padding 0/8, gap 6, radius 5
          background/ai-subtle, 1 px border/ai
├ Mark    auto_awesome, Small 16, icon/ai
└ Label   Reading, text/ai
```

## Decision cards

```tree
Decision list        V, gap 10
├ Pending count      H, gap 6: the mark, then the count in Body, text/ai
└ Decision card      368 wide by default, radius 5
   Collapsed         H, padding 10/16, gap 10; background/panel, 1 px border/default
   ├ Proposal        H, gap 8: the title (Heading, text/primary; it truncates), then its detail (Body, text/secondary)
   └ Actions         as above
   Expanded          V, padding 16, gap 10; background/information-subtle, 1 px border/information
   ├ Proposal        the title (Title, text/primary) and a Badge (Information bold), apart
   ├ Reason          Body, text/primary
   └ Actions         as above
```

Reading is 16 on both platforms, so a suggested value is larger than a row's Body text: 12 on the tablet, 14 on the desktop.

## Properties

| Property | Values |
|---|---|
| Type | Inline (default), Chip, Decision card, Pending count |
| Expanded | False (default), True: a Decision card with its reason |
| Value | The suggested value, or the Chip's label |
| Title, Detail | A Decision card's proposal and its detail |
| Reason | An expanded Decision card's reason |
| Count | The Pending count, such as “2 waiting for approval” |
| Show actions | True (default), False |
| Show reject | True (default), False |

# Usage

:::decision 14 Dec 2026
A suggested value is in `Reading` and the AI's violet (`text/ai`) on both platforms, larger than the row's text.
:::

:::decision 14 Dec 2026
Approve, Modify and Reject are icon buttons on both platforms, inline and on a decision card. Reject acts at once.
:::

## Usage

- Show a suggested value in the row or cell it changes, not in a separate block. In a table, the value it changes is an AI target.
- Reject acts at once, without a dialog.
- Hide Reject where only Approve and Modify apply, and all the actions for a read-only view.
- A decision that isn't one value, such as holding an order, is a Decision card in a list, under the Pending count. Expand a card to show its reason.
- A Chip opens the recommendation behind it.
- A recommendation shown as a block is a [Section message](#/components/section-message) labelled System recommendation.

## Accessibility

- **Screen reader:** the mark carries no text, so name the suggestion, such as “Suggested: 400 lb”. Name the buttons Approve, Modify and Reject, and give each a [Tooltip](#/components/tooltip), as on every icon-only button. A Decision card is a group named by its title. The Pending count is a status, so a new count is read out. A Chip is a button named by its label.
- **Keyboard:** the three buttons are in the tab order, after the value. In a decision list, card by card.
- **Contrast:** the value is 5.6:1 in light mode and 6.2:1 in dark on a row (5.0:1 and 5.9:1 on a Selected row); the mark is 4.9:1 and 3.8:1. The Chip's label is 4.6:1 and 5.2:1 on its tint, and the Pending count 5.6:1 and 7.0:1 on a panel. On a Decision card, text is 17.2:1 and 16.3:1 collapsed and 14.4:1 and 13.4:1 expanded; a detail is 4.9:1 and 9.0:1.

## Related

- [Table](#/components/table)
- [Section message](#/components/section-message)
- [Button](#/components/button)
- [Badge](#/components/badge)
- [Icon](#/components/icon)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | One AI suggestion for the tablet and the desktop. The value is in Reading and violet (it was Body, text/primary); the gaps are 6 (were 5). New: Chip, Decision card (collapsed and expanded) and Pending count. In a table, the value it changes is an AI target |
| 4 Dec 2026 | First version, with the `auto_awesome` icon |
