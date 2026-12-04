---
title: Release phases
lead: Every page, component and token has a phase. The phase says whether it's ready to use.
---
:::caution Proposal
These phases follow the Atlassian Design System's [release phases](https://atlassian.design/release-phases), adapted to how work is reviewed here. They aren't agreed yet.
:::

## Release phases

| Phase | Lozenge | Meaning | In the navigation |
|---|---|---|---|
| Planned | {{status:neutral|Planned}} | In the framework, not written yet. Links to it stay unlinked. | Greyed out, not a link |
| Draft | {{status:neutral|Draft}} | Written; not reviewed yet. | No lozenge |
| In review | {{status:progress|In review}} | Done and waiting for an OK. | Lozenge |
| Ready | {{status:complete|Ready}} | Reviewed and agreed. Use it. | No lozenge |

## Deprecation phases

| Phase | Lozenge | Meaning | In the navigation |
|---|---|---|---|
| Caution | {{status:warning|Caution}} | Has a known issue or is being reconsidered. In new work, use the alternative if there is one. | Lozenge |
| Deprecated | {{status:error|Deprecated}} | Don't use it. The page names the replacement. | Lozenge |

## How Atlassian does it

Atlassian has three release phases (Early Access at versions 0.x, Beta from 1.0, General Availability) and two deprecation phases (Intent to deprecate, shown as Caution, and Deprecated). No General Availability feature is removed without an announced deprecation period. [Release phases on atlassian.design](https://atlassian.design/release-phases)

## Where the phase is set

- Pages: `"status"` in `content/site.json`.
- Components: `"status"` in `content/components.json`.
- Tokens and text styles: `"status"` on the entry in `content/tokens/`.
