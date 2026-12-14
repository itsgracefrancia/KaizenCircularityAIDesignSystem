---
lead: Shows what ran, runs and is planned over time: lanes under an hour axis, with bars, markers and the current time.
---
# Examples

## Timeline

An axis, a lane per unit, bars for spans of time, a marker for a moment and the now line.

```example Timeline {block}
<div class="ds-timeline" role="img" aria-label="Three units from 08:00AM to 03:00PM. Unit A ran until 10:15AM and is planned again from 12:00PM. Unit B stopped at 08:30AM and is expected to stay down until 11:30AM. Unit C has a planned downtime from 01:00PM to 03:00PM.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Unit</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit A</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar" style="left:calc(0.000% + 1px);width:calc(18.750% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--information" style="left:calc(18.750% + 1px);width:calc(15.625% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--information ds-tl-bar--outlined" style="left:calc(50.000% + 1px);width:calc(18.750% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit B</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar" style="left:calc(0.000% + 1px);width:calc(6.250% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--danger" style="left:calc(6.250% + 1px);width:calc(21.875% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--danger ds-tl-bar--outlined" style="left:calc(28.125% + 1px);width:calc(15.625% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--information ds-tl-bar--outlined" style="left:calc(56.250% + 1px);width:calc(18.750% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit C</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar" style="left:calc(0.000% + 1px);width:calc(12.500% - 2px)"></span><span class="ds-tl ds-tl-marker ds-tl--information" style="left:40.625%"></span><span class="ds-tl ds-tl-bar ds-tl--warning ds-tl-bar--outlined" style="left:calc(62.500% + 1px);width:calc(25.000% - 2px)"></span></span></div>
<span class="ds-tl-now" style="left:calc(150px + (100% - 165px) * 0.28125)"><span class="ds-tl-now__tag">Now</span><span class="ds-tl-now__line"></span></span>
</div>
```

## Bars

Solid for what happened or is happening; Outlined, the tone's fill with a 1 px border, for what's planned or expected.

### Neutral

The past.

```example Neutral bars {block}
<div class="ds-timeline" role="img" aria-label="Neutral bars, solid and outlined">
<div class="ds-timeline__row"><span class="ds-timeline__label">Solid</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Outlined</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl-bar--outlined" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
</div>
```

### Information

What runs now, or is planned.

```example Information bars {block}
<div class="ds-timeline" role="img" aria-label="Information bars, solid and outlined">
<div class="ds-timeline__row"><span class="ds-timeline__label">Solid</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--information" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Outlined</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--information ds-tl-bar--outlined" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
</div>
```

### Warning

Planned downtime.

```example Warning bars {block}
<div class="ds-timeline" role="img" aria-label="Warning bars, solid and outlined">
<div class="ds-timeline__row"><span class="ds-timeline__label">Solid</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--warning" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Outlined</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--warning ds-tl-bar--outlined" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
</div>
```

### Danger

A stop.

```example Danger bars {block}
<div class="ds-timeline" role="img" aria-label="Danger bars, solid and outlined">
<div class="ds-timeline__row"><span class="ds-timeline__label">Solid</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--danger" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Outlined</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar ds-tl--danger ds-tl-bar--outlined" style="left:calc(6.250% + 1px);width:calc(37.500% - 2px)"></span></span></div>
</div>
```

## Markers

A moment, such as an arrival: the triangle's point marks the time.

```example Markers {block}
<div class="ds-timeline" role="img" aria-label="Four markers: Neutral, Information, Warning and Danger">
<div class="ds-timeline__row"><span class="ds-timeline__label">Markers</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-marker" style="left:12.500%"></span><span class="ds-tl ds-tl-marker ds-tl--information" style="left:37.500%"></span><span class="ds-tl ds-tl-marker ds-tl--warning" style="left:62.500%"></span><span class="ds-tl ds-tl-marker ds-tl--danger" style="left:87.500%"></span></span></div>
</div>
```

## Now line

The current time, from the axis to the last lane. The tag shows Now or the time.

