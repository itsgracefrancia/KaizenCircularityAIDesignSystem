---
title: Settings rows
lead: A row split left and right: a label or a title and description on the left, one compact control on the right.
---
## Rules

- Each row is split left and right, with a bottom 1 px {{token:border/subtle}}; the last row of a group has none. {{decision:16 Dec 2026}}
- Left: a label, or a title over a description (secondary), with an optional Lozenge.
- Right: one compact control: a number field with unit, a select, a segmented control, a compact button (Danger for Disable).
- Read-only rows show the title over the value.

```example Settings rows {block}
<div style="width:100%;max-width:560px">
  <div class="ds-setting"><span>[Setting]</span><span class="ds-input ds-input--compact" style="width:150px"><span class="num">XX</span><span class="ds-input__unit">lbs</span></span></div>
  <div class="ds-setting"><span class="ds-setting__text"><span>[Setting]</span><span class="ds-setting__desc">[Description]</span></span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
  <div class="ds-setting"><span class="ds-setting__text"><span>Two-factor authentication <span class="ds-lozenge ds-lozenge--success">Enabled</span></span><span class="ds-setting__desc">[Description]</span></span><button class="ds-btn ds-btn--compact ds-btn--danger">Disable</button></div>
</div>
```

## Sizes

```tree
Settings rows    V, gap 0
└ Row            H, space-between, centred, pad 6/0, bottom 1 px
   │             border/subtle (none on the last row)
   │             51 high on the tablet; 49 on the desktop with a title
   │             and description
   ├ Left        label (Body, text/primary)
   │             or title (Body) over description (Body, text/secondary),
   │             + optional Lozenge (gap 10)
   └ Right       one compact control (31 high)
```

Controls in use: Number field, compact, with unit (195 wide); Select, compact (hugs, may show a Tag); Segmented control; Number field, compact, with stepper; Button, compact (Default; Danger for Disable); an icon-only edit button. The desktop's rows use the Number field with unit.

On the desktop, a group of rows is 570 to 800 wide, so each control stays near its label, at least 30 from the text.
