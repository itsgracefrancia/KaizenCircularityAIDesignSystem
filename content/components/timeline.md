---
lead: Shows what ran, runs and is planned over time: lanes under an hour axis with bars, delays, windows, markers and the current time; value lanes; and a day grid of outages.
---
# Examples

## Timeline

An axis, a lane per unit, bars for spans of time, markers for moments, the now line, and the past shaded. Alternate hours are shaded too, the axis included, and a line marks each hour under the axis.

```example Timeline {block}
<div>
<div class="ds-timeline" role="img" aria-label="Four lanes from 8AM to 4PM; the time is 10:15 AM. Unit A: batch 101 done at 9:30 AM, delivery A-101 done; batch 102 runs until 11:00 AM; batch 103 planned, with delivery A-103 at 12:45 PM; batch 104 later, with a window from 1:00 PM to 2:30 PM. Unit B: a stop from 8:00 AM to 8:45 AM, then batch 202 runs until 10:30 AM and is delayed until 11:15 AM; batch 203 planned. Unit C: batch 301 done at 9:15 AM, cleaning until 10:45 AM, batch 302 planned, maintenance from 1:30 PM to 3:30 PM. Unit A plan: the four batches as planned.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Unit</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--tall"><span class="ds-timeline__label">Unit A</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--done" style="left:calc(0% + 1px);width:calc(18.75% - 2px)">Batch 101</span><span class="ds-tl-bar ds-tl-bar--now" style="left:calc(18.75% + 1px);width:calc(18.75% - 2px)">Batch 102</span><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(40.625% + 1px);width:calc(18.75% - 2px)">Batch 103</span><span class="ds-tl-bar ds-tl-bar--later" style="left:calc(62.5% + 1px);width:calc(18.75% - 2px)">Batch 104</span><span class="ds-tl-marker ds-tl-marker--done" style="left:18.75%">A-101</span><span class="ds-tl-marker" style="left:59.375%">A-103</span><span class="ds-tl-window" style="left:calc(62.5% + 1px);width:calc(18.75% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit B</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--stop" style="left:calc(0% + 1px);width:calc(9.375% - 2px)">Stop</span><span class="ds-tl-bar ds-tl-bar--now ds-tl-bar--join-end" style="left:calc(9.375% + 1px);width:calc(21.875% - 2px)">Batch 202</span><span class="ds-tl-delay" style="left:calc(31.25% - 1px);width:9.375%">Delay</span><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(43.75% + 1px);width:calc(18.75% - 2px)">Batch 203</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit C</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--done" style="left:calc(0% + 1px);width:calc(15.625% - 2px)">Batch 301</span><span class="ds-tl-bar ds-tl-bar--downtime" style="left:calc(15.625% + 1px);width:calc(18.75% - 2px)">Cleaning</span><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(37.5% + 1px);width:calc(18.75% - 2px)">Batch 302</span><span class="ds-tl-bar ds-tl-bar--downtime" style="left:calc(68.75% + 1px);width:calc(25% - 2px)">Maintenance</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit A plan</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--plan" style="left:calc(0% + 1px);width:calc(15.625% - 2px)">Batch 101</span><span class="ds-tl-bar ds-tl-bar--plan" style="left:calc(15.625% + 1px);width:calc(18.75% - 2px)">Batch 102</span><span class="ds-tl-bar ds-tl-bar--plan" style="left:calc(37.5% + 1px);width:calc(18.75% - 2px)">Batch 103</span><span class="ds-tl-bar ds-tl-bar--plan" style="left:calc(59.375% + 1px);width:calc(18.75% - 2px)">Batch 104</span></span></div>
<span class="ds-timeline__shade" style="left:calc(var(--tl-x) + var(--tl-w) * 0.125);width:calc(var(--tl-w) * 0.125)"></span><span class="ds-timeline__shade" style="left:calc(var(--tl-x) + var(--tl-w) * 0.375);width:calc(var(--tl-w) * 0.125)"></span><span class="ds-timeline__shade" style="left:calc(var(--tl-x) + var(--tl-w) * 0.625);width:calc(var(--tl-w) * 0.125)"></span><span class="ds-timeline__shade" style="left:calc(var(--tl-x) + var(--tl-w) * 0.875);width:calc(var(--tl-w) * 0.125)"></span><span class="ds-timeline__shade ds-timeline__shade--past" style="left:calc(var(--tl-x) + var(--tl-w) * 0);width:calc(var(--tl-w) * 0.28125)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.125)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.25)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.375)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.5)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.625)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.75)"></span><span class="ds-tl-hourline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.875)"></span><span class="ds-tl-now" style="left:calc(var(--tl-x) + var(--tl-w) * 0.28125)"><span class="ds-tl-now__tag">10:15 AM</span><span class="ds-tl-now__line"></span></span>
</div><div class="ds-legend" style="margin-top:10px"><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-done)"></span>Done</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-now)"></span>Now</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-planned)"></span>Planned</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-downtime)"></span>Downtime</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-stop)"></span>Stop</span></div>
</div>
```