```example Now line {block}
<div class="ds-timeline" role="img" aria-label="Unit A ran until 10:15AM, the current time, and is planned until 12:00PM.">
<div class="ds-timeline__row ds-timeline__row--axis"><span class="ds-timeline__label">Unit</span><span class="ds-timeline__hours"><span>8AM</span><span>9AM</span><span>10AM</span><span>11AM</span><span>12PM</span><span>1PM</span><span>2PM</span><span>3PM</span></span></div>
<div class="ds-timeline__row"><span class="ds-timeline__label">Unit A</span><span class="ds-timeline__track"><span class="ds-tl ds-tl-bar" style="left:calc(0.000% + 1px);width:calc(28.125% - 2px)"></span><span class="ds-tl ds-tl-bar ds-tl--information ds-tl-bar--outlined" style="left:calc(28.125% + 1px);width:calc(21.875% - 2px)"></span></span></div>
<span class="ds-tl-now" style="left:calc(150px + (100% - 165px) * 0.28125)"><span class="ds-tl-now__tag">10:15AM</span><span class="ds-tl-now__line"></span></span>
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
├ Axis          39 high, padding 0/15, gap 15; background/table-header, a 1 px border/default at the bottom
│               a 120-wide label · one label per hour, each starting at its hour (overline/default, text/secondary)
├ Lane × n      39 high, padding 0/15, gap 15; background/card, a 1 px border/default at the bottom
│               a 120-wide label (body/default, text/primary) · the track, lined up with the axis hours
├ Bar           8 high, radius 2, centred in the lane, from the span's start to its end
├ Marker        a 10 × 8 triangle whose point marks the time
└ Now line      a tag (tag/active, text/inverse) over a 2 px line, both background/inverse
```

## Bars and markers

| Appearance | Solid, marker | Outlined |
|---|---|---|
| Neutral | `chart/target` | `background/neutral-subtle`, 1 px `chart/target` |
| Information | `icon/information` | `background/information-subtle`, 1 px `icon/information` |
| Warning | `icon/warning` | `background/warning-subtle`, 1 px `icon/warning` |
| Danger | `icon/danger` | `background/danger-subtle`, 1 px `icon/danger` |

The now line is `background/inverse`, so it stays visible over every bar colour.

## Properties

| Part | Property | Values |
|---|---|---|
| Timeline bar | Appearance | Neutral (default), Information, Warning, Danger |
| Timeline bar | Outlined | False (default), True |
| Timeline marker | Appearance | Neutral (default), Information, Warning, Danger |
| Timeline now line | Label | Now (default), or the time |
| Timeline axis, Timeline lane | Label | The column's or the lane's name |

# Usage

## Usage

- Stack lanes under one axis in a card. Place bars, markers and the now line over the lanes' tracks, lined up with the axis hours.
- Bars: Neutral for the past, Information for what runs now or is planned, Warning for planned downtime, Danger for a stop. Solid for what happened or is happening; Outlined for what's planned or expected.
- Show as many hours as the view covers, labelled like 8AM.
- Stretch the now line from the axis to the last lane.

## Accessibility

- **Screen reader:** give the timeline a text alternative that lists each span with its lane, times and meaning, such as “Unit B stopped from 08:30AM to 10:15AM”. Bars and markers carry no text of their own.
- **Contrast:** axis labels are 4.6:1 in light mode and 7.3:1 in dark; lane labels 17.2:1 and 14.4:1; the now line 17.2:1 and 14.4:1. Against a lane, the Neutral, Information and Danger bars are 3.5:1, 3.5:1 and 3.6:1 in light mode, and 4.2:1 or more in dark. Known issue: the Warning bar and marker are 1.9:1 in light mode, under the 3:1 graphics need (6.4:1 in dark).

## Related

- [Tables](#/patterns/tables)
- [Table](#/components/table)
- [Legend item](#/components/legend-item)
- [Lozenge](#/components/lozenge)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | Colours follow the merged colour set: every outlined bar takes its meaning's 15 % tint, so Information is `background/information-subtle` (it was the active Tag's blue) and Danger 15 % (it was 25 %) |
| 4 Dec 2026 | First version: axis, lane, bar (four appearances, solid or outlined), marker and now line |
