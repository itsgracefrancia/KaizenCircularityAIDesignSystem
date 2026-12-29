---
title: Filter bar and search
lead: One row of filter chips and the add action, with the search field on its own row below.
---
## Rules

- One row: filter chips and “Clear all” (Subtle) at the left, the add action (Primary with `add`) at the right. The [search field](#/components/search-field) on its own row, 10 below, full width.
- When the list has no add action, the right end can hold a control that changes the whole view instead: a period [Segmented control](#/components/segmented-control) or a [Toggle field](#/components/toggle-field).
- **Idle [filter chip](#/components/filter-chip):** `background/input`, 1 px border, label in secondary text, `expand_more`.
- **Active chip:** `background/accent-subtle`, no border, label in `Body strong` and `text/information`, the value as an active Tag (a count or the value), `expand_more`, and `close_small` (`icon/default`) to clear it.
- A chip opens its options in a [Dropdown menu](#/components/dropdown-menu): Checkbox items for several values, a search field when the list is long, and a Clear footer.
- When the filters or the search match nothing, the list shows an [Empty state](#/components/empty-state) whose action clears them.

```example Filter bar and search {block}
<div class="stack">
  <div class="ds-filterbar">
    <div class="ds-filterbar__chips">
      <span class="ds-chip">Role<i class="i" data-i="expand_more"></i></span>
      <span class="ds-chip is-active">Status <span class="ds-tag ds-tag--active">2</span><i class="i" data-i="expand_more"></i><i class="i ds-chip__clear" data-i="close_small"></i></span>
      <button class="ds-btn ds-btn--subtle">Clear all</button>
    </div>
    <button class="ds-btn ds-btn--primary"><i class="i" data-i="add"></i>Add user</button>
  </div>
  <div class="ds-input"><i class="i" data-i="search"></i><span class="ph">Search</span></div>
</div>
```

## Sizes

```tree
Filter Bar   H, space-between, full width
├ Filters    H, gap 10: filter chips · Clear all (Subtle)
└ Action     Primary with icon add; Default size, Compact in settings
             or a view control: a period Segmented control (Compact)
             or a Toggle field
Search       Search field, Default, full width, on its own row 10 below
```

The same on both platforms:

- A filter chip: horizontal, padding 6/10, gap 6, radius 5, 33 high.
- Idle chip: `background/input`, 1 px `border/default`; label `Body` `text/secondary`.
- Active chip: `background/accent-subtle`, no border; label `Body strong` `text/information`; the value as an active Tag.
