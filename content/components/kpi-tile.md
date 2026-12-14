---
lead: A single value with its label, in a row of tiles that share the width.
---
# Examples

## Default

```example Default
<div class="ds-kpi-tile ds-kpi-tile--fixed"><span class="ds-kpi-tile__label">Open orders</span><span class="ds-kpi-tile__value">1,284</span></div>
```

## A row of tiles

Tiles sit 10 apart, each with an equal share of the row.

```example A row of tiles {block}
<div class="ds-kpi-tiles"><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Open orders</span><span class="ds-kpi-tile__value">1,284</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">On time</span><span class="ds-kpi-tile__value">96.2 %</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Average wait</span><span class="ds-kpi-tile__value">12 min</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Returns</span><span class="ds-kpi-tile__value">37</span></div></div>
```

## Two tiles

```example Two tiles {block}
<div class="ds-kpi-tiles"><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Shipped</span><span class="ds-kpi-tile__value">1,098 units</span></div><div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Returned</span><span class="ds-kpi-tile__value">150 units</span></div></div>
```

# Specs

## Anatomy

```tree
KPI tile   fills its share of the row (221 in the library), 69 high, padding 10/15, gap 5
           background/card, 1 px border/default, radius 5, elevation/card
  Label    label/header (upper case), text/secondary
  Value    heading/h2, text/primary; the unit after the number
```

## Properties

| Property | Values |
|---|---|
| Label | The measure |
| Value | The number and its unit |

# Usage

## Usage

- Use KPI tiles for single values people check at a glance, in a row above the content. See [KPI tiles and graphs](#/patterns/kpi).
- Keep labels to two or three words. Put the unit in the value.
- For a value over time, use a [KPI graph](#/components/kpi-graph).

## Accessibility

- **Screen reader:** read the label, then the value: mark each tile up as a pair, such as a `dl` with the label as `dt`.
- **Contrast:** the label is 4.9:1 and the value 17.2:1 on the card in light mode.

## Related

- [KPI graph](#/components/kpi-graph), [Sparkline](#/components/sparkline)
- [KPI tiles and graphs](#/patterns/kpi)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: a tile and rows of tiles; specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
