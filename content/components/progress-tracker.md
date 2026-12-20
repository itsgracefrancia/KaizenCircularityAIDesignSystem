---
lead: Shows the steps of a flow and where people are in it.
---
# Examples

## Three steps

```example Three steps {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Choose items</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Confirm</span></li></ol>
```

## Four steps

```example Four steps {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Choose items</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Set quantities</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Confirm</span></li></ol>
```

## Five steps

```example Five steps {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Choose items</span></li><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Set quantities</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Assign</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Confirm</span></li></ol>
```

## Step states

Visited, Current and Unvisited.

```example Step states {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Visited</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Current</span></li><li class="ds-tracker__step"><span class="ds-tracker__label">Unvisited</span></li></ol>
```

## With step numbers

An optional overline above each label.

```example With step numbers {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__over">Step 1</span><span class="ds-tracker__label">Choose items</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__over">Step 2</span><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step"><span class="ds-tracker__over">Step 3</span><span class="ds-tracker__label">Confirm</span></li></ol>
```

## With icons

An optional check on visited steps and a lock on steps that aren't open yet.

```example With icons {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__label"><i class="i" data-i="check"></i>Choose items</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step"><span class="ds-tracker__label"><i class="i" data-i="lock"></i>Confirm</span></li></ol>
```

## On the last step

```example On the last step {block}
<ol class="ds-tracker" aria-label="Progress"><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Choose items</span></li><li class="ds-tracker__step is-visited"><span class="ds-tracker__label">Review</span></li><li class="ds-tracker__step is-current" aria-current="step"><span class="ds-tracker__label">Confirm</span></li></ol>
```

# Specs

## Anatomy

```tree
Progress tracker   fills the width, 53 high (73 with step numbers), padding 12/16, gap 8
                   background/stepper, 1 px border/default, radius 8, elevation/card
  Step             shares the width equally, gap 6
    Overline       optional: "Step n", Label caps
    Label          an optional check or lock icon, then the step's name
    Bar            4 high, radius 2
```

## Step states

| State | Label | Bar | Overline |
|---|---|---|---|
| Current | `Body strong`, `text/primary` | `background/accent` | `text/information` |
| Visited | `Body`, `text/secondary`; optional check | `background/accent` | `text/secondary` |
| Unvisited | `Body`, `text/tertiary`; optional lock | `border/default` | `text/tertiary` |

## Properties

| Property | Values |
|---|---|
| Steps | 3 (default), 4, 5 |
| Step: State | Current (default), Visited, Unvisited |
| Step: Show step, Step | Off by default; "Step n" |
| Step: Label | The step's name |
| Step: Show icon | Off by default: a check on a Visited step, a lock on an Unvisited one |

# Usage

## Usage

- Use the Progress tracker at the top of a flow of three to five steps: in the flow's upper bar or in a dialog. See [Flows](#/patterns/flows).
- Name each step with a short noun or verb phrase.
- Steps open in order. The lock marks a step that isn't open yet.
- For where a page sits in the app, use [Breadcrumbs](#/components/breadcrumbs).

## Accessibility

- **Screen reader:** an ordered list named "Progress", with `aria-current="step"` on the current step. Add the state to each visited and unvisited step in text, such as "Choose items, done".
- **Contrast:** the current label and the bars of visited steps meet the minimum. Known issues: unvisited labels are 1.9:1 in light mode and 2.4:1 in dark; the unvisited bar is 1.2:1. Without the icons, a visited step differs from an unvisited one only by colour, so show the icons where that matters.

## Related

- [Flows](#/patterns/flows), [Breadcrumbs](#/components/breadcrumbs)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | 53 high since the steps' gap became 6 (the page said 52); the examples were 6 taller from a page list style, now fixed. Show step and Show icon properties |
| 18 Dec 2026 | Padding and gap on the even scale: 12/16 (was 12/15), steps 6 apart (were 5) |
| 4 Dec 2026 | Full page: 3, 4 and 5 steps, the step states, step numbers and icons; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Stepper; steps are Current, Visited and Unvisited |
