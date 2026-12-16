---
title: Shape and borders
lead: One corner radius for almost everything, full round for pills, and 1 px borders in the default border colour. The tablet and the desktop use the same radii.
---
## Corner radius

- `radius/default` (5): cards, tables, inputs, buttons, tags, badges, chips, menus, dialogs, flags, tooltips, nav items, avatars, filter chips, skeleton shapes.
- `radius/pill` (999) for Lozenges, toggles, progress tracks and the Progress bar.
- Other radii only where the table lists them. A corner 1 px inside a rounded container is 1 less, such as a segment inside the Segmented control (7).
- Radii keep their values; the spacing scale's steps of 2 don't apply to corners. {{decision:14 Dec 2026}}

:::platform Tablet and desktop
{{radius}}
:::

## Borders and rules

- 1 px {{token:border/default}} around cards, tables, inputs, Default buttons, dialogs and menus.
- One 1 px {{token:border/default}} edge on table rows (bottom), the app bar (bottom) and side panels (right).
- Settings rows: bottom 1 px {{token:border/subtle}}, except the last row of a group.
- Rules inside panels: a 1 px rule filled {{token:background/skeleton}}.
- Focus and error: 2 px {{token:border/focus}} or {{token:border/invalid}} on the input field.

```example Borders {block}
<div class="stack" style="max-width:420px">
  <div class="ds-input"><span class="ph">Default: 1 px border/default</span></div>
  <div class="ds-input is-focused"><span>Focused: 2 px border/focus</span></div>
  <div class="ds-input is-invalid"><span>Error: 2 px border/invalid</span></div>
</div>
```
