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

## Default item

An action or option, with an optional icon before. From the top: default, hover and disabled.

```example Default item
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row"><i class="i" data-i="edit"></i>Edit</div>
  <div class="ds-menu__row is-hover"><i class="i" data-i="content_copy"></i>Duplicate</div>
  <div class="ds-menu__row is-disabled"><i class="i" data-i="download"></i>Export</div>
</div>
```

## Selected

One choice from a list: the selected row gets a fill, strong text and a check.

```example Selected
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">Newest first</div>
  <div class="ds-menu__row is-selected">Oldest first<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">Recently viewed</div>
</div>
```

## Selected and hover

The hover fill replaces the selected fill.

```example Selected and hover
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">Newest first</div>
  <div class="ds-menu__row is-selected is-hover">Oldest first<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">Recently viewed</div>
</div>
```

## Selected and disabled

No fill; the text and the check are grey.

```example Selected and disabled
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row">Newest first</div>
  <div class="ds-menu__row is-selected is-disabled">Oldest first<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">Recently viewed</div>
</div>
```

## Danger

Delete and other destructive actions, in red. From the top: default, hover and disabled.

```example Danger
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row ds-menu__row--danger"><i class="i" data-i="delete_forever"></i>Delete</div>
  <div class="ds-menu__row ds-menu__row--danger is-hover"><i class="i" data-i="delete_forever"></i>Delete</div>
  <div class="ds-menu__row ds-menu__row--danger is-disabled"><i class="i" data-i="delete_forever"></i>Delete</div>
</div>
```

## Checkbox item

Several options at once. From the top: unchecked, checked, unchecked and hover, checked and hover, disabled, checked and disabled.

```example Checkbox item
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb"></span>Ana Lima</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Ben Ortiz</div>
  <div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-cb"></span>Chloe Park</div>
  <div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Dev Shah</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-cb"></span>Eli Brown</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Fay Wong</div>
</div>
```

## Radio item

One option of a group. From the top: unselected, selected, unselected and hover, selected and hover, disabled, selected and disabled.

```example Radio item
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio"></span>Due date</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio is-on"></span>Owner</div>
  <div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-radio"></span>Status</div>
  <div class="ds-menu__row ds-menu__row--control is-hover"><span class="ds-radio is-on"></span>Priority</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-radio"></span>Created</div>
  <div class="ds-menu__row ds-menu__row--control is-disabled"><span class="ds-radio is-on"></span>Updated</div>
</div>
```

## Group labels

Short titles over groups of items; they can't be picked.

```example Group labels
<div class="ds-menu" style="width:238px">
  <div class="ds-menu__group">View</div>
  <div class="ds-menu__row is-selected">List<i class="i ds-menu__check" data-i="check"></i></div>
  <div class="ds-menu__row">Board</div>
  <div class="ds-menu__group">Sort by</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio is-on"></span>Due date</div>
  <div class="ds-menu__row ds-menu__row--control"><span class="ds-radio"></span>Owner</div>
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

## Opens above

When there isn't room below its anchor and there's more room above, the menu opens 6 above it.

```example Opens above
<span class="ds-anchor ds-anchor--match ds-anchor--above" style="width:220px">
<span class="ds-input is-focused">Weekly<i class="i ds-input__after" data-i="expand_more"></i></span>
<div class="ds-menu">
<div class="ds-menu__row">Daily</div>
<div class="ds-menu__row is-selected">Weekly<i class="i ds-menu__check" data-i="check"></i></div>
<div class="ds-menu__row">Monthly</div>
</div>
</span>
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
| Fill and border | `background/panel`, 1 px `border/default`, radius 5 |
| Elevation | `elevation/floating` |
| Padding | 6/0 |
| Width | 238 for row action menus; the anchor's width for selectors |
| Position | 6 below its anchor, with no scrim. When there isn't room below in the visible scroll area and there's more room above, 6 above it; if it fits neither way, the side with more room, no taller than that room, scrolling |
| Search | A Compact Search field, padding 6/10 |
| Footer | Padding 10/16/6, a 1 px `border/default` rule above, a Subtle Clear button |

## Item

