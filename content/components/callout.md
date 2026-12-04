---
lead: An inline message inside a panel, form or dialog. It isn't a modal.
---
# Examples

## Types

```example Information
<div class="ds-callout"><div class="ds-callout__head"><div><div class="ds-callout__label">Information</div><div class="ds-callout__title">[Title]</div></div><i class="i ds-callout__close" data-i="close_small"></i></div><div class="ds-callout__msg">[Message about what changed and what to do next.]</div></div>
```

```example Warning
<div class="ds-callout ds-callout--warning"><div class="ds-callout__head"><div><div class="ds-callout__label">System recommendation</div><div class="ds-callout__title">[Title]</div></div><i class="i ds-callout__close" data-i="close_small"></i></div><div class="ds-callout__msg">[Message]</div></div>
```

```example Error
<div class="ds-callout ds-callout--error"><div class="ds-callout__head"><div><div class="ds-callout__label">Error</div><div class="ds-callout__title">[Title]</div></div><i class="i ds-callout__close" data-i="close_small"></i></div><div class="ds-callout__msg">[Message]</div></div>
```

```example Success
<div class="ds-callout ds-callout--success"><div class="ds-callout__head"><div><div class="ds-callout__label">Success</div><div class="ds-callout__title">[Title]</div></div><i class="i ds-callout__close" data-i="close_small"></i></div><div class="ds-callout__msg">[Message]</div></div>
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

- Use a Callout for a message in context, inside a panel, form or dialog. A task that blocks the page is a [dialog](#/patterns/dialogs).
- In flows, Callouts carry system recommendations.

## Related

- [Dialogs](#/patterns/dialogs)
- [Status Tag](#/components/status-tag)
- [Colour: status tones](#/foundations/colour)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | First version |
