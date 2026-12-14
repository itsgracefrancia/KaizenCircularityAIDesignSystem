---
lead: A state, shown as a pill with a coloured dot.
---
# Examples

## Success

Done, healthy or on.

```example Success
<span class="ds-lozenge ds-lozenge--success">Complete</span>
<span class="ds-lozenge ds-lozenge--success">Enabled</span>
```

## Information

In progress.

```example Information
<span class="ds-lozenge ds-lozenge--information">In progress</span>
```

## Warning

Needs attention.

```example Warning
<span class="ds-lozenge ds-lozenge--warning">Warning</span>
```

## Danger

Failed or blocked.

```example Danger
<span class="ds-lozenge ds-lozenge--danger">Failed</span>
```

## Neutral

Off, inactive or pending.

```example Neutral
<span class="ds-lozenge ds-lozenge--neutral">Pending</span>
```

## Without the dot

Change pills on KPI cards turn the dot off.

```example Change pills
<span class="ds-lozenge ds-lozenge--success ds-lozenge--no-led">+X.X%</span>
<span class="ds-lozenge ds-lozenge--danger ds-lozenge--no-led">−X.X%</span>
```

## Stretched

A Lozenge hugs its label. Set to fill, it stretches across its container and its content stays centred.

```example Stretched
<div style="width:200px"><span class="ds-lozenge ds-lozenge--information ds-lozenge--fill">In progress</span></div>
```

# Specs

| Part | Value |
|---|---|
| Height | 19 |
| Radius | 999 (full round) |
| Padding | 0/10/0/8 |
| Gap | 6 |
| Dot | 6 px; Show LED turns it off |
| Width | Hugs its label; set to fill, it stretches and its content stays centred |
| Text style | `body/default` |

## Colours

Each appearance is built from its meaning's tokens: the icon colour for the dot, the text colour, the 15 % subtle fill and the 43 % border.

| Appearance | Dot | Text | Fill | Border |
|---|---|---|---|---|
| Success | `icon/success` | `text/success` | `background/success-subtle` | `border/success` |
| Information | `icon/information` | `text/information` | `background/information-subtle` | `border/information` |
| Warning | `icon/warning` | `text/warning` | `background/warning-subtle` | `border/warning` |
| Danger | `icon/danger` | `text/danger` | `background/danger-subtle` | `border/danger` |
| Neutral | `icon/default` | `text/secondary` | `background/neutral-subtle` | `border/neutral` |

## Properties

| Property | Values |
|---|---|
| Appearance | Information (default), Success, Warning, Danger, Neutral |
| Show LED | True (default), False |
| Label | Each appearance has its own: In progress, Complete, Warning, Failed, Pending; type over it for another word |

# Usage

## Usage

| Meaning | Lozenge |
|---|---|
| Done, healthy, on | Success (green): Complete, Enabled |
| In progress | Information (accent blue) |
| Needs attention | Warning (orange) |
| Failed, blocked | Danger (red) |
| Off, inactive, pending | Neutral (grey) |

- In tables, a status is a Lozenge and a category a Tag.
- Change pills on KPI cards are Lozenges with the dot off: green “+X.X%”, red “−X.X%”.

:::do
<span class="ds-lozenge ds-lozenge--neutral">Pending</span>
---
Show a state as a Lozenge, with its dot.
:::
:::dont
<span class="ds-tag">Pending</span>
---
Don't show a state as a grey Tag.
:::

## Accessibility

- **Screen reader:** the label says the state; the dot is decorative. In a table, the column header gives it context.
- **Colour:** the label carries the meaning, so the state doesn't rely on colour.
- **Contrast:** on a card, Success is 5.7:1 in light mode and 5.3:1 in dark, Information 5.3:1 and 5.4:1, Warning 4.7:1 and 5.4:1, and Danger 5.2:1 and 4.9:1. Known issue: Neutral is 4.3:1 in light mode.

## Related

- [Tag](#/components/tag)
- [Colour: status tones](#/foundations/colour)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | Colours follow the merged colour set: every status tint is 15 %; Information's fill is `background/information-subtle` (it was `accent/primary-soft`); Warning text is darker and dark-mode Danger text lighter, so every appearance but Neutral meets 4.5:1 |
| 4 Dec 2026 | Full page: each appearance as its own example, stretched, Properties and Accessibility. Information's fill is `accent/primary-soft`, as in the library (it was `status/info-surface`); the colour table is the library's. Neutral's label is Pending |
| 3 Dec 2026 | Renamed from Status Tag. Its statuses are now appearances: Complete and Enabled are Success, In Progress is Information, Error is Danger; Warning and Neutral keep their names |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a status as a pill with a dot |
