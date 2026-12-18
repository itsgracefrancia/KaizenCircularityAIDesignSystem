---
lead: Turns a setting on or off. The change takes effect at once.
---
# Examples

## Off

```example Off
<span class="ds-toggle" role="switch" aria-checked="false" aria-label="Notifications"></span>
```

## On

```example On
<span class="ds-toggle is-on" role="switch" aria-checked="true" aria-label="Notifications"></span>
```

## Disabled

At 40 %, off and on.

```example Disabled
<span class="ds-toggle is-disabled" role="switch" aria-checked="false" aria-disabled="true" aria-label="Notifications"></span>
<span class="ds-toggle is-on is-disabled" role="switch" aria-checked="true" aria-disabled="true" aria-label="Notifications"></span>
```

## In a settings row

The label and its description sit at the left, the toggle at the right.

```example In a settings row {block}
<div style="max-width:520px">
<div class="ds-setting"><span class="ds-setting__text"><span>Email notifications</span><span class="ds-setting__desc">A daily summary of changes.</span></span><span class="ds-toggle is-on" role="switch" aria-checked="true" aria-label="Email notifications"></span></div>
<div class="ds-setting"><span class="ds-setting__text"><span>Sound</span><span class="ds-setting__desc">Play a sound when an item needs attention.</span></span><span class="ds-toggle" role="switch" aria-checked="false" aria-label="Sound"></span></div>
</div>
```

# Specs

## Anatomy

```tree
Toggle    40 × 20 on both platforms, padding 2, fully round
  Track   off: background/toggle-off; on: background/accent
  Knob    16, text/on-bold; at the left when off, the right when on
```

## Properties

| Property | Values |
|---|---|
| Checked | False (default), True |
| State | Default, Disabled (the whole toggle at 40 %) |

The Toggle is the control only. For a labelled row, use the [Toggle field](#/components/toggle-field) or a [settings row](#/patterns/settings-rows).

# Usage

## Usage

- Use a toggle for a setting that takes effect as soon as it changes. If the change waits for Save, use a [Checkbox](#/components/checkbox).
- Always give the toggle a label, next to it in its row.
- Don't put the state in the label ("On", "Off"): the toggle shows it.

:::do
<div class="ds-setting" style="width:300px"><span>Email notifications</span><span class="ds-toggle is-on"></span></div>
---
Label the setting and let the toggle show its state.
:::
:::dont
<div class="ds-setting" style="width:300px"><span>Email notifications: on</span><span class="ds-toggle is-on"></span></div>
---
Don't repeat the state in the label.
:::

## Accessibility

- **Keyboard:** Tab moves to the toggle. Space switches it.
- **Screen reader:** use `role="switch"` with `aria-checked`, named by the row's label.
- **Contrast:** the on toggle meets 3:1. Known issue: in light mode the off track is 1.3:1 against the page and the knob 1.3:1 against the track, so the off toggle is hard to see. Dark mode passes.

## Related

- [Toggle field](#/components/toggle-field), [Checkbox](#/components/checkbox)
- [Settings rows](#/patterns/settings-rows)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 40 × 20 on both platforms, as on the tablet |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Switch; On is now Checked |
