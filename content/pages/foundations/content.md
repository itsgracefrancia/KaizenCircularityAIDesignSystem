---
title: Copy and content
lead: The rules for case, unwritten copy, placeholder values, units and dates, and the sample data screens share.
---
## Case

- **Sentence case** for everything: page names (drawer items, the app-bar title, side nav items), dialog titles, buttons, field labels, menu rows, progress tracker steps, table text and messages. For example: Account settings, Add user, Change email, Clear all, Save changes.
- Proper names, report names and file names keep their own case. Upper case comes only from the text style.

:::decision 14 Dec 2026
Sentence case everywhere, on the tablet and the desktop. This replaces the 3 Dec 2026 rule of Title Case for page names and dialog titles.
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

Numbers in fields; words in text. {{decision:14 Dec 2026}}

| What | In a field (pickers and typed values) | In text (tables, lists, stamps, charts) |
|---|---|---|
| A date | `02/23/25` | Fri Dec 4 |
| A date and time | A date field and a time field | Dec 4, 9:05 AM |
| A time | `02:30PM` | 9:52 AM |
| A date range | `11/09/26` → `12/01/26` | Jan 11–17, 2027 |
| Hours on a chart axis | — | 8AM |

- **Year:** a date shows its year only when it isn't this year: Dec 4, 9:05 AM, but Dec 4, 2025, 9:05 AM. Without a time, a date with a year drops its weekday: Fri Dec 4, but Dec 4, 2025. A period always keeps its year: Jan 11–17, 2027. {{decision:22 Dec 2026}}
- Months in charts and month columns read Feb ’25 (with a right single quote).
- The app-bar clock keeps its own format.
- A week or a month picked in a [Date picker](#/components/date-picker) reads in words, since it isn't typed: Jan 11–17, 2027; January 2027. {{decision:14 Dec 2026}}
- A week runs Monday to Sunday in periods, the week calendar and the Weekday picker. A calendar for a day or a range starts on Sunday. {{decision:29 Dec 2026}}

:::caution Being updated
Some component and pattern pages still show field dates, such as 02/23/25, in tables and text. Each page moves when its group is updated.
:::

## Sample data

Each platform keeps one set of sample data that all its screens share. A new screen reuses its siblings' sample data, so screens agree.
