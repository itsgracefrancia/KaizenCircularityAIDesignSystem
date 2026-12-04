---
lead: A date and a time under one label, for the moment something happens.
---
# Examples

## States

```example States
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts</span><span class="ds-field__row"><span class="ds-input is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<span class="ds-field ds-field--wide"><span class="ds-field__label">Starts <b>*</b></span><span class="ds-field__row"><span class="ds-input is-invalid"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time is-invalid"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span><span class="ds-field__msg is-invalid">Enter a date and a time</span></span>
```

# Specs

| Part | Value |
|---|---|
| Label | As [Text field](#/components/text-field): `label/default`, with the required mark |
| Fields | A [Date picker](#/components/date-picker) that fills the row and a [Time picker](#/components/time-picker) 120 wide, 10 apart, without their own labels |
| Width | 280 by default |
| Message | One, under both fields, as in Text field |
| States | Placeholder, Filled, Disabled, Invalid; Spacing Default or Compact. Each field also has its own states, such as Focused on the one being edited |
| Properties | Label, Required, Message |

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
| 4 Dec 2026 | First version |
