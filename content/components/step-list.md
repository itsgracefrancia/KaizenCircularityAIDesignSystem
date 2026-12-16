---
lead: Shows the steps of a process in order: when each was recorded, by whom, and the time between them.
---
# Examples

## Step list

Each step's dot sits on a rail that joins the steps. Between two recorded steps, the rail shows the time between them.

```example Step list
<ol class="ds-steps" aria-label="Item A">
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Received</span><span class="ds-step__source">From the scanner at 7:58 AM</span></div></div><div class="ds-step__duration"><span class="ds-step__rail"></span><span class="ds-step__time"><b>0:38</b><span>Received → inspected</span></span></div></li>
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Inspected</span><span class="ds-step__source">Entered by F. Lastname at 8:36 AM</span></div></div><div class="ds-step__duration"><span class="ds-step__rail"></span><span class="ds-step__time"><b>0:27</b><span>Inspected → shipped</span></span></div></li>
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Shipped</span><span class="ds-step__source">From the scanner at 9:03 AM</span></div></div></li>
</ol>
```

## With a pending step

A step not recorded yet has a grey dot and a grey title, and no time before it. {{decision:15 Dec 2026}}

```example With a pending step
<ol class="ds-steps" aria-label="Item A">
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Received</span><span class="ds-step__source">From the scanner at 7:58 AM</span></div></div><div class="ds-step__duration"><span class="ds-step__rail"></span><span class="ds-step__time"><b>0:38</b><span>Received → inspected</span></span></div></li>
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Inspected</span><span class="ds-step__source">Entered by F. Lastname at 8:36 AM</span></div></div></li>
<li class="ds-step is-pending"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Shipped<span class="ds-step__state">, not recorded yet</span></span></div></div></li>
</ol>
```

## With content

Fields, a list or a message can sit under a step's title.

```example With content
<ol class="ds-steps" aria-label="Item A">
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Received</span><div class="ds-step__fields"><label class="ds-field"><span class="ds-field__label">Area</span><span class="ds-input ds-input--compact">Area A</span></label><label class="ds-field"><span class="ds-field__label">Weight</span><span class="ds-input ds-input--compact"><span class="num">1,240</span><span class="ds-input__unit">kg</span></span></label></div><span class="ds-step__source">From the scanner at 7:58 AM</span></div></div><div class="ds-step__duration"><span class="ds-step__rail"></span><span class="ds-step__time"><b>0:38</b><span>Received → inspected</span></span></div></li>
<li class="ds-step"><div class="ds-step__main"><span class="ds-step__rail"><span class="ds-step__dot"></span></span><div class="ds-step__body"><span class="ds-step__title">Inspected</span><div class="ds-step__fields"><label class="ds-field"><span class="ds-field__label">Result</span><span class="ds-input ds-input--compact">Passed</span></label><label class="ds-field"><span class="ds-field__label">Checked by</span><span class="ds-input ds-input--compact">F. Lastname</span></label></div><span class="ds-step__source">Entered by F. Lastname at 8:36 AM</span></div></div></li>
</ol>
```

# Specs

## Anatomy

```tree
Step list        steps down a rail, in order; between two recorded steps, the time between them
├ Step           its rail and its content, 12 apart; 8 to the next part
│ ├ Rail         12 wide: a 10 px dot on a 2 px border/default line that joins the steps
│ │              the dot sits 4 below the step's top; no line above the first dot or below the last
│ ├ Title        Body strong
│ ├ Content      optional: fields, a list or a message, 6 below
│ └ Source       optional: who or what recorded the step, and when; Label, text/secondary, 6 below
└ Step duration  the time in Body strong, then the steps it spans in Label, text/secondary, 6 apart; 2 above, 6 below
```

## States

| State | Dot | Title |
|---|---|---|
| Recorded | `background/accent` | `text/primary` |
| Pending | `border/default` | `text/secondary` |

## Properties

| Part | Property | Values |
|---|---|---|
| Step list | Pending | False (default), True: the last step is Pending. Set each nested Step and Step duration |
| Step | State | Recorded (default), Pending |
| Step | Position | First (default), Middle, Last |
| Step | Title, Source | Text |
| Step | Show content | False (default), True: swap the slot for the content |
| Step | Show source | True (default), False |
| Step duration | Value, Label | Text |

# Usage

:::decision 15 Dec 2026
A step not recorded yet is Pending, as the Progress tracker shows a step not reached: a grey dot and a grey title. The time shows only between recorded steps.
:::

## Usage

- Use it for a process whose steps come in a set order, such as an item received, inspected and shipped, when the time of each step and between them matters.
- To show where someone is in a task they move through, use a [Progress tracker](#/components/progress-tracker).
- Give each recorded step its source: who or what recorded it, and when.
- Show the time between two steps only when both are recorded.

## Accessibility

- **Screen reader:** use an ordered list, one item per step, with the time to the next step inside the step's item. Add a Pending step's state in text, such as “Shipped, not recorded yet”, since its dot is only colour.
- **Contrast:** titles are 17.2:1 in light mode and 14.4:1 on a dark card. A Pending title, the sources and the times' labels are 4.9:1 and 7.9:1 (9.0:1 on a dark panel). A recorded step's dot is 3.5:1 against a light card and 4.4:1 against a dark one. Known issue: a Pending step's dot is 1.3:1 in light mode and 1.2:1 on a dark card (1.4:1 on a dark panel), as the Progress tracker's unvisited bar is; its grey title and the missing time also mark it.

## Related

- [Progress tracker](#/components/progress-tracker)
- [Timeline](#/components/timeline)
- [Panel](#/components/panel)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: steps down a rail, with the time between recorded steps; a step is Recorded or Pending |
