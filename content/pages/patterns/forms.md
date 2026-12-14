---
title: Forms
lead: Labels sit above their fields; fields pair up 20 apart and stack 15 apart.
---
## Rules

- The label sits above the field, as part of the input. No separate label text.
- Two fields side by side: 20 apart (column gap), each filling its half.
- Fields stack 15 apart; sections 20 apart.
- Options with toggles: a field-label title (OPTIONS) over toggle rows (raised surface, 1 px border, radius 5, label in body strong, toggle at the right).
- A long form goes in a Full-screen dialog: two columns with a 1 px rule between them. A recap box at the end of the right column restates the entry: an overline-strong label (“You're adding”) over one sentence with the values in bold.
- Required fields show a red *.
- **Dates and times:** one date is a [Date picker](#/components/date-picker), one time a [Time picker](#/components/time-picker), a date and a time that belong together a [Date time picker](#/components/date-time-picker), and a range a [Date range picker](#/components/date-range-picker).

```example Field pair {block}
<div style="display:flex;gap:20px;flex-wrap:wrap">
  <label class="ds-field"><span class="ds-field__label">First name <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
  <label class="ds-field"><span class="ds-field__label">Last name <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
</div>
```

## Tablet

- Two fields side by side: a horizontal row, gap 20 (`space/column-gap`), each field filling its half.
- Toggle rows: 39 high, padding 10/15, gap 15, `background/control-raised`, 1 px `border/default`, radius 5, label `Body strong`.
- Full-screen forms: two columns of 552, gap 20, with a 1 px `background/skeleton` divider between them.
