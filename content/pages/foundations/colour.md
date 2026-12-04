---
title: Colour
lead: Colour comes from one set of tokens with a light and a dark mode. Every colour is a token, picked by its role.
---
## Rules

- Pick a token by its role, not its hex. Many tokens share a value in one mode and differ in the other. Each token's use says where it goes.
- Light and dark are two modes of one set of colour tokens. The theme sets the mode.
- Every fill, stroke and effect colour is a token. No raw hex. {{decision:16 Oct 2026}}
- Dark mode uses neutral greys: on the tablet, a #191919 page with #2a2a2a cards, #202020 bars and #282828 inputs. {{decision:9 and 13 Oct 2026}}
- Brand artwork (the logo, flags, QR codes) keeps the same value in every mode, on purpose.

## Roles

| Group | Roles |
|---|---|
| `surface/` | page (behind everything); header (app bar, dialog and panel header bands); navigation and navigation-selected; overlay and overlay-form (dialogs, panels, menus); footer (dialog and panel footer bands); card, card-nested, card-unselected; table-header and row; toolbar; input, input-unit, input-disabled; button; control, control-raised, control-selected; menu-selected and menu-hover (menu rows); hover (floating action panel); tab-strip and tab-selected; stepper; tag; badge; skeleton and skeleton-subtle (loading placeholders); sunken; rule (1 px rules); disabled and disabled-row (inactive tables); inverse (tooltips); avatar; scrim |
| `text/` | primary (body, values, titles, labels); secondary (table headers, descriptions, secondary lines); tertiary (group labels, counts); placeholder; disabled; on-color; on-inverse; navigation-selected; control; destructive |
| `icon/` | default: every icon |
| `border/` | default (cards, tables, rows, inputs, buttons, dialogs, bars); subtle (settings-row dividers); divider; control; tab-selected; focus and error (2 px on an input); input-disabled |
| `accent/` | primary (primary actions, links, progress, selected marks); primary-deep (text on accent tints); primary-surface (active filter chip); primary-soft (active Tag); neutral (target lines) |
| `status/` | complete, warning, error, info, neutral |
| `data/` | predicted, optimized, out-of-spec (and its border) |
| `chart/` | category-1 to 4; area fades |
| Component colours | Button gradients (primary, secondary, inverse), toggle track, radio dot, scrollbar thumb, shadows |

## Accent

{{tokens group="Accent"}}

## Status

Each status has four tones: a solid mark, a darker text tone, a translucent surface (15–25 %) and a 43 % border. Lozenges and section messages are built from them.

| Meaning | Lozenge |
|---|---|
| Done, healthy, on | {{lozenge:success|Success}} |
| In progress | {{lozenge:information|Information}} |
| Needs attention | {{lozenge:warning|Warning}} |
| Failed, blocked | {{lozenge:danger|Danger}} |
| Off, inactive | {{lozenge:neutral|Neutral}} |

{{tokens group="Status"}}

## Data and charts

- **Data:** predicted values are cyan ({{token:data/predicted}}), optimized values violet ({{token:data/optimized}}), out of spec red ({{token:data/out-of-spec}}).
- **Charts:** categories take `chart/category-1` to `4` in order. On target {{token:accent/primary}}; below target {{token:status/warning}}; the target line dashed {{token:accent/neutral}}. Areas fade 50 → 38 → 0 %.
- Slot 3 has the same value as `data/optimized`: never both in one chart.
- **Legend:** only with a graph. A colour key under a table counts as a legend. {{decision:3 Dec 2026}}

{{tokens group="Data and charts"}}

## All colour tokens

Surfaces, text, borders, component colours and the logo are on [All tokens](#/foundations/tokens).
