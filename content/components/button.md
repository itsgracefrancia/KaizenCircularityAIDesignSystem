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

Default is 39 high; Compact is 31 high and goes in settings rows and dense toolbars.

```example Default and compact
<button class="ds-btn ds-btn--primary">Default</button>
<button class="ds-btn ds-btn--primary ds-btn--compact">Compact</button>
<button class="ds-btn">Default</button>
<button class="ds-btn ds-btn--compact">Compact</button>
```

## States

Any filled appearance can be disabled.

```example Disabled
<button class="ds-btn ds-btn--primary" disabled>Save</button>
<button class="ds-btn" disabled>Cancel</button>
```

## With icons

### Icon before and icon after

```example Icon before and icon after
<button class="ds-btn ds-btn--primary"><i class="i" data-i="add"></i>Add user</button>
<button class="ds-btn ds-btn--primary">Next<i class="i" data-i="arrow_forward"></i></button>
```

### Icon only

Default appearance, 46 × 39 at Default spacing. The icon is Small (16).

```example Icon only
<button class="ds-btn ds-btn--icon" aria-label="Menu"><i class="i" data-i="dehaze"></i></button>
<button class="ds-btn ds-btn--icon" aria-label="Notifications"><i class="i" data-i="notifications"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button>
```

# Specs

## Spacing

| Spacing | Height | Padding | Use |
|---|---|---|---|
| Default | 39 | 10/15 | Everywhere else |
| Compact | 31 | 6/10 | Settings rows and dense toolbars |
| Icon only, Default | 46 × 39 | — | App bar: menu and notifications |

## Tokens by appearance

| Appearance | Fill | Text | Border | Text style |
|---|---|---|---|---|
| Primary | `button/primary-top` → `button/primary-bottom` | `text/on-color` | — | `body/strong` |
| Default | `button/secondary-top` → `button/secondary-bottom` | `text/primary` | 1 px `border/default` | `body/strong` |
| Danger | As Default | `text/destructive` | 1 px `border/default` | `body/strong` |
| Inverse | `button/inverse-top` → `button/inverse-bottom` | `text/on-inverse` | — | `body/strong` |
| Subtle | None, no padding | `accent/primary` | — | `body/default` |
| Disabled (any filled appearance) | `surface/input-disabled` | `text/disabled` | — | `body/strong` |

Radius 5 for every filled appearance.

:::caution Not set yet
The icon size inside a labelled button.
:::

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
| 3 Dec 2026 | Renamed: Type is now Appearance (Secondary is Default, Destructive is Danger, Tertiary is Subtle) and Size is now Spacing. The two text-link types moved to [Link](#/components/link) |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | Case rule: button labels in sentence case |
| 28 Oct 2026 | Dialog footers: Cancel at the left, the primary action at the right |