## Bars

A span of time on a lane, from its start to its end, with its name inside. A bar's state sets its colour.

### Done

What's done.

```example Done bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A done bar: Batch 101 from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Done</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--done" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Batch 101</span></span></div>
</div>
</div>
```

### Now

What runs now.

```example Now bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A now bar: Batch 102 from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Now</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--now" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Batch 102</span></span></div>
</div>
</div>
```

### Planned

What's planned next.

```example Planned bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A planned bar: Batch 103 from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Planned</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Batch 103</span></span></div>
</div>
</div>
```

### Later

Later orders in a schedule: Planned at 50 %.

```example Later bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A later bar: Batch 104 from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Later</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--later" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Batch 104</span></span></div>
</div>
</div>
```

### Reference plan

The plan to compare against: no fill and a dashed outline.

```example Reference plan bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A reference plan bar: Batch 101 from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Reference plan</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--plan" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Batch 101</span></span></div>
</div>
</div>
```

### Downtime

Planned downtime.

```example Downtime bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A downtime bar: Cleaning from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Downtime</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--downtime" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Cleaning</span></span></div>
</div>
</div>
```

### Stop

A stop.

```example Stop bar {block}
<div>
<div class="ds-timeline" role="img" aria-label="A stop bar: Stop from 8:30 AM to 11:30 AM">
<div class="ds-timeline__row"><span class="ds-timeline__label">Stop</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--stop" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)">Stop</span></span></div>
</div>
</div>
```

## Delay

A delay joins the end of its bar for as long as it lasts. The bar's end corners are square (Join: End) and so are the delay's start corners, so the two read as one. The delay's border takes its bar's colour, and its cause sits inside.

```example Delay {block}
<div class="ds-timeline" role="img" aria-label="Batch 202 runs from 8:30 AM to 10:30 AM and is delayed until 11:30 AM. Batch 203 is planned from 8:30 AM to 10:30 AM, with a late load delaying it until 11:30 AM.">
<div class="ds-timeline__row"><span class="ds-timeline__label">Now</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--now ds-tl-bar--join-end" style="left:calc(6.25% + 1px);width:calc(25% - 2px)">Batch 202</span><span class="ds-tl-delay" style="left:calc(31.25% - 1px);width:12.5%">Delay</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Planned</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--planned ds-tl-bar--join-end" style="left:calc(6.25% + 1px);width:calc(25% - 2px)">Batch 203</span><span class="ds-tl-delay" style="left:calc(31.25% - 1px);width:12.5%;--tl-join:var(--chart-planned)">Late load</span></span></div>
</div>
```

## Windows

A window, such as when something can be filled: a strip under the lane's bars, from the window's start to its end. Now or Planned.

```example Windows {block}
<div class="ds-timeline" role="img" aria-label="A now window from 8:30 AM to 11:30 AM under batch 102, and a planned window from 12:00 PM to 3:00 PM under batch 103.">
<div class="ds-timeline__row"><span class="ds-timeline__label">Now</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--now" style="left:calc(6.25% + 1px);width:calc(25% - 2px)">Batch 102</span><span class="ds-tl-window ds-tl-window--now" style="left:calc(6.25% + 1px);width:calc(37.5% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Planned</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(50% + 1px);width:calc(18.75% - 2px)">Batch 103</span><span class="ds-tl-window" style="left:calc(50% + 1px);width:calc(37.5% - 2px)"></span></span></div>
</div>
```

## Markers

A moment, such as a delivery: the triangle's point marks the time, and its label sits above. Done, Now or Planned.

