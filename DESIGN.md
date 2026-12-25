---
name: The Skipped Day
description: A printed wall calendar drawn to the scale of time.
colors:
  ink: "#1b1f4b"
  red: "#c8102e"
  sun: "#ffc629"
  wall: "#b9dccf"
  paper: "#ffffff"
  ink-alt: "#262b62"
  moon-shade: "#343a78"
  moon-face: "#fdf3d6"
  moon-sea: "#d9cba6"
  moon-crater: "#fffaf0"
  night: "#464a80"
  day: "#ffd65c"
  wall-hover: "#d8ece5"
  paper-hover: "#eef6f3"
  paper-tint: "#eaf3f0"
  red-hover: "#a10a22"
typography:
  display:
    fontFamily: "Khand, sans-serif"
    fontSize: "clamp(3rem, 5.4vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.9
  headline:
    fontFamily: "Khand, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.98
  title:
    fontFamily: "Khand, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hind, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.1
rounded:
  none: "0px"
components:
  button:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.3rem 1rem 0.15rem"
    height: "2.75rem"
  button-hover:
    backgroundColor: "{colors.wall-hover}"
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
  city-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  city-row-hover:
    backgroundColor: "{colors.paper-hover}"
  city-row-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  calendar-day:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  calendar-day-repeat:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
---

# Design System: The Skipped Day

## Overview

**Creative North Star: "The kitchen-wall calendar, drawn to scale"**

One page that shows why the Hindu calendar skips some lunar days and repeats others, and why two cities can disagree. It borrows from a printed tear-off calendar: a mint wall, white sheets, ink blue, print red and a flat yellow. The voice is plain, loud and exact.

The centre of the page is a canvas strip in which time runs to the right. The moon's days sit on top, a band of day and night in the middle, and tear-off date sheets below. A line at each sunrise joins a sheet to the moon's day it finds. Under the strip the same facts are said in words, then compared across six cities, then laid out for a whole year.

**Key characteristics:**

- Width is time. A block is as wide as the span it stands for.
- Flat colour, square corners, hard rules.
- Every name and time is computed, none typed into the strip or tables. (The explanatory article does quote fixed figures.)
- Skips and repeats are told in words as well as colour.

Rejected: horoscope apps, gold mandalas, starry gradients, temple clip art.

## Colors

A small printed palette: one dark, two signal colours, a wall and paper. Light scheme only.

### Primary

- **Ink** (`#1b1f4b`): all text, borders, rules, moon blocks, sheet headers, selected city. Also the theme colour.
- **Print red** (`#c8102e`): skipped names, Sundays, the page title and the "Next skip" button.

### Secondary

- **Sun yellow** (`#ffc629`): repeated names, sunrise flags and half-discs, the selected city's zoom tag, text selection.

### Neutral

- **Wall mint** (`#b9dccf`): page and canvas background, dividers between moon blocks, outline of the torn stub.
- **Paper white** (`#ffffff`): sheets, city rows, year section, text on ink and red.
- **Ink alternate** (`#262b62`): every second ordinary moon block, so neighbours separate.

### Canvas only

- **Night to day** (`#464a80` to `#ffd65c`): the day band, mixed per column by the sun's height near rise and set.
- **Moon** (`#343a78` shade, `#fdf3d6` face, `#d9cba6` seas, `#fffaf0` craters).

### Hover tints

`#d8ece5` on outline buttons, `#eef6f3` on city rows, `#eaf3f0` on calendar days and key swatches, `#a10a22` on the red button.

### Named Rules

**The Two Signals Rule.** Red means skipped (or Sunday, as on a printed calendar). Yellow means repeated, or sunrise. Do not spend either on decoration.

Red on wall mint is about 4:1, so use it there only for large Khand text or filled shapes.

## Typography

**Display:** Khand (700, with 500 for calendar numerals), falling back to sans-serif.
**Body:** Hind (400 and 600), falling back to system-ui, sans-serif.
Both are self-hosted WOFF2 under the OFL, with `font-display: swap`; Khand 700 Latin is preloaded.

**Character:** a condensed heavy face that reads like calendar print, over a plain humanist body.

### Devanagari

