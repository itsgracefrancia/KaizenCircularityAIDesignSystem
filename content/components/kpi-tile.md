---
lead: A single value with its label: a tile in a row of tiles, a compact figure in the app bar, or a line of figures.
---
# Examples

## Default

```example Default
<div class="ds-kpi-tile ds-kpi-tile--fixed"><span class="ds-kpi-tile__label">Open orders</span><span class="ds-metric"><span class="ds-metric__value">1,284</span></span></div>
```

## A row of tiles

Tiles sit 10 apart, each with an equal share of the row and the same height. A tile holds a [Metric value](#/components/metric-value), plain or boxed, or a Large [Lozenge](#/components/lozenge).

```example A row of tiles {block}
<div class="ds-kpi-tiles"><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Open orders</span><span class="ds-metric"><span class="ds-metric__value">1,284</span></span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Fill level</span><span class="ds-metric ds-metric--boxed ds-metric--success"><span class="ds-metric__value">64.2</span>%</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Temperature</span><span class="ds-metric ds-metric--boxed ds-metric--danger-bold"><span class="ds-metric__value">1,460</span>°F</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Status</span><span class="ds-lozenge ds-lozenge--information ds-lozenge--large">In progress</span></div></div>
```

## Two tiles

```example Two tiles {block}
<div class="ds-kpi-tiles"><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Shipped</span><span class="ds-metric"><span class="ds-metric__value">1,098</span>units</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Returned</span><span class="ds-metric"><span class="ds-metric__value">150</span>units</span></div></div>
```

## App bar

A compact figure in the app bar: the label, then the value in its tone with its unit and target.

```example App bar
<span class="ds-kpi-appbar"><span>Line A end of shift</span><span class="ds-kpi-appbar__row"><span class="ds-kpi-appbar__value ds-kpi-appbar__value--success">1,284</span>units · Target 1,250</span></span>
<span class="ds-kpi-appbar"><span>Line B end of shift</span><span class="ds-kpi-appbar__row"><span class="ds-kpi-appbar__value ds-kpi-appbar__value--danger">1,020</span>units · Target 1,250</span></span>
```

## Strip

A line of figures, such as the month so far over a table.

```example Strip {block}
<div class="ds-kpi-strip"><span class="ds-kpi-strip__label">Month to date</span><span class="ds-kpi-strip__item"><span class="ds-kpi-strip__name">Total</span><span class="ds-metric ds-metric--boxed ds-metric--success ds-metric--small"><span class="ds-metric__value">12,480 of 12,800</span>lb</span>98 % of plan</span><span class="ds-kpi-strip__item"><span class="ds-kpi-strip__name">Line B</span><span class="ds-metric ds-metric--boxed ds-metric--danger ds-metric--small"><span class="ds-metric__value">6,160 of 6,400</span>lb</span>96 % of plan</span></div>
```

# Specs

## Anatomy

```tree
KPI tile   a card: background/card, 1 px border/default, radius 5, elevation/card
           fills its share of the row (221 in the library); padding 10/16, gap 6; its height follows its content
  Label    Section title (upper case), text/secondary
  Value    a Metric value (Default size), plain or boxed; or a Large Lozenge
```

With a value, a tile is 76 high on the tablet and 72 on the desktop. Tiles in a row take the tallest one's height.

## App bar

```tree
App bar KPI   39 high (size/control-default), padding 0/16; background/panel, 1 px border/default, radius 5
  Label       Body, text/secondary
  Value row   6 apart, on one baseline: the value in Body strong, in its tone's text colour;
              the unit and target in Body, text/secondary
```

## Strip

```tree
Strip    one line; items 20 apart
  Label  Section title (upper case), text/secondary
  Item   6 apart: the name in Body strong, a Small boxed Metric value, the share of plan in Body, text/secondary
```

## Properties

| Property | Values |
|---|---|
| Type | Tile (default), App bar, Strip |
| Content | Value (default), Lozenge; for a Tile |
| Tone | Neutral, Success, Warning, Danger; for App bar |
| Label | The measure |
| Value, Detail | App bar: the value, and its unit and target |

A Tile's value is a nested Metric value: set its appearance, size and text on it.

# Usage

:::decision 15 Dec 2026
KPI tiles and graph cards are cards on both platforms: `background/card` with `elevation/card`, as tables are. Their labels are Section title.
:::

## Usage

- Use KPI tiles for single values people check at a glance, in a row above the content. See [KPI tiles and graphs](#/patterns/kpi).
- Keep labels to two or three words. Put the unit in the value.
- A value off target takes its tone. Only a live reading that needs action now is Danger bold: see [Metric value](#/components/metric-value).
- Use App bar for one or two figures for the shift, in the app bar, and Strip for a line of figures over a table.
- For a value over time, use a [KPI graph](#/components/kpi-graph).

## Accessibility

- **Screen reader:** read the label, then the value: mark each tile up as a pair, such as a `dl` with the label as `dt`. In the app bar and the strip, read the label, the value and the target in that order.
- **Contrast:** the label is 4.9:1 in light mode and 7.9:1 in dark on the card, and a plain value 17.2:1 and 14.4:1. Boxed values are as on [Metric value](#/components/metric-value). In the app bar, the label and the target are 4.9:1 and 9.0:1 on the panel; the values are 6.4:1 or more in light mode and 6.5:1 or more in dark.

## Related

- [Metric value](#/components/metric-value), [KPI graph](#/components/kpi-graph), [Sparkline](#/components/sparkline)
- [KPI tiles and graphs](#/patterns/kpi)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | One KPI tile for the tablet and the desktop. A tile holds a Metric value or a Large Lozenge; padding 10/16 and gap 6 (were 10/15 and 5), and its height follows its content (it was 69). New: App bar and Strip |
| 4 Dec 2026 | Full page: a tile and rows of tiles; specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
