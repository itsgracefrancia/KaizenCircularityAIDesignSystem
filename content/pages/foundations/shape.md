---
title: Shape and borders
lead: One corner radius for almost everything, full round for pills, and 1 px borders in the default border colour.
---
## Corner radius

- 5 by default: cards, tables, inputs, buttons, tags, badges, chips, menus, dialogs, flags, tooltips, nav items, avatars, filter chips, skeleton shapes.
- Full round (999) for Lozenges, progress tracks and the Progress bar.
- Other radii only where the platform's values list them.

:::platform Tablet values
{{radius}}
:::

## Borders and rules

- 1 px {{token:border/default}} around cards, tables, inputs, Default buttons, dialogs and menus.
- One 1 px {{token:border/default}} edge on table rows (bottom), the app bar (bottom) and side panels (right).
- Settings rows: bottom 1 px {{token:border/subtle}}.
- Rules inside panels: a 1 px rule filled {{token:background/skeleton}}.
- Focus and error: 2 px {{token:border/focus}} or {{token:border/invalid}} on the input field.

```example Borders {block}
<div class="stack" style="max-width:420px">
  <div class="ds-input"><span class="ph">Default: 1 px border/default</span></div>
  <div class="ds-input is-focused"><span>Focused: 2 px border/focus</span></div>
  <div class="ds-input is-invalid"><span>Error: 2 px border/invalid</span></div>
</div>
```
