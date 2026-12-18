---
lead: The date and time in the app bar: two lines, read-only.
---
# Examples

## Default

```example Default
<time class="ds-clock" datetime="2026-12-04T11:05"><span class="ds-clock__date">Fri Dec 4</span><span>11:05 AM</span></time>
```

## In the app bar

At the right, before Notifications and the avatar.

```example In the app bar {block}
<div class="ds-appbar-demo"><span><span class="ds-btn ds-btn--icon" aria-label="Open the menu"><i class="i" data-i="dehaze"></i></span><span class="chip">Home</span></span><span><time class="ds-clock" datetime="2026-12-04T11:05"><span class="ds-clock__date">Fri Dec 4</span><span>11:05 AM</span></time><span class="ds-btn ds-btn--icon" aria-label="Notifications"><i class="i" data-i="notifications"></i></span><span class="ds-avatar ds-avatar--default" aria-hidden="true">FL</span></span></div>
```

# Specs

## Anatomy

```tree
Clock    86 × 39, padding 0/16; background/panel, 1 px border/default, radius 5
         The fill is the app bar's, so in the bar it reads as an outline
  Date   Body, text/secondary
  Time   Body, text/primary
```

## Properties

| Property | Values |
|---|---|
| Time | The current time, such as 11:05 AM |

# Usage

## Usage

- The Clock is always in the app bar, after the page controls and before Notifications. See [App bar](#/patterns/app-bar).
- It's read-only.
- Show the date as a short weekday, month and day (Fri Dec 4) and the time in 12-hour form (11:05 AM).

## Accessibility

- **Screen reader:** use a `time` element with a machine-readable `datetime`. Don't announce each minute's change: no live region.
- **Contrast:** the date is 4.9:1 and the time 17.2:1 on the header in light mode.

## Related

- [App bar](#/patterns/app-bar)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Padding on the even scale: 0/16 (was 0/15) |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
