---
lead: A choice of a few options in one strip, such as a view, a theme or a zoom level.
---
# Examples

## Two segments

```example Two segments
<span class="ds-segmented" role="radiogroup" aria-label="View"><span class="ds-segment is-selected" role="radio" aria-checked="true">List</span><span class="ds-segment" role="radio" aria-checked="false">Map</span></span>
```

## Three segments

```example Three segments
<span class="ds-segmented" role="radiogroup" aria-label="Theme"><span class="ds-segment is-selected" role="radio" aria-checked="true">System</span><span class="ds-segment" role="radio" aria-checked="false">Light</span><span class="ds-segment" role="radio" aria-checked="false">Dark</span></span>
```

## More segments

As many segments as fit. {{decision:14 Dec 2026}}

```example Five segments
<span class="ds-segmented" role="radiogroup" aria-label="Zoom"><span class="ds-segment is-selected" role="radio" aria-checked="true">Day</span><span class="ds-segment" role="radio" aria-checked="false">Week</span><span class="ds-segment" role="radio" aria-checked="false">Month</span><span class="ds-segment" role="radio" aria-checked="false">Quarter</span><span class="ds-segment" role="radio" aria-checked="false">Year</span></span>
```

## Compact

31 high, the Compact button's height. {{decision:14 Dec 2026}}

```example Compact
<span class="ds-segmented ds-segmented--compact" role="radiogroup" aria-label="View"><span class="ds-segment is-selected" role="radio" aria-checked="true">Day</span><span class="ds-segment" role="radio" aria-checked="false">Week</span><span class="ds-segment" role="radio" aria-checked="false">Month</span></span>
```

## With counts

Each segment can show a Neutral [Badge](#/components/badge).

```example With counts
<span class="ds-segmented" role="radiogroup" aria-label="Tasks"><span class="ds-segment is-selected" role="radio" aria-checked="true">Assigned <span class="ds-badge">3</span></span><span class="ds-segment" role="radio" aria-checked="false">Done <span class="ds-badge">12</span></span></span>
```

## With icons

```example With icons
<span class="ds-segmented" role="radiogroup" aria-label="Theme"><span class="ds-segment is-selected" role="radio" aria-checked="true"><i class="i" data-i="computer"></i>System</span><span class="ds-segment" role="radio" aria-checked="false"><i class="i" data-i="light_mode"></i>Light</span><span class="ds-segment" role="radio" aria-checked="false"><i class="i" data-i="dark_mode"></i>Dark</span></span>
```

## Filling the width

Set the control to fill its container; the segments share the width.

```example Filling the width
<span class="ds-segmented ds-segmented--fill"><span class="ds-segment is-selected">Assigned</span><span class="ds-segment">Done</span></span>
```

# Specs

## Anatomy

```tree
Segmented control   39 high (Default) or 31 (Compact): the button heights
                    hugs its segments; background/tab-strip, radius 8, padding 1, gap 2
  Segment           fills the height, 37 or 29; padding 4/10, gap 6, radius 7
```

See [Segment](#/components/segment) for the segment's states.

## Properties

| Property | Values |
|---|---|
| Segments | 2 (default), 3, 4, 5. Set each nested Segment: Label, Selected, Show live dot, Show icon, Show badge |
| Spacing | Default (default), Compact |
| Width | Hug (default); Fill: the segments stretch to fill the width you set |

# Usage

:::decision 14 Dec 2026
A segmented control takes as many segments as fit (it was two or three). Its heights are the buttons': Default 39 and Compact 31 (the tablet's was 32).
:::

## Usage

- Use a segmented control for a few options that switch a view or a mode, and take effect at once.
- Give it the height of the buttons beside it: Default or Compact.
- One segment is always selected.
- Keep labels to one or two words, and about the same length.
- For more options, or for a choice that's saved with a form, use a [Select](#/components/select) or [Radio cards](#/components/radio-card).

## Accessibility

- **Keyboard:** Tab moves to the selected segment. The arrow keys move the selection.
- **Screen reader:** use `role="radiogroup"` with a name, such as "Theme", and `role="radio"` on each segment. A count is read after the label; add words if the number alone isn't clear, such as "3 assigned".
- **Contrast:** labels meet 4.5:1. The selected segment's fill and border are faint against the strip (1.1:1 in light mode), but its label also turns bold and primary, so the selection doesn't rely on the fill.

## Related

- [Segment](#/components/segment), [Badge](#/components/badge)
- [Radio card](#/components/radio-card), [Select](#/components/select)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | One segmented control for the tablet and the desktop: as many segments as fit (was 1 to 3), and Default 39 and Compact 31 high, the button heights (was 32). The library's one-segment building block is gone |
| 14 Dec 2026 | Counts follow the Badge: SemiBold (they were Regular) |
| 4 Dec 2026 | System uses `computer`, from the icon set (was `devices`) |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 4 Dec 2026 | The count is a Neutral Badge |
| 3 Dec 2026 | Renamed from Tab Switcher |
