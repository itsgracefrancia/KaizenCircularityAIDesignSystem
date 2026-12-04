---
lead: A short message about an action or event, at the bottom left of the screen.
---
# Examples

## Appearances

The icon's colour gives the tone.

```example Default flags
<div class="ds-flags">
<div class="ds-flag"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task saved</div></div><i class="i ds-flag__close" data-i="close"></i></div>
<div class="ds-flag ds-flag--information"><i class="i" data-i="info"></i><div class="ds-flag__content"><div class="ds-flag__title">Export started</div><div class="ds-flag__desc">We'll tell you when the file is ready.</div></div><i class="i ds-flag__close" data-i="close"></i></div>
<div class="ds-flag ds-flag--warning"><i class="i" data-i="warning"></i><div class="ds-flag__content"><div class="ds-flag__title">Two tasks have no owner</div><div class="ds-flag__desc">Assign them before the review.</div><div class="ds-flag__actions"><span>Assign</span></div></div><i class="i ds-flag__close" data-i="close"></i></div>
<div class="ds-flag ds-flag--error"><i class="i" data-i="error"></i><div class="ds-flag__content"><div class="ds-flag__title">The file didn't upload</div><div class="ds-flag__desc">Check your connection and try again.</div><div class="ds-flag__actions"><span>Try again</span></div></div><i class="i ds-flag__close" data-i="close"></i></div>
</div>
```

## Bold

Filled with the status colour, for messages that need attention. No close button.

```example Bold flags
<div class="ds-flags">
<div class="ds-flag ds-flag--bold"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task deleted</div><div class="ds-flag__actions"><span>Undo</span></div></div></div>
<div class="ds-flag ds-flag--information ds-flag--bold"><i class="i" data-i="info"></i><div class="ds-flag__content"><div class="ds-flag__title">A new version is ready</div><div class="ds-flag__actions"><span>Reload</span></div></div></div>
<div class="ds-flag ds-flag--warning ds-flag--bold"><i class="i" data-i="warning"></i><div class="ds-flag__content"><div class="ds-flag__title">You're offline</div><div class="ds-flag__desc">Changes will save when you reconnect.</div></div></div>
<div class="ds-flag ds-flag--error ds-flag--bold"><i class="i" data-i="error"></i><div class="ds-flag__content"><div class="ds-flag__title">Changes weren't saved</div><div class="ds-flag__actions"><span>Try again</span><span>View details</span></div></div></div>
</div>
```

# Specs

| Part | Value |
|---|---|
| Width | 400 |
| Padding | 15; gap 10 |
| Radius | 5 |
| Default | `surface/overlay`, 1 px `border/default`, `elevation/floating` |
| Icon | Large 24: `check_circle` in `status/complete`, `info` in `accent/primary`, `warning` in `status/warning`, `error` in `status/error` |
| Title | `body/strong`, `text/primary` |
| Description | `body/default`, `text/secondary`, 5 under the title |
| Actions | Up to two, as text buttons in `accent/primary`, 15 apart |
| Close | A Small `close` icon, `icon/default` |
| Bold fill | Success `status/complete-text`, Information `accent/primary`, Warning `status/warning-text`, Error `status/error` |
| Bold text and icon | `text/on-inverse` on Success and Warning; `text/on-color` on Information and Error. Actions underlined |
| Position | The bottom left of the screen, over the content |
| Stack | Newest on top, 10 apart |
| Properties | Title, Description, Action, Second action; Show description, Show actions, Show second action, Show close; Appearance; Bold |

## Timing

| Appearance | Closes |
|---|---|
| Success, Information | May close by itself after 8 s. Hovering or focusing it pauses the time |
| Warning, Error | Stays until closed |

# Usage

:::decision 4 Dec 2026
Flags show at the bottom left and stack, newest on top. Success and Information flags may close after 8 s; Warning and Error flags stay until closed.
:::

## Usage

- Use a Flag to confirm an action (“Task saved”) or report an event that isn't tied to one place on the screen.
- Offer Undo for actions that can be reversed, such as a delete.
- Errors on a field show on the field, not in a flag.
- A message about the content it sits in is a [Section message](#/components/section-message). A task that needs an answer is a [dialog](#/patterns/dialogs).

:::do
<div class="ds-flag ds-flag--bold" style="width:260px"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task deleted</div><div class="ds-flag__actions"><span>Undo</span></div></div></div>
---
Confirm what happened, and offer Undo when it can be reversed.
:::
:::dont
<div class="ds-flag ds-flag--error" style="width:260px"><i class="i" data-i="error"></i><div class="ds-flag__content"><div class="ds-flag__title">Email is invalid</div></div><i class="i ds-flag__close" data-i="close"></i></div>
---
Don't use a flag for a field's error: show it on the field.
:::

## Content guidelines

- The title says what happened, in a few words: “Task saved”, “The file didn't upload”.
- The description adds what to do next, in one sentence.
- Actions are verbs: Undo, Try again, View task.

## Related

- [Section message](#/components/section-message)
- [Dialogs](#/patterns/dialogs)
- [Motion and interaction](#/foundations/motion)

# Changelog

| Date | Change |
|---|---|
| 4 Dec 2026 | Every appearance uses a filled Material Symbols icon, error included (it was unfilled) |
| 4 Dec 2026 | First version |
