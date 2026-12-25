# The Skipped Day

![A strip of calendar days under a strip of the moon's days, sliding](media/the-skipped-day.gif)

**[Open it](https://tringytrongy.github.io/the-skipped-day/)**

On 24 December 2026, Bengaluru woke up to a full-moon day, Purnima. Mumbai did not. By the time the Sun rose there, 30 minutes later, the moon's day had changed its name. In Mumbai that Purnima got no date at all.

The Hindu calendar names each date after the tithi, the moon's day, that is running at sunrise. A tithi is never quite 24 hours long, so some of them begin and end between two sunrises and are skipped, and some cover two sunrises and are used twice.

This page draws both kinds of day to scale, one above the other. Drag it. Jump to the next skip. Pick your city. Look up your birthday.

## How it works

- The Moon gains 12 degrees on the Sun in one tithi. I work out both positions from Jean Meeus, *Astronomical Algorithms*: chapter 25 for the Sun, and the 32 largest terms of chapter 47 for the Moon.
- Sunrise is the moment the top edge of the Sun appears over a flat horizon, with the usual allowance for bending in the air.
- Each date takes the name of the tithi at its sunrise. A jump of two names is a skip. A jump of none is a repeat.
- The strip is a canvas. Its width is time, so a short tithi is a narrow block.

No libraries and no build step.

## Measured

| | |
| --- | --- |
| Against the 49 new and full moons of 2025 and 2026 from the US Naval Observatory | within 2.1 minutes |
| Sunrise on 14 January 2026 against the Observatory, in Bengaluru, Delhi and Kolkata | within a minute |
| Shortest and longest tithi, 2000 to 2050 | 20 h 3 min, 26 h 47 min |
| Skipped and repeated in Bengaluru in 2026 | 17 and 11 |
| Dates in 2026 with a different name in Mumbai and Kolkata | 20 |

## Limits

- This is not a panchang. Do not choose a date for a ceremony with it.
- Festivals follow rules of their own. Many look at noon, evening, midnight or moonrise, not sunrise.
- Almanacs differ. Some use older tables for the Moon, and some count sunrise from the middle of the Sun. When a tithi changes within a few minutes of sunrise, mine can disagree with yours.
- It does not name the lunar month or the year.
- City sunrises use one point per city, at sea level, with no hills or buildings.
- Dates run from 1948 to 2100, all in today's Indian Standard Time.

## Run it

```
npm start
npm test
```

Then open http://localhost:4193. Ten tests.

## Read

- [Tithi](https://en.wikipedia.org/wiki/Tithi) and [Panchangam](https://en.wikipedia.org/wiki/Panchangam), Wikipedia
- [Phases of the Moon](https://aa.usno.navy.mil/data/MoonPhases) and [sunrise tables](https://aa.usno.navy.mil/data/RS_OneDay), US Naval Observatory

Fonts: [Khand and Hind](https://github.com/itfoundry), Indian Type Foundry, SIL Open Font License.

Built with Claude Code. MIT licence.
