---
lead: Shows the values a form works out from its fields, such as a duration or an end time.
---
# Examples

## Calculated values

At the end of a form, in a grey box: each label over its value.

```example Calculated values
<div class="ds-calc" role="group" aria-label="Calculated"><div class="ds-calc__item"><span class="ds-calc__label">Hours</span><span class="ds-calc__value">6.5</span></div><div class="ds-calc__item"><span class="ds-calc__label">Est. finish</span><span class="ds-calc__value">Thu Jan 14, 8:40 AM</span></div><div class="ds-calc__item"><span class="ds-calc__label">Position</span><span class="ds-calc__value">6 of 6</span></div></div>
```

## Two values

```example Two values
<div class="ds-calc" role="group" aria-label="Calculated"><div class="ds-calc__item"><span class="ds-calc__label">Hours</span><span class="ds-calc__value">6.5</span></div><div class="ds-calc__item"><span class="ds-calc__label">Est. finish</span><span class="ds-calc__value">Thu Jan 14, 8:40 AM</span></div></div>
```

## Four values

```example Four values
<div class="ds-calc" role="group" aria-label="Calculated" style="width:440px"><div class="ds-calc__item"><span class="ds-calc__label">Hours</span><span class="ds-calc__value">6.5</span></div><div class="ds-calc__item"><span class="ds-calc__label">Est. finish</span><span class="ds-calc__value">Thu Jan 14, 8:40 AM</span></div><div class="ds-calc__item"><span class="ds-calc__label">Position</span><span class="ds-calc__value">6 of 6</span></div><div class="ds-calc__item"><span class="ds-calc__label">Total</span><span class="ds-calc__value">13,000 kg</span></div></div>
```

## In a form

The values follow the fields they come from: 13,000 kg at 2,000 kg an hour takes 6.5 hours.

```example In a form
<div style="display:flex;flex-direction:column;gap:20px;width:360px">
<span class="ds-field ds-field--wide" style="width:100%"><span class="ds-field__label">Start</span><span class="ds-field__row"><span class="ds-input">01/14/27<i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-input ds-input--time">2:10AM<i class="i ds-input__after" data-i="schedule"></i></span></span></span>
<div style="display:flex;gap:16px"><label class="ds-field" style="flex:1;width:auto"><span class="ds-field__label">Quantity</span><span class="ds-input"><span class="num">13,000</span><span class="ds-input__unit">kg</span></span></label><label class="ds-field" style="flex:1;width:auto"><span class="ds-field__label">Rate</span><span class="ds-input"><span class="num">2,000</span><span class="ds-input__unit">kg/h</span></span></label></div>
<div class="ds-calc" role="group" aria-label="Calculated"><div class="ds-calc__item"><span class="ds-calc__label">Hours</span><span class="ds-calc__value">6.5</span></div><div class="ds-calc__item"><span class="ds-calc__label">Est. finish</span><span class="ds-calc__value">Thu Jan 14, 8:40 AM</span></div></div>
</div>
```

# Specs

## Anatomy

```tree
Calculated values   a box at the end of a form: background/sunken, radius 5, padding 10/16; values 16 apart
└ Calculated value  2 to 4
  Label             Read-only label, text/secondary
  Value             Body strong, text/primary, 4 below
```

## Properties

| Part | Property | Values |
|---|---|---|
| Calculated values | Values | 2 (default), 3, 4. Set each nested Calculated value |
| Calculated value | Label, Value | Text |

# Usage

## Usage

- Use it at the end of a form, for values the form works out from its fields, such as a duration, an end time or a total. They change as the fields change.
- The values can't be edited: to change one, change the fields it comes from.
- Two to four values, with short labels. Let the box fill the form's width.
- The same box can hold totals, such as under a list of entries.

## Accessibility

- **Screen reader:** group the values with `role="group"` and a name, such as “Calculated”, and announce changes in a polite live region, so people hear the new values as they edit the fields.
- **Contrast:** values are 15.7:1 in light mode and 21.0:1 in dark; labels are 11.5:1 in dark. Known issue: labels are 4.4:1 in light mode on the box's grey, just under the 4.5:1 text needs.

## Related

- [Number field](#/components/number-field)
- [Date time picker](#/components/date-time-picker)
- [Forms](#/patterns/forms)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: 2 to 4 values in a grey box; labels in Read-only label, values in Body strong |