```example Markers {block}
<div class="ds-timeline" role="img" aria-label="Three deliveries: A-101 done at 9:30 AM, A-102 now at 11:00 AM, A-103 planned at 12:45 PM.">
<div class="ds-timeline__row ds-timeline__row--tall"><span class="ds-timeline__label">Markers</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--done" style="left:calc(0% + 1px);width:calc(18.75% - 2px)">Batch 101</span><span class="ds-tl-bar ds-tl-bar--now" style="left:calc(18.75% + 1px);width:calc(18.75% - 2px)">Batch 102</span><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(40.625% + 1px);width:calc(18.75% - 2px)">Batch 103</span><span class="ds-tl-marker ds-tl-marker--done" style="left:18.75%">A-101</span><span class="ds-tl-marker ds-tl-marker--now" style="left:37.5%">A-102</span><span class="ds-tl-marker" style="left:59.375%">A-103</span></span></div>
</div>
```

## Now line

The current time. The tag shows Now or the time and sits in the middle of the axis; the line runs from it to the last lane. The past is shaded up to it.

```example Now line {block}
<div class="ds-timeline" role="img" aria-label="Unit A ran batch 101 until 10:15 AM, the current time, and batch 102 is planned until 12:00 PM.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Unit</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit A</span><span class="ds-timeline__track"><span class="ds-tl-bar ds-tl-bar--done" style="left:calc(0% + 1px);width:calc(28.125% - 2px)">Batch 101</span><span class="ds-tl-bar ds-tl-bar--planned" style="left:calc(28.125% + 1px);width:calc(21.875% - 2px)">Batch 102</span></span></div>
<span class="ds-timeline__shade ds-timeline__shade--past" style="left:calc(var(--tl-x) + var(--tl-w) * 0);width:calc(var(--tl-w) * 0.28125)"></span><span class="ds-tl-now" style="left:calc(var(--tl-x) + var(--tl-w) * 0.28125)"><span class="ds-tl-now__tag">10:15 AM</span><span class="ds-tl-now__line"></span></span>
</div>
```

## Value lane

A value over time inside a timeline: the line is solid up to now and dashed after it. Limits are dashed lines with their labels at the right; events are dots with their label at the lane's foot.

```example Value lane {block}
<div>
<div class="ds-timeline" role="img" aria-label="Level from 8AM to 4PM against a maximum, a minimum to start and a minimum. It rose to just under the minimum to start by 10:15 AM, the current time, and is forecast to reach it before 2 loads at 11:50 AM and again before 2 loads at 1:50 PM.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Value</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--value"><span class="ds-timeline__label">Level</span><span class="ds-timeline__track"><span class="ds-tl-threshold ds-tl-threshold--danger" style="top:18px"><span>Max</span></span><span class="ds-tl-threshold ds-tl-threshold--warning" style="top:44px"><span>Min to start</span></span><span class="ds-tl-threshold" style="top:70px"><span>Min</span></span><svg class="ds-tl-line" viewBox="0 0 800 96" preserveAspectRatio="none" aria-hidden="true"><polyline points="0.0,62.0 50.0,57.0 100.0,51.0 150.0,46.0 200.0,42.0 225.0,40.0" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke"/><polyline points="225.0,40.0 300.0,32.0 383.3,27.0 385.0,56.0 500.0,44.0 583.3,33.0 585.0,60.0 800.0,47.0" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-dasharray:6 4;stroke-linejoin:round;vector-effect:non-scaling-stroke"/></svg><span class="ds-tl-event" style="left:47.9167%;--ev-h:43px"><i></i>2 loads · 11:50 AM</span><span class="ds-tl-event" style="left:72.9167%;--ev-h:37px"><i></i>2 loads · 1:50 PM</span></span></div>
<span class="ds-tl-now" style="left:calc(var(--tl-x) + var(--tl-w) * 0.28125)"><span class="ds-tl-now__tag">10:15 AM</span><span class="ds-tl-now__line"></span></span>
</div><div class="ds-legend" style="margin-top:10px"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--line"></span>Actual</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--chart-category-1)"></span>Forecast</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--icon-danger)"></span>Max</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--icon-warning)"></span>Min to start</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--text-secondary)"></span>Min</span></div>
</div>
```

## Target

A target or a target band on a value lane is a Success threshold, labelled with the target. {{decision:17 Dec 2026}}

