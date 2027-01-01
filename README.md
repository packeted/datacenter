# Inside a frontier AI data center

A walkable 3D world of a frontier AI data center in rural America, from the transmission line to the chip, with a guide who shows you round. It is for [stored.net](https://stored.net).

The campus, "Mesquite Flat", is invented. Its size, layout, machines and numbers come from real ones: see `docs/NUMBERS.md`, `reports/` and the About page in the tour.

## Run it

    npm ci
    npm start          # the working copy, at the address it prints
    npm run build      # packs everything into dist/, with a lighter copy for phones

`npm run deploy` makes `dist/` public at stored.net. Only do that when Francis has said yes.

## Where things are

| | |
|---|---|
| `site/` | the page: `js/` is the engine and the world, `js/story/` is one file for each chapter |
| `site/js/plan.js` | every position on the campus, in one place |
| `models/` | the scripts that make the models; `tools/kit.mjs` and `docs/KIT.md` are what they use |
| `tools/` | pictures, walking tests, packing and the narration |
| `docs/` | how the people, models and numbers were made |

## Check it

    npm run check                       # the code loads and nothing is missing
    node tools/walktest.mjs route       # also: low, tall, walls, wander
    node tools/playtest.mjs             # plays every chapter through
    node tools/packtest.mjs             # the packed files match the originals
    node tools/flick.mjs                # flicker in every scene: dots per thousand, standing still and moving
    node tools/coplanar.mjs             # surfaces that lie in one plane and would flicker
    node tools/voice/joins.mjs          # the silence between one line and the next
    node tools/distcheck.mjs full       # also: phone, wide

## The narration

The words are in `site/js/story/`. `tools/voice/record.mjs` records them with ElevenLabs, which costs credits, and keeps the takes in `assets/voice` (not in the repository). `tools/voice/cut.mjs` turns the takes into what the page plays, and `tools/voice/said.mjs` checks what was said against what was written. If you change a spoken line, that line has to be recorded again.
