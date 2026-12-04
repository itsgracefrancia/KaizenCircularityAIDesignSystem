---
lead: A state, shown as a pill with a coloured dot.
---
# Examples

## Appearances

```example Appearances
<span class="ds-lozenge ds-lozenge--success">Success</span>
<span class="ds-lozenge ds-lozenge--information">Information</span>
<span class="ds-lozenge ds-lozenge--warning">Warning</span>
<span class="ds-lozenge ds-lozenge--danger">Danger</span>
<span class="ds-lozenge ds-lozenge--neutral">Neutral</span>
```

## Without the dot

Change pills on KPI cards turn the dot off.

```example Change pills
<span class="ds-lozenge ds-lozenge--success ds-lozenge--no-led">+X.X%</span>
<span class="ds-lozenge ds-lozenge--danger ds-lozenge--no-led">−X.X%</span>
```

# Specs

| Part | Value |
|---|---|
| Height | 19 |
| Radius | 999 (full round) |
| Padding | 0/10/0/8 |
| Gap | 6 |
| Dot | 6 px; Show LED turns it off |
| Text style | `body/default` |

## Colours

Each appearance is built from its four tones: a solid mark, a darker text tone, a translucent surface and a 43 % border.

| Appearance | Dot | Text | Fill | Border |
|---|---|---|---|---|
| Success | `status/complete` | `status/complete-text` | `status/complete-surface` | `status/complete-border` |
| Information | `accent/primary` | `accent/primary-deep` | `status/info-surface` | `status/info-border` |
| Warning | `status/warning` | `status/warning-text` | `status/warning-surface` | `status/warning-border` |
| Danger | `status/error` | `text/destructive` | `status/error-surface` | `status/error-border` |
| Neutral | `icon/default` | `text/secondary` | `surface/badge` | `status/neutral-border` |

:::caution Not set yet
Each appearance's exact tokens. This table is how the examples map the tones; there's no `status/error-text` token, so Danger text uses `text/destructive`.
:::

# Usage

## Usage

| Meaning | Lozenge |
|---|---|
| Done, healthy, on | Success (green): Complete, Enabled |
| In progress | Information (accent blue) |
| Needs attention | Warning (orange) |
| Failed, blocked | Danger (red) |
| Off, inactive | Neutral (grey) |

- In tables, a status is a Lozenge and a category a Tag.
- Change pills on KPI cards are Lozenges with the dot off: green “+X.X%”, red “−X.X%”.

:::do
<span class="ds-lozenge ds-lozenge--warning">Pending</span>
---
Show a state as a Lozenge, with its dot.
:::
:::dont
<span class="ds-tag">Pending</span>
---
Don't show a state as a grey Tag.
:::

## Related

- [Tag](#/components/tag)
- [Colour: status tones](#/foundations/colour)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | Renamed from Status Tag. Its statuses are now appearances: Complete and Enabled are Success, In Progress is Information, Error is Danger; Warning and Neutral keep their names |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a status as a pill with a dot |
