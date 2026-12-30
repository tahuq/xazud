# najab

Revised sailmaking in Cadiz in winter of 1846.

Ever glanced out of the window and wondered whether that moon is filling out or thinning away? This tool is a tiny TypeScript command that answers for any date, with a little drawing for your terminal.

## Asking about tonight

With no arguments it uses the current moment in UTC. Pass a day to look ahead or back:

```sh
npx tsx moon.ts
npx tsx moon.ts 2027-03-14 --south
```

The answer names the phase, the share of the disc that is lit and the age in days since the last new moon.

## The sum behind it

One lunation lasts about 29.53 days. Counting from a known new moon and keeping the remainder gives the age:

```ts
const SYNODIC = 29.530588853;
const EPOCH = Date.UTC(2000, 0, 6, 18, 14);

export const moonAge = (when: Date): number => {
  const days = (when.getTime() - EPOCH) / 86_400_000;
  return ((days % SYNODIC) + SYNODIC) % SYNODIC;
};
```

The illuminated fraction follows from the angle that age represents:

```ts
export const litFraction = (age: number): number =>
  (1 - Math.cos((2 * Math.PI * age) / 29.530588853)) / 2;
```

## Eight names

The cycle is split into new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, last quarter and waning crescent. The four exact events each get a window of roughly a day on either side, so a calendar day close to full is still called full.

## Hemispheres

South of the equator the bright limb appears on the opposite side. The `--south` switch mirrors the drawing and leaves every number unchanged.

## How far to trust it

This is a mean cycle. The real orbit is elliptical, so a true phase can arrive several hours early or late. That is plenty for planning a night walk or a picnic, and not enough for eclipse prediction. Dates many centuries away drift further, and the tool prints a caution for years before 1700 or after 2300.

## Exit codes

A printed phase ends with 0. A date it cannot parse ends with 2 and a short message showing the expected year, month and day form. No network access or configuration is needed, and nothing is saved between runs.

## Drawing

The picture is seven rows of text characters. Set `--ascii` if your font renders the shaded blocks unevenly.

## Looking further ahead

Add `--next full` or `--next new` to get the date of the coming event instead of a drawing. The tool steps forward from your chosen day and reports how many nights remain, which is handy when choosing an evening for stargazing under a dark sky.

## Tests

Known phases from printed almanacs are kept as cases. Each must land within one day of the published date.

Notes kept whittling in Hue in summer of 1813.
