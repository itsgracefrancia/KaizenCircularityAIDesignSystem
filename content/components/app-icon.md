---
lead: The app's icon: the logo mark on a white tile.
---
# Examples

## Default

The tile stays white in light and dark mode.

```example Default
<span class="ds-app-icon" role="img" aria-label="Kaizen Circularity AI"><svg aria-hidden="true"><use href="assets/logo.svg#logo-mark"/></svg></span>
```

# Specs

## Anatomy

```tree
App icon   46 × 46, white
  Mark     the logo mark at 36, centred
```

The tile's white isn't a token: it stays white in both modes.

## Properties

| Property | Values |
|---|---|
| Variant | Default |

# Usage

## Usage

- The App icon stands for the app outside it. Inside the app, use the [Logo](#/components/logo).
- Don't change the tile's colour or crop the mark.

## Accessibility

- Name the icon "Kaizen Circularity AI".
- The mark keeps its own colours on the white tile in both modes.

## Related

- [Logo](#/components/logo)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page. The size is 46 × 46; the catalogue had 88 × 88, which was the size of the variant frame in the library |
| 3 Dec 2026 | Renamed from App Icons |
