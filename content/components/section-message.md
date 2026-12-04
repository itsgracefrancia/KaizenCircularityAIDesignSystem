---
lead: A message in context, inside a panel, form or dialog. It isn't a modal.
---
# Examples

## Appearances

```example Information
<div class="ds-section-message"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Information</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close"></i></div><div class="ds-section-message__msg">[Message about what changed and what to do next.]</div></div>
```

```example Warning
<div class="ds-section-message ds-section-message--warning"><div class="ds-section-message__head"><div><div class="ds-section-message__label">System recommendation</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

```example Error
<div class="ds-section-message ds-section-message--error"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Error</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

```example Success
<div class="ds-section-message ds-section-message--success"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Success</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

## Without a title

```example Without a title
<div class="ds-section-message ds-section-message--warning"><div class="ds-section-message__head"><div><div class="ds-section-message__label">System recommendation</div></div><i class="i ds-section-message__close" data-i="close"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

## Without the close

For a message that has to stay.

```example Without the close
<div class="ds-section-message ds-section-message--error"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Error</div><div class="ds-section-message__title">[Title]</div></div></div><div class="ds-section-message__msg">[Message]</div></div>
```

# Specs

## Anatomy

```tree
Section message  padding 10/15, gap 5, radius 5
                 the status fill and a 1 px border in the status border tone
  Header         the label and title, with the close 10 to their right
    Label        overline/default, in the status text tone
    Title        heading/h3, text/primary; optional
    Close        a Small close icon, icon/default; optional
  Message        body/default, text/primary
```

## Colours

| Appearance | Label | Fill | Border |
|---|---|---|---|
| Warning | `status/warning-text` | `status/warning-surface` | `status/warning-border` |
| Error | `text/destructive` | `status/error-surface` | `status/error-border` |
| Success | `status/complete-text` | `status/complete-surface` | `status/complete-border` |
| Information | `accent/primary-deep` | `status/info-surface` | `status/info-border` |

## Properties

| Property | Values |
|---|---|
| Appearance | Warning (default), Error, Success, Information |
| Label | Each appearance has its own: System recommendation, Error, Success, Information |
| Show title | True (default), False |
| Show close | True (default), False |

# Usage

## Usage

- Use a Section message for a message in context, inside a panel, form or dialog. A task that blocks the page is a [dialog](#/patterns/dialogs).
- In flows, Section messages carry system recommendations.

## Accessibility

- **Screen reader:** the label says what kind of message it is, so it doesn't rely on colour. A message that appears after something happens goes in a live region: `role="status"`, or `role="alert"` for an error. Name the close button, such as "Dismiss".
- **Keyboard:** the close button is in the tab order. After it closes, move focus to the next part of the task.
- **Contrast:** titles and messages meet 4.5:1, and the close icon 3:1. Known issues: the Warning label is 2.9:1 in light mode and the Error label 3.8:1 in dark.

## Related

- [Dialogs](#/patterns/dialogs)
- [Lozenge](#/components/lozenge)
- [Colour: status tones](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: without a title, without the close, anatomy, colours, Properties and Accessibility. The close is the Small `close` icon, as in the library (it was `close_small`) |
| 3 Dec 2026 | Renamed from Callout; Type is now Appearance |
| 3 Dec 2026 | First version |
