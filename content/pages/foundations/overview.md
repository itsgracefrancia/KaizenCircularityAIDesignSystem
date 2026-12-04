---
title: Foundations
lead: The visual language every screen shares. Each page gives the rules first, then the tablet's values.
---
{{section-cards section="foundations"}}

## Using the system

- **One design system per screen:** the platform's own tokens, text styles and components. A part taken from another platform is rebuilt from this platform's tokens and components first.
- **Never mix platforms:** don't use a token from another platform's set, even when the names match.
- **Colour:** every fill, stroke and effect colour is a colour token. No raw hex. {{decision:16 Oct 2026}}
- **Spacing:** layout gaps and gutters are spacing tokens. Spacing inside components isn't part of the standard. {{decision:14 Oct 2026}}
- **Text:** every text has a text style. No font, size, weight or case overrides.
- **Effects:** only the elevation styles. No background blur. {{decision:9 Oct 2026}}
- **Parts with no component** (filter chips, settings rows, table rows, action menus, list-panel groups, dialog shells) are built as their pattern pages describe.
