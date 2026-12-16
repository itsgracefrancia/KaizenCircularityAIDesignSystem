---
lead: Picks the days a weekly repeat falls on, Monday to Sunday.
---
# Examples

## Weekday picker

Seven days, Monday to Sunday, 6 apart. A chosen day is filled with the accent, as a chosen day in the Date picker. {{decision:15 Dec 2026}}

```example Weekday picker
<div class="ds-weekdays" role="group" aria-label="Repeats on"><button class="ds-day-toggle" aria-pressed="true" aria-label="Monday">M</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Tuesday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Wednesday">W</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Thursday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Friday">F</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Saturday">S</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Sunday">S</button></div>
```

## Compact

31 high, the Compact button's height.

```example Compact
<div class="ds-weekdays ds-weekdays--compact" role="group" aria-label="Repeats on"><button class="ds-day-toggle" aria-pressed="true" aria-label="Monday">M</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Tuesday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Wednesday">W</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Thursday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Friday">F</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Saturday">S</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Sunday">S</button></div>
```

## Day states

Off has the Default button's look; On is filled with the accent and has a white letter.

```example Day states
<div style="display:flex;gap:6px"><button class="ds-day-toggle" aria-pressed="false" aria-label="Monday">M</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Monday">M</button></div>
```

## In a form

In a repeat field: the interval and its unit, the days, and an end date.

```example In a form
<div style="display:flex;flex-direction:column;align-items:flex-start;gap:10px">
<span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">Repeat</span></span></span>
<div style="display:flex;align-items:center;gap:10px"><span class="ds-field__label">Every</span><span class="ds-input" style="width:56px"><span class="num">1</span></span><span class="ds-input" style="width:120px">Week<i class="i ds-input__after" data-i="expand_more"></i></span></div>
<div class="ds-weekdays" role="group" aria-label="Repeats on"><button class="ds-day-toggle" aria-pressed="true" aria-label="Monday">M</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Tuesday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Wednesday">W</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Thursday">T</button><button class="ds-day-toggle" aria-pressed="true" aria-label="Friday">F</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Saturday">S</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Sunday">S</button></div>
<span class="ds-field"><span class="ds-field__label">Until</span><span class="ds-input"><span>03/31/27</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
</div>
```

# Specs

## Anatomy

```tree
Weekday picker   seven Day toggles, Monday to Sunday, 6 apart (space/6)
└ Day toggle     a square: 39 (Default) or 31 (Compact), size/control-default or size/control-compact; radius 5
  Letter         the day's first letter, Body strong
```

## States

| State | Fill | Border | Letter |
|---|---|---|---|
| Off | the Default button's: `button/default-top` to `button/default-bottom` | 1 px `border/default` | `text/primary` |
| On | `background/accent` | none | `text/on-bold` |

## Properties

| Part | Property | Values |
|---|---|---|
| Weekday picker | Spacing | Default (default), Compact. Set each nested Day toggle's State |
| Day toggle | State | Off (default), On |
| Day toggle | Spacing | Default (default), Compact |
| Day toggle | Letter | Text: the day's first letter |

# Usage

:::decision 15 Dec 2026
A chosen day is filled with the accent and has a white letter, as a chosen day in the Date picker. The letter is 3.5:1 in light mode and 3.2:1 in dark, a known issue it shares with the Date picker.
:::

## Usage

- Use it to pick the days a weekly repeat falls on, such as an event that happens every Monday, Wednesday and Friday.
- Days run Monday to Sunday, as the [Calendar](#/components/calendar)'s weeks do.
- Give it the height of the fields around it: Default or Compact.

## Accessibility

- **Keyboard:** each day is a button in the tab order; Enter or Space turns it on or off.
- **Screen reader:** use buttons with `aria-pressed`, each named by its full day, such as “Monday”, because letters repeat (T, S). Group them with `role="group"` and the field's label, such as “Repeats on”.
- **Contrast:** an off day's letter is 17.2:1 at the top of its fill and 15.7:1 at the bottom in light mode, and 12.6:1 and 14.7:1 in dark. An on day's fill is 3.5:1 against a light page and 5.4:1 against the dark page (4.4:1 on a dark card). Known issues: an on day's white letter is 3.5:1 on its fill in light mode and 3.2:1 in dark, as in the Date picker; an off day's border is 1.3:1 against a light page and 1.5:1 against the dark page (1.2:1 on a dark card), as the Default button's.

## Related

- [Calendar](#/components/calendar)
- [Date picker](#/components/date-picker)
- [Button](#/components/button)
- [Checkbox](#/components/checkbox)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: seven Day toggles, Monday to Sunday, Default 39 or Compact 31 square; a chosen day is filled with the accent |
