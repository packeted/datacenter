# Gigawatt

**Inside a frontier AI data center.** A 3D world you can walk around in, from the power lines on the horizon down to a single chip. It runs in the browser at [stored.net](https://stored.net).

Take the tour, in seventeen chapters with a guide. Or explore by yourself: walk up to a machine and read what it does, and click the name of the place you're in to jump somewhere else.

The campus, "Mesquite Flat", is invented. Its size, layout, machines and numbers come from real ones, above all the Stargate campus at Abilene, Texas. `docs/NUMBERS.md` says where every number comes from, and which ones we worked out ourselves. If you find a mistake, please open an issue.

## Run it

    npm ci
    npm start          # the working copy, at the address it prints
    npm run build      # packs everything into dist/, with a lighter copy for phones

`npm run deploy` makes `dist/` public at stored.net, and is only for the owner of the site.

## Where things are

| | |
|---|---|
| `site/` | the page: `js/` is the engine and the world, `js/story/` is one file for each chapter |
| `site/js/info.js` | what you read when you walk up to something, and the list of places to go |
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

The words are in `site/js/story/`. `tools/voice/record.mjs` records them with ElevenLabs, which costs credits, and keeps the takes in `assets/voice` (not in the repository). If a take comes without timings, `tools/voice/align.mjs` works them out (on a Mac, with `tools/voice/words.swift` built to `work/words`). `tools/voice/cut.mjs` turns the takes into what the page plays, and `tools/voice/said.mjs` checks what was said against what was written. If you change a spoken line, that line has to be recorded again.

## License

MIT, see `LICENSE`. Some files come from other people and keep their own terms: see `NOTICE.md`.
