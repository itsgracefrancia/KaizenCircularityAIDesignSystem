---
lead: Picks any number of options from a list, or one option that's saved with a form.
---
# Examples

## Unchecked

```example Unchecked
<span class="ds-checkbox"><span class="ds-checkbox__choice"><span class="ds-cb"></span><span class="ds-checkbox__label">Remember me</span></span></span>
```

## Checked

The label turns bold.

```example Checked
<span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">Remember me</span></span></span>
```

## Indeterminate

On a checkbox that controls others, when some of them are checked.

```example Indeterminate
<span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-mixed"><i class="i" data-i="remove"></i></span><span class="ds-checkbox__label">All regions</span></span></span>
```

## Disabled

For options that can't be picked, such as a filter option with no matches.

```example Disabled
<span class="ds-checkbox is-disabled"><span class="ds-checkbox__choice"><span class="ds-cb"></span><span class="ds-checkbox__label">Unchecked</span></span></span>
<span class="ds-checkbox is-disabled is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">Checked</span></span></span>
<span class="ds-checkbox is-disabled is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-mixed"><i class="i" data-i="remove"></i></span><span class="ds-checkbox__label">Indeterminate</span></span></span>
```

## With a count

In facet filters. Set the checkbox to fill its column so the count sits at the far right.

```example With a count
<div class="ds-checklist">
<span class="ds-checkbox ds-checkbox--fill is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">Active</span></span><span class="ds-checkbox__count">12</span></span>
<span class="ds-checkbox ds-checkbox--fill"><span class="ds-checkbox__choice"><span class="ds-cb"></span><span class="ds-checkbox__label">Inactive</span></span><span class="ds-checkbox__count">3</span></span>
<span class="ds-checkbox ds-checkbox--fill is-disabled"><span class="ds-checkbox__choice"><span class="ds-cb"></span><span class="ds-checkbox__label">Pending</span></span><span class="ds-checkbox__count">0</span></span>
</div>
```

## With a tag

A code Tag before the label, for options that have a short code.

```example With a tag
<div class="ds-checklist">
<span class="ds-checkbox ds-checkbox--fill is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-tag">ADM</span><span class="ds-checkbox__label">Administrators</span></span><span class="ds-checkbox__count">4</span></span>
<span class="ds-checkbox ds-checkbox--fill"><span class="ds-checkbox__choice"><span class="ds-cb"></span><span class="ds-tag">VWR</span><span class="ds-checkbox__label">Viewers</span></span><span class="ds-checkbox__count">18</span></span>
</div>
```

## Without a label

Turn the label off when the option's content sits next to the box.

```example Without a label
<span class="ds-checkbox"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span></span></span>
<span style="display:inline-flex;align-items:center;gap:10px;font:400 12px/1.4 var(--font);color:var(--text-primary)"><span class="ds-avatar">FL</span>F. Lastname</span>
```

# Specs

## Anatomy

```tree
Checkbox    hugs its content, gap 8
  Box       19 × 19, radius 5, background/control, 1 px border/control
            Checked or Indeterminate: background/accent, a 16 check or remove mark in text/on-bold
  Tag       optional, before the label
  Label     Body, text/primary; Body strong when checked or indeterminate
Count       optional, Label, text/tertiary, at the far right
```

A checkbox is 19 high on both platforms, the height of its box; with a Tag it's 20 on the tablet, where the Tag is 20 high. The label follows Body (12/17 on the tablet, 14/18 on the desktop) and the count follows Label (11/16 and 12/14).

## States

| State | Box | Label |
|---|---|---|
| Unchecked | `background/control`, 1 px `border/control` | `Body` |
| Checked | `background/accent`, check mark in `text/on-bold` | `Body strong` |
| Indeterminate | `background/accent`, remove mark in `text/on-bold` | `Body strong` |
| Disabled, unchecked | No fill, 1 px `border/input-disabled` | `text/disabled` |
| Disabled, checked or indeterminate | `background/disabled`, mark in `text/disabled` | `text/disabled` |

When disabled, the tag shows at 50 % and the count in `text/disabled`.

## Properties

| Property | Values |
|---|---|
| Checked | False (default), True, Indeterminate |
| State | Default, Disabled |
| Label, Show label | The label text; shown by default |
| Show tag | Off by default; edit the nested Tag |
| Show count, Count | Off by default |

There's no Invalid or Required state.

# Usage

## Usage

- Use checkboxes for options people can pick any number of, and for a single option that's saved with a form, such as Remember me.
- For a setting that takes effect at once, use a [Toggle](#/components/toggle). For one option from a short list, use [Radio cards](#/components/radio-card).
- Use Indeterminate only on a checkbox that controls others, when some of them are checked.
- In facet filters, an option with no matches stays in the list, disabled, with its count.

## Accessibility

- **Keyboard:** Tab moves to the checkbox. Space checks and unchecks it.
- **Screen reader:** the label names the checkbox. Indeterminate is announced as mixed (`aria-checked="mixed"`). A checkbox without a visible label still needs a name, such as "Select F. Lastname".
- **Touch:** tapping the label checks the box too.
- **Contrast:** the label and the checked box meet the minimum. Known issues, light mode: the unchecked box's border is 1.3:1 against its fill, under the 3:1 that controls need (4.9:1 in dark mode); and a disabled unchecked box doesn't show at all, because it has no fill and its border, `border/input-disabled`, is transparent.

## Content guidelines

- Write the label as what's true when it's checked: "Show archived", not "Hide archived".
- Start with a capital letter and leave out the full stop.

## Related

- [Radio card](#/components/radio-card), [Toggle](#/components/toggle)
- [Dropdown menu](#/components/dropdown-menu): checkbox items
- [Filter bar and search](#/patterns/filter-bar)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: the box, gap and marks are the same on both platforms; the label, count and Tag follow their text styles. Property names in sentence case: Show label, Show tag, Show count |
| 4 Dec 2026 | Full page: an example of each state, specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
