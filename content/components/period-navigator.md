---
lead: Steps a view through time: Today, the previous and next period, and the period shown, which opens the Calendar.
---
# Examples

## Period navigator

Today, Previous, the period shown and Next, 10 apart.

```example Period navigator
<div class="ds-period-nav"><button class="ds-btn">Today</button><button class="ds-btn ds-btn--icon" aria-label="Previous week"><i class="i" data-i="chevron_left"></i></button><button class="ds-period-nav__period" aria-haspopup="dialog">Jan 11–17, 2027<i class="i" data-i="expand_more"></i></button><button class="ds-btn ds-btn--icon" aria-label="Next week"><i class="i" data-i="chevron_right"></i></button></div>
```

## Compact

31 high, the Compact button's height.

```example Compact
<div class="ds-period-nav"><button class="ds-btn ds-btn--compact">Today</button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous week"><i class="i" data-i="chevron_left"></i></button><button class="ds-period-nav__period" aria-haspopup="dialog">Jan 11–17, 2027<i class="i" data-i="expand_more"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next week"><i class="i" data-i="chevron_right"></i></button></div>
```

## Without Today

Today can be turned off, as in a month plan's navigator.

```example Without Today
<div class="ds-period-nav"><button class="ds-btn ds-btn--icon" aria-label="Previous month"><i class="i" data-i="chevron_left"></i></button><button class="ds-period-nav__period" aria-haspopup="dialog">December 2026<i class="i" data-i="expand_more"></i></button><button class="ds-btn ds-btn--icon" aria-label="Next month"><i class="i" data-i="chevron_right"></i></button></div>
```

## With the zoom

