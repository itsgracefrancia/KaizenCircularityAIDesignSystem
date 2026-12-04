---
title: Section
lead: A titled block of content. Pages are built from sections stacked 20 apart.
---
## Rules

- A title in the section-header style (`label/header`), with an optional inline action at its right (Tertiary “+ Add”); 15 to its content; sections 20 apart.
- The content is a table, settings rows, a form or a card grid.

```example Section {block}
<div style="width:100%">
  <div class="ds-section-title"><span>Units</span><button class="ds-btn ds-btn--tertiary" style="text-transform:none;letter-spacing:0"><i class="i" data-i="add"></i>Add</button></div>
  <div class="ds-setting"><span>[Setting]</span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
  <div class="ds-setting"><span>[Setting]</span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
</div>
```

## Tablet

```tree
Section / <Name>   V, gap 15
├ Title            label/header, text/primary   (optional inline action at the right: Tertiary "+ Add")
└ Content          a table, settings rows, a form, a card grid
```

Sections stack 20 apart (`space/section-gap`). In table-only bodies the title-to-table gap is 15 or 10.