```example Target {block}
<div>
<div class="ds-timeline" role="img" aria-label="Temperature from 8AM to 4PM against a target band of 70 to 75. It rose to just under the target by 10:15 AM, the current time, and is forecast to stay just under it.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Value</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--value"><span class="ds-timeline__label">Temperature</span><span class="ds-timeline__track"><span class="ds-tl-threshold ds-tl-threshold--success" style="top:36px"><span>70–75</span></span><svg class="ds-tl-line" viewBox="0 0 800 96" preserveAspectRatio="none" aria-hidden="true"><polyline points="0.0,70.0 50.0,64.0 100.0,57.0 150.0,50.0 200.0,45.0 225.0,43.0" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke"/><polyline points="225.0,43.0 300.0,41.0 400.0,42.0 500.0,40.0 600.0,41.0 700.0,42.0 800.0,41.0" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-dasharray:6 4;stroke-linejoin:round;vector-effect:non-scaling-stroke"/></svg></span></div>
<span class="ds-tl-now" style="left:calc(var(--tl-x) + var(--tl-w) * 0.28125)"><span class="ds-tl-now__tag">10:15 AM</span><span class="ds-tl-now__line"></span></span>
</div><div class="ds-legend" style="margin-top:10px"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--line"></span>Actual</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--chart-category-1)"></span>Forecast</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--icon-success)"></span>Target</span></div>
</div>
```

## Day grid

Outages by resource and day. Resources sit in area bands, and each outage takes its type's colour, keyed under the grid; an unplanned stop is red. Past days are shaded and ended outages fade; a repeating outage is marked after its box.

```example Day grid {block}
<div>
<div class="ds-timeline ds-timeline--grid" style="--tl-units:6" role="img" aria-label="Outages from Monday January 11 to Friday January 15; today is Wednesday January 13, 10:15 AM. Area A: Resource 1, maintenance from Monday 8AM to Tuesday 8PM, ended; Resource 2, an unplanned stop on Tuesday from 12AM to 8PM, ended, and inspection today from 6AM to 6PM. Area B: Resource 3, maintenance from Thursday 12AM to Friday 12PM; Resource 4, inspection all Tuesday, ended, and maintenance on Friday from 6AM to 6PM, repeating.">
<div class="ds-timeline__row ds-timeline__row--days"><span class="ds-timeline__label">Resource</span><span class="ds-timeline__days"><span class="ds-tl-day ds-tl-day--past">Mon<b>Jan 11</b></span><span class="ds-tl-day ds-tl-day--past">Tue<b>Jan 12</b></span><span class="ds-tl-day ds-tl-day--today"><span class="ds-tl-day__date">Wed Jan <span class="ds-badge ds-badge--information-bold">13</span></span></span><span class="ds-tl-day">Thu<b>Jan 14</b></span><span class="ds-tl-day">Fri<b>Jan 15</b></span></span></div>
<div class="ds-timeline__row ds-timeline__row--band"><span class="ds-timeline__label">Area A</span></div>
<div class="ds-timeline__row ds-timeline__row--resource"><span class="ds-timeline__label">Resource 1</span><span class="ds-timeline__track"><span class="ds-tl-outage ds-tl-outage--ended" style="left:5.5556%;width:25%">Mon 8AM–Tue 8PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--resource"><span class="ds-timeline__label">Resource 2</span><span class="ds-timeline__track"><span class="ds-tl-outage ds-tl-outage--ended" style="left:16.6667%;width:13.8889%;--ot:var(--chart-stop);--ot-text:var(--text-on-bold)">12AM–8PM</span><span class="ds-tl-outage" style="left:41.6667%;width:16.6667%;--ot:var(--chart-category-3);--ot-text:var(--text-on-bold)">6AM–6PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--band"><span class="ds-timeline__label">Area B</span></div>
<div class="ds-timeline__row ds-timeline__row--resource"><span class="ds-timeline__label">Resource 3</span><span class="ds-timeline__track"><span class="ds-tl-outage" style="left:66.6667%;width:25%">Thu 12AM–Fri 12PM</span></span></div>
<div class="ds-timeline__row ds-timeline__row--resource"><span class="ds-timeline__label">Resource 4</span><span class="ds-timeline__track"><span class="ds-tl-outage ds-tl-outage--ended" style="left:16.6667%;width:16.6667%;--ot:var(--chart-category-3);--ot-text:var(--text-on-bold)">All day</span><span class="ds-tl-outage" style="left:87.5%;width:8.3333%"></span><i class="i ds-tl-repeat" data-i="autorenew" style="left:calc(95.8333% + 4px)"></i></span></div>
<span class="ds-tl-dayline" style="left:calc(var(--tl-x) + var(--tl-w) * 0)"></span><span class="ds-tl-dayline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.166667)"></span><span class="ds-tl-dayline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.333333)"></span><span class="ds-tl-dayline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.666667)"></span><span class="ds-tl-dayline" style="left:calc(var(--tl-x) + var(--tl-w) * 0.833333)"></span><span class="ds-timeline__shade ds-timeline__shade--past" style="left:var(--tl-x);width:calc(var(--tl-w) * 0.333333)"></span><span class="ds-tl-now ds-tl-now--bare" style="left:calc(var(--tl-x) + var(--tl-w) * 0.475694)"><span class="ds-tl-now__line"></span></span>
</div><div class="ds-legend" style="margin-top:10px"><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-category-4)"></span>Maintenance</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-category-3)"></span>Inspection</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-stop)"></span>Unplanned stop</span><span class="ds-legend__item"><i class="i" data-i="autorenew" style="font-size:16px;color:var(--icon-default)"></i>Repeats</span></div>
</div>
```

