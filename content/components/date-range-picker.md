---
lead: Picks a date range: a preset such as Last 30 days, or a start and an end date, in one field.
---
# Examples

## Placeholder

```example Placeholder
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range"><i class="i" data-i="calendar_month"></i><span class="ph">Preset</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span class="ph">Start</span><span class="ph">→</span><span class="ph">End</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Filled

The preset's name and short form, then the dates it covers.

```example Filled
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Focused

While one of its menus is open.

```example Focused
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range is-focused"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Invalid

```example Invalid
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range is-invalid"><i class="i" data-i="calendar_month"></i><span>12/04/26</span><span>→</span><span>11/05/26</span><i class="i ds-input__after" data-i="expand_more"></i></span><span class="ds-field__msg is-invalid">The end date is before the start date.</span></label>
```

## Disabled

```example Disabled
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range is-disabled"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Inactive

```example Inactive
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range is-inactive"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Required

```example Required
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period <b>*</b></span><span class="ds-input ds-input--range"><i class="i" data-i="calendar_month"></i><span class="ph">Preset</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span class="ph">Start</span><span class="ph">→</span><span class="ph">End</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## With a message

```example With a message
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span><span class="ds-field__msg">Totals cover whole days.</span></label>
```

## Compact

31 high, for toolbars and tables.

```example Compact
<span class="ds-input ds-input--range ds-input--compact"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span>
```

## Dates only

Turn the preset off when only exact dates make sense.

```example Dates only
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range"><i class="i" data-i="calendar_month"></i><span>11/09/26</span><span>→</span><span>12/01/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Preset menu

Opens from the preset, 6 below the field, or 6 above it when there isn't room below. Each row has a short form and a name; Custom range opens the calendar.

```example Preset menu
<span class="ds-anchor">
<label class="ds-field" style="width:373px;max-width:100%"><span class="ds-field__label">Period</span><span class="ds-input ds-input--range is-focused"><i class="i" data-i="calendar_month"></i><span>Last 30 days (30D)</span><i class="i" data-i="expand_more"></i><span class="ds-input__divider"></span><span>11/05/26</span><span>→</span><span>12/04/26</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
<div class="ds-menu" style="width:280px">
<div class="ds-menu__group">Recent</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">7D</span><span class="ds-menu__fill">Last 7 days</span></div>
<div class="ds-menu__row ds-menu__row--control is-selected"><span class="ds-menu__aside" style="width:56px;font-weight:600;color:var(--text-primary)">30D</span><span class="ds-menu__fill">Last 30 days</span><i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">90D</span><span class="ds-menu__fill">Last 90 days</span></div>
<div class="ds-menu__group" style="padding-top:10px">Calendar</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">MTD</span><span class="ds-menu__fill">Month to date</span></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">QTD</span><span class="ds-menu__fill">Quarter to date</span></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">YTD</span><span class="ds-menu__fill">Year to date</span></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">LYTD</span><span class="ds-menu__fill">Last year to date</span></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px">LY</span><span class="ds-menu__fill">Last year</span></div>
<div class="ds-menu__foot" style="padding:6px 0 0"></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-menu__aside" style="width:56px"></span><span class="ds-menu__fill">Custom range</span></div>
</div>
</span>
```

## Range calendar

Opens from the dates, or from Custom range, 6 below the field, or 6 above it when there isn't room below. Tap a start day, then an end day; Apply sets the range.

```example Range calendar {block}
<div class="ds-calendar ds-calendar--range">
<div class="ds-calendar__months">
<div class="ds-calendar__month"><div class="ds-calendar__head"><i class="i" data-i="chevron_left"></i><span>November 2026</span><span class="ds-calendar__spacer"></span></div>
<div class="ds-calendar__grid">
<span class="ds-calendar__wd">Su</span><span class="ds-calendar__wd">Mo</span><span class="ds-calendar__wd">Tu</span><span class="ds-calendar__wd">We</span><span class="ds-calendar__wd">Th</span><span class="ds-calendar__wd">Fr</span><span class="ds-calendar__wd">Sa</span>
<span class="ds-calendar__day">1</span><span class="ds-calendar__day">2</span><span class="ds-calendar__day">3</span><span class="ds-calendar__day">4</span><span class="ds-calendar__day">5</span><span class="ds-calendar__day">6</span><span class="ds-calendar__day">7</span>
<span class="ds-calendar__day">8</span><span class="ds-calendar__day is-range-start">9</span><span class="ds-calendar__day is-in-range">10</span><span class="ds-calendar__day is-in-range">11</span><span class="ds-calendar__day is-in-range">12</span><span class="ds-calendar__day is-in-range">13</span><span class="ds-calendar__day is-in-range">14</span>
<span class="ds-calendar__day is-in-range">15</span><span class="ds-calendar__day is-in-range">16</span><span class="ds-calendar__day is-in-range">17</span><span class="ds-calendar__day is-in-range">18</span><span class="ds-calendar__day is-in-range">19</span><span class="ds-calendar__day is-in-range">20</span><span class="ds-calendar__day is-in-range">21</span>
<span class="ds-calendar__day is-in-range">22</span><span class="ds-calendar__day is-in-range">23</span><span class="ds-calendar__day is-in-range">24</span><span class="ds-calendar__day is-in-range">25</span><span class="ds-calendar__day is-in-range">26</span><span class="ds-calendar__day is-in-range">27</span><span class="ds-calendar__day is-in-range">28</span>
<span class="ds-calendar__day is-in-range">29</span><span class="ds-calendar__day is-in-range">30</span><span></span><span></span><span></span><span></span><span></span>
</div></div>
<div class="ds-calendar__month"><div class="ds-calendar__head"><span class="ds-calendar__spacer"></span><span>December 2026</span><i class="i" data-i="chevron_right"></i></div>
<div class="ds-calendar__grid">
<span class="ds-calendar__wd">Su</span><span class="ds-calendar__wd">Mo</span><span class="ds-calendar__wd">Tu</span><span class="ds-calendar__wd">We</span><span class="ds-calendar__wd">Th</span><span class="ds-calendar__wd">Fr</span><span class="ds-calendar__wd">Sa</span>
<span></span><span></span><span class="ds-calendar__day is-range-end">1</span><span class="ds-calendar__day">2</span><span class="ds-calendar__day">3</span><span class="ds-calendar__day is-today">4</span><span class="ds-calendar__day is-disabled">5</span>
<span class="ds-calendar__day is-disabled">6</span><span class="ds-calendar__day is-disabled">7</span><span class="ds-calendar__day is-disabled">8</span><span class="ds-calendar__day is-disabled">9</span><span class="ds-calendar__day is-disabled">10</span><span class="ds-calendar__day is-disabled">11</span><span class="ds-calendar__day is-disabled">12</span>
<span class="ds-calendar__day is-disabled">13</span><span class="ds-calendar__day is-disabled">14</span><span class="ds-calendar__day is-disabled">15</span><span class="ds-calendar__day is-disabled">16</span><span class="ds-calendar__day is-disabled">17</span><span class="ds-calendar__day is-disabled">18</span><span class="ds-calendar__day is-disabled">19</span>
<span class="ds-calendar__day is-disabled">20</span><span class="ds-calendar__day is-disabled">21</span><span class="ds-calendar__day is-disabled">22</span><span class="ds-calendar__day is-disabled">23</span><span class="ds-calendar__day is-disabled">24</span><span class="ds-calendar__day is-disabled">25</span><span class="ds-calendar__day is-disabled">26</span>
<span class="ds-calendar__day is-disabled">27</span><span class="ds-calendar__day is-disabled">28</span><span class="ds-calendar__day is-disabled">29</span><span class="ds-calendar__day is-disabled">30</span><span class="ds-calendar__day is-disabled">31</span><span></span><span></span>
</div></div>
</div>
<div class="ds-calendar__foot"><span class="ds-calendar__summary"><b>11/09/26</b>→<b>12/01/26</b>· 23 days</span><span class="ds-calendar__actions"><span class="ds-btn">Cancel</span><span class="ds-btn ds-btn--primary">Apply</span></span></div>
</div>
```

# Specs

## Anatomy

```tree
Label row       Field label; a red * when required
Field           39 high (Default): padding 0/16, gap 10; 373 wide in the library
                31 high (Compact): padding 0/10, gap 6
                background/input, 1 px border/default, radius 5
  Icon          calendar_month, 19 (16 Compact)
  Preset        optional: the name and short form, Body; then expand_more
  Divider       1 px, full height, border/default
  Dates         start → end, Body (MM/DD/YY); then expand_more
