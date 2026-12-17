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

## Bold

A state that needs attention now. Each tone has a bold: a solid fill, with the dot in the label colour. {{decision:14 Dec 2026}} Off target alone isn't enough: behind schedule or plan keeps the tint. See [Colour](#/foundations/colour).

```example Bold
<span class="ds-lozenge ds-lozenge--information-bold">In progress</span>
<span class="ds-lozenge ds-lozenge--success-bold">Complete</span>
<span class="ds-lozenge ds-lozenge--warning-bold">Warning</span>
<span class="ds-lozenge ds-lozenge--danger-bold">Failed</span>
```

## Category

A type that has a colour elsewhere on the screen, such as in a chart or a timeline: a grey pill whose dot takes the type's colour, `chart/category-1` to `chart/category-12`. {{decision:14 Dec 2026}}

```example Category
<span class="ds-lozenge ds-lozenge--category" style="--st-mark: var(--chart-category-4)">Maintenance</span>
<span class="ds-lozenge ds-lozenge--category" style="--st-mark: var(--chart-category-3)">Inspection</span>
<span class="ds-lozenge ds-lozenge--category" style="--st-mark: var(--chart-category-8)">Cleaning</span>
```

## AI

A state the AI suggests. {{decision:14 Dec 2026}}

```example AI
<span class="ds-lozenge ds-lozenge--ai">Suggested</span>
```

## Icon before

An icon before the label, in the dot's place, such as `warning` on a live reading out of range. Small (16), in the label colour; the dot is off. {{decision:17 Dec 2026}}

```example Icon before
<span class="ds-lozenge ds-lozenge--danger-bold ds-lozenge--no-led"><i class="i" data-i="warning"></i>Out of range</span>
<span class="ds-lozenge ds-lozenge--large ds-lozenge--danger-bold ds-lozenge--no-led"><i class="i" data-i="warning"></i>Out of range</span>
```

## Icon after

An icon after the label, such as `edit` on a state changed by hand. Small (16), in the label colour. {{decision:14 Dec 2026}}

```example Icon after
<span class="ds-lozenge ds-lozenge--success">Confirmed<i class="i" data-i="edit"></i></span>
```

## Large

26 high, with `Reading` text, for live screens read from a distance. {{decision:14 Dec 2026}}

```example Large
<span class="ds-lozenge ds-lozenge--large ds-lozenge--information">In progress</span>
<span class="ds-lozenge ds-lozenge--large ds-lozenge--warning">Warning</span>
<span class="ds-lozenge ds-lozenge--large ds-lozenge--ai">Suggested</span>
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
| Height | 19 on the tablet, 22 on the desktop (`size/lozenge`); Large 26 on both (`size/lozenge-large`) |
| Radius | 999 (full round) |
| Padding | 0/10/0/8, or 0/10 without the dot; Large 0/12/0/10, or 0/12 without the dot |
| Gap | 6; Large 8 |
| Dot | 6 px, Large 8 px; Show LED turns it off |
| Icon before | Small (16), in the label colour, in the dot's place: the dot is off, so the padding is the one without it; off by default |
| Icon after | Small (16), in the label colour; off by default |
| Width | Hugs its label; set to fill, it stretches and its content stays centred |
| Text style | `Body`; Large `Reading` |

## Colours

Each appearance is built from its meaning's tokens: the icon colour for the dot, the text colour, the 15 % subtle fill and the 43 % border. A bold has a solid fill, its dot in the label colour and no border.

| Appearance | Dot | Text | Fill | Border |
|---|---|---|---|---|
| Success | `icon/success` | `text/success` | `background/success-subtle` | `border/success` |
| Information | `icon/information` | `text/information` | `background/information-subtle` | `border/information` |
| Warning | `icon/warning` | `text/warning` | `background/warning-subtle` | `border/warning` |
| Danger | `icon/danger` | `text/danger` | `background/danger-subtle` | `border/danger` |
| Neutral | `icon/default` | `text/secondary` | `background/neutral-subtle` | `border/neutral` |
| Information bold | `text/on-bold` | `text/on-bold` | `background/information-bold` | — |
| Success bold | `text/inverse` | `text/inverse` | `background/success-bold` | — |
| Warning bold | `text/inverse` | `text/inverse` | `background/warning-bold` | — |
| Danger bold | `text/on-bold` | `text/on-bold` | `background/danger-bold` | — |
| Category | `chart/category-1` to `chart/category-12` | `text/secondary` | `background/neutral-subtle` | `border/neutral` |
| AI | `icon/ai` | `text/ai` | `background/ai-subtle` | `border/ai` |

## Properties

| Property | Values |
|---|---|
| Appearance | Information (default), Success, Warning, Danger, Neutral, Information bold, Success bold, Warning bold, Danger bold, Category, AI |
| Size | Default (default), Large |
| Show LED | True (default), False; False with Icon before |
| Icon before, Icon after | Off by default; both show the Icon, `edit` by default |
| Label | “In progress” by default; type the state |

# Usage

## Usage

| Meaning | Lozenge |
|---|---|
| Done, healthy, on | Success (green): Complete, Enabled |
| In progress | Information (accent blue) |
| Needs attention | Warning (orange) |
| Failed, blocked | Danger (red) |
| Off, inactive, pending | Neutral (grey) |
| Needs attention now | The bold of its tone |
| A type with a colour key | Category |
| Suggested by the AI | AI |

- In tables, a status is a Lozenge and a category a Tag.
- Change pills on KPI cards are Lozenges with the dot off: green “+X.X%”, red “−X.X%”.
- Large lozenges are for live screens read from a distance.
- Use a bold sparingly: one per area, for the state that needs attention now.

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

- **Screen reader:** the label says the state; the dot and icons are decorative. In a table, the column header gives it context.
- **Colour:** the label carries the meaning, so the state doesn't rely on colour.
- **Contrast:** on a card, Success is 5.7:1 in light mode and 5.3:1 in dark, Information 5.3:1 and 5.4:1, Warning 4.7:1 and 5.4:1, and Danger 5.2:1 and 4.9:1. Bold: Danger is 4.8:1 in both modes, Success 6.4:1 and 8.4:1, Warning 5.2:1 and 8.4:1. AI is 4.6:1 and 5.2:1. Category uses Neutral's label; its dot isn't the only cue, since the label names the type. Known issues: Neutral and Category are 4.3:1 in light mode; Information bold is 3.5:1 in light mode and 3.2:1 in dark.

## Related

- [Tag](#/components/tag)
- [Colour: status tones](#/foundations/colour)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 17 Dec 2026 | New: Icon before, a Small (16) icon in the dot's place, in the label colour |
| 14 Dec 2026 | One lozenge for the tablet and the desktop: 19 high on the tablet, 22 on the desktop. New: a bold for every tone, Category, AI, Icon after and a Large size (26) |
| 14 Dec 2026 | Colours follow the merged colour set: every status tint is 15 %; Information's fill is `background/information-subtle` (it was `accent/primary-soft`); Warning text is darker and dark-mode Danger text lighter, so every appearance but Neutral meets 4.5:1 |
| 4 Dec 2026 | Full page: each appearance as its own example, stretched, Properties and Accessibility. Information's fill is `accent/primary-soft`, as in the library (it was `status/info-surface`); the colour table is the library's. Neutral's label is Pending |
| 3 Dec 2026 | Renamed from Status Tag. Its statuses are now appearances: Complete and Enabled are Success, In Progress is Information, Error is Danger; Warning and Neutral keep their names |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a status as a pill with a dot |
