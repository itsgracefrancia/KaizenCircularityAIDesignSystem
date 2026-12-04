---
title: KPI tiles and graphs
lead: Tiles in a row for single values; graph cards for values over time.
---
## Rules

- **KPI tiles:** in a row 10 apart, each filling an equal share of the row. Card surface, 1 px border, radius 5, card elevation. A section-header label (secondary) over a heading-2 value.
- **KPI graph card:** the label, then the value (heading 1) with its unit (body large) and a change pill at the right (a Status Tag without the dot: green “+X.X%”, red “−X.X%”). Below: a legend row, then the chart.
- **Chart colours:** on target {{token:accent/primary}}; below target {{token:status/warning}}; the target line dashed {{token:accent/neutral}}; categories `chart/category-1…4` in order. Areas fade 50 → 38 → 0 %.

## Tablet

- KPI Tile row: horizontal, gap 10 (`space/card-gap`), 69 high. Tile: `surface/card`, 1 px `border/default`, radius 5, `elevation/card`, padding 10/15, gap 5.
- KPI Graph card: padding 10/15, gap 10, the same card surface.
- Dashboard grid: body gap 10; a row of a two-thirds card and a one-third card, then a two-thirds column of cards beside a tall one-third card.
