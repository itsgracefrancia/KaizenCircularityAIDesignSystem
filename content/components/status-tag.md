---
lead: A state, shown as a pill with a coloured dot.
---
# Examples

## Statuses

```example Statuses
<span class="ds-status ds-status--complete">Complete</span>
<span class="ds-status ds-status--complete">Enabled</span>
<span class="ds-status ds-status--progress">In Progress</span>
<span class="ds-status ds-status--warning">Warning</span>
<span class="ds-status ds-status--error">Error</span>
<span class="ds-status ds-status--neutral">Neutral</span>
```

## Without the dot

Change pills on KPI cards turn the dot off.

```example Change pills
<span class="ds-status ds-status--complete ds-status--no-led">+X.X%</span>
<span class="ds-status ds-status--error ds-status--no-led">−X.X%</span>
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

Each status is built from its four tones: a solid mark, a darker text tone, a translucent surface and a 43 % border.

| Status | Dot | Text | Fill | Border |
|---|---|---|---|---|
| Complete, Enabled | `status/complete` | `status/complete-text` | `status/complete-surface` | `status/complete-border` |
| In Progress | `accent/primary` | `accent/primary-deep` | `status/info-surface` | `status/info-border` |
| Warning | `status/warning` | `status/warning-text` | `status/warning-surface` | `status/warning-border` |
| Error | `status/error` | `text/destructive` | `status/error-surface` | `status/error-border` |
| Neutral | `icon/default` | `text/secondary` | `surface/badge` | `status/neutral-border` |

:::caution Not set yet
Each variant's exact tokens. This table is how the examples map the tones; there's no `status/error-text` token, so Error text uses `text/destructive`.
:::

# Usage

## Usage

| Meaning | Status Tag |
|---|---|
| Done, healthy, on | Complete or Enabled (green) |
| In progress | In Progress (accent blue) |
| Needs attention | Warning (orange) |
| Failed, blocked | Error (red) |
| Off, inactive | Neutral (grey) |

- In tables, a status is a Status Tag and a category a Tag.
- Change pills on KPI cards are Status Tags with the dot off: green “+X.X%”, red “−X.X%”.

:::do
<span class="ds-status ds-status--warning">Pending</span>
---
Show a state as a Status Tag, with its dot.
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
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a status as a pill with a dot |
