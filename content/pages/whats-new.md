---
title: Decisions log
lead: Dated decisions about the design system, newest first. Each one is also on the page it changes.
---
## 29 Dec 2026

- **Which day a week starts on.** A calendar for a day or a range starts its weeks on Sunday. The week calendar and the Weekday picker start on Monday, as the week numbers do. [Calendar](#/components/calendar) · [Weekday picker](#/components/weekday-picker)
- **Three rules confirmed.** A Popover stays open on a click outside, so nothing typed is lost. Upload stays disabled until a usable file is chosen. Low keeps its own blue, apart from Information's. [Popover](#/components/popover) · [File upload](#/components/file-upload) · [Colour](#/foundations/colour)
- **`background/avatar` is removed.** The Avatar became a light tile on 19 Dec, and nothing uses the old blue any more. Use `background/chip`. [Avatar](#/components/avatar)
- **Colour and label rules confirmed.** Light mode has a white page. AI has two violets, the darker one for text. The filled Danger button darkens slightly downwards. Links and their icons share one blue. Bold lozenges have no border, Large lozenges are 26 high on both platforms, a Category lozenge's dot takes a chart colour, and AI lozenges are violet. Badges are 20 high on the tablet and 22 on the desktop. Grey lozenge text stays 4.3:1 in light mode, a known issue. [Colour](#/foundations/colour) · [Lozenge](#/components/lozenge) · [Badge](#/components/badge)
- **The remaining December rules are confirmed** as the pages give them: pop-ups, fields, charts, navigation, typography and spacing. [Components](#/components) · [Foundations](#/foundations)
- **A gauge's track stays as it is,** `background/tab-strip`. It's 1.1:1 on a card, now listed as a known issue. [KPI graph](#/components/kpi-graph)

## 23 Dec 2026

- **Dark mode is darker.** Cards go from #2a2a2a to #222222 on the same #191919 page, and the other raised surfaces move down with them: bars and panels #1d1d1d, inputs #212121, table headers #292929, chips #353535, lines #313133. Recessed boxes (`background/sunken`) go from black to #131313, the same small step below a panel as in light mode. Text on a card gains contrast: primary text goes from 14.4:1 to 15.9:1. Light mode doesn't change. [Colour](#/foundations/colour)
- **The past on a timeline is darker still in dark mode.** `chart/past-shade` goes from black at 20 % to 50 %, so the past's hour bands are darker than the future's lanes too, as they already are in light mode. Light mode doesn't change. [Timeline](#/components/timeline)
- **Something out of service has its own fill.** A new token, `background/unavailable`, fills its card or table row: #fafafa in light mode and #191919 in dark mode, a small step below the card in each. [Colour](#/foundations/colour)

## 22 Dec 2026

- **A date shows its year only when it isn't this year.** Dec 4, 9:05 AM this year, and Dec 4, 2025, 9:05 AM for another; without a time, Fri Dec 4 and Dec 4, 2025. A period always keeps its year: Jan 11–17, 2027. [Copy and content](#/foundations/content)
- **The drawer's header is the logo on both platforms.** On the desktop it was the product's name; now it's the mark at 39 and the wordmark without AI at 164 × 20, 16 apart, as on the tablet. At its full 194 the wordmark doesn't fit beside the mark. [Navigation drawer](#/patterns/navigation-drawer)
- **The past on a timeline is darker than the future in both modes.** A new token, `chart/past-shade`, shades it: near-black at 5 % in light mode, as before, and black at 20 % in dark mode, one step (1.1:1) below the lane in each. It was `text/primary` at 5 %, which turned white in dark mode and made the past lighter than the future. [Timeline](#/components/timeline)
- **The Review step's bars stay blue.** In a flow's progress tracker, current and visited bars are `background/accent` on every step, Review included. This replaces the 9 Oct rule that turned them green on Review. [Flows](#/patterns/flows) · [Progress tracker](#/components/progress-tracker)

## 21 Dec 2026

- **Chart colours reach 3:1 in both modes.** Five categories get a darker light value (cyan, green, blue, light grey and yellow) and purple a lighter dark value, so every chart colour reaches 3:1 against a card. Numbers inside chart parts take `text/on-chart` where it reads better. [Colour](#/foundations/colour)
- **Range slider: Show now.** A 2 × 12 tick in `text/primary` marks the current time on a time slider's track, 4.9:1 on the chosen part in light mode. [Range slider](#/components/range-slider)
- **A TV board template.** No app bar, a header row and table cards in the TV text styles, for status boards read from across the room. [Page templates](#/patterns/page-templates)
- **Flags sit 20 from the left and the bottom.** The content gutter, on the even scale. [Flag](#/components/flag)
- **Changing a repeating event asks which ones.** Saving a change asks the same three choices as deleting, and confirms with Primary. [Repeating events](#/patterns/repeating-events)
- **App icon: no tile.** The mark sits on whatever is behind it, in light and dark mode; it was on a white tile in both. [App icon](#/components/app-icon)

## 20 Dec 2026

- **Desktop sections, settings rows, choice rows and forms.** On the desktop a section's title sits 10 above its content (16 on the tablet), and a section in a dialog takes a smaller `Label caps` title. Settings rows are 49 high on the desktop, in a group 570 to 800 wide. In dialogs and panels, radio cards stack 10 apart, and a checked card can hold the fields its choice needs. In desktop forms, fields are Compact in panels and dialogs, pair 16 apart and stack 12 apart in a side panel; a long form is one column; and the values a form works out go in a Calculated values box at its end. [Forms](#/patterns/forms)
- **Desktop filter bar, list panel, menus and dialogs.** With no add action, a filter bar's right end can hold a view control: a period Segmented control or a Toggle field. A list of records is a card, with records grouped under bands, a row per record, and the selected one tinted with an accent bar. Menus and filter chips keep the tablet's sizes on the desktop. A dialog that confirms a deletion asks a question and confirms with Danger bold; desktop dialog footers use Compact buttons. [Dialogs](#/patterns/dialogs)
- **Seven new pattern pages.** Data visualization (choosing a chart and the rules charts share), Status colour in data, Editing in place and AI recommendations join Data; Schedules and time views and Repeating events start a Time group; Upload and download joins Flows. Patterns now give their sizes on each platform. [Patterns](#/patterns)

## 19 Dec 2026

- **Chip, Logo and Panel for both platforms.** They keep their sizes on the desktop, and their text follows the text styles: the Chip's title is `Heading` (16/20 on the desktop) and the Panel's title is `Panel title` (20/24). The Chip gains a Title property. [Chip](#/components/chip)
- **Clock and Avatar for both platforms.** The Clock hugs its text, so a longer date such as Wed Jan 13 fits, and gains a Date property. The Avatar is a light tile with a border and dark initials, 15.7:1 in light mode (the white initials were 2.2:1), and gains an Initials property. [Avatar](#/components/avatar)
- **A new text style, Initials small.** SemiBold 10/14 on both platforms, for the Row avatar's initials: at the desktop's smallest size, 12, two wide letters such as MW fill its 20 × 20 tile. [Typography](#/foundations/typography)
- **Section message and Empty state properties.** The Section message gains Title and Message properties, and its label comes with the appearance. The Empty state gains Show actions, which hides both buttons and the space they take. [Section message](#/components/section-message)
- **Breadcrumbs and Progress tracker values.** Breadcrumb separators are 6 from each side, and the Progress tracker is 53 high, both on the even scale. The tracker's steps gain Show step and Show icon, and its examples lose 6 of extra height that a page list style added. [Progress tracker](#/components/progress-tracker)
- **Desktop app shell.** The App bar is 59 high on the desktop and gains Back on pages opened from another page, buttons to related pages, and live figures before the clock. The navigation drawer is one column on the desktop, with Compact items and no icons; a section with many pages opens a page with a side nav. Page templates give desktop sizes and two new templates: Live page and Detail page. [Page templates](#/patterns/page-templates)

## 18 Dec 2026

- **Menus and pickers open above when there isn't room below.** Menus, lists, calendars, popovers and a table cell's editor open 6 below the control that opens them. When there isn't room below in the visible scroll area and there's more room above, they open 6 above; if they fit neither way, they open on the side with more room, no taller than that room, and scroll. [Motion and interaction](#/foundations/motion) · [Dropdown menu](#/components/dropdown-menu) · [Menus](#/patterns/menus)
- **The last 15s and 5s move to the scale.** Component and pattern pages take the spacing scale decided on 14 Dec: 15 → 16, 5 → 6, 9 → 10 (a filter chip's 6/9) and 3 → 4 (a timeline marker above its bars and a window under them). Parts get about 1 px more on each side, settings rows are 51 high (were 49) and the calendar is 2 wider. [Spacing](#/foundations/spacing)
- **`background/accent-soft` is removed.** Nothing used it after the active Tag moved to `background/input` on 14 Dec. [Colour](#/foundations/colour)
- **Selection controls and fields for both platforms.** Checkbox, Radio, Radio card, Toggle, Toggle field, Text field, Number field, Search field, Text area, Time picker and Date time picker keep their sizes on the desktop, and their text follows the text styles: a field with its label is 64 high on the tablet and 63 on the desktop. Their properties are named in sentence case (Show label, Show message). [Text field](#/components/text-field)
- **Menus, calendars and pagination for both platforms.** Calendar, Dropdown menu, Filter chip, Menu item, Pagination and Range slider keep their sizes on the desktop, and their text follows the text styles: a menu item with a text icon is 43 high on the tablet and 40 on the desktop. [Calendar](#/components/calendar)
- **Context selector for both platforms.** It's 352 × 39 on both, with its code and name in `Heading`. The Code and name item, Date range picker and Code field list their properties in sentence case. [Context selector](#/components/context-selector)
- **Phone field properties.** Its properties are in sentence case, with a Value, and Icon after is on or off, as on the Text field. [Phone field](#/components/phone-field)

## 17 Dec 2026

- **Hour lines.** A timeline draws a 1 px line at each hour after the first, from under the axis to the last lane, over the shading, as the desktop draws them. [Timeline](#/components/timeline)
- **A target threshold.** A value lane's threshold can be Success, `icon/success`, for a target or a target band, beside Danger for a maximum, Warning for a level to act at and Neutral for a minimum. [Timeline](#/components/timeline)
- **An unplanned stop is red.** In a day grid every outage type takes a chart category, but an unplanned stop takes `chart/stop`, the red a timeline uses for a stop. [Timeline](#/components/timeline)
- **Icon before.** A Lozenge can show a Small (16) icon before its label, in the dot's place and the label colour, such as a warning on a Danger bold lozenge for a live reading out of range. [Lozenge](#/components/lozenge)
- **A Popup can have a close.** Show close adds a close at the right of the title row, `icon/default`, for a popup that stays open until it's closed, such as one over a live reading. [Popup](#/components/popup)
- **Menus on the even scale.** A menu's padding is 6/0 (it was 5/0), and its rows have 16 at the sides and 16 after an icon (they were 15); group labels, the search row and the Clear footer follow. The Dropdown menu, Menus and Context selector pages now open menus 6 below their anchor, as decided on 14 Dec. [Dropdown menu](#/components/dropdown-menu) · [Menus](#/patterns/menus)

## 16 Dec 2026

- **Hour shading reaches the axis.** A timeline shades alternate hours from the top of its axis, as the desktop draws them; the past is still shaded under the axis only. [Timeline](#/components/timeline)
- **The now tag sits in the middle of the axis.** It was at the axis's top; the desktop centres it, and its line runs from it to the last lane. [Timeline](#/components/timeline)
- **Compact buttons on the desktop.** Besides settings rows, dense toolbars, pagination and closing a panel, the desktop uses Compact (31 high) buttons in dialog and panel footers, cards and decision cards, table cells and the period navigator. [Button](#/components/button)
- **The last settings row has no divider.** A group of settings rows has a bottom border between rows only, not under the last one. [Settings rows](#/patterns/settings-rows)
- **`tv` joins the icon set.** It shows a page as a TV board. Beside a button's label it's Small 16, like every button icon. [Icons](#/foundations/icons) · [Icon](#/components/icon)

## 15 Dec 2026

- **Three more new components, for both platforms.** [File upload](#/components/file-upload) takes one file: drop it or browse for it, and a file that can't be used shows the way a field shows an error. [Calculated values](#/components/calculated-values) shows what a form works out from its fields. The [Step list](#/components/step-list) shows a process's steps, when each was recorded and the time between them; a step not recorded yet is Pending.
- **Four new components, for both platforms.** [Tabs](#/components/tabs) switch between sections of content in one place. The [Period navigator](#/components/period-navigator) steps a view through time, and its period opens the Calendar. The [Weekday picker](#/components/weekday-picker) picks the days a weekly repeat falls on; a chosen day is filled with the accent, as in the Date picker. The [Scrollbar](#/components/scrollbar) is a 4 px thumb with no track.
- **Scrollbar colour.** `background/scrollbar` now takes `text/secondary`, as the desktop draws it (it was #878a90 and #98989f). [Colour](#/foundations/colour)
- **A delay joins its bar.** A delay starts where its bar ends, and the corners where they meet are square, so the two read as one. The bar's Join property squares its end; the delay's start is always square. [Timeline](#/components/timeline)
- **KPI graphs and timelines for both platforms.** A Bar graph can show a target and a limit: bars past the target are orange, past the limit red. A summary line can take the value's place, the legend goes above or below the chart, and a new Duration bar shows the steps of a cycle with their minutes inside. Timeline bars are 22 high with their name inside, in seven states: Done, Now, Planned, Later, Reference plan, Downtime and Stop. They replace the four appearances and the Outlined look. New: delays, windows, markers with labels, hour and past shading, value lanes and a day grid of outages. Eight colour tokens are added: `text/on-chart` and chart tokens for the timeline's states and markers. [KPI graph](#/components/kpi-graph) · [Timeline](#/components/timeline) · [Legend item](#/components/legend-item) · [Colour](#/foundations/colour)
- **When to use bold.** A bold fill is for a state that needs action now, such as a live reading that's off target. Anything else keeps its tint, even off target: behind schedule or plan, or a missed target in a summary or a past period. [Colour](#/foundations/colour)
- **KPI tiles, values, progress bars and legends for both platforms.** A Metric value box has no border, and its unit takes the value's colour. Metric values come in three sizes, Small, Default and Large, and add Danger bold for a live reading that needs action now. KPI tiles and graph cards keep the card look with Section title labels. A tile holds a Metric value or a Large Lozenge, its padding is 10/16 and its height follows its content. New: an App bar KPI and a Strip of figures. Progress bars are 6 high on both platforms (were 4) on the track colour, with a Two-part bar for a plan. Legends gain Stripes, Outline, Arrow and Icon markers and a Tint chip for a table's key; markers are 8 px and labels Body. [Metric value](#/components/metric-value) · [KPI tile](#/components/kpi-tile) · [Progress bar](#/components/progress-bar) · [Legend item](#/components/legend-item)
- **Tables and AI suggestions for both platforms.** Table rows are 39 high on the tablet and 40 on the desktop, 48 for two lines and editing; the header is 39 on both. New rows: Group header, Two lines, Editing, Add and Totals, and tables without a row menu. A totals row is bold with no fill, and the header's row menu cell is empty. A cell can be tinted Success, Warning, Danger or Low, marked Edited, Focused, or ringed as the value an AI suggestion changes. A suggested value is in Reading and violet, larger than the row's text; AI suggestions gain a Chip, a Decision card and a Pending count, with icon actions on both platforms. Table padding and the column gap are 16 (were 15). Four heights join the Spacing page: `size/table-header`, `size/table-row`, `size/table-row-tall` and `size/table-group-header`. [Table](#/components/table) · [AI suggestion](#/components/ai-suggestion) · [Tables](#/patterns/tables)

## 14 Dec 2026

- **Controls for both platforms.** Segmented controls take the button heights, Default 39 and Compact 31 (the tablet's was 32), and as many segments as fit; a Segment can show a live dot. Every field gets the same inside on both platforms: padding 16 and a 10 gap, and in a Compact field padding 10, a 6 gap and 16 icons; labels and messages sit 6 from the field. A Select can hold several values: the tags that fit, then +N. A Date picker can hold a week or a month, in words. [Segmented control](#/components/segmented-control) · [Segment](#/components/segment) · [Select](#/components/select) · [Date picker](#/components/date-picker) · [Text field](#/components/text-field)
- **Overlays for both platforms.** A new Popover holds a short form or a choice list, with Cancel at the left and the action at the right. Tooltips and Popups can have a pointer, and a key longer than a label moves from a Tooltip to a Popup. X-large dialogs are 1000 wide, and Full-screen dialogs keep a 6 px margin. Padding and gaps in Tooltip, Popup, Flag and Modal dialog move to the even scale. [Popover](#/components/popover) · [Tooltip](#/components/tooltip) · [Popup](#/components/popup) · [Flag](#/components/flag) · [Modal dialog](#/components/modal-dialog)
- **Labels for both platforms.** Lozenges are 19 high on the tablet and 22 on the desktop, with a Large size (26) for live screens, and gain a bold for every tone, Category, AI and an icon after the label. The active Tag is white with blue text, 6.4:1 (it was under 4.5:1 inside an active filter chip), and tags sit 6 apart. A Badge can hold a short value, such as a time. Two heights join the Spacing page: `size/lozenge` and `size/lozenge-large`. [Lozenge](#/components/lozenge) · [Tag](#/components/tag) · [Badge](#/components/badge)
- **Button: Danger bold, AI, Selected and the Row menu.** Danger bold confirms a deletion and, icon-only, flags a value outside its limits. AI is an icon-only button for an AI recommendation. A Default button that turns something on and off has a Toggle, and is Selected when on. The Row menu is a 28 × 28 button for a table row's actions. Padding is 10/16 and the gap 6, so an icon-only Default button is 48 × 39 (was 46 × 39). [Button](#/components/button)
- **Motion is the same on both platforms.** The drawer slides in from the left over 50 ms, and Success and Information flags may close after 8 s, on the tablet and the desktop. Menus and pickers open 6 below their anchor (it was 5), on the spacing scale. [Motion and interaction](#/foundations/motion)
- **No desktop text style is smaller than its tablet version.** The timer card's countdown gets its own style, Timer (40/57), and Glance value is 28/30 on both platforms. On the desktop, Field label, Read-only label and Section title are 14/18 (they were 12/14) and Initials 16/20 (it was 14/18). [Typography](#/foundations/typography)
- **TV boards get three text styles of their own:** TV label (SemiBold 32/40), TV value (Medium 64/72) and TV hero (Medium 128/136). They are only for TV boards and have the same size on every platform. [Typography](#/foundations/typography)
- **Icons: one set for the tablet and the desktop.** Five icons join it: `grid_view`, `history`, `drag_indicator`, `call_split` and `upload_file`. `drag_indicator` picks up a card to move it anywhere; `drag_handle` still reorders a list row up or down. Every icon inside a lozenge or chip is Small 16, so the Filter chip's icons are 16 (they were 19). [Icons](#/foundations/icons)
- **Text styles differ by size only.** Weight and letter spacing are now the same on both platforms: Title is SemiBold, Key value Medium, Section title Medium, Symbol Regular with no letter spacing, Tag and Tag strong 4 %, Badge and Initials SemiBold. No style uses Bold. [Typography](#/foundations/typography)
- **Sentence case everywhere,** page names and dialog titles included, on both platforms. This replaces the 3 Dec Title Case rule. [Copy and content](#/foundations/content)
- **Dates: numbers in fields, words in text.** Pickers and typed values keep 02/23/25 and 02:30PM; tables, lists, stamps and charts read Fri Dec 4, Dec 4, 9:05 AM, 9:52 AM and 8AM. This replaces the 3 Dec date rule. [Copy and content](#/foundations/content)
- **Spacing in steps of 2.** One scale, 0 to 40 in steps of 2, for every padding and gap, inside parts too. Nine spacing tokens point to it: the page margin and the table column gap are now 16 (were 15), the icon-and-text gap 6 (was 5). Spacing inside components was outside the standard (14 Oct); it now follows the scale. [Spacing](#/foundations/spacing)
- **Two control heights:** Default 39 and Compact 31. The tablet uses Default; the desktop uses Compact in panels, dialogs and tables. [Spacing](#/foundations/spacing)
- **Named radii,** with the same values: default 5, pill 999, group 8, full-screen 15, small 2 and swatch 3. [Shape and borders](#/foundations/shape)
- **One set of text styles for the tablet and the desktop.** 25 styles, named the desktop's way (Body, Body strong, Label caps, Heading, Title …), each with a tablet value and a desktop value for its size, line height, tracking and weight. One style per role, and the old names are listed on [Typography](#/foundations/typography). [Typography](#/foundations/typography)
- **Field labels, read-only labels and badges are in sentence case,** as typed, on both platforms. [Typography](#/foundations/typography)
- **One colour set for the tablet and the desktop.** Every colour token has a new name: what it colours, then what it means (`background/success-subtle`, `text/danger`, `icon/warning`, `border/information`). 121 tokens replace the tablet's 107, and the old names are listed on [All tokens](#/foundations/tokens). [Colour](#/foundations/colour)
- **Every meaning meets 4.5:1 on its own tint.** Tints are all 15 %, Warning text is darker (#9f5d00) and dark-mode Danger text lighter (#ff7b74). Low (below range) and AI join Success, Information, Warning, Danger and Neutral. [Colour](#/foundations/colour)
- **One filled red,** #e0202a in both modes (4.8:1 with white), for every red fill that carries text or an icon. [Colour](#/foundations/colour)
- **Twelve chart categories,** up from four, and a far-below colour. [Colour](#/foundations/colour)

## 4 Dec 2026

- **Five data and input components:** [Range slider](#/components/range-slider), [Metric value](#/components/metric-value), [Legend item](#/components/legend-item), [Timeline](#/components/timeline) and [AI suggestion](#/components/ai-suggestion), with the `auto_awesome` icon for a value the AI suggests. [Components](#/components)
- **The Calendar picks a week or a month** as well as a day. The Date picker opens it, so there's no separate field for a period. [Calendar](#/components/calendar)
- **Five more components:** [Modal dialog](#/components/modal-dialog), [Popup](#/components/popup), [Table](#/components/table) (its rows and cells), [Filter chip](#/components/filter-chip) and [Bulk action bar](#/components/bulk-action-bar). [Components](#/components)
- **Dialog widths:** Small 400, Medium 600, Large 800 and X-large 968. Today's 504-wide tablet dialogs move to Medium 600 when those screens are next changed. [Dialogs](#/patterns/dialogs)
- **Twelve new components:** [Date picker](#/components/date-picker), [Time picker](#/components/time-picker), [Date time picker](#/components/date-time-picker), [Panel](#/components/panel), [Badge](#/components/badge), [Spinner](#/components/spinner), [Progress bar](#/components/progress-bar), [Skeleton](#/components/skeleton), [Tooltip](#/components/tooltip), [Flag](#/components/flag), [Empty state](#/components/empty-state) and [Breadcrumbs](#/components/breadcrumbs), and a one-month [Calendar](#/components/calendar). Three new groups: Layout and structure, Loading, and Overlays and layering. [Components](#/components)
- **Dropdown menu:** Dropdown item gets Checkbox and Radio types, a Danger appearance and a Disabled state; menus get group labels, a search field and a Clear footer. The selector row is now the Code and name item. [Dropdown menu](#/components/dropdown-menu)
- **Panel or dialog:** a Panel to view or edit one item, or for a short task, while the page stays in view; dialogs for adding, confirmations and anything that needs full attention. Today's Edit dialogs stay as they are. [Panel](#/components/panel)
- **Flags** show at the bottom left and stack. Success and Information may close after 8 s; Warning and Error stay until closed. [Flag](#/components/flag)
- **Tooltips** hold a short text label only, and never anything essential: touch screens don't show them. [Tooltip](#/components/tooltip)
- **The Segment's count is a Neutral Badge.** [Badge](#/components/badge)
- **Three new tokens:** `surface/skeleton` and `surface/skeleton-subtle` for the Skeleton, and `surface/menu-hover` for hover on menu rows, which now shows in light mode too. `surface/hover` stays for the floating action panel. [All tokens](#/foundations/tokens)

## 3 Dec 2026

- **Components renamed,** with matching variant names and new groups: Status Tag is now [Lozenge](#/components/lozenge), Callout is [Section message](#/components/section-message), Switch is Toggle, Text Input is [Text field](#/components/text-field), Dropdown is Select, Context Menu is Dropdown menu, Navigation Button is Menu item and Stepper is Progress tracker. Button types are now appearances, and the two text-link types are now [Link](#/components/link). [Components](#/components)
- **The card table is the table design on every platform:** a card with a 1 px border and radius 5, a header band, status as a pill with a dot, category as an upper-case tag. [Tables](#/patterns/tables)
- **Legends only with a graph.** A colour key under a table counts as a legend. [Colour](#/foundations/colour)
- **Case:** Title Case for page names and dialog titles; sentence case for everything else. [Copy and content](#/foundations/content)
- **Dates:** 02/23/25 at 02:30PM everywhere except the app-bar clock and month labels. [Copy and content](#/foundations/content)
- **Dialog background:** black 50 % for every dialog and the drawer. [Motion and interaction](#/foundations/motion)
- **Default dialog height:** it hugs its form. [Dialogs](#/patterns/dialogs)
- **Tall pages:** the screen keeps its height and the content column scrolls. [Build a screen](#/get-started/build-a-screen)
- **This site:** version 0.1.

## 4 Nov 2026

- **Unwritten copy** goes in [square brackets]. [Copy and content](#/foundations/content)

## 28 Oct 2026

- **Three dialog types:** Default, Full-screen and Loading. [Dialogs](#/patterns/dialogs)

## 21 Oct 2026

- **Faceted filter** in list panels: checkboxes with counts, active count Tags and “Clear”. [List panel](#/patterns/list-panel)

## 16 Oct 2026

- **No raw hex:** every colour is a token. [Colour](#/foundations/colour)

## 14 Oct 2026

- **Spacing inside components** isn't part of the standard; layout spacing is. [Spacing](#/foundations/spacing)

## 13 Oct 2026

- **Labels:** `label/default` on inputs, `label/header` for section and group headers. [Typography](#/foundations/typography)
- **Dark mode uses neutral greys** (with 9 Oct). [Colour](#/foundations/colour)

## 9 Oct 2026

- **No background blur.** [Elevation](#/foundations/elevation)
- **Dark mode uses neutral greys.** [Colour](#/foundations/colour)
- **Progress tracker:** on the Review step the bars turn green. [Flows](#/patterns/flows)
