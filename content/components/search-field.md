---
lead: Searches a list or a table. A Clear button appears once there's text.
---
# Examples

## Placeholder

```example Placeholder
<span class="ds-input" style="width:280px"><i class="i" data-i="search"></i><span class="ph">Search</span></span>
```

## Filled

```example Filled
<span class="ds-input" style="width:280px"><i class="i" data-i="search"></i>Lastname<i class="i ds-input__after ds-input__clear" data-i="cancel" role="button" aria-label="Clear search"></i></span>
```

## Focused

While typing.

```example Focused
<span class="ds-input is-focused" style="width:280px"><i class="i" data-i="search"></i>Lastn<i class="i ds-input__after ds-input__clear" data-i="cancel" role="button" aria-label="Clear search"></i></span>
```

## Disabled

```example Disabled
<span class="ds-input is-disabled" style="width:280px"><i class="i" data-i="search"></i>Search</span>
```

## Compact

31 high, in toolbars and tables.

```example Compact
<span class="ds-input ds-input--compact" style="width:240px"><i class="i" data-i="search"></i><span class="ph">Search</span></span>
<span class="ds-input ds-input--compact" style="width:240px"><i class="i" data-i="search"></i>Lastname<i class="i ds-input__after ds-input__clear" data-i="cancel" role="button" aria-label="Clear search"></i></span>
```

## With a label

The label is off by default. Turn it on when the search sits in a form.

```example With a label
<label class="ds-field ds-field--wide"><span class="ds-field__label">Find a user</span><span class="ds-input"><i class="i" data-i="search"></i><span class="ph">Name or email</span></span></label>
```

## Under the filter bar

On its own row, 10 below the filter chips, at full width.

```example Under the filter bar {block}
<div class="ds-filterbar"><div class="ds-filterbar__chips"><span class="ds-chip is-active">Status: Active<i class="i" data-i="close_small"></i></span><span class="ds-chip">Role<i class="i" data-i="expand_more"></i></span></div></div>
<span class="ds-input ds-search" style="margin-top:10px"><i class="i" data-i="search"></i><span class="ph">Search</span></span>
```

# Specs

## Anatomy

```tree
Label row   optional (off by default), Field label
Field       39 high (Default): padding 0/16, gap 10
            31 high (Compact): padding 0/10, gap 6
            background/input, 1 px border/default, radius 5
  Icon      search, 19 (16 Compact), icon/default
  Text      Body; placeholder text/placeholder
  Clear     Filled and Focused only: cancel, 19 (16 Compact), icon/default
```

The library's field is 280 wide. It's 39 high (31 Compact) on both platforms, and the text follows Body (12/17 on the tablet, 14/18 on the desktop). With its label on, add the Field label and 6: 64 and 56 high on the tablet, 63 and 55 on the desktop.

## States

| State | Look |
|---|---|
| Placeholder | "Search" in `text/placeholder`; no Clear |
| Filled | The text in `text/primary`, with Clear |
| Focused | 2 px `border/focus`, with Clear |
| Disabled | `background/input-disabled`, `border/input-disabled`, `text/disabled`; no Clear |

There's no Invalid or Inactive state.

## Properties

| Property | Values |
|---|---|
| State | Placeholder (default), Filled, Focused, Disabled |
| Spacing | Default, Compact |
| Label, Show label | Off by default |
| Value | The placeholder or the typed text |
| Show clear | On; shows in Filled and Focused |

# Usage

## Usage

- Use the Search field to narrow a list or a table as people type. Results update as they type; there's no search button.
- Under a filter bar, put it on its own row at full width. See [Filter bar and search](#/patterns/filter-bar).
- Clear empties the field and shows every row again.
- When nothing matches, show an [Empty state](#/components/empty-state) whose action clears the search.

## Accessibility

- **Keyboard:** Tab moves to the field. Escape clears it. Clear is a button, reachable with Tab.
- **Screen reader:** use `role="searchbox"` or `type="search"`, named "Search" or by the visible label. Announce the number of results after a change, such as "12 results", in a live region. Name the Clear button "Clear search".
- **Contrast:** the text and icons meet the minimum. Known issues, light mode: the placeholder is 3.5:1 and the field's border 1.3:1.

## Content guidelines

- The placeholder is "Search", or says what can be searched: "Name or email".

## Related

- [Text field](#/components/text-field), [Empty state](#/components/empty-state)
- [Filter bar and search](#/patterns/filter-bar)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 39 high (31 Compact) on both platforms; the text follows Body. Property names in sentence case: Show label, Show clear |
| 14 Dec 2026 | Padding 0/16 (was 0/15); Compact 0/10, with a 6 gap and a 16 icon |
| 14 Dec 2026 | Text styles take the merged names; the field label is in sentence case, as typed (it was upper case) |
| 4 Dec 2026 | Full page: an example of each state, specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Search |
