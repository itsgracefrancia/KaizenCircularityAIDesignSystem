---
lead: A field for one date. Type it, or pick it from a one-month calendar.
---
# Examples

## States

```example States
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input is-focused"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date <b>*</b></span><span class="ds-input is-invalid"><span>12/38/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-field__msg is-invalid">Enter a date as MM/DD/YY</span></span>
```

## Open

The calendar opens 5 below the field on the chosen date's month, or on today's. Picking a day sets the date and closes it.

```example Calendar open
<div style="display:flex;flex-direction:column;gap:5px">
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input is-focused"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<div class="ds-calendar">
  <div class="ds-calendar__head"><i class="i" data-i="chevron_left"></i><span>December 2026</span><i class="i" data-i="chevron_right"></i></div>
  <div class="ds-calendar__grid">
    <span class="ds-calendar__wd">Su</span><span class="ds-calendar__wd">Mo</span><span class="ds-calendar__wd">Tu</span><span class="ds-calendar__wd">We</span><span class="ds-calendar__wd">Th</span><span class="ds-calendar__wd">Fr</span><span class="ds-calendar__wd">Sa</span>
    <span></span><span></span><span class="ds-calendar__day">1</span><span class="ds-calendar__day">2</span><span class="ds-calendar__day">3</span><span class="ds-calendar__day is-today">4</span><span class="ds-calendar__day">5</span>
    <span class="ds-calendar__day">6</span><span class="ds-calendar__day">7</span><span class="ds-calendar__day">8</span><span class="ds-calendar__day">9</span><span class="ds-calendar__day">10</span><span class="ds-calendar__day">11</span><span class="ds-calendar__day">12</span>
    <span class="ds-calendar__day">13</span><span class="ds-calendar__day">14</span><span class="ds-calendar__day">15</span><span class="ds-calendar__day">16</span><span class="ds-calendar__day">17</span><span class="ds-calendar__day is-selected">18</span><span class="ds-calendar__day">19</span>
    <span class="ds-calendar__day">20</span><span class="ds-calendar__day">21</span><span class="ds-calendar__day">22</span><span class="ds-calendar__day">23</span><span class="ds-calendar__day">24</span><span class="ds-calendar__day">25</span><span class="ds-calendar__day">26</span>
    <span class="ds-calendar__day">27</span><span class="ds-calendar__day">28</span><span class="ds-calendar__day">29</span><span class="ds-calendar__day">30</span><span class="ds-calendar__day">31</span><span></span><span></span>
  </div>
</div>
</div>
```

## Compact

```example Compact
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input ds-input--compact"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

# Specs

## Field

A [Text field](#/components/text-field) with an icon after the value; its label, required mark and message work the same way.

| Part | Value |
|---|---|
| Height | 39; Compact 31 |
| Padding | 0/15, radius 5 |
| Value | MM/DD/YY, `body/default` |
| Placeholder | A sample date, `text/placeholder` |
| Icon after | `calendar_month`, Default 19, `icon/default` |
| States | Placeholder, Filled, Focused, Disabled, Invalid |

## Calendar

| Part | Value |
|---|---|
| Container | `surface/overlay-form`, 1 px `border/default`, radius 5, `elevation/floating`, padding 15 |
| Position | 5 below the field, with no scrim |
| Header | 31 high: previous month, the month and year in `heading/h3`, next month |
| Weekdays | Su to Sa, 20 high, `body/small`, `text/tertiary` |
| Day | 39 × 39, `body/default` |
| Today | Outlined, `body/strong` |
| Selected | `accent/primary` fill, `body/strong`, `text/on-color` |
| Disabled | `text/disabled`; can't be picked |

# Usage

:::decision 4 Dec 2026
Three pickers for dates and times: Date picker, Time picker and Date time picker. The Date picker opens one month; picking a day sets it and closes the calendar, so there's no footer.
:::

## Usage

- Use a Date picker for one date. For a date and a time, use the [Date time picker](#/components/date-time-picker); for a range, the [Date range picker](#/components/date-range-picker).
- The date can be typed or picked. The calendar is a shortcut, not the only way in.
- Disable days that can't be chosen, such as dates in the past for a due date.
- Check a typed date when the field loses focus, and say how to fix it on the field.

:::do
<span class="ds-input" style="width:170px"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span>
---
Show dates as MM/DD/YY.
:::
:::dont
<span class="ds-input" style="width:170px"><span>December 18th, 2026</span><i class="i ds-input__after" data-i="calendar_month"></i></span>
---
Don't spell a date out in a field.
:::

## Content guidelines

- The label names the date: Due date, Starts, Ends.
- An error says how to fix it: “Enter a date as MM/DD/YY”.
- Dates follow [Copy and content](#/foundations/content).

## Related

- [Date time picker](#/components/date-time-picker)
- [Time picker](#/components/time-picker)
- [Date range picker](#/components/date-range-picker)
- [Calendar](#/components/calendar)
- [Text field](#/components/text-field)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | First version, with the one-month Calendar |
