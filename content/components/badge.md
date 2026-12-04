---
lead: A count or a short number, next to the thing it counts.
---
# Examples

## Neutral

The default, for most counts.

```example Neutral
<span class="ds-badge">8</span>
<span class="ds-badge">24</span>
```

## Information

```example Information
<span class="ds-badge ds-badge--information">8</span>
```

## Success

A gain.

```example Success
<span class="ds-badge ds-badge--success">+8</span>
```

## Warning

```example Warning
<span class="ds-badge ds-badge--warning">8</span>
```

## Danger

A loss, or a count of errors.

```example Danger
<span class="ds-badge ds-badge--danger">−8</span>
<span class="ds-badge ds-badge--danger">3</span>
```

## Information bold

Counts that need attention, such as unread items.

```example Information bold
<span class="ds-badge ds-badge--information-bold">12</span>
```

## Success bold

```example Success bold
<span class="ds-badge ds-badge--success-bold">12</span>
```

## Warning bold

```example Warning bold
<span class="ds-badge ds-badge--warning-bold">12</span>
```

## Danger bold

```example Danger bold
<span class="ds-badge ds-badge--danger-bold">99+</span>
```

## In a segment

```example Segment count
<span class="ds-segment-demo">Assigned <span class="ds-badge">3</span></span>
```

# Specs

| Part | Value |
|---|---|
| Height | 20 |
| Padding | 2/6 |
| Radius | 5 |
| Text | `tag/default` |
| Value | Numbers only: an optional + or − before, d, K or M after. Over 99 shows 99+ |

## Colours

| Appearance | Fill | Text |
|---|---|---|
| Neutral | `surface/badge` | `text/primary` |
| Information | `status/info-surface` | `accent/primary-deep` |
| Success | `status/complete-surface` | `status/complete-text` |
| Warning | `status/warning-surface` | `status/warning-text` |
| Danger | `status/error-surface` | `text/destructive` |
| Information bold | `accent/primary` | `text/on-color` |
| Success bold | `status/complete-text` | `text/on-inverse` |
| Warning bold | `status/warning-text` | `text/on-inverse` |
| Danger bold | `status/error` | `text/on-color` |

## Properties

| Property | Values |
|---|---|
| Appearance | Neutral (default), Information, Success, Warning, Danger, Information bold, Success bold, Warning bold, Danger bold |
| Value | "8" by default; numbers only |

# Usage

:::decision 4 Dec 2026
Badge has five appearances (Neutral, Information, Success, Warning, Danger) and bold versions of the last four for counts that need attention. The Segment's count is a Neutral Badge.
:::

## Usage

- Neutral by default. Colour a badge only when its number means something: green for a gain, red for a loss or for errors.
- Bold only for counts that need attention, such as unread items. One bold badge per area.
- Put the badge right after its label, 6 apart.
- A state is a [Lozenge](#/components/lozenge); a code or category is a [Tag](#/components/tag).

:::do
<span class="ds-segment-demo">Assigned <span class="ds-badge">3</span></span>
---
Use a badge for a count.
:::
:::dont
<span class="ds-segment-demo">Report <span class="ds-badge ds-badge--information-bold">New</span></span>
---
Don't put words in a badge: a state is a Lozenge.
:::

## Accessibility

- **Screen reader:** a number alone needs context. The label before it usually gives it ("Assigned, 3"); otherwise add words, such as "12 unread". Read 99+ as "more than 99".
- **Contrast:** Neutral, Information, Success and Success bold meet 4.5:1. Known issues: in light mode Warning is 2.9:1 and Warning bold 3.1:1; Danger is 3.8:1 on a card in dark mode; Information bold is 3.5:1 in light mode and 3.2:1 in dark, and Danger bold 3.6:1 and 3.4:1.

## Content guidelines

- Numbers only. Shorten large numbers: 1.2K, 3M.
- Over 99, show 99+.

## Related

- [Lozenge](#/components/lozenge)
- [Tag](#/components/tag)
- [Segment](#/components/segment)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: each appearance as its own example, Properties and Accessibility |
| 4 Dec 2026 | First version. The Segment's count is now a Neutral Badge |
