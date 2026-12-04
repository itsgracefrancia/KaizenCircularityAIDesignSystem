---
title: Typography
lead: One font family and a small set of text styles. Pick the style that already has the case, weight and size you need.
---
## Rules

- Each platform has one font family and a small set of text styles. Sizes are per platform.
- **Type the words in sentence case** and let the style set upper case. Don't override case, weight or size on a styled text; pick the style that already has it.
- A label on an input uses the field-label style (`label/default`); section and group headers use the section-header style (`label/header`). {{decision:13 Oct 2026}}

## Text styles

:::platform Tablet values
**Source Sans 3** (Regular, Medium, SemiBold, Bold). Every style uses the font's default line height.
:::

{{type-styles}}

## Roles

| Role | Tablet style | Used for |
|---|---|---|
| Heading 1 | `heading/h1` | A KPI value on a graph card |
| Heading 2 | `heading/h2` | Page title chip, Context selector, dialog and Panel titles, Empty state titles, KPI tile value, Loading title |
| Heading 3 | `heading/h3` | List-panel and list-group titles, section message titles, the calendar's month |
| Body | `body/default` | Body text, table cells, row labels, menu rows, nav items, input values, descriptions |
| Body strong | `body/strong` | Buttons, the selected nav item, active filter labels, toggle-row labels, Flag titles, emphasised values |
| Body large, body small | `body/large`, `body/small` | A KPI unit; counts beside group titles and calendar weekdays |
| Struck, underlined | `body/strikethrough`, `body/underline` | A replaced value; a grey text link |
| Section header | `label/header` (upper case) | Section titles; KPI labels |
| Field label | `label/default` (upper case) | The label above an input |
| Summary label | `label/subtle` (upper case) | Summary header labels |
| Overline | `overline/default` (upper case, small) | Table column headers; group labels in nav and menus |
| Overline strong | `overline/strong` | The recap label (“You're adding”) |
| Code header | `overline/element` (keeps its case) | Column headers that must keep their own case, such as symbols and codes |
| Tag | `tag/default` (upper case) | Tag labels; Badge values |
| Divider text, avatar | `label/tab`, `avatar` | “or” in a divider; avatar initials |

:::caution Not used yet
`display`, `overline/subtle` (the same spec as `overline/default`) and `tag/active` have no use yet.
:::
