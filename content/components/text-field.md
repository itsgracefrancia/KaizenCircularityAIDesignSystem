---
lead: A single-line field. Every field shares one anatomy: a label, the field and an optional message.
---
# Examples

## States

```example Placeholder and filled
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input">F. Lastname</span></label>
```

```example Focused
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input is-focused">F. Lastname</span></label>
```

```example Invalid
<label class="ds-field"><span class="ds-field__label">Email <b>*</b></span><span class="ds-input is-invalid">name@</span><span class="ds-field__msg is-invalid">[Error message]</span></label>
```

```example Disabled
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input is-disabled">F. Lastname</span></label>
```

## Required

A required field shows a red * after its label.

```example Required
<label class="ds-field"><span class="ds-field__label">Email <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
```

## Compact

```example Default and compact
<span class="ds-input" style="width:200px"><span class="ph">Default, 39</span></span>
<span class="ds-input ds-input--compact" style="width:200px"><span class="ph">Compact, 31</span></span>
```

# Specs

## Anatomy

```tree
Label row   label/default, text/primary; a red * when required
   5
Field       39 high (Default) or 31 (Compact), padding 0/15, gap 10
            surface/input, 1 px border/default, radius 5
            value body/default; placeholder text/placeholder
Message     optional
```

A Default field with its label is 63 high.

## States

| State | Look |
|---|---|
| Placeholder | Placeholder in `text/placeholder` |
| Filled | Value in `body/default` |
| Focused | 2 px `border/focus` |
| Disabled | `surface/input-disabled`, `text/disabled`, `border/input-disabled` |
| Invalid | 2 px `border/error` and a red message |
| Inactive | Flat and dimmed, for read-only tables |

Text field has an icon before, an icon after and a message.

# Usage

## Usage

- The label sits above the field, as part of it. Don't add a separate label text.
- Mark required fields with a red *.
- Show errors on the field (the Invalid state and its message), not as a banner.

## Related

- [Forms](#/patterns/forms)
- [Number field](#/components/number-field), [Select](#/components/select), [Search field](#/components/search-field)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | Renamed from Text Input: the Error state is now Invalid, and Size is now Compact |
| 3 Dec 2026 | First version |
