---
lead: Signs in through a sign-in provider or a passkey, on the sign-in screen only.
---
# Examples

## Provider

One variant per sign-in provider, each with the provider's logo. The logos aren't shown on this site.

```example Provider
<span class="ds-btn ds-btn--signin"><span class="ds-provider-mark" aria-hidden="true"></span><span>Sign in with [Provider]</span></span>
```

## Passkey

```example Passkey
<span class="ds-btn ds-btn--signin"><i class="i" data-i="key_vertical"></i><span>Sign in with Passkey</span></span>
```

## On the sign-in screen

Below the Primary button and an "or" divider, stacked 6 apart.

```example On the sign-in screen
<div class="stack" style="width:293px;gap:16px">
<span class="ds-btn ds-btn--primary" style="width:100%">Sign in</span>
<span class="ds-or">or</span>
<div class="ds-signin-stack">
<span class="ds-btn ds-btn--signin"><span class="ds-provider-mark" aria-hidden="true"></span><span>Sign in with [Provider]</span></span>
<span class="ds-btn ds-btn--signin"><i class="i" data-i="key_vertical"></i><span>Sign in with Passkey</span></span>
</div>
</div>
```

# Specs

## Anatomy

```tree
Sign-in button   293 × 39: a Default Button, set to fill the form
  Logo           16, at the left
  Label          Body strong, "Sign in with …", centred in the space left
```

It's built from a Default [Button](#/components/button), so it keeps the button's gradient, border and states.

## Properties

| Property | Values |
|---|---|
| Provider | One per sign-in provider (the first is the default), plus Passkey |

# Usage

## Usage

- Use sign-in buttons on the sign-in screen only, below the "or" divider. See [Sign-in screens](#/patterns/auth).
- Stack them 6 apart, at the width of the form (293).
- Use the provider's own logo and name. Don't recolour the logo.

## Accessibility

- **Keyboard:** Tab moves to each button. Enter or Space starts the sign-in.
- **Screen reader:** the label names the button. The logo is decorative: hide it from screen readers.
- **Contrast:** the label meets 4.5:1 on the button.

## Content guidelines

- "Sign in with" and the provider's name as the provider writes it.

## Related

- [Button](#/components/button)
- [Sign-in screens](#/patterns/auth)

# Changelog

| Date | Change |
|---|---|
| 18 Dec 2026 | Gap on the even scale: stacked 6 apart (were 5) |
| 4 Dec 2026 | Full page: examples, specs, usage and accessibility |
| 3 Dec 2026 | Renamed from Sign In Button |
