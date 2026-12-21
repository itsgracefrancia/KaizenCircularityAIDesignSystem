---
title: Schedules and time views
lead: Views of work over time. The period navigator steps through it, the zoom sets its span, and the current time is marked on it.
---
## Rules

- A view that shows one period at a time has a [Period navigator](#/components/period-navigator) above it: Today, the previous and next period, and the period, which opens the [Calendar](#/components/calendar).
- When the view can change its span, a zoom [Segmented control](#/components/segmented-control) sits 20 after the navigator. It offers only the spans the view supports: Day, 3 days, Week, Month, Year.
- The current time is a now line with its tag, centred in the axis, and the past is shaded under the axis ([Timeline](#/components/timeline)).
- A live view follows the present, so it shows a window around now instead of a period. A time slider sets how far it reaches back and ahead (“−2 h to +6 h”), and Now brings the view back to the present. Both sit at the right end of the legend row, under the timeline.
- A live dot ({{token:icon/success}}) marks the one option that's live now, such as the current shift in a Segmented control ([Segment](#/components/segment)).
- Write a period as the view shows it: Jan 11–17, 2027 for a week, December 2026 for a month.

## Sizes

No tablet screen uses these views yet, so the sizes are the desktop's.

```tree
Period controls  H, gap 20, above the view
├ Navigator      Period navigator, Compact: Today · Previous · the period
│                · Next, 10 apart
└ Zoom           Segmented control, Compact; 330 wide with five spans
Live controls    H, gap 10, at the right end of the legend row, 20 after
│                the legend
├ Time slider    H, gap 10: a Range slider with two thumbs, 156 wide,
│                with Show now on (a tick at now on its track) · its
│                value at the right
└ Now            Button, Default: “Now”
```
