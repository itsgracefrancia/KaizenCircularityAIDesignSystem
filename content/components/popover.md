---
lead: A small form or a choice list, anchored to the control that opens it.
---
# Examples

## Form

A title with a close, one to three Compact fields, and a footer with Cancel at the left and the action at the right. {{decision:14 Dec 2026}}

```example Form
<div class="ds-popover" role="dialog" aria-label="Set a target">
<div class="ds-popover__head"><span>Set a target</span><i class="i" data-i="close"></i></div>
<div class="ds-popover__fields">
<label class="ds-field"><span class="ds-field__label">Daily target</span><span class="ds-input ds-input--compact"><span>120</span></span></label>
<label class="ds-field"><span class="ds-field__label">From</span><span class="ds-input ds-input--compact"><span>16 Dec 2026</span></span></label>
</div>
<div class="ds-popover__foot"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></div>
</div>
```

## List

A group label, rows that run the full width, and a footer with a rule above. Rows hold Radio buttons for one choice, or Checkboxes for several.

```example List
<div class="ds-popover ds-popover--list" role="dialog" aria-label="Assign to">
<div class="ds-popover__head"><span>Assign to</span></div>
<label class="ds-popover__row"><span class="ds-radio is-on"></span>Alex Kim<span class="ds-popover__meta">Day shift</span></label>
<label class="ds-popover__row"><span class="ds-radio"></span>Sam Rivera<span class="ds-popover__meta">Night shift</span></label>
<label class="ds-popover__row"><span class="ds-radio"></span>Jordan Lee<span class="ds-popover__meta">Day shift</span></label>
<div class="ds-popover__foot"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Assign</button></div>
</div>
```

## Without a title

Show title off leaves the fields and the footer, for one field whose label names the task.

```example Without a title
<div class="ds-popover" style="width:180px">
<label class="ds-field"><span class="ds-field__label">Items per box</span><span class="ds-input ds-input--compact"><span>6</span></span></label>
<div class="ds-popover__foot"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></div>
</div>
```

## From its control

The popover opens 6 below the control that opens it, aligned to its left edge, or 6 above it when there isn't room below. It has no pointer.

```example From its control
<span class="ds-popover-demo"><button class="ds-btn ds-btn--compact" aria-expanded="true">Set a target</button><span class="ds-popover" role="dialog" aria-label="Set a target"><span class="ds-popover__head"><span>Set a target</span><i class="i" data-i="close"></i></span><label class="ds-field"><span class="ds-field__label">Daily target</span><span class="ds-input ds-input--compact"><span>120</span></span></label><span class="ds-popover__foot"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></span></span></span>
```

# Specs

## Anatomy

```tree
Popover     180 to 420 wide (300 by default); hugs its height
            background/panel, 1 px border/default, radius 5, elevation/floating
├ Header    title Body strong, text/primary · close: Default 19, icon/default
├ Content   Compact fields, or Radio or Checkbox rows
└ Footer    Cancel (Default, Compact) at the left · the action (Primary, Compact) at the right
```

## Form and List

| Part | Form | List |
|---|---|---|
| Padding | 12/16/16/16; gap 10 | 6/0/6/0 |
| Header | The title and a close | A group label: `Label caps`, `text/secondary`, padding 8/16/6/16; no close |
| Content | Fields side by side or stacked, 10 apart | Rows 38 high, padding 0/16, gap 10, the full width |
| Footer | 6 above it | Padding 10/16/6/16, a 1 px `border/default` rule above |

## Properties

| Property | Values |
|---|---|
| Type | Form (default), List |
| Title, Show title | Shown by default |
| Show close | True (default), False. Form only |
| Show footer | True (default), False |
| Content | A slot: swap in the fields or the list |
| Cancel, Action | Nested Buttons: change their labels on the instance |

## Opening

| | |
|---|---|
| Position | 6 below its control, aligned to its left edge. When there isn't room below in the visible scroll area and there's more room above, 6 above it; if it fits neither way, the side with more room, no taller than that room, scrolling |
| Background | None: the screen stays in view |
| Closing | Cancel, the close or Escape close it without saving; the action saves and closes it. A click outside doesn't close it |

# Usage

:::decision 14 Dec 2026
Cancel at the left and the action at the right, as in dialog footers.
:::

## Usage

- Use a Popover for a short task on one thing, such as one to three fields or one choice, while the page stays in view.
- A longer form, or one that needs full attention, is a [Modal dialog](#/components/modal-dialog). A task on an item beside the page is a [Panel](#/components/panel).
- A list of actions that run at once is a [Dropdown menu](#/components/dropdown-menu). A popover's list is a choice that its action confirms.
- A message with no controls is a [Popup](#/components/popup).
- A click outside doesn't close it, so nothing typed is lost. {{decision:29 Dec 2026}}

:::do
<div class="ds-popover" style="width:220px"><div class="ds-popover__head"><span>Rename</span></div><div class="ds-popover__foot"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></div></div>
---
Put Cancel at the left and the action at the right.
:::
:::dont
<div class="ds-popover" style="width:220px"><div class="ds-popover__head"><span>Rename</span></div><div class="ds-popover__foot" style="justify-content:flex-end;gap:10px"><button class="ds-btn ds-btn--compact">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--compact">Save</button></div></div>
---
Don't put both buttons at the right.
:::

## Accessibility

- **Keyboard:** the control that opens it is a button. Enter or Space opens it and moves focus to the first field or the selected row. Escape closes it, like Cancel, and focus returns to the control.
- **Screen reader:** give it `role="dialog"`, named by its title, or by its control when it has none. Set `aria-expanded` on the control and point it to the popover with `aria-controls`. A list's rows are a group named by the group label.
- **Contrast:** the title is 17.2:1 in light mode and 16.9:1 in dark; the group label 4.9:1 and 9.3:1.

## Content guidelines

- The title names the task: “Set a target”, not “Target”.
- The action says what it does: Save, Assign, Send.

## Related

- [Popup](#/components/popup)
- [Modal dialog](#/components/modal-dialog)
- [Panel](#/components/panel)
- [Dropdown menu](#/components/dropdown-menu)
- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 29 Dec 2026 | The rule for closing says that a click outside doesn't close it |
| 18 Dec 2026 | Where it opens is worded as for menus: 6 above its control when there isn't room below and there's more room above; if it fits neither way, the side with more room |
| 14 Dec 2026 | First version: Form and List, for the tablet and the desktop |
