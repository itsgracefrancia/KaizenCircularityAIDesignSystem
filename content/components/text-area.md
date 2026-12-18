---
lead: Text that runs over more than one line, such as a note or a reason.
---
# Examples

## Placeholder

```example Placeholder
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area"><span class="ph">Add a note</span></span></label>
```

## Filled

```example Filled
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area">Moved to the new schedule from Monday. Check the totals before the next run.</span></label>
```

## Focused

```example Focused
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area is-focused">Moved to the new schedule from Monday.</span></label>
```

## Invalid

```example Invalid
<label class="ds-field ds-field--wide"><span class="ds-field__label">Reason <b>*</b></span><span class="ds-input ds-input--area is-invalid"><span class="ph">Say why you're changing it</span></span><span class="ds-field__msg is-invalid">Add a reason to save the change.</span></label>
```

## Disabled

```example Disabled
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area is-disabled">Moved to the new schedule from Monday.</span></label>
```

## Inactive

```example Inactive
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area is-inactive">Moved to the new schedule from Monday.</span></label>
```

## Required

```example Required
<label class="ds-field ds-field--wide"><span class="ds-field__label">Reason <b>*</b></span><span class="ds-input ds-input--area"><span class="ph">Say why you're changing it</span></span></label>
```

## With a message

```example With a message
<label class="ds-field ds-field--wide"><span class="ds-field__label">Note</span><span class="ds-input ds-input--area"><span class="ph">Add a note</span></span><span class="ds-field__msg">Everyone on the team can see this.</span></label>
```

## Taller

The field is 69 high by default. Make it taller for longer text.

```example Taller
<label class="ds-field ds-field--wide"><span class="ds-field__label">Description</span><span class="ds-input ds-input--area" style="height:120px"><span class="ph">Describe the change</span></span></label>
```

# Specs

## Anatomy

```tree
Label row     Field label, text/primary; a red * when required
   6
Field         69 high, padding 10/16; background/input, 1 px border/default, radius 5
  Value       Body, wraps; placeholder text/placeholder
  Resize grip two short lines at the bottom-right corner, border/default
Message       optional, Body, text/secondary
```

The library's field is 280 wide; in a form it fills its column. The field is 69 high on both platforms; with its label, a text area is 94 high on the tablet and 93 on the desktop.

## States

The same as the [Text field](#/components/text-field): Placeholder, Filled, Focused (2 px `border/focus`), Disabled, Invalid (2 px `border/invalid` and a red message) and Inactive (no fill, `border/subtle`, `text/disabled`).

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid, Inactive |
| Label, Show label, Required | Label shown by default |
| Value | The placeholder or the text |
| Show message, Message | Off by default |

# Usage

## Usage

- Use a Text area for notes, reasons and descriptions. For one line, use a [Text field](#/components/text-field).
- Size it to the text you expect. People can drag the grip to make it taller.
- If there's a length limit, say so in the message.

## Accessibility

- **Keyboard:** Tab moves to the field. Enter adds a new line; it doesn't submit the form.
- **Screen reader:** the label names the field. Link the message with `aria-describedby`; when it's Invalid, set `aria-invalid`.
- **Contrast:** the text and label meet 4.5:1. Known issues, light mode: the placeholder is 3.5:1 and the field's border 1.3:1. In dark mode, Inactive text is 2.5:1.

## Content guidelines

- Use the placeholder for a short hint, not for instructions people need after they start typing: put those in the message.

## Related

- [Text field](#/components/text-field)
- [Forms](#/patterns/forms)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: the field is 69 high on both platforms; with its label, 93 high on the desktop (94 on the tablet). Property names in sentence case: Show label, Show message |
| 14 Dec 2026 | Padding 10/16 (was 10/15); the label sits 6 above the field (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state, specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue; Error is now Invalid |