## Axis and lane

The parts on their own: the axis is built like a table header row, and each lane like a table row.

```example Axis and lane {block}
<div class="ds-timeline" role="img" aria-label="An empty timeline: the axis and one lane">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">[Label]</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">[Label]</span><span class="ds-timeline__track"></span></div>
</div>
```

# Specs

## Anatomy

```tree
Timeline        a card: 1 px border/default, radius 5, elevation/card; full width
├ Axis          39 high, padding 0/16, gap 16; background/table-header, a 1 px border/default at the bottom
│               a 120-wide label · one label per hour or day, each starting at its hour or day (Label caps, text/secondary)
├ Lane × n      at least 39 high, growing with its label column; padding 0/16, gap 16
│               background/card, a 1 px border/default at the bottom
│               a 120-wide label (Body, text/primary) · the track, lined up with the axis
├ Bar           22 high on both platforms, radius 2; the name inside in Label, padding 0/8, cut with an ellipsis
├ Delay         22 high, from its bar's end: square start corners, radius 2 at its end
│               background/card with chart/delay stripes at 45° (2 px on, 3 px off), a 2 px inside border in its bar's colour
│               its cause inside in Label, text/primary, padding 0/8
├ Window        4 high, radius 2, 4 under the lane's bars
├ Marker        a 10 × 8 triangle whose point marks the time, 4 above the bars; its label above it (Label, text/primary), 2 apart
├ Shading       alternate hours in chart/hour-shade, through the axis and every lane
│               the past in chart/past-shade, under the axis only
├ Hour lines    1 px, border/default, at each hour after the first: from under the axis to the last lane, over the shading
└ Now line      a tag in the middle of the axis (Tag strong, text/inverse, padding 2/6, radius 5)
                over a 2 px line to the last lane, both background/inverse
```

```tree
Value lane      a lane 96 high in the example; its height follows the value's range
├ Line          2 px, the value's colour (chart/category-1 by default): solid up to now, dashed 6 and 4 after it
├ Threshold     a 1 px line dashed 4 and 4; its label at the right end above it (Label, text/secondary), 2 apart
└ Event         an 8 px dot in the line's colour with a 2 px background/card ring, a 1 px connector dashed 2 and 2
                in text/secondary, and its label (Label, text/primary)
```

```tree
Day grid          the same card, with the days as its axis
├ Days            48 high, background/table-header; a 120-wide label, then a column per day
│                 each with a 1 px border/default at its left, padding 8/10/0/10
│                 the weekday in Label, text/secondary, over the date in Body: text/secondary for a past day, text/primary for later
│                 today is twice as wide: the weekday and month in Body strong with the day in an Information bold Badge,
│                 and a 1 × 5 tick every 2 hours along its foot
├ Area band × n   28 high, background/table-header; its name in Label caps, text/secondary
├ Resource × n    28 high, padding 0/16, gap 16; a 120-wide label (Body, text/primary), then the track
├ Outage          20 high, radius 3, 4 from the row's top, from its start to its end; its type's chart category colour,
│                 or chart/stop for an unplanned stop
│                 the time inside in Label, padding 0/6, when it fits; ended outages at 40 %
├ Repeats         the autorenew icon, 16, icon/default, 4 after the box
└ Now line        the 2 px line alone, from under the days to the last row
```

