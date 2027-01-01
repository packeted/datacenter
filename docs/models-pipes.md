# The water pipes (`models/pipes.mjs`)

They join everything the cooling water passes through, so that any pipe can be followed from one end to the other:

chillers → pipe rack along the yard → **pipe bridge** down the court (`spine…`) → through the wall into each wing at z −76 and −125 → **gallery** (`gal_…`): mains on the floor, pumps, buffer tanks, fan walls → **hall** (`gal_hall`, `fws_…`): two mains over each hot aisle, with a drop to every coolant unit → and back.

- Blue rings and labels are cold water going in, red are warm water coming out. Arrows show the way it flows.
- The mains are 24-inch pipe in 2 inches of insulation. The thinner pair above feeds the fan walls.
- The route is ours. Abilene's has not been published. The eight tanks in the courts are where aerial pictures show them.
- The moving blue and red lines in the tour (`site/js/fx.js`) follow these pipes exactly.
- For somebody walking, the gallery mains are solid and can be jumped over (`site/js/player.js`).
