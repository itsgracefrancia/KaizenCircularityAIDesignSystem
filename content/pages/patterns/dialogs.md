---
title: Dialogs
lead: Three types: Default for short forms and confirmations, Full-screen for long forms and reviews, Loading while the system works.
---
## Rules

In all three: the close button at the far right of the header; Cancel at the left of the footer and the primary action at the right. {{decision:28 Oct 2026}}

- **Default:** short forms and confirmations. A [Modal dialog](#/components/modal-dialog) centred on the screen: a header band (title in heading 2, close), the form (padding 20, gap 20), a footer band (Cancel, primary). It hugs its height: as tall as its form. {{decision:3 Dec 2026}}
- **Widths:** Small 400, Medium 600, Large 800 and X-large 1000. {{decision:14 Dec 2026}} Today's 504-wide tablet dialogs move to Medium 600 when those screens are next changed. {{decision:4 Dec 2026}}
- **Full-screen:** long forms and review screens. A container that keeps a 6 px margin on every side: a header laid out like the app bar (title; actions such as Delete on Edit; close), the body (sections 20 apart), the footer (Cancel at the left, a wide primary at the right). A read-only dialog has one Default “Close” instead.
- **Loading:** blocks the screen while the system works. A centred modal with a spinner, a title, a message and context lines. Its spinner is 61; any other wait uses the [Spinner](#/components/spinner).
- **Opening:** at once, with no transition, over a black background at 50 %. {{decision:3 Dec 2026}}
- **Panel or dialog:** to view or edit one item, or for a short task, while the page stays in view, use a [Panel](#/components/panel). Dialogs are for adding, confirmations and anything that needs full attention. Today's Edit dialogs stay as they are. {{decision:4 Dec 2026}}
- **Confirming a deletion:** the dialog asks a question (“Delete this item?”) and its primary action is Danger bold, a filled red [Button](#/components/button) with white text. The deletion starts from the red-label Danger button in the panel, the Edit dialog or the row. {{decision:14 Dec 2026}}
- **A finished action** is confirmed with a [Flag](#/components/flag), not a dialog.

```example Default dialog {block}
<div class="ds-modal ds-modal--md">
  <div class="ds-modal__head"><span>Add user</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
  <div class="ds-modal__body">
    <label class="ds-field" style="width:100%"><span class="ds-field__label">Email <b>*</b></span><span class="ds-input"><span class="ph">[Placeholder]</span></span></label>
  </div>
  <div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Save</button></div>
</div>
```

## Sizes

### Default

```tree
Scrim          the screen, background/scrim (black 50 %), pad 6,
               centres the dialog
Dialog         Small 400, Medium 600, Large 800 or X-large 1000 wide
               V, background/panel, 1 px border/default, r5,
               elevation/dialog; hugs its height: as tall as its form
├ Header       70 high, pad 20/20/10/20, background/panel,
│              bottom 1 px border/default
│              title Heading · close (Default, icon only) at the right
├ Body         pad 20, gap 20, hugs: the form
└ Footer       70 high, pad 10/20/20/20, background/footer,
               top 1 px border/default, space-between
               Cancel (Default) · primary (hugs its label: "Save")
```

The footer's buttons are Default size (39) on the tablet and Compact (31) on the desktop.

### Full-screen

```tree
Scrim          the screen, pad 6 (keeps a 6 px margin on every side)
Container      1182 × 822 on the tablet, 1524 × 852 on the desktop;
               background/page, 1 px border/default, r15
├ Header       the app-bar layout: 69 high, pad 20/0/10/0, inner pad 0/16
│              title (Heading on the tablet, Title on the desktop)
│              · actions at the right: [Danger "Delete" with icon on
│              Edit] · close
├ Body         pad 10/20/20/20, sections 20 apart
└ Footer       70 high, as in Default: Cancel at the left
               · Primary 250 wide ("Confirm") at the right
               Read-only dialogs: one Default "Close" at the right
```

### Loading

No desktop screen uses it yet.

```tree
Dialog  centred, hugs (≈264), V, pad 36/40, gap 16, background/panel,
        1 px border/default, r5, elevation/dialog
        spinner 61 (track 3 px border/default, arc 3 px border/accent)
        title Heading · message Body text/secondary
        · context lines Body text/secondary
```