Tithi names appear in Devanagari on the date sheets, above the romanised name. They use Khand 700 through a second `@font-face` of the same family limited to `U+0900-097F, U+200C-200D`, so one font string covers both scripts. Only weight 700 has a Devanagari file; set no Devanagari in other weights or in Hind. The canvas loads a Latin and a Devanagari sample, then repaints.

### Hierarchy

- **Display** (700, `clamp(3rem, 5.4vw, 5rem)`, 0.9): page title, in red. 2.9rem below 820px.
- **Headline** (700, `clamp(2.5rem, 4.4vw, 4rem)`, 0.98): what the focused date is called. Red when skipped; on a yellow block when repeated.
- **Year** (700, 3.4rem, 1): year heading.
- **Title** (700, 2.1rem, 1.05): article headings.
- **Month** (700, 1.7rem, 1): month names.
- **City value** (700, 1.4rem, 1): tithi name in a city row and the change line.
- **Lead** (400, 1.1875rem, 1.55, max 40rem): explanation of the focused date. 1.0625rem below 820px.
- **Body** (400, 1.0625rem, 1.55): article (max 40rem), notes.
- **Label** (600, 1.0625rem): buttons, inputs, header standfirst, status lines.
- **Calendar numeral** (Khand 500, 1.25rem; 700 on marked days).

Canvas sizes are multiples of a scale unit `u` (see Layout) and shrink to fit their block. Text that still does not fit is dropped.

Headings use `text-wrap: balance`. Sunrise times in the city table use tabular figures.

## Layout

Full-width bands with no card container. Side padding is one token, `clamp(1rem, 3vw, 3rem)`. Order:

1. **Header:** grid `auto minmax(18rem, 34rem)`, title beside standfirst.
2. **Strip:** full bleed, height `clamp(24rem, 62svh, 42rem)`.
3. **Controls:** wrapping flex row, 0.6rem gap, birthday field pushed right.
4. **Desk:** grid `minmax(0, 1.25fr) minmax(20rem, 1fr)`: words left, cities right.
5. **Year:** white band; months in `repeat(auto-fill, minmax(15.5rem, 1fr))`, days in seven columns.
6. **Article:** centred column, max 40rem.

### Breakpoints

- **1180px and below:** birthday field loses its right push; error text aligns left.
- **820px and below:** header and desk become one column; strip is `54svh`, min 22rem; control buttons flex to fill; calendar days are at least 2.75rem tall; smaller title and lead.

### Canvas geometry

- Bands, as fractions of height: moon days `0` to `0.36h`; day band `0.36h` to `0.53h`; gap with ruler to `0.6h`; sheets from `0.6h` to `h - 22u`.
- `u = min(1.15, cssHeight/540, 0.55 + cssWidth/1100) * dpr`, with device pixel ratio capped at 2.
- Week view: one day is `w / 7.6` pixels, held between 104 and 190 CSS px.
- Sunrise view: one day is at least `5200u`, or `w / 0.085` below 900px CSS width and `w / 0.115` above.
- A label sits in the middle of its block, or in the middle of the visible part when the block is wider than about half the screen.

## Elevation & Depth

Flat. There are no drop shadows. Depth appears only as print objects: each date sheet has two outlined sheets offset behind it, like a pad. The one `box-shadow` is the ink ring around the focused canvas.

## Shapes

Square corners everywhere (`border-radius: 0`). Borders are 2px ink on buttons and inputs; a 4px ink rule marks the name change in the city table. Curves are reserved for the sky: moons and the rising half-disc. Pointed and torn edges are reserved for flags and the stub.

## Components

### The canvas strip

