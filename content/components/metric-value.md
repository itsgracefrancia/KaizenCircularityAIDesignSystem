---
lead: A measured or calculated value with its unit, such as a weight or a temperature, in the tone of its state.
---
# Examples

## Appearances

The value takes the tone of its state, in the Lozenge's text colours. The unit stays secondary.

### Neutral

```example Neutral
<span class="ds-metric"><span class="ds-metric__value">1,250</span>lb</span>
```

### Information

```example Information
<span class="ds-metric ds-metric--information"><span class="ds-metric__value">1,180</span>lb</span>
```

### Success

```example Success
<span class="ds-metric ds-metric--success"><span class="ds-metric__value">98.5</span>%</span>
```

### Warning

```example Warning
<span class="ds-metric ds-metric--warning"><span class="ds-metric__value">72</span>%</span>
```

### Danger

```example Danger
<span class="ds-metric ds-metric--danger"><span class="ds-metric__value">1,900</span>lb</span>
```

## Boxed

The Lozenge's fill and border call the value out, for example when it's out of range.

### Neutral boxed

```example Neutral boxed
<span class="ds-metric ds-metric--boxed"><span class="ds-metric__value">1,250</span>lb</span>
```

### Information boxed

```example Information boxed
<span class="ds-metric ds-metric--boxed ds-metric--information"><span class="ds-metric__value">1,180</span>lb</span>
```

### Success boxed

```example Success boxed
<span class="ds-metric ds-metric--boxed ds-metric--success"><span class="ds-metric__value">98.5</span>%</span>
```

### Warning boxed

```example Warning boxed
<span class="ds-metric ds-metric--boxed ds-metric--warning"><span class="ds-metric__value">72</span>%</span>
```

### Danger boxed

```example Danger boxed
<span class="ds-metric ds-metric--boxed ds-metric--danger"><span class="ds-metric__value">1,900</span>lb</span>
```

## Without a unit

Show unit off, for a count.

```example Without a unit
<span class="ds-metric"><span class="ds-metric__value">24</span></span>
```

## In tiles

With words beside a Warning or Danger value, so the tone isn't the only signal.

```example In tiles {block}
<div class="ds-kpi-tiles">
<div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Stock</span><span class="ds-metric"><span class="ds-metric__value">1,250</span>lb</span></div>
<div class="ds-kpi-tile"><span class="ds-kpi-tile__label">Capacity used</span><span class="ds-metric-row" style="gap:10px"><span class="ds-metric ds-metric--boxed ds-metric--warning"><span class="ds-metric__value">92</span>%</span><span class="ds-lozenge ds-lozenge--warning">Above target</span></span></div>
<div class="ds-kpi-tile"><span class="ds-kpi-tile__label">On time</span><span class="ds-metric ds-metric--success"><span class="ds-metric__value">98.5</span>%</span></div>
</div>
```

# Specs

```tree
Metric value   hugs; padding 4/0 (Boxed 4/8); the value and the unit 5 apart (space/inline-gap) on one baseline
├ Value        heading/h2, as in the KPI tile, in the appearance's text colour
└ Unit         body/default, text/secondary
Boxed          the appearance's fill and a 1 px border, radius 5; as tall as a plain value (31)
```

## Appearances

| Appearance | Value | Boxed fill | Boxed border |
|---|---|---|---|
| Neutral | `text/primary` | `background/neutral-subtle` | `border/neutral` |
| Information | `text/information` | `background/information-subtle` | `border/information` |
| Success | `text/success` | `background/success-subtle` | `border/success` |
| Warning | `text/warning` | `background/warning-subtle` | `border/warning` |
| Danger | `text/danger` | `background/danger-subtle` | `border/danger` |

## Properties

| Property | Values |
|---|---|
| Appearance | Neutral (default), Information, Success, Warning, Danger |
| Boxed | False (default), True |
| Value | The number |
| Unit, Show unit | Shown by default |

# Usage

## Usage

- Use a Metric value for a measured or calculated value with its unit, such as a weight or a temperature.
- The appearance gives the value the tone of its state. Boxed calls it out, for example when it's out of range.
- Pair Warning and Danger with words nearby: colour is never the only signal.
- A value in a table cell is a [Table](#/components/table) Number cell. A value with its change and a chart is a [KPI graph](#/components/kpi-graph).

:::do
<span class="ds-metric-row" style="gap:10px"><span class="ds-metric ds-metric--boxed ds-metric--warning"><span class="ds-metric__value">92</span>%</span><span class="ds-lozenge ds-lozenge--warning">Above target</span></span>
---
Say what the tone means in words beside the value.
:::
:::dont
<span class="ds-metric ds-metric--boxed ds-metric--warning"><span class="ds-metric__value">92</span>%</span>
---
Don't rely on the colour alone to say a value is out of range.
:::

## Accessibility

- **Screen reader:** read the value and its unit together, such as “1,250 lb”, and the words that give its state.
- **Contrast:** on a card, Neutral is 17.2:1 in light mode and 14.4:1 in dark; Information, Success and Danger are 6.4:1 in light mode and 5.7:1 or more in dark; Warning 5.2:1 and 7.1:1; the unit 4.9:1 and 7.9:1. Boxed, every value meets 4.5:1 (4.7:1 or more). Known issue: boxed, the unit is 4.0:1 to 4.4:1 in light mode.

## Related

- [Lozenge](#/components/lozenge)
- [KPI tile](#/components/kpi-tile)
- [KPI graph](#/components/kpi-graph)
- [Table](#/components/table)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | Colours follow the merged colour set: every boxed tint is 15 %, and Warning text is darker, so every value meets 4.5:1 |
| 4 Dec 2026 | First version: five appearances, plain or boxed |
