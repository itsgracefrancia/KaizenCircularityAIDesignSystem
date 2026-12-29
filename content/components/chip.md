---
lead: The page title in the app bar.
---
# Examples

## Default

```example Default
<span class="chip">Settings</span>
```

## In the app bar

After the menu button, 10 apart.

```example In the app bar {block}
<div class="ds-appbar-demo"><span><span class="ds-btn ds-btn--icon" aria-label="Open the menu"><i class="i" data-i="dehaze"></i></span><h1 class="chip" style="margin:0">Settings</h1></span><span><span class="ds-avatar ds-avatar--default" aria-hidden="true">FL</span></span></div>
```

# Specs

## Anatomy

```tree
Chip     39 high, padding 0/16; hugs its text
         background/chip, 1 px border/default, radius 5
  Title  Heading, text/primary
```

The chip is 39 high on both platforms. Its title is `Heading`: 16/23 on the tablet and 16/20 on the desktop.

## Properties

| Property | Values |
|---|---|
| Variant | Default |
| Title | The page's name; "Settings" by default |

# Usage

## Usage

- Every app screen has a title Chip in the app bar, after the menu button. See [App bar](#/patterns/app-bar).
- The title is the page's name, as the navigation shows it.

## Accessibility

- **Screen reader:** the Chip is the page's main heading (`h1`). The page's document title should match it.
- **Contrast:** the title is 15.7:1 in light mode and 12.3:1 in dark.

## Related

- [App bar](#/patterns/app-bar), [Context selector](#/components/context-selector), [Menu item](#/components/menu-item)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | Desktop values: 39 high on both platforms, the title in `Heading` (16/20 on the desktop). A Title property |
| 18 Dec 2026 | Padding on the even scale: 0/16 (was 0/15) |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
