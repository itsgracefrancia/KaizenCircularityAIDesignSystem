---
lead: A text link, underlined. Two appearances: Default in blue and Subtle in grey.
---
# Examples

## Appearances

### Default
Blue text links, such as Forgot password.

```example Default
<button class="ds-btn ds-btn--link">Forgot password</button>
```

### Subtle
Grey text links, such as Back to sign in and Resend.

```example Subtle
<button class="ds-btn ds-btn--link-subtle">Back to sign in</button>
<button class="ds-btn ds-btn--link-subtle">Resend</button>
```

## States

### Disabled

```example Disabled
<button class="ds-btn ds-btn--link" disabled>Forgot password</button>
<button class="ds-btn ds-btn--link-subtle" disabled>Resend</button>
```

## With icons

Icons are Small (16), 6 from the text.

### Icon before and after
Beside the text, the icon is grey in both appearances.

```example Icon before and after
<button class="ds-btn ds-btn--link-subtle"><i class="i" data-i="keyboard_backspace"></i>Back to sign in</button>
<button class="ds-btn ds-btn--link">Open the guide<i class="i" data-i="open_in_new"></i></button>
```

### Icon only
A bare icon in the link's colour.

```example Icon only
<button class="ds-btn ds-btn--link ds-btn--icon" aria-label="Open in a new tab"><i class="i" data-i="open_in_new"></i></button>
<button class="ds-btn ds-btn--link-subtle ds-btn--icon" aria-label="Copy the link"><i class="i" data-i="content_copy"></i></button>
```

# Specs

Links hug their text: no fill, no padding. They look the same at both spacings.

| Appearance | Text | Icon beside the text | Icon only | Text style |
|---|---|---|---|---|
| Default | `accent/primary` | `text/secondary` | `accent/primary` | `body/underline` |
| Subtle | `text/secondary` | `text/secondary` | `text/secondary` | `body/underline` |
| Disabled | `text/disabled` | `text/disabled` | `text/disabled` | `body/underline` |

## Properties

| Property | Values |
|---|---|
| Appearance | Default, Subtle |
| State | Default (default), Disabled |
| Icon only | False (default), True |
| Label | Where the link goes or what it does |
| Icon before, Icon after | Off by default |
| Icon | `add` by default |

# Usage

## Usage

| Appearance | Use |
|---|---|
| Default | Blue text links: Forgot password |
| Subtle | Grey text links: Back to sign in, Resend |

## Accessibility

- **Keyboard:** Tab moves to the link; Enter follows it.
- **Screen reader:** use `<a href>` for a link that goes somewhere and `<button>` for one that acts on the page, such as Resend. The text says where it goes; an icon-only link needs a name (`aria-label`).
- **Contrast:** Subtle meets 4.5:1. Known issue: Default's blue is 3.5:1 in light mode and 4.4:1 on a card in dark, under 4.5:1. The underline shows it's a link without relying on colour.

## Related

- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: disabled, icons before, after and alone, Properties and Accessibility |
| 3 Dec 2026 | Split from Button: Default was its Quaternary Accent type and Subtle its Quaternary type |
