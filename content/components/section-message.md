---
lead: A message in context, inside a panel, form or dialog. It isn't a modal.
---
# Examples

## Appearances

```example Information
<div class="ds-section-message"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Information</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close_small"></i></div><div class="ds-section-message__msg">[Message about what changed and what to do next.]</div></div>
```

```example Warning
<div class="ds-section-message ds-section-message--warning"><div class="ds-section-message__head"><div><div class="ds-section-message__label">System recommendation</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close_small"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

```example Error
<div class="ds-section-message ds-section-message--error"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Error</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close_small"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

```example Success
<div class="ds-section-message ds-section-message--success"><div class="ds-section-message__head"><div><div class="ds-section-message__label">Success</div><div class="ds-section-message__title">[Title]</div></div><i class="i ds-section-message__close" data-i="close_small"></i></div><div class="ds-section-message__msg">[Message]</div></div>
```

# Specs

| Part | Value |
|---|---|
| Padding | 10/15 |
| Gap | 5 |
| Radius | 5 |
| Border | 1 px in the status border tone |
| Fill | The status surface tone |
| Label | Overline, in the status text tone: System recommendation (Warning), Error, Success, Information. Information uses `accent/primary-deep` |
| Title | `heading/h3` |
| Close | A Small icon at the right |
| Message | `body/default` |

# Usage

## Usage

- Use a Section message for a message in context, inside a panel, form or dialog. A task that blocks the page is a [dialog](#/patterns/dialogs).
- In flows, Section messages carry system recommendations.

## Related

- [Dialogs](#/patterns/dialogs)
- [Lozenge](#/components/lozenge)
- [Colour: status tones](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | Renamed from Callout; Type is now Appearance |
| 3 Dec 2026 | First version |
