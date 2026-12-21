---
title: AI recommendations
lead: How the AI's suggestions appear and how people act on them: inline where a value applies, or as decisions in a list.
---
## Rules

- **A suggested value** goes in the row or cell it changes, with Approve, Modify and Reject beside it, never in a separate block. In a table, the value it changes is ringed in violet as an AI target ([AI suggestion](#/components/ai-suggestion), [Tables](#/patterns/tables)).
- **A decision that isn't one value,** such as where a load goes or holding an order, is a Decision card in a list under the Pending count, in the page's right column. The first card is expanded with its reason; the others show their proposal and actions.
- **Approve** applies the suggestion at once, and a [Flag](#/components/flag) confirms it with Undo: “Load 4 → Line B approved”.
- **Modify** opens a Default dialog with the suggestion filled in: Small (400) for one value, Medium (600) when it needs context, such as the values before and after. Saving applies the changed value, and the Flag says what was applied.
- **Reject** acts at once, without a dialog. The Flag offers Undo.
- A suggestion opened in full is a Medium dialog: the proposal, its effect, and Reject, Modify and Approve in the footer, with Approve as the primary action.
- A read-only view shows the suggestion without its actions.

## Sizes

Drawn on the desktop. The parts are the same on both platforms ([AI suggestion](#/components/ai-suggestion)).

```tree
Right column       368 wide (Page templates E)
└ Section          the Section title, 10 above its content
   ├ Pending count the mark, then the count in Body, text/ai, gap 6
   └ Decision list V, gap 10
      ├ Decision card, expanded  V, pad 16, gap 10: the proposal
      │                          · the reason (Body) · the actions,
      │                          6 apart
      └ Decision card            H, pad 10/16, gap 10, 51 high:
                                 the proposal · the actions at the right
```