## Colours

| State | Bar | Name | Marker | Window |
|---|---|---|---|---|
| Done | `chart/done` | `text/on-chart` | `chart/marker-done` | — |
| Now | `chart/now` | `text/on-chart` | `chart/now` | `chart/now` |
| Planned | `chart/planned` | `text/primary` | `chart/marker-planned` | `chart/planned` |
| Later | `chart/planned` at 50 % | `text/primary` | — | — |
| Reference plan | no fill; a 1 px `text/secondary` border dashed 4 and 3 | `text/secondary` | — | — |
| Downtime | `chart/downtime` | `text/on-chart` | — | — |
| Stop | `chart/stop` | `text/on-bold` | — | — |

| Part | Tokens |
|---|---|
| Delay | `background/card`, `chart/delay` stripes, a border in its bar's colour; its cause in `text/primary` |
| Threshold | Danger `icon/danger` for a maximum, Warning `icon/warning` for a level to act at, Neutral `text/secondary` for a minimum, Success `icon/success` for a target or a target band |
| Outage | its type's chart category colour, or `chart/stop` for an unplanned stop; the time in `text/on-chart` or `text/on-bold`, whichever reads better on it |
| Shading | `chart/hour-shade`; the past `chart/past-shade` |
| Hour lines | `border/default` |
| Now line | `background/inverse`, so it stays clear over every bar colour |

## Properties

| Part | Property | Values |
|---|---|---|
| Timeline bar | State | Done (default), Now, Planned, Later, Reference plan, Downtime, Stop |
| Timeline bar | Join | None (default), End: square end corners, for a bar whose delay starts where it ends |
| Timeline bar | Name, Show name | Text; True (default) |
| Timeline delay | Label, Show label | Delay (default); True (default) |
| Timeline window | State | Now (default), Planned |
| Timeline marker | State | Done (default), Now, Planned |
| Timeline marker | Label, Show label | Text; True (default) |
| Timeline now line | Label | Now (default), or the time |
| Timeline now line | Show tag | True (default); False for a day grid |
| Timeline threshold | Tone | Danger (default), Warning, Neutral, Success |
| Timeline threshold, Timeline event | Label | Text |
| Timeline axis | Scale | Hours (default), Days |
| Timeline axis, lane, area band, resource row | Label or Name | Text |
| Timeline day | State | Past (default), Future, Today |
| Timeline outage | State | Upcoming (default), Ended |
| Timeline outage | Time, Show time, Repeats | Text; True (default); False (default) |

# Usage

## Usage

- Stack lanes under one axis in a card. Place bars, delays, windows, markers and the now line over the lanes' tracks, lined up with the axis.
- Bars by state: Done for what's done, Now for what runs now, Planned for what's planned, Later for later orders in a schedule, Reference plan for the plan to compare against, Downtime for planned downtime, Stop for a stop.
- A delay joins the end of its bar: set the bar's Join to End and start the delay where the bar ends. Give the delay its bar's colour as its border, and its cause as its label when it fits.
- Show as many hours as the view covers, labelled like 8AM. Shade alternate hours from the top of the axis and the past from under it. Centre the now tag in the axis and run its line to the last lane. {{decision:16 Dec 2026}}
- The past is darker than the future in both modes, its hour bands included: `chart/past-shade` is near-black at 5 % in light mode and black at 50 % in dark mode. {{decision:23 Dec 2026}}
- Draw a 1 px line at each hour after the first, from under the axis to the last lane, over the shading. {{decision:17 Dec 2026}}
- Thresholds by tone: Danger for a maximum, Warning for a level to act at, Neutral for a minimum, Success for a target or a target band. {{decision:17 Dec 2026}}
- In a day grid, group resources in area bands and key the outage types under the grid. Give each outage type a chart category, and an unplanned stop `chart/stop`, the red a timeline uses for a stop. {{decision:17 Dec 2026}}

## Accessibility

