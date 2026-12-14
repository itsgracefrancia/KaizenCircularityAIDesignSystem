---
lead: Shows how far a process has got, when the share done is known.
---
# Examples

## Default

```example Default
<div class="stack" style="width:240px"><div style="font:400 12px/1.3 var(--font);color:var(--text-secondary)">Uploading 3 of 5 files</div><div class="ds-progress"><div class="ds-progress__fill" style="width:60%"></div></div></div>
```

## Success

The full bar turns green when the process is done.

```example Success
<div class="stack" style="width:240px"><div style="font:400 12px/1.3 var(--font);color:var(--text-secondary)">Upload complete</div><div class="ds-progress ds-progress--success"><div class="ds-progress__fill" style="width:100%"></div></div></div>
```

## Inverse

On a bold fill.

```example Inverse
<div class="ds-on-bold" style="width:270px">Preparing the export<div class="ds-progress ds-progress--inverse"><div class="ds-progress__fill" style="width:40%"></div></div></div>
```

## Indeterminate

When the share done isn't known yet: a short segment moves along the track.

```example Indeterminate
<div class="ds-progress ds-progress--indeterminate"><div class="ds-progress__fill"></div></div>
```

## Inverse indeterminate

```example Inverse indeterminate
<div class="ds-on-bold" style="width:270px">Preparing the export<div class="ds-progress ds-progress--inverse ds-progress--indeterminate"><div class="ds-progress__fill"></div></div></div>
```

# Specs

| Part | Value |
|---|---|
| Height | 4 |
| Radius | Fully round |
| Width | Fills its container |
| Track | `border/default` |
| Fill | `background/accent`; its width is the share done |
| Success | Fill `icon/success`, when it's done |
| Inverse | Track `background/avatar-overlay`, fill `text/on-bold` |
| Indeterminate | A 30 % segment that moves along the track |

## Properties

| Property | Values |
|---|---|
| Appearance | Default (default), Success, Inverse |
| Indeterminate | False (default), True; for Default and Inverse |

# Usage

:::decision 4 Dec 2026
Progress bar is 4 high and fully round, in accent blue. Default, Success (green when done), Inverse and Indeterminate.
:::

## Usage

- Use it for a system process whose share done is known: saving, uploading, preparing an export.
- Put a label above it that says what's happening and how far: “Uploading 3 of 5 files”.
- Turn it Success when the process ends, then remove it.
- A short wait of unknown length is a [Spinner](#/components/spinner). The steps of a flow are a [Progress tracker](#/components/progress-tracker).

:::do
<div class="stack" style="width:200px"><div style="font:400 12px/1.3 var(--font);color:var(--text-secondary)">Uploading 3 of 5 files</div><div class="ds-progress"><div class="ds-progress__fill" style="width:60%"></div></div></div>
---
Say what's happening above the bar.
:::
:::dont
<div class="stack" style="width:200px"><div style="font:400 12px/1.3 var(--font);color:var(--text-secondary)">Step 2 of 4: Details</div><div class="ds-progress"><div class="ds-progress__fill" style="width:50%"></div></div></div>
---
Don't show a flow's steps with it: use a Progress tracker.
:::

## Accessibility

- **Screen reader:** use `role="progressbar"`, named by its label, with `aria-valuenow` from 0 to 100. An indeterminate bar has no value. Announce when the process is done.
- **Motion:** the indeterminate segment stops when reduced motion is on.
- **Contrast:** known issues: in light mode the blue fill is 2.7:1 against its track and the green Success fill 1.7:1, under the 3:1 graphics need; the label above the bar says how far it has got.

## Related

- [Spinner](#/components/spinner)
- [Skeleton](#/components/skeleton)
- [Progress tracker](#/components/progress-tracker)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: each appearance as its own example, Inverse indeterminate, Properties and Accessibility |
| 4 Dec 2026 | First version |
