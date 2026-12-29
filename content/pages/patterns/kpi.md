---
title: KPI tiles and graphs
lead: Tiles in a row for single values; graph cards for values over time.
---
## Rules

- **KPI tiles:** in a row 10 apart, each filling an equal share of the row. `background/card`, 1 px border, radius 5, card elevation. A Section title label (secondary) over a [Metric value](#/components/metric-value) or a Large Lozenge.
- **In the app bar and over a table:** a compact App bar KPI for a shift figure, and a Strip for a line of figures over a table. See [KPI tile](#/components/kpi-tile).
- **KPI graph card:** the label, then the value (`Key value`) with its unit (`Body large`) and a change pill at the right (a Lozenge without the dot: green “+X.X%”, red “−X.X%”). Below: a legend row, then the chart.
- **Chart colours:** on target {{token:chart/category-1}}; below target {{token:chart/below-plan}}; the target line dashed {{token:chart/target}}; categories `chart/category-1…4` in order. Areas fade 50 → 38 → 0 %.

## Sizes

- KPI tile row: horizontal, gap 10 (`space/card-gap`); tiles take the tallest one's height (76 on the tablet and 72 on the desktop with a value). Tile: `background/card`, 1 px `border/default`, radius 5, `elevation/card`, padding 10/16, gap 6.
- KPI graph card: padding 10/16, gap 10, the same card surface.
- Dashboard grid: body gap 10; a row of a two-thirds card and a one-third card, then a two-thirds column of cards beside a tall one-third card.
