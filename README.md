# DRINKLAB — rum edition

A mobile-first reference app for a working bartender in Thailand. Twelve rums, every
detail from the research file, 129 cocktails with ratios, and a mixer that picks
drinks from that library by taste direction and strength.

- Thai is the default language; English is one tap away (the `EN` chip on any section,
  or the `ไทย / EN` switch in the header).
- Static site: plain HTML, CSS and JavaScript. No build step, no framework, no server.
- Data lives in two JSON files at the repo root and is fetched at runtime.

## Files

| file | what it is |
| --- | --- |
| `index.html` | app shell, header, bottom navigation |
| `styles.css` | the dark speakeasy theme |
| `app.js` | router, views, search, the mixer engine |
| `rum-en.json` | the source data, verbatim (12 brands, all sections) |
| `rum-th.json` | Thai overlay: `fields` keyed by data path, plus `drinks`, `methods`, `glasses` |
| `README.md` | this file |

## How the language layer works

`rum-en.json` is never modified. `rum-th.json` holds Thai text keyed by the path of
the English field it replaces, for example:

```json
"b.havana-club-3.tasting.nose": "มะพร้าวคั่ว มัสโควาโดเข้มและฟัดจ์ ..."
```

The app renders both languages for every field and CSS decides which one shows. If a
path has no Thai entry, the English is shown instead, so the app never goes blank when
a translation is missing. Adding a translation is a one-line edit to `rum-th.json`.

Cocktail ratios are not translated by hand: `app.js` parses the English ratio
(`60 ml Carta Blanca, 20 ml lime, 10 ml sugar syrup`) and rebuilds it in Thai from the
ingredient and unit lexicons in that file. Method and glass strings come from the
`methods` and `glasses` maps.

## The mixer

It scores every drink in the library against the chosen direction using the rum's own
0-5 intensity scores, the share of the spec that pulls that taste, and the recorded
pairing lists, then fits the result to the chosen strength by estimating the drink's
ABV from the rum's ABV and the dilution of its method. It does not invent recipes and
it does not pick at random; the UI says so.

## Updating the data

Replace `rum-en.json` with a newer export of the same shape and add Thai keys to
`rum-th.json` as needed. Nothing else has to change.

## Notes on the source

Where a producer does not publish a fact (fermentation length, cut points, cask size),
the data says so and the app prints that answer rather than filling the gap. Intensity
scores are inferred from cited tasting notes and ABV, not lab-measured. The Thai guest
scripts were written from the sourced facts and have not been checked by a native
speaker; the app repeats that caveat on every brand page.
