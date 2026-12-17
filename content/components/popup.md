---
lead: A floating card with a title and a message, opened from the control it explains.
---
# Examples

## Appearances

### Default

```example Default
<div class="ds-popup"><div class="ds-popup__content"><div class="ds-popup__title">Shared with your team</div><div class="ds-popup__desc">Everyone in Warehouse 01 can see and edit this list.</div></div></div>
```

### Information

The icon and its colour give the tone, as on a [Flag](#/components/flag).

```example Information
<div class="ds-popup ds-popup--information"><i class="i" data-i="info"></i><div class="ds-popup__content"><div class="ds-popup__title">Updated every hour</div><div class="ds-popup__desc">The next update is in 20 minutes.</div></div></div>
```

### Warning

```example Warning
<div class="ds-popup ds-popup--warning"><i class="i" data-i="warning"></i><div class="ds-popup__content"><div class="ds-popup__title">Above the usual range</div><div class="ds-popup__desc">This value is higher than in the last 30 days. Check it before you save.</div></div></div>
```

### Error

```example Error
<div class="ds-popup ds-popup--error"><i class="i" data-i="error"></i><div class="ds-popup__content"><div class="ds-popup__title">Weight missing</div><div class="ds-popup__desc">Enter a weight for Item A before you publish.</div></div></div>
```

## Without a title

Show title off leaves the message only.

```example Without a title
<div class="ds-popup ds-popup--information"><i class="i" data-i="info"></i><div class="ds-popup__content"><div class="ds-popup__desc">Includes the items that are on their way.</div></div></div>
```

## From its control

The popup opens from the control it explains, 6 from it.

```example From its control
<span class="ds-popup-demo"><span class="ds-btn ds-btn--icon ds-btn--compact" aria-label="About this value" aria-expanded="true"><i class="i" data-i="info"></i></span><span class="ds-popup ds-popup--information"><i class="i" data-i="info"></i><span class="ds-popup__content"><span class="ds-popup__title">Updated every hour</span><span class="ds-popup__desc">The next update is in 20 minutes.</span></span></span></span>
```

## With a pointer

A pointer is optional, as on the [Tooltip](#/components/tooltip): on the side that faces the control, 8 from the corner, drawn with the container's border. {{decision:14 Dec 2026}}

```example Pointers
<div class="ds-overlay-row"><div class="ds-popup ds-popup--information ds-popup--ptr-top"><i class="i" data-i="info"></i><div class="ds-popup__content"><div class="ds-popup__title">Updated every hour</div><div class="ds-popup__desc">The next update is in 20 minutes.</div></div></div><div class="ds-popup ds-popup--ptr-left"><div class="ds-popup__content"><div class="ds-popup__title">Shared with your team</div><div class="ds-popup__desc">Everyone in Warehouse 01 can see and edit this list.</div></div></div></div>
```

## With a close

Show close adds a close at the right of the title row, for a popup that stays open until it's closed. {{decision:17 Dec 2026}}

```example With a close
<div class="ds-popup ds-popup--error ds-popup--ptr-top"><i class="i" data-i="error"></i><div class="ds-popup__content"><div class="ds-popup__title">Out of range · Line 2</div><div class="ds-popup__desc">Temperature above the limit</div></div><i class="i ds-popup__close" data-i="close"></i></div>
```

## A key

A key to a value's ranges runs over more than a line, so it's a Popup, not a Tooltip. {{decision:14 Dec 2026}}

```example Key
<div class="ds-popup ds-popup--information ds-popup--ptr-bottom"><i class="i" data-i="info"></i><div class="ds-popup__content"><div class="ds-popup__title">Daily target</div><div class="ds-popup__desc">On target: 120 or more<br>Close: 100 to 119<br>Under: below 100</div></div></div>
```

# Specs

| Part | Value |
|---|---|
| Width | 320; hugs its height |
| Padding | 16; gap 10 |
| Radius | 5 |
| Container | `background/panel`, 1 px `border/default`, `elevation/floating`: the [Dropdown menu](#/components/dropdown-menu)'s container |
| Icon | Default 19: `info` in `icon/information`, `warning` in `icon/warning`, `error` in `icon/danger`. None on Default |
| Title | `Body strong`, `text/primary` |
| Message | `Body`, `text/secondary`, 6 under the title |
| Pointer | Optional: 12 × 6 with the container's border, on the side that faces the control, 8 from the corner |
| Close | Optional: Default 19, `close` in `icon/default`, at the right of the title row |

## Properties

| Property | Values |
|---|---|
| Appearance | Default (default), Information, Warning, Error |
| Pointer | None (default), Bottom, Top, Left, Right: the side it's on |
| Title, Show title | Shown by default |
| Description | The message |
| Show close | False (default), True |

# Usage

## Usage

- Use a Popup for content richer than a [Tooltip](#/components/tooltip): a title and a message. It opens from the control it explains.
- Information, Warning and Error add the Flag's icon in the status colour, for example to explain a highlighted table cell.
- A short text label for an element is a Tooltip. A list of actions or options is a [Dropdown menu](#/components/dropdown-menu). A task that needs an answer is a [Modal dialog](#/components/modal-dialog).
- A key, or any text longer than a label, goes in a Popup rather than a Tooltip. {{decision:14 Dec 2026}}
- A short form or a choice is a [Popover](#/components/popover).
- Add a close when the popup stays open until it's closed, for example over a live reading the user keeps checking. {{decision:17 Dec 2026}}

## Accessibility

- **Keyboard:** the control that opens it is a button: Enter or Space opens the popup, and Escape closes it and returns focus to the control. A close, when shown, is a button in the tab order and does the same.
- **Screen reader:** set `aria-expanded` on the control and point it to the popup with `aria-controls`. Give the popup `role="dialog"`, named by its title, or by its message when it has no title. Name the close button "Close".
- **Contrast:** the title is 17.2:1 and the message 4.9:1 in light mode; 16.3:1 and 9.0:1 in dark. The Information icon is 3.5:1 and the Error icon 3.6:1 in light mode; the close is 5.3:1 (5.7:1 in dark). Known issue: the Warning icon is 1.9:1 in light mode, under the 3:1 icons need (7.3:1 in dark).

## Related

- [Tooltip](#/components/tooltip)
- [Popover](#/components/popover)
- [Flag](#/components/flag)
- [Dropdown menu](#/components/dropdown-menu)
- [Table](#/components/table)

# Changelog

| Date | Change |
|---|---|
| 17 Dec 2026 | New: an optional close (Show close), Default 19 in `icon/default` at the right of the title row |
| 14 Dec 2026 | One popup for the tablet and the desktop. New: an optional pointer, and keys move here from tooltips. Padding 16 and the message 6 under the title (were 15 and 5) |
| 4 Dec 2026 | First version: Default, Information, Warning and Error |