- **Screen reader:** give the timeline a text alternative that lists each span with its lane, times and meaning, such as “Unit B stopped from 8:00 AM to 8:45 AM”. Bars carry their names inside, and markers their labels.
- **Not colour alone:** bars carry their names and the legend names the states; a delay has its stripes and its cause; outages have their times and the key.
- **Contrast:** axis labels are 4.6:1 in light mode and 8.0:1 in dark (4.5:1 and 6.9:1 under an hour's shading, which lies over them); lane labels 17.2:1 and 15.9:1; the now line 17.2:1 and 15.9:1. Hour lines are decorative (1.3:1 in light mode, 1.2:1 in dark): the axis labels carry the hours. Names inside bars are 7.8:1 on Done, 4.9:1 on Now, 10.2:1 on Planned, 13.4:1 on Later, 4.9:1 on Reference plan, 9.1:1 on Downtime and 4.8:1 on Stop in light mode, and 4.8:1 or more in dark. A delay's cause is 8.6:1 on its stripes (7.8:1 in dark). Against a lane, the Now and Stop bars are 3.5:1 and 4.8:1 in light mode (4.9:1 and 3.3:1 in dark); markers are 6.4:1 (Done), 3.5:1 (Now) and 17.2:1 (Planned), and 4.9:1 or more in dark. Thresholds: Danger 3.6:1, Neutral 4.9:1 (4.6:1 and 8.7:1 in dark). Outage times: 4.6:1 on `chart/category-4` (5.8:1 in dark), 4.9:1 on `chart/category-3` in light mode, and 4.8:1 on `chart/stop` in both modes.
- **Known issues:** in light mode the Done, Downtime and Planned bars are 2.2:1, 1.9:1 and 1.7:1 against a lane and Later 1.3:1 (Planned and Later stay under 3:1 in dark), under the 3:1 graphics need; their names and the legend carry the meaning. The Warning and Success thresholds are 1.9:1 and 2.2:1 in light mode (7.1:1 and 7.9:1 in dark). The time on a `chart/category-3` outage is 3.8:1 in dark mode. An ended outage's time fades with it, to 1.5:1–2.6:1. A Reference plan name over the shaded past is 4.4:1 in light mode.

## Related

- [Tables](#/patterns/tables)
- [Table](#/components/table)
- [Legend item](#/components/legend-item)
- [Lozenge](#/components/lozenge)
- [Badge](#/components/badge)
- [KPI graph](#/components/kpi-graph)

# Changelog

| Date | Change |
|---|---|
| 29 Dec 2026 | Times in text have a space, as Copy and content asks: 10:15 AM (they had none) |
| 23 Dec 2026 | The past is darker in dark mode: `chart/past-shade` goes from black at 20 % to 50 %, as the lanes themselves are darker too. At 20 % the past's hour bands were still lighter than the future's lanes |
| 22 Dec 2026 | The past is shaded in `chart/past-shade`, near-black at 5 % in light mode as before and black at 20 % in dark mode, so it is darker than the future in both modes. It was `text/primary` at 5 %, which turned white in dark mode and made the past lighter |
| 18 Dec 2026 | On the even scale: a marker sits 4 above its lane's bars and a window 4 under them (both were 3) |
| 17 Dec 2026 | Hour lines: a 1 px `border/default` line at each hour after the first, from under the axis to the last lane, as the desktop draws them. Thresholds: new Success tone for a target or a target band. Day grid: an unplanned stop is `chart/stop` |
| 16 Dec 2026 | Alternate-hour shading runs through the axis as well as the lanes, as the desktop draws it; the past is still shaded under the axis only. The now tag sits in the middle of the axis (was at its top) |
| 15 Dec 2026 | Both platforms: bars are 22 high with their name inside, in seven states (Done, Now, Planned, Later, Reference plan, Downtime, Stop) on new chart tokens; the four appearances and the Outlined look go. A delay joins its bar's end (Join: End), with a 2 px border in its bar's colour and its cause inside. New: windows, markers in three states with labels, hour and past shading, value lanes with thresholds and events, and a day grid of outages. Padding 0/16 and gap 16 (were 0/15 and 15) |
| 14 Dec 2026 | Colours follow the merged colour set: every outlined bar takes its meaning's 15 % tint, so Information is `background/information-subtle` (it was the active Tag's blue) and Danger 15 % (it was 25 %) |
| 4 Dec 2026 | First version: axis, lane, bar (four appearances, solid or outlined), marker and now line |
