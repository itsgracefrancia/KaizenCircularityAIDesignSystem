---
lead: Shows that an area scrolls, and how much of it is in view.
---
# Examples

## Vertical

A 4 px thumb along the right edge, beside the rows that scroll, not the header. Its length is the view's share of the content.

```example Vertical
<div class="ds-table" style="position:relative;width:360px;height:200px">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell ds-cell--num" style="width:90px">Quantity</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell ds-cell--num" style="width:90px">120</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell ds-cell--num" style="width:90px">85</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item C</div><div class="ds-cell ds-cell--num" style="width:90px">240</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item D</div><div class="ds-cell ds-cell--num" style="width:90px">60</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item E</div><div class="ds-cell ds-cell--num" style="width:90px">310</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item F</div><div class="ds-cell ds-cell--num" style="width:90px">45</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item G</div><div class="ds-cell ds-cell--num" style="width:90px">150</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item H</div><div class="ds-cell ds-cell--num" style="width:90px">95</div></div>
<span class="ds-scrollbar ds-scrollbar--vertical" style="top:41px;height:79px"></span>
</div>
```

## Horizontal

Along the foot of an area that scrolls sideways, such as a table wider than its card.

```example Horizontal
<div class="ds-table" style="position:relative;width:360px">
<div class="ds-row ds-row--head"><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column A</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column B</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column C</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column D</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column E</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column F</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column G</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">Column H</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--num" style="flex:none;width:80px">10</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">11</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">12</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">13</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">14</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">15</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">16</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">17</div></div>
<div class="ds-row"><div class="ds-cell ds-cell--num" style="flex:none;width:80px">20</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">21</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">22</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">23</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">24</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">25</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">26</div><div class="ds-cell ds-cell--num" style="flex:none;width:80px">27</div></div>
<span class="ds-scrollbar ds-scrollbar--horizontal" style="left:2px;width:162px"></span>
</div>
```

## In a menu

A menu with more items than fit.

```example In a menu
<div class="ds-menu" style="position:relative;width:238px;height:160px;overflow:hidden">
<div class="ds-menu__row">Item A</div>
<div class="ds-menu__row">Item B</div>
<div class="ds-menu__row">Item C</div>
<div class="ds-menu__row">Item D</div>
<div class="ds-menu__row">Item E</div>
<div class="ds-menu__row">Item F</div>
<div class="ds-menu__row">Item G</div>
<div class="ds-menu__row">Item H</div>
<span class="ds-scrollbar ds-scrollbar--vertical" style="top:2px;height:77px"></span>
</div>
```

# Specs

## Anatomy

```tree
Scrollbar   a 4 px thumb, radius 2 (radius/small), background/scrollbar; no track
            2 inside the scroll area's border, 3 from the card's outer edge:
            along the right edge (Vertical) or the foot (Horizontal), beside the part that scrolls
            its length: the view's share of the content
```

## Properties

| Property | Values |
|---|---|
| Orientation | Vertical (default), Horizontal |

# Usage

:::decision 15 Dec 2026
The thumb takes `text/secondary`, through `background/scrollbar`, as the desktop draws it. The token was #878a90 in light mode and #98989f in dark.
:::

## Usage

- Show a thumb where an area scrolls inside a card, a menu or a list, so it's clear there's more and where the view sits.
- Put it beside the part that scrolls: a table's rows, not its header.
- Size it to the view's share of the content: a view that shows half the content has a thumb half as long as the area.

## Accessibility

- **Keyboard and screen reader:** the thumb is decorative; the area scrolls with a wheel, touch or the keyboard. Give a scroll area that holds nothing focusable `tabindex="0"` and a name, so keyboard users can reach it.
- **Contrast:** the thumb is 4.9:1 on a light card and 7.9:1 on a dark one (4.6:1 and 7.3:1 on a table header, 9.0:1 on a dark panel), above the 3:1 graphics need.

## Related

- [Table](#/components/table)
- [Dropdown menu](#/components/dropdown-menu)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: a 4 px thumb, radius 2, with no track. `background/scrollbar` takes `text/secondary` (it was #878a90 and #98989f) |
