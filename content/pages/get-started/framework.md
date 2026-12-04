---
title: Site framework
lead: What the Atlassian Design System's documentation is made of, what this site takes from it, and what comes next.
---
## What atlassian.design has

A crawl on 3 Dec 2026 found about 790 pages on [atlassian.design](https://atlassian.design/components). Most are component tabs, sub-components, linter rules and drag-and-drop docs. The top level has Get started, Foundations, Components, Rovo UI (its AI foundations and components), Tools, AMP Patterns, Release phases, Contact us, News and What's new. The components overview lists 89 entries in 14 groups, from Forms and inputs to Deprecated.

## Areas

| Area | Atlassian | This site, v0.1 |
|---|---|---|
| Get started | Design, Develop, With AI, Content design, About the design system | Overview, Build a screen, Check before showing, Release phases, this page, Maintain this site |
| Tokens | All design tokens: search, filters, JavaScript or CSS names, light and dark values, the version each token came in. Also: tokens explained, use in code, use in design, migrate | [All tokens](#/foundations/tokens): search, group chips, light and dark values, copy |
| Colour | Overview (anatomy, roles, emphasis, interaction states, accessibility, dark mode), accents, colour picker swatches, data visualisation, palette | [Colour](#/foundations/colour): rules, roles, status tones, data and charts |
| Typography | Overview, applying typography, typefaces and scale | [Typography](#/foundations/typography): font, rules, 21 styles with samples |
| Spacing and grid | Spacing (8 px base, scale, tokens, usage, layout guidelines), layout primitives, grid | [Spacing](#/foundations/spacing): the 5 · 10 · 15 · 20 rhythm. Grids are covered by [Page templates](#/patterns/page-templates) |
| Shape | Border, radius, elevation | [Shape and borders](#/foundations/shape), [Elevation](#/foundations/elevation) |
| Icons, illustrations, logos | Icon explorer, illustrations, logos | [Icons](#/foundations/icons): Material Symbols. Logos: not yet |
| Motion | Overview, applying motion | [Motion and interaction](#/foundations/motion) |
| Accessibility | Principles, what to consider, tools | Planned |
| Content | Inclusive language; style, grammar and punctuation; voice and tone; date and time; designing messages | [Copy and content](#/foundations/content). Voice and tone, messages: planned |
| Components | 89 entries; tabs Examples, Code, Usage, Changelog; sub-components nested under their parent | 36 components in 7 groups; tabs Examples, Specs, Usage, Changelog |
| Primitives, libraries, tooling | Box, Stack, Inline, XCSS; CSS, tokens, motion and drag-and-drop libraries; ESLint, Stylelint and Storybook plugins | Not needed until there's a code library |
| Patterns | AMP Patterns, Rovo UI | [Patterns](#/patterns): the app shell, page templates, layout, data, overlays and flows |
| Release phases | Early Access, Beta, General Availability; Caution, Deprecated | [Release phases](#/get-started/release-phases): Planned, Draft, In review, Ready; Caution, Deprecated |
| News | Articles, talks and What's new posts; a changelog per package | [Decisions log](#/whats-new); a Changelog tab per component |

## The component page

| Part | Atlassian | Here |
|---|---|---|
| Header | Title, one-line description, notices such as a feature flag | Title, lead, phase, notices |
| Examples | Per variant: heading, description, live demo, Styles, Copy code, Edit in code sandbox, code that expands | Per variant: heading, description, an HTML rendition built from the tokens, Show code, Copy |
| Code / Specs | Install table (package, source, npm, bundle) and props (name, required, description, type) | Variants and properties, sizes, tokens |
| Usage | Usage, parts (anatomy), guidance with Do and Don't pairs, accessibility, best practices, content guidelines, platform notes, related | The same headings |
| Changelog | Versions with major, minor and patch changes | Dated changes and decisions |

## Site features

| Feature | Atlassian | Here |
|---|---|---|
| Sidebar tree with group labels and phase lozenges | Yes | Yes |
| Search | Yes | Yes: pages, components, tokens, text styles, icons ({{kbd:Ctrl K}} or {{kbd:/}}) |
| Light and dark theme | Yes | Yes: System, Light, Dark, from the colour tokens |
| Contents list that follows the scroll | Yes | Yes |
| Link to a heading | Yes | Yes: the # after a heading copies it |
| Live examples with copyable code | Yes, plus CodeSandbox | Yes, HTML renditions |
| Do and Don't cards | Yes | Yes |
| Token explorer | Yes | Yes |
| “Was this page helpful?” | Yes | No: Edit this page on GitHub instead |
| Redirects for moved pages | Yes | Not needed yet |

## Next

1. Review this structure and the [release phases](#/get-started/release-phases).
2. Add the desktop's values beside the tablet's.
3. Document the remaining components one at a time: examples, then usage.
4. Write Accessibility, Voice and tone, and Designing messages.
