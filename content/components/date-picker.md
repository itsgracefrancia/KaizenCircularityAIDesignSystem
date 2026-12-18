---
lead: A field for one date, typed or picked from a one-month calendar. It can also hold a week or a month.
---
# Examples

## Placeholder

A sample date in the placeholder colour.

```example Placeholder
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## Filled

```example Filled
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## A week

Picked from the calendar, a week reads in words. {{decision:14 Dec 2026}}

```example A week
<span class="ds-field"><span class="ds-field__label">Week</span><span class="ds-input"><span>Jan 11–17, 2027</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## A month

```example A month
<span class="ds-field"><span class="ds-field__label">Month</span><span class="ds-input"><span>January 2027</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## Focused

```example Focused
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input is-focused"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## Disabled

```example Disabled
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
```

## Invalid

A 2 px red border and a message that says how to fix it.

```example Invalid
<span class="ds-field"><span class="ds-field__label">Due date <b>*</b></span><span class="ds-input is-invalid"><span>12/38/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-field__msg is-invalid">Enter a date as MM/DD/YY</span></span>
```

## Open

The calendar opens 6 below the field, or 6 above it when there isn't room below, showing the chosen date's month or today's. Picking a day sets the date and closes it.

```example Calendar open
<div style="display:flex;flex-direction:column;gap:6px">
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

31 high, with padding 0/10, a 6 gap and a 16 icon. Every state works at this size.

```example Compact
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input ds-input--compact"><span class="ph">01/01/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input ds-input--compact"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input ds-input--compact is-focused"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date</span><span class="ds-input ds-input--compact is-disabled"><span>12/18/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
<span class="ds-field"><span class="ds-field__label">Due date <b>*</b></span><span class="ds-input ds-input--compact is-invalid"><span>12/38/26</span><i class="i ds-input__after" data-i="calendar_month"></i></span><span class="ds-field__msg is-invalid">Enter a date as MM/DD/YY</span></span>
```

# Specs

## Field

A [Text field](#/components/text-field) with an icon after the value; its label, required mark and message work the same way.

| Part | Value |
|---|---|
| Height | 39; Compact 31 |
| Padding | 0/16, gap 10; Compact 0/10, gap 6. Radius 5 |
| Value | MM/DD/YY; a week as Jan 11–17, 2027; a month as January 2027. `Body` |
| Placeholder | A sample date, `text/placeholder` |
| Icon after | `calendar_month`, Default 19 (Small 16 when Compact), `icon/default` |
| States | Placeholder, Filled, Focused, Disabled, Invalid |

## Calendar

| Part | Value |
|---|---|
| Container | `background/panel`, 1 px `border/default`, radius 5, `elevation/floating`, padding 16 |
| Position | 6 below the field, with no scrim; 6 above it when there isn't room below |
| Header | 31 high: previous month, the month and year in `Subheading`, next month |
| Weekdays | Su to Sa, 20 high, `Label`, `text/tertiary` |
| Day | 39 × 39, `Body` |
| Today | Outlined, `Body strong` |
| Selected | `background/accent` fill, `Body strong`, `text/on-bold` |
| Disabled | `text/disabled`; can't be picked |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid |
| Spacing | Default (default), Compact |
| Label, Show label, Required | As in the [Text field](#/components/text-field) |
| Value, Placeholder | “12/18/26” and “01/01/26” by default; a week or a month goes in Value |
| Show message, Message | Off by default |

# Usage

:::decision 14 Dec 2026
A Date picker can hold a week or a month, picked from the calendar. They read in words, since they aren't typed: Jan 11–17, 2027 and January 2027. One date stays MM/DD/YY.
:::

:::decision 4 Dec 2026
Three pickers for dates and times: Date picker, Time picker and Date time picker. The Date picker opens one month; picking a day sets it and closes the calendar, so there's no footer.
:::

## Usage

- Use a Date picker for one date. For a date and a time, use the [Date time picker](#/components/date-time-picker); for a range, the [Date range picker](#/components/date-range-picker).
- The date can be typed or picked. The calendar is a shortcut, not the only way in.
- A week or a month is picked from the calendar, and the field shows it in words.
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
Don't spell a single date out in a field.
:::

## Accessibility

- **Keyboard:** Tab moves to the field, where the date can be typed. Down opens the calendar; the arrow keys move by day, Enter picks the day and Escape closes the calendar, returning focus to the field. See [Calendar](#/components/calendar).
- **Screen reader:** the label names the field. Give the format as a description, such as "MM/DD/YY", since the placeholder goes once a date is typed. Link the message with `aria-describedby`, and set `aria-invalid` when it's Invalid.
- **Contrast:** the value, label and calendar icon meet the minimum. Known issues, as in [Text field](#/components/text-field): the placeholder is 3.5:1 in light mode; the border is 1.3:1 and the focus and error borders about 2:1 in both modes, under the 3:1 controls need. The calendar's issues are on its page.

## Content guidelines

- The label names the date: Due date, Starts, Ends.
- An error says how to fix it: “Enter a date as MM/DD/YY”.
- A week reads Jan 11–17, 2027; a month, January 2027.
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
| 18 Dec 2026 | The calendar opens 6 above the field when there isn't room below, as menus do; the calendar's padding is 16 (was 15), on the even scale |
| 14 Dec 2026 | A week or a month as the value, in words: Jan 11–17, 2027; January 2027. Padding 0/16 (was 0/15); Compact 0/10, with a 6 gap and a 16 icon. The calendar opens 6 below (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: each state as its own example, every state at Compact, Properties and Accessibility |
| 4 Dec 2026 | First version, with the one-month Calendar |
