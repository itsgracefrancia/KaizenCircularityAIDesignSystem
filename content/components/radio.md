---
lead: The radio indicator. It shows which one option of a set is chosen, inside a Radio card or a menu row.
---
# Examples

## Checked

```example Checked
<span class="ds-radio is-on"></span>
```

## Unchecked

```example Unchecked
<span class="ds-radio"></span>
```

## In a Radio card

The usual place for a radio.

```example In a Radio card
<div class="ds-radio-cards">
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><span class="ds-radio-card__text">Authenticator app</span></span>
<span class="ds-radio-card"><span class="ds-radio"></span><span class="ds-radio-card__text">Text message</span></span>
</div>
```

## In a menu

Radio items in a [Dropdown menu](#/components/dropdown-menu), for one choice such as a sort order.

```example In a menu
<div class="ds-menu" style="width:238px">
<div class="ds-menu__group">Sort by</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-radio is-on"></span>Newest first</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-radio"></span>Oldest first</div>
<div class="ds-menu__row ds-menu__row--control"><span class="ds-radio"></span>Name, A to Z</div>
</div>
```

# Specs

## Anatomy

```tree
Radio       16 × 16 on both platforms, round
  Checked   border/accent ring (2), then a 3 px background/radio-ring, then the background/radio-dot centre
  Unchecked 1 px border/control, no fill
```

## Properties

| Property | Values |
|---|---|
| Checked | True (default), False |

There's no Disabled, Invalid or Required state. Inside a disabled menu row, the radio shows at 40 %.

# Usage

## Usage

- Use the radio inside a [Radio card](#/components/radio-card) or a menu row, not on its own.
- One radio in a set is always checked. If nothing should be chosen by default, add an option such as None.
- For options people can pick several of, use [Checkboxes](#/components/checkbox).

## Accessibility

- **Keyboard:** Tab moves into the set, to the checked option. The arrow keys move the choice.
- **Screen reader:** group the options (`role="radiogroup"`) and give the group a name, such as "Verification method". Each option is named by its label.
- **Contrast:** the checked radio meets 3:1. Known issue: in light mode the unchecked radio's border is 1.3:1, under the 3:1 that controls need. It's 4.9:1 in dark mode.

## Related

- [Radio card](#/components/radio-card), [Checkbox](#/components/checkbox)
- [Dropdown menu](#/components/dropdown-menu): radio items

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 16 × 16 on both platforms, as on the tablet |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility. The checked radio now shows its 2 px accent ring |
| 3 Dec 2026 | Renamed values: Selected is now Checked |
