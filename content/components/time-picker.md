---
lead: A field for one time. Type any time, or pick one from a menu of times 15 minutes apart.
---
# Examples

## States

```example States
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input"><span class="ph">12:00PM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input is-focused"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time</span><span class="ds-input is-disabled"><span>09:30AM</span><i class="i ds-input__after" data-i="schedule"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Start time <b>*</b></span><span class="ds-input is-invalid"><span>9.30</span><i class="i ds-input__after" data-i="schedule"></i></span><span class="ds-field__msg is-invalid">Enter a time as 02:30PM</span></span>
```

## Open

A Dropdown menu at the field's width, 5 below it. The chosen time, or the next one after now, is selected and scrolled into view.

```example Menu open
<div style="display:flex;flex-direction:column;gap:5px;width:220px">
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
| Height | 39; Compact 31 |
| Value | 02:30PM: two-digit hour, no space before AM or PM; `body/default` |
| Placeholder | A sample time, `text/placeholder` |
| Icon after | `schedule`, Default 19, `icon/default` |
| States | Placeholder, Filled, Focused, Disabled, Invalid |

## Menu

| Part | Value |
|---|---|
| Menu | A [Dropdown menu](#/components/dropdown-menu) at the field's width, 5 below it, with no scrim |
| Items | Default items, one per 15 minutes |
| Height | About six items on view; the rest scroll |
| Selected | The chosen time, with a check |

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
| 4 Dec 2026 | First version |
