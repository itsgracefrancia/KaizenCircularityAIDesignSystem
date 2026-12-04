---
lead: Grey shapes that hold the place of content while it loads, so the layout doesn't jump.
---
# Examples

## Text line

12 high, as wide as the text it stands for.

```example Text line
<span class="ds-skeleton ds-skeleton--text"></span>
```

## Avatar

```example Avatar
<span class="ds-skeleton ds-skeleton--avatar"></span>
```

## Block

An image, a card or a graph.

```example Block
<span class="ds-skeleton ds-skeleton--block"></span>
```

## Shimmering

A highlight moves across the shapes, for loads that take more than a moment.

```example Shimmering
<div class="ds-skeleton-row"><span class="ds-skeleton ds-skeleton--avatar is-shimmering"></span><span class="ds-skeleton-stack"><span class="ds-skeleton ds-skeleton--text is-shimmering" style="width:180px"></span><span class="ds-skeleton ds-skeleton--text is-shimmering" style="width:120px"></span></span></div>
```

## A list loading

Shaped like the rows that will arrive.

```example List rows {block}
<div class="ds-table">
  <div class="ds-row ds-row--head"><span class="ds-cell" style="flex:2">Name</span><span class="ds-cell" style="flex:1">Role</span></div>
  <div class="ds-row"><span class="ds-cell" style="flex:2"><span class="ds-skeleton" style="width:20px;height:20px"></span><span class="ds-skeleton ds-skeleton--text" style="width:120px"></span></span><span class="ds-cell" style="flex:1"><span class="ds-skeleton ds-skeleton--text" style="width:70px"></span></span></div>
  <div class="ds-row"><span class="ds-cell" style="flex:2"><span class="ds-skeleton" style="width:20px;height:20px"></span><span class="ds-skeleton ds-skeleton--text" style="width:150px"></span></span><span class="ds-cell" style="flex:1"><span class="ds-skeleton ds-skeleton--text" style="width:60px"></span></span></div>
  <div class="ds-row"><span class="ds-cell" style="flex:2"><span class="ds-skeleton" style="width:20px;height:20px"></span><span class="ds-skeleton ds-skeleton--text" style="width:100px"></span></span><span class="ds-cell" style="flex:1"><span class="ds-skeleton ds-skeleton--text" style="width:80px"></span></span></div>
</div>
```

# Specs

| Part | Value |
|---|---|
| Fill | `surface/skeleton` |
| Radius | 5 |
| Text line | 12 high; as wide as the text it stands for |
| Avatar | 39 × 39, or the avatar's size |
| Block | Any size: an image, a card, a graph |
| Shimmer | A `surface/skeleton-subtle` highlight that crosses the shape every 1.5 s; still when motion is reduced |

## Properties

| Property | Values |
|---|---|
| Shape | Text line (default), Avatar, Block |
| Shimmering | False (default), True |

# Usage

:::decision 4 Dec 2026
Skeleton has three shapes and an optional shimmer, in two new colour tokens: `surface/skeleton` and `surface/skeleton-subtle`.
:::

## Usage

- Use it when a page, table or card loads and its layout is known.
- Match the content: the same rows, the same widths, roughly the same text lengths.
- Replace the whole skeleton at once when the content arrives.
- Don't put a [Spinner](#/components/spinner) over a skeleton.

:::do
<div class="ds-skeleton-row"><span class="ds-skeleton ds-skeleton--avatar"></span><span class="ds-skeleton-stack"><span class="ds-skeleton ds-skeleton--text" style="width:140px"></span><span class="ds-skeleton ds-skeleton--text" style="width:90px"></span></span></div>
---
Shape the skeleton like the content that will arrive.
:::
:::dont
<span class="ds-skeleton" style="width:120px;height:39px"></span>
---
Don't stand a skeleton in for a button or other control.
:::

## Accessibility

- **Screen reader:** hide the shapes (`aria-hidden="true"`) and mark the area busy (`aria-busy="true"`) until the content arrives. For a long load, announce "Loading" once.
- **Motion:** the shimmer stops when reduced motion is on.
- **Contrast:** no minimum: the shapes stand in for content and carry no information.

## Related

- [Spinner](#/components/spinner)
- [Progress bar](#/components/progress-bar)
- [Colour](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: each shape as its own example, Properties and Accessibility |
| 4 Dec 2026 | First version, with `surface/skeleton` and `surface/skeleton-subtle` |
