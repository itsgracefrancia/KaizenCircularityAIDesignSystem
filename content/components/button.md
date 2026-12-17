---
lead: Triggers an action. Seven appearances, from a screen's main action (Primary) to inline text actions (Subtle). A text link is a [Link](#/components/link).
---
# Examples

## Appearances

### Primary
The main action of a screen or dialog.

```example Primary
<button class="ds-btn ds-btn--primary">Save</button>
```

### Default
Everyday actions: Cancel, Edit, Set up, page actions. Icon-only buttons use Default.

```example Default
<button class="ds-btn">Cancel</button>
<button class="ds-btn">Edit</button>
```

### Danger
Starts a deletion: Delete, Disable, Remove. The Default look with red text.

```example Danger
<button class="ds-btn ds-btn--danger">Delete</button>
<button class="ds-btn ds-btn--danger">Disable</button>
```

### Danger bold
Confirms a deletion, such as Delete in the dialog that asks to confirm it. Icon-only, it flags a value outside its limits. {{decision:14 Dec 2026}}

```example Danger bold
<button class="ds-btn ds-btn--danger-bold">Delete</button>
<button class="ds-btn ds-btn--danger-bold ds-btn--icon ds-btn--compact" aria-label="Value outside its limits"><i class="i" data-i="warning"></i></button>
```

### Inverse
A high-contrast alternative to Primary on a panel.

```example Inverse
<button class="ds-btn ds-btn--inverse">Start new task</button>
```

### Subtle
Inline actions, as accent text with no padding.

```example Subtle
<button class="ds-btn ds-btn--subtle"><i class="i" data-i="add"></i>Add</button>
<button class="ds-btn ds-btn--subtle">Clear all</button>
<button class="ds-btn ds-btn--subtle">Show 5 more</button>
```

### AI
An AI recommendation, as an icon-only button with a violet tint and border. {{decision:14 Dec 2026}}

```example AI
<button class="ds-btn ds-btn--ai ds-btn--icon ds-btn--compact" aria-label="AI recommendation"><i class="i" data-i="auto_awesome"></i></button>
<button class="ds-btn ds-btn--ai ds-btn--icon" aria-label="AI recommendation"><i class="i" data-i="auto_awesome"></i></button>
```

## Spacing

### Default spacing
39 high. Use it everywhere except dense rows.

```example Default spacing
<button class="ds-btn ds-btn--primary">Save</button>
<button class="ds-btn">Cancel</button>
<button class="ds-btn ds-btn--danger">Delete</button>
<button class="ds-btn ds-btn--inverse">Start new task</button>
```

### Compact spacing
31 high, for settings rows and dense toolbars, and on the desktop for dialog and panel footers, cards and decision cards, table cells and the period navigator. Subtle looks the same at both spacings.

```example Compact spacing
<button class="ds-btn ds-btn--primary ds-btn--compact">Save</button>
<button class="ds-btn ds-btn--compact">Cancel</button>
<button class="ds-btn ds-btn--danger ds-btn--compact">Delete</button>
<button class="ds-btn ds-btn--inverse ds-btn--compact">Start new task</button>
```

## States

### Selected
A Default button that turns something on and off has a Toggle before its label. When it's on, the button is Selected: an accent tint and border, an accent label and the Toggle on. {{decision:14 Dec 2026}}

```example Selected
<button class="ds-btn" aria-pressed="false"><span class="ds-toggle"></span>Live view</button>
<button class="ds-btn" aria-pressed="true"><span class="ds-toggle is-on"></span>Live view</button>
```

```example Selected, compact
<button class="ds-btn ds-btn--compact" aria-pressed="false"><span class="ds-toggle"></span>Live view</button>
<button class="ds-btn ds-btn--compact" aria-pressed="true"><span class="ds-toggle is-on"></span>Live view</button>
```

### Disabled
Every filled appearance turns the same grey, with no border.

```example Disabled
<button class="ds-btn ds-btn--primary" disabled>Save</button>
<button class="ds-btn" disabled>Cancel</button>
<button class="ds-btn ds-btn--danger" disabled>Delete</button>
<button class="ds-btn ds-btn--danger-bold" disabled>Delete</button>
<button class="ds-btn ds-btn--inverse" disabled>Start new task</button>
```

### Disabled subtle
Grey text, still with no fill.

```example Disabled subtle
<button class="ds-btn ds-btn--subtle" disabled><i class="i" data-i="add"></i>Add</button>
<button class="ds-btn ds-btn--subtle" disabled>Clear all</button>
```

## With icons

Icons are Small (16).

### Icon before

```example Icon before
<button class="ds-btn ds-btn--primary"><i class="i" data-i="add"></i>Add user</button>
<button class="ds-btn"><i class="i" data-i="refresh"></i>Refresh</button>
<button class="ds-btn ds-btn--danger"><i class="i" data-i="delete_forever"></i>Delete</button>
<button class="ds-btn ds-btn--subtle"><i class="i" data-i="add"></i>Add</button>
```

