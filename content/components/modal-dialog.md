---
lead: A centred dialog for adding, confirmations and anything that needs full attention.
---
# Examples

## Widths

Four widths, each with a header band, the body and a footer band. A dialog hugs its height: it's as tall as its content.

### Small

400 wide.

```example Small {block}
<div class="ds-modal ds-modal--sm">
<div class="ds-modal__head"><span>Delete Item A?</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body"><p class="ds-modal__msg">Item A and its history will be deleted.</p></div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--danger">Delete</button></div>
</div>
```

### Medium

600 wide.

```example Medium {block}
<div class="ds-modal ds-modal--md">
<div class="ds-modal__head"><span>Add item</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body">
<label class="ds-field"><span class="ds-field__label">Name <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
<label class="ds-field"><span class="ds-field__label">Description</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

### Large

800 wide.

```example Large {block}
<div class="ds-modal ds-modal--lg">
<div class="ds-modal__head"><span>Add Source</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body">
<label class="ds-field"><span class="ds-field__label">Name <b>*</b></span><span class="ds-input"><span>Source A</span></span></label>
<label class="ds-field"><span class="ds-field__label">Warehouse</span><span class="ds-input"><span>Warehouse 01</span></span></label>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

### X-large

1000 wide, shown here at 75 %.

```example X-large {block}
<div class="ds-modal ds-modal--xl" style="zoom:.75">
<div class="ds-modal__head"><span>Add warehouse</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body">
<label class="ds-field"><span class="ds-field__label">Name <b>*</b></span><span class="ds-input"><span>Warehouse 01</span></span></label>
<label class="ds-field"><span class="ds-field__label">Description</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

## Full-screen

For long forms and review screens. It keeps a 6 px margin on every side: 1182 × 822 on the tablet and 1524 × 852 on the desktop, shown here at 55 %. The header is laid out like the app bar, with actions such as Delete before the close button, and the primary action is 250 wide.

```example Full-screen {block}
<div class="ds-modal ds-modal--full" style="zoom:.55">
<div class="ds-modal__head"><span>Edit Warehouse 01</span><span class="ds-modal__actions"><button class="ds-btn ds-btn--danger"><i class="i" data-i="delete_forever"></i>Delete</button><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></span></div>
<div class="ds-modal__body">
<label class="ds-field"><span class="ds-field__label">Name <b>*</b></span><span class="ds-input"><span>Warehouse 01</span></span></label>
<label class="ds-field"><span class="ds-field__label">Description</span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary ds-btn--wide">Confirm</button></div>
</div>
```

## Loading

Blocks the screen while the system works: a spinner, a title, a message and context lines.

```example Loading
<div class="ds-modal ds-modal--loading" role="status" aria-busy="true">
<span class="ds-spinner" style="--sp-size:61px;--sp-w:3px"></span>
<div><div class="ds-modal__title">Saving changes</div><div>This takes a few seconds.</div></div>
<div><div>Warehouse 01</div><div>12 items</div></div>
</div>
```

## Over the page

A dialog opens centred, over a black background at 50 %.

```example Over the page {block}
<div class="ds-scrim-demo">
<div class="ds-scrim-demo__page">
<div class="ds-table">
<div class="ds-row ds-row--head"><div class="ds-cell" style="flex:1">Name</div><div class="ds-cell" style="width:110px">Status</div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item A</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--success">Complete</span></div></div>
<div class="ds-row"><div class="ds-cell" style="flex:1">Item B</div><div class="ds-cell" style="width:110px"><span class="ds-lozenge ds-lozenge--information">In progress</span></div></div>
</div>
</div>
<div class="ds-modal ds-modal--sm">
<div class="ds-modal__head"><span>Delete Item A?</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body"><p class="ds-modal__msg">Item A and its history will be deleted.</p></div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--danger">Delete</button></div>
</div>
</div>
```

# Specs

## Anatomy

```tree
Modal dialog   centred; background/panel, 1 px border/default, radius 5, elevation/dialog
               Small 400, Medium 600, Large 800 or X-large 1000 wide; hugs its height
