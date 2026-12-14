---
lead: A single-line field. Every field shares one anatomy: a label, the field and an optional message.
---
# Examples

## States

### Placeholder

```example Placeholder
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
```

### Filled

```example Filled
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input">F. Lastname</span></label>
```

### Focused
A 2 px blue border.

```example Focused
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input is-focused">F. Lastname</span></label>
```

### Invalid
A 2 px red border, and a red message that says what to fix.

```example Invalid
<label class="ds-field"><span class="ds-field__label">Email <b>*</b></span><span class="ds-input is-invalid">name@</span><span class="ds-field__msg is-invalid">Enter a full email address, such as name@example.com.</span></label>
```

### Disabled

```example Disabled
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input is-disabled">F. Lastname</span></label>
```

### Inactive
Flat and dimmed, for values that can't be changed in a table.

```example Inactive
<span class="ds-input is-inactive" style="width:240px">F. Lastname</span>
```

## Sizes

### Default
39 high.

```example Default
<label class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
```

### Compact
31 high, for tables. Every state works at this size.

```example Compact
<span class="ds-input ds-input--compact" style="width:200px"><span class="ph">[Placeholder]</span></span>
<span class="ds-input ds-input--compact" style="width:200px">F. Lastname</span>
<span class="ds-input ds-input--compact is-focused" style="width:200px">F. Lastname</span>
<span class="ds-input ds-input--compact is-invalid" style="width:200px">name@</span>
<span class="ds-input ds-input--compact is-disabled" style="width:200px">F. Lastname</span>
<span class="ds-input ds-input--compact is-inactive" style="width:200px">F. Lastname</span>
```

## Label

### Required
A required field shows a red * after its label.

```example Required
<label class="ds-field"><span class="ds-field__label">Email <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
```

### Without a label
For a field in a table, where the column names it.

```example Without a label
<span class="ds-input ds-input--compact" style="width:200px">F. Lastname</span>
```

## Icons

Icons are Default size (19) in `icon/default`; Small (16) in a Compact field.

### Icon before

```example Icon before
<label class="ds-field"><span class="ds-field__label">Email</span><span class="ds-input"><i class="i" data-i="mail"></i><span class="ph">[Placeholder]</span></span></label>
```

### Icon after

```example Icon after
<label class="ds-field"><span class="ds-field__label">Password</span><span class="ds-input">••••••••<i class="i ds-input__after" data-i="visibility"></i></span></label>
```

## Message

### Helper message

```example Helper message
<label class="ds-field"><span class="ds-field__label">Display name</span><span class="ds-input"><span class="ph">[Placeholder]</span></span><span class="ds-field__msg">Shown to your team.</span></label>
```

# Specs

## Anatomy

```tree
Label row   Field label, text/primary; a red * when required, 2 after it
   6
Field       39 high (Default): padding 0/16, gap 10, icons Default (19)
            31 high (Compact): padding 0/10, gap 6, icons Small (16)
            background/input, 1 px border/default, radius 5; icons icon/default; value Body
   6
Message     Body, text/secondary; text/danger when Invalid
```

The library's field is 280 wide; in a form it fills its column. With its label, a Default field is 64 high and a Compact one 56 on the tablet; 63 and 55 on the desktop.

## States

| State | Field | Value |
|---|---|---|
| Placeholder | `background/input`, 1 px `border/default` | `text/placeholder` |
| Filled | As Placeholder | `text/primary` |
| Focused | 2 px `border/focus` | `text/primary` |
| Invalid | 2 px `border/invalid`; the message turns `text/danger` | `text/primary` |
| Disabled | `background/input-disabled`, 1 px `border/input-disabled` | `text/disabled` |
| Inactive | No fill, 1 px `border/subtle` | `text/disabled` |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Invalid, Disabled, Inactive |
| Compact | False (default), True |
| Label, Show label | Shown by default |
| Required | False (default), True |
| Value | The text, or the placeholder |
| Icon before, Icon after | Off by default; `search` and `visibility` by default |
| Message, Show message | Off by default |

# Usage

## Usage

- The label sits above the field, as part of it. Don't add a separate label text.
- Mark required fields with a red *.
- Show errors on the field (the Invalid state and its message), not as a banner.
- Use Compact in tables, and Inactive for a value in a table that can't be changed.

## Accessibility

- **Keyboard:** Tab moves to the field. A disabled field is skipped; an Inactive one is read-only.
- **Screen reader:** the label names the field (`<label for>`); a field without a visible label needs `aria-label`. Mark a required field with `required`, since the * isn't read. Link the message with `aria-describedby`; when it's Invalid, set `aria-invalid`.
- **Contrast:** values, labels and messages meet 4.5:1. Known issues: the placeholder is 3.5:1 in light mode; the border is 1.3:1 and the focus and error borders about 2:1 in both modes, under the 3:1 controls need; an Inactive value is 2.4:1 on a card in dark mode.

## Content guidelines

- Keep instructions out of the placeholder, which disappears as you type; put them in the message.
- Error messages say what to enter: "Enter a full email address."

## Related

- [Forms](#/patterns/forms)
- [Number field](#/components/number-field), [Select](#/components/select), [Search field](#/components/search-field)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | One field for the tablet and the desktop. Padding 0/16 (was 0/15), and Compact fields are smaller inside: padding 0/10, gap 6, icons 16. The label and the message sit 6 from the field (were 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: every state at both sizes, Inactive, labels, icons and messages, Properties and Accessibility |
| 3 Dec 2026 | Renamed from Text Input: the Error state is now Invalid, and Size is now Compact |
| 3 Dec 2026 | First version |
