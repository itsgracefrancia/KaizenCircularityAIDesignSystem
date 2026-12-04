---
lead: A month of days to pick from. The Date picker opens one month; the Date range picker opens two.
---
# Examples

## One month

For a single date. Today is outlined and the chosen day is filled. Picking a day closes it.

```example One month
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
```

## Two months

For a range, with a footer that shows the range and its length.

```example Two months {block}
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

## Day states

```example Day states
<div class="ds-day-states"><span><span class="ds-calendar__day">15</span>Default</span><span><span class="ds-calendar__day is-today">15</span>Today</span><span><span class="ds-calendar__day is-selected">15</span>Selected</span><span><span class="ds-calendar__day is-range-start">15</span>Range start</span><span><span class="ds-calendar__day is-in-range">15</span>In range</span><span><span class="ds-calendar__day is-range-end">15</span>Range end</span><span><span class="ds-calendar__day is-disabled">15</span>Disabled</span><span><span class="ds-calendar__day"></span>Empty</span></div>
```

## Days that can't be picked

Days after today are disabled when the data stops at today. In the two-month example, December 5 onward can't be picked.

```example Days that can't be picked
<div class="ds-calendar">
<div class="ds-calendar__head"><i class="i" data-i="chevron_left"></i><span>December 2026</span><i class="i" data-i="chevron_right"></i></div>
<div class="ds-calendar__grid">
<span class="ds-calendar__wd">Su</span><span class="ds-calendar__wd">Mo</span><span class="ds-calendar__wd">Tu</span><span class="ds-calendar__wd">We</span><span class="ds-calendar__wd">Th</span><span class="ds-calendar__wd">Fr</span><span class="ds-calendar__wd">Sa</span>
<span></span><span></span><span class="ds-calendar__day is-selected">1</span><span class="ds-calendar__day">2</span><span class="ds-calendar__day">3</span><span class="ds-calendar__day is-today">4</span><span class="ds-calendar__day is-disabled">5</span>
<span class="ds-calendar__day is-disabled">6</span><span class="ds-calendar__day is-disabled">7</span><span class="ds-calendar__day is-disabled">8</span><span class="ds-calendar__day is-disabled">9</span><span class="ds-calendar__day is-disabled">10</span><span class="ds-calendar__day is-disabled">11</span><span class="ds-calendar__day is-disabled">12</span>
<span class="ds-calendar__day is-disabled">13</span><span class="ds-calendar__day is-disabled">14</span><span class="ds-calendar__day is-disabled">15</span><span class="ds-calendar__day is-disabled">16</span><span class="ds-calendar__day is-disabled">17</span><span class="ds-calendar__day is-disabled">18</span><span class="ds-calendar__day is-disabled">19</span>
<span class="ds-calendar__day is-disabled">20</span><span class="ds-calendar__day is-disabled">21</span><span class="ds-calendar__day is-disabled">22</span><span class="ds-calendar__day is-disabled">23</span><span class="ds-calendar__day is-disabled">24</span><span class="ds-calendar__day is-disabled">25</span><span class="ds-calendar__day is-disabled">26</span>
<span class="ds-calendar__day is-disabled">27</span><span class="ds-calendar__day is-disabled">28</span><span class="ds-calendar__day is-disabled">29</span><span class="ds-calendar__day is-disabled">30</span><span class="ds-calendar__day is-disabled">31</span><span></span><span></span>
</div>
</div>
```

# Specs

## Anatomy

```tree
Calendar        surface/overlay-form, 1 px border/default, radius 5, elevation/floating
  One month     305 wide, padding 15; no footer
  Two months    608 wide; months padding 15, gap 30; then the footer
  Header        31 high: previous and next (31 × 31, radius 5), the month in heading/h3
     10
  Weekdays      20 high, body/small, text/tertiary, Sunday first
  Weeks         rows of 39 × 39 days
  Footer        two months only: padding 15, surface/footer, a 1 px border/default at the top
                the range (body/strong), its length (text/secondary), Cancel and Apply
```

## Day states

| State | Look |
|---|---|
| Default | `body/default`, `text/primary` |
| Today | 1 px `accent/primary` outline, `body/strong` |
| Selected | `accent/primary` fill, `text/on-color`, `body/strong` |
| In range | A full-width `accent/primary-surface` band |
| Range start, Range end | The Selected look over half a band toward the range |
| Disabled | `text/disabled` |
| Empty | No number: the days before and after the month |

Every day is 39 × 39 with radius 5, so each is a full touch target.

# Usage

## Usage

- The Calendar opens from a field. Don't put it on a page on its own.
- One month for a single date: picking a day sets it and closes the calendar. Two months for a range: Apply sets the range, Cancel leaves it as it was.
- Disable days that can't be picked rather than hiding them.

## Accessibility

- **Keyboard:** the arrow keys move by day, Page Up and Page Down by month, Home and End to the start and end of the week. Enter picks the day; Escape closes the calendar and returns focus to its field.
- **Screen reader:** use a grid of day buttons named by their full date, such as "Wednesday, December 18, 2026". Mark today with `aria-current="date"` and the chosen days with `aria-selected`. Name the previous and next buttons "Previous month" and "Next month".
- **Contrast:** day numbers meet 4.5:1. Known issues: weekday labels are 2.1:1 in light mode and 2.7:1 in dark; the selected day's number is 3.5:1 on its fill.

## Related

- [Date picker](#/components/date-picker), [Date range picker](#/components/date-range-picker), [Date time picker](#/components/date-time-picker)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: one month, two months, the day states and disabled days; specs, usage and accessibility. The month's title is now heading/h3 (13) |
| 4 Dec 2026 | New one-month Calendar for the Date picker, built from the Calendar day |
| 3 Dec 2026 | Renamed from Calendar Day |
