---
lead: A short text label that names or explains an element, shown on hover or keyboard focus.
---
# Examples

## Default

```example On an icon button
<span class="ds-tooltip-demo"><span class="ds-tooltip">Copy link</span><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="content_copy"></i></span></span>
```

## Long text

Text wraps at 240.

```example Wrapping
<span class="ds-tooltip">Download the last 30 days of activity as a spreadsheet</span>
```

## On truncated text

Shows the full text of a label that's cut short.

```example Truncated text
<span class="ds-tooltip-demo"><span class="ds-tooltip">Update the quarterly report for the review</span><span style="display:block;width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Update the quarterly report for the review</span></span>
```

## With a pointer

A pointer is optional. It sits on the side that faces the trigger, 8 from the corner: place the tooltip so the pointer points at the trigger. {{decision:14 Dec 2026}}

```example Pointers
<div class="ds-overlay-row"><span class="ds-tooltip ds-tooltip--ptr-bottom">Download</span><span class="ds-tooltip ds-tooltip--ptr-top">Share</span><span class="ds-tooltip ds-tooltip--ptr-left">Copy link</span><span class="ds-tooltip ds-tooltip--ptr-right">Copy link</span></div>
```

# Specs

| Part | Value |
|---|---|
| Fill | `background/inverse`: dark in light mode, light in dark mode |
| Text | `Body`, `text/inverse` |
| Padding | 6/10 |
| Radius | 5 |
| Width | Hugs its text; wraps at 240 |
| Pointer | Optional: a 12 × 6 triangle in the fill, on the side that faces the trigger, 8 from the corner |
| Position | 6 from its trigger (from the pointer's tip when it has one), above it by default; below or beside it when there isn't room |
| Opening | On hover or keyboard focus, after a short delay. Closes when the pointer or focus leaves, or on Escape |

## Properties

| Property | Values |
|---|---|
| Pointer | None (default), Bottom, Top, Left, Right: the side it's on |
| Label | "Copy link" by default; a few words |

# Usage

:::decision 4 Dec 2026
A Tooltip holds a short text label only. It opens on hover or keyboard focus after a short delay. Touch screens don't show it, so it never holds anything essential.
:::

## Usage

- Name every icon-only button with a tooltip.
- Show the full text of a truncated label.
- Never put something essential in a tooltip: touch screens don't show it. Instructions, errors and required information go on the screen.
- No links, buttons or other controls in a tooltip.
- Anything longer than a label, such as a key, goes in a [Popup](#/components/popup). {{decision:14 Dec 2026}}

:::do
<span class="ds-tooltip-demo"><span class="ds-tooltip">Copy link</span><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="content_copy"></i></span></span>
---
Name an icon-only button.
:::
:::dont
<span class="ds-tooltip-demo"><span class="ds-tooltip">Passwords need 12 characters, a number and a symbol</span><span class="ds-input" style="width:200px"><span class="ph">Password</span></span></span>
---
Don't hide what someone needs to complete a field: put it in the field's message.
:::

## Accessibility

- **Keyboard:** it opens when its trigger gets keyboard focus. Escape closes it without moving focus.
- **Pointer:** it stays open while the pointer is on it, so it can be read.
- **Screen reader:** use `role="tooltip"`, linked to its trigger with `aria-describedby`. An icon-only button still needs its own name (`aria-label`); the tooltip shows the same words.
- **Contrast:** 17.2:1 in light mode and 17:1 in dark.

## Content guidelines

- A few words, sentence case, no end punctuation.
- For an icon button, use the action's name: Copy link, Download, Delete.

## Related

- [Button](#/components/button)
- [Popup](#/components/popup)
- [Text field](#/components/text-field)
- [Motion and interaction](#/foundations/motion)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | One tooltip for the tablet and the desktop. New: an optional pointer. Padding 6/10 and 6 from its trigger (were 5). A key, or other text longer than a label, moves to a Popup |
| 4 Dec 2026 | Full page: truncated text, Properties and Accessibility |
| 4 Dec 2026 | First version |
