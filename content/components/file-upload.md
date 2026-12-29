---
lead: Takes one file from someone's computer: they drop it on the area or browse for it.
---
# Examples

## Empty

A dashed area to drop a file on, with a link to browse for one. The prompt names the file type.

```example Empty
<div class="ds-upload"><span class="ds-field__label">Plan file</span><div class="ds-upload__drop"><i class="i" data-i="upload_file"></i><span class="ds-upload__prompt">Drop a file (.xlsx) here, or <button class="ds-btn ds-btn--link" aria-label="Browse for a plan file">browse</button></span></div></div>
```

## File chosen

The file takes the drop area's place: its name, what it holds, and a close to remove it.

```example File chosen
<div class="ds-upload"><span class="ds-field__label">Plan file</span><div class="ds-file"><i class="i" data-i="description"></i><div class="ds-file__text"><span class="ds-file__name">plan_2027_01.xlsx</span><span class="ds-file__details">Area A · 31 days · Units 1–4</span><span class="ds-file__details">Area B · 31 days · Units 1–5</span></div><button class="ds-file__remove" aria-label="Remove plan_2027_01.xlsx"><i class="i" data-i="close"></i></button></div></div>
```

## Invalid

When a file can't be used, the drop area comes back with a red border, and a message under it says what to fix. {{decision:15 Dec 2026}}

```example Invalid
<div class="ds-upload is-invalid"><span class="ds-field__label">Plan file</span><div class="ds-upload__drop"><i class="i" data-i="upload_file"></i><span class="ds-upload__prompt">Drop a file (.xlsx) here, or <button class="ds-btn ds-btn--link" aria-label="Browse for a plan file">browse</button></span></div><span class="ds-field__msg is-invalid">That file is a .csv. Choose an .xlsx file.</span></div>
```

## In a dialog

The field fills the dialog's width. Upload stays disabled until a usable file is chosen.

```example In a dialog {block}
<div class="ds-modal" style="width:480px">
<div class="ds-modal__head"><span>Upload plan</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body"><div class="ds-upload"><span class="ds-field__label">Plan file <b>*</b></span><div class="ds-file"><i class="i" data-i="description"></i><div class="ds-file__text"><span class="ds-file__name">plan_2027_01.xlsx</span><span class="ds-file__details">Area A · 31 days · Units 1–4</span><span class="ds-file__details">Area B · 31 days · Units 1–5</span></div><button class="ds-file__remove" aria-label="Remove plan_2027_01.xlsx"><i class="i" data-i="close"></i></button></div></div></div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Upload</button></div>
</div>
```

# Specs

## Anatomy

```tree
File upload    a field for one file: a Field label 6 above the drop area or the file
├ Drop area    background/sunken, 1 px border/default dashed, radius 5; padding 28/16, its parts 8 apart, centred
│ ├ Icon       upload_file, Large (24), icon/default
│ └ Prompt     Body, text/secondary, ending in a link to browse (text/accent, underlined)
├ File         the file chosen, in the drop area's place: 1 px border/default, radius 5; padding 10/12, its parts 10 apart
│ ├ Icon       description, Large (24), icon/default
│ ├ Name       Body strong, text/primary
│ ├ Details    what the file holds: Body, text/secondary, 2 below
│ └ Remove     a close, Default (19), icon/default
└ Message      Invalid only: Body, text/danger, 6 below
```

## States

| State | Shows |
|---|---|
| Empty | The drop area |
| File chosen | The file, in the drop area's place |
| Invalid | The drop area with a 2 px `border/invalid`, and a message in `text/danger` under it |

## Properties

| Part | Property | Values |
|---|---|---|
| File upload | State | Empty (default), File chosen, Invalid |
| File upload | Label, Prompt, Link, Message | Text |
| File upload | Show label | True (default), False |
| File upload | Required | False (default), True: a red * after the label |
| File | Name, Details | Text |
| File | Show details | True (default), False |

# Usage

:::decision 15 Dec 2026
A file that can't be used shows the way a field shows an error: the drop area's border turns red, and a message under it says what to fix.
:::

## Usage

- Use it where a task needs one file from someone's computer, such as a plan to import.
- Name the file type in the prompt, such as (.xlsx), and in the message when a file can't be used.
- Once the file is read, show what it holds under its name, so people can check it's the right one.
- The close removes the file and brings the drop area back.
- In a dialog, keep the action that sends the file, such as Upload, disabled until a usable file is chosen. {{decision:29 Dec 2026}}

## Accessibility

- **Keyboard:** the link to browse opens the file chooser, so the field works without dragging. Tab reaches the link, or the close once a file is chosen.
- **Screen reader:** name the link by what it does, such as “Browse for a plan file”, and the close by its file, such as “Remove plan_2027_01.xlsx”. Link the message with `aria-describedby`, and announce a chosen file or an error in a polite live region.
- **Contrast:** the file's name is 17.2:1 in light mode and 15.9:1 on a dark card; its details are 4.9:1 and 8.7:1, and the message 6.4:1 and 6.3:1. On the drop area in dark mode, the prompt is 10.2:1 and the link 5.7:1. Known issues: on the drop area in light mode, the prompt is 4.4:1 and the link 3.2:1. The dashed border is 1.2:1 and 1.4:1, and the red border 1.9:1 and 2.4:1, under the 3:1 controls need, as a field's error border is.

## Related

- [Text field](#/components/text-field)
- [Modal dialog](#/components/modal-dialog)
- [Forms](#/patterns/forms)

# Changelog

| Date | Change |
|---|---|
| 15 Dec 2026 | New, for the tablet and the desktop: a drop area with a link to browse, the file chosen in its place, and an Invalid state as fields have |
