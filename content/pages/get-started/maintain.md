---
title: Maintain this site
lead: This site is the source of truth for the design system. Here's where the content lives, how to change it and how it gets published.
---
:::caution This repository is public
No client names, client screens or client data, and no links to design files or their ids. Use invented sample data.
:::

## Where things live

| Path | What it holds | Edit it when |
|---|---|---|
| `content/site.json` | Site name, version, sections and the navigation: every page's path, label, group and phase | You add, rename, move or retire a page |
| `content/components.json` | The component catalogue: name, group, phase, variants and properties, one-line use | You add a component or change its variants |
| `content/components/*.md` | Full docs for a component, in four sections: `# Examples`, `# Specs`, `# Usage`, `# Changelog` | You document a component |
| `content/pages/**/*.md` | Every other page | You write or change guidance |
| `content/tokens/*.json` | Colour (light and dark), spacing, type, radius, elevation, icons | A value changes |
| `assets/site.css`, `assets/site.js` | The site's styles and renderer | Rarely |
| `assets/logo.svg`, `assets/favicon.svg`, `assets/favicon-32.png` | The logo, and the copies of its mark that browsers show in the tab | The logo changes |

The site's own colours come from `content/tokens/colour.json`, so a token change shows up on the site too.

## Change the system

1. Change the rule or value here first. Designs and code follow this site.
2. Record a decision with a `:::decision <date>` note on the page it changes and a line in the [Decisions log](#/whats-new).

## Edit a page

1. Open the page on the site and choose **Edit this page** at the bottom. GitHub opens the file in its editor.
2. Make the change and commit it to `main`. GitHub Pages publishes it, usually within a minute.

## Add a page

1. Write `content/pages/<section>/<name>.md`. Start it with front matter:

~~~code
---
title: Choice rows
lead: One sentence that says what the page is for.
---
~~~

2. Add it to its section in `content/site.json`:

~~~code
{ "path": "patterns/choice-rows", "label": "Choice rows", "group": "Layout",
  "file": "pages/patterns/choice-rows.md", "blurb": "Full-width Radio cards." }
~~~

3. Until it's written, give it `"status": "planned"` and no `file`. It shows greyed out, and links to it stay unlinked.

## Add or document a component

1. Add it to `content/components.json` with its group, variants and properties, and one-line use. That's enough for a Draft page with a Specs tab.
2. To document it, write `content/components/<slug>.md` and add `"doc": "components/<slug>.md"` to its entry. The file has front matter and up to four sections:

~~~code
---
lead: One sentence. Leave it out to use the catalogue's line.
---
# Examples
## Types
```example Primary
<button class="ds-btn ds-btn--primary">Save</button>
```
# Specs
# Usage
# Changelog
~~~

## Change a token

Edit its entry in `content/tokens/colour.json` (or `spacing.json`, `type.json`, `radius.json`, `elevation.json`, `icons.json`). A value like `#0091ff a0.3` is a colour at 30 % alpha; `→ background/accent` points to another token.

## Add an icon

Icons are Google's Material Symbols, Outlined, weight 400. Add the icon to `content/tokens/icons.json` once the library has it. To draw it without the icon font, copy the path from Google's 24 px SVG for that icon (the filled version if the library's glyph is filled) into `ICONS` in `assets/site.js`, which uses Google's viewBox, `0 -960 960 960`. Check the drawing against the library's glyph.

## Markdown you can use

| Write | Get |
|---|---|
| `## Heading`, `### Heading` | Headings; they fill the Contents list |
| A table with `|` columns | A card table |
| `- item`, `1. item`, `- [ ] item` | Lists and checklists |
| `**bold**`, a word between backticks, `[label](#/patterns/tables)` | Bold, code and links. A link to a page that isn't written yet stays plain text |
| `:::note Title` … `:::` | A note. Also `:::caution`, `:::decision 3 Dec 2026` and `:::platform Tablet values` |
| `:::do` … `---` … `:::`, then `:::dont` … | A Do and Don't pair: preview HTML above `---`, caption below |
| A fence that opens with `example Name` | A live example with Show code and Copy; add `{block}` for full-width content |
| A fence that opens with `tree` | A layout tree |
| `{{lozenge:success|Ready}}`, `{{tag:Admin}}`, `{{icon:more_horiz}}`, `{{token:background/accent}}`, `{{decision:3 Dec 2026}}` | A Lozenge, a Tag, an icon, a token with its swatch, a decision marker |
| `{{tokens group="Charts"}}`, `{{token-explorer}}`, `{{type-styles}}`, `{{spacing}}`, `{{radius}}`, `{{elevation}}`, `{{icons}}`, `{{component-grid}}` | Tables and galleries built from the token files |

Lozenge appearances: `success`, `information`, `warning`, `danger`, `neutral`; add `noled` for a pill without the dot.

## Component renditions

Examples use the `.ds-` classes in `assets/site.css`: `ds-btn` (with `--primary`, `--danger`, `--inverse`, `--subtle`, `--link`, `--link-subtle`, `--compact`, `--icon`), `ds-tag`, `ds-lozenge`, `ds-section-message`, `ds-field` and `ds-input`, `ds-table` with `ds-row` and `ds-cell`, `ds-pagination`, `ds-chip`, `ds-setting`, `ds-menu` (with `ds-cb` and `ds-radio`), `ds-modal`, `ds-calendar`, `ds-badge`, `ds-spinner`, `ds-progress`, `ds-skeleton`, `ds-tooltip`, `ds-flag`, `ds-panel`, `ds-empty`, `ds-breadcrumbs`, `ds-popup`, `ds-bulkbar`, `ds-slider`, `ds-metric`, `ds-legend`, `ds-timeline`, `ds-ai`. Icons: `<i class="i" data-i="add"></i>`. They're built only from tokens, at the tablet's sizes.

## Rules for content

- Short, direct sentences.
- Keep the repository public-safe: see the note at the top. Check before every commit.
- Sample data is invented and shared, so examples agree.

## Preview before you commit

~~~code
python3 -m http.server 8000
~~~

Run it in the repository folder, then open `http://localhost:8000`. Opening `index.html` straight from the disk doesn't work: browsers block it from reading the content files.
