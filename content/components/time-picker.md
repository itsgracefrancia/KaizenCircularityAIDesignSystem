---
lead: A field for one time. Type any time, or pick one from a menu of times 15 minutes apart.
---
# Examples

## Placeholder

A sample time in the placeholder colour.

```example Placeholder
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
```

## Filled

```example Filled
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
```

## Focused

```example Focused
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
```

## Disabled

```example Disabled
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
```

## Invalid

A 2 px red border and a message that says how to fix it.

```example Invalid
<span class="ds-field"><span class="ds-field__label">Start time <b>*</b></span><span class="ds-input is-invalid"><span>9.30</span><i class="i ds-input__after" data-i="schedule"></i></span><span class="ds-field__msg is-invalid">Enter a time as 02:30PM</span></span>
```

## Compact

31 high, for tables. Every state works at this size.

```example Compact
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input ds-input--compact"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input ds-input--compact"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input ds-input--compact is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input ds-input--compact is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time <b>*</b></span><span class="ds-input ds-input--compact is-invalid"><span>9.30</span><i class="i ds-input__after" data-i="schedule"></i></span><span class="ds-field__msg is-invalid">Enter a time as 02:30PM</span></span>
```

## Open

A Dropdown menu at the field's width, 6 below it, or 6 above it when there isn't room below. The chosen time, or the next one after now, is selected and scrolled into view.

```example Menu open
<div style="display:flex;flex-direction:column;gap:6px;width:220px">
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<div class="ds-menu ds-menu--scroll" style="width:220px">
  <div class="ds-menu__row">08:45AM</div>
  <div class="ds-menu__row">09:00AM</div>
  <div class="ds-menu__row">09:15AM</div>
  <div class="ds-menu__row is-selected">09:30AM<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">09:45AM</div>
  <div class="ds-menu__row">10:00AM</div>
  <div class="ds-menu__row">10:15AM</div>
</div>
</div>
```

# Specs

## Field

A [Text field](#/components/text-field) with an icon after the value.

| Part | Value |
|---|---|
| Height | 39; Compact 31, on both platforms. With its label, 64 (56 Compact) on the tablet and 63 (55) on the desktop |
| Value | 02:30PM: two-digit hour, no space before AM or PM; `Body` |
| Placeholder | A sample time, `text/placeholder` |
| Icon after | `schedule`, Default 19 (Small 16 when Compact), `icon/default` |
| States | Placeholder, Filled, Focused, Disabled, Invalid |

## Menu

| Part | Value |
|---|---|
| Menu | A [Dropdown menu](#/components/dropdown-menu) at the field's width, 6 below it, or 6 above it when there isn't room below, with no scrim |
| Items | Default items, one per 15 minutes |
| Height | About six items on view; the rest scroll |
| Selected | The chosen time, with a check |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid |
| Spacing | Default (default), Compact |
| Label, Show label, Required | As in the [Text field](#/components/text-field) |
| Value, Placeholder | “09:30AM” and “12:00PM” by default |
| Show message, Message | Off by default |

# Usage

:::decision 4 Dec 2026
The Time picker opens a menu of times 15 minutes apart, and any time can also be typed.
:::

## Usage

- Use a Time picker for one time of day. With a date, use the [Date time picker](#/components/date-time-picker).
- The menu is a shortcut, not a limit: 09:10AM can be typed.
- Check a typed time when the field loses focus, and say how to fix it on the field.

:::do
<span class="ds-input" style="width:140px"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span>
---
Show a time as 09:30AM.
:::
:::dont
<span class="ds-input" style="width:140px"><span>9.30 am</span><i class="i ds-input__after" data-i="schedule"></i></span>
---
Don't use another time format.
:::

## Accessibility

- **Keyboard:** Tab moves to the field, where any time can be typed. Down opens the menu; Up and Down move through the times, Enter picks one and Escape closes the menu.
- **Screen reader:** a combobox (`role="combobox"`, `aria-expanded`) with a listbox of times; the chosen time is `aria-selected`. Give the format as a description, such as "02:30PM", and link the message with `aria-describedby`.
- **Contrast:** the value, label, icon and menu times meet the minimum. Known issues, as in [Text field](#/components/text-field): the placeholder is 3.5:1 in light mode; the border is 1.3:1 and the focus and error borders about 2:1 in both modes, under the 3:1 controls need. The check on the chosen time is 3.1:1 on its fill in light mode, just over the 3:1 icons need.

## Content guidelines

- The label names the time: Start time, Ends.
- An error says how to fix it: “Enter a time as 02:30PM”.

## Related

- [Date time picker](#/components/date-time-picker)
- [Date picker](#/components/date-picker)
- [Dropdown menu](#/components/dropdown-menu)
- [Copy and content](#/foundations/content)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | The menu opens 6 above the field when there isn't room below, as every menu does. Desktop values: 39 and 31 high on both platforms; with its label, 63 (55 Compact) on the desktop and 64 (56) on the tablet. Its properties are now the Date picker's: Label, Show label, Required, Value, Placeholder, Show message, Message |
| 14 Dec 2026 | Fields take the shared padding: 0/16, and 0/10 with a 6 gap and a 16 icon when Compact. The menu opens 6 below (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: each state as its own example, Compact, Properties and Accessibility |
| 4 Dec 2026 | First version |
