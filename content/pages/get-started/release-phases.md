---
title: Release phases
lead: Every page, component and token has a phase. The phase says whether it's ready to use.
---
:::caution Proposal
These phases are a proposal, set to how work is reviewed here. They aren't agreed yet.
:::

## Release phases

| Phase | Lozenge | Meaning | In the navigation |
|---|---|---|---|
| Planned | {{lozenge:neutral|Planned}} | In the framework, not written yet. Links to it stay unlinked. | Greyed out, not a link |
| Draft | {{lozenge:neutral|Draft}} | Written; not reviewed yet. | No lozenge |
| In review | {{lozenge:information|In review}} | Done and waiting for an OK. | Lozenge |
| Ready | {{lozenge:success|Ready}} | Reviewed and agreed. Use it. | No lozenge |

## Deprecation phases

| Phase | Lozenge | Meaning | In the navigation |
|---|---|---|---|
| Caution | {{lozenge:warning|Caution}} | Has a known issue or is being reconsidered. In new work, use the alternative if there is one. | Lozenge |
| Deprecated | {{lozenge:danger|Deprecated}} | Don't use it. The page names the replacement. | Lozenge |

## Where the phase is set

- Pages: `"status"` in `content/site.json`.
- Components: `"status"` in `content/components.json`.
- Tokens and text styles: `"status"` on the entry in `content/tokens/`.
