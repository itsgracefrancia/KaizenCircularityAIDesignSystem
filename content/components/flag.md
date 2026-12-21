---
lead: A short message about an action or event, at the bottom left of the screen.
---
# Examples

## Appearances

### Success

The icon's colour gives the tone. Every part but the title is optional.

```example Success
<div class="ds-flag"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task saved</div></div><i class="i ds-flag__close" data-i="close"></i></div>
```

### Information

```example Information
<div class="ds-flag ds-flag--information"><i class="i" data-i="info"></i><div class="ds-flag__content"><div class="ds-flag__title">Export started</div><div class="ds-flag__desc">We'll tell you when the file is ready.</div></div><i class="i ds-flag__close" data-i="close"></i></div>
```

### Warning

```example Warning
<div class="ds-flag ds-flag--warning"><i class="i" data-i="warning"></i><div class="ds-flag__content"><div class="ds-flag__title">Two tasks have no owner</div><div class="ds-flag__desc">Assign them before the review.</div><div class="ds-flag__actions"><span>Assign</span></div></div><i class="i ds-flag__close" data-i="close"></i></div>
```

### Error

```example Error
<div class="ds-flag ds-flag--error"><i class="i" data-i="error"></i><div class="ds-flag__content"><div class="ds-flag__title">The file didn't upload</div><div class="ds-flag__desc">Check your connection and try again.</div><div class="ds-flag__actions"><span>Try again</span></div></div><i class="i ds-flag__close" data-i="close"></i></div>
```

## Bold

### Success bold

Filled with the status colour, for messages that need attention. No close button.

```example Success bold
<div class="ds-flag ds-flag--bold"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task deleted</div><div class="ds-flag__actions"><span>Undo</span></div></div></div>
```

### Information bold

```example Information bold
<div class="ds-flag ds-flag--information ds-flag--bold"><i class="i" data-i="info"></i><div class="ds-flag__content"><div class="ds-flag__title">A new version is ready</div><div class="ds-flag__actions"><span>Reload</span></div></div></div>
```

### Warning bold

```example Warning bold
<div class="ds-flag ds-flag--warning ds-flag--bold"><i class="i" data-i="warning"></i><div class="ds-flag__content"><div class="ds-flag__title">You're offline</div><div class="ds-flag__desc">Changes will save when you reconnect.</div></div></div>
```

### Error bold

```example Error bold
<div class="ds-flag ds-flag--error ds-flag--bold"><i class="i" data-i="error"></i><div class="ds-flag__content"><div class="ds-flag__title">Changes weren't saved</div><div class="ds-flag__actions"><span>Try again</span><span>View details</span></div></div></div>
```

## Stacked

Flags stack at the bottom left of the screen, 20 from the left and the bottom (the content gutter), newest on top, 10 apart.

```example Stacked
<div class="ds-flags">
<div class="ds-flag ds-flag--warning"><i class="i" data-i="warning"></i><div class="ds-flag__content"><div class="ds-flag__title">Two tasks have no owner</div><div class="ds-flag__desc">Assign them before the review.</div><div class="ds-flag__actions"><span>Assign</span></div></div><i class="i ds-flag__close" data-i="close"></i></div>
<div class="ds-flag"><i class="i" data-i="check_circle"></i><div class="ds-flag__content"><div class="ds-flag__title">Task saved</div></div><i class="i ds-flag__close" data-i="close"></i></div>
</div>
```

# Specs

| Part | Value |
|---|---|
| Width | 400 |
| Padding | 16; gap 10 |
| Radius | 5 |
| Default | `background/panel`, 1 px `border/default`, `elevation/floating` |
| Icon | Large 24: `check_circle` in `icon/success`, `info` in `icon/information`, `warning` in `icon/warning`, `error` in `icon/danger` |
| Title | `Body strong`, `text/primary` |
| Description | `Body`, `text/secondary`, 6 under the title |
| Actions | Up to two, as text buttons in `text/accent`, 16 apart |
| Close | A Small `close` icon, `icon/default` |
| Bold fill | Success `background/success-bold`, Information `background/information-bold`, Warning `background/warning-bold`, Error `background/danger-bold` |
| Bold text and icon | `text/inverse` on Success and Warning; `text/on-bold` on Information and Error. Actions underlined |
| Position | The bottom left of the screen, over the content: 20 from the left and the bottom |
| Stack | Newest on top, 10 apart |

## Properties

| Property | Values |
|---|---|
| Appearance | Success (default), Information, Warning, Error |
| Bold | False (default), True. A bold flag has no close |
| Title | What happened |
| Description, Show description | Shown by default |
| Action, Show actions | Shown by default |
| Second action, Show second action | Shown by default |
| Show close | True (default), False |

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

## Accessibility

- **Keyboard:** a flag doesn't take focus when it opens. Its actions and close are in the tab order.
- **Screen reader:** announce flags through a live region: `role="status"` for Success and Information, `role="alert"` for Warning and Error. Name the close button "Close".
- **Timing:** a flag that closes by itself pauses while it's hovered or focused, so there's time to use Undo.
- **Contrast:** titles and descriptions meet 4.5:1, and so do Bold Error (4.8:1 in both modes) and Bold Warning (5.2:1 in light mode). Known issues: actions are 3.5:1 in light mode; the Success icon is 2.2:1 and the Warning icon 1.9:1 in light mode, under the 3:1 icons need; Bold Information is 3.5:1 in light mode and 3.2:1 in dark.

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
| 21 Dec 2026 | Position: 20 from the left and the bottom of the screen, the content gutter |
| 14 Dec 2026 | One flag for the tablet and the desktop. Padding 16, the description 6 under the title and actions 16 apart (were 15, 5 and 15) |
| 14 Dec 2026 | Colours follow the merged colour set: Bold Error fills with `background/danger-bold`, #e0202a (4.8:1), and Bold Warning with the darker `text/warning` (5.2:1) |
| 4 Dec 2026 | Full page: each appearance as its own example, stacked flags, Properties and Accessibility |
| 4 Dec 2026 | Every appearance uses a filled Material Symbols icon, error included (it was unfilled) |
| 4 Dec 2026 | First version |
