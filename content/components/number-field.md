---
lead: A number with its unit. The value is right-aligned so numbers line up.
---
# Examples

## Placeholder

```example Placeholder
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="num ph">0</span><span class="ds-input__unit">%</span></span></label>
```

## Filled

```example Filled
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="num">75</span><span class="ds-input__unit">%</span></span></label>
```

## Focused

```example Focused
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input is-focused"><span class="num">75</span><span class="ds-input__unit">%</span></span></label>
```

## Invalid

```example Invalid
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input is-invalid"><span class="num">175</span><span class="ds-input__unit">%</span></span><span class="ds-field__msg is-invalid">Enter a number from 0 to 100.</span></label>
```

## Disabled

```example Disabled
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input is-disabled"><span class="num">75</span><span class="ds-input__unit">%</span></span></label>
```

## Inactive

Flat and dimmed, for values people can read but not change, such as a row that's no longer in use.

```example Inactive
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input is-inactive"><span class="num">75</span><span class="ds-input__unit">%</span></span></label>
```

## Required

```example Required
<label class="ds-field"><span class="ds-field__label">Threshold <b>*</b></span><span class="ds-input"><span class="num ph">0</span><span class="ds-input__unit">%</span></span></label>
```

## With a message

```example With a message
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="num">75</span><span class="ds-input__unit">%</span></span><span class="ds-field__msg">From 0 to 100.</span></label>
```

## With a previous value

The value it replaces, struck through, before the new one.

```example With a previous value
<label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="prev">70</span><span class="num">75</span><span class="ds-input__unit">%</span></span></label>
```

## Without a unit

```example Without a unit
<label class="ds-field"><span class="ds-field__label">Retries</span><span class="ds-input"><span class="num">3</span></span></label>
```

## With a stepper

− and + instead of the unit, for small whole numbers.

```example With a stepper
<label class="ds-field"><span class="ds-field__label">Retries</span><span class="ds-input"><span class="num">3</span><span class="ds-input__steps"><span role="button" aria-label="Decrease"><i class="i" data-i="remove"></i></span><span role="button" aria-label="Increase"><i class="i" data-i="add"></i></span></span></span></label>
```

## Compact

31 high, for tables.

```example Compact
<span class="ds-input ds-input--compact" style="width:200px"><span class="num">75</span><span class="ds-input__unit">%</span></span>
<span class="ds-input ds-input--compact" style="width:200px"><span class="num">3</span><span class="ds-input__steps"><span role="button" aria-label="Decrease"><i class="i" data-i="remove"></i></span><span role="button" aria-label="Increase"><i class="i" data-i="add"></i></span></span></span>
```

## In a table

```example In a table {block}
<div class="ds-table" style="max-width:520px">
<div class="ds-row ds-row--head"><span class="ds-cell" style="flex:1">Item</span><span class="ds-cell" style="width:200px">Threshold</span></div>
<div class="ds-row"><span class="ds-cell" style="flex:1">Item A</span><span class="ds-cell" style="width:200px"><span class="ds-input ds-input--compact" style="width:100%"><span class="num">75</span><span class="ds-input__unit">%</span></span></span></div>
<div class="ds-row"><span class="ds-cell" style="flex:1">Item B</span><span class="ds-cell" style="width:200px"><span class="ds-input ds-input--compact is-inactive" style="width:100%"><span class="num">60</span><span class="ds-input__unit">%</span></span></span></div>
</div>
```

# Specs

## Anatomy

```tree
Label row     Field label, text/primary; a red * when required
   6
Field         39 high (Default) or 31 (Compact); background/input, 1 px border/default, radius 5
  Value area  fills, padding 0/16 and gap 10 (Compact 0/10 and 6), right-aligned
    Previous  optional, Body strikethrough, text/ai
    Value     Body; placeholder text/placeholder
  Unit        optional, padding 0/16 (Compact 0/10), background/chip, a 1 px border/default at the left; text/primary
  Stepper     instead of the unit: − and + boxes, 39 wide (31 Compact), background/chip, icons 19 (16 Compact)
Message       optional, Body, text/secondary
```

The library's Default field is 280 wide; in a form it fills its column. With its label, a Default field is 64 high and a Compact one 56 on the tablet; 63 and 55 on the desktop.

## States

| State | Look |
|---|---|
| Placeholder | Value in `text/placeholder` |
| Filled | Value in `text/primary` |
| Focused | 2 px `border/focus` |
| Disabled | `background/input-disabled`, `border/input-disabled`, value and unit in `text/disabled` |
| Invalid | 2 px `border/invalid`; the message in `text/danger` |
| Inactive | No fill, `border/subtle`, text in `text/disabled`; unit and stepper boxes `background/disabled-row` |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid, Inactive |
| Spacing | Default, Compact |
| Stepper | False (default), True |
| Label, Show label, Required | Label shown by default |
| Value; Show unit, Unit | Unit shown by default |
| Show previous, Previous | Off by default |
| Show message, Message | Off by default |

# Usage

## Usage

- Use a Number field for any number people type: quantities, limits, percentages. Put the unit in the unit box, not in the label.
- Use the stepper for small whole numbers that change by one, such as retries.
- Show the previous value when the field shows a change someone should review, such as a suggested value.
- In tables, use Compact; for rows people can't change, Inactive.
- Show errors on the field: the Invalid state and a message that says how to fix it.

## Accessibility

- **Keyboard:** Tab moves to the field. The arrow keys change the value by one when there's a stepper. The − and + buttons are in the tab order after the field.
- **Screen reader:** the label names the field, and the unit should be part of its name or description ("Threshold, percent"). Link the message with `aria-describedby`; when it's Invalid, set `aria-invalid`. A previous value needs words, such as "was 70".
- **Contrast:** values, labels, messages and the previous value meet 4.5:1. Known issues: in light mode the placeholder is 3.5:1, the field's border 1.3:1 and the focus border 1.9:1, all under the minimum; in dark mode an Inactive value is 2.5:1.

## Content guidelines

- Use digits and the unit's symbol: 75 %, 30 min.
- Error messages say what to enter: "Enter a number from 0 to 100."

## Related

- [Text field](#/components/text-field), [Toggle field](#/components/toggle-field)
- [Forms](#/patterns/forms), [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: the same sizes on both platforms; with its label, 63 high on the desktop (64 on the tablet) and 55 Compact (56). Property names in sentence case: Show label, Show unit, Show previous, Show message |
| 14 Dec 2026 | Padding 0/16 in the value area and the unit (was 0/15); Compact 0/10 with a 6 gap. The label sits 6 above the field (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 14 Dec 2026 | The previous value is `text/ai`, which meets 4.5:1 in both modes (it was 3.9:1 in dark) |
| 4 Dec 2026 | Full page: an example of each state and option, specs, usage and accessibility. The unit box now matches the library |
| 3 Dec 2026 | Renamed from Number Input: Error is now Invalid, Size is now Spacing |
