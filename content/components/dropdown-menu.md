---
lead: A floating list of actions or options under its trigger: row action menus, filter menus and selectors.
---
# Examples

## Row action menu

Opens from `more_horiz` at the end of a row. Delete goes last, as a Danger item.

```example Row action menu
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__group">Actions</div>
  <div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div>
  <div class="ds-menu__row is-hover"><i class="i" data-i="content_copy"></i>Duplicate</div>
  <div class="ds-menu__row ds-menu__row--danger"><i class="i" data-i="delete_forever"></i>Delete</div>
</div>
```

## Item types

```example Default: states and selected
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">Newest first</div>
  <div class="ds-menu__row is-selected">Oldest first<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row is-hover">Recently viewed</div>
  <div class="ds-menu__row is-disabled">Most shared</div>
</div>
```

```example Checkbox
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Ana Lima</div>
  <div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-cb"></span>Ben Ortiz</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-cb"></span>Chloe Park</div>
</div>
```

```example Radio
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__group">Sort by</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio is-on"></span>Due date</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio"></span>Owner</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-radio"></span>Status</div>
</div>
```

## Search and Clear

A filter menu with a long list adds a search field at the top and a Clear footer.

```example Filter menu
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__search"><span class="ds-input"><i class="i" data-i="search"></i><span class="ph">Search</span></span></div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>North</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>South</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb"></span>East</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb"></span>West</div>
  <div class="ds-menu__foot"><span class="ds-btn ds-btn--subtle">Clear</span></div>
</div>
```

# Specs

## Parts

| Part | What it is |
|---|---|
| Dropdown menu | The floating container. Properties: Show search, Show group label, Show footer |
| Dropdown item | A row. Type Default, Checkbox or Radio × State Default, Hover, Disabled × Selected; Appearance Default or Danger. Properties: Label, Show icon, Icon |
| Dropdown group label | The title of a group of items |
| Code and name item | The selector row with a code and a name; Default, Hover, Selected. The Context selector's menu and the date presets keep it |

## Menu

| Part | Value |
|---|---|
| Fill and border | `surface/overlay-form`, 1 px `border/default`, radius 5 |
| Elevation | `elevation/floating` |
| Padding | 5/0 |
| Width | 238 for row action menus; the anchor's width for selectors |
| Position | 5 below its anchor, with no scrim |
| Search | A Compact Search field, padding 5/10 |
| Footer | Padding 10/15/5, a 1 px `border/default` rule above, a Subtle Clear button |

## Item

| Part | Value |
|---|---|
| Height | 38 |
| Padding | 0/15 |
| Gap | 15 after an icon; 10 after a checkbox or radio |
| Text | `body/default`, `text/primary` |
| Icon before | Default 19, `icon/default` |
| Hover | `surface/menu-hover` |
| Selected (Default type) | `surface/menu-selected`, `body/strong`, a Small `check` in `accent/primary` at the right |
| Danger | Text and icon `text/destructive` |
| Disabled | Text and icon `text/disabled`; a checkbox or radio at 40 % |
| Group label | `overline/default`, `text/tertiary`, padding 0/15 |

# Usage

:::decision 4 Dec 2026
Dropdown item has three types (Default, Checkbox, Radio), a Danger appearance for destructive actions and a Disabled state. A menu can have group labels, a search field and a Clear footer. Selector menus keep the Code and name item.
:::

## Usage

- Use a Dropdown menu for about 5 to 15 actions or options. For two or three options that stay on view, use a [Segmented control](#/components/segmented-control).
- **Row action menus:** Default items with an icon before. Put Delete last, as a Danger item.
- **Filter menus:** Checkbox items. Add a search field when the list is long, and a Clear footer.
- **One choice from a list:** Radio items, or Default items with a check on the selected one.
- Group items under group labels when there are more than about 7.
- A disabled item stays in place so the menu doesn't change shape. Say why in the screen if it isn't clear.

:::do
<div class="ds-menu" style="width:200px"><div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div><div class="ds-menu__row ds-menu__row--danger"><i class="i" data-i="delete_forever"></i>Delete</div></div>
---
Put Delete last, as a Danger item.
:::
:::dont
<div class="ds-menu" style="width:200px"><div class="ds-menu__row"><i class="i" data-i="delete_forever"></i>Delete</div><div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div></div>
---
Don't put a destructive action first, or in the default colour.
:::

## Content guidelines

- Sentence case, one line, no end punctuation.
- Start an action with a verb: Edit, Duplicate, Delete.
- Don't repeat the subject in every item: “Edit”, not “Edit task”.

## Related

- [Menus](#/patterns/menus)
- [Select](#/components/select)
- [Filter bar and search](#/patterns/filter-bar)
- [Time picker](#/components/time-picker)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Hover uses the new `surface/menu-hover`, so it shows in light mode too. It applies to every menu row: Dropdown item, Code and name item and Country menu item |
| 4 Dec 2026 | Dropdown item gets Checkbox and Radio types, a Danger appearance, Hover and Disabled states and an icon before. New Dropdown group label; optional search and Clear footer. The selector row is now the Code and name item |
| 3 Dec 2026 | Renamed from Context Menu |
