---
lead: What a page, table, list or panel shows when it has nothing to show.
---
# Examples

## Wide

For pages and tables. Every part except the title is optional.

```example Wide {block}
<div class="ds-empty"><i class="i" data-i="description"></i><div class="ds-empty__text"><div class="ds-empty__title">No tasks yet</div><div class="ds-empty__desc">Tasks you create show here.</div></div><div class="ds-empty__actions"><span class="ds-btn ds-btn--primary">Create task</span><span class="ds-btn">Import tasks</span></div></div>
```

## Narrow

For panels and menus.

```example Narrow {block}
<div class="ds-empty ds-empty--narrow"><div class="ds-empty__text"><div class="ds-empty__title">No comments</div><div class="ds-empty__desc">Comments on this task show here.</div></div></div>
```

## In a table

Inside the card, under the header band, so the columns stay in view.

```example No results {block}
<div class="ds-table">
  <div class="ds-row ds-row--head"><span class="ds-cell" style="flex:2">Task</span><span class="ds-cell" style="flex:1">Owner</span><span class="ds-cell" style="flex:1">Due</span></div>
  <div class="ds-empty"><i class="i" data-i="search"></i><div class="ds-empty__text"><div class="ds-empty__title">No tasks match</div><div class="ds-empty__desc">Try another search, or clear the filters.</div></div><div class="ds-empty__actions"><span class="ds-btn">Clear filters</span></div></div>
</div>
```

## Title only

Only the title is required.

```example Title only {block}
<div class="ds-empty ds-empty--narrow"><div class="ds-empty__text"><div class="ds-empty__title">No comments yet</div></div></div>
```

# Specs

| Part | Value |
|---|---|
| Width | Wide 464; Narrow 304. Centred in its area |
| Padding | 40/0 |
| Gap | 16 between image, text and actions; 6 between title and description |
| Image | A Large icon, 24, `icon/default`, until illustrations exist |
| Title | `Heading`, `text/primary`, centred |
| Description | `Body`, `text/secondary`, centred |
| Actions | A Primary button, then a Default button, 10 apart |

## Properties

| Property | Values |
|---|---|
| Width | Wide (default), Narrow |
| Title | Required: "No tasks yet" by default |
| Description, Show description | Shown by default |
| Image, Show image | `description` by default; shown |
| Show primary action, Show default action | Shown by default |
| Show actions | Shown by default. Off hides both buttons and the space they take |

# Usage

:::decision 4 Dec 2026
Empty state has a required title and an optional description, Primary and Default actions and an image. Wide for pages and tables, Narrow for panels and menus. In a table it sits inside the card, under the header band.
:::

## Usage

- **Nothing yet:** say what will show here, and offer the action that adds the first item.
- **No results:** say that nothing matches, and offer to clear the search or filters.
- Keep a table's header band in view, with the empty state under it.
- Don't leave an area blank, and don't show only “No data”.

:::do
<div class="ds-empty ds-empty--narrow" style="padding:16px 0"><div class="ds-empty__text"><div class="ds-empty__title">No tasks match</div><div class="ds-empty__desc">Try another search, or clear the filters.</div></div></div>
---
Say what's missing and what to do next.
:::
:::dont
<div class="ds-empty ds-empty--narrow" style="padding:16px 0"><div class="ds-empty__text"><div class="ds-empty__desc">No data</div></div></div>
---
Don't show a bare “No data”.
:::

## Accessibility

- **Screen reader:** the image is decorative. When a search or filter empties a list, announce the title through a live region (`role="status"`), such as "No tasks match".
- **Keyboard:** the actions are buttons in the tab order.
- **Contrast:** the title and description meet 4.5:1.

## Content guidelines

- The title says what's missing, in plain words: “No tasks yet”, “No tasks match”.
- The description says why, or what to do next, in one sentence.
- Actions are verbs: Create task, Clear filters.

## Related

- [Tables](#/patterns/tables)
- [Filter bar and search](#/patterns/filter-bar)
- [Button](#/components/button)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | A Show actions property: off hides both buttons and the space they take |
| 18 Dec 2026 | Gaps on the even scale: 16 between image, text and actions (was 15), 6 between title and description (was 5) |
| 4 Dec 2026 | Full page: title only, Properties and Accessibility |
| 4 Dec 2026 | First version |
