---
lead: Shows one item, or a short task on it, beside the page while the page stays in view.
---
# Examples

## Beside the content

The panel opens at the right edge, below the app bar. The content narrows to make room; there's no scrim. Here it's at its narrowest, 320.

```example Inline {block}
<div class="ds-layout-demo">
  <div class="ds-layout-demo__content">
    <div class="ds-section-title">Tasks</div>
    <div class="ds-table">
      <div class="ds-row ds-row--head"><span class="ds-cell" style="flex:2">Task</span><span class="ds-cell" style="flex:1">Owner</span></div>
      <div class="ds-row" style="background:var(--background-menu-selected)"><span class="ds-cell" style="flex:2">Update the Q3 report</span><span class="ds-cell" style="flex:1">Ana Lima</span></div>
      <div class="ds-row"><span class="ds-cell" style="flex:2">Book the review</span><span class="ds-cell" style="flex:1">Ben Ortiz</span></div>
      <div class="ds-row"><span class="ds-cell" style="flex:2">Share the slides</span><span class="ds-cell" style="flex:1">Chloe Park</span></div>
    </div>
  </div>
  <div class="ds-panel" style="width:320px">
    <div class="ds-panel__head"><span class="ds-panel__title">Edit task</span><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="close"></i></span></div>
    <div class="ds-panel__body">
      <span class="ds-field"><span class="ds-field__label">Name</span><span class="ds-input"><span>Update the Q3 report</span></span></span>
      <span class="ds-field"><span class="ds-field__label">Owner</span><span class="ds-input"><span>Ana Lima</span></span></span>
    </div>
    <div class="ds-panel__foot"><span class="ds-btn">Cancel</span><span class="ds-btn ds-btn--primary">Save</span></div>
  </div>
</div>
```

## Over the content

When there isn't room for 320 of content beside a 320 panel, the panel opens over the content, with the dialog shadow.

```example Overlay {block}
<div class="ds-layout-demo ds-layout-demo--overlay" style="max-width:520px">
  <div class="ds-layout-demo__content">
    <div class="ds-section-title">Tasks</div>
    <div class="ds-table">
      <div class="ds-row ds-row--head"><span class="ds-cell">Task</span></div>
      <div class="ds-row"><span class="ds-cell">Update the Q3 report</span></div>
      <div class="ds-row"><span class="ds-cell">Book the review</span></div>
    </div>
  </div>
  <div class="ds-panel ds-panel--overlay">
    <div class="ds-panel__head"><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="arrow_left_alt"></i></span><span class="ds-panel__title">Ana Lima</span><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="more_horiz"></i></span><span class="ds-btn ds-btn--icon ds-btn--compact"><i class="i" data-i="close"></i></span></div>
    <div class="ds-panel__body">
      <span class="ds-field"><span class="ds-field__label">Role</span><span class="ds-input"><span>Editor</span></span></span>
      <span class="ds-field"><span class="ds-field__label">Region</span><span class="ds-input"><span>North</span></span></span>
    </div>
  </div>
</div>
```

# Specs

## Layout

| Part | Value |
|---|---|
| Position | The right edge, below the app bar, the full height of the content area |
| Width | 400 by default, 320 at least. Its left edge resizes it |
| Inline | Beside the content, which narrows; no scrim |
| Overlay | Over the content when there isn't room for 320 of content and a 320 panel; `elevation/dialog` |
| Fill and border | `background/panel`, a 1 px `border/default` rule at the left |

The sizes are the same on both platforms; the text follows the text styles.

## Parts

| Part | Value |
|---|---|
| Header | 70 high, padding 20/20/10, gap 10, `background/panel`, a 1 px `border/default` rule below |
| Title | `Panel title`, `text/primary`: 16/23 on the tablet and 20/24 on the desktop |
| Header buttons | Compact icon-only Default buttons: back (`arrow_left_alt`) before the title; one action (`more_horiz`) and close (`close`) after it |
| Body | Padding 20, gap 20; scrolls |
| Footer | 70 high, padding 10/20/20, `background/footer`, a 1 px rule above. Cancel at the left, the primary action at the right |

## Properties

| Property | Values |
|---|---|
| Layout | Inline (default), Overlay |
| Title | "Edit task" by default |
| Show back | False (default), True |
| Show action | False (default), True |
| Show footer | True (default), False |

# Usage

:::decision 4 Dec 2026
A Panel to view or edit one item, or for a short task, while the page stays in view. Dialogs are for adding, confirmations and anything that needs full attention. Today's Edit dialogs stay as they are.
:::

## Usage

- Open a panel from a row or from its Edit action. Mark the row it shows as selected.
- One panel at a time. Opening another item replaces what the panel shows.
- The page behind stays usable: it scrolls, and a different row can be opened.
- It closes from its close button, from Cancel and when the task is done.
- Use a [dialog](#/patterns/dialogs) to add something, to confirm and for anything that needs full attention.

:::do
<div class="ds-panel" style="width:220px;height:auto"><div class="ds-panel__head" style="height:auto;padding:10px 16px"><span class="ds-panel__title">Edit task</span><i class="i" data-i="close"></i></div><div class="ds-panel__body" style="padding:16px"><span class="ds-input"><span>Update the Q3 report</span></span></div></div>
---
Edit one item in a panel while its list stays in view.
:::
:::dont
<div class="ds-panel" style="width:220px;height:auto"><div class="ds-panel__head" style="height:auto;padding:10px 16px"><span class="ds-panel__title">Add task</span><i class="i" data-i="close"></i></div><div class="ds-panel__body" style="padding:16px"><span class="ds-input"><span class="ph">[Name]</span></span></div></div>
---
Don't add something in a panel: use a dialog.
:::

## Accessibility

- **Keyboard:** opening a panel moves focus into it. Escape or Close closes it and returns focus to what opened it. Inline, the page stays usable, so Tab can leave the panel.
- **Screen reader:** name the panel by its title (`aria-labelledby`): a `complementary` region when Inline, a `dialog` as an overlay. Name the header buttons: "Back", "More actions", "Close".
- **Contrast:** the title and body meet 4.5:1; the header buttons follow [Button](#/components/button).

## Content guidelines

- The title names the item or the task: “Ana Lima”, “Edit task”.
- The primary action names what it does: Save, Assign.

## Related

- [Dialogs](#/patterns/dialogs)
- [Tables](#/patterns/tables)
- [Page templates](#/patterns/page-templates)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | Desktop values: the same sizes on both platforms; the title is `Panel title`, 20/24 on the desktop |
| 4 Dec 2026 | Full page: Properties and Accessibility |
| 4 Dec 2026 | First version |
