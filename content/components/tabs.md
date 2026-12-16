---
lead: Switches between sections of content in one place, such as the parts of a dialog.
---
# Examples

## Three tabs

A bar of tabs over the content they switch. The selected tab is bold, with an accent line along its foot.

```example Three tabs
<div class="ds-tabs-card">
<div class="ds-tabs" role="tablist" aria-label="Item A"><button class="ds-tab is-selected" role="tab" aria-selected="true">Overview</button><button class="ds-tab" role="tab" aria-selected="false">Details</button><button class="ds-tab" role="tab" aria-selected="false">History</button></div>
<div class="ds-tabs-card__body" role="tabpanel" aria-label="Overview">The selected tab’s content.</div>
</div>
```

## Two tabs

```example Two tabs
<div class="ds-tabs-card">
<div class="ds-tabs" role="tablist" aria-label="Team"><button class="ds-tab is-selected" role="tab" aria-selected="true">Members</button><button class="ds-tab" role="tab" aria-selected="false">Equipment</button></div>
<div class="ds-tabs-card__body" role="tabpanel" aria-label="Members">The selected tab’s content.</div>
</div>
```

## Four tabs

```example Four tabs
<div class="ds-tabs-card">
<div class="ds-tabs" role="tablist" aria-label="Item A"><button class="ds-tab is-selected" role="tab" aria-selected="true">Overview</button><button class="ds-tab" role="tab" aria-selected="false">Details</button><button class="ds-tab" role="tab" aria-selected="false">History</button><button class="ds-tab" role="tab" aria-selected="false">Notes</button></div>
<div class="ds-tabs-card__body" role="tabpanel" aria-label="Overview">The selected tab’s content.</div>
</div>
```

## Five tabs

Any tab can be the selected one; here it's the second.

```example Five tabs
<div class="ds-tabs-card">
<div class="ds-tabs" role="tablist" aria-label="Item A"><button class="ds-tab" role="tab" aria-selected="false">Overview</button><button class="ds-tab is-selected" role="tab" aria-selected="true">Details</button><button class="ds-tab" role="tab" aria-selected="false">History</button><button class="ds-tab" role="tab" aria-selected="false">Notes</button><button class="ds-tab" role="tab" aria-selected="false">Files</button></div>
<div class="ds-tabs-card__body" role="tabpanel" aria-label="Details">The selected tab’s content.</div>
</div>
```

## In a dialog

The bar runs the dialog's width under its header, and its tabs line up with the dialog's content.

```example In a dialog {block}
<div class="ds-modal" style="width:460px">
<div class="ds-modal__head"><span>Edit team</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-tabs" role="tablist" aria-label="Team"><button class="ds-tab is-selected" role="tab" aria-selected="true">Members</button><button class="ds-tab" role="tab" aria-selected="false">Equipment</button></div>
<div class="ds-modal__body" role="tabpanel" aria-label="Members"><div class="ds-tabs-card__text">The selected tab’s content.</div></div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

# Specs

## Anatomy

```tree
Tabs            a bar that fills its container: 2 to 5 tabs, hugging their labels, 24 apart (space/24)
                20 in from the bar's sides (space/modal-gutter); a 1 px border/default rule along its foot
└ Tab × 2–5     39 high on both platforms (size/control-default), hugging its label
  Label         Body, text/secondary; Body strong, text/primary when selected
  Underline     selected only: 2 px border/accent along the tab's foot, over the rule
```

## States

| State | Label | Underline |
|---|---|---|
| Default | `Body`, `text/secondary` | none |
| Selected | `Body strong`, `text/primary` | 2 px `border/accent` |

## Properties

| Part | Property | Values |
|---|---|---|
| Tabs | Tabs | 2 (default), 3, 4, 5. Set each nested Tab: Label, State |
| Tab | State | Default (default), Selected. In a bar, the first tab starts Selected |
| Tab | Label | Text |

# Usage

## Usage

- Use tabs to switch between sections of different content in one place, such as the parts of a dialog. To change how the same content is shown, such as a schedule's zoom, use a [Segmented control](#/components/segmented-control).
- Two to five tabs. One tab is always selected.
- Let the bar fill the width of what it switches, so its rule runs edge to edge.
- In a dialog, the tabs line up with the dialog's content (`space/modal-gutter`).
- Keep labels short, in sentence case.

## Accessibility

- **Keyboard:** Tab moves to the selected tab, then into its content. The arrow keys move between tabs, and the selection follows.
- **Screen reader:** use `role="tablist"` with a name, `role="tab"` with `aria-selected` on each tab, and `role="tabpanel"` on the content, labelled by its tab.
- **Contrast:** labels are 4.9:1 in light mode and 7.9:1 on a dark card (9.0:1 on a dark panel); the selected label is 17.2:1 and 14.4:1 (16.3:1). The underline is 3.5:1 against a light card and 4.4:1 against a dark one (5.0:1 on a dark panel), above the 3:1 graphics need. The rule is decorative (1.3:1 and 1.2:1): the bold label and the underline mark the selection.

## Related

- [Segmented control](#/components/segmented-control)
- [Modal dialog](#/components/modal-dialog)
- [Panel](#/components/panel)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: 2 to 5 tabs, 39 high; the selected tab is `Body strong` with a 2 px accent line, over a 1 px rule |