| Part | Value |
|---|---|
| Height | 38 |
| Padding | 0/16 |
| Gap | 16 after an icon; 10 after a checkbox or radio |
| Text | `Body`, `text/primary` |
| Icon before | Default 19, `icon/default` |
| Hover | `background/hover` |
| Selected (Default type) | `background/menu-selected`, `Body strong`, a Small `check` in `background/accent` at the right |
| Selected and hover | `background/hover` |
| Selected and disabled | No fill; text and check `text/disabled` |
| Danger | Text and icon `text/danger` |
| Disabled | Text and icon `text/disabled`; a checkbox takes its Disabled state and a radio is at 40 % |
| Group label | `Label caps`, `text/tertiary`, padding 0/16 |

An item is 38 high on both platforms; the text follows its styles (`Body` is 12/17 on the tablet and 14/18 on the desktop).

## Properties

| Part | Property | Values |
|---|---|---|
| Dropdown menu | Show search | False (default), True |
| | Show group label | True (default), False |
| | Show footer | False (default), True |
| Dropdown item | Type | Default (default), Checkbox, Radio |
| | Appearance | Default (default), Danger; Danger is for Default items |
| | State | Default (default), Hover, Disabled |
| | Selected | False (default), True |
| | Label | "Edit" by default |
| | Show icon | Off by default; swap the nested icon |
| Dropdown group label | Label | "Actions" by default |
| Code and name item | State | Default (default), Hover, Selected |
| | Code, Name | "WH-01" and "Warehouse 01, North" by default; an empty Code keeps its column |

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
- A menu opens 6 below its anchor. When there isn't room below in the visible scroll area and there's more room above, it opens 6 above; if it fits neither way, it opens on the side with more room, no taller than that room, and scrolls. {{decision:18 Dec 2026}}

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

## Accessibility

- **Keyboard:** Enter, Space or Down on the trigger opens the menu on its first item. Up and Down move, Home and End jump to the ends, Enter or Space picks, and Escape closes it and returns focus to the trigger. Typing a letter moves to the next item that starts with it.
- **Screen reader:** an action menu is `role="menu"` with `menuitem` rows; Checkbox items are `menuitemcheckbox` and Radio items `menuitemradio`, with `aria-checked`. A menu that picks a value is a `listbox` with `aria-selected`. The trigger has `aria-haspopup` and `aria-expanded`; a group label names its `group`. A disabled item is `aria-disabled`.
- **Contrast:** item text, Danger text and icons meet 4.5:1. Known issues: group labels are 2.1:1 in light mode and 2.7:1 in dark; the unchecked checkbox's border is 1.3:1 in light mode, and a disabled unchecked checkbox doesn't show, as on [Checkbox](#/components/checkbox).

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
| 18 Dec 2026 | The Code and name item's properties are listed: State, Code and Name |
| 18 Dec 2026 | Desktop values: items are 38 high on both platforms; the text follows its styles. The icon is swapped on the nested icon; Show icon is its only property |
| 18 Dec 2026 | The menu opens 6 above its anchor when there isn't room below; a new example, Opens above, shows it |
| 17 Dec 2026 | Padding and gaps on the even scale: the menu's padding is 6/0 (was 5/0), an item's 0/16 with 16 after an icon (were 15), a group label's 0/16, the search row's 6/10 and the footer's 10/16/6 (was 10/15/5). The menu opens 6 below its anchor (was 5), as on [Motion and interaction](#/foundations/motion) |
| 4 Dec 2026 | Full page: every item type and state as an example, group labels, Properties and Accessibility. A disabled checkbox row takes the Checkbox's Disabled state, not 40 %; selected and hover uses the hover fill; selected and disabled has no fill |
| 4 Dec 2026 | Hover uses the new `surface/menu-hover`, so it shows in light mode too. It applies to every menu row: Dropdown item, Code and name item and Country menu item |
| 4 Dec 2026 | Dropdown item gets Checkbox and Radio types, a Danger appearance, Hover and Disabled states and an icon before. New Dropdown group label; optional search and Clear footer. The selector row is now the Code and name item |
| 3 Dec 2026 | Renamed from Context Menu |
