---
lead: Moves through the pages of a list table. It sits 10 below the table and runs its full width.
---
# Examples

## Pagination

A page in the middle: the current page is selected, and an ellipsis comes before the last page.

```example Pagination {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">Rows per page <span class="ds-select">15<i class="i" data-i="expand_more"></i></span> 16–30 of 380 rows</div>
  <div class="ds-pagination__right">
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button></span>
    <span class="ds-pagination__group"><span class="ds-page-btn">1</span><span class="ds-page-btn is-current">2</span><span class="ds-page-btn">3</span><span class="ds-page-btn" aria-hidden="true">…</span><span class="ds-page-btn">26</span></span>
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button></span>
  </div>
</div>
```

## On the first page

First and Previous are disabled.

```example First page {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">Rows per page <span class="ds-select">15<i class="i" data-i="expand_more"></i></span> 1–15 of 380 rows</div>
  <div class="ds-pagination__right">
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button></span>
    <span class="ds-pagination__group"><span class="ds-page-btn is-current">1</span><span class="ds-page-btn">2</span><span class="ds-page-btn">3</span><span class="ds-page-btn" aria-hidden="true">…</span><span class="ds-page-btn">26</span></span>
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button></span>
  </div>
</div>
```

## On the last page

Next and Last are disabled.

```example Last page {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">Rows per page <span class="ds-select">15<i class="i" data-i="expand_more"></i></span> 376–380 of 380 rows</div>
  <div class="ds-pagination__right">
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button></span>
    <span class="ds-pagination__group"><span class="ds-page-btn">1</span><span class="ds-page-btn">2</span><span class="ds-page-btn">3</span><span class="ds-page-btn" aria-hidden="true">…</span><span class="ds-page-btn is-current">26</span></span>
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Next page"><i class="i" data-i="chevron_right"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button></span>
  </div>
</div>
```

## A short table

Without the ellipsis, for tables with a few pages.

```example Short table {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">Rows per page <span class="ds-select">15<i class="i" data-i="expand_more"></i></span> 1–15 of 42 users</div>
  <div class="ds-pagination__right">
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button></span>
    <span class="ds-pagination__group"><span class="ds-page-btn is-current">1</span><span class="ds-page-btn">2</span><span class="ds-page-btn">3</span></span>
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button></span>
  </div>
</div>
```

## Without rows per page

```example Without rows per page {block}
<div class="ds-pagination">
  <div class="ds-pagination__left">1–15 of 42 users</div>
  <div class="ds-pagination__right">
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="First page"><i class="i" data-i="keyboard_double_arrow_left"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" disabled aria-label="Previous page"><i class="i" data-i="chevron_left"></i></button></span>
    <span class="ds-pagination__group"><span class="ds-page-btn is-current">1</span><span class="ds-page-btn">2</span><span class="ds-page-btn">3</span></span>
    <span class="ds-pagination__group"><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Next page"><i class="i" data-i="chevron_right"></i></button><button class="ds-btn ds-btn--icon ds-btn--compact" aria-label="Last page"><i class="i" data-i="keyboard_double_arrow_right"></i></button></span>
  </div>
</div>
```

## Page buttons

A page number, and the current page, selected.

```example Page buttons
<span class="ds-page-btn">1</span><span class="ds-page-btn is-current">2</span><span class="ds-page-btn">10</span>
```

# Specs

| Part | Value |
|---|---|
| Width | Fills the table's width |
| Height | 31 on both platforms |
| Distance from the table | 10 |
| Left | “Rows per page” and a Compact Select, then the range; `Body`, `text/secondary`, 10 apart |
| Right | First and Previous, the page numbers, Next and Last: three groups 10 apart, 6 apart inside each |
| Arrows | Icon-only Default buttons, Compact |
| Page button | 31 high, at least 31 wide; `Body`, `text/secondary` |
| Current page | Page button, Selected: `background/control-raised`, 1 px `border/tab-selected`, `Body strong`, `text/primary`, radius 5 |
| Ellipsis | “…”, 31 wide, before the last page |

## Properties

| Part | Property | Values |
|---|---|---|
| Pagination | Range | The rows on view and the total: “16–30 of 380 rows” |
| | Show rows per page | True (default), False |
| | Show ellipsis | True (default), False; off for short tables, which also hides the last page |
| Page button | Label | The page number |
| | State | Default (default), Selected |

# Usage

## Usage

- Put Pagination under list tables, 10 below.
- On the first page, disable First and Previous; on the last page, disable Next and Last.

## Accessibility

- **Screen reader:** a `nav` named "Pagination". Name the page buttons "Page 3", and mark the current one `aria-current="page"`. The arrows are named First page, Previous page, Next page and Last page. Announce the new range after a change.
- **Keyboard:** every control is in the tab order; disabled arrows are skipped.
- **Contrast:** page numbers and the range are 4.9:1 in light mode and 9.7:1 in dark; the current page is 17.2:1 and 12.3:1.

## Related

- [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Desktop values: 31 high on both platforms, page buttons included; the text follows its styles |
| 18 Dec 2026 | Gap on the even scale: the buttons inside each group are 6 apart (were 5) |
| 4 Dec 2026 | Full page: the middle, first and last pages, a short table, without rows per page, page buttons, Properties and Accessibility. Page numbers are `text/secondary`, and the back arrows, the page numbers and the forward arrows sit in three groups 10 apart, as in the library |
| 3 Dec 2026 | First version |