Message         optional, Body, text/secondary
```

## Preset menu

| Part | Value |
|---|---|
| Menu | 280 wide, a [Dropdown menu](#/components/dropdown-menu) surface, 6 below the field, or 6 above it when there isn't room below |
| Groups | Recent: Last 7 days (7D), Last 30 days (30D), Last 90 days (90D). Calendar: Month to date (MTD), Quarter to date (QTD), Year to date (YTD), Last year to date (LYTD), Last year (LY). Then Custom range |
| Row | A code and name item: the short form in a 56 column (`text/secondary`), the name; the current preset is selected |

## Range calendar

Two months of [Calendar](#/components/calendar) days with a footer: the range and its length, then Cancel and Apply. See the Calendar for the day states.

## States

The same as the [Select](#/components/select): Placeholder, Filled, Focused, Disabled, Invalid and Inactive. The divider follows the border: `border/input-disabled` when Disabled, `border/subtle` when Inactive.

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid, Inactive |
| Spacing | Default, Compact |
| Preset, Show preset | The preset's name; shown by default |
| Start date, End date | MM/DD/YY |
| Label, Show label, Required | Label shown by default |
| Show message, Message | Off by default |

# Usage

## Usage

- Use the Date range picker to filter or report over a period. Offer presets for the periods people use most.
- Show the dates a preset covers, so people can check them.
- Days after today can't be picked when the data stops at today.
- For one date, use the [Date picker](#/components/date-picker).

## Accessibility

- **Keyboard:** Tab moves to the preset, then to the dates. Enter or Space opens the menu or the calendar. In the calendar, the arrow keys move by day, Page Up and Page Down by month, Enter picks the start and then the end, and Escape closes it without a change.
- **Screen reader:** name each part with its value: "Preset, Last 30 days" and "Dates, November 5 to December 4, 2026". Days are buttons named by their full date, in a grid; the range's length in the footer is announced when it changes.
- **Contrast:** dates, names and codes meet 4.5:1. Known issues: weekday labels are 2.1:1 in light mode and 2.7:1 in dark; a start or end day's number is 3.5:1 on its fill; the field's border is 1.3:1 in light mode.

## Content guidelines

- Dates as MM/DD/YY, with an arrow between start and end.
- Preset names say the period in words, with the short form after: Last 30 days (30D).

## Related

- [Calendar](#/components/calendar), [Date picker](#/components/date-picker), [Dropdown menu](#/components/dropdown-menu)
- [Filter bar and search](#/patterns/filter-bar)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Property names in sentence case: Show preset, Start date, End date, Show label, Show message |
| 18 Dec 2026 | The preset menu and the range calendar open 6 below the field, or 6 above it when there isn't room below, as menus do |
| 14 Dec 2026 | Padding 0/16 (was 0/15); Compact 0/10, with a 6 gap and 16 icons. The menu opens 6 below (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state, the preset menu and the range calendar; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Date Range |
