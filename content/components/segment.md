---
lead: One option in a Segmented control. Use it only inside one.
---
# Examples

## Selected

Raised, with a bold label.

```example Selected
<span class="ds-segmented"><span class="ds-segment is-selected">List</span></span>
```

## Unselected

```example Unselected
<span class="ds-segmented"><span class="ds-segment is-selected">List</span><span class="ds-segment">Map</span></span>
```

## With a count

```example With a count
<span class="ds-segmented"><span class="ds-segment is-selected">Assigned <span class="ds-badge">3</span></span><span class="ds-segment">Done <span class="ds-badge">12</span></span></span>
```

## With an icon

```example With an icon
<span class="ds-segmented"><span class="ds-segment is-selected"><i class="i" data-i="light_mode"></i>Light</span><span class="ds-segment"><i class="i" data-i="dark_mode"></i>Dark</span></span>
```

# Specs

## Anatomy

```tree
Segment    30 high, padding 4/10, gap 6, radius 7
  Icon     optional, 16, icon/default
  Label    Body, text/secondary; selected: Body strong, text/primary
  Badge    optional, Neutral
```

## States

| State | Fill | Border | Label |
|---|---|---|---|
| Selected | `background/control-raised` | 1 px `border/tab-selected` | `Body strong`, `text/primary` |
| Unselected | None | None | `Body`, `text/secondary` |

## Properties

| Property | Values |
|---|---|
| Selected | True (default), False |
| Label | The option |
| Show Badge | Off by default; set the count on the nested Badge |
| Show Icon, Icon | Off by default |

# Usage

## Usage

- Use segments only inside a [Segmented control](#/components/segmented-control).
- Icons are optional. Use them on all the segments of a control or on none.
- A count is a Neutral [Badge](#/components/badge).

## Accessibility

- Each segment is a `role="radio"` in the control's radiogroup, named by its label.
- An icon next to a label is decorative: hide it from screen readers.
- See [Segmented control](#/components/segmented-control) for keyboard use and contrast.

## Related

- [Segmented control](#/components/segmented-control), [Badge](#/components/badge)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | The count follows the Badge: SemiBold (it was Regular) |
| 4 Dec 2026 | The icon example is Light and Dark, with `light_mode` and `dark_mode`: `list` and `map` aren't in the icon set |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 4 Dec 2026 | The count is a nested Neutral Badge; the Badge text property was removed |
| 3 Dec 2026 | Renamed from Tab |
