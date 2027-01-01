# The dog world and the desk

Built by `node tools/build.mjs dogs` from `models/dogs.mjs`: the dogs (`site/data/dogpack.bin`, 28 s; `DOGS=0` leaves them as they are) and the things on and round the desk (`site/data/dogs.bin`, `site/tex/l_dogs.webp`). Pictures taken in the park itself: `site/tex/dog_photo1.jpg`, `dog_photo2.jpg`, `dog_game.jpg`, and a ten-second film for the laptop, `site/data/doggame.mp4`. Nothing was downloaded. Try it at `/dev/dogs.html` (park), `?m=dogs` (the breeds in a row), `?m=desk`.

## The park, `site/js/dogworld.js`

`const D = await dogworld(W); W.studio.add(D.group)`. About 9 m across, front at +z, where the lake is cut open like an aquarium.

- `D.run(mode, u)` sets everything from `'grow' | 'bug' | 'fix' | 'done'` and u 0 to 1, in any order. `D.secs` says how long each part is meant to last (19, 17, 14, 15 s): at other lengths the dogs run faster or slower. At u = 1 of grow and done the dogs go on by themselves.
- Without `run`: `D.stage(k)`, `D.bug(on)`, and time passes through `D.tick(dt, t)`.
- `D.code`: 71 lines of the park's own source, word for word. `D.fix`: the line that was wrong, before and after.
- While it is visible it sets finer shadows, AO radius and exposure, and puts them back when hidden. `D.dispose()` takes everything away.

## The desk, `site/js/desk.js`

`const K = await desk(W); W.studio.add(K.group)`. `K.run('ask' | 'think' | 'done', u)`, or a page by hand: `K.screen({ mode: 'ask', typed })`, `{ mode: 'think', secs }`, `{ mode: 'code', lines: D.code, n }`, `{ mode: 'game', texture }`, `{ mode: 'done', text }`. The lamp light replaces the studio's while the desk is visible.

## Cameras that suit (x, y, z, looking at x, y, z, angle)

| shot | from | to |
|---|---|---|
| desk, ask | 2.25, 1.15, 2.15, .72, .45, .1, 38 (the sleeping dog) | .04, 1.08, .52, 0, .872, -.12, 36 |
| think | -.2, 1.12, .62, 0, .87, -.12, 36 | -.08, 1.09, .54, 0, .87, -.12, 36 |
| grow | 6.4, 5.6, 10, .1, -.25, .3, 40 | -3.4, 4.2, 9.8, .2, -.2, .4, 40 |
| bug | 3.4, 1.7, 8.9, 1.1, -.25, 2.6, 36 | 1.7, .2, 8.1, 1.3, -.42, 3.3, 28 |
| fix | 1.7, .2, 8.1, 1.3, -.42, 3.3, 28 | 2, 1.2, 8.4, 1.6, -.05, 2.9, 35 |
| done | 5.2, 1.5, 8.8, .3, .05, .6, 38 | -4.6, 1.4, 8, .2, .05, .5, 38 |
| cost, desk done | .05, 1.09, .54, 0, .872, -.12, 36 | 2.25, 1.15, 2.15, .72, .45, .1, 38 |

Bug and fix must look from the front (z about 8): from above, the dog on the bed of the lake is hard to see.

## Known weaknesses

- Closer than about 1 m the coats are soft and the collars sit loosely; some fur edges are ragged.
- The film on the laptop is a recording: if the park changes, record it again. There is no live `D.snapshot`; `mode: 'game'` takes any picture.
- Water is drawn over the finished solid picture, so glowing things behind it are not bent by it.
- Tested on a Mac in Chrome only, not on a phone.
