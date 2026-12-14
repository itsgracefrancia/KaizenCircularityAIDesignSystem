---
lead: Triggers an action. Five appearances, from a screen's main action (Primary) to inline text actions (Subtle). A text link is a [Link](#/components/link).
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
Delete, Disable, Remove. The Default look with red text.

```example Danger
<button class="ds-btn ds-btn--danger">Delete</button>
<button class="ds-btn ds-btn--danger">Disable</button>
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
31 high, for settings rows and dense toolbars. Subtle looks the same at both spacings.

```example Compact spacing
<button class="ds-btn ds-btn--primary ds-btn--compact">Save</button>
<button class="ds-btn ds-btn--compact">Cancel</button>
<button class="ds-btn ds-btn--danger ds-btn--compact">Delete</button>
<button class="ds-btn ds-btn--inverse ds-btn--compact">Start new task</button>
```

## States

### Disabled
Every filled appearance turns the same grey, with no border.

```example Disabled
<button class="ds-btn ds-btn--primary" disabled>Save</button>
<button class="ds-btn" disabled>Cancel</button>
<button class="ds-btn ds-btn--danger" disabled>Delete</button>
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
46 × 39 at Default spacing and 36 × 31 at Compact. The icon takes the label's colour.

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

# Specs

## Anatomy

```tree
Button        39 high (Default) or 31 (Compact); hugs its label
              padding 10/15 (Compact 6/10), gap 5, radius 5
  Icon before   Small (16), optional
  Label         body/strong
  Icon after    Small (16), optional
```

Subtle has no fill and no padding: it hugs its label, 17 high, with a gap of 6.

## Spacing

| Spacing | Height | Padding | Icon only | Use |
|---|---|---|---|---|
| Default | 39 | 10/15 | 46 × 39 | Everywhere else, including the app bar |
| Compact | 31 | 6/10 | 36 × 31 | Settings rows, dense toolbars, pagination, closing a panel |

## Tokens by appearance

| Appearance | Fill | Label | Icon beside the label | Border | Text style |
|---|---|---|---|---|---|
| Primary | `button/primary-top` → `button/primary-bottom` | `text/on-bold` | `text/on-bold` | — | `body/strong` |
| Default | `button/default-top` → `button/default-bottom` | `text/primary` | `icon/default` | 1 px `border/default` | `body/strong` |
| Danger | As Default | `text/danger` | `text/danger` | 1 px `border/default` | `body/strong` |
| Inverse | `button/inverse-top` → `button/inverse-bottom` | `text/inverse` | `text/inverse` | — | `body/strong` |
| Subtle | None | `text/accent` | `text/accent` | — | `body/default` |
| Disabled, filled appearances | `background/input-disabled` | `text/disabled` | `text/disabled` | — | `body/strong` |
| Disabled, Subtle | None | `text/disabled` | `text/disabled` | — | `body/default` |

An icon-only button's icon takes the label colour, so it's `text/primary` in Default. Radius 5 for every filled appearance.

## Properties

| Property | Values |
|---|---|
| Appearance | Primary (default), Default, Danger, Inverse, Subtle |
| Spacing | Default (default), Compact |
| State | Default (default), Disabled |
| Icon only | False (default), True |
| Label | The action, in sentence case |
| Icon before, Icon after | Off by default |
| Icon | `add` by default; used by Icon before, Icon after and Icon only |

There's no hover, pressed or focus state.

# Usage

## Usage

Buttons trigger actions. Pick the appearance by the weight of the action: one Primary for the main action of a screen or dialog, Default for everything else, and Subtle for inline actions. A text link is a [Link](#/components/link).

| Appearance | Use |
|---|---|
| Primary | The main action of a screen or dialog |
| Default | Everyday actions: Cancel, Edit, Set up, page actions; icon-only buttons |
| Danger | Delete, Disable, Remove |
| Inverse | A high-contrast alternative to Primary on a panel |
| Subtle | Inline actions: “+ Add”, “Clear all”, “Show 5 more” |

Use Compact spacing in settings rows and dense toolbars, and Default everywhere else.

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
- **Screen reader:** use a `<button>`; its label is its name. An icon-only button needs a name (`aria-label`), such as "Notifications". An icon beside a label is decorative.
- **Contrast:** Default, Inverse and Danger labels meet 4.5:1 (Danger's red is 6.4:1 in light mode and 5.0:1 at the top of its fill in dark). Known issues: Primary's white label is 2.9 to 3.9:1 on its blue gradient in light mode and 2.8 to 3.6:1 in dark; Subtle's blue is 3.5:1 in light mode and 4.4:1 on a card in dark; Disabled buttons have no minimum.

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
| 14 Dec 2026 | The Danger label is `text/danger`, lighter in dark mode (5.0:1 at the top of its fill) |
| 4 Dec 2026 | Full page: every appearance at both spacings, disabled, icons before, after and alone, Properties and Accessibility. An icon-only Compact button is 36 × 31 (was 31 × 31), and its icon takes the label colour (was `icon/default`). An icon beside a label is Small (16) |
| 3 Dec 2026 | Renamed: Type is now Appearance (Secondary is Default, Destructive is Danger, Tertiary is Subtle) and Size is now Spacing. The two text-link types moved to [Link](#/components/link) |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | Case rule: button labels in sentence case |
| 28 Oct 2026 | Dialog footers: Cancel at the left, the primary action at the right |
