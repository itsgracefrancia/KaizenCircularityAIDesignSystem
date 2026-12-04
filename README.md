# Circularity AI Design System

The source of truth for Kaizen Global's Circularity AI design system: foundations, components and patterns.

**Site:** https://itsgracefrancia.github.io/KaizenCircularityAIDesignSystem/

The structure follows the [Atlassian Design System](https://atlassian.design/components) documentation: Get started, Foundations, Components (each with Examples, Specs, Usage and Changelog tabs), Patterns and What's new.

> **This repository is public.** No client names, client screens or client data, and no links to design files or their ids.

## How it works

Plain HTML, CSS and JavaScript. No build step and no dependencies. GitHub Pages serves the files as they are.

| Path | What it holds | Edit it when |
|---|---|---|
| `content/site.json` | Site name, version, sections and the navigation: every page's path, label, group and phase | You add, rename, move or retire a page |
| `content/components.json` | The component catalogue: name, group, phase, variants and properties, one-line use | You add a component or change its variants |
| `content/components/*.md` | Full docs for a component, in four sections: `# Examples`, `# Specs`, `# Usage`, `# Changelog` | You document a component |
| `content/pages/**/*.md` | Every other page | You write or change guidance |
| `content/tokens/*.json` | Colour (light and dark), spacing, type, radius, elevation, icons | A value changes |
| `assets/site.css`, `assets/site.js` | The site's styles and renderer | Rarely |

The full guide, with the Markdown you can use, is on the site: **Get started → Maintain this site** (`content/pages/get-started/maintain.md`).

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the disk doesn't work: browsers block it from reading the content files.

## Publish

Commit to `main`. GitHub Pages publishes the site from the root of `main`, usually within a minute.
