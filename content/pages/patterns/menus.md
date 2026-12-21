---
title: Menus
lead: Floating menus for selectors and row actions. They open 6 below their anchor, or above it when there isn't room, and close on a click outside.
---
## Rules

- Menus are [Dropdown menus](#/components/dropdown-menu): Dropdown items, group labels, and an optional search field and Clear footer.
- Container: {{token:background/panel}}, 1 px border, radius 5, floating elevation; 6 or 10 padding at top and bottom.
- Width: the anchor's width for selectors; one fixed width for row action menus.
- Rows: side padding 16, gap 10 (16 with a leading icon), body text. Group labels in the overline style, tertiary text.
- Hover: {{token:background/hover}}. The selected row: {{token:background/menu-selected}} and body strong, plus a blue check in selectors.
- Opens 6 below its anchor, with no scrim. When there isn't room below in the visible scroll area and there's more room above, it opens 6 above; if it fits neither way, it opens on the side with more room, no taller than that room, and scrolls. A click outside closes it. {{decision:18 Dec 2026}}

```example Row action menu
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__group">Actions</div>
  <div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div>
  <div class="ds-menu__row"><i class="i" data-i="content_copy"></i>Duplicate</div>
  <div class="ds-menu__row" style="color:var(--text-danger)"><i class="i" data-i="delete_forever"></i>Delete</div>
</div>
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">[Option]</div>
  <div class="ds-menu__row is-selected">[Option]<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">[Option]</div>
</div>
```

## Sizes

The same on both platforms:

- Container padding 6/0 (row menus) or 10/0 (the Context selector's menu).
- Width: the anchor's for selectors (the Context selector's menu 352, the country menu 280, a field's menu in a 400 dialog 360); 238 for row action menus, and on the desktop for filter chip menus.
- Rows: 38 high, padding 0/16, gap 10 (16 with a leading icon), `Body` `text/primary`.
- Group labels: `Label caps`, `text/tertiary`, padding 0/16.
