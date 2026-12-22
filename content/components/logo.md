---
lead: The mark and the wordmark, "kaizen circularity AI". Their colours follow light and dark mode.
---
# Examples

## Mark

```example Mark
<svg class="ds-logo-mark" role="img" aria-label="Kaizen Circularity AI"><use href="assets/logo.svg#logo-mark"/></svg>
```

## Wordmark

With the trailing AI.

```example Wordmark
<svg class="ds-logo-wordmark" role="img" aria-label="Kaizen Circularity AI"><use href="assets/logo.svg#logo-wordmark"/></svg>
```

## Wordmark without AI

For use beside the mark, which already carries the AI.

```example Wordmark without AI
<svg class="ds-logo-wordmark ds-logo-wordmark--plain" role="img" aria-label="Kaizen Circularity"><use href="assets/logo.svg#logo-wordmark-plain"/></svg>
```

## In the navigation drawer

The mark at 39 and the wordmark without AI at 164 × 20, 16 apart, on both platforms.

```example In the navigation drawer
<span class="ds-logo" role="img" aria-label="Kaizen Circularity AI"><svg class="ds-logo-mark ds-logo-mark--39" aria-hidden="true"><use href="assets/logo.svg#logo-mark"/></svg><svg class="ds-logo-wordmark ds-logo-wordmark--plain ds-logo-wordmark--164" aria-hidden="true"><use href="assets/logo.svg#logo-wordmark-plain"/></svg></span>
```

# Specs

## Parts

| Part | Size | Colours |
|---|---|---|
| Mark | 48 × 48 (39 in the drawer) | Arrows `logo/arrow-light` and `logo/arrow`; the K and the AI `logo/primary` |
| Wordmark | 219 × 24 | `logo/text` |
| Wordmark without AI | 194 × 24 (164 × 20 in the drawer) | `logo/text` |

`logo/text` is near-black in light mode and white in dark mode; the other logo colours stay the same in both. The sizes are the same on both platforms.

## Properties

| Part | Property | Values |
|---|---|---|
| Mark | AI | On |
| Wordmark | AI | On (default), Off |

# Usage

## Usage

- The logo appears in the navigation drawer's header, on both platforms, and on the sign-in screen. See [Navigation drawer](#/patterns/navigation-drawer) and [Sign-in screens](#/patterns/auth).
- In the drawer, the wordmark is 164 × 20, so the pair fits the 238-wide column; at its full 194 it doesn't. {{decision:22 Dec 2026}}
- Beside the mark, use the wordmark without AI, so the AI shows once.
- Use the logo as it is: don't recolour or stretch it.

## Accessibility

- **Screen reader:** give the logo one name, "Kaizen Circularity AI". When the mark and wordmark sit together, name the pair once and hide the parts.
- **Contrast:** the wordmark is near-black or white on the page, well above 4.5:1. The pale arrows are decorative.

## Related

- [App icon](#/components/app-icon)
- [Navigation drawer](#/patterns/navigation-drawer), [Sign-in screens](#/patterns/auth)

# Changelog

| Date | Change |
|---|---|
| 22 Dec 2026 | The drawer's header is the logo on both platforms (the desktop showed the product's name). In the drawer the wordmark without AI is 164 × 20, so the pair fits the column |
| 19 Dec 2026 | Desktop values: the same sizes on both platforms |
| 18 Dec 2026 | Gap on the even scale: the mark and the wordmark are 16 apart (were 15) |
| 4 Dec 2026 | Full page: the mark, the wordmark with and without AI, the drawer lockup; specs, usage and accessibility. The artwork is in `assets/logo.svg` |
| 3 Dec 2026 | Logo Mark and Wordmark are one component on this site, Logo |
