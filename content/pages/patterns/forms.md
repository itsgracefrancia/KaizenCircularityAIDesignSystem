---
title: Forms
lead: Labels sit above their fields; fields pair up 20 apart and stack 16 apart.
---
## Rules

- The label sits above the field, as part of the input. No separate label text.
- Two fields side by side each fill their half of the row; short fields can sit three to a row.
- Sections 20 apart. Sizes gives each platform's gaps between fields.
- Options with toggles: a `Field label` title (Options) over toggle rows (`background/control-raised`, 1 px border, radius 5, label in `Body strong`, toggle at the right).
- A long form goes in a Full-screen dialog (Sizes gives each platform's layout).
- Values the form works out from its fields, such as a duration, an end time or a total, go in a [Calculated values](#/components/calculated-values) box at the end of the form.
- Required fields show a red *.
- **Dates and times:** one date is a [Date picker](#/components/date-picker), one time a [Time picker](#/components/time-picker), a date and a time that belong together a [Date time picker](#/components/date-time-picker), and a range a [Date range picker](#/components/date-range-picker).

```example Field pair {block}
<div style="display:flex;gap:20px;flex-wrap:wrap">
  <label class="ds-field"><span class="ds-field__label">First name <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
  <label class="ds-field"><span class="ds-field__label">Last name <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
</div>
```

## Sizes

- **Fields:** the label (`Field label`, `text/primary`) sits 6 above the input. Inputs are 39 high on the tablet. On the desktop they're Compact (31) in panels and dialogs, and Default (39) at page level.
- **Side by side:** 20 apart on the tablet (`space/column-gap`), 16 on the desktop. In a 400 panel, two fields are 172 wide and three short ones 109.
- **Stacked:** 16 apart on the tablet, 12 in a desktop side panel. In a Default dialog, the body's gap of 20 on both platforms.
- **Toggle rows** (tablet; no desktop screen uses them yet): 39 high, padding 10/16, gap 16, `background/control-raised`, 1 px `border/default`, radius 5, label `Body strong`.
- **Full-screen forms:** on the tablet, two columns of 552, gap 20, with a 1 px `background/skeleton` divider between them, and a recap box at the end of the right column: a `Label caps strong` label (“You're adding”) over one sentence with the values in bold. On the desktop, one column: rows of fields, then sections, each a `Label caps` title over a table card, 20 apart.
- **Calculated values:** at the end of the form, at its full width: `background/sunken`, radius 5, padding 10/16, values 16 apart.
