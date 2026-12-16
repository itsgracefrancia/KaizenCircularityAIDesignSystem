---
lead: Google's Material icons, the Material Symbols set (Outlined), one set for the tablet and the desktop, in three sizes. The full set and what each icon means are in Foundations.
---
# Examples

## Sizes

Small 16, Default 19 and Large 24.

```example Sizes
<span class="ds-icon-sizes"><span><i class="i" data-i="search" style="font-size:16px"></i>Small, 16</span><span><i class="i" data-i="search" style="font-size:19px"></i>Default, 19</span><span><i class="i" data-i="search" style="font-size:24px"></i>Large, 24</span></span>
```

## In rows and fields

Default, 19, in `icon/default`.

```example In rows and fields
<span class="ds-input" style="width:220px"><i class="i" data-i="search"></i><span class="ph">Search</span></span>
<div class="ds-menu" style="width:200px"><div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div><div class="ds-menu__row"><i class="i" data-i="content_copy"></i>Duplicate</div></div>
```

## In lozenges and chips

Small, 16. {{decision:14 Dec 2026}}

```example In lozenges and chips
<span class="ds-chip">Role<i class="i" data-i="expand_more"></i></span>
```

## In buttons

Icons in buttons take the button's text colour.

```example In buttons
<span class="ds-btn ds-btn--primary"><i class="i" data-i="add"></i>Add user</span>
<span class="ds-btn"><i class="i" data-i="content_copy"></i>Duplicate</span>
<span class="ds-btn ds-btn--danger"><i class="i" data-i="delete_forever"></i>Delete</span>
<span class="ds-btn ds-btn--icon" aria-label="More actions"><i class="i" data-i="more_horiz"></i></span>
```

## Large

For Flag icons and the Empty state.

```example Large
<i class="i" data-i="check_circle" style="font-size:24px;color:var(--icon-success)"></i>
<i class="i" data-i="info" style="font-size:24px;color:var(--icon-information)"></i>
<i class="i" data-i="warning" style="font-size:24px;color:var(--icon-warning)"></i>
<i class="i" data-i="error" style="font-size:24px;color:var(--icon-danger)"></i>
```

# Specs

## Sizes

| Size | Pixels | Use |
|---|---|---|
| Small | 16 | Icon-only buttons, section message close buttons, the chevron in a country prefix, and every icon inside a lozenge or chip |
| Default | 19 | Rows, nav items and inputs |
| Large | 24 | Flag icons and the Empty state image |

## Style

Google's Material Symbols, Outlined, weight 400. Icons are unfilled, except the status icons `check_circle`, `info`, `warning`, `error` and `cancel`, which are filled.

## Colour

- `icon/default` by default.
- Inside a button, the button's text colour. In status parts, the status colour, as in the [Flag](#/components/flag).

## Properties

| Property | Values |
|---|---|
| Size | Small (default), Default, Large |

Each icon is its own component; see [Icons](#/foundations/icons) for the set.

# Usage

## Usage

- Use only icons from the set. Don't mix in icons from other sets or styles.
- Use the icon that already has the meaning you need: see the meanings in [Icons](#/foundations/icons). Don't give one icon two meanings.
- Pair an icon with a label wherever there's room. An icon on its own needs a name for screen readers.
- Use the size of the part it sits in; don't scale icons between sizes.

## Accessibility

- **Screen reader:** an icon next to a label is decorative: hide it. An icon-only button is named by its action, such as "More actions".
- **Contrast:** `icon/default` is 5.3:1 on the page in light mode and 6.1:1 in dark, above the 3:1 icons need.

## Related

- [Icons](#/foundations/icons)
- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 16 Dec 2026 | `tv` joins the set: it shows a page as a TV board |
| 14 Dec 2026 | One set for the tablet and the desktop, with five more icons. Every icon inside a lozenge or chip is Small 16, so the filter chip example moved to its own section |
| 14 Dec 2026 | Colours follow the merged colour set: the Large error icon is `icon/danger`, the red the Flag uses (it was the darker text red) |
| 4 Dec 2026 | `check_circle`, `info`, `warning` and `error` are filled Material Symbols, as in the Flag; `error` was unfilled |
| 4 Dec 2026 | The site draws every icon as the library does: unfilled, except the filled status icons |
| 4 Dec 2026 | Names the source: Google's Material icons (Material Symbols, Outlined, weight 400) |
| 4 Dec 2026 | Full page: sizes, where each size goes, icons in buttons; specs, usage and accessibility |
| 4 Dec 2026 | New icons: check_circle, info and warning, for the Flag |