- **Moon blocks:** one per tithi, in ink and ink alternate, split by a 2u mint divider. A skipped one is red, a repeated one yellow with ink text. Each holds a moon at its phase, the name, then its length, "Two sunrises", or "No sunrise" (with start and end times in week view; "No sunrise in {city}" in close view). The moon and name grow slightly as the view zooms in.
- **Day band:** columns mixed from night to day colour, closed by a 4u ink rule above and 3u below.
- **24 h ruler:** ink line between consecutive sunrises with "24 h" in the middle (Hind 600, 15u). Week view only. It is the yardstick against the moon's uneven blocks.
- **Sheets:** one per date, sunrise to sunrise, white with a 1.5u ink border and two sheets behind. A 30u header carries weekday and month: yellow for both dates of a repeated name, else red on Sunday, else ink. Below: a large date numeral (red on Sunday), Devanagari name, romanised name, and "Shukla, waxing" or "Krishna, waning". The second date of a pair says "the same name again" and its header reaches 11u back to the first.
- **Sunrise flags:** at each sunrise an ink line runs from the moon blocks to the sheet, with a yellow half-disc (13u radius, ink edge) on the day band and a yellow pennant above it. The pennant points into the larger part of the moon block it finds.
- **Torn stub:** for a skipped tithi, a narrow red strip with a zigzag foot and mint outline at the start of the next date, lettered sideways "{name}: no date".
- **Other-city flags:** close view only; short white pennants at each other city's sunrise.
- **Zoom tags:** close view only. City and sunrise time in ink boxes with white Hind, stacked in up to four rows below the moon blocks' edge; the selected city is yellow with ink text. The minute each name begins sits at the top in a white box, Khand 40u, kept on screen.

### Buttons

- **Outline (default):** 2px ink border, transparent, Hind 600, min height 2.75rem, square. Disabled at 40% opacity.
- **Primary:** red fill and border, white text. Used once, for "Next skip".
- **Year arrows:** 2.75rem wide, Khand 2rem.
- **Date input:** same border and height, white, with its label beside it and a status line for out-of-range years (1948 to 2100).

### City table

Six full-width white buttons in a `1.2fr 0.7fr 1.2fr` grid: city, sunrise time, tithi name. 3px apart. Rows are ordered by sunrise. The selected city is ink with white text (`aria-pressed`). When the cities disagree, a line with a 4px ink top rule, "{time}  {name} ends", sits between the two groups, and the heading says they do not agree.

### Year calendar

Months with a Khand name and a Sunday-first initials row. Days are borderless buttons.

- **Sunday:** red numeral.
- **Skip:** bold numeral with a 6px red bar just right of the day, marking that a name fell between it and the next.
- **Repeat:** yellow fill, ink bold numeral, on the date that has the same name as the day before. This overrides Sunday red.
- **Current date:** 3px ink outline inside the cell (`aria-current="date"`).

A key repeats the two marks with words, and a status line counts the year's skips and repeats.

## Motion

Motion only moves the strip through time or zoom.

- Position and zoom ease exponentially (`1 - exp(-5 dt)`); zoom is interpolated on a log scale. Frames stop when at rest.
- Jumps of more than 400 days are instant.
- Dragging tracks the pointer directly, with a grab and grabbing cursor. Vertical page scroll and pinch zoom still work on touch.
- With `prefers-reduced-motion: reduce`, every move is instant and scrolling into view is not smooth.

There are no entrance animations and no CSS transitions.

## Accessibility

- The strip is focusable (`role="application"`), labelled with its keys: left and right move a day, Page Up and Page Down 30.
- The headline and paragraph below say what the strip shows. A polite live region announces once, when the strip comes to rest.
- Skip and repeat are written out, and each calendar day's `aria-label` includes its name and state.
- In the calendar only skip and repeat days are tab stops; other dates are reached with the strip's arrow keys or the date field.
- Focus is a 3px ink outline; on the canvas, a white inner outline with an ink ring.
- In forced-colours mode, buttons and marked days get system borders and the selected city uses `Highlight`.
- Without JavaScript a message explains that the Moon cannot be worked out.

## Do's and Don'ts

### Do

- Make every width on a timeline proportional to time.
- Work names and times out from the sky model.
- Pair each colour signal with words.
- Say plainly where an almanac may differ, and that all times are Indian Standard Time.
- Keep corners square and fills flat.
- Keep targets at least 2.75rem where the layout allows.

### Don't

- Don't add mandalas, gold, starry gradients, temple art or horoscope styling.
- Don't add drop shadows or rounded cards.
- Don't use red or yellow as ornament.
- Don't set red body text on the mint wall.
- Don't add motion that does not move through time or zoom.
- Don't present the page as a panchang or as advice for choosing dates.
