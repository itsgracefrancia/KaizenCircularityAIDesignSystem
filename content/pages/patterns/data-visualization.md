---
title: Data visualization
lead: Choosing a chart for the data, and the rules charts share: colours, targets and limits, time, legends and hover.
---
## Choosing a chart

| To show | Use |
|---|---|
| What ran, runs and is planned, by unit | [Timeline](#/components/timeline) lanes |
| A value over time with its limits, actual and forecast | A Timeline value lane |
| Orders in a schedule | Timeline lanes, with later orders as Later bars |
| Outages by resource and day | The Timeline's day grid |
| A value over time | [KPI graph](#/components/kpi-graph): Bar or Line |
| Values against a target and a limit | KPI graph: Bar with a target and a limit |
| Parts of a whole | KPI graph: Doughnut or Stacked bar |
| A value against capacity | KPI graph: Gauge |
| A flow between stages | KPI graph: Sankey |
| The steps of a cycle and their minutes | KPI graph: Duration bar |
| A trend in a small space, such as a table cell | [Sparkline](#/components/sparkline) |
| Units in process order, live | A process flow: unit cards in process order, linked by arrows ([Page templates](#/patterns/page-templates), E) |

## Rules

- **Colour:** categories take the chart category colours in order, {{token:chart/category-1}} first. Against a target, values past it are {{token:chart/below-plan}} and past the limit {{token:chart/far-below}}. Category colours never mean good or bad ([Status colour in data](#/patterns/status-colour)).
- **Targets and limits:** show the target whenever there is one, at the same value on every card that shares it. Targets and limits are dashed lines, labelled at their right end.
- **Forecast:** a forecast is a dashed line, keyed with a Dashed line marker.
- **Time:** an hour axis labelled like 8AM, with alternate hours shaded, the past shaded under the axis and the now line with its tag ([Schedules and time views](#/patterns/time-views)).
- **Legends:** a legend goes with a graph, above or below the chart, and each marker matches its series ([Legend item](#/components/legend-item)). A table's key is Tint chips.
- **Hover:** hovering a bar, a point or an outage shows a [Tooltip](#/components/tooltip) with its name and time, such as “Running · 1:50–2:30 PM”. A key with several lines, such as a column's limits, opens in a [Popup](#/components/popup).
- **Not colour alone:** names, values and line styles carry the meaning too.

## Sizes

The same on both platforms. Each chart's sizes are on its component's page; a chart sits in a card, such as a KPI graph card (padding 10/16, gap 10) or a timeline card.
