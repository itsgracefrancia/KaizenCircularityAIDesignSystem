---
lead: A code or category, upper case and grey. An active Tag shows a filter's value or count.
---
# Examples

## Default

Codes and categories: roles, types, groups.

```example Default
<span class="ds-tag">Admin</span>
<span class="ds-tag">Manager</span>
<span class="ds-tag">Viewer</span>
```

## Active

Filter values and counts, inside an active filter chip or beside a list group's title.

```example Active
<span class="ds-tag ds-tag--active">2</span>
<span class="ds-tag ds-tag--active">Admin</span>
```

## Several tags

Several tags sit 5 apart.

```example Several tags
<span class="ds-tags"><span class="ds-tag">Admin</span><span class="ds-tag">Billing</span><span class="ds-tag">Reports</span></span>
```

# Specs

| Part | Value |
|---|---|
| Height | 20 |
| Padding | 2/6 |
| Radius | 5 |
| Fill | `surface/tag` |
| Text style | `tag/default` (Regular 11, upper case, +4 %) |
| Active fill | `accent/primary-soft` |
| Active text | `accent/primary-deep` |
| Gap between tags | 5 (`space/inline-gap`) |

:::caution Not set yet
The default label colour. The examples use `text/primary`.
:::

# Usage

## Usage

- A Tag shows a code or category, upper case and grey.
- An active Tag shows a filter's value or count: in an active filter chip, or beside a list group's title when it has active filters.
- Type the words in sentence case and let the text style set upper case.

## Tag or Status Tag

A category is a Tag; a state, with a coloured dot, is a [Status Tag](#/components/status-tag).

:::do
<span class="ds-tag">Admin</span><span class="ds-status ds-status--complete">Complete</span>
---
Use a Tag for the category and a Status Tag for the state.
:::
:::dont
<span class="ds-status ds-status--neutral">Admin</span><span class="ds-tag">Complete</span>
---
Don't swap them: a category has no dot, and a state isn't grey.
:::

## Related

- [Status Tag](#/components/status-tag)
- [Filter bar and search](#/patterns/filter-bar)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a category as an upper-case Tag |