When the view can change its span, a zoom [Segmented control](#/components/segmented-control) follows, 20 after it.

```example With the zoom {block}
<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap"><div class="ds-period-nav"><button class="ds-btn">Today</button><button class="ds-btn ds-btn--icon" aria-label="Previous week"><i class="i" data-i="chevron_left"></i></button><button class="ds-period-nav__period" aria-haspopup="dialog">Jan 11–17, 2027<i class="i" data-i="expand_more"></i></button><button class="ds-btn ds-btn--icon" aria-label="Next week"><i class="i" data-i="chevron_right"></i></button></div><span class="ds-segmented" role="radiogroup" aria-label="Zoom"><span class="ds-segment" role="radio" aria-checked="false">Day</span><span class="ds-segment" role="radio" aria-checked="false">3 days</span><span class="ds-segment is-selected" role="radio" aria-checked="true">Week</span><span class="ds-segment" role="radio" aria-checked="false">Month</span><span class="ds-segment" role="radio" aria-checked="false">Year</span></span></div>
```

## Picking a period

The period opens the [Calendar](#/components/calendar), 6 below it or 6 above it when there isn't room below, to pick another period of the same span: a week in the week view.

```example Picking a period {block}
<div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px">
<div class="ds-period-nav"><button class="ds-btn">Today</button><button class="ds-btn ds-btn--icon" aria-label="Previous week"><i class="i" data-i="chevron_left"></i></button><button class="ds-period-nav__period" aria-haspopup="dialog" aria-expanded="true">Jan 11–17, 2027<i class="i" data-i="expand_more"></i></button><button class="ds-btn ds-btn--icon" aria-label="Next week"><i class="i" data-i="chevron_right"></i></button></div>
<div class="ds-period-nav__popover">
<div class="ds-calendar">
<div class="ds-calendar__head"><i class="i" data-i="chevron_left"></i><span>January 2027</span><i class="i" data-i="chevron_right"></i></div>
<div class="ds-calendar__grid ds-calendar__grid--week">
<span class="ds-calendar__wd">Wk</span><span class="ds-calendar__wd">Mo</span><span class="ds-calendar__wd">Tu</span><span class="ds-calendar__wd">We</span><span class="ds-calendar__wd">Th</span><span class="ds-calendar__wd">Fr</span><span class="ds-calendar__wd">Sa</span><span class="ds-calendar__wd">Su</span>
<span class="ds-calendar__wk">53</span><span></span><span></span><span></span><span></span><span class="ds-calendar__day">1</span><span class="ds-calendar__day">2</span><span class="ds-calendar__day">3</span>
<span class="ds-calendar__wk">1</span><span class="ds-calendar__day">4</span><span class="ds-calendar__day">5</span><span class="ds-calendar__day">6</span><span class="ds-calendar__day">7</span><span class="ds-calendar__day">8</span><span class="ds-calendar__day">9</span><span class="ds-calendar__day">10</span>
<span class="ds-calendar__wk">2</span><span class="ds-calendar__day is-range-start">11</span><span class="ds-calendar__day is-in-range">12</span><span class="ds-calendar__day is-in-range">13</span><span class="ds-calendar__day is-in-range">14</span><span class="ds-calendar__day is-in-range">15</span><span class="ds-calendar__day is-in-range">16</span><span class="ds-calendar__day is-range-end">17</span>
<span class="ds-calendar__wk">3</span><span class="ds-calendar__day">18</span><span class="ds-calendar__day">19</span><span class="ds-calendar__day">20</span><span class="ds-calendar__day">21</span><span class="ds-calendar__day">22</span><span class="ds-calendar__day">23</span><span class="ds-calendar__day">24</span>
<span class="ds-calendar__wk">4</span><span class="ds-calendar__day">25</span><span class="ds-calendar__day">26</span><span class="ds-calendar__day">27</span><span class="ds-calendar__day">28</span><span class="ds-calendar__day">29</span><span class="ds-calendar__day">30</span><span class="ds-calendar__day">31</span>
</div>
</div>
</div>
</div>
```

# Specs

## Anatomy

```tree
Period navigator   hugs its parts, 10 apart (space/control-gap); Default 39 or Compact 31 high
├ Today            a Default button; optional (Show today)
├ Previous         an icon-only Default button with chevron_left
├ Period           the period shown in Heading, text/primary, with expand_more (Small, 16, icon/default) 4 after it
│                  a button that opens the Calendar
└ Next             an icon-only Default button with chevron_right
```

## Properties

| Property | Values |
|---|---|
| Spacing | Default (default), Compact |
| Show today | True (default), False |
| Period | Text: the period shown, such as Jan 11–17, 2027 or December 2026 |

# Usage

## Usage

- Use it above a view that shows one period at a time, such as a day, a few days, a week, a month or a year.
- Write the period as the view shows it: Jan 11–17, 2027 for a week, December 2026 for a month.
- When the view can change its span, put a zoom [Segmented control](#/components/segmented-control) 20 after it.
- Give it the height of the buttons beside it: Default or Compact.
- Today can be turned off, as in a month plan's navigator.

## Accessibility

- **Keyboard:** Tab moves through Today, Previous, the period and Next; Enter or Space activates each.
- **Screen reader:** name the arrows by the step they take, such as “Previous week” and “Next week”. The period is a button that opens a dialog (`aria-haspopup="dialog"`, with `aria-expanded` while the Calendar is open). Announce the new period after each step, with a polite live region.
- **Contrast:** the period is 17.2:1 in light mode and 17.6:1 on the dark page (14.4:1 on a dark card); `expand_more` is 5.3:1 and 6.1:1 (5.0:1 on a dark card). For the buttons, see [Button](#/components/button).

## Related

- [Calendar](#/components/calendar)
- [Date picker](#/components/date-picker)
- [Segmented control](#/components/segmented-control)
- [Button](#/components/button)
- [Timeline](#/components/timeline)

# Changelog

| Date | Change |
|---|---|
| 17 Dec 2026 | The Calendar opens 6 above the period when there isn't room below, as menus do |
| 15 Dec 2026 | New, for the tablet and the desktop: Today, Previous, the period (it opens the Calendar) and Next, at the Default or Compact button height |
