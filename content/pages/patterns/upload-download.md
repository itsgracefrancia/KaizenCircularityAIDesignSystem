---
title: Upload and download
lead: Bringing a file in, such as a plan, and taking data out as a file.
---
## Rules

- **Upload** opens a Medium dialog (600). First the file's span (a Segmented control: Month or Year), then its period (a Select), then the [File upload](#/components/file-upload) field.
- Once a file is read, it shows its name and what it holds, so people can check it's the right one. The close removes it. Upload stays disabled until a usable file is chosen.
- **Download** opens a Small dialog (400): the span (Week, Month or Year), then the period, then Download in the footer.
- On the tablet, a report's actions menu holds Download as PDF.

```example Upload dialog {block}
<div class="ds-modal" style="width:600px;max-width:100%">
<div class="ds-modal__head"><span>Upload plan</span><button class="ds-btn ds-btn--icon" aria-label="Close"><i class="i" data-i="close"></i></button></div>
<div class="ds-modal__body">
<span class="ds-field"><span class="ds-field__label">Upload</span><span class="ds-segmented ds-segmented--compact" role="radiogroup" aria-label="Upload" style="align-self:flex-start"><span class="ds-segment is-selected" role="radio" aria-checked="true">Month</span><span class="ds-segment" role="radio" aria-checked="false">Year</span></span></span>
<span class="ds-field"><span class="ds-field__label">Month</span><span class="ds-input">January 2027<i class="i ds-input__after" data-i="expand_more"></i></span></span>
<div class="ds-upload"><span class="ds-field__label">File</span><div class="ds-file"><i class="i" data-i="description"></i><div class="ds-file__text"><span class="ds-file__name">plan_2027_01.xlsx</span><span class="ds-file__details">Area A · 31 days · Units 1–4</span></div><button class="ds-file__remove" aria-label="Remove plan_2027_01.xlsx"><i class="i" data-i="close"></i></button></div></div>
</div>
<div class="ds-modal__foot"><button class="ds-btn">Cancel</button><button class="ds-btn ds-btn--primary">Upload</button></div>
</div>
```

## Sizes

Drawn on the desktop.

```tree
Upload dialog    Medium, 600; body pad 20, gap 20
├ Upload         Segmented control, Compact: Month · Year
├ Month or Year  Select, the full width
└ File           File upload: the drop area, then the chosen file
Download dialog  Small, 400; body pad 20, gap 20
├ Download by    Segmented control, Compact: Week · Month · Year
└ The period     Select, the full width
```
