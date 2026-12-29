---
lead: An item in the navigation drawer or a side nav. The current page's item is selected.
---
# Examples

## Selected

```example Selected
<span class="ds-nav-item is-selected" aria-current="page"><i class="i" data-i="house"></i>Home</span>
```

## Unselected

```example Unselected
<span class="ds-nav-item"><i class="i" data-i="description"></i>Reports</span>
```

## With a text icon

A short code instead of an icon, such as a location's code. The item is 43 high.

```example With a text icon
<span class="ds-nav-item is-selected" aria-current="page"><span class="ds-nav-item__text-icon">WH1</span>Warehouse 1</span>
<span class="ds-nav-item"><span class="ds-nav-item__text-icon">WH2</span>Warehouse 2</span>
```

## Compact

31 high, for dense lists.

```example Compact
<span class="ds-nav-item ds-nav-item--compact is-selected" aria-current="page"><i class="i" data-i="house"></i>Home</span>
<span class="ds-nav-item ds-nav-item--compact"><i class="i" data-i="description"></i>Reports</span>
<span class="ds-nav-item ds-nav-item--compact"><span class="ds-nav-item__text-icon">WH2</span>Warehouse 2</span>
```

## In the navigation drawer

Groups of items under `Label caps` labels, 10 apart. Sign out is in destructive text.

```example In the navigation drawer
<nav class="ds-nav-col" aria-label="Main">
<div class="ds-nav-group"><span class="ds-nav-group__label">Overview</span>
<a class="ds-nav-item is-selected" aria-current="page"><i class="i" data-i="house"></i>Home</a>
<a class="ds-nav-item"><i class="i" data-i="description"></i>Reports</a></div>
<div class="ds-nav-group"><span class="ds-nav-group__label">Locations</span>
<a class="ds-nav-item"><span class="ds-nav-item__text-icon">WH1</span>Warehouse 1</a>
<a class="ds-nav-item"><span class="ds-nav-item__text-icon">WH2</span>Warehouse 2</a></div>
<div class="ds-nav-group">
<a class="ds-nav-item"><i class="i" data-i="settings"></i>Settings</a>
<a class="ds-nav-item ds-nav-item--danger"><i class="i" data-i="logout"></i>Sign out</a></div>
</nav>
```

# Specs

## Anatomy

```tree
Menu item    238 wide (fills the drawer column), padding 10, gap 10, radius 5
             39 high with an icon, 43 with a text icon (40 on the desktop); Compact 31 (padding 6/10)
  Icon       19 (16 Compact), or
  Text icon  Heading (Body strong Compact); text/secondary, text/information when selected
  Label      Body, text/primary
```

## States

| State | Fill | Label |
|---|---|---|
| Selected | `background/selected` | `Body strong`, `text/selected` |
| Unselected | None | `Body`, `text/primary` |

## Properties

| Property | Values |
|---|---|
| Selected | True (default), False |
| Spacing | Default, Compact |
| Show icon | Shown by default; swap the nested icon |
| Show text icon, Text icon | Off by default; turn the icon off when you use it |
| Label | The page's name |

# Usage

## Usage

- Use Menu items for the app's navigation: the drawer and side navs. For actions on a thing, use a [Dropdown menu](#/components/dropdown-menu).
- The selected item is the current page. Only one is selected.
- Use an icon or a text icon on every item in a group, not a mix.
- Labels are the pages' names, as the title [Chip](#/components/chip) shows them.

## Accessibility

- **Keyboard:** Tab moves through the items; Enter opens the page.
- **Screen reader:** items are links in a `nav` named "Main". The selected item has `aria-current="page"`. Hide icons; a text icon is read as part of the label, so keep it short or hide it if the label already says it.
- **Contrast:** labels meet 4.5:1, including the selected label on its fill (5.7:1 in light mode). The selection is also shown by the fill and the bold label, not by colour alone.

## Related

- [Navigation drawer](#/patterns/navigation-drawer), [Chip](#/components/chip)
- [Dropdown menu](#/components/dropdown-menu)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 39 high with an icon and Compact 31 on both platforms; with a text icon, 40 on the desktop (43 on the tablet). Property names in sentence case; the icon is swapped on the nested icon, not through a property |
| 4 Dec 2026 | Full page: an example of each state and size, the text icon and the drawer; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Navigation Button; Size is now Spacing |
