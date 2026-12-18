---
lead: An option in a short list where only one can be chosen. The chosen card is raised.
---
# Examples

## Checked

```example Checked
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><span class="ds-radio-card__text">Authenticator app</span></span>
```

## Unchecked

Outline only, with the label in secondary text.

```example Unchecked
<span class="ds-radio-card"><span class="ds-radio"></span><span class="ds-radio-card__text">Text message</span></span>
```

## With a description

```example With a description
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><span class="ds-radio-card__text">Authenticator app<span class="ds-radio-card__desc">Get a code from an app on your phone.</span></span></span>
```

## With an icon

```example With an icon
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><i class="i" data-i="encrypted"></i><span class="ds-radio-card__text">Authenticator app<span class="ds-radio-card__desc">Get a code from an app on your phone.</span></span></span>
```

## Without the radio

Turn the radio off when the raised card is enough to show the choice.

```example Without the radio
<div class="ds-radio-cards">
<span class="ds-radio-card is-checked"><span class="ds-radio-card__text">Standard</span></span>
<span class="ds-radio-card"><span class="ds-radio-card__text">Detailed</span></span>
</div>
```

## A set

Cards stack 10 apart and share one width.

```example A set
<div class="ds-radio-cards">
<span class="ds-radio-card is-checked"><span class="ds-radio is-on"></span><i class="i" data-i="encrypted"></i><span class="ds-radio-card__text">Authenticator app<span class="ds-radio-card__desc">Get a code from an app on your phone.</span></span></span>
<span class="ds-radio-card"><span class="ds-radio"></span><i class="i" data-i="chat_bubble"></i><span class="ds-radio-card__text">Text message<span class="ds-radio-card__desc">Get a code by text at (404) 555-0134.</span></span></span>
<span class="ds-radio-card"><span class="ds-radio"></span><i class="i" data-i="mail"></i><span class="ds-radio-card__text">Email<span class="ds-radio-card__desc">Get a code at f.lastname@example.com.</span></span></span>
</div>
```

# Specs

## Anatomy

```tree
Radio card    fills its column (248 in the library), padding 10/16, gap 16
              1 px border/default, radius 5, elevation/card
  Radio       optional, 16
  Icon        optional, 19, icon/default
  Text        fills, gap 2
    Label     Body strong
    Description  optional, Body, text/secondary
```

The padding, gap, radio and icon are the same on both platforms. The text follows Body strong and Body (12/17 on the tablet, 14/18 on the desktop), so a one-line card is 37 high on the tablet and 38 on the desktop, and one with a description 56 and 58.

## States

| State | Fill | Label |
|---|---|---|
| Checked | `background/control-raised` | `text/primary` |
| Unchecked | None | `text/secondary` |

## Properties

| Property | Values |
|---|---|
| Checked | True (default), False |
| Label | The option |
| Show icon, Icon | Off by default |
| Show description, Description | Off by default |
| Show radio | On by default |

# Usage

## Usage

- Use Radio cards for two to five options when people should see them all at once, such as the ways to get a sign-in code.
- One card is always checked.
- Stack the cards 10 apart at the full width of the form column. For full-width option rows in a list, see [Choice rows](#/patterns/choice-rows).
- For more options, or where space is tight, use a [Select](#/components/select). For a choice that switches a view, use a [Segmented control](#/components/segmented-control).

## Accessibility

- **Keyboard:** Tab moves into the set, to the checked card. The arrow keys move the choice.
- **Screen reader:** group the cards (`role="radiogroup"`) with a name, such as "Verification method". The label names each card and the description is read after it.
- **Touch:** the whole card is the target.
- **Contrast:** labels and descriptions meet 4.5:1. The checked card is shown by its radio, its raised fill and its primary label, not by colour alone. Without the radio, the raised fill is the main cue, and it's faint in light mode: use that version only when the label also changes.

## Content guidelines

- Labels are short nouns or noun phrases. Put details in the description.
- Make the options parallel: all nouns or all verbs.

## Related

- [Radio](#/components/radio), [Checkbox](#/components/checkbox), [Select](#/components/select)
- [Choice rows](#/patterns/choice-rows)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Padding and gap on the even scale: 10/16 and 16 (were 10/15 and 15). Desktop values: the same padding, gap and sizes; a one-line card is 38 high on the desktop (37 on the tablet), 58 with a description (56). Property names in sentence case: Show icon, Show description, Show radio |
| 4 Dec 2026 | The Text message card uses `chat_bubble`: `sms` isn't in the icon set |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Radio Button; Selected is now Checked |
