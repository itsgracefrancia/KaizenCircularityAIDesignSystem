---
title: Status colour in data
lead: Colour that shows how a value stands against its target or limits: tinted cells and boxed values, always named by a key or a label.
---
## Rules

- Tint a cell by how its value stands: Success for on target, Warning for near the limit, Danger for over the limit, Low for below range. The value keeps its text, in the tone's text colour.
- Tint only values that are measured against a target or limits.
- Key a table's tints with [Tint chips](#/components/legend-item) under the table, named for what they mean there: “On target”, “Near the limit” and “Past the limit”, or “Over the limit” when the limit is a maximum.
- A single figure against its target is a [Metric value](#/components/metric-value), boxed in its tone. Danger bold, filled red, is only for a live reading that's off target and needs action now.
- Category colours ({{token:chart/category-1}} and on) name kinds of things, such as outage types. They never mean good or bad. An unplanned stop is {{token:chart/stop}}.
- Never colour alone: the value, the key or a label carries the meaning too.

```example Tinted cells and their key {block}
<div style="display:flex;flex-direction:column;gap:10px;max-width:420px">
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Item</div><div class="ds-cell ds-cell--num" style="width:80px">Target</div><div class="ds-cell ds-cell--num" style="width:80px">Weight</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--success" style="width:80px">1,240 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--warning" style="width:80px">1,480 lb</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item C</div><div class="ds-cell ds-cell--num" style="width:80px">1,250 lb</div><div class="ds-cell ds-cell--num ds-cell--danger" style="width:80px">1,720 lb</div></div>
</div>
<div class="ds-legend"><span class="ds-legend__chip ds-legend__chip--success">On target</span><span class="ds-legend__chip ds-legend__chip--warning">Near the limit</span><span class="ds-legend__chip ds-legend__chip--danger">Over the limit</span></div>
</div>
```

## Sizes

The same on both platforms.

| Part | Value |
|---|---|
| Tinted cell | The tone's subtle background over the whole cell (`background/success-subtle`, `background/warning-subtle`, `background/danger-subtle` or `background/low-subtle`), the value in the tone's text colour (`text/success`, `text/warning`, `text/danger` or `text/low`) |
| Key | Tint chips under the table: padding 2/8, radius 3, the label in `Body` in the tone's text colour |
| Boxed value | A Metric value: Small in a line of figures, Default in a tile, Large for a live reading |
