---
lead: A date and a time under one label, for the moment something happens.
---
# Examples

## Placeholder

```example Placeholder
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
```

## Filled

```example Filled
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
```

## One field focused

Each field keeps its own states, so only the one being edited shows focus.

```example One field focused
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
```

## Disabled

```example Disabled
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
```

## Invalid

Both fields turn red, with one message under them that names what's missing.

```example Invalid
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts <b>*</b></span><span class="ds-field__row"><span class="ds-input is-invalid"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-invalid"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span><span class="ds-field__msg is-invalid">Enter a date and a time</span></span>
```

## Compact

31 high, for tables. Every state works at this size.

```example Compact
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input ds-input--compact"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--compact ds-input--time"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input ds-input--compact"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--compact ds-input--time"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input ds-input--compact is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--compact ds-input--time is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts <b>*</b></span><span class="ds-field__row"><span class="ds-input ds-input--compact is-invalid"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--compact ds-input--time is-invalid"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span><span class="ds-field__msg is-invalid">Enter a date and a time</span></span>
```

# Specs

| Part | Value |
|---|---|
| Label | As [Text field](#/components/text-field): `Field label`, with the required mark |
| Fields | A [Date picker](#/components/date-picker) that fills the row and a [Time picker](#/components/time-picker) 120 wide, 10 apart, without their own labels |
| Width | 280 by default |
| Height | Fields 39 high (Compact 31) on both platforms. With the label, 64 (56) on the tablet and 63 (55) on the desktop, plus the message when Invalid |
| Message | One, under both fields, as in Text field |
| States | Placeholder, Filled, Disabled, Invalid; Spacing Default or Compact. Each field also has its own states, such as Focused on the one being edited |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Disabled, Invalid |
| Spacing | Default (default), Compact |
| Label | "Starts" by default |
| Required | False (default), True |
| Message | "Enter a date and a time" by default; shown when Invalid |

# Usage

:::decision 4 Dec 2026
A date and a time that belong together go under one label: a Date picker and a Time picker side by side, with one message.
:::

## Usage

- Use it when a date and a time belong together, such as when something starts or is due.
- When only the day matters, use a [Date picker](#/components/date-picker).
- When both parts are required, check both, and name what's missing in the one message.

:::do
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
---
Put the date and the time under one label.
:::
:::dont
<span class="ds-field" style="width:140px"><span class="ds-field__label">Start date</span><span class="ds-input"><span>12/18/26</span></span></span> <span class="ds-field" style="width:120px"><span class="ds-field__label">Start time</span><span class="ds-input"><span>09:30AM</span></span></span>
---
Don't label the two halves of one moment separately.
:::

## Accessibility

- **Keyboard:** Tab moves to the date, then to the time; each works as its own picker.
- **Screen reader:** group the two fields (`role="group"`) under the label, and name each one, such as "Starts, date" and "Starts, time". Link the one message to both fields.
- **Contrast:** values, the label and the icons meet the minimum. Known issues, as in [Text field](#/components/text-field): the placeholder is 3.5:1 in light mode; the border is 1.3:1 and the focus and error borders about 2:1 in both modes, under the 3:1 controls need.

## Content guidelines

- The label names the moment: Starts, Due, Ends.
- The message names what's missing: “Enter a date and a time”.

## Related

- [Date picker](#/components/date-picker)
- [Time picker](#/components/time-picker)
- [Forms](#/patterns/forms)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: fields 39 high (31 Compact) on both platforms; with the label, 63 high on the desktop (64 on the tablet) and 55 Compact (56) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: each state as its own example, Compact, Properties and Accessibility |
| 4 Dec 2026 | First version |
