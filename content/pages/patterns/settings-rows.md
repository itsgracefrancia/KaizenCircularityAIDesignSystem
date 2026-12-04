---
title: Settings rows
lead: A row split left and right: a label or a title and description on the left, one compact control on the right.
---
## Rules

- Each row is split left and right, with a bottom 1 px {{token:border/subtle}}.
- Left: a label, or a title over a description (secondary), with an optional Status Tag.
- Right: one compact control: a number input with unit, a dropdown, a tab switcher, a compact button (Destructive for Disable).
- Read-only rows show the title over the value.

```example Settings rows {block}
<div style="width:100%;max-width:560px">
  <div class="ds-setting"><span>[Setting]</span><span class="ds-input ds-input--compact" style="width:150px"><span class="num">XX</span><span class="ds-input__unit">lbs</span></span></div>
  <div class="ds-setting"><span class="ds-setting__text"><span>[Setting]</span><span class="ds-setting__desc">[Description]</span></span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
  <div class="ds-setting"><span class="ds-setting__text"><span>Two-factor authentication <span class="ds-status ds-status--complete">Enabled</span></span><span class="ds-setting__desc">[Description]</span></span><button class="ds-btn ds-btn--compact ds-btn--destructive">Disable</button></div>
</div>
```

## Tablet

```tree
Settings rows    V, gap 0
└ Row            H, space-between, centred, pad 5/0, 49 high, bottom 1 px border/subtle
   ├ Left        label (body/default, text/primary)
   │             or title (body/default) over description (body/default, text/secondary), + optional Status Tag (gap 10)
   └ Right       one compact control (31 high)
```

Controls in use: Number Input, compact, with unit (195 wide); Dropdown, compact (hugs, may show a Tag); Tab Switcher; Number Input, compact, with stepper; Button, compact (Secondary; Destructive for Disable); an icon-only edit button.
