---
title: Menus
lead: Floating menus for selectors and row actions. They open 5 below their anchor and close on a click outside.
---
## Rules

- Menus are [Dropdown menus](#/components/dropdown-menu): Dropdown items, group labels, and an optional search field and Clear footer.
- Container: {{token:surface/overlay-form}}, 1 px border, radius 5, floating elevation; 5 or 10 padding at top and bottom.
- Width: the anchor's width for selectors; one fixed width for row action menus.
- Rows: side padding 15, gap 10 (15 with a leading icon), body text. Group labels in the overline style, tertiary text.
- Hover: {{token:surface/menu-hover}}. The selected row: {{token:surface/menu-selected}} and body strong, plus a blue check in selectors.
- Opens 5 below its anchor, with no scrim. A click outside closes it.

```example Row action menu
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__group">Actions</div>
  <div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div>
  <div class="ds-menu__row"><i class="i" data-i="content_copy"></i>Duplicate</div>
  <div class="ds-menu__row" style="color:var(--text-destructive)"><i class="i" data-i="delete_forever"></i>Delete</div>
</div>
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">[Option]</div>
  <div class="ds-menu__row is-selected">[Option]<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">[Option]</div>
</div>
```

## Tablet

- Container padding 5/0 (row menus) or 10/0 (the Context selector's menu).
- Width: the anchor's for selectors (the Context selector's menu 352, the country menu 280); 238 for row action menus.
- Rows: 38 high, padding 0/15, gap 10 (15 with a leading icon), `body/default` `text/primary`.
- Group labels: `overline/default`, `text/tertiary`, padding 0/15.
