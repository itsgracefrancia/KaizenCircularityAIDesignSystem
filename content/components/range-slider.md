---
lead: Picks a value, or a range with two thumbs, on a scale.
---
# Examples

## Thumbs

### One

```example One thumb
<div class="ds-slider"><div class="ds-slider__head"><span class="ds-field__label">Opacity</span><span class="ds-slider__value">40 %</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:0;width:40%"></span><span class="ds-slider__thumb" style="left:40%" role="slider" aria-label="Opacity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" aria-valuetext="40 %" tabindex="0"></span></div></div>
```

### Two

A range: the part between the thumbs is filled.

```example Two thumbs
<div class="ds-slider"><div class="ds-slider__head"><span class="ds-field__label">Weight</span><span class="ds-slider__value">200–800 lb</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:20%;width:60%"></span><span class="ds-slider__thumb" style="left:20%" role="slider" aria-label="Minimum weight" aria-valuemin="0" aria-valuemax="1000" aria-valuenow="200" aria-valuetext="200 lb" tabindex="0"></span><span class="ds-slider__thumb" style="left:80%" role="slider" aria-label="Maximum weight" aria-valuemin="0" aria-valuemax="1000" aria-valuenow="800" aria-valuetext="800 lb" tabindex="0"></span></div></div>
```

## Current time

Show now marks the current time on the track, for a time slider such as a live view's ([Schedules and time views](#/patterns/time-views)).

```example Current time
<div class="ds-slider"><div class="ds-slider__head"><span class="ds-field__label">Time window</span><span class="ds-slider__value">−2 h to +6 h</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:12.5%;width:50%"></span><span class="ds-slider__now" style="left:25%" aria-hidden="true"></span><span class="ds-slider__thumb" style="left:12.5%" role="slider" aria-label="Hours back" aria-valuemin="-4" aria-valuemax="12" aria-valuenow="-2" aria-valuetext="2 h back" tabindex="0"></span><span class="ds-slider__thumb" style="left:62.5%" role="slider" aria-label="Hours ahead" aria-valuemin="-4" aria-valuemax="12" aria-valuenow="6" aria-valuetext="6 h ahead" tabindex="0"></span></div></div>
```

## Disabled

At 40 % opacity.

```example Disabled, one thumb
<div class="ds-slider is-disabled"><div class="ds-slider__head"><span class="ds-field__label">Opacity</span><span class="ds-slider__value">40 %</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:0;width:40%"></span><span class="ds-slider__thumb" style="left:40%" role="slider" aria-label="Opacity" aria-disabled="true" aria-valuenow="40"></span></div></div>
```

```example Disabled, two thumbs
<div class="ds-slider is-disabled"><div class="ds-slider__head"><span class="ds-field__label">Weight</span><span class="ds-slider__value">200–800 lb</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:20%;width:60%"></span><span class="ds-slider__thumb" style="left:20%" role="slider" aria-label="Minimum weight" aria-disabled="true" aria-valuenow="200"></span><span class="ds-slider__thumb" style="left:80%" role="slider" aria-label="Maximum weight" aria-disabled="true" aria-valuenow="800"></span></div></div>
```

## Without a label

Show label off leaves the control only.

```example Without a label
<div class="ds-slider"><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:0;width:65%"></span><span class="ds-slider__thumb" style="left:65%" role="slider" aria-label="Opacity" aria-valuenow="65" tabindex="0"></span></div></div>
```

## In a form

With the other fields of a dialog.

```example In a form {block}
<div class="ds-modal ds-modal--md">
<div class="ds-modal__head"><span>Edit Item A</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body">
<label class="ds-field"><span class="ds-field__label">Name <b>*</b></span><span class="ds-input"><span>Item A</span></span></label>
<div class="ds-slider"><div class="ds-slider__head"><span class="ds-field__label">Weight</span><span class="ds-slider__value">200–800 lb</span></div><div class="ds-slider__control"><span class="ds-slider__track"></span><span class="ds-slider__range" style="left:20%;width:60%"></span><span class="ds-slider__thumb" style="left:20%" role="slider" aria-label="Minimum weight" aria-valuenow="200" tabindex="0"></span><span class="ds-slider__thumb" style="left:80%" role="slider" aria-label="Maximum weight" aria-valuenow="800" tabindex="0"></span></div></div>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

# Specs

```tree
Range slider   280 wide in the library; V, gap 6
├ Label row    the label (Field label, text/primary) · the current value at the right (Body, text/secondary)
└ Control      39 high, for touch
   ├ Track     4 high, fully round, border/default
   ├ Range     the chosen part, background/accent
   ├ Now       with Show now: a 2 × 12 tick, r1, text/primary, at the
   │           current time, centred on the track
   └ Thumb     20; text/on-bold, 1 px border/control, elevation/card; one or two
```

The track is drawn like the [Progress bar](#/components/progress-bar), and the thumbs like the [Toggle](#/components/toggle)'s knob.

The control is 39 high on both platforms. With its label, a range slider is 64 high on the tablet and 63 on the desktop; the text follows its styles.

## Properties

| Property | Values |
|---|---|
| Thumbs | One (default), Two |
| State | Default (default), Disabled: 40 % opacity, as on the Toggle |
| Label, Value, Show label | Shown by default |
| Show now | Off by default; on, a tick marks the current time on the track |

# Usage

## Usage

- Use a Range slider to pick a value, or a range with two thumbs, on a scale.
- The label and the current value sit above the control, as on other fields.
- On a time slider, turn on Show now: the tick shows where the present is, between the thumbs that set how far the view reaches back and ahead.

## Accessibility

- **Keyboard:** each thumb takes focus. The arrow keys move it by one step, Page Up and Page Down by a larger step, and Home and End to the ends of the scale.
- **Screen reader:** each thumb is a `role="slider"` with its minimum, maximum and current value, and a text value with the unit, such as “200 lb”. With two thumbs, name them after what they set, such as “Minimum weight” and “Maximum weight”.
- **Contrast:** the label is 17.2:1 in light mode and 17.6:1 in dark; the value 4.9:1 and 9.7:1; the chosen part of the track 3.5:1 and 5.4:1; the now tick 4.9:1 on the chosen part and 13.4:1 on the track in light mode, 3.2:1 and 11.7:1 in dark. Known issues: the track is 1.3:1 in light mode and 1.5:1 in dark, and the thumb's border is 1.3:1 against the page in light mode, under the 3:1 controls need.

## Related

- [Progress bar](#/components/progress-bar)
- [Toggle](#/components/toggle)
- [Number field](#/components/number-field)

# Changelog

| Date | Change |
|---|---|
| 21 Dec 2026 | Show now: a 2 × 12 tick at the current time on the track, in `text/primary` |
| 18 Dec 2026 | Desktop values: the control is 39 high on both platforms; with its label, 63 high on the desktop (64 on the tablet) |
| 18 Dec 2026 | Gap on the even scale: 6 (was 5) |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | First version: one or two thumbs, Default and Disabled |
