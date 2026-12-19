---
lead: A phone number with its country code. The country prefix at the start opens the country menu.
---
# Examples

## Placeholder

```example Placeholder
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span><span class="ph">(404) 555-0134</span></span></label>
```

## Filled

```example Filled
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span></label>
```

## Focused

```example Focused
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone is-focused"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-01</span></label>
```

## Invalid

```example Invalid
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone is-invalid"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555</span><span class="ds-field__msg is-invalid">Enter a 10-digit phone number.</span></label>
```

## Disabled

```example Disabled
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone is-disabled"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span></label>
```

## Inactive

```example Inactive
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone is-inactive"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span></label>
```

## Required

```example Required
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number <b>*</b></span><span class="ds-input ds-input--phone"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span><span class="ph">(404) 555-0134</span></span></label>
```

## With a message

```example With a message
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span><span class="ds-field__msg">We'll text a code to this number.</span></label>
```

## Compact

```example Compact
<span class="ds-input ds-input--phone ds-input--compact" style="width:280px"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span>
```

## Countries

The prefix shows the country's flag and dial code. Picking a country changes both.

```example Countries
<span class="ds-input ds-input--phone" style="width:200px"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span><span class="ph">Number</span></span>
<span class="ds-input ds-input--phone" style="width:200px"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--ca"></span>+1<i class="i" data-i="expand_more"></i></span><span class="ph">Number</span></span>
<span class="ds-input ds-input--phone" style="width:200px"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--mx"></span>+52<i class="i" data-i="expand_more"></i></span><span class="ph">Number</span></span>
<span class="ds-input ds-input--phone" style="width:200px"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--gb"></span>+44<i class="i" data-i="expand_more"></i></span><span class="ph">Number</span></span>
```

## Country menu

Opens 6 below the field, or 6 above it when there isn't room below. The current country has a check; the others keep its space so the dial codes line up.

```example Country menu
<span class="ds-anchor">
<label class="ds-field ds-field--phone"><span class="ds-field__label">Phone number</span><span class="ds-input ds-input--phone is-focused"><span class="ds-input__prefix"><span class="ds-country-flag ds-country-flag--us"></span>+1<i class="i" data-i="expand_more"></i></span>(404) 555-0134</span></label>
<div class="ds-menu" style="width:280px">
<div class="ds-menu__row ds-menu__row--control is-selected"><span class="ds-country-flag ds-country-flag--us"></span><span class="ds-menu__fill">United States</span><span class="ds-menu__aside">+1</span><i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-country-flag ds-country-flag--ca"></span><span class="ds-menu__fill">Canada</span><span class="ds-menu__aside">+1</span><i class="i ds-menu__check is-placeholder" data-i="check"></i></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-country-flag ds-country-flag--mx"></span><span class="ds-menu__fill">Mexico</span><span class="ds-menu__aside">+52</span><i class="i ds-menu__check is-placeholder" data-i="check"></i></div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-country-flag ds-country-flag--gb"></span><span class="ds-menu__fill">United Kingdom</span><span class="ds-menu__aside">+44</span><i class="i ds-menu__check is-placeholder" data-i="check"></i></div>
</div>
</span>
```

# Specs

## Anatomy

```tree
Label row         Field label; a red * when required
Field             39 high (Default): padding 0/16/0/0, gap 16
                  31 high (Compact): padding 0/10/0/0, gap 10
                  background/input, 1 px border/default, radius 5
  Country prefix  padding 0/10/0/12, gap 6; background/chip, a 1 px border/default at the right
    Flag          20 × 14, radius 2
    Dial code     Body, text/primary
    Chevron       expand_more, 16
  Number          Body; placeholder text/placeholder
  Icon after      optional, 19 (16 Compact)
Message           optional, Body, text/secondary
```

## Country menu

| Part | Value |
|---|---|
| Menu | 280 wide; a [Dropdown menu](#/components/dropdown-menu) surface, 6 below the field, or 6 above it when there isn't room below |
| Row | 38 high, padding 0/16, gap 10: flag, name (`Body`), dial code (`text/secondary`), check |
| Hover | `background/hover` |
| Selected | `background/menu-selected`, name in `Body strong`, a check. Other rows keep the check's space |

Countries: United States +1 (default), Canada +1, Mexico +52, United Kingdom +44.

## States

The same as the [Text field](#/components/text-field): Placeholder, Filled, Focused, Disabled, Invalid and Inactive. When Inactive, the prefix turns `background/disabled-row` with a `border/subtle` edge.

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled, Invalid, Inactive |
| Spacing | Default, Compact |
| Country (on the nested prefix) | United States (default), Canada, Mexico, United Kingdom |
| Label, Show label, Required | "Phone number", shown |
| Value | The number, or the placeholder |
| Icon after | Off by default; `visibility` by default |
| Show message, Message | Off by default |

# Usage

## Usage

- Use the Phone field for phone numbers. Default to the country most people use.
- Show the number as people type it; format it after.
- Validate it when the field loses focus, and say what's wrong in the message.

## Accessibility

- **Keyboard:** Tab moves to the country prefix, then to the number. Enter or Space opens the country menu; the arrow keys move through it and Enter picks a country.
- **Screen reader:** name the prefix by what it does and its value, such as "Country code, United States +1". The flag is decorative. Use `type="tel"` and `autocomplete="tel"` on the number.
- **Contrast:** the number, label and dial code meet 4.5:1. Known issues, light mode: the placeholder is 3.5:1 and the field's border 1.3:1.

## Content guidelines

- Label it "Phone number". Use a placeholder that shows the format, such as (404) 555-0134.

## Related

- [Text field](#/components/text-field), [Dropdown menu](#/components/dropdown-menu)
- [Sign-in screens](#/patterns/auth)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Property names in sentence case; a Value property, and Icon after is on or off, as on the Text field |
| 18 Dec 2026 | The country menu opens 6 above the field when there isn't room below, as every menu does |
| 17 Dec 2026 | The country menu's rows have 16 at the sides (were 15), as every menu row has |
| 14 Dec 2026 | Padding 0/16/0/0 and gap 16 (were 15); Compact 0/10/0/0 and gap 10, with 16 icons. The menu opens 6 below (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state, the countries and the country menu; specs, usage and accessibility |
| 4 Dec 2026 | The country flag part is now called Country flag, so the name doesn't clash with the Flag component |
| 3 Dec 2026 | Renamed from Phone Input |
