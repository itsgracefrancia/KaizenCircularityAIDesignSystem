---
title: All tokens
lead: Every colour token with its light and dark value and its use.
---
:::platform Tablet and desktop
One set of colour tokens for both platforms, with two modes, Light and Dark. `a0.6` means alpha 60 %; an arrow (→) points to another token.
:::

Pick a token by its name: what it colours, then what it means. Many tokens share a value in one mode and differ in the other. This site's own colours come from these values.

{{token-explorer}}

## Renamed on 14 Dec 2026

The tablet's colour tokens took new names when the tablet and desktop colours became one set. Where an old token now splits by use, each use is listed.

| Old name | New name |
|---|---|
| `surface/page` | `background/page` |
| `surface/header` | `background/panel` |
| `surface/navigation` | `background/panel` |
| `surface/navigation-selected` | `background/selected` |
| `surface/overlay` | `background/panel` |
| `surface/overlay-form` | `background/panel` |
| `surface/footer` | `background/footer` |
| `surface/card` | `background/card` |
| `surface/card-nested` | `background/card-nested` |
| `surface/card-unselected` | `background/card-unselected` |
| `surface/table-header` | `background/table-header` |
| `surface/row` | `background/card` |
| `surface/toolbar` | `background/card` |
| `surface/input` | `background/input` |
| `surface/input-unit` | `background/chip` |
| `surface/input-disabled` | `background/input-disabled` |
| `surface/button` | `background/control` |
| `surface/control` | `background/control` |
| `surface/control-raised` | `background/control-raised` |
| `surface/control-selected` | `background/control-selected` |
| `surface/menu-selected` | `background/menu-selected` |
| `surface/menu-hover` | `background/hover` |
| `surface/hover` | `background/control` |
| `surface/tab-strip` | `background/tab-strip` |
| `surface/tab-selected` | `background/control-raised` |
| `surface/stepper` | `background/stepper` |
| `surface/stepper-nested` | `background/chip` |
| `surface/tag` | `background/chip` |
| `surface/badge` | `background/neutral-subtle` |
| `surface/skeleton` | `background/skeleton` |
| `surface/skeleton-subtle` | `background/hover` |
| `surface/sunken` | `background/sunken` |
| `surface/rule` | `background/skeleton` |
| `surface/disabled` | `background/disabled` |
| `surface/disabled-row` | `background/disabled-row` |
| `surface/inverse` | `background/inverse` |
| `surface/header-chip` | Removed: no use defined |
| `surface/avatar` | `background/avatar` |
| `surface/avatar-overlay` | `background/avatar-overlay` |
| `surface/scrim` | `background/wash` |
| `surface/veil` | Removed: no use defined |
| `selection` | Removed: no use defined |
| `text/primary` | `text/primary` (unchanged) |
| `text/secondary` | `text/secondary` (unchanged) |
| `text/tertiary` | `text/tertiary` (unchanged) |
| `text/placeholder` | `text/placeholder` (unchanged) |
| `text/disabled` | `text/disabled` (unchanged) |
| `text/on-color` | `text/on-bold` |
| `text/on-inverse` | `text/inverse` |
| `text/on-header-chip` | Removed: its surface goes with surface/header-chip; same value as text/on-bold |
| `text/navigation-selected` | `text/selected` |
| `text/control` | `text/control` (unchanged) |
| `text/destructive` | `text/danger` |
| `text/divider` | `text/divider` (unchanged) |
| `icon/default` | `icon/default` (unchanged) |
| `border/default` | `border/default` (unchanged) |
| `border/subtle` | `border/subtle` (unchanged) |
| `border/divider` | `border/divider` (unchanged) |
| `border/control` | `border/control` (unchanged) |
| `border/tab-selected` | `border/tab-selected` (unchanged) |
| `border/focus` | `border/focus` (unchanged) |
| `border/error` | `border/invalid` |
| `border/input-disabled` | `border/input-disabled` (unchanged) |
| `accent/primary` | `background/accent` as a fill; `text/accent` as text; `border/accent` as a border; `icon/information` as an information mark; `background/information-bold` as a bold fill; `chart/category-1` in charts |
| `accent/primary-deep` | `text/information` |
| `accent/primary-surface` | `background/accent-subtle` |
| `accent/primary-soft` | `background/information-subtle` as the Information Lozenge and boxed value fill; nothing else (its other replacement, `background/accent-soft`, was removed on 18 Dec 2026, unused) |
| `accent/neutral` | `chart/target` |
| `status/complete` | `icon/success` |
| `status/complete-text` | `text/success` otherwise; `background/success-bold` as a bold fill |
| `status/complete-surface` | `background/success-subtle` |
| `status/complete-border` | `border/success` |
| `status/warning` | `icon/warning` otherwise; `chart/below-plan` in charts |
| `status/warning-text` | `text/warning` otherwise; `background/warning-bold` as a bold fill |
| `status/warning-surface` | `background/warning-subtle` |
| `status/warning-border` | `border/warning` |
| `status/error` | `icon/danger` otherwise; `background/danger-bold` as a bold fill under text or an icon; `border/danger-bold` as a border |
| `status/error-surface` | `background/danger-subtle` |
| `status/error-border` | `border/danger` |
| `status/info-surface` | `background/information-subtle` |
| `status/info-border` | `border/information` |
| `status/neutral-border` | `border/neutral` |
| `data/predicted` | `chart/predicted` |
| `data/optimized` | `text/ai` as text; `icon/ai` otherwise |
| `data/out-of-spec` | `icon/danger` |
| `data/out-of-spec-border` | `border/danger-bold` |
| `chart/category-1` | `chart/category-1` (unchanged) |
| `chart/category-2` | `chart/category-2` (unchanged) |
| `chart/category-3` | `chart/category-3` (unchanged) |
| `chart/category-4` | `chart/category-4` (unchanged) |
| `button/primary-top` | `button/primary-top` (unchanged) |
| `button/primary-bottom` | `button/primary-bottom` (unchanged) |
| `button/secondary-top` | `button/default-top` |
| `button/secondary-bottom` | `button/default-bottom` |
| `button/inverse-top` | `button/inverse-top` (unchanged) |
| `button/inverse-bottom` | `button/inverse-bottom` (unchanged) |
| `switch/track-off` | `background/toggle-off` |
| `radio/dot` | `background/radio-dot` |
| `radio/dot-ring` | `background/radio-ring` |
| `scrollbar/thumb` | `background/scrollbar` |
| `shadow/card` | `shadow/card` (unchanged) |
| `shadow/raised` | `shadow/raised` (unchanged) |
| `shadow/overlay` | `shadow/overlay` (unchanged) |
| `logo/text` | `logo/text` (unchanged) |
| `logo/primary` | `logo/primary` (unchanged) |
| `logo/arrow` | `logo/arrow` (unchanged) |
| `logo/arrow-light` | `logo/arrow-light` (unchanged) |
