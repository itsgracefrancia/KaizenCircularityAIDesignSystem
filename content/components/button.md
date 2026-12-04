---
lead: Triggers an action. Seven types, from a screen's main action (Primary) to grey text links (Quaternary).
---
# Examples

## Types

### Primary
The main action of a screen or dialog.

```example Primary
<button class="ds-btn ds-btn--primary">Save</button>
```

### Secondary
The default action: Cancel, Edit, Set up, page actions. Icon-only buttons are Secondary.

```example Secondary
<button class="ds-btn">Cancel</button>
<button class="ds-btn">Edit</button>
```

### Destructive
Delete, Disable, Remove. The Secondary look with destructive text.

```example Destructive
<button class="ds-btn ds-btn--destructive">Delete</button>
<button class="ds-btn ds-btn--destructive">Disable</button>
```

### Inverse
A high-contrast alternative to Primary on a panel.

```example Inverse
<button class="ds-btn ds-btn--inverse">Start new task</button>
```

### Tertiary
Inline actions, as accent text with no padding.

```example Tertiary
<button class="ds-btn ds-btn--tertiary"><i class="i" data-i="add"></i>Add</button>
<button class="ds-btn ds-btn--tertiary">Clear all</button>
<button class="ds-btn ds-btn--tertiary">Show 5 more</button>
```

### Quaternary and Quaternary Accent
Text links: grey and underlined, or the same in blue.

```example Quaternary
<button class="ds-btn ds-btn--quaternary">Back to sign in</button>
<button class="ds-btn ds-btn--quaternary">Resend</button>
<button class="ds-btn ds-btn--quaternary-accent">Forgot password</button>
```

## Sizes

Default is 39 high; Compact is 31 high and goes in settings rows and dense toolbars.

```example Default and Compact
<button class="ds-btn ds-btn--primary">Default</button>
<button class="ds-btn ds-btn--primary ds-btn--compact">Compact</button>
<button class="ds-btn">Default</button>
<button class="ds-btn ds-btn--compact">Compact</button>
```

## States

Any filled type can be disabled.

```example Disabled
<button class="ds-btn ds-btn--primary" disabled>Save</button>
<button class="ds-btn" disabled>Cancel</button>
```

## With icons

### Leading and trailing icon

```example Leading and trailing icon
<button class="ds-btn ds-btn--primary"><i class="i" data-i="add"></i>Add user</button>
<button class="ds-btn ds-btn--primary">Next<i class="i" data-i="arrow_forward"></i></button>
```

### Icon only

Secondary, 46 × 39 at Default size. The icon is Small (16).

```example Icon only
<button class="ds-btn ds-btn--icon" aria-label="Menu"><i class="i" data-i="dehaze"></i></button>
<button class="ds-btn ds-btn--icon" aria-label="Notifications"><i class="i" data-i="notifications"></i></button>
<button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button>
```

# Specs

## Sizes

| Size | Height | Padding | Use |
|---|---|---|---|
| Default | 39 | 10/15 | Everywhere else |
| Compact | 31 | 6/10 | Settings rows and dense toolbars |
| Icon only, Default | 46 × 39 | — | App bar: menu and notifications |

## Tokens by type

| Type | Fill | Text | Border | Text style |
|---|---|---|---|---|
| Primary | `button/primary-top` → `button/primary-bottom` | `text/on-color` | — | `body/strong` |
| Secondary | `button/secondary-top` → `button/secondary-bottom` | `text/primary` | 1 px `border/default` | `body/strong` |
| Destructive | As Secondary | `text/destructive` | 1 px `border/default` | `body/strong` |
| Inverse | `button/inverse-top` → `button/inverse-bottom` | `text/on-inverse` | — | `body/strong` |
| Tertiary | None, no padding | `accent/primary` | — | `body/default` |
| Quaternary | None | `text/secondary` | — | `body/underline` |
| Quaternary Accent | None | `accent/primary` | — | `body/underline` |
| Disabled (any filled type) | `surface/input-disabled` | `text/disabled` | — | `body/strong` |

Radius 5 for every filled type.

:::caution Not set yet
The icon size inside a labelled button.
:::

# Usage

## Usage

Buttons trigger actions. Pick the type by the weight of the action: one Primary for the main action of a screen or dialog, Secondary for everything else, and text types for inline actions and links.

| Type | Use |
|---|---|
| Primary | The main action of a screen or dialog |
| Secondary | Default actions: Cancel, Edit, Set up, page actions; icon-only buttons |
| Destructive | Delete, Disable, Remove |
| Inverse | A high-contrast alternative to Primary on a panel |
| Tertiary | Inline actions: “+ Add”, “Clear all”, “Show 5 more” |
| Quaternary | Text links: Back to sign in, Resend |
| Quaternary Accent | Blue text links: Forgot password |

## Placement

- The button that moves forward is always at the bottom right: the floating action panel in flows, the footer in dialogs. Back or Cancel sits at the left of the same bar.
- In a dialog footer, Cancel is at the left and the primary action at the right.
- A section's inline action (Tertiary “+ Add”) sits at the right of its title.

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

- [Dialogs](#/patterns/dialogs)
- [Flows](#/patterns/flows)
- [Filter bar and search](#/patterns/filter-bar)
- [Section](#/patterns/section)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | First version |
| 3 Dec 2026 | Case rule: button labels in sentence case |
| 28 Oct 2026 | Dialog footers: Cancel at the left, the primary action at the right |
