# The people

One guide and eleven staff, made from Microsoft Rocketbox figures, with their recorded movements, faces that speak, and work clothes made here.

Try them: `/dev/people.html?who=guide` (drag to turn, wheel to come nearer, a button for every movement). Add `&room=1` for light as in a room, `who=guide,tech1,desk2` for several.

## Use

```js
import { people, now } from './people.js';
const P = await people(gfx);                       // once
const g = await P.make('guide');                   // loads what it needs; a second copy of the same figure costs almost nothing
g.place(x, y, z, yaw);                             // yaw 0 faces +z, a quarter turn (1.57) faces +x; y is the floor
g.wear({ hat: true, vest: true, glasses: true, badge: false });
g.look(() => camera.position);                     // eyes first, then head; a point, a function, or null
await g.walkTo([[3, 0, 2], [6, 0, 2]], 1.25, { face: [6, 0, 9] });
g.point([9, 4, 12], 'l');  g.speak(track, audioElement);
P.update(dt);                                      // every frame, before gfx.draw
```

| Call | What it does |
|---|---|
| `P.make(id, { wear, scale, hatColor, vestColor })` | a new person (a promise). `P.remove(p)` takes one away. `P.info.figures` lists all |
| `place(x, y, z, yaw)` | stand here at once |
| `walkTo(points, speed = 1.25, { face })` | walk along points, corners rounded; the promise is kept on arrival, after turning to `face` (a yaw or a point). Good from 0.9 to 1.7 m/s. `stop()` ends it softly, `walking` tells. The height follows the points |
| `turnTo(yaw or point)` | turn on the spot with real steps (a promise) |
| `play(name, { fade, rate, at, once, then })` | a recorded movement. `rest()` goes back to quiet standing, which changes by itself among `idle`, `idle2`, `idle3`. `listen(true)` uses the listening ones instead |
| `point(target, 'l' or 'r', { hold, glance, turn })` | the arm points and the eyes glance there for 1.5 s, then go back to what `look` says. Without a hand the nearer one is used. `hold: 'open'` shows with a flat hand. If the target is behind, the person turns first (`turn: false` prevents that). `point(null)` lowers the arm. Works while walking and talking |
| `look(target)` | a point, a function giving one, or null |
| `hands(left, right, { tap, dip, inward })` | hands onto two points in the world, as on a keyboard or a panel; `tap` makes the fingers type; `hands()` lets go. Use it with `desk` |
| `speak(track, start, { gestures })` | `start`: an audio element (best: it cannot drift), a time on the clock of `now()`, or a function giving seconds since the start. Talking gestures, brows, nods and blinks come by themselves. It ends by itself; `hush()` ends it early |
| `wear({ hat, vest, glasses, badge })` | the badge is hidden while a vest is on |
| `at`, `yaw`, `talking`, `walking`, `mood` | state. `mood` 0 to 0.5 is how much of a smile there is (0.12 at first) |
| `only` | 0, 1 or 2 holds one level of detail |

Sitting: put the person where the feet are to be, seat top about 0.45 m high; `sit` and `desk` begin seated at once, `sit_down` and `stand_up` go between the two (the body moves 0.46 m back, and forward again). The hips are 0.59 m (men) or 0.61 m (women) above the floor.

## Who there is

| id | Who | Rocketbox figure | Can put on |
|---|---|---|---|
| guide | site engineer, 30s, freckled, dark hair tied back, light blue work shirt, jeans | head of Female_Adult_07 on Female_Adult_01, shirt dyed | hat, vest, glasses, badge |
| guard1, guard2 | security man with cap, security woman | Security_Male_01, Security_Female_01 (her pistol left out) | badge |
| worker1 to worker4 | construction: yellow vest, yellow vest, orange vest, blue overall with tool belt; helmets are part of them | Construction_Male_08, Construction_Female_01, Construction_Male_07, Construction_Male_03 | glasses (worker4 also vest) |
| tech1, tech2, tech3 | technicians | Male_Adult_08, Male_Adult_14, Female_Adult_09 | hat, vest, glasses, badge |
| desk1, desk2 | operators | Business_Male_06, Business_Female_01 | badge |

## Movements

Length in seconds, men / women. All standing ones begin and end in the same stance.

