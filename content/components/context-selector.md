---
lead: Switches the location or unit a whole page is about. It sits in the app bar, after the title.
---
# Examples

## Default

A code box and a name, then a chevron.

```example Default
<span class="ds-context" role="button" aria-haspopup="listbox" aria-expanded="false"><span class="ds-context__code">WH-01</span><span class="ds-context__name">Warehouse 01, North</span><i class="i" data-i="expand_more"></i></span>
```

## Open

While its menu is open, below it at the same width.

```example Open
<span class="ds-anchor">
<span class="ds-context is-open" role="button" aria-haspopup="listbox" aria-expanded="true"><span class="ds-context__code">WH-01</span><span class="ds-context__name">Warehouse 01, North</span><i class="i" data-i="expand_more"></i></span>
<div class="ds-menu ds-menu--selector" role="listbox">
<div class="ds-menu__group">Warehouses</div>
<div class="ds-menu__row ds-menu__row--control is-selected" role="option" aria-selected="true"><span class="ds-menu__code">WH-01</span><span class="ds-menu__fill">Warehouse 01, North</span><i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row ds-menu__row--control is-hover" role="option"><span class="ds-menu__code">WH-02</span><span class="ds-menu__fill">Warehouse 02, South</span></div>
<div class="ds-menu__row ds-menu__row--control" role="option"><span class="ds-menu__code">WH-03</span><span class="ds-menu__fill">Warehouse 03, East</span></div>
<div class="ds-menu__group" style="padding-top:10px">Offices</div>
<div class="ds-menu__row ds-menu__row--control" role="option"><span class="ds-menu__code">OF-01</span><span class="ds-menu__fill">Head office</span></div>
</div>
</span>
```

## Without the code

```example Without the code
<span class="ds-context ds-context--no-code" role="button" aria-haspopup="listbox"><span class="ds-context__name">Warehouse 01, North</span><i class="i" data-i="expand_more"></i></span>
```

## In the app bar

After the title Chip, 10 apart.

```example In the app bar {block}
<div class="ds-appbar-demo"><span><span class="ds-btn ds-btn--icon" aria-label="Open the menu"><i class="i" data-i="dehaze"></i></span><span class="chip">Stock</span><span class="ds-context"><span class="ds-context__code">WH-01</span><span class="ds-context__name">Warehouse 01, North</span><i class="i" data-i="expand_more"></i></span></span><span><span class="ds-avatar ds-avatar--default" aria-hidden="true">FL</span></span></div>
```

# Specs

## Anatomy

```tree
Context selector   352 × 39, padding 0/16/0/0, gap 16
                   background/input, 1 px border/default, radius 5
  Code             padding 0/16, background/chip, a 1 px border/default at the right; Heading
  Name             Heading, text/primary
  Chevron          expand_more, 19
```

The selector is 352 × 39 on both platforms. The code and the name are `Heading` on both: 16/23 on the tablet and 16/20 on the desktop.

## States

| State | Look |
|---|---|
| Default | 1 px `border/default` |
| Open | 2 px `border/focus`, while its menu is open |

## Its menu

| Part | Value |
|---|---|
| Menu | As wide as the selector (352), 6 below it (6 above when there isn't room below), padding 10/0; a [Dropdown menu](#/components/dropdown-menu) surface |
| Group label | `Label caps`, `text/tertiary` |
| Row | A code and name item: 38 high, padding 0/16, gap 10; the code in a 56 column (`text/secondary`), the name in `text/primary` |
| Hover | `background/hover` |
| Selected | `background/menu-selected`, code and name in `Body strong`, a check |

## Properties

| Property | Values |
|---|---|
| State | Default, Open |
| Code, Show code | Shown by default |
| Name | The location or unit |

# Usage

## Usage

- Use the Context selector on pages about one location or unit. Changing it changes the whole page to the new one.
- Show the code when people know places by their codes.
- Group the menu's options when there are kinds of place, as in the example.

## Accessibility

- **Keyboard:** Tab moves to the selector; Enter, Space or Down opens the menu. The arrow keys move through the options, Enter picks one and Escape closes the menu.
- **Screen reader:** a button with `aria-haspopup="listbox"` and `aria-expanded`, named by what it picks and its value: "Location: WH-01, Warehouse 01, North". After a change, announce the new location.
- **Contrast:** the code and name meet 4.5:1. Known issue: the Open border is 1.9:1 in light mode.

## Related

- [App bar](#/patterns/app-bar), [Chip](#/components/chip)
- [Dropdown menu](#/components/dropdown-menu), [Select](#/components/select)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 352 × 39 on both platforms, the code and name in `Heading` (16/20 on the desktop). Show code in sentence case |
| 18 Dec 2026 | The menu opens 6 above the selector when there isn't room below, as every menu does. Padding and gap on the even scale: the selector's padding is 0/16/0/0 with a 16 gap, the code box's 0/16 (were 15) |
| 17 Dec 2026 | Its menu's rows have 16 at the sides (were 15), and the menu opens 6 below the selector (was 5), as every menu does |
| 4 Dec 2026 | Full page: Default, Open with its menu, without the code, in the app bar; specs, usage and accessibility |
| 4 Dec 2026 | Its menu's rows hover in `surface/menu-hover` |
| 3 Dec 2026 | Added to the catalogue |
