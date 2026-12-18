---
lead: A label and a toggle in one outlined row. Turning it on raises the row and shows the field it unlocks.
---
# Examples

## Off

Outline only, with the label in secondary text.

```example Off
<div class="ds-toggle-field"><div class="ds-toggle-field__head"><span>Set a custom threshold</span><span class="ds-toggle" role="switch" aria-checked="false" aria-label="Set a custom threshold"></span></div></div>
```

## On

The row is raised, the label turns primary and the field appears below.

```example On
<div class="ds-toggle-field is-on"><div class="ds-toggle-field__head"><span>Set a custom threshold</span><span class="ds-toggle is-on" role="switch" aria-checked="true" aria-label="Set a custom threshold"></span></div><label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="num">75</span><span class="ds-input__unit">%</span></span></label></div>
```

## In a form

```example In a form
<div class="stack" style="max-width:380px">
<label class="ds-field" style="width:100%"><span class="ds-field__label">Name</span><span class="ds-input">Daily summary</span></label>
<div class="ds-toggle-field is-on"><div class="ds-toggle-field__head"><span>Set a custom threshold</span><span class="ds-toggle is-on"></span></div><label class="ds-field"><span class="ds-field__label">Threshold</span><span class="ds-input"><span class="num">75</span><span class="ds-input__unit">%</span></span></label></div>
<div class="ds-toggle-field"><div class="ds-toggle-field__head"><span>Limit exports per day</span><span class="ds-toggle"></span></div></div>
</div>
```

# Specs

## Anatomy

```tree
Toggle field   fills its column, 1 px border/default, radius 5
  Off          39 high, padding 0/16; no fill
  On           padding 10/16, gap 16; background/control-raised
  Header       label at the left, the Toggle at the right
    Label      Body; text/secondary when off, text/primary when on
    Toggle     40 × 20
  Field        on only: a Number field, Filled
```

Off, a toggle field is 39 high on both platforms. On, it grows with its Number field: 120 high on the tablet and 119 on the desktop. The label follows Body (12/17 on the tablet, 14/18 on the desktop).

## Properties

| Property | Values |
|---|---|
| Checked | False (default), True |
| Label | “Set a custom threshold” by default |

# Usage

## Usage

- Use a Toggle field for an option that unlocks a value, such as a custom threshold. When it's off, the default applies.
- Put it in a form, at the full width of the column.
- For a list of settings without a value, use [settings rows](#/patterns/settings-rows) or the toggle rows in [Forms](#/patterns/forms).

## Accessibility

- **Keyboard:** Tab moves to the toggle, then into the field when it's on. Space switches the toggle.
- **Screen reader:** the toggle is a `role="switch"` named by the row's label. When it turns on, the new field follows it in the reading order. Don't move focus into it.
- **Contrast:** the label meets 4.5:1 in both states. Known issue: the off toggle's track is 1.3:1 in light mode (see [Toggle](#/components/toggle)).

## Related

- [Toggle](#/components/toggle), [Number field](#/components/number-field)
- [Forms](#/patterns/forms), [Settings rows](#/patterns/settings-rows)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Padding and gap on the even scale: 0/16 off and 10/16 on, gap 16 (were 0/15, 10/15 and 15). Desktop values: off 39 high on both platforms; on 119 high on the desktop (120 on the tablet). New Label property for the setting's name |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Switch Input; On is now Checked |
