---
lead: Moves through the pages of a list table. It sits 10 below the table and runs its full width.
---
# Examples

## Pagination

```example Pagination {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">Rows per page <span class="ds-select">15<i class="i" data-i="expand_more"></i></span> 1–15 of 42 users</div>
  <div class="ds-pagination__right">
    <button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button>
    <button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button>
    <span class="ds-page-btn is-current">1</span><span class="ds-page-btn">2</span><span class="ds-page-btn">3</span>
    <button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button>
    <button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button>
  </div>
</div>
```

# Specs

| Part | Value |
|---|---|
| Width | Fills the table's width |
| Height | 31 |
| Distance from the table | 10 |
| Left | “Rows per page”, a compact Select and the range (`body/default`, `text/secondary`) |
| Right | First and Previous (icon buttons: Default appearance, Compact spacing), the page numbers, Next and Last |
| Current page | Page button, Selected: `surface/tab-selected`, `border/tab-selected`, `body/strong` |

# Usage

## Usage

- Put Pagination under list tables, 10 below.
- On the first page, disable First and Previous; on the last page, disable Next and Last.

## Related

- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 3 Dec 2026 | First version |
