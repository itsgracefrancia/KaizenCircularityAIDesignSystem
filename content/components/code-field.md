---
lead: A verification code, one digit per box, on the two-factor screen.
---
# Examples

## Four digits

The first box is focused and ready.

```example Four digits
<label class="ds-field ds-field--code"><span class="ds-field__label">Code</span><span class="ds-code"><span class="ds-code__digit is-focused"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span></span></label>
```

## Six digits

```example Six digits
<label class="ds-field ds-field--code"><span class="ds-field__label">Code</span><span class="ds-code"><span class="ds-code__digit is-focused"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span></span></label>
```

## Filling in

Each digit moves the focus to the next box.

```example Filling in
<label class="ds-field ds-field--code"><span class="ds-field__label">Code</span><span class="ds-code"><span class="ds-code__digit">2</span><span class="ds-code__digit">4</span><span class="ds-code__digit is-focused"></span><span class="ds-code__digit"></span></span></label>
```

## Invalid

Every box gets the error outline, and the message turns red.

```example Invalid
<label class="ds-field ds-field--code"><span class="ds-field__label">Code</span><span class="ds-code is-invalid"><span class="ds-code__digit">2</span><span class="ds-code__digit">4</span><span class="ds-code__digit">8</span><span class="ds-code__digit">1</span></span><span class="ds-field__msg is-invalid">That code didn't work. Check it and try again.</span></label>
```

## With a message

```example With a message
<label class="ds-field ds-field--code"><span class="ds-field__label">Code</span><span class="ds-code"><span class="ds-code__digit is-focused"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span><span class="ds-code__digit"></span></span><span class="ds-field__msg">Enter the verification code to continue.</span></label>
```

## Code digit states

Empty, Filled and Focused, without and with an error.

```example Code digit states
<span class="ds-code__digit ds-code--single"></span>
<span class="ds-code__digit ds-code--single">2</span>
<span class="ds-code__digit ds-code--single is-focused"></span>
<span class="ds-code__digit ds-code--single is-invalid"></span>
<span class="ds-code__digit ds-code--single is-invalid">2</span>
<span class="ds-code__digit ds-code--single is-focused is-invalid"></span>
```

# Specs

## Anatomy

```tree
Label row     Field label; a red * when required
Digits        fill the field's width (293 on the sign-in column), gap 6
  Code digit  39 high, fills its share; background/input, 1 px border/default, radius 5
    Digit     Key value, text/primary
    Caret     Focused only: 1 × 20, background/inverse
Message       optional, Body, text/secondary
```

## Code digit states

| State | Look |
|---|---|
| Empty | `background/input`, 1 px `border/default` |
| Filled | The digit in `Key value` |
| Focused | 2 px `border/focus` and the caret |
| Error (any of the above) | 2 px `border/invalid` |

## Properties

| Property | Values |
|---|---|
| Digits | 4 (default), 6 |
| State | Default, Invalid (every box and the message) |
| Label, Show label, Required | "Code", shown |
| Show message, Message | Off by default |
| Code digit: Digit, State, Error | Set on each nested box: Empty, Filled or Focused; Error True or False |

# Usage

## Usage

- Use the Code field only for one-time codes, on the two-factor screen. See [Sign-in screens](#/patterns/auth).
- Match the number of boxes to the code's length.
- Accept a pasted code: fill every box at once.
- When the last digit is entered, check the code. If it's wrong, show Invalid with a message and keep the digits so people can fix them.

## Accessibility

- **Keyboard:** typing a digit moves to the next box; Backspace clears the box and moves back. The arrow keys move between boxes.
- **Screen reader:** the field is announced as one group named by its label, such as "Code, 4 digits". Each box is named "Digit 1 of 4" and so on. Use `autocomplete="one-time-code"` and `inputmode="numeric"` so phones offer the code from a text.
- **Contrast:** the digits meet 4.5:1. Known issues: the box border is 1.3:1 in light mode, and the focus and error borders are about 2:1 in both modes. The message carries the error in words.

## Content guidelines

- Error message: "That code didn't work. Check it and try again."
- Say where the code was sent in the helper text above the field.

## Related

- [Sign-in screens](#/patterns/auth)
- [Text field](#/components/text-field)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Property names in sentence case: Show label, Show message |
| 18 Dec 2026 | Gap on the even scale: the digits are 6 apart (were 5) |
| 14 Dec 2026 | Digits take Key value, Medium on both platforms (they were Bold) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: examples of each length, state and digit state; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Code Input |