| Kind | Names |
|---|---|
| Quiet | idle 11.7/15.5, idle2 15.5/11.2, idle3 16.7/16.7, wait 47/47.5 |
| Once | look 4.6/4.5, shift 4.5/10.7, nod 3.7/2.0, nod2 2.3/2.1, shrug 1.8/1.8, welcome 4.3/4.2, wave 2.8/5.5, think 13.5/9.4, present_l 22.4/16, present_r 25.1/14.2 |
| Listening | listen 32.5/21.4, listen2 24.5/23.4 |
| Talking | talk1 35.6/27.3, talk2 44.4/27.7, talk3 32.3/27.5, talk4 27.4/27.5, talk5 57.5/32.6, talk6 36.5/30.9 |
| Walking, turning (used by walkTo and turnTo) | walk_slow 1.2/1.4, walk_fast 1.1/1.2, turn_l60, l90, l120, l180 and the same with r, 1.1 to 2.4 |
| Seated | sit 36.1/33.2, sit_relax 36.4/37.4, desk 45.7/26.2, desk2 36.4/22.3, sit_down 2.9/4.9, stand_up 2.5/3.3 |
| Work | panel 11.6/22.5 (hands at chest height), bench 11.3/28.3, crouch_down 4.5/2.5, crouch 6.9/9.9, crouch_work 10.9/23.6, crouch_up 4.5/2.7, phone 31.9/41.2, text 34.5/20.5, file 34/26.7 |

`phone`, `text` and `file` are made for something in the hand; nothing is there yet.

## Speech

```
node tools/visemes.mjs voice.mp3 words.txt [timings.json] > track.json
```

A track is `[[seconds, shape, strength], ...]`, about 14 entries a second, each where a shape is at its fullest; the face glides between them. A track with 30 even entries a second plays just as well. Shapes: `PP FF TH DD KK CH SS NN RR AA E I O U`; any other name, such as `sil`, is rest.

With timings (as ElevenLabs gives them: `characters`, `character_start_times_seconds`, `character_end_times_seconds`) each letter's sound goes where the letter is. Words become sounds by a list of about 400 common and technical words and by spelling rules for the rest; figures, units and abbreviations are read out (`345 kV`, `$3.5 billion`, `GPUs`). Give it the text exactly as it was sent to the voice. A word that comes out wrong goes into `ODD`.

Without timings the sounds are laid along the recording by loudness, hiss and pauses. Measured once, on 22 seconds of a computer voice whose word times are known: half of the words within about 0.02 s, nine in ten within about 0.05 s, the worst 0.17 s out. Recordings with music or noise will do worse, so use timings where there are any.

## How it is made

| File | Part |
|---|---|
| `tools/people-read.mjs` | reads the figures, movements and pictures |
| `tools/people-cast.mjs` | who is who, colours, what each can wear: change this to add someone |
| `tools/people-kit.mjs` | cuts the vest to each body, makes hat, glasses and badge |
| `tools/people.mjs` | `node tools/people.mjs [ids] [-notex]` builds `site/data/people_<id>.bin`, `site/data/people.json`, `site/tex/p_<id>_*.webp` |
| `tools/people-clips.mjs` | packs the movements: `site/data/people_moves_m.bin`, `_f.bin` |
| `tools/people-look.mjs` | pictures into `shots/people` |
| `site/js/people.js`, `people-rig.js`, `people-skin.js` | the people; their bones, looking, pointing, feet; their surfaces |

Downloads are in `assets/rb` (not in git). Without them the site still works, but nothing can be rebuilt.

- **Bones.** All men share one skeleton and all women another, and the movements were recorded on those two, so nothing is transferred. 55 bones are kept. A small picture holds this frame's bones, last frame's (so that moving people stay sharp) and a few notes: hat on, vest on, their colours. Copies of a figure therefore share all shapes and surfaces.
- **Detail.** Three levels, changing at 7 m and 22 m: for staff about 8,500, 2,700 and 750 triangles; the guide 33,900, 5,100 and 2,900. Only the nearest has a speaking face. People who are far off or out of sight are worked out less often.
- **Feet.** The stride is fitted to the ground covered, and a foot that is down stays on its spot. In three seconds of walking at 1.0 to 1.6 m/s each foot slid 5 to 30 mm in all.
- **The guide.** Every triangle is split in four and rounded, so that the outline of the face has no corners; 2048 pictures for head and body.
- **Skin.** Light wraps past the edge of the shade, red furthest, and less so over small bumps. The eyes have a catch light and the shade of the lid; the mouth darkens towards the throat.
- **Hair and lenses** are cut out by a pattern that changes every frame, which the picture's smoothing over time turns into soft edges. Nothing is blended.
- **Hat and vest.** What would stick out through them (hair, shirt) is drawn in while they are on.

Size: the guide with her movements 7.2 MB, everyone 17.6 MB. No picture is over 2048 a side.

## Licence

The figures, their pictures and their movements come from the Microsoft Rocketbox Avatar Library, https://github.com/microsoft/Microsoft-Rocketbox, and were changed here. This notice has to stay with them, also on the public site:

> MIT License
>
> Copyright (c) 2020 Microsoft
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
