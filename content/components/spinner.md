---
lead: Shows that something is loading or running, when the wait is short.
---
# Examples

## Extra small

8, in a line of small text.

```example Extra small
<span class="ds-spinner ds-spinner--xs"></span>
```

## Small

12, in a line of text.

```example Small
<span class="ds-spinner ds-spinner--sm"></span>
```

## Medium

16, in a field or a button.

```example Medium
<span class="ds-spinner ds-spinner--md"></span>
```

## Large

24, in a panel or a card.

```example Large
<span class="ds-spinner"></span>
```

## Extra large

48, for a page area.

```example Extra large
<span class="ds-spinner ds-spinner--xl"></span>
```

## In context

```example In a panel
<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:240px;padding:20px 0;font:400 12px/1.3 var(--font);color:var(--text-secondary)"><span class="ds-spinner"></span>Loading tasks</div>
```

# Specs

| Size | Diameter | Stroke | Where |
|---|---|---|---|
| Extra small | 8 | 1.5 | In a line of small text |
| Small | 12 | 1.5 | In a line of text |
| Medium | 16 | 2 | In a field or a button |
| Large | 24 | 3 | In a panel or a card |
| Extra large | 48 | 4 | A page area |

| Part | Value |
|---|---|
| Track | `border/default` |
| Arc | `accent/primary`, a quarter turn, round ends |
| Motion | Turns until the content arrives; still when motion is reduced |
| Place | Centred in the area that's loading |

## Properties

| Property | Values |
|---|---|
| Size | Extra small (default), Small, Medium, Large, Extra large |

# Usage

:::decision 4 Dec 2026
Spinner has five sizes: 8, 12, 16, 24 and 48. The Loading dialog keeps its own 61 px spinner.
:::

## Usage

- Use a Spinner when the wait is short and its length unknown. Show it only if the wait lasts more than about a second.
- One spinner per screen; never two for the same wait.
- When a page or list loads and its layout is known, use a [Skeleton](#/components/skeleton). When the share done is known, use a [Progress bar](#/components/progress-bar).
- A task that blocks the whole screen uses the Loading [dialog](#/patterns/dialogs).

:::do
<div style="display:flex;align-items:center;gap:10px;font:400 12px/1 var(--font);color:var(--text-secondary)"><span class="ds-spinner ds-spinner--md"></span>Saving</div>
---
Pair a spinner with a word that says what's happening when there's room.
:::
:::dont
<div style="display:flex;align-items:center;gap:10px"><span class="ds-spinner ds-spinner--md"></span><span class="ds-spinner ds-spinner--md"></span><span class="ds-spinner ds-spinner--md"></span></div>
---
Don't show several spinners for one wait.
:::

## Accessibility

- **Screen reader:** say what's loading in words: give the spinner `role="status"` and a name such as "Loading tasks", or show the words beside it. Mark the area that's loading with `aria-busy="true"`.
- **Motion:** it stops turning when reduced motion is on.
- **Contrast:** the arc is 3.5:1 against the page in light mode and 5.4:1 in dark, over the 3:1 graphics need. The grey track is decorative.

## Related

- [Skeleton](#/components/skeleton)
- [Progress bar](#/components/progress-bar)
- [Dialogs](#/patterns/dialogs)
- [Motion and interaction](#/foundations/motion)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Full page: each size as its own example, Properties and Accessibility. One spinner per screen, as in the library (it said per area) |
| 4 Dec 2026 | First version |
