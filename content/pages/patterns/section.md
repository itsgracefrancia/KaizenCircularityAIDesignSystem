---
title: Section
lead: A titled block of content. Pages are built from sections stacked 20 apart.
---
## Rules

- A title in the section-header style (`Section title`), with an optional inline action at its right (Subtle “+ Add”), over its content; sections 20 apart.
- The content is a table, settings rows, a form, a card grid or a graph.

```example Section {block}
<div style="width:100%">
  <div class="ds-section-title"><span>Units</span><button class="ds-btn ds-btn--subtle" style="text-transform:none;letter-spacing:0"><i class="i" data-i="add"></i>Add</button></div>
  <div class="ds-setting"><span>[Setting]</span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
  <div class="ds-setting"><span>[Setting]</span><span class="ds-select">[Value]<i class="i" data-i="expand_more"></i></span></div>
</div>
```

## Sizes

```tree
Section / <Name>   V, gap 16 on the tablet, 10 on the desktop
├ Title            Section title, text/primary; optional inline action
│                  at the right: Subtle "+ Add"
└ Content          a table, settings rows, a form, a card grid, a graph
```

Sections stack 20 apart on both platforms (`space/section-gap`). On the tablet, in table-only bodies the title-to-table gap is 16 or 10. On the desktop, a section inside a dialog takes a smaller title, `Label caps` in `text/secondary`, 10 above its card.
