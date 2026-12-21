---
title: Editing in place
lead: Changing values where they're shown, without leaving the table: one value in its cell, or a row's values together.
---
## Rules

- **One value:** its cell is Focused, and a [Popover](#/components/popover) form opens 6 below it, or 6 above when there isn't room below. The form has a title naming the cell, one to three Compact fields, then Cancel and Save.
- **Several values that change together:** the row becomes an Editing row ([Table](#/components/table)), with Compact fields in the cells that change and the row's own Cancel and Save in place of its last cells.
- **A whole item,** or more fields than fit: open a [Panel](#/components/panel) beside the table instead ([Tables](#/patterns/tables)).
- A value someone changed by hand is marked Edited, with a small triangle in its cell's top-right corner. The key under the table names the mark: “Edited by hand”.
- Saving applies the change at once. A [Flag](#/components/flag) confirms it, with Undo when it can be reversed.
- Escape cancels. Tab moves through the fields to Cancel and Save.

## Sizes

| Part | Value |
|---|---|
| Cell editor | A Popover form, 300 wide (its default): padding 12/16/16/16, gap 10, Compact fields (31), and Compact Cancel and Save in its footer |
| Editing row | 39 high on the tablet, 48 on the desktop |
| Focused | A 2 px `border/focus` ring round the cell |
| Edited | An 8 × 8 triangle in `text/primary`, in the cell's top-right corner |

Only desktop screens edit in place so far.
