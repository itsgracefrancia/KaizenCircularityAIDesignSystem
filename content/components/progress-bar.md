---
lead: Shows how far a process has got, when the share done is known.
---
# Examples

## Appearances

```example Default and Success
<div class="stack" style="width:240px">
<div style="font:400 12px/1.3 var(--font);color:var(--text-secondary)">Uploading 3 of 5 files</div>
<div class="ds-progress"><div class="ds-progress__fill" style="width:60%"></div></div>
<div style="font:400 12px/1.3 var(--font);color:var(--text-secondary);margin-top:10px">Upload complete</div>
<div class="ds-progress ds-progress--success"><div class="ds-progress__fill" style="width:100%"></div></div>
</div>
```

## Indeterminate

When the share done isn't known yet.

```example Indeterminate
<div class="ds-progress ds-progress--indeterminate"><div class="ds-progress__fill"></div></div>
```

## Inverse

On a bold fill.

```example Inverse
<div class="ds-on-bold" style="width:270px">Preparing the export<div class="ds-progress ds-progress--inverse"><div class="ds-progress__fill" style="width:40%"></div></div></div>
```

# Specs

| Part | Value |
|---|---|
| Height | 4 |
| Radius | Fully round |
| Width | Fills its container |
| Track | `border/default` |
| Fill | `accent/primary`; its width is the share done |
| Success | Fill `status/complete`, when it's done |
| Inverse | Track `surface/avatar-overlay`, fill `text/on-color` |
| Indeterminate | A 30 % segment that moves along the track |
| Properties | Appearance Default, Success or Inverse; Indeterminate |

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

## Related

- [Spinner](#/components/spinner)
- [Skeleton](#/components/skeleton)
- [Progress tracker](#/components/progress-tracker)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | First version |
