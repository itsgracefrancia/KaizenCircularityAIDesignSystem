---
lead: Picks one option, or several, from a list that opens below the field, or above it when there isn't room.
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

31 high, with padding 0/10, a 6 gap and 16 icons. See [Spacing](#/foundations/spacing) for where each height goes.

```example Compact
<span class="ds-input ds-input--compact" style="width:200px">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span>
```

## With a tag

The value can be a [Tag](#/components/tag) instead of text.

```example With a tag
<label class="ds-field"><span class="ds-field__label">Role</span><span class="ds-input"><span class="ds-tag">Admin</span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Multiple

Several values show as Tags, 6 apart, on one line at the field's height: the tags that fit, then a +N tag for the rest. {{decision:14 Dec 2026}}

```example Multiple
<label class="ds-field"><span class="ds-field__label">Categories</span><span class="ds-input"><span class="ds-input__tags"><span class="ds-tag">Safety</span><span class="ds-tag">Quality</span><span class="ds-tag">+2</span></span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## With an icon before

```example With an icon before
<label class="ds-field"><span class="ds-field__label">Starts</span><span class="ds-input"><i class="i" data-i="today"></i>Today<i class="i ds-input__after" data-i="expand_more"></i></span></label>
```

## Open

The list is a [Dropdown menu](#/components/dropdown-menu) as wide as the field, 6 below it, or 6 above it when there isn't room below. The current option is selected.

```example Open
<span class="ds-anchor ds-anchor--match" style="width:220px">
<label class="ds-field" style="width:100%"><span class="ds-field__label">Frequency</span><span class="ds-input is-focused">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span></label>
<div class="ds-menu">
<div class="ds-menu__row">Daily</div>
<div class="ds-menu__row is-selected">Weekly<i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row">Monthly</div>
</div>
</span>
```

## Multiple, open

Each option has a checkbox, and the list shows every value.

```example Multiple, open
<span class="ds-anchor ds-anchor--match" style="width:240px">
<label class="ds-field" style="width:100%"><span class="ds-field__label">Categories</span><span class="ds-input is-focused"><span class="ds-input__tags"><span class="ds-tag">Safety</span><span class="ds-tag">Quality</span><span class="ds-tag">+2</span></span><i class="i ds-input__after" data-i="expand_more"></i></span></label>
<div class="ds-menu">
<div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Safety</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Quality</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Training</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Maintenance</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-cb"></span>Delivery</div>
</div>
</span>
```

## A long list

Add the menu's search field and group labels when there are many options.

```example A long list
<span class="ds-anchor ds-anchor--match" style="width:240px">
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
   6
Field         39 high (Default): padding 0/16, gap 10, icons 19
              31 high (Compact): padding 0/10, gap 6, icons 16
              background/input, 1 px border/default, radius 5
  Icon before optional
  Value       Body, or a Tag; placeholder "Select" in text/placeholder
              Multiple: Tags 6 apart on one line, then a +N tag
  Chevron     expand_more, icon/default
Message       optional, Body, text/secondary
Menu          a Dropdown menu, 6 below (6 above when there isn't room below), as wide as the field; checkbox items when Multiple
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
| Multiple | False (default), True: the values as Tags |
| Label, Show label, Required | Label shown by default |
| Value, Show value | The value; shown by default |
| Placeholder | “Select” by default |
| Show tag | Off; turn Show value off and edit the nested Tag |
| Show tag 3, Show more | Multiple: a third tag (off) and the +N tag (on). Set their labels on the nested Tags |
| Show icon before | Off by default; swap the nested icon |
| Show message, Message | Off by default |

There's no way to type a new option.

# Usage

:::decision 14 Dec 2026
A Select can hold several values (Multiple). They show as Tags on one line at the field's height: the tags that fit, then a +N tag. The open list shows them all.
:::

## Usage

- Use a Select for one choice from four or more options, in a form or a settings row.
- Use Multiple for several choices from one list. The open list has a checkbox on each option.
- For two or three options people should see at once, use [Radio cards](#/components/radio-card) or a [Segmented control](#/components/segmented-control).
- Order options in a way people expect: by time, size or name.
- For a long list, add the menu's search field.

## Accessibility

- **Keyboard:** Tab moves to the field. Enter, Space or Down opens the menu; the arrow keys move through it, Enter picks an option and Escape closes it without a change.
- **Screen reader:** use a native select, or `role="combobox"` with `aria-expanded` and a `listbox` menu. The label names the field and the current value is read after it. For Multiple, set `aria-multiselectable="true"` on the listbox, and read the +N tag as “and 2 more”.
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
| 18 Dec 2026 | The menu opens 6 above the field when there isn't room below, as every menu does |
| 14 Dec 2026 | Multiple: several values as Tags, the tags that fit then a +N tag. Padding 0/16 (was 0/15); Compact 0/10, with a 6 gap and 16 icons. The label sits 6 above the field and the menu opens 6 below (were 5). Properties in sentence case |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state and option, the open menu; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Dropdown: Error is now Invalid, Size is now Spacing |
