---
title: Colour
lead: Colour comes from one set of tokens for the tablet and the desktop, with a light and a dark mode. Every colour is a token, named for what it colours and then for what it means.
---
## Rules

- One set of colour tokens for every platform. Light and dark are its two modes; the theme sets the mode. {{decision:14 Dec 2026}}
- A token's name says what it colours, then what it means: `background/danger-subtle`, `text/success`, `icon/warning`, `border/information`. Pick a token by its name, not by its hex. {{decision:14 Dec 2026}}
- Tokens with the same value in both modes are one token. Each token's use says where it goes. {{decision:14 Dec 2026}}
- Every fill, stroke and effect colour is a token. No raw hex. {{decision:16 Oct 2026}}
- Dark mode uses neutral greys: a #191919 page with #222222 cards, #1d1d1d bars, #212121 inputs and #131313 recessed boxes. {{decision:23 Dec 2026}}
- Brand artwork (the logo, flags, QR codes) keeps the same value in every mode, on purpose.

## Groups

| Group | What it colours |
|---|---|
| `background/` | Fills: the page; panels (the app bar, the navigation drawer, dialogs, side panels, menus); cards; table header and footer bands; inputs; chips; controls; hover and selected rows; disabled areas; something out of service (`unavailable`); tooltips (`inverse`); the dim behind dialogs (`scrim`). Each meaning's subtle tint and bold fill, the accent, and tracks. Toggle, radio and scrollbar parts |
| `text/` | Text: primary, secondary, tertiary, placeholder, disabled; on bold fills (`on-bold`) and on inverse surfaces (`inverse`); selected and control labels; links and their icons (`accent`); each meaning's text |
| `icon/` | Icons and marks such as dots, markers and swatches: default, primary, on bold fills, and each meaning's mark |
| `border/` | Strokes: default, subtle, divider, control, focus, invalid, the selected tab, the accent, and each meaning's 43 % tone border |
| `chart/` | Data: categories 1 to 12, predicted values, target lines, below plan, far below, delays, and the shading of hours and of the past |
| `button/` | The top and bottom of each button gradient: primary, default, inverse and danger |
| `shadow/`, `logo/` | The colours of the elevation styles; the logo |

## Meanings

Each meaning has a text colour, an icon colour for marks, a subtle tint at 15 %, a bold fill and a 43 % border. On its own tint, each meaning's text meets 4.5:1 in both modes. {{decision:14 Dec 2026}}

| Meaning | When | Lozenge |
|---|---|---|
| Success | Done, healthy, on | {{lozenge:success|Success}} |
| Information | In progress | {{lozenge:information|Information}} |
| Warning | Needs attention | {{lozenge:warning|Warning}} |
| Danger | Failed, blocked | {{lozenge:danger|Danger}} |
| Neutral | Off, inactive | {{lozenge:neutral|Neutral}} |
| Low | Below its range | — |
| AI | Suggested by the system | — |

- Low has its own blue, apart from Information's: a value below its range isn't the same as work in progress. {{decision:29 Dec 2026}}
- Bold fills carry white text, or `text/inverse` where the fill turns light in dark mode (Success and Warning).
- Danger bold is #e0202a in both modes, 4.8:1 with white, for every filled red that carries text or an icon. Red marks with nothing on them use the brighter `icon/danger`. {{decision:14 Dec 2026}}
- **Bold or tint.** A bold fill is for a state that needs action now, such as a live reading that's off target (a level or a temperature). Anything else keeps its tint, even off target: behind schedule or plan, a missed target in a summary or a past period. This holds for every bold: [Lozenge](#/components/lozenge), [Badge](#/components/badge) and [Metric value](#/components/metric-value). {{decision:15 Dec 2026}}
- Known issue: white on the Information bold blue (the accent) is 3.5:1 in light mode and 3.2:1 in dark.

{{tokens group="Status, accent and AI"}}

## Charts

- Categories take `chart/category-1` to `12` in order. Slot 3 has the same value as `icon/ai`: never both in one chart.
- On target {{token:chart/category-1}}; below target {{token:chart/below-plan}}; far below {{token:chart/far-below}}; the target line dashed {{token:chart/target}}. Areas fade 50 → 38 → 0 %.
- Predicted values are cyan ({{token:chart/predicted}}), optimized values violet ({{token:icon/ai}}), out of spec red ({{token:icon/danger}}).
- Every category reaches 3:1 against a card in both modes: slots 5, 7, 9, 10 and 11 have a darker light value, and slot 12 a lighter dark value. In light mode, slots 1 and 5 (blues) and 8 and 10 (greys) are close, so name the parts on the chart or in its legend.
- **Legend:** only with a graph. A colour key under a table counts as a legend. {{decision:3 Dec 2026}}

{{tokens group="Charts"}}

## All colour tokens

Every token, with the old names it replaces, is on [All tokens](#/foundations/tokens).
