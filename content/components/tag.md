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

## Anatomy

```tree
Tag     20 high, padding 2/6, radius 5; hugs its label
        background/chip; Active: background/accent-soft
Label   tag/default (Regular 11, upper case, +4 %)
        text/primary; Active: text/information
```

Several tags sit 5 apart (`space/inline-gap`).

## Properties

| Property | Values |
|---|---|
| Active | False (default), True |
| Label | The code or category |

# Usage

## Usage

- A Tag shows a code or category, upper case and grey.
- An active Tag shows a filter's value or count: in an active filter chip, or beside a list group's title when it has active filters.
- Type the words in sentence case and let the text style set upper case.

## Tag or Lozenge

A category is a Tag; a state, with a coloured dot, is a [Lozenge](#/components/lozenge).

:::do
<span class="ds-tag">Admin</span><span class="ds-lozenge ds-lozenge--success">Complete</span>
---
Use a Tag for the category and a Lozenge for the state.
:::
:::dont
<span class="ds-lozenge ds-lozenge--neutral">Admin</span><span class="ds-tag">Complete</span>
---
Don't swap them: a category has no dot, and a state isn't grey.
:::

## Accessibility

- **Screen reader:** type the label in sentence case and let the style set upper case, so it's read as a word rather than spelled out. An active Tag that holds only a number needs words, such as "2 filters".
- **Contrast:** a default Tag is 15.7:1 in light mode and 11:1 in dark. Known issue: an active Tag is 4.49:1 in light mode and 4.3:1 on a card in dark, just under 4.5:1.

## Related

- [Lozenge](#/components/lozenge)
- [Filter bar and search](#/patterns/filter-bar)
- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: anatomy, Properties and Accessibility. The label is `text/primary`, as in the library (it was marked not set) |
| 3 Dec 2026 | First version |
| 3 Dec 2026 | The card table shows a category as an upper-case Tag |
