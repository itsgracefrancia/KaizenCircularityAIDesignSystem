---
title: Repeating events
lead: Events that repeat, such as weekly maintenance: setting the repeat, and changing or deleting one, later ones or all.
---
## Rules

- A Repeat checkbox under the event's times turns the repeat on. Its fields show only while it's checked: Every (a number, then the unit), the days ([Weekday picker](#/components/weekday-picker)), and Until (a [Date picker](#/components/date-picker)).
- In views, a repeating event is marked after its box, and the key names the mark: “Repeats” ([Timeline](#/components/timeline), day grid).
- Where a repeat is described, write it in words: “every Monday, 7AM–1PM”.
- Deleting a repeating event asks which ones: this one only, this and later ones, or all in the series, as [Radio cards](#/components/radio-card). The dialog asks a question and confirms with Danger bold ([Dialogs](#/patterns/dialogs)).
- Saving a change to a repeating event asks the same: this one only, this and later ones, or all in the series, in the same dialog. It confirms with Primary.

```example Repeat {block}
<div style="display:flex;flex-direction:column;align-items:flex-start;gap:10px">
<span class="ds-checkbox is-checked"><span class="ds-checkbox__choice"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span><span class="ds-checkbox__label">Repeat</span></span></span>
<div style="display:flex;align-items:center;gap:10px"><span class="ds-field__label">Every</span><span class="ds-input" style="width:56px"><span class="num">1</span></span><span class="ds-input" style="width:120px">Week<i class="i ds-input__after" data-i="expand_more"></i></span></div>
<div class="ds-weekdays" role="group" aria-label="Repeats on"><button class="ds-day-toggle" aria-pressed="true" aria-label="Monday">M</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Tuesday">T</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Wednesday">W</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Thursday">T</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Friday">F</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Saturday">S</button><button class="ds-day-toggle" aria-pressed="false" aria-label="Sunday">S</button></div>
<span class="ds-field"><span class="ds-field__label">Until</span><span class="ds-input"><span>03/31/27</span><i class="i ds-input__after" data-i="calendar_month"></i></span></span>
</div>
```

```example Deleting one or more {block}
<div style="display:flex;flex-direction:column;gap:10px;width:360px;max-width:100%">
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><span class="ds-radio-card__text">This event only</span></span>
<span class="ds-radio-card"><span class="ds-radio"></span><span class="ds-radio-card__text">This and later events</span></span>
<span class="ds-radio-card"><span class="ds-radio"></span><span class="ds-radio-card__text">All events in the series</span></span>
</div>
```

## Sizes

Drawn on the desktop.

```tree
Repeat         V, gap 10, under the event's times
├ Checkbox     “Repeat”, its label in Body strong
├ Every        H, gap 10: the label (Body strong) · a Number field, 56
│              · a Select, 120
├ Days         Weekday picker, Compact: days 31, 6 apart
└ Until        a field: the label 6 above a Date picker
```

The choice of which events to change or delete: Radio cards, 360 wide in a 400 dialog, 10 apart ([Choice rows](#/patterns/choice-rows)).
