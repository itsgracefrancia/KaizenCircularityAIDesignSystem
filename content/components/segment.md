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

## With a live dot

Marks the option that's live now, such as the current shift. {{decision:14 Dec 2026}}

```example With a live dot
<span class="ds-segmented"><span class="ds-segment is-selected"><span class="ds-segment__dot"></span>Day shift</span><span class="ds-segment">Night shift</span></span>
```

# Specs

## Anatomy

```tree
Segment    fills its control's height, 37 (Default) or 29 (Compact)
           padding 4/10, gap 6, radius 7
  Live dot optional, 6, icon/success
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
| Show live dot | Off by default |
| Show icon, Icon | Off by default |
| Show badge | Off by default; set the count on the nested Badge |

# Usage

## Usage

- Use segments only inside a [Segmented control](#/components/segmented-control).
- Icons are optional. Use them on all the segments of a control or on none.
- A count is a Neutral [Badge](#/components/badge).
- A live dot marks the one option that's live now, such as the current shift.

## Accessibility

- Each segment is a `role="radio"` in the control's radiogroup, named by its label.
- An icon next to a label is decorative: hide it from screen readers.
- The live dot isn't read out: add “live” to the segment's name, such as “Day shift, live”.
- Known issue: the live dot is 2.2:1 on a selected segment in light mode, under the 3:1 that graphics need (5.5:1 in dark). The label carries the meaning.
- See [Segmented control](#/components/segmented-control) for keyboard use and contrast.

## Related

- [Segmented control](#/components/segmented-control), [Badge](#/components/badge)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | A live dot (Show live dot). The segment fills its control's height: 37 or 29 (was 30). Properties in sentence case: Show icon, Show badge |
| 14 Dec 2026 | The count follows the Badge: SemiBold (it was Regular) |
| 4 Dec 2026 | The icon example is Light and Dark, with `light_mode` and `dark_mode`: `list` and `map` aren't in the icon set |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 4 Dec 2026 | The count is a nested Neutral Badge; the Badge text property was removed |
| 3 Dec 2026 | Renamed from Tab |
