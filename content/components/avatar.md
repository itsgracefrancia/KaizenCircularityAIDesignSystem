---
lead: A person's initials in a small square: in the app bar, on the profile and in table rows.
---
# Examples

## Default

39 × 39, in the app bar and on the profile.

```example Default
<span class="ds-avatar ds-avatar--default" role="img" aria-label="F. Lastname">FL</span>
```

## Edit

34 × 34, with a dark wash and an edit icon, where the picture can be changed.

```example Edit
<span class="ds-avatar ds-avatar--edit" role="button" aria-label="Change your picture">FL<i class="i" data-i="edit"></i></span>
```

## Row

20 × 20, next to a name in a table row or a list.

```example Row
<span style="display:inline-flex;align-items:center;gap:10px;font:400 12px/1 var(--font);color:var(--text-primary)"><span class="ds-avatar" aria-hidden="true">FL</span>F. Lastname</span>
```

## In the app bar

At the right end of the app bar, after the Notifications button.

```example In the app bar {block}
<div style="display:flex;justify-content:flex-end;align-items:center;gap:10px;padding:10px 16px;background:var(--background-panel);border:1px solid var(--border-default);border-radius:5px">
<span class="ds-btn ds-btn--icon" aria-label="Notifications"><i class="i" data-i="notifications"></i></span>
<span class="ds-avatar ds-avatar--default" role="img" aria-label="F. Lastname">FL</span>
</div>
```

## In a table

```example In a table {block}
<div class="ds-table" style="max-width:520px">
<div class="ds-row ds-row--head"><span class="ds-cell" style="flex:1">Name</span><span class="ds-cell" style="width:140px">Role</span></div>
<div class="ds-row"><span class="ds-cell" style="flex:1"><span class="ds-avatar" aria-hidden="true">FL</span>F. Lastname</span><span class="ds-cell" style="width:140px"><span class="ds-tag">Admin</span></span></div>
<div class="ds-row"><span class="ds-cell" style="flex:1"><span class="ds-avatar" aria-hidden="true">AN</span>A. Name</span><span class="ds-cell" style="width:140px"><span class="ds-tag">Viewer</span></span></div>
</div>
```

# Specs

## Variants

| Variant | Size | Initials | Extra |
|---|---|---|---|
| Default | 39 × 39 | `Initials` (16), `text/primary` | — |
| Edit | 34 × 34 | `Initials` (16), `text/primary` | A `background/avatar-overlay` wash and an edit icon (19) in `icon/on-bold` |
| Row | 20 × 20 | `Initials small` (10/14 on both platforms), `text/primary` | — |

Every variant: `background/chip` fill, a 1 px `border/default` border, radius 5, initials centred. The sizes are the same on both platforms; `Initials` is 16/23 on the tablet and 16/20 on the desktop.

## Properties

| Property | Values |
|---|---|
| Variant | Default (default), Edit, Row |
| Initials | Two letters; FL by default |

# Usage

## Usage

- Show two initials: the first letters of the first and last names.
- Use Default in the app bar and on the profile, Row next to names in tables and lists, and Edit only where the picture can be changed.
- In a row, put the name next to the avatar. The avatar doesn't replace the name.

## Accessibility

- **Screen reader:** an avatar next to the person's name is decorative: hide it. On its own, name it with the full name. When the avatar is a button, name it by what it does.
- **Touch:** the app-bar avatar is 39 × 39, a full touch target.
- **Contrast:** the initials are 15.7:1 on the avatar in light mode and 11.0:1 in dark. The edit icon is 3.1:1 on the Edit wash in light mode and 15.5:1 in dark, above the 3:1 icons need.

## Related

- [App bar](#/patterns/app-bar), [Tables](#/patterns/tables)

# Changelog

| Date | Change |
|---|---|
| 19 Dec 2026 | A light tile on both platforms: `background/chip`, a 1 px `border/default` border and `text/primary` initials (the white initials on `background/avatar` were 2.2:1). The same sizes on the desktop. An Initials property. The Row avatar's initials take a new style, `Initials small`, so two wide letters fit on the desktop |
| 14 Dec 2026 | Initials are SemiBold on both platforms (they were Regular on the tablet) |
| 4 Dec 2026 | Full page: the three variants, the app bar and a table; specs, usage and accessibility |
| 3 Dec 2026 | Renamed from PFP |
