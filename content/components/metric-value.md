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

The tone's tint calls the value out, for example when it's out of range. In a box, the unit takes the value's style and colour. A box has no border. {{decision:14 Dec 2026}}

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

Off target, with nothing to do this minute: behind schedule or plan, or a missed target in a summary.

```example Danger boxed
<span class="ds-metric ds-metric--boxed ds-metric--danger"><span class="ds-metric__value">6,160 of 6,400</span>lb</span>
```

### Danger bold

Filled red, for a live reading that's off target and needs action now, such as a level or a temperature. Always boxed. {{decision:15 Dec 2026}}

```example Danger bold
<span class="ds-metric ds-metric--boxed ds-metric--danger-bold"><span class="ds-metric__value">1,460</span>°F</span>
```

## Sizes

Small for a value in a line of figures, Default in a tile, Large for a live reading. {{decision:15 Dec 2026}}

```example Sizes
<span class="ds-metric-row" style="gap:16px"><span class="ds-metric ds-metric--boxed ds-metric--success ds-metric--small"><span class="ds-metric__value">12,480 of 12,800</span>lb</span><span class="ds-metric ds-metric--boxed ds-metric--success"><span class="ds-metric__value">64.2</span>%</span><span class="ds-metric ds-metric--boxed ds-metric--danger-bold ds-metric--large"><span class="ds-metric__value">1,460</span>°F</span></span>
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
Metric value   hugs; the value and the unit 6 apart (space/inline-gap), on one baseline
├ Value        Small: Body strong · Default: Heading · Large: Key value; in the appearance's text colour
└ Unit         Body, text/secondary; in a box, the value's style and colour
Plain          no fill; padding 2/0 (Small) or 4/0
Boxed          the appearance's tint, no border, radius 5; padding 2/6 (Small) or 4/8
```

A plain value is as tall as a boxed one of the same size.

## Sizes

| Size | Value | Tablet | Desktop |
|---|---|---|---|
| Small | `Body strong` | 21 | 22 |
| Default | `Heading` | 31 | 28 |
| Large | `Key value` | 36 | 32 |

## Appearances

| Appearance | Value | Boxed fill |
|---|---|---|
| Neutral | `text/primary` | `background/neutral-subtle` |
| Information | `text/information` | `background/information-subtle` |
| Success | `text/success` | `background/success-subtle` |
| Warning | `text/warning` | `background/warning-subtle` |
| Danger | `text/danger` | `background/danger-subtle` |
| Danger bold | `text/on-bold` | `background/danger-bold`; always boxed |

## Properties

| Property | Values |
|---|---|
| Appearance | Neutral (default), Information, Success, Warning, Danger, Danger bold |
| Boxed | False (default), True; Danger bold is always boxed |
| Size | Default (default), Small, Large |
| Value | The number |
| Unit, Show unit | Shown by default |

# Usage

:::decision 15 Dec 2026
Bold red is for a live reading that's off target and needs action now, such as a level or a temperature. Everything else off target is Danger, the red tint: behind schedule or plan, a missed target in a summary or a past period.
:::

:::decision 15 Dec 2026
Three sizes, on both platforms: Small (Body strong), Default (Heading) and Large (Key value).
:::

:::decision 14 Dec 2026
A value box is the tone's tint, with no border, on both platforms. An off-target box that needs action now is filled red with white text.
:::

## Usage

- Use a Metric value for a measured or calculated value with its unit, such as a weight or a temperature.
- The appearance gives the value the tone of its state. Boxed calls it out, for example when it's out of range.
- Danger bold is only for a live reading that's off target and needs action now. Behind schedule or plan, or a missed target in a summary, is Danger. See [Colour](#/foundations/colour).
- Use Small in a line of figures, Default in a [KPI tile](#/components/kpi-tile), and Large for a live reading beside a timeline lane.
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

:::do
<span class="ds-metric ds-metric--boxed ds-metric--danger ds-metric--small"><span class="ds-metric__value">6,160 of 6,400</span>lb</span>
---
Show a value behind plan in the red tint.
:::
:::dont
<span class="ds-metric ds-metric--boxed ds-metric--danger-bold ds-metric--small"><span class="ds-metric__value">6,160 of 6,400</span>lb</span>
---
Don't fill it red: Danger bold is for a live reading that needs action now.
:::

## Accessibility

- **Screen reader:** read the value and its unit together, such as “1,250 lb”, and the words that give its state.
- **Contrast:** on a card, plain Neutral is 17.2:1 in light mode and 14.4:1 in dark; Information, Success and Danger are 6.4:1 in light mode and 5.7:1 or more in dark; Warning 5.2:1 and 7.1:1; the unit 4.9:1 and 7.9:1. Boxed, the value and the unit on the tint: Neutral 15.1:1 and 11.7:1, Information 5.3:1 and 5.4:1, Success 5.7:1 and 5.3:1, Warning 4.7:1 and 5.4:1, Danger 5.2:1 and 4.8:1. Danger bold is 4.8:1 in both modes.

## Related

- [Lozenge](#/components/lozenge)
- [KPI tile](#/components/kpi-tile)
- [KPI graph](#/components/kpi-graph)
- [Table](#/components/table)
- [Colour](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | One Metric value for the tablet and the desktop. A box has no border, and its unit takes the value's style and colour (it was secondary, under 4.5:1). New: Danger bold, for a live reading that needs action now, and three sizes: Small, Default and Large. The value and the unit sit 6 apart (were 5) |
| 14 Dec 2026 | Colours follow the merged colour set: every boxed tint is 15 %, and Warning text is darker, so every value meets 4.5:1 |
| 4 Dec 2026 | First version: five appearances, plain or boxed |
