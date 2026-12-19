---
lead: A filter above a table. Idle, or active with its value and a button to clear it.
---
# Examples

## States

### Idle

```example Idle
<span class="ds-chip" role="button" aria-haspopup="true" aria-expanded="false">Role<i class="i" data-i="expand_more"></i></span>
```

### Active, with a count

The value shows as an active [Tag](#/components/tag): a count when several values are picked.

```example Active with a count
<span class="ds-chip is-active">Status <span class="ds-tag ds-tag--active">2</span><i class="i" data-i="expand_more"></i><i class="i ds-chip__clear" data-i="close_small"></i></span>
```

### Active, with a value

The value itself when one is picked.

```example Active with a value
<span class="ds-chip is-active">Warehouse <span class="ds-tag ds-tag--active">Warehouse 01</span><i class="i" data-i="expand_more"></i><i class="i ds-chip__clear" data-i="close_small"></i></span>
```

## In the filter bar

Chips and Clear all at the left, the add action at the right, and the search field on its own row below.

```example In the filter bar {block}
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

## With its menu

A chip opens its options in a [Dropdown menu](#/components/dropdown-menu): Checkbox items for several values.

```example With its menu
<span class="ds-anchor"><span class="ds-chip is-active" style="align-self:flex-start">Status <span class="ds-tag ds-tag--active">2</span><i class="i" data-i="expand_more"></i><i class="i ds-chip__clear" data-i="close_small"></i></span>
<span class="ds-menu" style="width:200px"><span class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Enabled</span><span class="ds-menu__row ds-menu__row--control"><span class="ds-cb is-on"><i class="i" data-i="check"></i></span>Pending</span><span class="ds-menu__row ds-menu__row--control"><span class="ds-cb"></span>Disabled</span></span></span>
```

# Specs

| Part | Value |
|---|---|
| Size | 33 high on both platforms; hugs its content, so it's a little wider on the desktop, where the text is larger |
| Padding | 6/10; gap 6 |
| Radius | 5 |
| Idle | `background/input`, 1 px `border/default`; label `Body`, `text/secondary`; `expand_more` (Small 16, `icon/default`) |
| Active | `background/accent-subtle`, no border; label `Body strong`, `text/information`; the value as an active Tag; `expand_more` in `text/information`; `close_small` (Small 16, `icon/default`) to clear it |

## Properties

| Property | Values |
|---|---|
| State | Idle (default), Active |
| Label | What the chip filters |

# Usage

## Usage

- Filter chips sit in the [filter bar](#/patterns/filter-bar) above a table, beside Clear all.
- A chip opens its options in a [Dropdown menu](#/components/dropdown-menu): Checkbox items for several values, a search field when the list is long, and a Clear footer.
- An active chip shows its value as a count or the value, and `close_small` clears it.
- When the filters match nothing, the table shows an [Empty state](#/components/empty-state) whose action clears them.

## Accessibility

- **Keyboard:** the chip is a button that opens its menu; `close_small` is a separate button that clears the filter.
- **Screen reader:** give the chip `aria-haspopup` and `aria-expanded`, and a name that includes its value, such as “Status, 2 selected”. Name the clear button “Clear Status”.
- **Contrast:** the idle label is 4.9:1 in light mode and 8.1:1 in dark; the active label is 5.7:1 and 6.2:1; the icons meet 3:1. Known issues: the idle chip's border is 1.3:1 in light mode and 1.5:1 in dark, under the 3:1 controls need; the active value Tag's text is 4.3:1 in light mode and 4.0:1 in dark.

## Related

- [Filter bar and search](#/patterns/filter-bar)
- [Dropdown menu](#/components/dropdown-menu)
- [Tag](#/components/tag)
- [Table](#/components/table)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 33 high on both platforms; the text follows its styles |
| 18 Dec 2026 | Padding and gap on the even scale: 6/10 and 6 (were 6/9 and 5) |
| 14 Dec 2026 | Icons are Small 16 (they were Default 19), like every icon inside a lozenge or chip |
| 4 Dec 2026 | First version: Idle and Active. On an active chip, `close_small` is `icon/default` |
