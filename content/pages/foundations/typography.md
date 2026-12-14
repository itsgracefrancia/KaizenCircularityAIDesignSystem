---
title: Typography
lead: One font family and one set of text styles for the tablet and the desktop. Each style has a tablet size and a desktop size.
---
## Rules

- One set of text styles for every platform. Only size differs: each style has a tablet size and a desktop size, each with its own line height, and the screen's platform picks it. Weight, letter spacing and case are the same on both. {{decision:14 Dec 2026}}
- One style per role, even where two roles look the same on one platform. {{decision:14 Dec 2026}}
- A desktop size is never smaller than the tablet's. {{decision:14 Dec 2026}}
- A style's case is the same on both platforms. Field labels, read-only labels and badges are in sentence case, as typed. {{decision:14 Dec 2026}}
- TV boards have three styles of their own: TV label, TV value and TV hero. They are only for TV boards and have the same size on every platform. {{decision:14 Dec 2026}}
- **Type the words in sentence case** and let the style set upper case. Don't override case, weight or size on a styled text; pick the style that already has it.
- A label on an input uses Field label; section and group headers use Section title. {{decision:13 Oct 2026}}
- Line heights are fixed. On the tablet they are the heights the font's default line height gave (12 → 17, 13 → 19, 16 → 23), so tablet layouts don't move.

## Text styles

:::platform Tablet and desktop
**Source Sans 3** (Regular, Medium, SemiBold). Each value reads weight, size/line height in px, then case and letter spacing.
:::

{{type-styles}}

:::caution One platform only so far
Glance name, Glance value, Reading and Value have no tablet use yet; their tablet values are the desktop's. Timer has no desktop use yet; its desktop value is the tablet's.
:::

## Renamed on 14 Dec 2026

The tablet's text styles took new names when the tablet and desktop styles became one set. Where an old style now splits by role, each role is listed.

| Old name | New name |
|---|---|
| `display` | Timer |
| `heading/h1` | Title; Key value for the KPI graph value and the Code field's digits |
| `heading/h2` | Heading; Panel title for side panel titles |
| `heading/h3` | Subheading |
| `body/default` | Body |
| `body/strong` | Body strong |
| `body/large` | Body large |
| `body/small` | Label |
| `body/strikethrough` | Body strikethrough |
| `body/underline` | Body underline |
| `label/header` | Section title |
| `label/default` | Field label, now in sentence case |
| `label/subtle` | Read-only label, now in sentence case |
| `label/tab` | Body (the same values) |
| `overline/default` | Label caps |
| `overline/subtle` | Label caps (the same values) |
| `overline/strong` | Label caps strong |
| `overline/element` | Symbol |
| `tag/default` | Tag; Badge for Badge values, now in sentence case |
| `tag/active` | Tag strong |
| `avatar` | Initials |