### Icon after

```example Icon after
<button class="ds-btn ds-btn--primary">Next<i class="i" data-i="arrow_forward"></i></button>
<button class="ds-btn">Open<i class="i" data-i="open_in_new"></i></button>
```

### Icon only
48 × 39 at Default spacing and 36 × 31 at Compact. The icon takes the label's colour.

```example Icon only
<button class="ds-btn ds-btn--icon" aria-label="Menu"><i class="i" data-i="dehaze"></i></button>
<button class="ds-btn ds-btn--icon" aria-label="Notifications"><i class="i" data-i="notifications"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--primary" aria-label="Add"><i class="i" data-i="add"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--danger" aria-label="Delete"><i class="i" data-i="delete_forever"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--inverse" aria-label="Add"><i class="i" data-i="add"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--subtle" aria-label="Add"><i class="i" data-i="add"></i></button>
```

```example Icon only, compact
<button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Close"><i class="i" data-i="close"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact ds-btn--primary" aria-label="Add"><i class="i" data-i="add"></i></button>
```

```example Icon only, disabled
<button class="ds-btn ds-btn--icon" disabled aria-label="Add"><i class="i" data-i="add"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--subtle" disabled aria-label="Add"><i class="i" data-i="add"></i></button>
```

### Row menu
A table row's action menu: an icon-only button with no fill or border and a 28 × 28 target. Its icon is `more_horiz` at Default (19), in `icon/default`. {{decision:14 Dec 2026}}

```example Row menu
<button class="ds-btn ds-btn--icon ds-btn--row-menu" aria-label="Actions for Item A"><i class="i" data-i="more_horiz"></i></button>
```

# Specs

## Anatomy

```tree
Button        39 high (Default) or 31 (Compact); hugs its label
              padding 10/16 (Compact 6/10), gap 6, radius 5
  Toggle        40 × 20, toggle buttons only
  Icon before   Small (16), optional
  Label         Body strong
  Icon after    Small (16), optional
```

Subtle has no fill and no padding: it hugs its label, 17 high, with a gap of 6. The Row menu is 28 × 28, with no fill, border or padding; its icon is centred.

## Spacing

| Spacing | Height | Padding | Icon only | Use |
|---|---|---|---|---|
| Default | 39 | 10/16 | 48 × 39 | Everywhere else, including the app bar |
| Compact | 31 | 6/10 | 36 × 31 | Settings rows, dense toolbars, pagination, closing a panel; on the desktop also dialog and panel footers, cards and decision cards, table cells and the period navigator |

## Tokens by appearance

| Appearance | Fill | Label | Icon beside the label | Border | Text style |
|---|---|---|---|---|---|
| Primary | `button/primary-top` → `button/primary-bottom` | `text/on-bold` | `text/on-bold` | — | `Body strong` |
| Default | `button/default-top` → `button/default-bottom` | `text/primary` | `icon/default` | 1 px `border/default` | `Body strong` |
| Danger | As Default | `text/danger` | `text/danger` | 1 px `border/default` | `Body strong` |
| Danger bold | `button/danger-top` → `button/danger-bottom` | `text/on-bold` | `text/on-bold` | — | `Body strong` |
| Inverse | `button/inverse-top` → `button/inverse-bottom` | `text/inverse` | `text/inverse` | — | `Body strong` |
| Subtle | None | `text/accent` | `text/accent` | — | `Body` |
| AI (icon only) | `background/ai-subtle` | — | `icon/ai` | 1 px `border/ai` | — |
| Selected | `background/accent-subtle` | `text/information` | `text/information` | 1 px `border/accent` | `Body strong` |
| Row menu | None | — | `icon/default`, Default (19) | — | — |
| Disabled, filled appearances | `background/input-disabled` | `text/disabled` | `text/disabled` | — | `Body strong` |
| Disabled, Subtle | None | `text/disabled` | `text/disabled` | — | `Body` |

