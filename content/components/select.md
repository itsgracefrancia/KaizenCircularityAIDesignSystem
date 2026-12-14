---
lead: Picks one option from a list that opens below the field.
---
# Examples

## Placeholder

```example Placeholder
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input"><span class="ph">Select</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Filled

```example Filled
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Focused

```example Focused
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input is-focused">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Invalid

```example Invalid
<label class="ds-field"><span class="ds-field__label">Frequency <b>*</b></span><span class="ds-input is-invalid"><span class="ph">Select</span><i class="i ds-input__after" data-i="expand_more"></i></span><span class="ds-field__msg is-invalid">Choose a frequency.</span></label>
```

## Disabled

```example Disabled
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input is-disabled">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Inactive

```example Inactive
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input is-inactive">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Required

```example Required
<label class="ds-field"><span class="ds-field__label">Frequency <b>*</b></span><span class="ds-input"><span class="ph">Select</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## With a message

```example With a message
<label class="ds-field"><span class="ds-field__label">Frequency</span><span class="ds-input">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span><span class="ds-field__msg">Sent on Monday morning.</span></label>
```

## Compact

31 high, for tables.

```example Compact
<span class="ds-input ds-input--compact" style="width:200px">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span>
```

## With a tag

The value can be a [Tag](#/components/tag) instead of text.

```example With a tag
<label class="ds-field"><span class="ds-field__label">Role</span><span class="ds-input"><span class="ds-tag">Admin</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## With an icon before

```example With an icon before
<label class="ds-field"><span class="ds-field__label">Starts</span><span class="ds-input"><i class="i" data-i="today"></i>Today<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Open

The list is a [Dropdown menu](#/components/dropdown-menu), 5 below the field and as wide as it. The current option is selected.

```example Open
<span class="ds-anchor" style="width:220px">
<label class="ds-field" style="width:100%"><span class="ds-field__label">Frequency</span><span class="ds-input is-focused">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
<div class="ds-menu">
<div class="ds-menu__row">Daily</div>
<div class="ds-menu__row is-selected">Weekly<i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row">Monthly</div>
</div>
</span>
```

## A long list

Add the menu's search field and group labels when there are many options.

```example A long list
<span class="ds-anchor" style="width:240px">
<label class="ds-field" style="width:100%"><span class="ds-field__label">Time zone</span><span class="ds-input is-focused">Eastern Time<i class="i ds-input__after" data-i="expand_more"></i></span></label>
<div class="ds-menu">
<div class="ds-menu__search"><span class="ds-input"><i class="i" data-i="search"></i><span class="ph">Search</span></span></div>
<div class="ds-menu--scroll">
<div class="ds-menu__group">North America</div>
<div class="ds-menu__row is-selected">Eastern Time<i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row">Central Time</div>
<div class="ds-menu__row">Mountain Time</div>
<div class="ds-menu__row">Pacific Time</div>
<div class="ds-menu__group">Europe</div>
<div class="ds-menu__row">Greenwich Mean Time</div>
<div class="ds-menu__row">Central European Time</div>
</div>
</div>
</span>
```

# Specs

## Anatomy

```tree
Label row     Field label, text/primary; a red * when required
   5
Field         39 high (Default) or 31 (Compact), padding 0/15, gap 10
              background/input, 1 px border/default, radius 5
  Icon before optional, 19
  Value       Body, or a Tag; placeholder "Select" in text/placeholder
  Chevron     expand_more, 19, icon/default
Message       optional, Body, text/secondary
Menu          a Dropdown menu, 5 below, as wide as the field
```

## States

| State | Look |
|---|---|
| Placeholder | "Select" in `text/placeholder` |
| Filled | The value in `text/primary` |
| Focused | 2 px `border/focus`, while its menu is open |
| Disabled | `background/input-disabled`, `border/input-disabled`, `text/disabled` |
| Invalid | 2 px `border/invalid`; the message in `text/danger` |
| Inactive | No fill, `border/subtle`, `text/disabled` |

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid, Inactive |
| Spacing | Default, Compact |
| Label, Show Label, Required | Label shown by default |
| Value, Show Value | The value; shown by default |
| Show Tag | Off; turn Show Value off and edit the nested Tag |
| Show Icon before, Icon before | Off by default |
| Show Message, Message | Off by default |

One value only: there's no multi-select, and no way to type a new option.

# Usage

## Usage

- Use a Select for one choice from four or more options, in a form or a settings row.
- For two or three options people should see at once, use [Radio cards](#/components/radio-card) or a [Segmented control](#/components/segmented-control).
- Order options in a way people expect: by time, size or name.
- For a long list, add the menu's search field.

## Accessibility

- **Keyboard:** Tab moves to the field. Enter, Space or Down opens the menu; the arrow keys move through it, Enter picks an option and Escape closes it without a change.
- **Screen reader:** use a native select, or `role="combobox"` with `aria-expanded` and a `listbox` menu. The label names the field and the current value is read after it.
- **Contrast:** the value, label and chevron meet the minimum. Known issues, light mode: the placeholder is 3.5:1, the field's border 1.3:1 and the focus border 1.9:1.

## Content guidelines

- Keep option names short and parallel.
- The placeholder is "Select". Put any help in the message.

## Related

- [Dropdown menu](#/components/dropdown-menu), [Radio card](#/components/radio-card), [Segmented control](#/components/segmented-control)
- [Forms](#/patterns/forms), [Menus](#/patterns/menus)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state and option, the open menu; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Dropdown: Error is now Invalid, Size is now Spacing |
