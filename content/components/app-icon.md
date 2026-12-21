---
lead: The app's icon: the logo mark, centred in a 46 × 46 frame with no fill.
---
# Examples

## Default

The mark sits on whatever is behind it, in light and dark mode.

```example Default
<span class="ds-app-icon" role="img" aria-label="Kaizen Circularity AI"><svg aria-hidden="true"><use href="assets/logo.svg#logo-mark"/></svg></span>
```

# Specs

## Anatomy

```tree
App icon   46 × 46, no fill
  Mark     the logo mark at 36, centred
```

## Properties

| Property | Values |
|---|---|
| Variant | Default |

# Usage

## Usage

- The App icon stands for the app outside it. Inside the app, use the [Logo](#/components/logo).
- It has no tile: the mark sits on whatever is behind it. {{decision:21 Dec 2026}}
- Don't recolour or crop the mark.

## Accessibility

- Name the icon "Kaizen Circularity AI".
- The mark keeps its own colours in both modes. Its blue K and AI are 5.1:1 on white (the light page and cards), 3.4:1 on the dark page and 2.8:1 on a dark card; the pale arrows are decorative.

## Related

- [Logo](#/components/logo)

# Changelog

| Date | Change |
|---|---|
| 21 Dec 2026 | No tile: the mark sits on whatever is behind it, in both modes (it was on a white tile in both) |
| 4 Dec 2026 | Full page. The size is 46 × 46; the catalogue had 88 × 88, which was the size of the variant frame in the library |
| 3 Dec 2026 | Renamed from App Icons |
