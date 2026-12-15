---
lead: One entry of a graph legend: a marker in the series colour and the series name.
---
# Examples

## Markers

### Square

For bars and areas.

```example Square
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark"></span>On target</span></div>
```

### Dot

For points: ringed in `background/wash`.

```example Dot
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dot"></span>Actual</span></div>
```

### Line

For lines.

```example Line
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--line" style="background:var(--chart-category-1)"></span>Output</span></div>
```

### Dashed line

For a target, a limit in `icon/danger`, or a forecast in the series colour.

```example Dashed line
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed"></span>Target</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--icon-danger)"></span>Limit</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed" style="--mk:var(--chart-category-1)"></span>Forecast</span></div>
```

### Stripes

For a planned share or a delay: the colour's stripes on its tint.

```example Stripes
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--stripes"></span>Planned</span></div>
```

### Outline

For a span that's held or reserved: a 1 px border in the colour.

```example Outline
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--outline"></span>Reserved</span></div>
```

### Arrow

For an event at a point in time, such as a delivery.

```example Arrow
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--arrow"></span>Delivery</span></div>
```

### Icon

A Small icon, for a mark drawn as an icon, such as `auto_awesome` for an AI recommendation.

```example Icon
<div class="ds-legend"><span class="ds-legend__item"><i class="i" data-i="auto_awesome"></i>AI recommendation</span></div>
```

### Tick

For a target on a gauge: a 2 × 8 mark in `chart/target`.

```example Tick
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--tick"></span>Target</span></div>
```

## Tint chip

The key under a table with tinted cells: each tone's label on its tint.

```example Tint chip
<div class="ds-legend"><span class="ds-legend__chip ds-legend__chip--success">On target</span><span class="ds-legend__chip ds-legend__chip--warning">Near the limit</span><span class="ds-legend__chip ds-legend__chip--danger">Over the limit</span><span class="ds-legend__chip ds-legend__chip--low">Below range</span></div>
```

## A legend

Items in one row, 10 apart. Set each marker to its series' colour.

```example A legend
<div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-category-1)"></span>Source A</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--icon-ai)"></span>Source B</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-below-plan)"></span>Below target</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed"></span>Target</span></div>
```

## With a graph

A legend goes only with a graph.

```example With a graph
<figure class="ds-kpi-card" style="margin:0" aria-label="Output, 1,248 units, up 4.2%. Bars every two hours against a target of 70."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Output</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,248<small>units</small></span><span class="ds-lozenge ds-lozenge--success ds-lozenge--no-led">+4.2%</span></span></div><div class="ds-legend"><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-category-1)"></span>On target</span><span class="ds-legend__item"><span class="ds-legend__mark" style="background:var(--chart-below-plan)"></span>Below target</span><span class="ds-legend__item"><span class="ds-legend__mark ds-legend__mark--dashed"></span>Target</span></div><svg viewBox="0 0 358 188" width="358" height="188" class="ds-kpi-chart" aria-hidden="true"><text x="26" y="10" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">120</text><line x1="42" y1="0.0" x2="358" y2="0.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="56.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">80</text><line x1="42" y1="52.0" x2="358" y2="52.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="108.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">40</text><line x1="42" y1="104.0" x2="358" y2="104.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="156" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><text x="55.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12AM</text><text x="134.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6AM</text><text x="213.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12PM</text><text x="292.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6PM</text><rect x="48.17" y="75.4" width="14" height="80.6" style="fill:var(--chart-below-plan)"/><rect x="74.5" y="58.5" width="14" height="97.5" style="fill:var(--chart-category-1)"/><rect x="100.83" y="50.7" width="14" height="105.3" style="fill:var(--chart-category-1)"/><rect x="127.17" y="54.6" width="14" height="101.4" style="fill:var(--chart-category-1)"/><rect x="153.5" y="70.2" width="14" height="85.8" style="fill:var(--chart-below-plan)"/><rect x="179.83" y="80.6" width="14" height="75.4" style="fill:var(--chart-below-plan)"/><rect x="206.17" y="62.4" width="14" height="93.6" style="fill:var(--chart-category-1)"/><rect x="232.5" y="41.6" width="14" height="114.4" style="fill:var(--chart-category-1)"/><rect x="258.83" y="36.4" width="14" height="119.6" style="fill:var(--chart-category-1)"/><rect x="285.17" y="45.5" width="14" height="110.5" style="fill:var(--chart-category-1)"/><rect x="311.5" y="53.3" width="14" height="102.7" style="fill:var(--chart-category-1)"/><rect x="337.83" y="48.1" width="14" height="107.9" style="fill:var(--chart-category-1)"/><line x1="42" y1="156" x2="358" y2="156" style="stroke:var(--border-default);stroke-width:1"/><line x1="42" y1="65.0" x2="358" y2="65.0" style="stroke:var(--chart-target);stroke-width:1.5;stroke-dasharray:4 3"/></svg></figure>
```

# Specs

```tree
Legend item    H, gap 6 (space/inline-gap); hugs
├ Marker       in the series colour
│              Square 8 × 8, radius 2 · Dot 8, ringed 1.5 px in background/wash
│              Line 12 × 2, radius 1 · Dashed line 14 wide, 1.5 px, 3 on and 2 off (chart/target by default)
│              Stripes 8 × 8: the colour's stripes at 45°, 2 px on and 3 px off, on its tint
│              Outline 12 × 8: a 1 px border on background/card · Arrow 10 × 8 · Icon: a Small icon · Tick 2 × 8
└ Label        Body, text/secondary
Tint chip      padding 2/8, radius 3; the tone's tint, the label in Body in the tone's text colour
```

Items sit in one row, 10 apart.

## Properties

| Property | Values |
|---|---|
| Marker | Square (default), Dot, Line, Dashed line, Stripes, Outline, Arrow, Icon, Tick, Tint chip |
| Tone | Success, Warning, Danger, Low; for a Tint chip |
| Label | The series' name |

# Usage

:::decision 15 Dec 2026
One size on both platforms: markers 8 high (an Icon is a Small icon) and labels in Body.
:::

:::decision 3 Dec 2026
Legends only with a graph. A colour key under a table counts as a legend.
:::

## Usage

- A legend goes with a graph, never on its own. A colour key under a table counts as a legend, so tables don't get one.
- Match the marker to the series: Square for bars and areas, Dot for points, Line for lines, Dashed line for a target, a limit or a forecast, Stripes for a planned share or a delay, Outline for a span held or reserved, Arrow for an event, Icon for a mark drawn as an icon, Tick for a target on a gauge.
- Key a table's tinted cells with Tint chips, under the table.

## Accessibility

- **Screen reader:** the names are text, so they're read in order. Give the graph a text alternative with its values, as on the [KPI graph](#/components/kpi-graph).
- **Contrast:** labels are 4.9:1 in light mode and 7.9:1 in dark on a card. A Tint chip's label is 4.6:1 or more on its tint in both modes (Warning 4.7:1 in light mode, Low 4.6:1). A marker has its series' colour: see the KPI graph's known issues.

## Related

- [KPI graph](#/components/kpi-graph)
- [Sparkline](#/components/sparkline)
- [Colour](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | One Legend item for the tablet and the desktop. New markers: Stripes, Outline, Arrow and Icon, and the Tint chip for a table's key. A Dashed line can mark a limit or a forecast. The marker and the label sit 6 apart (were 5). A Tick marker for a gauge's target |
| 4 Dec 2026 | First version: Square, Dot, Line and Dashed line |