├ Header       70 high, padding 20/20/10/20, gap 16; background/panel, a 1 px border/default at the bottom
│              title Heading, text/primary · close: a Default icon-only button, at the right
├ Body         padding 20, gap 20: the form or the message (Body, text/primary)
└ Footer       70 high, padding 10/20/20/20; background/footer, a 1 px border/default at the top
               Cancel (Default) at the left · the primary action at the right
```

## Full-screen

```tree
Full-screen    1182 × 822 on the tablet, 1524 × 852 on the desktop (a 6 px margin on every side)
               background/page, 1 px border/default, radius 15
├ Header       69 high, padding 20/16/10/16; the app-bar layout: title · actions · close
├ Body         padding 10/20/20/20, gap 20
└ Footer       as in the other widths; the primary action is 250 wide
```

## Loading

```tree
Loading        hugs its content, centred; padding 36/40, gap 16
               background/panel, 1 px border/default, radius 5, elevation/dialog
├ Spinner      61; a 3 px border/default track and a 3 px border/accent arc
├ Title        Heading, text/primary; the message under it in Body, text/secondary
└ Context      lines in Body, text/secondary
```

## Properties

| Property | Values |
|---|---|
| Type | Small (default), Medium, Large, X-large, Full-screen, Loading |
| Title | The dialog's title, in sentence case |
| Show close | True (default), False |
| Show footer | True (default), False |

## Opening

| | |
|---|---|
| Position | Centred on the screen |
| Background | Black at 50 % |
| Transition | None: it opens at once |

# Usage

:::decision 14 Dec 2026
One set of dialogs for the tablet and the desktop. X-large is 1000 wide (it was 968), and Full-screen keeps a 6 px margin on every side (it was 5).
:::

:::decision 4 Dec 2026
Dialogs come in four widths: Small 400, Medium 600, Large 800 and X-large 968. Today's 504-wide tablet dialogs move to Medium 600 when those screens are next changed.
:::

## Usage

- Use a dialog for adding, confirmations and anything that needs full attention. To view or edit one item, or for a short task, while the page stays in view, use a [Panel](#/components/panel).
- Full-screen for long forms and review screens. A read-only Full-screen dialog has one Default “Close” button in its footer instead of Cancel and the primary action.
- Loading blocks the screen while the system works. Any other wait uses the [Spinner](#/components/spinner).
- A finished action is confirmed with a [Flag](#/components/flag), not a dialog.
- The close button is at the far right of the header. Cancel is at the left of the footer and the primary action at the right.

:::do
<div class="ds-modal" style="width:260px"><div class="ds-modal__head"><span>Add item</span></div><div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div></div>
---
Put Cancel at the left of the footer and the primary action at the right.
:::
:::dont
<div class="ds-modal" style="width:260px"><div class="ds-modal__head"><span>Item saved</span></div><div class="ds-modal__foot"><span></span><button class="ds-btn ds-btn--primary">OK</button></div></div>
---
Don't confirm a finished action with a dialog: show a Flag.
:::

## Accessibility

- **Keyboard:** focus moves into the dialog when it opens and stays there until it closes. Escape closes it, like Cancel, and focus returns to the control that opened it.
- **Screen reader:** use `role="dialog"` with `aria-modal="true"`, named by its title. Name the close button “Close”. Give the Loading dialog `aria-busy="true"` and announce its title.
- **Contrast:** the title and the body text are 17.2:1 in light mode and 16.3:1 in dark. In the Loading dialog the message is 4.9:1 in light mode and 9.0:1 in dark, and the spinner's arc is 3.5:1 and 5.0:1.

## Related

- [Dialogs](#/patterns/dialogs)
- [Panel](#/components/panel)
- [Flag](#/components/flag)
- [Spinner](#/components/spinner)
- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 14 Dec 2026 | One dialog for the tablet and the desktop. X-large is 1000 wide (was 968). Full-screen keeps a 6 px margin: 1182 × 822 on the tablet and 1524 × 852 on the desktop (was 1184 × 824). Header gap 16; Loading padding 36/40 and gap 16 (were 15, 35/40 and 15) |
| 14 Dec 2026 | The title is in sentence case (it was Title Case) |
| 4 Dec 2026 | First version: Small, Medium, Large and X-large, Full-screen and Loading |
