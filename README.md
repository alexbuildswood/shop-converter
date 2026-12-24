# Shop Converter

A one-page measurement and calculator app for the wood shop. No dependencies, no
build step, and it works with the wifi off.

## Tools

- **Measurements**: titled sizes in one list, split by project (or Unsorted), with project filters,
  batch saving, check-off, search, copy, and paste from notes (one per line, like
  `Shelf: 24 1/4 x 11 x 3/4 (oak)`; a line starting with # names a project)
- **Converter**: mm, cm, inches and feet, any format in, every format out, with quick-add buttons
- **Tape calculator**: + − × ÷ with fractions, feet and mm mixed together
- **Equal spacing**, **Divide and center**, **Angles** (miters, tapers, square check)
- **CNC feeds**: SpeTool's charts built in, plus any other bit: feed, chip load, stepover, passes, ball nose ridge height
- **Laser**: saved settings and job time
- **Board feet**: waste, saved species prices, running tally
- **Wood movement**: chart of seasonal change by species
- **Shop charts**: drill bits, screw holes, lumber sizes

## Update it on GitHub

1. Open the `shop-converter` repo, then Add file → Upload files.
2. Upload every file in this folder, icons included, over the old ones. Commit.
3. Wait a minute, then open the app twice. The first open downloads the new
   version and the second one shows it.

You no longer need to change the cache name when you edit `index.html`.

## Where the numbers come from

- Wood movement: USDA Wood Handbook, Table 13-5. Mesquite, padauk and purpleheart
  flatsawn figures are from the NWFA. Imported quartersawn figures are approximate.
- SpeTool bits: SpeTool's own feed and speed charts (spetools.com).
- Other bits, chip load: Freud's solid carbide chart. Slowing down for deep passes: Amana Tool.
- Screw holes: McFeely's drilling chart.

Everything you save (measurements, history, prices, tally, laser settings) stays in the browser on
that device. Clearing site data erases it.