An icon-only button's icon takes the label colour, so it's `text/primary` in Default; AI's icon is `icon/ai`. A toggle button's Toggle is a [Toggle](#/components/toggle): off in Default, on in Selected. Radius 5 for every filled appearance.

## Properties

| Property | Values |
|---|---|
| Appearance | Primary (default), Default, Danger, Danger bold, Inverse, Subtle, AI (icon only) |
| Spacing | Default (default), Compact |
| State | Default (default), Disabled, Selected (Default buttons with a label) |
| Icon only | False (default), True |
| Label | The action, in sentence case |
| Toggle | Off by default; a Toggle before the label, for a button that turns something on and off. Selected always shows it, on |
| Icon before, Icon after | Off by default |
| Icon | `add` by default; used by Icon before, Icon after and Icon only |

There's no hover, pressed or focus state; Selected is the on state of a toggle button. The Row menu is a component of its own.

# Usage

## Usage

Buttons trigger actions. Pick the appearance by the weight of the action: one Primary for the main action of a screen or dialog, Default for everything else, and Subtle for inline actions. Danger starts a deletion and Danger bold confirms it. A text link is a [Link](#/components/link).

| Appearance | Use |
|---|---|
| Primary | The main action of a screen or dialog |
| Default | Everyday actions: Cancel, Edit, Set up, page actions; icon-only buttons; toggle buttons |
| Danger | Starting a deletion: Delete, Disable, Remove |
| Danger bold | Confirming a deletion; icon-only, a value outside its limits |
| Inverse | A high-contrast alternative to Primary on a panel |
| Subtle | Inline actions: “+ Add”, “Clear all”, “Show 5 more” |
| AI | An AI recommendation, icon-only |

Use Compact spacing in settings rows and dense toolbars, and Default everywhere else. The desktop also uses Compact in dialog and panel footers, cards and decision cards, table cells and the period navigator. {{decision:16 Dec 2026}}

## Placement

- The button that moves forward is always at the bottom right: the floating action panel in flows, the footer in dialogs. Back or Cancel sits at the left of the same bar.
- In a dialog footer, Cancel is at the left and the primary action at the right.
- A section's inline action (Subtle “+ Add”) sits at the right of its title.

:::do
<div class="ds-dialog-foot"><span class="ds-btn">Cancel</span><span class="ds-btn ds-btn--primary">Save</span></div>
---
Put Cancel at the left of the footer and the primary action at the right.
:::
:::dont
<div class="ds-dialog-foot"><span class="ds-btn ds-btn--primary">Save</span><span class="ds-btn">Cancel</span></div>
---
Don't put the primary action at the left.
:::

## Accessibility

- **Keyboard:** Tab moves to the button; Enter or Space activates it. A disabled button is skipped. There's no focus state yet, so keep the browser's focus ring.
- **Screen reader:** use a `<button>`; its label is its name. An icon-only button needs a name (`aria-label`), such as "Notifications". An icon beside a label is decorative. A toggle button has `aria-pressed`, `true` when Selected; its Toggle is decorative. Name a row menu after its row, such as “Actions for Item A”.
- **Contrast:** Default, Inverse, Danger, Danger bold and Selected labels meet 4.5:1 (Danger's red is 6.4:1 in light mode and 5.0:1 at the top of its fill in dark; Danger bold's white is 4.8:1 at the top of its fill and 5.3:1 at the bottom; a Selected label is 5.7:1 in light mode and 6.2:1 in dark). The AI icon is 4.0:1 in light mode and 3.2:1 on a dark card (3.9:1 on the dark page), above the 3:1 icons need. Known issues: Primary's white label is 2.9 to 3.9:1 on its blue gradient in light mode and 2.8 to 3.6:1 in dark; Subtle's blue is 3.5:1 in light mode and 4.4:1 on a card in dark; Disabled buttons have no minimum.

## Content guidelines

- Labels are in sentence case: Clear all, Generate new.
- Copy that isn't written yet goes in [square brackets].

:::do
<span class="ds-btn">Clear all</span>
---
Write the label in sentence case.
:::
:::dont
<span class="ds-btn">Clear All</span>
---
Don't use Title Case.
:::

## Related

- [Link](#/components/link)
- [Dialogs](#/patterns/dialogs)
- [Flows](#/patterns/flows)
- [Filter bar and search](#/patterns/filter-bar)
- [Section](#/patterns/section)

# Changelog

| Date | Change |
|---|---|
| 16 Dec 2026 | The desktop uses Compact buttons in dialog and panel footers, cards and decision cards, table cells and the period navigator |
| 14 Dec 2026 | One button for the tablet and the desktop. New: Danger bold (confirms a deletion; icon-only, a value outside its limits), AI (icon-only), the Selected state with a Toggle for toggle buttons, and the Row menu (28 × 28). Padding is 10/16 and the gap 6 (were 10/15 and 5), so an icon-only Default button is 48 × 39 (was 46 × 39) |
| 14 Dec 2026 | The Danger label is `text/danger`, lighter in dark mode (5.0:1 at the top of its fill) |
| 4 Dec 2026 | Full page: every appearance at both spacings, disabled, icons before, after and alone, Properties and Accessibility. An icon-only Compact button is 36 × 31 (was 31 × 31), and its icon takes the label colour (was `icon/default`). An icon beside a label is Small (16) |
| 3 Dec 2026 | Renamed: Type is now Appearance (Secondary is Default, Destructive is Danger, Tertiary is Subtle) and Size is now Spacing. The two text-link types moved to [Link](#/components/link) |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | Case rule: button labels in sentence case |
| 28 Oct 2026 | Dialog footers: Cancel at the left, the primary action at the right |
