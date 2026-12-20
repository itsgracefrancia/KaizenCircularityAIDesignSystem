---
lead: Shows where a page sits in the hierarchy, with links back up it, above the page title.
---
# Examples

## Default

```example Breadcrumbs
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Home</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Projects</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Q3 launch</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Tasks</span></div>
```

## Hover

A link and the ellipsis underline on hover.

```example Hover
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Home</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item is-hover">Projects</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Q3 launch</span></div>
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Home</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item is-hover">…</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Edit task</span></div>
```

## Collapsed

Past 8 items, the middle collapses to an ellipsis. Selecting it shows the hidden items.

```example Collapsed
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Home</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">…</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Edit task</span></div>
```

## Above a page title

```example With a title
<div style="display:flex;flex-direction:column;gap:10px"><div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Projects</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Q3 launch</span></div><div style="font:600 16px/1.2 var(--font);color:var(--text-primary)">Tasks</div></div>
```

# Specs

| Part | Value |
|---|---|
| Text | `Body`, `text/secondary` |
| Link | Underlined on hover |
| Separator | `/` in `text/tertiary`, 6 on each side |
| Current page | Last, in the same `text/secondary`; not a link, with no separator after it |
| Collapsing | Past 8 items, the first and the last stay and the middle becomes an ellipsis |
| Wrapping | Wraps to a second line when it doesn't fit |
| Place | The top left of the page, 10 above the page title |

## Properties

| Part | Property | Values |
|---|---|---|
| Breadcrumbs | Collapsed | False (default), True |
| Breadcrumbs item | Type | Link (default), Current, Ellipsis |
| | State | Default (default), Hover |
| | Label | The page title |
| | Show separator | True (default), False |

# Usage

:::decision 4 Dec 2026
Breadcrumbs sit above the page title at the top left: links in secondary text with / between them, the current page last. Past 8 items the middle collapses to an ellipsis.
:::

## Usage

- Use them on pages two or more levels deep. Top-level pages don't need them.
- They add to the navigation; they don't replace it.
- Each item is that page's title.
- The steps of a flow are a [Progress tracker](#/components/progress-tracker), not breadcrumbs.

:::do
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Projects</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Q3 launch</span></div>
---
Name each level by its page title.
:::
:::dont
<div class="ds-breadcrumbs"><span class="ds-breadcrumbs__item">Details</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Review</span><span class="ds-breadcrumbs__sep">/</span><span class="ds-breadcrumbs__item">Confirm</span></div>
---
Don't show the steps of a flow as breadcrumbs.
:::

## Accessibility

- **Screen reader:** a `nav` named "Breadcrumbs", holding an ordered list. The current page has `aria-current="page"`; the separators are hidden from screen readers. The ellipsis is a button, such as "Show 4 more pages".
- **Keyboard:** the links and the ellipsis are in the tab order.
- **Contrast:** items are 4.9:1 in light mode and 9.7:1 in dark. The separators are decorative.

## Content guidelines

- Use the page titles as they are, without abbreviations.

## Related

- [Link](#/components/link)
- [Page templates](#/patterns/page-templates)
- [Progress tracker](#/components/progress-tracker)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | The separator is 6 from each side, on the even scale (the page said 5; the examples already drew 6) |
| 4 Dec 2026 | Full page: hover, Properties and Accessibility |
| 4 Dec 2026 | First version |
