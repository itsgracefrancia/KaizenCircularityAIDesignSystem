---
lead: A count or a short value, next to what it describes.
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

## Short value

A badge can hold a short value, such as a time. {{decision:14 Dec 2026}}

```example Short value
<span class="ds-badge ds-badge--information-bold">Due 9:05 AM</span>
<span class="ds-badge">Due 9:05 AM</span>
```

## In a segment

```example Segment count
<span class="ds-segment-demo">Assigned <span class="ds-badge">3</span></span>
```

# Specs

| Part | Value |
|---|---|
| Height | 20 on the tablet, 22 on the desktop (it follows the Badge style) |
| Padding | 2/6 |
| Radius | 5 |
| Text | `Badge` |
| Value | A number (an optional + or − before; d, K or M after; over 99 shows 99+) or a short value, such as a time |

## Colours

| Appearance | Fill | Text |
|---|---|---|
| Neutral | `background/neutral-subtle` | `text/primary` |
| Information | `background/information-subtle` | `text/information` |
| Success | `background/success-subtle` | `text/success` |
| Warning | `background/warning-subtle` | `text/warning` |
| Danger | `background/danger-subtle` | `text/danger` |
| Information bold | `background/information-bold` | `text/on-bold` |
| Success bold | `background/success-bold` | `text/inverse` |
| Warning bold | `background/warning-bold` | `text/inverse` |
| Danger bold | `background/danger-bold` | `text/on-bold` |

## Properties

| Property | Values |
|---|---|
| Appearance | Neutral (default), Information, Success, Warning, Danger, Information bold, Success bold, Warning bold, Danger bold |
| Value | "8" by default; a number or a short value |

# Usage

:::decision 4 Dec 2026
Badge has five appearances (Neutral, Information, Success, Warning, Danger) and bold versions of the last four for counts that need attention. The Segment's count is a Neutral Badge.
:::

## Usage

- Neutral by default. Colour a badge only when its number means something: green for a gain, red for a loss or for errors.
- Bold only for counts that need attention, such as unread items. One bold badge per area.
- Put the badge right after its label, 6 apart.
- A badge can hold a short value, such as a time (“Due 9:05 AM”).
- A state is a [Lozenge](#/components/lozenge); a code or category is a [Tag](#/components/tag).

:::do
<span class="ds-segment-demo">Assigned <span class="ds-badge">3</span></span>
---
Use a badge for a count.
:::
:::dont
<span class="ds-segment-demo">Report <span class="ds-badge ds-badge--information-bold">New</span></span>
---
Don't put a state in a badge: a state is a Lozenge.
:::

## Accessibility

- **Screen reader:** a number alone needs context. The label before it usually gives it ("Assigned, 3"); otherwise add words, such as "12 unread". Read 99+ as "more than 99".
- **Contrast:** Neutral, Information, Success, Warning and Danger meet 4.5:1 in both modes (Warning is 4.7:1 in light mode; Danger 4.9:1 on a card in dark), and so do Success bold, Warning bold (5.2:1 in light mode) and Danger bold (4.8:1 in both modes). Known issue: Information bold is 3.5:1 in light mode and 3.2:1 in dark.

## Content guidelines

- A number or a short value. Shorten large numbers: 1.2K, 3M.
- Over 99, show 99+.

## Related

- [Lozenge](#/components/lozenge)
- [Tag](#/components/tag)
- [Segment](#/components/segment)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | A badge can hold a short value, such as a time (it was numbers only). It's 20 high on the tablet and 22 on the desktop |
| 14 Dec 2026 | The value is SemiBold on both platforms (it was Regular on the tablet) |
| 14 Dec 2026 | The value takes the Badge text style, with no extra tracking |
| 14 Dec 2026 | Colours follow the merged colour set: Warning and Danger meet 4.5:1, Warning bold fills with the darker `text/warning`, and Danger bold with `background/danger-bold`, #e0202a in both modes (4.8:1) |
| 4 Dec 2026 | Full page: each appearance as its own example, Properties and Accessibility |
| 4 Dec 2026 | First version. The Segment's count is now a Neutral Badge |
