---
title: Copy and content
lead: The rules for case, unwritten copy, placeholder values, units and dates, and the sample data screens share.
---
## Case

- **Title Case** for page names (drawer items, the app-bar title, side nav items) and every dialog title: Add User, Set Up Authentication App, Change Email. Minor words such as to, of and and stay lower case.
- **Sentence case** for everything else: buttons, field labels, menu rows, progress tracker steps, table text, messages. For example: Clear all, Generate new, Save changes.
- Proper names, report names and file names keep their own case. Upper case comes only from the text style.

:::decision 3 Dec 2026
Title Case for page names and dialog titles; sentence case for everything else.
:::

:::do
<span class="ds-btn">Clear all</span><span class="ds-btn ds-btn--primary">Generate new</span>
---
Write buttons in sentence case.
:::
:::dont
<span class="ds-btn">Clear All</span><span class="ds-btn ds-btn--primary">Generate New</span>
---
Don't use Title Case on buttons.
:::

## Unwritten copy

Copy that isn't written yet goes in [square brackets]. Generic words such as “Option” are deliberate. {{decision:4 Nov 2026}}

## Placeholder values

Placeholders keep the format and width of the real value: `XX.X`, `X.XX`, `XX%`, `+X.X%`, `$ XX.XX / lb`, `XXXXXXXX`.

## Units

- In an input: in its unit box (lbs, kg, %, hrs).
- In text: the value, a space, then the unit: 6,000 lbs; 6.00 %; $ XX.XX / lb.
- Thousands separators always.

## Dates and times

| What | Format |
|---|---|
| A date and time | `02/23/25 at 02:30PM` |
| A date alone | `02/23/25` |
| A time alone | `02:30PM` |
| Exceptions | The app-bar clock keeps its own format; month labels in charts and month columns read Feb ’25 (with a right single quote) |

Component defaults follow the rule too. {{decision:3 Dec 2026}}

## Sample data

Each platform keeps one set of sample data that all its screens share. A new screen reuses its siblings' sample data, so screens agree.
