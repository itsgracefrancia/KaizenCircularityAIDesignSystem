---
title: Build a screen
lead: The steps from an empty screen to a checked one. They hold on every platform; the tablet's values are in the note at the end.
---
1. **Pick the page template** ([Page templates](#/patterns/page-templates)) or, for a dialog, the dialog type ([Dialogs](#/patterns/dialogs)).
2. **Start from the nearest existing screen** with that template instead of a blank one. It brings the shell, tokens, text styles and behaviour.
3. **Set the app bar** ([App bar](#/patterns/app-bar)): the title is the page name; add the Context selector when the page is about one location or unit; page controls go before the user controls.
4. **Set the side nav,** where the template has one: only the current item is selected.
5. **Build the content from sections** ([Section](#/patterns/section)), with the other patterns.
6. **Use the system only:** its components, colour and spacing tokens, text styles and elevation styles ([Foundations](#/foundations)).
7. **Fit the width:** nothing runs past the right edge. Tables fill their body; a wide table scrolls sideways inside it, with a fixed left column ([Tables](#/patterns/tables)).
8. **Wire the behaviour** ([Motion and interaction](#/foundations/motion)): the drawer, menus and dialogs open and close as specified.
9. **Check it** ([Check before showing](#/get-started/checklist)), then look at it as a whole before showing it.

:::platform Tablet values
- **Screen:** 1194 × 834, landscape; app bar 69, main area 765.
- **Templates:** A full-width body, B side nav + content, C list panel + content, D task flow, or a sign-in screen. Dialogs: Default, Full-screen or Loading.
- **App bar:** the Chip shows the page name; a Context selector if the page is about one location or unit; page controls go before the Clock.
- **Tall pages:** the screen keeps its height and the content column scrolls.
:::

:::platform Desktop values
- **Screen:** 1536 × 864; app bar 59, main area 805.
- **Templates:** A full-width body, B side nav + content, C list panel + content, E live page or F detail page. Dialogs: Default, Full-screen or Loading.
- **App bar:** as on the tablet, with Back on a page opened from another page and the live figures before the Clock.
- **Controls:** Default (39) for page-level controls; Compact (31) in panels, dialogs and tables.
- **Tall pages:** the screen keeps its height and the content scrolls.
:::
