(function(){'use strict';(globalThis.__HYPE_RIVALS_ROUTE_MODULES__||={}).rides=function(app){const R={app};
/* THIS MODULE IN TWO FILES (2027-01-02). A new player's first board stood behind the whole of it, and a third is for later: the
   result, the replay's film, How to Play, the story, the cards and Tricks the first match does not have. The server hands those out
   in a second file (tools/served-scripts, APART), which writes this object anew: `here` says whether it is in, `come` fetches it
   and answers whether it came, `holds` whether the first file has all that these cards and this arena need. Only a new player's
   lesson stands on the first file (rivals.js, ridesOpening); every other match waits for both. Where the module goes out whole,
   all of it is here. */
R.Rest = { here: () => true, come: () => Promise.resolve(true), holds: () => true };

/* The 52 cards as the ride match plays them. Written by tools/build_rivals_rides_cards.mjs from
   RichDog/Rivals/Content/Packs/rides.v1.json; edit the pack, never this file. No names: they come from the game's texts. */
R.CARDS = [
{"spec":1,"id":"rocket_rabbit","type":"performer","cost":2,"count":1,"health_micro":22221999,"attack_micro":3648677,"traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"front_or_ride","amount_micro":4762965}]},
{"spec":2,"id":"bruno_the_bear","type":"performer","cost":3,"count":1,"health_micro":47024424,"attack_micro":5582595,"traits":[],"effects":[]},
{"spec":3,"id":"beach_ball_crew","type":"performer","cost":3,"count":3,"health_micro":17388685,"attack_micro":1822249,"traits":[],"effects":[]},
{"spec":4,"id":"piano_llama","type":"performer","cost":4,"count":1,"health_micro":55529696,"attack_micro":8905069,"traits":[],"effects":[]},
{"spec":5,"id":"sir_slothington","type":"performer","cost":5,"count":1,"health_micro":99589939,"attack_micro":7781170,"traits":[],"effects":[]},
{"spec":6,"id":"balloon_vendor","type":"performer","cost":3,"count":1,"health_micro":40441647,"attack_micro":4605685,"traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":1571749,"share_bp":3100}]},
{"spec":7,"id":"water_balloon","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":13811072}]},
{"spec":8,"id":"popcorn_blast","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1100199,"period_ms":1000,"duration_ms":10000}]},
{"spec":9,"id":"squeaky_mouse","type":"performer","cost":1,"count":1,"health_micro":6652590,"attack_micro":2987768,"traits":[],"effects":[]},
{"spec":10,"id":"startle_horn","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":2668353}]},
{"spec":11,"id":"pretzel_pigeons","type":"performer","cost":1,"count":2,"health_micro":4846569,"attack_micro":1166423,"traits":[],"effects":[]},
{"spec":12,"id":"ferret_duo","type":"performer","cost":2,"count":2,"health_micro":12851354,"attack_micro":2269511,"traits":[],"effects":[]},
{"spec":13,"id":"confetti_kid","type":"performer","cost":3,"count":1,"health_micro":47916698,"attack_micro":5501531,"traits":[],"effects":[{"trigger":"finale","op":"startle","target":"all_enemies","duration_ms":1000}]},
{"spec":14,"id":"spotlight_flick","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"startle","target":"strongest_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"strongest_act","amount_micro":10084675}]},
{"spec":15,"id":"mailman_sprint","type":"performer","cost":3,"count":1,"health_micro":36790694,"attack_micro":5868944,"traits":[],"effects":[{"trigger":"entrance","op":"startle","target":"front_act","duration_ms":1000}]},
{"spec":16,"id":"shove","type":"trick","cost":4,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":71741031},{"trigger":"trick","op":"push","target":"front_act"}]},
{"spec":17,"id":"snowball_toss","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":3691389}]},
{"spec":18,"id":"drumline_ducks","type":"performer","cost":4,"count":4,"health_micro":19012423,"attack_micro":1795218,"traits":[],"effects":[]},
{"spec":19,"id":"encore_flowers","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":14728099}]},
{"spec":20,"id":"cannonball_coyote","type":"performer","cost":3,"count":1,"health_micro":30787434,"attack_micro":4874100,"traits":[],"effects":[{"trigger":"finale","op":"damage","target":"front_or_ride","amount_micro":30787434}]},
{"spec":21,"id":"strongman_otter","type":"performer","cost":4,"count":1,"health_micro":50254589,"attack_micro":7251992,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":18608850}]},
{"spec":22,"id":"big_splash","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":30005048}]},
{"spec":23,"id":"drumroll_dog","type":"performer","cost":3,"count":1,"health_micro":44081695,"attack_micro":4715546,"traits":[],"effects":[{"trigger":"pulse","op":"damage","target":"all_enemies","amount_micro":5125652,"period_ms":4000}]},
{"spec":24,"id":"freeze_pop","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"strongest_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"strongest_act","amount_micro":21247703}]},
{"spec":25,"id":"hype_hamster","type":"performer","cost":3,"count":1,"health_micro":39493766,"attack_micro":4298371,"traits":[],"effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":782321,"cap_micro":99000000,"period_ms":2000}]},
{"spec":26,"id":"firefly_swarm","type":"performer","cost":3,"count":5,"health_micro":8473687,"attack_micro":1450288,"traits":[],"effects":[]},
{"spec":27,"id":"amp_up","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":4655,"duration_ms":45000}]},
{"spec":28,"id":"shadow_raccoon","type":"performer","cost":3,"count":1,"health_micro":41517863,"attack_micro":5309988,"traits":[],"effects":[{"trigger":"pulse","op":"startle","target":"front_act","period_ms":4000,"duration_ms":1000}]},
{"spec":29,"id":"slippery_seal","type":"performer","cost":3,"count":1,"health_micro":41697287,"attack_micro":5465153,"traits":[],"effects":[{"trigger":"finale","op":"push","target":"front_act"}]},
{"spec":30,"id":"lifeguard_capybara","type":"performer","cost":4,"count":1,"health_micro":57492233,"attack_micro":7014262,"traits":[],"effects":[{"trigger":"entrance","op":"heal","target":"friends","amount_micro":14116760}]},
{"spec":31,"id":"bounce_house","type":"attraction","cost":4,"count":1,"health_micro":62463460,"attack_micro":5093896,"traits":[],"effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":5681496,"attack_micro":1456627}}]},
{"spec":32,"id":"stink_cloud","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1630529,"period_ms":1000,"duration_ms":15000}]},
{"spec":33,"id":"peacock_prince","type":"performer","cost":4,"count":1,"health_micro":50249699,"attack_micro":7814741,"traits":[],"effects":[{"trigger":"entrance","op":"startle","target":"all_enemies","duration_ms":1000}]},
{"spec":34,"id":"snack_cart","type":"attraction","cost":4,"count":1,"health_micro":71611695,"attack_micro":6430686,"traits":[],"effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":2521505,"period_ms":3000}]},
{"spec":35,"id":"bulldozer_beetle","type":"performer","cost":5,"count":1,"health_micro":61220735,"attack_micro":7535126,"traits":[],"effects":[{"trigger":"entrance","op":"push","target":"front_act"}]},
{"spec":36,"id":"snow_cone_yeti","type":"performer","cost":5,"count":1,"health_micro":78513941,"attack_micro":8052967,"traits":[],"effects":[{"trigger":"entrance","op":"freeze","target":"front_act","duration_ms":2000}]},
{"spec":37,"id":"magnet_beam","type":"trick","cost":4,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":15870570},{"trigger":"trick","op":"pull","target":"pull"}]},
{"spec":38,"id":"disco_panda","type":"performer","cost":5,"count":1,"health_micro":83006853,"attack_micro":8263930,"traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2797494,"share_bp":4500}]},
{"spec":39,"id":"phoenix_chick","type":"performer","cost":5,"count":1,"health_micro":57106774,"attack_micro":9629533,"traits":[],"effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":28567917,"attack_micro":6139252}}]},
{"spec":40,"id":"ninja_lemur","type":"performer","cost":4,"count":1,"health_micro":41055527,"attack_micro":9534512,"traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"front_or_ride","amount_micro":9139873}]},
{"spec":41,"id":"parade_float","type":"attraction","cost":4,"count":1,"health_micro":50884530,"attack_micro":4562288,"traits":[],"effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":23690393,"attack_micro":3158472}}]},
{"spec":42,"id":"rollercoaster_rex","type":"performer","cost":6,"count":1,"health_micro":103772840,"attack_micro":10749656,"traits":[],"effects":[]},
{"spec":43,"id":"fireworks_tower","type":"attraction","cost":5,"count":1,"health_micro":86714518,"attack_micro":6752687,"traits":[],"effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":18266704}]},
{"spec":44,"id":"inferno_tortoise","type":"performer","cost":6,"count":1,"health_micro":100542998,"attack_micro":6985309,"traits":[],"effects":[{"trigger":"pulse","op":"damage","target":"all_enemies","amount_micro":9525592,"period_ms":3000}]},
{"spec":45,"id":"blizzard","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":48952195}]},
{"spec":46,"id":"marching_mammoth","type":"performer","cost":6,"count":1,"health_micro":97092582,"attack_micro":8035375,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":37478811}]},
{"spec":47,"id":"ghost_conductor","type":"performer","cost":5,"count":1,"health_micro":84094809,"attack_micro":9230564,"traits":[],"effects":[{"trigger":"finale","op":"freeze","target":"all_enemies","duration_ms":2000}]},
{"spec":48,"id":"carousel","type":"attraction","cost":5,"count":1,"health_micro":96323696,"attack_micro":7587171,"traits":[],"effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":6524054,"period_ms":6000}]},
{"spec":49,"id":"hype_train","type":"attraction","cost":6,"count":1,"health_micro":116279099,"attack_micro":6850528,"traits":[],"effects":[{"trigger":"pulse","op":"damage","target":"front_or_ride","amount_micro":27005735,"period_ms":6000}]},
{"spec":50,"id":"hype_dragon","type":"performer","cost":8,"count":1,"health_micro":108477499,"attack_micro":9945515,"traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":27114255}]},
{"spec":51,"id":"grand_parade","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"traits":[],"effects":[{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":53045362}]},
{"spec":52,"id":"kraken_tank","type":"attraction","cost":7,"count":1,"health_micro":127398752,"attack_micro":10086008,"traits":[],"effects":[{"trigger":"pulse","op":"startle","target":"all_enemies","period_ms":5000,"duration_ms":1000}]},
];
/* the rules that are this list's own: a match takes them from its cards (core.js) */
R.CARDS.rules = {"ride_health":1200,"level_step_quarters":16};
/* What the same cards do when every card has a job (Packs/rides.v2.json): only what differs. R.cardsOf(2) puts both together. */
R.JOBS = {
rocket_rabbit: {"health_micro":33000000,"attack_micro":3920000,"job":"tent","aim":"tent","effects":[]},
bruno_the_bear: {"health_micro":25730000,"attack_micro":8862000,"job":"first"},
beach_ball_crew: {"health_micro":12380000,"attack_micro":4098000,"job":"crowd"},
piano_llama: {"health_micro":27890000,"attack_micro":9899000,"job":"spray","aim":"all"},
sir_slothington: {"health_micro":60760000,"attack_micro":6290000,"job":"wall","front":1},
balloon_vendor: {"health_micro":38130000,"attack_micro":3472000,"job":"help","effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2000000,"share_bp":4734}]},
water_balloon: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":11200000}]},
popcorn_blast: {"job":"trick","effects":[{"trigger":"trick","op":"cover","target":"own_tent","amount_micro":23460000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":1564000}]},
squeaky_mouse: {"health_micro":14500000,"attack_micro":3356000,"job":"first"},
startle_horn: {"cost":2,"job":"trick","effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":7781000},{"trigger":"trick","op":"turn_round","target":"all_enemies"}]},
pretzel_pigeons: {"health_micro":11070000,"attack_micro":1693000,"job":"crowd"},
ferret_duo: {"health_micro":10710000,"attack_micro":5040000,"job":"crowd"},
confetti_kid: {"health_micro":27010000,"attack_micro":7812000,"job":"long","aim":"last","effects":[]},
spotlight_flick: {"job":"trick","effects":[{"trigger":"trick","op":"startle","target":"front_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":7584000}]},
mailman_sprint: {"health_micro":55320000,"attack_micro":3754000,"job":"tent","aim":"tent","effects":[]},
shove: {"cost":3,"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":34260000},{"trigger":"trick","op":"push","target":"front_act"}]},
snowball_toss: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":4749000}]},
drumline_ducks: {"health_micro":14310000,"attack_micro":3551000,"job":"crowd"},
encore_flowers: {"job":"trick","effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":8425000}]},
cannonball_coyote: {"health_micro":24040000,"attack_micro":9193000,"job":"long","aim":"last","effects":[]},
strongman_otter: {"health_micro":43380000,"attack_micro":5474000,"job":"wall","front":1,"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":8672000}]},
big_splash: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":11560000}]},
drumroll_dog: {"health_micro":40070000,"attack_micro":3704000,"job":"spray","aim":"all","effects":[]},
freeze_pop: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":16630000}]},
hype_hamster: {"health_micro":37460000,"attack_micro":3998000,"job":"first","effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":582300,"cap_micro":73020000,"period_ms":2000}]},
firefly_swarm: {"health_micro":11820000,"attack_micro":1974000,"job":"crowd"},
amp_up: {"job":"trick","effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":9035,"duration_ms":10000}]},
shadow_raccoon: {"health_micro":32110000,"attack_micro":6371000,"job":"hunt","aim":"strongest","effects":[]},
slippery_seal: {"health_micro":45090000,"attack_micro":3862000,"job":"first","effects":[{"trigger":"entrance","op":"bubble","target":"self"}]},
lifeguard_capybara: {"health_micro":48090000,"attack_micro":5671000,"job":"wall","front":1,"effects":[{"trigger":"entrance","op":"bubble","target":"friends"}]},
bounce_house: {"health_micro":51680000,"attack_micro":5211000,"job":"crowd","effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":5669000,"attack_micro":1457000}}]},
stink_cloud: {"job":"trick","effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1441000,"period_ms":1000,"duration_ms":15000}]},
peacock_prince: {"health_micro":40360000,"attack_micro":6222000,"job":"spray","aim":"all","effects":[]},
snack_cart: {"health_micro":44880000,"attack_micro":6757000,"job":"long","aim":"last","effects":[]},
bulldozer_beetle: {"health_micro":69090000,"attack_micro":4714000,"job":"first"},
snow_cone_yeti: {"health_micro":73320000,"attack_micro":3628000,"job":"cold","slow_ms":1500,"effects":[]},
magnet_beam: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":58440000},{"trigger":"trick","op":"pull","target":"pull"}]},
disco_panda: {"health_micro":56460000,"attack_micro":5552000,"job":"help","effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":3000000,"share_bp":7898}]},
phoenix_chick: {"health_micro":55780000,"attack_micro":5564000,"job":"first","effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":17580000,"attack_micro":3781000}}]},
ninja_lemur: {"health_micro":46220000,"attack_micro":6407000,"job":"hunt","aim":"strongest","effects":[]},
parade_float: {"health_micro":56840000,"attack_micro":3938000,"job":"crowd","effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":13440000,"attack_micro":1790000}}]},
rollercoaster_rex: {"health_micro":101000000,"attack_micro":4412000,"job":"first"},
fireworks_tower: {"health_micro":52930000,"attack_micro":6727000,"job":"long","aim":"last","effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":13640000}]},
inferno_tortoise: {"health_micro":79210000,"attack_micro":4692000,"job":"spray","aim":"all","effects":[]},
blizzard: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":48560000}]},
marching_mammoth: {"health_micro":99440000,"attack_micro":3288000,"job":"wall","front":1,"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":20880000}]},
ghost_conductor: {"health_micro":67650000,"attack_micro":4082000,"job":"charm","turn_bp":5000,"effects":[]},
carousel: {"health_micro":66040000,"attack_micro":3605000,"job":"help","effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":3200000,"period_ms":3000}]},
hype_train: {"health_micro":72180000,"attack_micro":10550000,"job":"tent","aim":"tent","effects":[]},
hype_dragon: {"health_micro":81330000,"attack_micro":7824000,"job":"first","effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":13500000}]},
grand_parade: {"job":"trick","effects":[{"trigger":"trick","op":"spawn","target":"own_all_open","helper":{"id":"marcher","health_micro":36860000,"attack_micro":4743000}}]},
kraken_tank: {"health_micro":89490000,"attack_micro":5311000,"job":"spray","aim":"all","effects":[]},
};
R.cardsOf = (version) => version === 2 ? Object.assign(R.CARDS.map((card) => ({ ...card, ...R.JOBS[card.id] })), { rules: {"ride_health":308,"tent_hit_micro":2200000,"level_step_quarters":8} }) : R.CARDS;
/* the version this player's matches are played with, as the server says (ridesCards in rivals.js) */
R.version = () => (R.app && R.app.ridesCards && R.app.ridesCards() === 2 ? 2 : 1);

/* The ride match's rules, version 5.0, one rule set for the client and for the simulations (Node).
   RivalsRidesEngine.cs gives the same answers, integer for integer (docs/plans/2026-12-26-ride-match/CONTRACT.md).
   Time unit ("tick"): 100 ms. Health and hits are whole numbers inside; the screen shows them divided by 7.
   Every number is a whole number, and so is every step on the way to it (the pack's millionths of a base unit times quarters of a level,
   shares in ten-thousandths): a product is rounded once, half up, by one integer division. No step depends on how a fraction is stored.

   One moment, always in this order, and always for both players at the same time:
     1. cards and abilities (landings, Tricks, clouds, timed abilities): all damage and all healing are added up first, then knockouts
     2. hits: every fighter that is still there, ready and not stunned hits once, and once a second every tent (below)
     3. pushes and pulls: at most one move per fighter; then a line that turns round
     4. rides at zero close their stage; two rides that break in the same moment both count
   So the order in which two players act inside one moment can never change the result.

   JOBS (docs/plans/2026-12-28-ride-jobs/DESIGN.md). A card may say whom it hits (`aim`), where it stands and what its hits leave behind. The cards
   of Packs/rides.v1.json say none of it, and with them every number, every log entry and the wire are what they were; those of rides.v2.json do.
     aim     'first' (as ever), 'tent' (never a rival), 'last', 'all' (everybody there: the first gets the whole hit, all others share two more) or 'strongest'
     place   a fighter that aims at the tent always stands first in its line, one with `front` right behind those; whoever comes last of a kind stands
             first of it. Everybody else joins at the back
     slow    whoever is hit misses every second hit for a while
     turn    the first one it knocks out comes back a second later on its own side, with this share of its health. Once; and whoever was won over wins nobody
   and a tent may have a cover: paint has to get through it first.

   THE TENTS THROW TOO, in a list that says how hard (`tent_hit_micro` in the pack's rules; a list without the number has tents that throw nothing). Once a second,
   on the match's own clock, every open tent throws at each rival fighter that stands on its stage at that moment, and each of them takes the whole hit; never at the other
   tent. It is one more hit of the moment (step 2): a bubble and a shield take it like any other, and stun or cold does not stop a tent. Nothing about it is stored: it follows
   from the clock and from who stands there.

   Each LIST OF CARDS brings the rules that are its own (how much health a tent has, how hard it throws, how much a card level adds): compile() keeps them with the cards, and a match takes them from there. */
(function (root) {
  'use strict';
  const HP = 70, SONG = 9, SEC = 10, SHOW = 7, INF = 1e9, AREA = { all_enemies: 1, all_enemies_all_open: 1 };
  const MICRO = 1e6, SHARE = 1e4, HAND = 4, DECK = 8;
  const div = (a, b) => Math.floor((2 * a + b) / (2 * b));        // a / b, rounded half up; a and b whole
  const MORE = 2;                                                 // a hit on everybody is one whole hit on the first and at most this many on all the others together
  // what the i-th of n gets of such a hit: up to three rivals get it whole; when there are more, what does not go up without a rest goes to those in front
  const share = (h, n, i) => { if (!i || n - 1 <= MORE) return h; const k = n - 1, q = Math.floor(MORE * h / k); return q + (i <= MORE * h - q * k ? 1 : 0) };
  const scale = (m, z) => div(m * (z * 4), 4 * MICRO);            // m millionths of a base unit at strength z (z is always a whole number of quarters)
  const levelOf = (z, step) => (z - HP) / step + 1; // step: the list's lvStep (a match has it in R)
  /* What both lists of cards share. What is a list's own is not in here: `ride` (a tent's health at level 15, before the level scale), `tentM` (what one throw of a tent does,
     in millionths like a card's hit; 0: tents throw nothing), `lvStep` (what one card level adds to a base of 70; a tent's health and its throw grow with the average level in the same
     way) and `ampLv` (Amp Up grows with its level: its number is true at this strength, level 9) come with the cards (ownRules), so no caller can play a list by another's numbers without saying so. */
  const RULES = {
    start: 5, cap: 10, eMs: 2800, eSteps: [[1200, 2], [2400, 3]], // Energy: one every 2.8 s, twice as fast from 2:00, three times from 4:00 ([[tick, times], ...])
    settle: 5,          // a fighter lands about half a second after the card, on the beat
    beat: 5, summon: 10,
    trick: 3,           // a Trick works three tenths of a second after the card: long enough that a slow phone knows of it in time
    warm: 10,           // first hit one second after landing, then one hit a second
    need: 2, reg: 1800, end: 3000, // break 2 rides, or be ahead in rides at 3:00; if nobody is, the next lead wins, and 5:00 is the end
    back: 1,            // the Energy comes back when the stage closes before the fighter has landed
  };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  function hash(...a) { let h = 2166136261; for (const c of a.join('|')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 }
  // a list's own rules, from the pack's `rules`
  function ownRules(rules) {
    if (!rules || !(rules.ride_health > 0) || !(rules.level_step_quarters > 0)) throw new Error('a list of cards without its rules'); const lvStep = rules.level_step_quarters / 4;
    return Object.freeze({ ride: rules.ride_health, tentM: rules.tent_hit_micro || 0, lvStep, ampLv: HP + lvStep * (SONG - 1) });
  }
  /* The cards as the rules read them, by key. `from` is a pack, or a list of its rows that carries the pack's `rules` as R.cardsOf() gives it (a copy made with filter or map has lost
     them, and is refused). The rows are the pack's own (Packs/rides.v1.json; cards.js carries them as R.CARDS); anything else a row carries stays on the card.
     Whole numbers end in M (millionths) or are shares in ten-thousandths; hp, atk, amount, cap and pct are the same numbers as fractions, for the eyes and for rough guesses only. */
  function compile(from = root && root.CARDS) {
    const out = {}, list = from.cards || from, rules = ownRules(from.rules);
    /* ONE KIND OF RECORD: every card has every field that one of this list has, in the same order, and so has every effect; what a row does not carry is there
       and undefined. 72 performers were six kinds of card, and the browser searches for a field from the fifth kind on, in every picture and every tick */
    const blank = (rows) => { const all = {}; for (const row of rows) for (const field in row) all[field] = undefined; return all };
    const row = blank(list), effect = blank([...list.flatMap(c => c.effects), { share: 0, pct: 0, capM: 0, cap: 0, periodMs: 0, step: 0, durationMs: 0, len: 0, unit: 0 }]), casts = blank(list.flatMap(c => c.effects.map(e => ({ [e.trigger]: 0 }))));
    const one = c => {
      const k = { ...row, ...c, n: c.spec, aim: c.aim || 'first', raid: c.aim === 'tent', guard: !!c.front, slow: (c.slow_ms || 0) / 100, turn: c.turn_bp || 0, cat: c.type, trick: c.type === 'trick', perf: c.type === 'performer', hpM: c.health_micro, atkM: c.attack_micro, hp: c.health_micro / MICRO, atk: c.attack_micro / MICRO, lvStep: rules.lvStep, ampLv: rules.ampLv, cast: { ...casts } };
      k.fx = c.effects.map(e => {
        const f = { ...effect, ...e, amountM: e.amount_micro || 0, amount: (e.amount_micro || 0) / MICRO };
        if (e.share_bp) { f.share = e.share_bp; f.pct = e.share_bp / SHARE }
        if (e.cap_micro) { f.capM = e.cap_micro; f.cap = e.cap_micro / MICRO }
        if (e.period_ms) { f.periodMs = e.period_ms; f.step = e.period_ms / 100 }
        if (e.duration_ms) { f.durationMs = e.duration_ms; f.len = e.duration_ms / 100 }
        if (e.helper) f.unit = one({ spec: -c.spec, id: e.helper.id, type: 'performer', cost: 0, count: 1, health_micro: e.helper.health_micro, attack_micro: e.helper.attack_micro, effects: [] });
        (k.cast[e.trigger] = k.cast[e.trigger] || []).push(f); return f;
      });
      k.target = k.trick && k.cast.trick ? k.cast.trick[0].target : null;
      // chip = the damage this Trick would do to one target, and to an empty ride
      k.chip = k.trick ? (k.cast.trick || []).reduce((a, e) => a + (e.op === 'damage' ? e.amount : 0), 0) + (k.cast.zone || []).reduce((a, e) => a + (e.op === 'damage' ? e.amount * e.len / e.step : 0), 0) : 0;
      k.own = k.trick && (k.cast.trick || []).some(e => e.op === 'encore'); if (k.own) k.target = null;
      k.wide = k.target === 'all_enemies_all_open' || k.target === 'own_all_open';
      k.cover = k.target === 'own_tent'; k.friends = k.cover || k.target === 'own_all_open'; // for one's own side; a cover may hit the rivals before the tent as well
      k.crowd = k.trick && (k.cast.trick || []).some(e => e.op === 'turn_round');              // it needs a rival there
      k.aimed = !!k.target && k.target !== 'pull' && !AREA[k.target] && !k.friends;
      k.pulse = (k.cast.pulse || [null])[0]; k.aura = (k.cast.aura || [null])[0];
      k.shieldM = (k.cast.static || []).reduce((a, e) => a + (e.op === 'shield' ? e.amountM : 0), 0); k.shield = k.shieldM / MICRO;
      return k;
    };
    for (const c of list) out[c.id] = one(c);
    return Object.defineProperties(out, { rules: { value: rules }, jobs: { value: list.some(c => c.job) } }); // jobs: the wire says a little more (save)
  }
  /* What a card is at a level, in the match's own whole numbers: what a preview or a card's page shows is exactly what the match does.
     share: how much harder friends hit, in ten-thousandths. helper: the same for the one it calls */
  function at(c, lv) {
    const z = HP + c.lvStep * (lv - 1), n = m => scale(m || 0, z);
    return { hp: n(c.hpM), atk: n(c.atkM), shield: n(c.shieldM), fx: c.fx.map(e => ({ trigger: e.trigger, op: e.op, target: e.target, amount: n(e.amountM), cap: n(e.capM), share: e.share ? e.trigger === 'zone' ? div(e.share * (z * 4), c.ampLv * 4) : e.share : 0, step: e.step || 0, len: e.len || 0, helper: e.unit ? at(e.unit, lv) : null })) };
  }
  // the card (or the helper: minus the number of the card that calls it) with this public number
  const byNumber = new WeakMap();
  function numbered(C, n) { let m = byNumber.get(C); if (!m) { byNumber.set(C, m = new Map()); for (const c of Object.values(C)) { m.set(c.n, c); for (const e of c.fx) if (e.unit) m.set(e.unit.n, e.unit) } } return m.get(n) || null }
  const cardOf = (C, x) => typeof x === 'number' ? numbered(C, x) : C[x] || null;
  /* where in the line `a` somebody with card c takes its place: whoever aims at the tent first of all, a wall right behind those, everybody else at the back */
  function seat(a, c) { let i = c.raid || c.guard ? 0 : a.length; if (!c.raid) while (i < a.length && a[i].c.raid) i++; return i }
  // who a Trick or an ability hits when nobody was chosen: the front fighter, or the one with the strongest hit
  function pickTarget(us, key) {
    if (!us.length) return null;
    if (!key.startsWith('strongest')) return us[0];
    let best = us[0]; for (const u of us) if (u.atk > best.atk) best = u; return best;
  }
  class Match {
    // cards: compile(). rules: RULES, a mode's or whatever else differs; what is the list's own comes with the cards, unless it is said here
    constructor(cards, rules, A, B) { // A, B: {deck: [8 ids], level: number, one per card or {id: level}, seed}, or {order: [8 ids as they are dealt], level}
      rules = this.blank(cards, rules);
      this.p = [A, B].map(d => {
        const deck = d.order || d.deck, h = deck.slice();
        if (!d.order) { const r = rng(d.seed); for (let i = h.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [h[i], h[j]] = [h[j], h[i]] } }
        const lv = deck.reduce((o, id, i) => (o[id] = Array.isArray(d.level) ? d.level[i] : typeof d.level === 'object' ? d.level[id] || 1 : d.level, o), {});
        return { hand: h.slice(0, HAND), q: h.slice(HAND), en: rules.start * this.E, spent: 0, plays: 0, tricks: 0, leak: 0, lv, avg: deck.reduce((a, id) => a + lv[id], 0) / deck.length, opens: 0, answers: 0 };
      });
      // both players always get the same rides: their health follows the sixteen levels
      const n = A.order ? A.order.length + B.order.length : A.deck.length + B.deck.length, sum = this.p.reduce((a, p) => a + Object.values(p.lv).reduce((x, y) => x + y, 0), 0);
      const f = div(rules.ride * HP * (4 * HP * n + 4 * rules.lvStep * (sum - n)), (4 * HP + 4 * rules.lvStep * 14) * n);
      this.max = [f, f]; this.hp = [[f, f, f], [f, f, f]];
    }
    blank(cards, rules) {
      const R = this.R = { ...RULES, ...cards.rules, ...rules }; this.C = cards; this.E = R.eMs / 100; this.t = 0; this.uid = 0;
      this.army = [[[], [], []], [[], [], []]]; // army[side][stage]; the first one is the front fighter
      this.booked = [[0, 0, 0], [0, 0, 0]]; this.open = [true, true, true]; this.score = [0, 0];
      this.pend = []; this.zones = []; this.next = INF; this.first = 0; this.leader = -1; this.win = null; this.log = null; this.peak = 0;
      this.hit = []; this.moves = []; this.turns = [];
      this.cover = [[0, 0, 0], [0, 0, 0]]; // what paint has to get through before it reaches a tent
      return R;
    }
    energy(s) { return this.p[s].en / this.E }
    energyRate(t = this.t) { let rate = 1; for (const [at, times] of this.R.eSteps) if (t >= at) rate = times; return rate } // how much faster than at the start Energy comes
    ticksUntil(s, energy) { // how long until player s has this much Energy, if nothing is played
      let t = this.t, miss = energy * this.E - this.p[s].en; while (miss > 0) { const rate = this.energyRate(t), step = this.R.eSteps.reduce((a, [at]) => at > t && at < a ? at : a, INF), n = Math.min(step - t, Math.ceil(miss / rate)); miss -= n * rate; t += n } return t - this.t;
    }
    z(s, id) { return HP + this.R.lvStep * (this.p[s].lv[id] - 1) }
    /* what one throw of a tent does in this match, 0 when its tents throw nothing: it grows with the average level exactly as the tents' health does, so at level 15 it is what a card's hit of that number is */
    tentHit() { const R = this.R; return R.tentM ? div(R.tentM * (HP + R.lvStep * 14) * this.max[0], MICRO * R.ride * HP) : 0 }
    get overtime() { return this.win === null && this.t >= this.R.reg } // past 3:00 with nobody ahead: the next lead wins
    can(s, id, l) {
      const c = this.C[id], p = this.p[s];
      if (this.win !== null || !p.hand.includes(id) || c.cost * this.E > p.en + 1e-9 || !this.open[l]) return false;
      if (this.covered(s, c, l)) return false;
      return !c.trick || (!c.own || this.army[s][l].length > 0) && (!c.crowd || this.army[1 - s][l].length > 0);
    }
    // the rivals a Trick would hit if it were dropped on stage l now (an empty list = it hits the ride)
    targets(s, c, l) {
      const foe = this.army[1 - s];
      if (!c.target || c.friends) return [];
      if (c.target === 'pull') { let b = null; for (let k = 0; k < 3; k++) if (k !== l && this.open[k]) for (const u of foe[k]) if (!b || u.atk > b.atk) b = u; b = b || pickTarget(foe[l], 'strongest'); return b ? [b] : [] }
      if (c.wide) return [0, 1, 2].flatMap(k => this.open[k] ? foe[k] : []);
      if (AREA[c.target]) return foe[l];
      const u = pickTarget(foe[l], c.target); return u ? [u] : [];
    }
    // Plays a card. `aim`: the rival fighter the player chose for a single-target Trick. Returns false, and costs nothing, when that fighter is gone.
    play(s, id, l, aim) {
      const c = this.C[id], p = this.p[s]; let lock = null;
      if (aim && c.aimed) { if (!aim.live || aim.s === s || aim.l !== l) return false; lock = aim }
      else if (c.target === 'pull' || c.aimed) lock = this.targets(s, c, l)[0] || null;
      p.hand.splice(p.hand.indexOf(id), 1); p.q.push(id); p.en -= c.cost * this.E;
      return this.put(s, c, l, lock, this.z(s, id));
    }
    /* A play the server has taken (its CardPlayed event). Hand and Energy are not asked, so it works for a rival nobody knows them of.
       `card`: key or public number. `target`: the id of the rival fighter it is aimed at, or nothing. Returns false when that fighter or the stage is gone:
       then this match is not the server's any more. */
    order(s, card, l, target, lv) {
      const c = cardOf(this.C, card), p = this.p[s], lock = target ? this.find(target) : null; if (!c || this.win !== null || !this.open[l] || target && !lock) return false;
      const i = p.hand.indexOf(c.id); if (i >= 0) p.hand.splice(i, 1); if (!p.hidden) { p.q.push(c.id); p.en = Math.max(0, p.en - c.cost * this.E) }
      return this.put(s, c, l, lock || (c.target === 'pull' || c.aimed ? this.targets(s, c, l)[0] || null : null), lv ? HP + this.R.lvStep * (lv - 1) : this.z(s, c.id));
    }
    // the same match once more, to look ahead in or to go back to
    copy() {
      const m = Object.create(Match.prototype), twin = new Map(), two = u => { const v = { ...u }; twin.set(u, v); return v };
      Object.assign(m, this); m.log = null; m.hit = []; m.moves = []; m.turns = []; m.cover = this.cover.map(a => a.slice()); m.army = this.army.map(a => a.map(b => b.map(two))); m.booked = this.booked.map(a => a.slice()); m.open = this.open.slice(); m.score = this.score.slice(); m.hp = this.hp.map(a => a.slice());
      m.pend = this.pend.map(e => ({ ...e, lock: e.lock ? twin.get(e.lock) || null : null })); m.zones = this.zones.map(q => ({ ...q })); m.p = this.p.map(p => ({ ...p, hand: p.hand.slice(), q: p.q.slice() })); return m;
    }
    find(id) { for (const a of this.army) for (const b of a) for (const u of b) if (u.id === id) return u; return null }
    put(s, c, l, lock, z) {
      const p = this.p[s]; p.spent += c.cost; p.plays++;
      if (c.trick) p.tricks++; else { if (this.army[1 - s][l].length) p.answers++; else p.opens++; this.booked[s][l] += c.count }
      const b = this.R.beat, t = c.trick ? this.t + this.R.trick : Math.ceil((this.t + this.R.settle - 2) / b) * b;
      this.book({ t, s, c, l, lock, z, draw: true });
      if (this.log) this.log.push({ t: this.t, k: 'play', s, id: c.id, l, lock: lock && lock.id, due: t });
      return true;
    }
    book(e) { let i = this.pend.length; while (i > 0 && this.pend[i - 1].t > e.t) i--; this.pend.splice(i, 0, e); if (e.t < this.next) this.next = e.t }
    refund(s, l, c) { const p = this.p[s]; if (this.R.back) { p.en = Math.min(this.R.cap * this.E, p.en + c.cost * this.E); p.spent -= c.cost } if (this.log) this.log.push({ t: this.t, k: 'late', s, l, id: c.id, back: this.R.back ? c.cost : 0 }) }
    summon(u, c) { // a helper takes its place now and appears a second later, on the beat
      const b = this.R.beat; this.booked[u.s][u.l]++; this.book({ t: Math.ceil((this.t + this.R.summon) / b) * b, s: u.s, c, l: u.l, lock: null, z: u.z, draw: false });
    }
    unit(c, s, l, z, g) { const hp = scale(c.hpM, z); return { id: ++this.uid, c, s, l, z, hp, max: hp, atk: scale(c.atkM, z), sh: scale(c.shieldM, z), start: this.t, end: INF, pulse: c.pulse ? this.t + c.pulse.step : INF, st: 0, fz: 0, sl: 0, wo: false, bub: false, tb: null, live: true, g, d: 0, h: 0, top: 0, on: false } }
    join(u) { const a = this.army[u.s][u.l]; a.splice(seat(a, u.c), 0, u) }
    /* whom side s's tent throws at on stage l, first to last. The board asks as well, before the throw: `line` may then hold somebody who is about to stand there */
    tentFoes(s, l, line = this.army[1 - s][l]) { return line }
    covered(s, c, l, z = this.z(s, c.id)) { return c.cover && this.cover[s][l] >= scale(c.cast.trick[0].amountM, z) } // this tent has a whole cover already
    /* whom a fighter hits among the other side's line there, first to last: nobody (then its paint goes to the tent), one or all of them */
    whom(u, foe) {
      const k = u.c.aim; if (!foe.length || k === 'tent') return [];
      if (k === 'all') return foe; if (k === 'last') return [foe[foe.length - 1]];
      let b = foe[0]; if (k === 'strongest') for (const v of foe) if (v.atk > b.atk) b = v;
      return [b];
    }
    touch(u) { if (!u.on) { u.on = true; this.hit.push(u) } }
    dmg(u, n, why, by) { if (!u.live) return; this.touch(u); u.d += n; if (why !== 'hit' && n > u.top) u.top = n; if (this.log) this.log.push({ t: this.t, k: 'dmg', u: u.id, s: u.s, l: u.l, n, why, by }) }
    mend(u, n) { if (!u.live) return; this.touch(u); u.h += n }
    /* side s loses ride health; what lies on the tent takes it first */
    ride(s, l, n, why, by) {
      const c = this.cover[s][l]; if (c) { const q = Math.min(n, c); this.cover[s][l] = c - q; n -= q; if (this.log) this.log.push({ t: this.t, k: 'cover', s, l, n: -q, left: c - q, why, by }); if (!n) return }
      this.hp[s][l] -= n; if (this.log) this.log.push({ t: this.t, k: 'ride', s, l, n, why, by });
    }
    front(s, l, n, why, by) { const f = this.army[1 - s][l]; if (f.length) this.dmg(f[0], n, why, by); else this.ride(1 - s, l, n, why, by) } // the front rival, or the ride when nobody stands there
    halt(u, e, by) { // stunned or frozen: the fighter is paused, so its next ability comes that much later too
      const old = Math.max(this.t, u.st, u.fz), k = e.op === 'freeze' ? 'fz' : 'st'; u[k] = Math.max(u[k], this.t + e.len);
      const more = Math.max(u.st, u.fz) - old; if (more > 0 && u.pulse < INF) { const b = this.R.beat; u.pulse = Math.ceil((u.pulse + more) / b) * b }
      if (this.log) this.log.push({ t: this.t, k: e.op, u: u.id, s: u.s, l: u.l, by });
    }
    effect(e, s, l, z, src, lock, by) {
      const us = this.army[s][l], foe = this.army[1 - s][l], A = scale(e.amountM, z), tr = e.trigger === 'trick' || e.trigger === 'zone';
      switch (e.op) {
        case 'damage':
          if (e.target === 'front_or_ride') this.front(s, l, A, e.trigger, by);
          else if (lock) this.dmg(lock, A, 'trick', by);
          else if (tr && !foe.length) this.ride(1 - s, l, A, 'trick', by);
          else if (AREA[e.target]) for (const u of foe) this.dmg(u, A, tr ? 'trick' : e.trigger, by);
          break;
        case 'encore': for (const u of us) this.mend(u, A); break;
        case 'heal': for (const u of us) this.mend(u, A); break;
        case 'push': { const u = lock || (tr ? null : foe[0]); if (u) this.moves.push([u, -1, by]); break }
        case 'pull': if (lock) this.moves.push([lock, l, by]); break;
        case 'freeze': case 'startle': if (lock) this.halt(lock, e, by); else if (AREA[e.target]) for (const u of foe) this.halt(u, e, by); else if (foe.length) this.halt(pickTarget(foe, e.target), e, by); break;
        case 'spawn': case 'rebirth': this.summon(src || { s, l, z }, e.unit); break;
        case 'turn_round': this.turns.push([1 - s, l, by]); break;
        case 'bubble': for (const u of e.target === 'self' ? [src] : us) if (u.live && !u.bub && (u !== src || e.target === 'self')) { u.bub = true; if (this.log) this.log.push({ t: this.t, k: 'bubble', u: u.id, s, l, by }) } break;
        case 'crescendo': { const a = Math.min(scale(e.capM, z), src.atk + A); if (a > src.atk) { src.atk = a; if (this.log) this.log.push({ t: this.t, k: 'grow', u: src.id }) } break }
      }
    }
    // adds up everything that happened to every fighter, then removes the knocked out ones; their last acts belong to the same moment
    settle() {
      while (this.hit.length) {
        const list = this.hit, fin = []; this.hit = []; let any = false;
        for (const u of list) { if (u.bub && u.d) { u.bub = false; u.d -= u.top; if (this.log) this.log.push({ t: this.t, k: 'pop', u: u.id, s: u.s, l: u.l, n: u.top }) } u.top = 0 } // a bubble: one hit, the biggest of this moment, bursts it and does nothing else
        for (const u of list) { u.on = false; const d = Math.max(0, u.d - u.sh); u.sh = Math.max(0, u.sh - u.d); const low = u.hp - d; u.hp = Math.min(u.max, low + u.h); if (this.log && u.h && u.hp > low && u.hp > 0) this.log.push({ t: this.t, k: 'heal', u: u.id, s: u.s, l: u.l, n: u.hp - low }); u.d = u.h = 0; if (u.hp <= 0) { u.live = false; any = true; if (u.tb && u.tb[0] === this.t) this.over(u); else if (u.c.cast.finale) fin.push(u); if (this.log) this.log.push({ t: this.t, k: 'out', u: u.id, s: u.s, l: u.l, ko: true }) } }
        if (any) for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) { const a = this.army[s][l]; if (a.length && a.some(u => !u.live)) this.army[s][l] = a.filter(u => u.live) }
        for (const u of fin) for (const e of u.c.cast.finale) this.effect(e, u.s, u.l, u.z, u, null, u.c.id);
      }
    }
    /* won over: no last act; it takes its place on the other side a second later, on the beat, with a share of its health and no shield */
    over(u) { const b = this.R.beat, [, s, share, by] = u.tb; by.wo = true; this.booked[s][u.l]++; this.book({ t: Math.ceil((this.t + this.R.summon) / b) * b, s, c: u.c, l: u.l, lock: null, z: u.z, draw: false, share, i: u.i }); if (this.log) this.log.push({ t: this.t, k: 'over', u: u.id, s, l: u.l }) }
    dest(u) { let k = -1; for (let q = 0; q < 3; q++) if (q !== u.l && this.open[q] && (k < 0 || this.army[u.s][q].length < this.army[u.s][k].length)) k = q; return k } // a pushed fighter goes to the open stage with the fewest of its friends
    resolve() {
      const t = this.t, R = this.R, W0 = R.warm;
      // ---- 1. cards and abilities
      const due = [], fire = [];
      while (this.pend.length && this.pend[0].t <= t) {
        const e = this.pend.shift(), { s, c, l, z } = e;
        if (e.draw) { const p = this.p[s]; if (p.q.length) p.hand.push(p.q.shift()) }
        if (!c.trick) this.booked[s][l] -= e.share ? 1 : c.count;
        if (!this.open[l] && !c.wide) { if (e.draw) this.refund(s, l, c); continue }
        if (c.cover) { const had = this.cover[s][l], now = Math.max(had, scale(c.cast.trick[0].amountM, z)); this.cover[s][l] = now; if (this.log) this.log.push({ t, k: 'cast', s, l, id: c.id, lock: null }, { t, k: 'cover', s, l, n: now - had, left: now }); if (c.fx.length > 1) due.push([e, null]); continue } // before anything can reach the tent; what else the card does comes with the other Tricks
        if (c.trick) { due.push([e, null]); continue }
        const g = ++this.uid; if (e.share) { const u = this.unit(c, s, l, z, g); u.i = e.i || 0; u.wo = true; u.hp = Math.max(1, div(u.max * e.share, SHARE)); u.sh = 0; this.join(u); if (this.log) this.log.push({ t, k: 'in', u: u.id, s, l, id: c.id, i: u.i }); continue }
        for (let i = 0; i < c.count; i++) { const u = this.unit(c, s, l, z, g); u.i = i; this.join(u); if (c.cast.entrance) due.push([e, u]); if (this.log) this.log.push({ t, k: 'in', u: u.id, s, l, id: c.id, i }) }
      }
      for (let l = 0; l < 3; l++) if (this.open[l]) for (let s = 0; s < 2; s++) { const a = this.army[s][l]; if (a.length > this.peak) this.peak = a.length; for (const u of a) if (t >= u.pulse && t >= u.st && t >= u.fz) { fire.push(u); u.pulse = t + u.c.pulse.step } }
      for (const [e, u] of due) {
        const { s, c, l, z } = e, lock = e.lock && e.lock.live ? e.lock : c.aimed || c.target === 'pull' ? pickTarget(this.army[1 - s][l], c.target === 'pull' ? 'strongest' : c.target) : null; // somebody who lands in this very moment on a stage that was empty is hit like anybody else
        if (c.cast.zone) { // the same cloud or song again on the same stage starts afresh
          const old = this.zones.findIndex(q => q.s === s && q.l === l && q.c === c); if (old >= 0) { const q = this.zones[old], a = t - q.t; if (q.e.op === 'damage' && a > 0 && a % q.e.step === 0) this.effect(q.e, s, l, q.z, null, null, c.id); this.zones.splice(old, 1) }
          this.zones.push({ s, l, c, t, e: c.cast.zone[0], z }); if (this.log) this.log.push({ t, k: 'zone', s, l, id: c.id }); continue;
        }
        for (const fx of c.cast[c.trick ? 'trick' : 'entrance']) if (c.wide) { for (let k = 0; k < 3; k++) if (this.open[k]) this.effect(fx, s, k, z, u, null, c.id) } else this.effect(fx, s, l, z, u, lock, c.id);
        if (this.log && c.trick && !c.cover) this.log.push({ t, k: 'cast', s, l, id: c.id, lock: lock && lock.id });
      }
      const amp = [[0, 0, 0], [0, 0, 0]];
      if (this.zones.length) this.zones = this.zones.filter(q => {
        const a = t - q.t; if (!this.open[q.l]) return false;
        if (q.e.op === 'amp') { if (a < q.e.len) amp[q.s][q.l] = q.e.share * (q.z * 4) } else if (a && a <= q.e.len && a % q.e.step === 0) this.effect(q.e, q.s, q.l, q.z, null, null, q.c.id);
        return a < q.e.len;
      });
      for (const u of fire) this.effect(u.c.pulse, u.s, u.l, u.z, u, null, u.c.id);
      this.settle();
      // ---- 2. hits: everybody hits from where they stand, whoever is in front (or whom their job says), or the ride if nobody is
      const blow = [], charms = [], full = R.ampLv * 4, all = full * SHARE, thrown = t % SEC ? 0 : this.tentHit();
      for (let l = 0; l < 3; l++) if (this.open[l]) for (let s = 0; s < 2; s++) {
        const us = this.army[s][l]; if (!us.length) continue;
        let au = null, top = 0, two = 0; for (const u of us) if (u.c.aura && t >= u.st && t >= u.fz) { const p = u.c.aura.share; if (p > top) { two = top; top = p; au = u } else if (p > two) two = p } // only the largest boost counts, and nobody boosts themselves
        const foe = this.army[1 - s][l], told = this.log && [], on = foe.map(() => 0); let n = 0;
        for (const u of us) {
          const a = t - u.start; if (a < W0 || (a - W0) % SEC || t < u.st || t < u.fz || t < u.sl && (a - W0) / SEC & 1) continue;
          const h = u.atk + div(Math.max((u === au ? two : top) * full, amp[s][l]) * u.atk, all), to = this.whom(u, foe), free = !to.length;
          if (!h) continue; if (free) n += h; else for (let i = 0; i < to.length; i++) {
            const v = to[i], q = share(h, to.length, i);
            on[to === foe ? i : foe.indexOf(v)] += q;
            // The first biggest hit pops the bubble. A later, bigger hit can still let this one through.
            if (u.c.turn && !u.wo) charms.push([v, u, v.bub && q > v.top ? q : 0]);
            if (q > v.top) v.top = q;
            if (u.c.slow) v.cold = Math.max(v.cold || 0, t + u.c.slow);
          }
          if (told) { const q = { t, k: 'swing', u: u.id, s, l, n: h, to: free ? 0 : to[0].id, ride: free, eff: free ? h : to.reduce((a, _, i) => a + share(h, to.length, i), 0) }; if (to.length > 1) q.also = to.slice(1).map(v => v.id); this.log.push(q); told.push([q, to]) }
        }
        if (n) blow.push([s, l, n, null]); for (let i = 0; i < foe.length; i++) if (on[i]) blow.push([s, l, on[i], foe[i]]);
        if (told) { // what of a hit really counted: no more than the hurt fighter had, and nothing of the one that bursts a bubble
          const burst = new Set(), aimed = thrown ? this.tentFoes(s, l) : [];
          for (const [q, to] of told) to.forEach((v, i) => { // (their tent throws at the same moment: its hit counts among theirs)
            const cap = v.hp + v.sh, one = share(q.n, to.length, i), dart = aimed.includes(v) ? thrown : 0, top = Math.max(v.top, dart), sum = on[to === foe ? i : foe.indexOf(v)] + dart - (v.bub ? top : 0);
            if (v.bub && one === top && !burst.has(v)) { burst.add(v); q.eff -= one } else if (cap < sum) q.eff += div(one * cap, sum) - one;
          });
        }
      }
      if (thrown) for (let l = 0; l < 3; l++) if (this.open[l]) for (let s = 0; s < 2; s++) { // the tents: each at whom tentFoes names, everybody the whole hit
        const foe = this.tentFoes(s, l); if (!foe.length) continue;
        for (const v of foe) { if (thrown > v.top) v.top = thrown; blow.push([s, l, thrown, v]) }
        if (this.log) this.log.push({ t, k: 'tent', s, l, n: thrown, to: foe.map(v => v.id) });
      }
      for (const [v, u, blocked] of charms) if (blocked !== v.top && !(v.tb && v.tb[0] === t)) v.tb = [t, u.s, u.c.turn, u];
      for (const [s, l, n, f] of blow) { if (f) { this.dmg(f, n, 'hit'); if (f.cold) { if (!f.bub) f.sl = Math.max(f.sl, f.cold); f.cold = 0 } } else this.ride(1 - s, l, n, 'hit') }
      this.settle();
      // ---- 3. pushes and pulls: one move per fighter, a pull before a push
      if (this.moves.length) {
        // Keep the source of the chosen move so a preview can show just its own card's effects.
        const go = new Map(); for (const move of this.moves) { const [u, k] = move; if (u.live && (k >= 0 || !go.has(u))) go.set(u, move) } this.moves = [];
        for (const [u, to, by] of [...go.values()].sort((a, b) => a[0].id - b[0].id)) {
          const k = to < 0 ? this.dest(u) : to; if (k < 0 || k === u.l || !this.open[k] || !this.open[u.l]) { if (this.log && k !== u.l) this.log.push({ t, k: 'stuck', u: u.id, s: u.s, l: u.l, by }); continue }
          const from = u.l, a = this.army[u.s]; a[from] = a[from].filter(x => x !== u); u.l = k; this.join(u); if (this.log) this.log.push({ t, k: 'move', u: u.id, s: u.s, l: k, from, by });
        }
      }
      // a line that turns round: the last one stands first. Whoever aims at the tent stays before all of them; two horns in one moment undo each other
      if (this.turns.length) { const list = this.turns; this.turns = []; for (const [s, l, by] of list) { const a = this.army[s][l], raid = a.filter(u => u.c.raid), rest = a.filter(u => !u.c.raid); if (this.open[l] && rest.length > 1) this.army[s][l] = raid.concat(rest.reverse()); if (this.log) this.log.push({ t, k: 'round', s, l, by }) } }
      // ---- 4. rides
      const was = this.first; for (let l = 0; l < 3; l++) if (this.open[l]) {
        const a = this.hp[0][l] <= 0, b = this.hp[1][l] <= 0; if (!a && !b) continue;
        this.open[l] = false; if (a) { this.hp[0][l] = 0; this.score[1]++ } if (b) { this.hp[1][l] = 0; this.score[0]++ } if (!this.first) this.first = t;
        if (this.log) this.log.push({ t, k: 'close', w: a && b ? 2 : a ? 1 : 0, l });
        for (let s = 0; s < 2; s++) { for (const u of this.army[s][l]) u.live = false; this.army[s][l] = [] }
        this.zones = this.zones.filter(q => q.l !== l); this.cover[0][l] = this.cover[1][l] = 0;
      }
      if (!was && this.first && this.score[0] !== this.score[1]) this.leader = this.score[1] > this.score[0] ? 1 : 0;
      this.next = this.when();
    }
    // when does something happen next? Answered from the state alone, so a match loaded at any moment goes on exactly like the one that never stopped
    when() {
      const t = this.t, W0 = this.R.warm; let n = this.pend.length ? this.pend[0].t : INF;
      if (this.R.tentM && this.army.some(a => a.some(b => b.length))) n = Math.min(n, t - t % SEC + SEC); // the tents' next throw (nobody stands on a closed stage)
      for (const a of this.army) for (const b of a) for (const u of b) { const q = t - u.start, h = q < W0 ? u.start + W0 : t + SEC - (q - W0) % SEC; if (h < n) n = h; if (u.pulse < n) n = Math.max(t + 1, u.pulse) }
      for (const q of this.zones) { const h = q.e.op === 'amp' ? q.t + q.e.len : t + q.e.step - (t - q.t) % q.e.step; if (h < n) n = Math.max(t + 1, h) }
      return n;
    }
    tick(to) { // advances to time `to` and resolves everything due on the way
      while (this.win === null && this.t < to) {
        const R = this.R; let n = Math.min(to, this.next, this.t < R.reg ? R.reg : this.t < R.end ? R.end : INF);
        for (const [a] of R.eSteps) if (this.t < a && a < n) n = a;
        const dt = (n - this.t) * this.energyRate(), c = R.cap * this.E; for (const p of this.p) { p.en += dt; if (p.en > c) { p.leak += p.en - c; p.en = c } }
        this.t = n; if (n >= this.next) this.resolve(); this.judge();
      }
    }
    left(s) { let v = 0; for (let l = 0; l < 3; l++) if (this.open[l]) v += Math.max(1, div(this.hp[s][l], SHOW)); return v } // ride health left, exactly as the screen shows it
    /* Two broken rides win at once. At 3:00 whoever has broken more rides wins; if nobody has, the match goes on and the first lead wins it.
       At 5:00 more ride health left wins, and if that is equal too it is a draw. */
    judge() {
      if (this.win !== null) return;
      const R = this.R, [x, y] = this.score, why = Math.max(x, y) >= R.need ? 'two' : x !== y && this.t >= R.reg ? this.t === R.reg ? 'time' : 'sudden' : this.t >= R.end ? 'limit' : null; if (!why) return;
      const d = x - y || this.left(0) - this.left(1); this.win = d > 0 ? 0 : d < 0 ? 1 : -1; this.why = why; this.by = x !== y ? 'rides' : d ? 'health' : 'equal';
    }
  }
  // ---- the wire (CONTRACT.md, section 4)
  const n01 = b => b ? 1 : 0;
  /* everything about a match that both players may see, as plain numbers. A checksum over the same numbers tells a drift.
     Cards with jobs write version 2: a fighter also says until when it is slow, whether it may win nobody over (any more) and whether a bubble is around it, a fighter on its way with how much of its health (0: all) and as which of
     its crew it comes, and `hp` has two more rows: what lies on each tent. Cards without jobs write version 1, as ever */
  function save(m) {
    const deep = m.C.jobs, lv = z => levelOf(z, m.R.lvStep), w = { v: deep ? 2 : 1, t: m.t, uid: m.uid, max: m.max[0], hp: (deep ? [...m.hp, ...m.cover] : m.hp).map(a => a.slice()), open: m.open.map(n01), broken: m.score.slice(), army: [], pend: [], zones: [] };
    for (const a of m.army) for (const b of a) for (const u of b) { const q = [u.id, u.c.n, u.s, u.l, lv(u.z), u.hp, u.max, u.atk, u.sh, u.start, u.pulse < INF ? u.pulse : -1, u.st, u.fz, u.g, u.i]; if (deep) q.push(u.sl, n01(u.wo), n01(u.bub)); w.army.push(q) }
    for (const e of m.pend) { const q = [e.t, e.s, e.c.n, e.l, lv(e.z), e.lock && e.lock.live ? e.lock.id : 0, n01(e.draw)]; if (deep) q.push(e.share || 0, e.i || 0); w.pend.push(q) }
    for (const q of m.zones) w.zones.push([q.s, q.l, q.c.n, q.t, lv(q.z)]);
    w.sum = check(w); return w;
  }
  const check = w => hash(w.t, w.uid, w.max, ...w.hp.flat(), ...w.open, ...w.broken, ...w.army.flat(), ...w.pend.flat(), ...w.zones.flat());
  const sum = m => save(m).sum;
  /* A match from the server's `rides`, at any tick. It goes on exactly like the one that never stopped.
     own: what only this player knows: {me: 0 or 1, energy: whole points, units: what is there of the next one, 0 to 2,799, hand: [cards], queue: [the cards behind it, as far as they are known], levels: {card: level}}.
     Cards are keys or public numbers; a card nobody knows yet is null. The other player's hand and Energy stay unknown: only order() plays for them. rules: what differs from RULES and the cards' own (MODES below) */
  function load(w, C, own, rules) {
    const m = Object.create(Match.prototype), key = x => { const c = x === null || x === undefined ? null : cardOf(C, x); return c && c.id }, z = lv => HP + m.R.lvStep * (lv - 1);
    m.blank(C, rules); m.t = w.t; m.uid = w.uid; m.max = [w.max, w.max]; m.hp = w.hp.slice(0, 2).map(a => a.slice()); m.open = w.open.map(x => !!x); m.score = w.broken.slice();
    if (w.hp.length > 2) m.cover = w.hp.slice(2).map(a => a.slice());
    for (const [id, n, s, l, lv, hp, max, atk, sh, start, pulse, st, fz, g, i, sl, wo, bub] of w.army) m.army[s][l].push({ id, c: numbered(C, n), s, l, z: z(lv), hp, max, atk, sh, start, end: INF, pulse: pulse < 0 ? INF : pulse, st, fz, sl: sl || 0, wo: !!wo, bub: !!bub, tb: null, live: true, g, d: 0, h: 0, top: 0, on: false, i });
    for (const [t, s, n, l, lv, lock, draw, share, i] of w.pend) { const c = numbered(C, n); m.pend.push({ t, s, c, l, lock: lock ? m.find(lock) : null, z: z(lv), draw: !!draw, share: share || 0, i: i || 0 }); if (!c.trick) m.booked[s][l] += share ? 1 : c.count }
    for (const [s, l, n, t, lv] of w.zones) { const c = numbered(C, n); m.zones.push({ s, l, c, t, e: c.cast.zone[0], z: z(lv) }) }
    m.p = [0, 1].map(s => {
      const p = { hand: [], q: [], en: 0, spent: 0, plays: 0, tricks: 0, leak: 0, lv: {}, avg: 0, opens: 0, answers: 0, hidden: true }; if (!own || own.me !== s) return p;
      p.hidden = false; p.hand = own.hand.map(key); p.q = (own.queue || []).map(key); while (p.hand.length + p.q.length < DECK) p.q.push(null);
      p.en = own.energy * m.E + Math.floor((own.units || 0) / 100); // a hundred units are one part of the 28 an Energy has; what is left over is the time inside this tick
      for (const [id, lv] of Object.entries(own.levels || {})) { const c = cardOf(C, /^\d+$/.test(id) ? +id : id); if (c) p.lv[c.id] = lv } return p;
    });
    if (m.score[0] !== m.score[1] && !(m.score[0] && m.score[1])) m.leader = m.score[1] > m.score[0] ? 1 : 0;
    m.next = m.when(); m.judge(); return m;
  }
  // the friendly modes, as rules on top of the match's. sudden: the first broken ride wins. double: Energy comes twice as fast from the start to the end, and the bar starts empty
  const MODES = { sudden: { need: 1 }, double: { start: 0, eSteps: [[0, 2]] } };
  const API = { HP, SONG, SEC, SHOW, INF, RULES, MODES, rng, hash, scale, share, seat, levelOf, compile, at, numbered, pickTarget, Match, AREA, load, save, sum, check };
  if (root) root.Core = API; else module.exports = API;
})(typeof R !== 'undefined' ? R : null);

/* The fighters' pictures: written by tools/art/ride_match_figures.py, never by hand. `v`: each size's WebP by its
   hash, `m`: where its compressed pages are listed. `f`: every drawing as [wide, high, left of the feet, above the
   feet] at size 100, or the number of an earlier drawing it repeats; in this order: it stands, then the nine of its
   throw (the paint flies with the 4th), then hit and stopped where they are drawn. `p`: what it throws and from where: the piece of paint, how high it flies, and
   [right of the feet, below them, wide, 1: in front of it] of the paint in its 2nd, 3rd and 4th drawing. `e`: its face, which stays
   free of the paint that hits it: how far round, then right of the feet and below them in every drawing that is its own. */
R.FIGURES={"_":{"sizes":[100,175],"m":["10cd30cb812d57b3","544c16eb5cbaab36"]},
"balloon-vendor":{"v":["5ffbf9ff70ca0bdd","dd88323e7ed52306"],"f":[[135,151,-67.5,-150.9],0,[154,150,-88.8,-149.9],[181,156,-122.8,-156.3],[179,153,-119.6,-153.1],[137,145,-62.7,-144.6],[145,143,-62.7,-143.5],[145,142,-62.2,-141.9],[141,144,-62.2,-144.0],0,[157,154,-127.5,-153.6],[80,194,-64.0,-193.9]],"p":["ball",0.04,[-86.1,-62.2,34.0,1],[-115.9,-115.9,40.4,1],[-120.2,-98.9,41.5,1]],"e":[20,-23,-106,-28,-102,-36,-107,-28,-103,-3,-99,-2,-100,-5,-98,-15,-100,-24,-107,-23,-109]},
"bounce-house":{"v":["66343acb0ced3c17","2b887e78264ed3c0"],"f":[[145,151,-72.7,-150.6],0,[147,144,-73.4,-143.5],[153,119,-77.3,-119.3],[143,159,-73.4,-158.5],[144,155,-74.1,-155.3],[146,150,-75.5,-149.2],[144,151,-71.9,-150.6],[148,144,-74.1,-143.9],0,[152,148,-78.8,-147.7],[153,112,-80.2,-111.8]],"p":["ball",0.16,[5.0,-117.1,35.0],[5.0,-112.1,40.7],[6.1,-134.9,42.8,1,50]],"e":[14,-12,-66,-12,-66,-12,-59,-13,-43,-12,-41,-12,-43,-12,-76,-12,-68,-3,-56,-4,-51]},
"bruno-the-bear":{"v":["8a976e8b2d0d5922","45479fe923d3d7c5"],"f":[[138,151,-69.0,-149.7],0,[126,150,-77.0,-149.3],[122,151,-66.9,-151.4],[124,146,-58.6,-145.1],[109,138,-44.8,-136.8],[109,137,-44.8,-135.9],[109,143,-44.8,-141.4],[138,151,-69.4,-149.7],0,[134,151,-63.5,-149.7],[90,151,-44.6,-150.1]],"p":["ball",0.05,[-71.9,-105.8,42.7,1],[-53.1,-151.8,45.2,1],[-46.0,-138.0,46.8,1,-23]],"e":[20,-4,-114,-11,-112,-3,-119,13,-107,22,-92,24,-90,7,-96,-4,-113,4,-117,2,-113]},
"bulldozer-beetle":{"v":["ac118fa4c14504a3","f4d15cee79367f96"],"f":[[226,151,-112.5,-151.3],0,[225,175,-111.2,-162.0],[214,168,-99.8,-167.4],[202,205,-87.7,-204.2],[187,227,-73.7,-226.3],[200,201,-86.4,-200.2],[210,177,-96.4,-176.8],[226,156,-111.8,-155.3],0,[211,176,-96.8,-176.1],[215,164,-102.5,-164.7]],"p":["ball",0.04,[-68.2,-44.1,45.4,1],[-70.8,-161.7,53.5,1],[-60.1,-209.8,57.5,1,-33]],"e":[42,-27,-58,-22,-39,-16,-88,-11,-116,-13,-120,-17,-100,-21,-82,-26,-56,-27,-67,-26,-37]},
"cannonball-coyote":{"v":["89d4a493a7444879","cf1ff69a09338f5a"],"f":[[110,151,-54.6,-151.1],0,[110,133,-54.6,-133.1],[116,103,-57.3,-103.1],[118,101,-58.2,-101.8],[107,159,-54.2,-159.0],[108,166,-53.8,-166.1],[112,143,-55.5,-143.2],[111,143,-55.1,-143.2],0,[114,141,-54.6,-140.7],[110,134,-54.6,-133.8]],"p":["ball",0.06,[44.0,-83.2,17.6,1],[45.8,-73.1,22.0,1],[48.0,-74.0,30.8,1,19]],"e":[18,20,-101,17,-80,18,-72,18,-72,9,-117,7,-123,20,-96,20,-94,8,-105,20,-83]},
"carousel":{"v":["705720fb339b59cb","a96d048a3591ea56"],"f":[[124,151,-61.7,-151.0],0,[125,148,-62.0,-147.1],[128,135,-63.8,-134.2],[123,157,-61.3,-157.0],[123,157,-61.3,-156.3],[122,163,-61.0,-162.2],[126,143,-62.7,-142.6],[124,153,-61.7,-152.8],0,[155,157,-76.2,-156.8],[124,143,-61.7,-143.1]],"p":["ball",0.12,[0.4,-148.9,26.6],[0.4,-136.6,32.2],[0.4,-166.4,37.8]],"e":[15,-1,-51,-1,-50,-1,-47,-1,-54,-1,-54,-2,-57,-1,-49,-1,-52,3,-54,-1,-44]},
"confetti-kid":{"v":["80201eba3a473106","639fa4439506da12"],"f":[[76,151,-37.7,-150.6],0,[98,147,-60.8,-147.5],[84,145,-45.5,-144.7],[78,149,-37.3,-149.4],[87,150,-37.3,-149.8],[87,150,-37.3,-149.8],[76,148,-37.3,-148.3],[75,149,-37.3,-149.4],0,[100,161,-49.8,-160.9],[76,143,-37.7,-142.3]],"p":["ball",0.04,[-53.1,-38.1,17.3,1],[-14.2,-35.0,19.7,1],[7.1,-64.9,29.1,1]],"e":[18,4,-96,-18,-93,-4,-89,12,-94,16,-96,16,-96,8,-92,4,-94,-2,-103,2,-95]},
"crew-beach-ball-crew-1":{"v":["4f18cc142b7a2f8c","d76b7ecc79da04e9"],"f":[[151,150,-75.5,-150.2],0,[156,144,-91.5,-144.0],[155,151,-99.6,-151.0],[163,148,-98.9,-148.3],[159,147,-100.0,-147.5],2,[151,146,-81.7,-145.9],[151,150,-76.3,-150.2],0,[171,137,-85.0,-137.3],[134,149,-67.1,-149.4]],"p":["ball",0.08,[-80.1,-57.9,28.8,1],[-83.9,-124.0,31.1,1],[-80.1,-131.0,35.8,1,-30]],"e":[36,0,-80,-10,-74,-24,-89,-9,-86,-19,-82,-4,-76,-1,-80,3,-82,4,-78]},
"crew-beach-ball-crew-2":{"v":["eb911ede2634f9b6","c3eba788c368aaa3"],"f":[[153,151,-76.4,-150.8],0,[171,149,-98.8,-149.3],[163,152,-94.5,-152.4],[169,152,-91.4,-152.0],[147,149,-66.4,-148.9],[149,150,-71.0,-150.1],[151,151,-73.7,-150.8],[153,151,-76.4,-151.2],0,[174,138,-87.0,-138.0],[138,150,-68.5,-150.2]],"p":["ball",0.08,[-90.0,-98.9,30.9,1],[-81.9,-135.9,30.9,1],[-74.1,-146.0,36.3,1,-21]],"e":[36,0,-77,-8,-80,-14,-86,-3,-83,6,-74,2,-76,1,-76,0,-77,2,-80,4,-81]},
"crew-beach-ball-crew-3":{"v":["a3b7d521bb8b372a","7c4d9e9074189135"],"f":[[154,151,-76.8,-150.8],0,[166,146,-81.4,-145.4],[135,181,-68.6,-181.1],[140,160,-71.3,-159.8],[153,143,-72.5,-142.7],[164,142,-78.7,-141.9],[156,147,-76.8,-147.0],[155,150,-76.8,-149.7],0,[181,138,-89.6,-137.4],[138,150,-68.8,-149.8]],"p":["ball",0.08,[1.2,-151.0,30.3,1],[3.1,-163.8,44.3,1],[24.8,-146.0,40.4,1,55]],"e":[36,0,-77,-2,-77,0,-87,-1,-74,-1,-71,-1,-70,-1,-74,0,-77,0,-76,-1,-79]},
"crew-drumline-ducks-1":{"v":["936e79dca6c0fcae","bf1de45895b5587c"],"f":[[97,152,-48.9,-151.6],0,[80,152,-44.3,-151.6],[73,152,-39.3,-151.6],[69,150,-34.7,-149.9],[74,148,-37.9,-148.1],[74,149,-37.9,-149.2],[77,150,-38.3,-150.2],[78,152,-38.6,-151.6],0,[109,151,-59.4,-150.3],[62,151,-30.9,-150.9]],"p":["drops",0.12,[0.0,-49.0,27.0,1],[1.1,-50.1,29.8,1],[2.8,-55.0,34.8,1]],"e":[14,2,-95,3,-96,3,-96,4,-94,4,-91,4,-92,4,-93,2,-95,-4,-102,-3,-94]},
"crew-drumline-ducks-2":{"v":["c5cb137f3bbdbc4d","6778d8eb3c771880"],"f":[[99,151,-49.4,-151.3],0,[79,152,-36.3,-151.3],[75,154,-38.1,-154.1],[75,148,-39.5,-147.4],[77,146,-40.6,-145.7],[77,145,-40.6,-144.9],[78,148,-39.5,-147.4],[78,152,-39.1,-151.3],0,[102,149,-54.7,-149.7],[63,150,-32.6,-150.6]],"p":["drops",0.12,[3.2,-47.2,26.8,1],[2.1,-50.0,30.3,1],[0.0,-53.1,35.2,1]],"e":[14,0,-95,-2,-95,-5,-99,-4,-90,-3,-89,-3,-88,-2,-91,0,-94,1,-96,-2,-94]},
"crew-drumline-ducks-3":{"v":["3ee2e3184c3d006f","9a352f7dbc8106bd"],"f":[[96,151,-48.2,-151.3],0,[76,151,-43.3,-150.9],[74,151,-38.7,-150.6],[72,149,-36.6,-149.2],[72,148,-35.2,-148.1],[77,150,-37.6,-150.2],[80,150,-39.1,-150.2],[91,151,-45.0,-150.9],0,[106,150,-57.0,-150.1],[63,150,-32.5,-150.8]],"p":["drops",0.12,[0.0,-49.2,26.7,1],[1.1,-49.9,30.2,1],[1.1,-54.1,35.1,1]],"e":[14,0,-95,2,-96,3,-98,1,-96,0,-93,-2,-95,-1,-94,0,-94,-1,-100,-1,-94]},
"crew-drumline-ducks-4":{"v":["985e05fe6177c02a","88b2d471ca720426"],"f":[[97,152,-48.7,-151.6],0,[93,153,-52.5,-152.7],[91,154,-55.4,-154.1],[84,148,-50.4,-148.1],[80,147,-45.8,-146.4],[79,146,-44.1,-146.0],[84,149,-45.8,-148.5],[92,152,-48.3,-152.0],0,[103,151,-56.9,-150.7],[65,151,-34.3,-151.1]],"p":["drops",0.12,[-1.1,-47.0,26.9,1],[1.1,-47.0,29.7,1],[2.1,-53.0,35.3,1]],"e":[14,0,-95,-4,-95,-7,-98,-5,-92,-4,-91,-4,-90,-2,-92,0,-96,-8,-96,-2,-96]},
"crew-ferret-duo-1":{"v":["2a0f1b0cde65db00","b5256b6edc4ff95e"],"f":[[106,152,-52.8,-151.6],0,[115,139,-68.3,-139.7],[132,148,-84.8,-148.8],[136,135,-70.7,-135.1],[112,137,-35.2,-136.9],[113,137,-35.2,-136.9],[107,136,-38.0,-136.2],[115,151,-62.3,-150.9],0,[127,152,-79.6,-151.6],[83,152,-34.9,-151.6]],"p":["ball",0.04,[-60.0,-80.1,26.8,1],[-70.9,-118.8,31.0,1],[-68.1,-99.1,31.7,1]],"e":[17,11,-114,-4,-107,-11,-117,33,-100,43,-103,44,-103,34,-100,12,-113,-19,-114,5,-124]},
"crew-ferret-duo-2":{"v":["78f20d2d7cf6f978","8b78f43330dd7cce"],"f":[[99,151,-49.4,-150.6],0,[106,147,-32.9,-147.5],[130,152,-32.9,-152.1],[132,139,-32.9,-138.7],[139,142,-52.2,-142.2],[131,149,-80.6,-148.9],[100,140,-42.7,-140.5],[85,149,-34.7,-149.2],0,[113,151,-49.4,-150.6],[83,151,-49.4,-150.6]],"p":["ball",0.04,[66.0,-86.0,26.7,1],[80.1,-108.2,30.9,1],[85.0,-108.2,30.9,1,4]],"e":[17,-10,-111,33,-107,40,-114,16,-100,-20,-108,-17,-119,-3,-110,14,-110,13,-110,-6,-119]},
"crew-firefly-swarm-1":{"v":["67dd5542250fa144","9a52883180da9e1f"],"f":[[128,151,-63.9,-150.6],0,[162,138,-81.5,-138.7],[161,142,-81.1,-142.6],[129,181,-65.0,-181.6],[126,179,-63.2,-179.1],[127,178,-63.9,-178.0],[127,152,-63.6,-152.1],[132,146,-66.0,-146.4],0,[140,136,-71.0,-135.8],[81,159,-40.6,-158.9]],"p":["ball",0.04,[67.9,-82.0,19.7,1],[69.0,-110.2,25.3,1],[2.1,-176.0,30.3,1,48]],"e":[21,0,-87,0,-77,0,-86,-2,-100,-2,-98,-2,-98,-1,-89,0,-85,-1,-87,-2,-91]},
"crew-pretzel-pigeons-1":{"v":["fe51cedbf0476083","9d15f7521723b31e"],"f":[[105,151,-52.4,-150.9],0,[113,148,-58.1,-148.5],[134,150,-74.1,-150.2],[147,151,-84.7,-150.6],[123,151,-54.2,-150.9],[136,152,-60.2,-152.4],[130,151,-58.5,-150.9],[109,151,-54.9,-150.6],0,[155,152,-81.6,-151.6],[99,162,-53.3,-161.6]],"p":["ball",0.04,[-44.0,-86.8,26.9,1],[-61.0,-125.1,31.2,1],[-65.9,-123.0,31.9,1,-10]],"e":[17,11,-112,1,-108,-8,-112,-9,-112,4,-111,6,-114,7,-111,9,-110,11,-109,6,-126]},
"crew-pretzel-pigeons-2":{"v":["dc8ff50dc44ed6d7","dd5153ecb900cc91"],"f":[[106,152,-53.1,-151.6],0,[113,149,-55.6,-149.2],[141,152,-71.8,-151.6],[143,151,-72.5,-151.3],[142,149,-85.5,-149.2],[141,151,-82.3,-150.9],[125,148,-67.9,-148.5],[113,149,-58.1,-149.2],0,[160,153,-79.7,-152.3],[104,162,-46.9,-161.5]],"p":["ball",0.04,[25.0,-60.0,26.8,1],[55.0,-133.0,31.0,1],[57.1,-131.9,31.7,1,10]],"e":[18,-10,-109,-6,-105,-1,-111,-1,-111,-20,-108,-22,-111,-17,-108,-12,-107,-4,-114,-1,-121]},
"disco-panda":{"v":["85baebec45af1cab","0dfd825e70bcea92"],"f":[[104,151,-52.1,-151.0],0,[107,144,-55.1,-144.1],[107,148,-55.5,-147.5],[105,155,-53.4,-154.9],[105,154,-53.8,-154.0],[105,154,-53.8,-153.6],[108,153,-56.8,-152.7],[105,151,-53.4,-151.0],0,[132,151,-64.5,-151.0],[114,151,-62.1,-151.0]],"p":["ball",0.04,[-51.2,-62.9,28.6,1],[-49.9,-91.1,30.4,1],[-46.9,-141.0,33.0,1,-17]],"e":[20,-3,-106,-17,-98,-8,-102,2,-110,2,-110,2,-110,4,-110,-1,-106,4,-111,-2,-106]},
"drumroll-dog":{"v":["64eef5561f155d80","ea67afe3a2d15159"],"f":[[123,151,-61.5,-151.0],0,[114,151,-58.4,-151.8],[133,157,-69.7,-157.2],[137,150,-70.8,-150.2],[129,146,-64.6,-146.3],[119,147,-59.9,-147.5],[118,152,-59.2,-152.2],[121,152,-61.1,-152.2],0,[144,151,-73.6,-151.0],[84,151,-44.5,-151.0]],"p":["ball",0.04,[-1.2,-68.1,24.1,1],[0.0,-68.9,30.4,1],[0.0,-61.9,35.8,1]],"e":[20,0,-110,-1,-110,-1,-118,-1,-110,0,-104,-1,-106,0,-112,0,-113,1,-119,0,-112]},
"fireworks-tower":{"v":["d6acf1fa85e04aba","cdf6ad53be8c06a4"],"f":[[136,151,-68.1,-151.0],0,[140,140,-70.2,-139.7],[142,132,-71.6,-131.6],[134,173,-67.4,-172.5],[129,192,-65.3,-191.9],[129,195,-64.9,-195.1],[138,144,-69.5,-143.6],[137,151,-68.8,-151.0],0,[155,151,-78.0,-151.4],[136,151,-68.1,-151.2]],"p":["ball",0.16,[0.4,-141.1,29.6],[0.4,-133.4,35.3],[0.4,-179.9,39.5]],"e":[14,0,-106,0,-98,-1,-92,-1,-120,-2,-135,-2,-138,0,-101,0,-106,0,-107,0,-106]},
"ghost-conductor":{"v":["87ded1690636689f","d870e040b0588ae8"],"f":[[107,151,-53.7,-151.0],0,[96,134,-50.6,-133.7],[78,136,-39.5,-135.9],[86,138,-44.0,-137.7],[96,129,-47.1,-128.8],[110,125,-57.3,-124.4],[92,125,-48.9,-124.8],[98,133,-49.3,-133.2],0,[124,157,-64.9,-157.5],[62,151,-33.4,-151.0]],"p":["ball",0.04,[-48.9,-128.8,24.0,1],[-15.1,-135.0,28.4,1],[-36.9,-140.8,32.0,1,-23]],"e":[18,-2,-106,-2,-94,0,-96,-1,-94,2,-82,2,-78,-1,-80,-2,-92,7,-110,-2,-110]},
"hype-dragon":{"v":["daa508b2ad666ce9","4d9a3741c4ad928d"],"f":[[154,150,-77.0,-150.3],0,[178,143,-91.5,-143.7],[125,140,-58.8,-140.0],[212,171,-106.4,-171.1],[200,181,-101.1,-181.0],[202,180,-101.9,-180.2],[191,147,-95.3,-147.9],[168,151,-82.8,-151.2],0,[175,163,-90.4,-163.7],[98,150,-36.4,-150.3]],"p":["ball",0.04,[0.0,-66.1,25.6,1],[0.0,-62.8,29.8,1],[-36.0,-90.1,37.2,1,-22]],"e":[18,0,-108,0,-95,-1,-87,-1,-106,-1,-104,-1,-104,0,-103,0,-106,0,-126,2,-110]},
"hype-hamster":{"v":["df9a80263f3b8cff","45914af52b67240f"],"f":[[134,152,-67.2,-151.6],0,[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],[134,152,-67.2,-152.0],0,[134,152,-67.2,-151.6],[135,152,-67.4,-151.6]],"p":["ball",0.04,[-51.8,-74.0,29.2,1],[-61.2,-106.8,32.8,1],[-59.8,-58.9,37.2,1,-9]],"e":[18,-14,-97,-22,-94,-28,-105,-28,-87,-28,-80,-28,-78,-22,-78,-13,-98,-5,-113,-20,-103]},
"hype-train":{"v":["07fa89e836d51a6a","3a818497fa474de2"],"f":[[125,125,-62.5,-125.0],0,[125,117,-62.9,-116.9],[125,114,-62.9,-114.4],[125,146,-62.9,-145.8],[125,156,-62.9,-155.7],[125,145,-62.9,-144.8],[125,130,-62.9,-129.6],[125,126,-62.9,-126.4],0,[125,133,-62.5,-133.1],[125,119,-62.5,-118.8]],"p":["ball",0.14,[-10.9,-119.0,26.8],[-9.9,-119.0,31.8],[-7.1,-150.1,38.1,1,39]],"e":[11,-29,-68,-31,-64,-32,-65,-28,-75,-28,-71,-29,-67,-29,-66,-29,-68,-28,-67,-28,-66]},
"inferno-tortoise":{"v":["5e487a14df185df6","6fe441e0714216db"],"f":[[155,150,-77.5,-150.3],0,[156,150,-77.5,-149.4],[157,149,-77.5,-149.0],[152,154,-77.5,-153.7],[152,145,-77.5,-144.7],[153,150,-77.5,-149.4],[154,150,-77.5,-149.8],[154,151,-77.5,-150.3],0,[154,157,-77.5,-157.0],[143,117,-68.4,-117.1]],"p":["ball",0.04,[0.0,-153.0,32.7],[0.0,-155.2,38.7],[8.2,-165.9,42.1,0,18]],"e":[22,-43,-80,-43,-66,-40,-44,-62,-67,-58,-97,-55,-86,-52,-69,-45,-77,-31,-110,-23,-33]},
"kraken-tank":{"v":["8f9ad313dab3ea75","a33dcaaf616be7a1"],"f":[[121,152,-60.3,-152.0],0,[121,153,-60.7,-152.4],[121,153,-60.7,-152.4],[121,165,-60.7,-164.3],[121,162,-60.7,-161.5],[121,155,-60.7,-154.5],[121,157,-60.7,-156.2],[121,155,-60.7,-154.5],0,[121,163,-60.3,-163.4],[121,152,-60.3,-152.0]],"p":["ball",0.14,[0.0,-155.9,26.8],[0.0,-159.1,31.7],[-3.2,-171.0,38.1,1,-53]],"e":[21,-5,-70,-8,-59,-3,-102,-8,-90,-8,-76,-7,-64,-6,-62,-5,-70,0,-75,-6,-79]},
"lifeguard-capybara":{"v":["cf17a34ca7b8fc6c","e52ba1e6a3dc44fd"],"f":[[106,152,-53.0,-151.6],0,[135,153,-51.7,-153.3],[152,154,-50.8,-154.2],[148,153,-53.9,-153.3],[103,151,-54.8,-151.1],[112,151,-74.2,-151.1],[94,150,-54.8,-150.7],[106,151,-53.5,-151.6],0,[158,149,-84.2,-148.7],[78,152,-36.5,-151.6]],"p":["ball",0.04,[69.1,-62.9,31.0,1],[92.2,-131.2,36.3,1],[86.9,-124.1,39.9,1]],"e":[21,5,-115,7,-115,8,-118,5,-116,-6,-111,-8,-111,-7,-111,4,-113,0,-121,4,-116]},
"mailman-sprint":{"v":["9533df9540601a9a","45234b138bce991f"],"f":[[91,152,-45.8,-151.6],0,[91,149,-45.8,-149.0],[107,152,-62.6,-152.4],[101,149,-57.4,-149.4],[96,148,-50.5,-148.1],[107,151,-46.2,-151.1],[91,149,-45.3,-148.5],[92,150,-45.3,-150.3],0,[133,149,-59.3,-148.1],[78,152,-35.8,-151.8]],"p":["ball",0.04,[-25.1,-78.8,26.8,1],[-48.9,-109.1,32.0,1],[-47.2,-100.9,36.4,1]],"e":[18,0,-106,-6,-102,-10,-108,-9,-103,4,-99,8,-104,5,-100,1,-104,7,-105,3,-108]},
"marching-mammoth":{"v":["9a7ed26f38bdb4fe","6f2e9ffc366b79a3"],"f":[[141,152,-70.3,-151.6],0,[133,145,-61.8,-145.1],[140,148,-62.6,-148.3],[151,176,-74.8,-176.4],[146,206,-71.9,-206.9],[144,212,-69.9,-211.7],[141,167,-70.7,-167.0],[141,150,-69.9,-150.0],0,[139,179,-51.5,-178.8],[120,152,-49.8,-151.6]],"p":["ball",0.1,[-44.0,-116.1,23.6,1],[-44.0,-112.1,30.2,1],[-66.0,-163.8,35.9,1,-19]],"e":[20,-11,-106,-7,-95,-6,-98,-8,-118,-8,-123,-7,-123,-11,-105,-11,-103,7,-116,25,-100]},
"ninja-lemur":{"v":["2d14d5b99c27912f","bcf8f1107f0315af"],"f":[[96,151,-48.2,-150.8],0,[91,149,-44.3,-148.9],[91,148,-45.1,-148.1],[112,141,-61.4,-141.5],[129,137,-63.0,-137.6],[135,137,-62.6,-137.6],[124,139,-52.5,-139.6],[112,147,-47.4,-147.3],0,[134,151,-72.0,-151.0],[69,142,-41.8,-142.2]],"p":["ball",0.04,[-5.8,-54.1,21.0,1],[-5.8,-52.9,24.9,1],[-51.0,-42.8,31.1,1]],"e":[17,-7,-86,-7,-77,-8,-76,-26,-78,-28,-82,-28,-82,-18,-80,-10,-84,-14,-100,-5,-89]},
"parade-float":{"v":["f23885bdcf3b3810","f01dddc2ea97bb83"],"f":[[128,151,-63.9,-151.0],0,[129,150,-64.6,-149.9],[137,141,-68.8,-141.1],[129,151,-64.9,-150.6],[123,158,-62.1,-158.4],[123,159,-61.7,-159.1],[129,150,-64.9,-149.9],[129,151,-64.6,-150.6],0,[130,151,-63.9,-151.0],[128,152,-63.9,-152.1]],"p":["ball",0.08,[-20.1,-72.0,28.2,1],[-20.1,-67.0,35.3,1],[-21.2,-73.0,40.9,1]],"e":[15,-19,-72,-19,-72,-20,-67,-20,-72,-20,-78,-19,-79,-20,-72,-19,-72,-18,-73,-18,-74]},
"peacock-prince":{"v":["ad76d2bc01e12bb2","c96783a6773a4864"],"f":[[50,151,-25.2,-151.0],0,[82,136,-23.8,-136.4],[91,129,-23.8,-128.6],[89,128,-23.8,-127.7],[152,145,-90.1,-144.6],[149,163,-76.0,-163.4],[135,145,-75.5,-145.1],[94,150,-55.4,-150.1],0,[137,151,-67.7,-151.2],[48,157,-23.8,-156.5]],"p":["ball",0.04,[61.8,-53.1,30.2,1],[74.1,-97.9,35.7,1],[75.0,-102.0,40.3,1]],"e":[12,0,-113,13,-95,18,-85,16,-83,-11,-108,-10,-108,-4,-103,0,-110,0,-109,0,-118]},
"phoenix-chick":{"v":["9c9ea4ce140b5e9b","f6d475bf6f154b8b"],"f":[[131,151,-65.6,-151.0],0,[88,146,-44.9,-146.2],[82,142,-41.8,-141.8],[122,176,-60.3,-175.7],[127,151,-64.3,-150.6],[134,146,-67.4,-146.2],[133,146,-66.9,-146.2],[133,148,-66.0,-147.9],0,[139,141,-68.9,-141.0],[82,88,-42.1,-88.2]],"p":["ball",0.04,[-43.1,-51.1,26.4,1],[-44.9,-48.9,32.6,1],[-51.1,-147.9,37.9,1,-24]],"e":[20,0,-89,0,-80,0,-75,0,-112,0,-86,0,-83,0,-84,1,-88,5,-110,0,-48]},
"piano-llama":{"v":["837679fe1f5e2f76","35a710f008948078"],"f":[[141,150,-70.7,-150.2],0,[141,153,-70.7,-152.6],[141,155,-70.7,-155.0],[144,142,-73.5,-141.8],[144,139,-74.3,-139.0],[143,140,-72.7,-139.8],[142,148,-71.9,-148.2],[141,151,-70.7,-150.6],0,[162,155,-91.5,-155.4],[141,155,-70.7,-154.8]],"p":["ball",0.12,[51.9,-102.9,27.9],[51.9,-106.1,35.1],[53.1,-108.9,39.9,0,19]],"e":[18,-12,-110,-19,-111,-31,-121,10,-98,10,-95,10,-96,-8,-106,-11,-110,-48,-125,-35,-114]},
"rocket-rabbit":{"v":["34d763b2839e5485","d4aa60b4e40476b4"],"f":[[79,152,-32.7,-150.4],0,[78,145,-41.1,-143.6],[87,133,-46.7,-132.1],[93,137,-43.9,-135.6],[99,122,-27.1,-121.3],[93,127,-27.1,-125.7],[85,140,-27.1,-138.8],[74,153,-28.7,-152.0],0,[135,116,-63.7,-114.6],[68,154,-30.3,-152.8]],"p":["ball",0,[-44.9,-48.1,36.1,1],[-50.9,-101.1,40.9,1],[-52.9,-105.1,43.3,1]],"e":[18,-1,-93,0,-85,4,-91,16,-90,27,-77,19,-82,11,-88,8,-90,7,-89,5,-90]},
"rollercoaster-rex":{"v":["0e6aa660f9863576","d65bb83d2e88b7c9"],"f":[[121,151,-60.7,-151.0],0,[122,150,-60.7,-150.2],[132,157,-60.7,-157.2],[134,165,-60.7,-165.4],[135,161,-60.7,-161.3],[129,161,-60.7,-160.8],[122,150,-60.7,-149.8],[122,149,-60.7,-148.9],0,[122,162,-60.7,-162.3],[122,142,-60.7,-141.7]],"p":["ball",0.04,[-34.1,-105.9,27.1,1],[-25.0,-121.9,32.8,1],[-41.9,-121.0,36.9,1,-6]],"e":[23,-10,-121,5,-121,19,-131,-3,-137,-22,-130,-28,-130,-20,-119,-13,-116,9,-133,-11,-103]},
"shadow-raccoon":{"v":["42a355aa8fa13e0a","6ae64213826454ed"],"f":[[108,152,-54.0,-152.0],0,[108,152,-51.6,-152.5],[110,153,-53.0,-153.4],[132,146,-90.9,-146.3],[136,147,-95.2,-146.8],[136,147,-95.7,-146.8],[133,145,-90.4,-144.9],[112,148,-72.4,-147.7],0,[147,152,-79.0,-152.5],[99,152,-46.6,-152.0]],"p":["ball",0.04,[32.2,-81.0,27.5,1],[34.1,-81.0,33.1,1],[46.9,-75.8,37.9,1]],"e":[20,-4,-106,-11,-101,-12,-100,14,-97,14,-97,14,-97,10,-95,1,-99,2,-112,-4,-105]},
"sir-slothington":{"v":["154cb52e50525699","372d73f261a63341"],"f":[[115,152,-57.5,-151.6],0,[126,151,-68.7,-151.1],[162,153,-106.5,-152.9],[159,151,-101.8,-150.7],[116,150,-56.7,-150.3],[112,151,-52.8,-151.1],[114,152,-54.5,-151.6],[113,152,-55.0,-151.6],0,[173,153,-86.9,-152.9],[124,153,-61.8,-152.7]],"p":["ball",0.1,[-59.0,-50.8,31.0,1],[-83.1,-137.8,37.9,1],[-80.1,-114.1,41.3,1]],"e":[17,0,-120,-1,-119,-6,-121,-3,-118,3,-118,4,-119,4,-120,2,-120,3,-124,0,-123]},
"slippery-seal":{"v":["88dd3916328ee637","6f7598b73aa3c361"],"f":[[121,151,-60.9,-151.0],0,[95,144,-48.7,-144.0],[95,138,-48.3,-137.9],[117,164,-59.6,-164.5],[122,161,-59.2,-160.6],[115,149,-57.4,-148.8],[122,146,-60.9,-145.8],[124,149,-62.2,-148.4],0,[109,154,-55.2,-154.1],[95,158,-48.7,-158.4]],"p":["ball",0.04,[-0.9,-151.0,32.2],[-9.1,-148.8,35.7],[-19.1,-168.0,40.0,1,-48]],"e":[20,0,-109,-1,-95,-1,-73,2,-126,2,-125,2,-116,0,-102,0,-104,2,-130,-1,-118]},
"snack-cart":{"v":["19b5e242da073503","0c2f10514f719c7b"],"f":[[124,152,-61.8,-150.9],0,[135,151,-72.8,-150.6],[136,150,-73.5,-150.6],[125,150,-59.7,-152.7],[124,152,-52.9,-155.2],[123,151,-54.3,-153.4],[130,150,-67.8,-150.9],[124,151,-62.5,-151.6],0,[125,165,-62.0,-163.4],[125,152,-62.2,-151.3]],"p":["heap",0.14,[-58.0,-138.8,42.7],[-54.1,-159.1,42.7],[-43.1,-159.1,44.1,1,-8]],"e":[15,-12,-75,-12,-75,-11,-76,-7,-82,-2,-88,-4,-85,-10,-77,-14,-76,-15,-81,-14,-73]},
"snow-cone-yeti":{"v":["6c54ce6983f8708c","59c00855c96553cb"],"f":[[116,152,-57.9,-151.6],0,[132,150,-74.7,-149.0],[131,150,-75.6,-149.0],[128,147,-69.5,-146.0],[124,153,-57.4,-152.4],[124,155,-57.4,-153.7],[120,150,-57.4,-149.4],[123,151,-63.5,-150.3],0,[131,152,-92.8,-151.6],[94,152,-56.4,-151.6]],"p":["ball",0.08,[-64.1,-39.0,30.3,1],[-68.9,-54.1,36.4,1],[-65.0,-31.2,40.7,1]],"e":[18,-4,-118,0,-113,4,-112,2,-110,-1,-120,-2,-121,-2,-115,-4,-116,-17,-109,-5,-112]},
"squeaky-mouse":{"v":["3909665ae176df58","5e29f6346eaed081"],"f":[[107,151,-53.1,-151.2],0,[107,156,-45.1,-155.8],[109,156,-46.3,-155.8],[99,148,-46.7,-148.2],[116,140,-60.2,-140.2],[122,139,-63.2,-139.4],[122,139,-63.2,-139.4],[120,147,-61.1,-146.9],0,[109,149,-51.4,-149.1],[89,152,-43.8,-152.0]],"p":["ball",0.04,[-40.0,-122.0,24.4,1],[-40.0,-124.1,28.6,1],[-31.1,-84.1,31.1,1]],"e":[20,0,-101,2,-104,2,-105,-1,-95,-2,-87,-2,-86,-3,-86,-1,-94,5,-114,1,-102]},
"strongman-otter":{"v":["68d274bd99b2af7e","6f9c584104c4315a"],"f":[[159,152,-79.2,-151.6],0,[159,135,-79.6,-134.7],[160,162,-80.1,-161.7],[159,199,-79.2,-198.9],[159,172,-79.2,-171.8],[159,148,-78.7,-147.2],[159,146,-79.2,-145.8],[159,150,-79.6,-149.1],0,[132,143,-56.8,-142.4],[152,153,-75.8,-152.3]],"p":["ball",0.04,[-60.0,-62.0,31.9,1],[-60.0,-142.8,37.8,1],[-60.0,-195.1,42.6,1,-11]],"e":[17,-3,-126,-3,-107,-3,-139,-2,-143,-3,-135,-4,-124,-4,-120,-3,-122,21,-121,-2,-127]},
"unit-bouncer":{"v":["e849eee31ce3b05d","cc1a727906cec5d8"],"f":[[134,151,-67.0,-151.3],0,[138,148,-68.8,-148.1],[144,138,-72.3,-138.2],[164,124,-82.9,-124.1],[165,123,-83.9,-123.4],[152,136,-77.2,-136.5],[134,152,-67.0,-152.7],[136,151,-68.4,-150.9],0,[137,151,-69.3,-151.3],[112,151,-56.6,-151.3]],"p":["ball",0.04,[-3.2,-147.1,28.2],[-8.1,-139.0,33.8],[-18.0,-132.0,37.3,1,-47]],"e":[24,0,-91,1,-88,1,-85,-2,-48,2,-42,0,-64,0,-90,0,-89,1,-118,0,-95]},
"unit-marcher":{"v":["8012f81dca2fa1ac","230cfa3240dfce0e"],"f":[[97,151,-48.5,-151.0],0,[91,152,-41.8,-151.4],[91,151,-40.4,-150.3],[89,151,-39.7,-150.6],[84,153,-35.5,-152.8],[84,152,-35.5,-151.4],[84,152,-34.8,-151.7],[94,152,-45.3,-151.4],0,[144,144,-71.8,-143.8],[70,151,-35.4,-151.0]],"p":["ball",0.04,[-35.1,-108.9,23.9,1],[-29.8,-111.0,28.1,1],[-42.8,-105.0,30.9,1,-15]],"e":[15,0,-86,0,-86,2,-87,1,-86,0,-84,0,-86,1,-86,0,-86,2,-93,1,-86]}};

/* Everybody standing still, 78 px tall: written by tools/art/ride_match_board.py, never by hand. A row is
   [x, y, wide, high, left of the feet, above the feet]. */
R.PICTURES={small:{"v":"3d952ce59636f716","h":78,"size":[1024,331],"at":{"balloon-vendor":[2,2,70,79,-35.1,-78.5],"bounce-house":[76,2,75,79,-37.8,-78.3],"bruno-the-bear":[155,2,72,79,-35.9,-77.8],"bulldozer-beetle":[231,2,118,79,-58.5,-78.7],"cannonball-coyote":[353,2,57,79,-28.4,-78.6],"carousel":[414,2,64,79,-32.1,-78.5],"confetti-kid":[482,2,40,79,-19.6,-78.3],"crew-beach-ball-crew-1":[712,168,79,78,-39.3,-78.1],"crew-beach-ball-crew-2":[526,2,80,79,-39.7,-78.4],"crew-beach-ball-crew-3":[610,2,80,79,-39.9,-78.4],"crew-drumline-ducks-1":[694,2,50,79,-25.4,-78.8],"crew-drumline-ducks-2":[748,2,51,79,-25.7,-78.7],"crew-drumline-ducks-3":[803,2,50,79,-25.1,-78.7],"crew-drumline-ducks-4":[857,2,50,79,-25.3,-78.8],"crew-ferret-duo-1":[911,2,55,79,-27.5,-78.8],"crew-ferret-duo-2":[970,2,51,79,-25.7,-78.3],"crew-firefly-swarm-1":[2,85,67,79,-33.2,-78.3],"crew-pretzel-pigeons-1":[73,85,55,79,-27.2,-78.5],"crew-pretzel-pigeons-2":[132,85,55,79,-27.6,-78.8],"disco-panda":[191,85,54,79,-27.1,-78.5],"drumroll-dog":[249,85,64,79,-32.0,-78.5],"fireworks-tower":[317,85,71,79,-35.4,-78.5],"ghost-conductor":[392,85,56,79,-27.9,-78.5],"hype-dragon":[795,168,80,78,-40.0,-78.2],"hype-hamster":[452,85,70,79,-34.9,-78.8],"hype-train":[79,251,65,65,-32.5,-65.0],"inferno-tortoise":[879,168,81,78,-40.3,-78.2],"kraken-tank":[526,85,63,79,-31.4,-79.0],"lifeguard-capybara":[593,85,55,79,-27.6,-78.8],"mailman-sprint":[652,85,47,79,-23.8,-78.8],"marching-mammoth":[703,85,73,79,-36.6,-78.8],"ninja-lemur":[780,85,50,79,-25.1,-78.4],"parade-float":[834,85,67,79,-33.2,-78.5],"peacock-prince":[905,85,26,79,-13.1,-78.5],"phoenix-chick":[935,85,68,79,-34.1,-78.5],"piano-llama":[2,251,73,78,-36.8,-78.1],"rocket-rabbit":[2,168,41,79,-17.0,-78.2],"rollercoaster-rex":[47,168,63,79,-31.6,-78.5],"shadow-raccoon":[114,168,56,79,-28.1,-79.0],"sir-slothington":[174,168,60,79,-29.9,-78.8],"slippery-seal":[238,168,63,79,-31.7,-78.5],"snack-cart":[305,168,64,79,-32.1,-78.5],"snow-cone-yeti":[373,168,60,79,-30.1,-78.8],"squeaky-mouse":[437,168,56,79,-27.6,-78.6],"strongman-otter":[497,168,83,79,-41.2,-78.8],"unit-bouncer":[584,168,70,79,-34.8,-78.7],"unit-marcher":[658,168,50,79,-25.2,-78.5]}}};

/* The paint fight's pictures: written by tools/art/paint_the_park_board.py, never by hand. `grounds`: every park's painting
   (780 x 1688) by its hash. `firsts`, `first`: the parks and the clean tents small and soft, until those are here. `opening`: what a first
   board in that arena shows before a throw, out of `paint`. `floors`: the parks
   again for a board drawn large, `phones`: for a phone of three px to a point. `cars`: what moves between its stages, [piece, x, from y, to y, seconds, where it begins, round and
   round (1) or there and back (0)] on the 390 x 844 screen. `paint` and `roofs`: what is on those two sheets, [x, y, wide,
   high, left of the foot, above the foot], at two px to a unit of that screen: a tent from clean (0) to painted all over (`steps` of them, side 0
   blue, 1 red), the puddle under it, the shots, the splats, the cloud; a won stage's long tent and its floor. `large`: tents,
   puddles, splats and moving pieces again, at `px` px to a unit, for a board drawn large; `largeRoofs`: the long tent. `pages`: the list of their compressed pages. `small`: everybody from behind, 78 px tall. `stills`: small pictures for the pages
   around a match, [version, wide, high].
   R.BACKS: the fighters from behind, as R.FIGURES has them from the front: how each stands, then the nine of its throw, then
   hit and stopped, where they are drawn. `at`, `end`: when each of the nine is shown, from both sides, in ms from the start of a throw. */
R.PARK={grounds:{"bumper_boulevard":"5a3fe691414e3202","crownfire_coliseum":"2a1bad1948cc7811","finale_fair":"86c74f6fb77020d7","frostpeak_fair":"af50b5fd72282ad1","frostpop_pier":"52e5ac9efec3e69a","galaxy_garage":"0fa2a7d03394915c","jungle_parade":"4abbcd5ffacf1560","kraken_harbor":"b8ace2f9ec3fcefc","lantern_hollow":"eb56188049868411","mascot_workshop":"918662427da76aa7","mirror_manor":"4fa61cf165c2a109","ride_queue_junction":"73842e92f0b60648","robot_arcade":"5b958c5051db5313","snack_street":"940fe64e9e48b17b","snow_carnival":"634e104dd0981005","splash_lagoon":"f3777f40ff461429","starter_park":"4b787fa71c41ffb2","sugar_rush_square":"b0da6ec6964b5bfb"},
firsts:{"bumper_boulevard":"0b30e6342e2d2e92","crownfire_coliseum":"16bd899ce32f6f06","finale_fair":"c1388ecdafcb9a91","frostpeak_fair":"44c60cc1eac85661","frostpop_pier":"d1e7b8bf7b9e15a6","galaxy_garage":"4189c9f537fbd518","jungle_parade":"d791f4482fef73e8","kraken_harbor":"2639751272e8bbd1","lantern_hollow":"5ddff93beaac327c","mascot_workshop":"3cfdbad6dcb3be94","mirror_manor":"016b7f3ab1cf9aa1","ride_queue_junction":"933a8be9280381f9","robot_arcade":"b137d304732c4128","snack_street":"1c486558566e010b","snow_carnival":"14f1e6e951ef8a02","splash_lagoon":"50b0bed7aa5e0941","starter_park":"afc80b2495738388","sugar_rush_square":"86728515845d3280"},
first:{"v":"da2e1347ed1e85af","size":[403,66],"at":{"tent/0/0":[2,2,78,62,-72.0,-112.0],"tent/1/0":[84,2,78,61,-72.0,-111.0],"pool/0":[166,2,115,61,-115.0,-82.0],"pool/1":[285,2,116,62,-122.0,-86.0]}},
opening:{"v":"88211ff98a2cd3c5","arena":"starter_park","size":[937,127],"at":{"tent/0/0":[2,2,156,123,-72.0,-112.0],"tent/1/0":[162,2,155,122,-72.0,-111.0],"pool/0":[321,2,230,122,-115.0,-82.0],"pool/1":[555,2,233,123,-122.0,-86.0],"car/chestnut-pony":[792,2,45,46,-22.5,-23.0],"car/ivory-pony":[841,2,45,49,-22.5,-24.5],"car/sky-car":[890,2,45,61,-22.5,-30.5]}},
floors:{"size":[1560,3376],"pages":"ca5e187bb4e0470c","v":{"bumper_boulevard":"ed5bd1c8ebf16018","crownfire_coliseum":"ea6f4899f732538b","finale_fair":"8e8aa03396e67322","frostpeak_fair":"180de40a5620edd0","frostpop_pier":"5dcf057c4e66e1e0","galaxy_garage":"5115efdf7af4e38f","jungle_parade":"a55eacb10c43625a","kraken_harbor":"574d44148e0e0490","lantern_hollow":"7a95df26784ef7af","mascot_workshop":"11b5f9936088b5a8","mirror_manor":"425cabd05170690c","ride_queue_junction":"9b093044664b75da","robot_arcade":"8cf94f1bf805df41","snack_street":"ea02738b9bbd1640","snow_carnival":"702f9aeb377aeee3","splash_lagoon":"59ca9d1441821594","starter_park":"9bdd7aec97090fbd","sugar_rush_square":"0cddbe5f6266506a"}},
phones:{"size":[1170,2532],"pages":"a88468b778fc9422","v":{"bumper_boulevard":"69517656827338e5","crownfire_coliseum":"7d628253d3ef0480","finale_fair":"ee69d0868993b90f","frostpeak_fair":"eca8b448cafc4e57","frostpop_pier":"a2efc19ce0c55c07","galaxy_garage":"28ae64862e79092f","jungle_parade":"a123902ec83d724b","kraken_harbor":"2b74cb9024839d57","lantern_hollow":"5be170cf71178bd0","mascot_workshop":"3e3194460d46c810","mirror_manor":"2fbbd40a7fc58872","ride_queue_junction":"6511df20e75d9156","robot_arcade":"ef21d5dead9c5c50","snack_street":"736ba4bcef7e3581","snow_carnival":"cd09e90b4ac8a0bd","splash_lagoon":"a6a96b1c1d73316a","starter_park":"357d86980cc894ff","sugar_rush_square":"640f51ea310e90e9"}},
steps:16,
cars:{"starter_park":[["sky-car",125.5,-106.0,950.1,57,0.04,1],["sky-car",125.5,-106.0,950.1,57,0.373,1],["sky-car",125.5,-106.0,950.1,57,0.707,1],["ivory-pony",264.6,153.6,166.6,11.5,0.2,0],["chestnut-pony",264.6,326.5,339.5,14.5,0.45,0],["ivory-pony",264.6,499.6,512.6,11.5,0.7,0],["chestnut-pony",264.6,672.5,685.5,14.5,0.95,0]],"snack_street":[["swan",125.5,115.0,145.0,11.5,0.04,0],["duck",125.5,287.9,318.1,14.5,0.29,0],["ice-cream",125.5,461.1,491.2,11.5,0.54,0],["duck",125.5,634.2,664.1,14.5,0.79,0],["duck",264.6,145.0,175.1,12.5,0.2,0],["swan",264.6,318.1,348.0,9.5,0.45,0],["duck",264.6,491.2,521.1,12.5,0.7,0],["swan",264.6,664.1,694.2,9.5,0.95,0]],"sugar_rush_square":[["rose-cup",125.5,123.5,136.5,12.5,0.04,0],["mint-cup",125.5,296.6,309.6,9.5,0.29,0],["plush-stall",125.5,469.5,482.5,12.5,0.54,0],["mint-cup",125.5,642.6,655.6,9.5,0.79,0],["mint-cup",264.6,153.6,166.6,13.5,0.2,0],["rose-cup",264.6,326.5,339.5,10.5,0.45,0],["prize-booth",264.6,499.6,512.6,13.5,0.7,0],["rose-cup",264.6,672.5,685.5,10.5,0.95,0]],"ride_queue_junction":[["coaster-lime",125.5,-106.0,950.1,44,0.04,1],["coaster-plum",125.5,-133.0,923.2,44,0.04,1],["coaster-lime",125.5,-160.1,896.1,44,0.04,1],["coaster-lime",125.5,-106.0,950.1,44,0.373,1],["coaster-plum",125.5,-133.0,923.2,44,0.373,1],["coaster-lime",125.5,-160.1,896.1,44,0.373,1],["coaster-lime",125.5,-106.0,950.1,44,0.707,1],["coaster-plum",125.5,-133.0,923.2,44,0.707,1],["coaster-lime",125.5,-160.1,896.1,44,0.707,1],["coaster-plum",264.6,-106.0,950.1,47,0.2,1],["coaster-lime",264.6,-133.0,923.2,47,0.2,1],["coaster-plum",264.6,-160.1,896.1,47,0.2,1],["coaster-plum",264.6,-106.0,950.1,47,0.533,1],["coaster-lime",264.6,-133.0,923.2,47,0.533,1],["coaster-plum",264.6,-160.1,896.1,47,0.533,1],["coaster-plum",264.6,-106.0,950.1,47,0.867,1],["coaster-lime",264.6,-133.0,923.2,47,0.867,1],["coaster-plum",264.6,-160.1,896.1,47,0.867,1]],"bumper_boulevard":[["bumper-orange",125.5,115.0,145.0,14.5,0.04,0],["bumper-teal",125.5,287.9,318.1,11.5,0.29,0],["bumper-orange",125.5,461.1,491.2,14.5,0.54,0],["bumper-teal",125.5,634.2,664.1,11.5,0.79,0],["bumper-teal",264.6,145.0,175.1,9.5,0.2,0],["bumper-orange",264.6,318.1,348.0,12.5,0.45,0],["bumper-teal",264.6,491.2,521.1,9.5,0.7,0],["bumper-orange",264.6,664.1,694.2,12.5,0.95,0]],"splash_lagoon":[["log-flume",125.5,115.0,145.0,9.5,0.04,0],["duck",125.5,287.9,318.1,12.5,0.29,0],["log-flume",125.5,461.1,491.2,9.5,0.54,0],["duck",125.5,634.2,664.1,12.5,0.79,0],["swan",264.6,145.0,175.1,10.5,0.2,0],["log-flume",264.6,318.1,348.0,13.5,0.45,0],["swan",264.6,491.2,521.1,10.5,0.7,0],["log-flume",264.6,664.1,694.2,13.5,0.95,0]],"frostpop_pier":[["penguin-sled",125.5,115.0,145.0,10.5,0.04,0],["penguin-sled",125.5,287.9,318.1,13.5,0.29,0],["penguin-sled",125.5,461.1,491.2,10.5,0.54,0],["penguin-sled",125.5,634.2,664.1,13.5,0.79,0],["penguin-sled",264.6,145.0,175.1,11.5,0.2,0],["penguin-sled",264.6,318.1,348.0,14.5,0.45,0],["penguin-sled",264.6,491.2,521.1,11.5,0.7,0],["penguin-sled",264.6,664.1,694.2,14.5,0.95,0]],"lantern_hollow":[["dragon-boat",125.5,115.0,145.0,11.5,0.04,0],["swan",125.5,287.9,318.1,14.5,0.29,0],["dragon-boat",125.5,461.1,491.2,11.5,0.54,0],["swan",125.5,634.2,664.1,14.5,0.79,0],["dragon-boat",264.6,145.0,175.1,12.5,0.2,0],["swan",264.6,318.1,348.0,9.5,0.45,0],["dragon-boat",264.6,491.2,521.1,12.5,0.7,0],["swan",264.6,664.1,694.2,9.5,0.95,0]],"mirror_manor":[["ferris-cabin",125.5,126.3,133.9,12.5,0.04,0],["ferris-cabin",125.5,299.2,306.8,9.5,0.29,0],["ferris-cabin",125.5,472.3,479.9,12.5,0.54,0],["ferris-cabin",125.5,645.2,652.8,9.5,0.79,0],["ferris-cabin",264.6,156.2,163.8,13.5,0.2,0],["ferris-cabin",264.6,329.3,336.9,10.5,0.45,0],["ferris-cabin",264.6,502.2,509.8,13.5,0.7,0],["ferris-cabin",264.6,675.4,682.9,10.5,0.95,0]],"jungle_parade":[["palm-cab",125.5,-106.0,950.1,57,0.04,1],["palm-cab",125.5,-106.0,950.1,57,0.373,1],["palm-cab",125.5,-106.0,950.1,57,0.707,1],["ivory-pony",264.6,153.6,166.6,14.5,0.2,0],["chestnut-pony",264.6,326.5,339.5,11.5,0.45,0],["ivory-pony",264.6,499.6,512.6,14.5,0.7,0],["chestnut-pony",264.6,672.5,685.5,11.5,0.95,0]],"mascot_workshop":[["forest-engine",125.5,-106.0,950.1,44,0.04,1],["coaster-plum",125.5,-133.0,923.2,44,0.04,1],["forest-engine",125.5,-106.0,950.1,44,0.373,1],["coaster-plum",125.5,-133.0,923.2,44,0.373,1],["forest-engine",125.5,-106.0,950.1,44,0.707,1],["coaster-plum",125.5,-133.0,923.2,44,0.707,1],["claw-game",264.6,156.2,163.8,9.5,0.2,0],["plush-stall",264.6,329.3,336.9,12.5,0.45,0],["claw-game",264.6,502.2,509.8,9.5,0.7,0],["plush-stall",264.6,675.4,682.9,12.5,0.95,0]],"robot_arcade":[["bumper-bot",125.5,123.5,136.5,9.5,0.04,0],["arcade-game",125.5,296.6,309.6,12.5,0.29,0],["bumper-bot",125.5,469.5,482.5,9.5,0.54,0],["arcade-game",125.5,642.6,655.6,12.5,0.79,0],["arcade-game",264.6,153.6,166.6,10.5,0.2,0],["bell-tower",264.6,326.5,339.5,13.5,0.45,0],["arcade-game",264.6,499.6,512.6,10.5,0.7,0],["bumper-bot",264.6,672.5,685.5,13.5,0.95,0]],"galaxy_garage":[["silver-rocket",125.5,123.5,136.5,10.5,0.04,0],["silver-rocket",125.5,296.6,309.6,13.5,0.29,0],["silver-rocket",125.5,469.5,482.5,10.5,0.54,0],["silver-rocket",125.5,642.6,655.6,13.5,0.79,0],["silver-rocket",264.6,153.6,166.6,11.5,0.2,0],["silver-rocket",264.6,326.5,339.5,14.5,0.45,0],["silver-rocket",264.6,499.6,512.6,11.5,0.7,0],["silver-rocket",264.6,672.5,685.5,14.5,0.95,0]],"snow_carnival":[["ivory-pony",125.5,126.3,133.9,11.5,0.04,0],["chestnut-pony",125.5,299.2,306.8,14.5,0.29,0],["ivory-pony",125.5,472.3,479.9,11.5,0.54,0],["chestnut-pony",125.5,645.2,652.8,14.5,0.79,0],["alpine-car",264.6,950.1,-106.0,60,0.2,1],["alpine-car",264.6,950.1,-106.0,60,0.533,1],["alpine-car",264.6,950.1,-106.0,60,0.867,1]],"frostpeak_fair":[["alpine-car",125.5,-106.0,950.1,57,0.04,1],["alpine-car",125.5,-106.0,950.1,57,0.373,1],["alpine-car",125.5,-106.0,950.1,57,0.707,1],["alpine-car",264.6,950.1,-106.0,60,0.2,1],["alpine-car",264.6,950.1,-106.0,60,0.533,1],["alpine-car",264.6,950.1,-106.0,60,0.867,1]],"kraken_harbor":[["pirate-boat",125.5,115.0,145.0,13.5,0.04,0],["pirate-boat",125.5,287.9,318.1,10.5,0.29,0],["pirate-boat",125.5,461.1,491.2,13.5,0.54,0],["pirate-boat",125.5,634.2,664.1,10.5,0.79,0],["pirate-boat",264.6,145.0,175.1,14.5,0.2,0],["pirate-boat",264.6,318.1,348.0,11.5,0.45,0],["pirate-boat",264.6,491.2,521.1,14.5,0.7,0],["pirate-boat",264.6,664.1,694.2,11.5,0.95,0]],"crownfire_coliseum":[["chestnut-pony",125.5,126.3,133.9,14.5,0.04,0],["ivory-pony",125.5,299.2,306.8,11.5,0.29,0],["chestnut-pony",125.5,472.3,479.9,14.5,0.54,0],["ivory-pony",125.5,645.2,652.8,11.5,0.79,0],["ivory-pony",264.6,156.2,163.8,9.5,0.2,0],["chestnut-pony",264.6,329.3,336.9,12.5,0.45,0],["ivory-pony",264.6,502.2,509.8,9.5,0.7,0],["chestnut-pony",264.6,675.4,682.9,12.5,0.95,0]],"finale_fair":[["ivory-pony",125.5,126.3,133.9,9.5,0.04,0],["ferris-cabin",125.5,299.2,306.8,12.5,0.29,0],["ivory-pony",125.5,472.3,479.9,9.5,0.54,0],["ferris-cabin",125.5,645.2,652.8,12.5,0.79,0],["chestnut-pony",264.6,156.2,163.8,10.5,0.2,0],["ferris-cabin",264.6,329.3,336.9,13.5,0.45,0],["chestnut-pony",264.6,502.2,509.8,10.5,0.7,0],["ferris-cabin",264.6,675.4,682.9,13.5,0.95,0]]},
paint:{"v":"ff4883cb42dc9b5c","size":[997,1225],"at":{"shot/0":[2,2,99,326,-29.0,-167.0],"shot/1":[105,2,91,321,-60.0,-179.0],"cloud":[200,2,223,211,-123.5,-135.0],"pool/1":[427,2,233,123,-122.0,-86.0],"tent/0/0":[664,2,156,123,-72.0,-112.0],"tent/0/1":[824,2,156,123,-72.0,-112.0],"tent/0/10":[2,332,156,123,-72.0,-112.0],"tent/0/11":[162,332,156,123,-72.0,-112.0],"tent/0/12":[322,332,156,123,-72.0,-112.0],"tent/0/13":[482,332,156,123,-72.0,-112.0],"tent/0/14":[642,332,156,123,-72.0,-112.0],"tent/0/15":[802,332,156,123,-72.0,-112.0],"tent/0/2":[2,459,156,123,-72.0,-112.0],"tent/0/3":[162,459,156,123,-72.0,-112.0],"tent/0/4":[322,459,156,123,-72.0,-112.0],"tent/0/5":[482,459,156,123,-72.0,-112.0],"tent/0/6":[642,459,156,123,-72.0,-112.0],"tent/0/7":[802,459,156,123,-72.0,-112.0],"tent/0/8":[2,586,156,123,-72.0,-112.0],"tent/0/9":[162,586,156,123,-72.0,-112.0],"pool/0":[322,586,230,122,-115.0,-82.0],"tent/1/0":[556,586,155,122,-72.0,-111.0],"tent/1/1":[715,586,155,122,-72.0,-111.0],"tent/1/10":[2,713,155,122,-72.0,-111.0],"tent/1/11":[161,713,155,122,-72.0,-111.0],"tent/1/12":[320,713,155,122,-72.0,-111.0],"tent/1/13":[479,713,155,122,-72.0,-111.0],"tent/1/14":[638,713,155,122,-72.0,-111.0],"tent/1/15":[797,713,155,122,-72.0,-111.0],"tent/1/2":[2,839,155,122,-72.0,-111.0],"tent/1/3":[161,839,155,122,-72.0,-111.0],"tent/1/4":[320,839,155,122,-72.0,-111.0],"tent/1/5":[479,839,155,122,-72.0,-111.0],"tent/1/6":[638,839,155,122,-72.0,-111.0],"tent/1/7":[797,839,155,122,-72.0,-111.0],"tent/1/8":[2,965,155,122,-72.0,-111.0],"tent/1/9":[161,965,155,122,-72.0,-111.0],"splat/0/1":[320,965,94,89,-42.0,-38.0],"splat/1/1":[418,965,94,89,-42.0,-38.0],"splat/0/2":[516,965,81,87,-44.0,-38.0],"splat/1/2":[601,965,81,87,-44.0,-38.0],"car/bell-tower":[686,965,45,85,-22.5,-42.5],"heap/1":[735,965,72,85,-36.0,-46.0],"splat/0/0":[811,965,90,82,-46.0,-39.0],"splat/1/0":[905,965,90,82,-46.0,-39.0],"ball/0":[2,1091,76,75,-38.0,-37.5],"ball/1":[82,1091,76,75,-38.0,-37.5],"car/forest-engine":[162,1091,46,74,-23.0,-37.0],"heap/0":[212,1091,92,71,-46.0,-29.5],"car/claw-game":[308,1091,45,70,-22.5,-35.0],"car/dragon-boat":[357,1091,45,69,-22.5,-34.5],"car/arcade-game":[406,1091,45,64,-22.5,-32.0],"car/pirate-boat":[455,1091,45,63,-22.5,-31.5],"car/prize-booth":[504,1091,45,63,-22.5,-31.5],"car/log-flume":[553,1091,45,62,-22.5,-31.0],"car/sky-car":[602,1091,45,61,-22.5,-30.5],"car/palm-cab":[651,1091,45,60,-22.5,-30.0],"car/alpine-car":[700,1091,45,59,-22.5,-29.5],"car/ferris-cabin":[749,1091,45,58,-22.5,-29.0],"car/silver-rocket":[798,1091,38,55,-19.0,-27.5],"car/penguin-sled":[840,1091,45,54,-22.5,-27.0],"car/bumper-bot":[889,1091,45,53,-22.5,-26.5],"car/ice-cream":[938,1091,45,53,-22.5,-26.5],"car/swan":[2,1170,45,53,-22.5,-26.5],"car/plush-stall":[51,1170,45,52,-22.5,-26.0],"car/coaster-plum":[100,1170,46,51,-23.0,-25.5],"car/coaster-lime":[150,1170,46,50,-23.0,-25.0],"car/ivory-pony":[200,1170,45,49,-22.5,-24.5],"car/bumper-orange":[249,1170,45,48,-22.5,-24.0],"car/bumper-teal":[298,1170,45,46,-22.5,-23.0],"car/chestnut-pony":[347,1170,45,46,-22.5,-23.0],"car/duck":[396,1170,45,43,-22.5,-21.5],"car/mint-cup":[445,1170,45,43,-22.5,-21.5],"car/rose-cup":[494,1170,45,43,-22.5,-21.5]}},
large:{"v":"743e4c209aa37c5a","px":4.2,"size":[2015,1880],"at":{"pool/1":[2,2,488,258,-255.5,-180.9],"tent/0/0":[494,2,327,257,-150.4,-233.8],"tent/0/1":[825,2,327,257,-150.4,-233.8],"tent/0/10":[1156,2,327,257,-150.4,-233.8],"tent/0/11":[1487,2,327,257,-150.4,-233.8],"tent/0/12":[2,264,327,257,-150.4,-233.8],"tent/0/13":[333,264,327,257,-150.4,-233.8],"tent/0/14":[664,264,327,257,-150.4,-233.8],"tent/0/15":[995,264,327,257,-150.4,-233.8],"tent/0/2":[1326,264,327,257,-150.4,-233.8],"tent/0/3":[1657,264,327,257,-150.4,-233.8],"tent/0/4":[2,525,327,257,-150.4,-233.8],"tent/0/5":[333,525,327,257,-150.4,-233.8],"tent/0/6":[664,525,327,257,-150.4,-233.8],"tent/0/7":[995,525,327,257,-150.4,-233.8],"tent/0/8":[1326,525,327,257,-150.4,-233.8],"tent/0/9":[1657,525,327,257,-150.4,-233.8],"tent/1/0":[2,786,327,256,-151.4,-232.8],"tent/1/1":[333,786,327,256,-151.4,-232.8],"tent/1/10":[664,786,327,256,-151.4,-232.8],"tent/1/11":[995,786,327,256,-151.4,-232.8],"tent/1/12":[1326,786,327,256,-151.4,-232.8],"tent/1/13":[1657,786,327,256,-151.4,-232.8],"tent/1/14":[2,1046,327,256,-151.4,-232.8],"tent/1/15":[333,1046,327,256,-151.4,-232.8],"tent/1/2":[664,1046,327,256,-151.4,-232.8],"tent/1/3":[995,1046,327,256,-151.4,-232.8],"tent/1/4":[1326,1046,327,256,-151.4,-232.8],"tent/1/5":[1657,1046,327,256,-151.4,-232.8],"tent/1/6":[2,1306,327,256,-151.4,-232.8],"tent/1/7":[333,1306,327,256,-151.4,-232.8],"tent/1/8":[664,1306,327,256,-151.4,-232.8],"tent/1/9":[995,1306,327,256,-151.4,-232.8],"pool/0":[1326,1306,482,253,-241.5,-170.9],"splat/0/1":[1812,1306,196,186,-87.6,-79.6],"splat/1/1":[2,1566,196,186,-87.6,-79.6],"splat/0/2":[202,1566,170,182,-93.6,-79.6],"splat/1/2":[376,1566,170,182,-93.6,-79.6],"car/bell-tower":[550,1566,94,178,-47.0,-89.0],"splat/0/0":[648,1566,189,172,-97.6,-82.6],"splat/1/0":[841,1566,189,172,-97.6,-82.6],"car/forest-engine":[1034,1566,97,156,-48.5,-78.0],"car/claw-game":[1135,1566,94,148,-47.0,-74.0],"car/dragon-boat":[1233,1566,94,144,-47.0,-72.0],"car/arcade-game":[1331,1566,94,134,-47.0,-67.0],"car/pirate-boat":[1429,1566,94,133,-47.0,-66.5],"car/prize-booth":[1527,1566,94,133,-47.0,-66.5],"car/log-flume":[1625,1566,94,131,-47.0,-65.5],"car/sky-car":[1723,1566,94,129,-47.0,-64.5],"car/palm-cab":[1821,1566,94,125,-47.0,-62.5],"car/alpine-car":[1919,1566,94,124,-47.0,-62.0],"car/ferris-cabin":[2,1756,94,122,-47.0,-61.0],"car/silver-rocket":[100,1756,80,115,-40.0,-57.5],"car/penguin-sled":[184,1756,94,113,-47.0,-56.5],"car/bumper-bot":[282,1756,94,112,-47.0,-56.0],"car/ice-cream":[380,1756,94,111,-47.0,-55.5],"car/swan":[478,1756,94,111,-47.0,-55.5],"car/plush-stall":[576,1756,94,109,-47.0,-54.5],"car/coaster-plum":[674,1756,97,108,-48.5,-54.0],"car/coaster-lime":[775,1756,97,106,-48.5,-53.0],"car/ivory-pony":[876,1756,94,102,-47.0,-51.0],"car/bumper-orange":[974,1756,94,100,-47.0,-50.0],"car/bumper-teal":[1072,1756,94,97,-47.0,-48.5],"car/chestnut-pony":[1170,1756,94,97,-47.0,-48.5],"car/duck":[1268,1756,94,90,-47.0,-45.0],"car/mint-cup":[1366,1756,94,90,-47.0,-45.0],"car/rose-cup":[1464,1756,94,90,-47.0,-45.0]}},
roofs:{"v":"58bb08551d469715","size":[1136,1364],"at":{"floor/0":[2,2,280,1360,-140.0,-0.0],"floor/1":[286,2,280,1360,-140.0,-0.0],"roof/0":[570,2,280,1360,-140.0,-0.0],"roof/1":[854,2,280,1360,-140.0,-0.0]}},
largeRoofs:{"v":"3ffe022df0194e33","size":[1210,2860],"at":{"roof/0":[2,2,588,2856,-294.0,-0.0],"roof/1":[594,2,588,2856,-294.0,-0.0]}},
pages:"da2442c4cc456e8f",
small:{"v":"c5c8c34569bea4e2","at":{"balloon-vendor":[76,2,76,79,-38.2,-79.0],"bounce-house":[156,2,77,79,-38.6,-79.0],"bruno-the-bear":[237,2,72,79,-35.9,-79.0],"bulldozer-beetle":[313,2,88,79,-44.0,-79.0],"cannonball-coyote":[405,2,59,79,-29.4,-79.0],"carousel":[468,2,64,79,-32.1,-79.0],"confetti-kid":[536,2,33,79,-16.5,-79.0],"crew-beach-ball-crew-1":[776,169,79,77,-39.5,-77.0],"crew-beach-ball-crew-2":[406,169,80,78,-40.1,-78.0],"crew-beach-ball-crew-3":[859,169,81,77,-40.5,-77.0],"crew-drumline-ducks-1":[573,2,51,79,-25.4,-79.0],"crew-drumline-ducks-2":[628,2,49,79,-24.5,-79.0],"crew-drumline-ducks-3":[681,2,47,79,-23.7,-79.0],"crew-drumline-ducks-4":[732,2,51,79,-25.8,-79.0],"crew-ferret-duo-1":[490,169,51,78,-25.4,-78.0],"crew-ferret-duo-2":[944,169,44,77,-21.8,-77.0],"crew-firefly-swarm-1":[2,2,70,80,-34.9,-80.0],"crew-pretzel-pigeons-1":[787,2,53,79,-26.4,-79.0],"crew-pretzel-pigeons-2":[844,2,51,79,-25.5,-79.0],"disco-panda":[899,2,46,79,-22.8,-79.0],"drumroll-dog":[949,2,60,79,-29.8,-79.0],"fireworks-tower":[2,86,73,79,-36.5,-79.0],"ghost-conductor":[79,86,56,79,-27.8,-79.0],"hype-dragon":[545,169,82,78,-40.8,-78.0],"hype-hamster":[139,86,64,79,-32.0,-79.0],"hype-train":[2,252,55,65,-27.2,-65.0],"inferno-tortoise":[631,169,76,78,-38.0,-78.0],"kraken-tank":[207,86,64,79,-32.3,-79.0],"lifeguard-capybara":[275,86,63,79,-31.5,-79.0],"mailman-sprint":[342,86,49,79,-24.6,-79.0],"marching-mammoth":[395,86,58,79,-29.1,-79.0],"ninja-lemur":[457,86,50,79,-24.9,-79.0],"parade-float":[511,86,57,79,-28.4,-79.0],"peacock-prince":[572,86,34,79,-17.3,-79.0],"phoenix-chick":[610,86,66,79,-32.7,-79.0],"piano-llama":[711,169,61,78,-30.5,-78.0],"rocket-rabbit":[680,86,42,79,-21.0,-79.0],"rollercoaster-rex":[726,86,55,79,-27.3,-79.0],"shadow-raccoon":[785,86,58,79,-28.8,-79.0],"sir-slothington":[847,86,58,79,-28.9,-79.0],"slippery-seal":[909,86,65,79,-32.4,-79.0],"snack-cart":[2,169,60,79,-30.3,-79.0],"snow-cone-yeti":[66,169,66,79,-33.1,-79.0],"squeaky-mouse":[136,169,56,79,-27.8,-79.0],"strongman-otter":[196,169,76,79,-38.2,-79.0],"unit-bouncer":[276,169,73,79,-36.3,-79.0],"unit-marcher":[353,169,49,79,-24.5,-79.0]},"size":[1011,319]},
stills:{"long-blue":["b8e11b91128a1170",140,432],"park-draw":["b0ba22b2935facaa",390,844],"park-lost":["b9e6fd3c7643756a",390,844],"park-won":["f138f48299917a79",390,844],"show-draw":["3b02d2613813a348",780,620],"show-lost":["e0cd47ec9d0b5207",780,620],"show-won":["da584d79f14383d9",780,620],"splat-blue":["6900138ef24b0c92",90,82],"stage":["7bc2ba5ec42b6620",140,850],"story-bruno":["7f44c5a2b0c30977",376,482],"story-park":["bfbd5361daab4ba7",780,1688],"story-rocket":["00cff8b03af8f6bd",350,482],"story-tent-blue":["c68fc57a913a2ed6",218,138],"story-tent-red":["9bc4e774e28dce33",218,138],"tent-blue":["f64c03c55f202f83",149,110],"tent-red":["e754d0d5aaac02fa",150,111],"tent-red-half":["fbbbd4923e6e1076",150,111],"who-own":["cba74384f903bc93",72,79],"who-rival":["cf22002797f81d2f",41,79],"won-blue":["61a44c0434b5538c",240,144],"won-both":["928592f2a83c983b",240,145],"won-red":["1e759866ddaae65b",240,145]}};
R.BACKS={"_":{"m":["5efba73502a5f7c4","95c18bfff3b3fac5"],"at":[0,0,125,250,375,500,625,750,875],"end":1000,"poses":{"crew-beach-ball-crew-1/front":{"5":3},"snow-cone-yeti/front":{"5":6},"cannonball-coyote/back":{"5":10,"6":10},"hype-dragon/back":{"4":10,"5":10,"6":7},"kraken-tank/front":{"3":7,"4":5,"5":6,"6":7,"7":8,"8":0},"kraken-tank/back":{"3":7,"4":5,"5":6,"6":7,"7":8,"8":0}}},
"balloon-vendor":{"f":[[147,151,-73.4,-151],0,[201,155,-64.9,-154.7],[198,148,-74.4,-148.3],[190,149,-80.3,-149.4],[144,204,-87.7,-203.6],[147,177,-91.5,-176.5],[150,148,-85.6,-147.8],[149,149,-80.3,-148.9],0,[153,153,-32.3,-152.6],[77,194,-22.2,-193.7]],"p":["ball",0.04,[128.1,-60.1,34.0],[117.0,-84.0,40.4],[104.7,-146.2,42.5]],"v":["1c9f5e6e63ea37dd","a10e180074dfa3b8"]},
"bounce-house":{"f":[[148,151,-74.2,-151],0,[148,150,-74.3,-150.6],[147,130,-74.3,-129.2],[136,155,-68.2,-154.2],[139,152,-69.6,-151.7],[143,149,-71.8,-148.1],[147,153,-73.9,-153.1],[151,144,-76.0,-143.5],0,[152,151,-76.2,-150.8],[149,113,-74.9,-112.8]],"p":["ball",0.16,[0.0,-108.9,35.0],[0.0,-106.0,40.7],[0.0,-134.9,42.8]],"v":["09dae3f345915cda","ea6e52c4c57443fe"]},
"bruno-the-bear":{"f":[[138,151,-69.1,-151],0,[134,153,-67.8,-152.7],[111,154,-65.7,-153.9],[118,153,-69.9,-153.1],[112,149,-66.1,-148.9],[105,146,-59.4,-146.4],[110,149,-64.4,-149.3],[138,151,-69.4,-150.6],0,[136,151,-72.9,-151.6],[95,152,-48.9,-152.7]],"p":["ball",0.05,[61.1,-125.1,45.2],[38.9,-145.1,46.8],[36.0,-148.9,47.7]],"v":["8011bab46459e46b","c2f793044b2a79bf"]},
"bulldozer-beetle":{"f":[[169,151,-84.7,-151],0,[170,144,-84.9,-144.3],[241,153,-155.7,-153.0],[169,210,-84.2,-209.8],[171,231,-86.2,-231.2],[174,239,-89.5,-238.5],[169,210,-84.2,-209.8],[170,162,-84.9,-161.7],0,[169,170,-84.7,-170.1],[169,156,-84.7,-155.7]],"p":["ball",0.04,[-16.7,-144.3,44.1],[-108.2,-139.0,50.8],[12.7,-211.1,56.1]],"v":["777b7aca9e919f98","a0ffe2c18fc67db8"]},
"cannonball-coyote":{"f":[[113,151,-56.6,-151],0,[122,133,-64.3,-133.4],[123,127,-64.7,-127.2],[122,129,-65.2,-129.4],[109,215,-57.2,-215.3],[112,210,-58.1,-210.4],[116,155,-59.0,-155.8],[116,136,-58.6,-136.9],0,[118,144,-61.0,-143.7],[113,137,-56.4,-137.5]],"p":["ball",0.06,[-61.2,-88.0,22.9],[-63.8,-88.9,28.2],[-63.8,-95.1,34.3,0,-16]],"v":["457b8dd56053504f","04c56a2fb8e38f36"]},
"carousel":{"f":[[124,151,-61.8,-151],0,[125,146,-62.4,-145.0],[129,130,-64.5,-129.6],[125,154,-62.7,-153.5],[122,166,-60.6,-165.7],[123,162,-61.0,-161.2],[125,146,-62.0,-145.7],[124,152,-61.7,-151.0],0,[143,157,-68.7,-156.8],[124,143,-61.8,-143.1]],"p":["ball",0.12,[-2.5,-147.8,26.6],[-1.4,-133.1,32.2],[-1.4,-164.7,37.8]],"v":["de8e42455497eaf2","151b1af0876523b8"]},
"confetti-kid":{"f":[[63,152,-31.7,-152],0,[67,151,-35.0,-150.6],[80,147,-41.7,-147.1],[99,139,-40.5,-138.8],[99,138,-40.5,-138.4],[99,138,-40.9,-138.4],[75,151,-35.0,-151.4],[65,151,-32.2,-151.4],0,[93,161,-47.7,-161.1],[62,148,-30.1,-148.2]],"p":["ball",0.04,[-31.9,-88.1,18.1],[-38.9,-97.1,22.0],[-38.1,-108.1,29.1]],"v":["a37f68ba4774b5ec","0b962b38fb3ad8a4"]},
"crew-beach-ball-crew-1":{"f":[[152,149,-76.0,-149],0,[145,144,-64.1,-144.2],[144,152,-63.3,-152.7],[161,152,-81.2,-151.9],[144,147,-87.8,-147.3],[145,146,-87.4,-146.1],[147,145,-86.7,-145.3],[146,146,-84.3,-146.1],0,[168,137,-82.6,-137.3],[131,149,-65.3,-149.0]],"p":["ball",0.08,[78.1,-66.1,31.1],[74.6,-95.2,35.0],[71.5,-147.7,35.8]],"v":["b78c5cf004d1ddb6","c9bb94f0c7b45265"]},
"crew-beach-ball-crew-2":{"f":[[154,150,-77.2,-150],0,[164,151,-76.5,-150.2],[166,151,-79.2,-150.6],[138,159,-85.0,-159.1],[139,153,-85.7,-152.5],[139,152,-85.3,-151.8],[146,151,-81.9,-150.6],[156,151,-78.0,-150.2],0,[159,138,-79.5,-138.2],[126,150,-63.1,-150.0]],"p":["ball",0.08,[84.2,-105.0,30.9],[79.2,-137.9,34.8],[44.0,-164.9,36.3]],"v":["ab4a3c52a4d5a2d8","8ffa89a8442b7a22"]},
"crew-beach-ball-crew-3":{"f":[[156,148,-77.8,-148],0,[153,143,-77.2,-142.8],[135,176,-67.2,-176.2],[134,174,-66.8,-173.9],[134,170,-66.8,-170.4],[139,153,-70.3,-153.3],[157,147,-80.4,-147.1],[163,148,-81.9,-147.9],0,[173,136,-86.0,-135.7],[133,148,-66.3,-148.0]],"p":["ball",0.08,[1.9,-149.1,30.3],[1.9,-175.8,41.9],[1.2,-177.0,40.4]],"v":["fb2d14cf6e5cf777","a7efc98a8d46e43d"]},
"crew-drumline-ducks-1":{"f":[[98,152,-48.8,-152],0,[82,152,-40.1,-151.6],[76,156,-38.4,-155.6],[71,147,-40.1,-147.4],[72,143,-40.5,-143.1],[71,139,-40.5,-139.2],[78,146,-40.8,-146.0],[91,149,-46.2,-149.2],0,[109,151,-50.4,-151.1],[60,151,-29.9,-151.6]],"p":["drops",0.12,[17.0,-49.0,27.0],[18.1,-50.1,29.8],[24.1,-52.9,34.8,0,18]],"v":["7a6384981078cda5","207ee198c0e7b72d"]},
"crew-drumline-ducks-2":{"f":[[94,151,-47.2,-151],0,[77,149,-40.1,-148.9],[69,154,-35.9,-154.5],[74,150,-33.8,-149.9],[76,143,-30.6,-143.3],[74,134,-30.3,-134.1],[77,140,-34.5,-139.7],[83,145,-37.7,-145.4],0,[102,149,-48.3,-149.6],[58,150,-29.5,-150.3]],"p":["drops",0.12,[-16.9,-48.9,26.8],[-18.0,-50.0,30.3],[-23.9,-53.1,35.2,0,-18]],"v":["da9219e023914428","46564391968687a7"]},
"crew-drumline-ducks-3":{"f":[[91,151,-45.5,-151],0,[80,148,-38.3,-148.5],[73,156,-31.6,-155.6],[65,146,-33.7,-146.4],[64,136,-34.4,-135.5],[64,133,-34.4,-132.7],[74,141,-37.9,-140.8],[79,146,-40.0,-146.1],0,[105,150,-49.4,-149.9],[57,150,-28.4,-150.5]],"p":["drops",0.12,[16.9,-49.2,26.7],[17.9,-49.9,30.2],[23.9,-53.0,35.1,0,18]],"v":["5f5476c74813782d","425793c6017f677c"]},
"crew-drumline-ducks-4":{"f":[[99,152,-49.6,-152],0,[83,150,-43.1,-150.2],[76,140,-37.1,-140.3],[74,138,-32.9,-137.9],[74,142,-32.2,-141.7],[75,148,-32.9,-147.8],[80,152,-38.2,-151.6],[93,151,-46.0,-151.3],0,[104,151,-48.7,-150.9],[59,152,-30.0,-151.6]],"p":["drops",0.12,[-17.0,-49.1,26.9],[-18.0,-49.8,29.7],[-24.0,-53.0,35.3,0,-18]],"v":["652a4e288e4e0b6c","35d5d0808e2cd435"]},
"crew-ferret-duo-1":{"f":[[98,150,-48.8,-150],0,[113,150,-48.3,-149.5],[127,150,-48.0,-149.9],[112,149,-50.1,-149.2],[108,149,-84.3,-149.2],[108,149,-84.3,-149.2],[85,150,-62.1,-149.9],[86,150,-49.4,-149.5],0,[121,149,-47.4,-149.6],[70,150,-47.0,-150.0]],"p":["ball",0.04,[57.8,-80.4,28.2],[79.7,-89.9,32.4],[60.3,-93.5,32.4,0,15]],"v":["a32b169ce5b7f500","609b725ff9996380"]},
"crew-ferret-duo-2":{"f":[[84,148,-42.0,-148],0,[106,146,-66.7,-145.7],[121,148,-81.5,-147.8],[114,145,-75.1,-145.4],[99,146,-35.8,-145.7],[115,146,-35.8,-146.1],[94,145,-35.8,-144.7],[78,147,-35.8,-147.5],0,[110,148,-70.5,-148.0],[75,148,-35.3,-148.0]],"p":["ball",0.04,[-60.0,-70.9,28.1],[-68.8,-114.8,32.3],[-75.1,-91.0,32.3,0,-11]],"v":["b600f0447bf062c2","c20a940e6f9c4987"]},
"crew-firefly-swarm-1":{"f":[[134,154,-67.1,-154],0,[141,159,-71.5,-158.7],[180,165,-90.1,-164.7],[131,175,-65.8,-174.9],[133,175,-66.9,-174.9],[136,175,-68.3,-174.6],[136,164,-68.3,-164.4],[130,164,-65.1,-163.7],0,[140,136,-70.1,-136.0],[81,159,-40.6,-159.1]],"p":["ball",0.04,[-60.9,-133.0,19.7],[-75.0,-146.1,25.3],[-3.9,-179.9,30.3]],"v":["7a3dbd0babbdae20","040a7d28e07bbfe4"]},
"crew-pretzel-pigeons-1":{"f":[[102,151,-50.8,-151],0,[103,151,-50.7,-151.4],[105,151,-50.7,-151.7],[124,151,-48.9,-151.4],[120,151,-49.6,-151.7],[105,151,-50.7,-151.7],[103,151,-50.7,-151.4],[102,151,-50.7,-151.4],0,[156,152,-71.7,-151.7],[93,162,-48.3,-161.7]],"p":["ball",0.04,[37.6,-113.4,26.9],[44.7,-124.1,32.6],[51.8,-147.1,32.6]],"v":["3e02a4c5ee42df36","27ee2ece66cd1fc9"]},
"crew-pretzel-pigeons-2":{"f":[[98,152,-49.0,-152],0,[107,151,-63.5,-151.3],[123,152,-83.9,-152.0],[120,158,-76.2,-158.3],[123,152,-84.3,-152.0],[121,152,-82.5,-152.0],[107,151,-63.5,-151.3],[98,151,-51.1,-151.6],0,[160,153,-84.3,-152.9],[89,162,-47.6,-161.9]],"p":["ball",0.04,[-47.3,-123.4,26.8],[-59.6,-149.9,32.4],[-45.5,-165.0,32.4]],"v":["4e40c56bab794b22","ec5b592e81897791"]},
"disco-panda":{"f":[[88,151,-43.8,-151],0,[94,149,-47.3,-148.8],[92,139,-55.1,-138.9],[121,143,-70.3,-143.2],[122,144,-70.3,-143.6],[122,144,-70.3,-143.6],[109,141,-54.2,-141.5],[106,147,-47.7,-146.7],0,[131,151,-66.2,-151.0],[99,151,-39.5,-151.0]],"p":["ball",0.04,[43.8,-59.0,26.9],[39.1,-89.0,31.2],[56.0,-115.9,33.0]],"v":["1fb07f01108cdb9e","9235334a73e7995f"]},
"drumroll-dog":{"f":[[115,152,-57.3,-152],0,[118,153,-59.2,-152.9],[126,153,-63.0,-152.9],[117,142,-59.2,-142.0],[118,143,-59.5,-143.6],[118,144,-59.5,-144.0],[117,146,-59.5,-145.9],[109,151,-54.5,-151.4],0,[139,151,-69.0,-151.0],[79,151,-39.7,-151.0]],"p":["ball",0.04,[49.0,-89.1,24.1],[49.0,-96.1,30.4],[52.9,-42.0,35.8,0,18]],"v":["3ab7634f0034cfd0","ece8e7224c493da5"]},
"fireworks-tower":{"f":[[140,151,-70.2,-151],0,[143,139,-71.6,-139.0],[150,124,-75.5,-124.2],[138,185,-69.1,-185.2],[141,168,-70.9,-167.9],[142,157,-71.3,-157.4],[142,144,-71.3,-144.3],[139,152,-69.9,-151.7],0,[162,151,-80.5,-151.2],[140,151,-70.2,-151.4]],"p":["ball",0.16,[0.4,-137.6,29.6],[0.4,-128.8,35.3],[0.4,-184.2,39.5]],"v":["f065f7d117c5948d","08974883355fbc4d"]},
"ghost-conductor":{"f":[[107,151,-53.5,-151],0,[99,140,-49.3,-139.5],[82,139,-40.4,-138.1],[124,138,-52.4,-137.7],[70,128,-34.2,-127.5],[98,133,-48.4,-132.8],[105,139,-50.6,-139.0],[103,138,-50.6,-137.7],0,[124,148,-62.2,-148.1],[62,151,-30.3,-151.0]],"p":["ball",0.04,[32.9,-119.9,24.0],[20.9,-132.8,28.4],[72.8,-96.8,32.0]],"v":["49a1fe8b6008a036","63b4872c0616a0af"]},
"hype-dragon":{"f":[[157,150,-78.5,-150],0,[168,145,-84.3,-145.9],[117,128,-69.0,-128.1],[212,156,-108.3,-155.8],[211,156,-107.9,-156.2],[211,160,-107.4,-159.9],[212,147,-108.3,-147.1],[155,148,-77.7,-148.8],0,[169,163,-82.4,-163.0],[96,150,-63.4,-150.0]],"p":["ball",0.04,[28.1,-68.2,25.6],[24.0,-68.2,29.8],[26.0,-116.9,37.2,0,5]],"v":["2d89f67292e8d987","153f746b309b0178"]},
"hype-hamster":{"f":[[123,152,-61.5,-152],0,[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],[123,152,-61.6,-152.0],0,[123,152,-61.3,-152.0],[123,152,-61.3,-151.8]],"p":["ball",0.04,[51.0,-89.1,29.2,1],[51.0,-102.8,32.8,1],[55.0,-82.0,37.2,1,20]],"v":["313b0de258d1a7b8","95340d9a6cfaa35a"]},
"hype-train":{"f":[[105,125,-52.3,-125],0,[105,120,-52.3,-120.4],[105,115,-52.3,-115.1],[105,139,-52.3,-139.5],[105,151,-52.3,-150.8],[105,138,-52.3,-138.4],[105,128,-52.3,-128.2],[105,121,-52.3,-121.1],0,[105,134,-52.3,-134.1],[105,116,-52.3,-115.7]],"p":["ball",0.14,[0.7,-123.6,26.8],[0.7,-119.4,32.5],[0.7,-144.8,38.1]],"v":["d53774da50d3648c","d32d980a78a3c1de"]},
"inferno-tortoise":{"f":[[146,150,-73.1,-150],0,[146,148,-73.5,-148.7],[146,144,-73.5,-144.0],[146,150,-73.5,-150.9],[146,156,-73.5,-155.6],[146,152,-73.5,-151.7],[146,145,-73.5,-145.7],[146,144,-73.5,-144.0],0,[146,153,-73.1,-153.0],[135,119,-67.5,-119.2]],"p":["ball",0.04,[-0.9,-153.0,32.7],[-0.9,-150.0,38.7],[-0.9,-162.9,43.0]],"v":["993b634c8826507e","df7ab21eecf5d17d"]},
"kraken-tank":{"f":[[124,152,-62.1,-152],0,[124,152,-62.4,-152.0],[124,152,-62.4,-152.0],[124,161,-62.4,-160.8],[124,155,-62.4,-154.5],[124,154,-62.4,-154.1],[124,156,-62.4,-155.5],[124,152,-62.4,-152.0],0,[124,163,-62.1,-163.1],[124,152,-62.1,-152.0]],"p":["ball",0.14,[0.0,-155.9,26.8],[0.0,-159.1,31.7],[0.0,-166.1,38.1]],"v":["c743dc91cada73b9","d8c9f6a1f355cf14"]},
"lifeguard-capybara":{"f":[[121,152,-60.6,-152],0,[124,152,-63.8,-151.6],[160,152,-100.6,-152.0],[167,152,-108.1,-152.0],[167,152,-108.1,-152.0],[167,152,-108.1,-152.0],[158,152,-99.3,-152.0],[126,151,-65.1,-151.1],0,[157,149,-73.7,-148.7],[78,152,-42.1,-152.0]],"p":["ball",0.04,[-55.8,-47.0,31.0],[-96.2,-109.9,36.3],[-93.1,-136.9,39.9]],"v":["ea2fb9e114bbcb69","02fd550ba9962022"]},
"mailman-sprint":{"f":[[95,152,-47.4,-152],0,[96,150,-45.0,-150.3],[102,142,-38.1,-142.5],[124,153,-44.6,-153.7],[111,146,-36.8,-145.9],[108,149,-42.4,-149.0],[94,150,-45.9,-150.7],[94,152,-47.2,-152.0],0,[132,148,-66.8,-148.1],[73,152,-37.2,-152.2]],"p":["ball",0.04,[39.8,-87.9,26.8],[51.1,-76.2,32.0],[61.1,-123.0,36.4]],"v":["3c50abd18391a45a","81a75c86b6d120e5"]},
"marching-mammoth":{"f":[[112,152,-56.0,-152],0,[112,147,-56.6,-147.1],[112,144,-57.1,-144.3],[113,185,-57.5,-185.0],[113,202,-57.5,-201.7],[113,196,-57.5,-196.0],[112,178,-57.1,-177.7],[112,160,-56.6,-159.7],0,[143,167,-71.8,-166.9],[95,143,-47.4,-142.8]],"p":["ball",0.1,[0.0,-149.1,23.6],[0.0,-152.0,30.2],[0.0,-189.1,35.9]],"v":["491c5b5505e37954","ac1a0ff71e4db89d"]},
"ninja-lemur":{"f":[[96,151,-47.9,-151],0,[91,149,-48.3,-149.4],[109,139,-65.0,-138.9],[116,140,-68.1,-140.5],[102,135,-52.9,-135.8],[128,145,-57.2,-145.2],[101,145,-40.9,-145.6],[89,149,-41.6,-149.4],0,[134,151,-61.9,-151.2],[68,142,-30.3,-142.0]],"p":["ball",0.04,[42.0,-63.8,21.0],[45.9,-66.2,24.9],[47.1,-96.1,31.1]],"v":["433c80efcddf73d9","a9bb59cd0d3b0347"]},
"parade-float":{"f":[[109,151,-54.7,-151],0,[111,146,-56.1,-146.1],[116,137,-58.9,-136.2],[112,175,-56.4,-175.0],[118,176,-58.6,-175.3],[118,176,-58.9,-175.3],[120,144,-57.2,-143.2],[112,145,-56.8,-144.6],0,[119,152,-59.3,-152.1],[106,151,-54.7,-151.4]],"p":["ball",0.08,[8.1,-72.0,28.2,1],[9.2,-67.0,35.3,1],[8.1,-87.1,40.9,1,39]],"v":["d5ca0ac26f0d4fb0","3e4d9d207bbdf2dc"]},
"peacock-prince":{"f":[[66,151,-33.2,-151],0,[59,133,-35.7,-133.2],[99,126,-78.2,-126.7],[92,124,-72.8,-123.5],[136,128,-39.4,-128.1],[126,135,-39.4,-135.0],[113,130,-35.7,-130.0],[76,146,-34.3,-145.5],0,[136,151,-69.5,-150.5],[44,156,-22.2,-155.4]],"p":["ball",0.04,[-39.8,-98.8,30.2],[-70.9,-106.2,35.7],[-76.9,-103.0,40.3]],"v":["27ce5447f69b1194","0934105fecbf3343"]},
"phoenix-chick":{"f":[[126,151,-62.8,-151],0,[81,137,-41.8,-137.4],[82,133,-42.7,-133.0],[110,166,-56.3,-166.4],[122,146,-62.1,-146.2],[128,144,-64.3,-144.8],[128,146,-64.3,-146.2],[126,149,-63.0,-149.2],0,[134,141,-67.9,-140.8],[79,86,-41.1,-85.4]],"p":["ball",0.04,[40.1,-65.2,26.4],[41.8,-65.2,32.6],[45.8,-129.9,37.9,0,10]],"v":["9cfd7a8d9a375bb7","961b57badc619171"]},
"piano-llama":{"f":[[117,150,-58.6,-150],0,[117,146,-58.6,-145.6],[117,154,-58.6,-154.4],[117,149,-58.6,-148.8],[118,144,-59.0,-143.6],[117,141,-58.6,-141.2],[117,146,-58.6,-145.6],[117,148,-58.6,-148.0],0,[117,148,-58.6,-148.2],[117,157,-58.6,-157.0]],"p":["ball",0.12,[37.9,-114.9,27.9],[41.9,-116.9,35.1],[43.9,-120.1,39.9]],"v":["0f873b9521c75f93","390c3cec4894804f"]},
"rocket-rabbit":{"f":[[81,152,-40.3,-152],0,[101,152,-39.7,-152.4],[78,146,-33.3,-143.2],[101,124,-55.7,-123.5],[89,144,-55.7,-144.4],[88,146,-54.1,-145.6],[83,147,-48.1,-147.2],[80,149,-41.3,-149.2],0,[135,116,-67.5,-116.0],[67,155,-33.7,-155.2]],"p":["ball",0,[48.9,-91.8,44.9],[44.9,-65.0,49.7],[34.1,-105.9,44.1]],"v":["c76e277d67e005db","327a473bbb12e6bd"]},
"rollercoaster-rex":{"f":[[105,151,-52.5,-151],0,[105,149,-52.5,-148.9],[105,149,-52.5,-149.4],[108,174,-55.8,-173.6],[112,174,-59.5,-174.0],[112,174,-55.8,-174.4],[105,167,-52.5,-166.6],[105,153,-52.5,-152.6],0,[105,160,-52.5,-159.9],[105,144,-52.5,-144.2]],"p":["ball",0.04,[34.9,-91.1,27.1],[34.9,-103.8,32.8],[52.1,-132.9,36.9,0,10]],"v":["3181ad3923faae70","4bd2cf84bb9d8f0a"]},
"shadow-raccoon":{"f":[[111,152,-55.4,-152],0,[110,152,-55.9,-152.0],[134,155,-81.9,-155.8],[135,155,-83.3,-155.8],[124,151,-70.6,-151.5],[91,149,-28.9,-149.6],[99,151,-27.5,-151.5],[107,152,-41.7,-152.0],0,[149,152,-60.2,-152.5],[93,152,-39.9,-152.2]],"p":["ball",0.04,[-36.0,-81.0,27.5],[-59.2,-118.9,33.1],[-63.9,-118.9,37.9]],"v":["9d140db602496f8e","75a36cb49f964943"]},
"sir-slothington":{"f":[[111,152,-55.6,-152],0,[130,152,-55.5,-151.1],[150,152,-55.1,-151.6],[147,154,-57.7,-153.3],[113,153,-62.4,-152.4],[112,152,-63.3,-152.0],[115,152,-62.4,-151.1],[115,152,-57.7,-151.6],0,[173,153,-84.4,-153.3],[116,153,-58.6,-153.1]],"p":["ball",0.1,[77.1,-62.9,31.0],[87.0,-108.1,37.9],[78.8,-151.1,41.3]],"v":["288bd721ee629c99","b24d9a0c3ce4c703"]},
"slippery-seal":{"f":[[125,151,-62.4,-151],0,[105,133,-53.5,-133.2],[105,128,-53.5,-127.5],[126,161,-63.5,-161.0],[134,164,-67.4,-164.5],[134,166,-67.4,-166.2],[120,152,-60.5,-151.9],[124,148,-62.2,-148.4],0,[108,154,-54.1,-154.1],[105,158,-53.0,-158.6]],"p":["ball",0.04,[-7.0,-143.2,32.2],[-6.1,-138.8,35.7],[0.0,-171.9,40.0]],"v":["4cd8caa3bcac0ffc","30ca4f855d76ecdb"]},
"snack-cart":{"f":[[116,152,-58.2,-152],0,[117,170,-58.4,-169.4],[120,178,-69.8,-178.0],[119,156,-69.1,-156.3],[116,153,-59.1,-152.7],[117,152,-58.0,-151.3],[117,152,-58.0,-151.6],[116,152,-58.4,-152.4],0,[125,167,-63.0,-166.5],[124,152,-62.7,-152.0]],"p":["heap",0.14,[-1.1,-179.1,57.0],[-15.0,-186.9,57.0],[-11.0,-183.0,52.0]],"v":["a1c90940ffe99e55","fbf5574008cc76e1"]},
"snow-cone-yeti":{"f":[[127,152,-63.6,-152],0,[121,149,-58.0,-149.4],[103,149,-55.4,-149.4],[149,154,-65.4,-154.2],[124,149,-76.6,-149.0],[118,149,-69.3,-149.8],[125,151,-64.5,-151.6],[127,152,-63.7,-152.4],0,[142,152,-55.3,-152.0],[101,152,-53.8,-152.0]],"p":["ball",0.08,[61.1,-39.8,30.3,1],[29.0,-34.2,36.4,1],[81.0,-65.0,40.7,1]],"v":["51ba11bdfff34ab9","bb9dfdad0a0c6cc6"]},
"squeaky-mouse":{"f":[[107,151,-53.4,-151],0,[112,152,-62.7,-152.3],[120,153,-69.8,-153.1],[111,143,-53.0,-142.6],[119,138,-55.9,-138.0],[119,138,-56.8,-137.5],[113,140,-56.4,-140.1],[109,147,-53.8,-146.8],0,[107,151,-56.4,-151.0],[86,151,-45.2,-151.2]],"p":["ball",0.04,[36.2,-108.1,24.4,1],[34.9,-114.8,28.6,1],[47.1,-93.8,32.8,0,12]],"v":["04f2dc268e66c6f9","bf52ee65cf3cdd9e"]},
"strongman-otter":{"f":[[147,152,-73.4,-152],0,[147,148,-74.1,-147.6],[147,144,-74.5,-143.8],[147,174,-74.5,-174.3],[147,170,-74.1,-169.4],[147,169,-74.5,-168.9],[147,149,-74.1,-148.6],[147,150,-74.1,-149.1],0,[135,141,-72.9,-141.5],[148,153,-74.4,-153.0]],"p":["ball",0.04,[56.2,-107.0,31.9],[56.2,-131.2,37.8],[56.2,-184.9,42.6]],"v":["7c9fe8a98c8cdf04","f7e640dcaa644f7b"]},
"unit-bouncer":{"f":[[140,151,-69.9,-151],0,[161,139,-79.5,-139.0],[163,134,-84.1,-134.5],[144,147,-71.8,-147.1],[133,131,-77.4,-130.6],[137,134,-75.7,-134.1],[142,143,-72.9,-142.9],[140,151,-70.0,-150.6],0,[139,151,-69.9,-150.8],[114,151,-57.5,-150.8]],"p":["ball",0.04,[-0.7,-137.3,28.2],[-0.7,-133.0,33.8],[-0.7,-152.8,36.6]],"v":["72a18265a715d0d4","8749db791c83f6a8"]},
"unit-marcher":{"f":[[94,151,-47.1,-151],0,[83,153,-40.4,-152.4],[85,152,-39.7,-152.8],[72,151,-38.3,-151.0],[67,150,-42.5,-149.2],[69,147,-43.9,-146.4],[71,149,-43.2,-148.5],[86,150,-45.7,-149.9],0,[144,146,-70.8,-145.5],[71,151,-36.5,-151.0]],"p":["ball",0.04,[32.0,-98.0,23.9],[27.0,-94.1,28.1],[36.2,-100.1,30.9,0,15]],"v":["2a83e6fba076b02f","6be4370cc0cbc125"]}};

/* The board's pictures: which files a match needs, read before it starts, and handed out to whatever the board draws on.
     need({ arena, cards, more, lead }) -> { ready, first, lit, up(), stop() }   read ahead, with the versus card
     need({ arena, cards, more, demo: true, falls }) -> { ready, stop() }       for a replay on a card, or (falls) of a match in which a stage is painted
     figures(cardId) -> [{ key, kind }]                         the figures a card brings
     shelf(surface, { arena, tell })                            a board's pictures on its surface (board.js)
   A picture is a store sheet on the match renderer (graphics memory only, compressed where the phone reads it) and an
   ordinary image on a plain canvas. A fighter whose own pictures are still on their way stands as its small one. The viewer's
   own fighters are seen from behind (R.BACKS), the rival's from the front (R.FIGURES): a match reads one side of each. */
R.Art = (function () {
  'use strict';
  const F = R.FIGURES, B = R.BACKS, P = R.PICTURES, G = R.PARK, ROOT = '/img/rivals/park/rides/', PAGES = '/img/rivals/park-gpu/rides/';
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const STAND = 150; // a standing fighter in its table, px high
  const SHEET_W = 2048;
  /* where each move starts in a fighter's list, and how many drawings it has: it stands, it throws, paint has just hit it, it is
     startled or frozen; from the front as from behind (tools/art/ride_match_figures.py; the owner, 27 December 2026: what the
     match never shows is not read either) */
  const CLIP = { stand: [0, 1], strike: [1, 9], hit: [10, 1], stopped: [11, 1] };
  const HELPER = { bounce_house: 'bouncer', parade_float: 'marcher', phoenix_chick: 'phoenix_reborn' };
  const LIKE = { phoenix_reborn: 'phoenix-chick' };

  const gpu = () => { try { return R.gpu || (R.app.renderer && R.app.renderer()) || null; } catch (_) { return null; } };
  /* the match renderer where its page draws with it now, else null */
  function renderer() {
    const g = gpu();
    try {
      const s = g && g.Stage && g.Stage.page();
      return s && s.settled && s.renderer && !canvasOnly(s) ? g : null;
    } catch (_) { return null; }
  }
  /* The same a moment sooner: a stage still linking its programs, which takes pictures already (the renderer's Stage.takes). Of
     every third new player's phone in Telegram on Android the stage was the last thing Start waited for (31 Dec 2026), and a first
     board's pictures began to go up only then: an empty park stood there for a second,
     in every fourth match of the lab for four */
  function taker() {
    const g = renderer() || gpu();
    try { const s = g && g.Stage && g.Stage.page(); return s && (s.settled || s.takes) && s.renderer && !s.fallen && !canvasOnly(s) ? g : null; } catch (_) { return null; }
  }
  const wanted = () => { try { return !!R.gpu || !R.app.matchRendererWanted || R.app.matchRendererWanted() !== false; } catch (_) { return false; } };

  /* After a fallback to Canvas, even a device with ASTC support needs ordinary WebPs.
     Check again on each read: the stage can restart. */
  function canvasOnly(stage) {
    if (!wanted()) return true;
    try {
      const s = stage || gpu()?.Stage?.page();
      if (!s?.settled) return false;
      if (s.fallen || s.rend === 'canvas') return true;
      // A bootstrap between matches can move this family to Canvas while the page still has its GPU stage.
      const server = R.app.matchRendererServer?.();
      return !!(server?.canvas && s.fit?.(server)?.canvas);
    }
    catch (_) { return false; }
  }

  // ---- figures
  /* (counted anew once the module's second file has brought the other fighters: R.Rest) */
  let crews = null, allIn = false;
  const crewOf = (s) => {
    if (!crews || !allIn && R.Rest.here()) { allIn = R.Rest.here(); crews = {}; for (const k of Object.keys(F)) { const m = /^crew-(.+)-\d+$/.exec(k); if (m) (crews[m[1]] = crews[m[1]] || []).push(k); } }
    return crews[s];
  };
  const slug = (id) => String(id).replace(/_/g, '-');
  /* the picture of the i-th fighter of a card (or of a helper) */
  function key(id, i) {
    const s = LIKE[id] || slug(id), c = crewOf(s);
    if (c) return c[(i || 0) % c.length];
    return F[s] ? s : F['unit-' + s] ? 'unit-' + s : '';
  }
  function figures(id) {
    const c = crewOf(slug(id)), own = c ? c.slice() : [key(id, 0)];
    const out = own.filter(Boolean).map((k) => ({ key: k, kind: 'fighter' }));
    // Grand Parade now brings the same Marcher as the Float, but only with the jobs list.
    const helper = id === 'grand_parade' && R.version?.() === 2 ? 'marcher' : HELPER[id];
    const h = helper && key(helper, 0);
    if (h && !out.some((q) => q.key === h)) out.push({ key: h, kind: 'helper' });
    return out;
  }
  /* a fighter's table: from behind, or from the front. From behind it has a standing drawing and, after it, the nine of its
     throw; whoever has no throw from behind yet just stands */
  const table = (k, back) => (back ? B : F)[k];
  /* the number of the one drawing of a reaction, or -1 for whoever has none */
  const react = (k, name, back) => { const r = rows(k, back); return r && r.length > CLIP[name][0] ? CLIP[name][0] : -1; };
  /* its drawings, repeats filled in: [wide, high, left of the feet, above the feet] at 150 px */
  // The second ferret's throw from the front was drawn the other way round: its light paw and the tilt of its head are on
  // the other side than while it stands. Its seven drawings are turned over where they stand, with their face and their grip.
  // The tail then changes sides once, at the wind-up, and ends where it rests.
  const FERRET = 'crew-ferret-duo-2', OVER_X = 0.5;
  const turned = (k, back, n) => !back && k === FERRET && n >= 2 && n <= 8;
  // Each pigeon holds the pretzel in the other wing only in the hit drawing. Reflect the whole pose
  // about the midpoint of its feet. The drawing, its bounds and its face all use the same axis.
  function reflection(k, back, n) {
    if (n === CLIP.hit[0]) {
      if (k === 'crew-pretzel-pigeons-1') return back ? -0.8 : 4;
      if (k === 'crew-pretzel-pigeons-2') return back ? -1.1 : -4.5;
    }
    return turned(k, back, n) ? OVER_X / 2 : 0;
  }
  /* What is worked out once about a figure, from the front [0] and from behind [1], each under the figure's own name: every fighter
     asks for it several times in every picture, and a key written for each ask ('b/' + its name) cost more than the answer */
  const sides = () => [Object.create(null), Object.create(null)];
  const rowsOf = sides();
  function rows(k, back) {
    const of = rowsOf[back ? 1 : 0];
    if (of[k]) return of[k];
    const f = table(k, back) && table(k, back).f;
    if (!f) return null;
    const out = [];
    for (const r of f) {
      const pivot = reflection(k, back, out.length);
      out.push(typeof r === 'number' ? out[r] : pivot ? [r[0], r[1], 2 * pivot - r[2] - r[0], r[3]] : r);
    }
    return (of[k] = out);
  }
  /* its face in its i-th drawing from the front, for a height of 1: { x, y: from its feet, r: how far round it, mark: the same for
     a look of the renderer (Painter.mark), as parts of the drawing's box from its top left corner, r of the box's height }; null: nobody has said it */
  const facesOf = {};
  function face(k, i) {
    if (facesOf[k] === undefined) {
      const t = F[k], e = t && t.e, out = [];
      if (e) {
        let n = 1;
        const b = (v) => Math.max(1, Math.min(255, Math.round(255 * v)));
        t.f.forEach((q, j) => {
          if (typeof q === 'number') { out.push(out[q]); return; }
          // The renderer reads the original sheet coordinates. Landing paint uses the displayed face.
          const pivot = reflection(k, false, j), x0 = e[n++], x = pivot ? 2 * pivot - x0 : x0, y = e[n++];
          out.push({ x: x / STAND, y: y / STAND, r: e[0] / STAND,
            mark: b((x0 - q[2]) / q[0]) | b((y - q[3]) / q[1]) << 8 | b(e[0] / q[1]) << 16 });
        });
      }
      facesOf[k] = e ? out : null;
    }
    return facesOf[k] && (facesOf[k][i] || facesOf[k][0]);
  }
  /* a throw, t ms after it began: the number draw() knows its drawing by; -1: over, or it has none (from behind). The paint leaves
     the hand with the fourth of nine, WIND of the board after it began (tools/art/ride-attacks/plan.json) */
  const WHEN = B._.at, OVER = B._.end;
  function strike(k, t, back) { return strikeOf(ways(k, back), t); }
  function strikeOf(q, t) {
    if (!(t >= 0 && t < OVER) || !q.rows || q.rows.length < 2) return -1;
    let i = 0; while (i + 1 < WHEN.length && WHEN[i + 1] <= t) i++;
    return CLIP.strike[0] + i;
  }
  /* While an individual sheet is travelling, the common sheet shows the idle pose.
     Paint rests on the idle prop or paw, in percent of standing height from the feet.
     Each triple is x, height, diameter. The first is the front, the second the back.
     A negative diameter puts the paint behind the prop as seen by that camera. */
  const standGrips = {
    'balloon-vendor': [-41, 40, 20, 51, 40, -20],
    'bounce-house': [0, 83, -22, 0, 83, -22],
    'bruno-the-bear': [-42, 44, 23, 42, 44, -23],
    'bulldozer-beetle': [-60, 79, 25, 0, 97, -23],
    'cannonball-coyote': [27, 55, 15, -35, 58, -15],
    carousel: [0, 103, -20, 0, 103, -20],
    'confetti-kid': [21, 50, 15, -20, 57, -15],
    'crew-beach-ball-crew-1': [-47, 38, 20, 48, 38, -20],
    'crew-beach-ball-crew-2': [-47, 38, 20, 48, 38, -20],
    'crew-beach-ball-crew-3': [0, 103, -20, 0, 103, -20],
    'crew-drumline-ducks-1': [0, 35, 21, 29, 62, -19],
    'crew-drumline-ducks-2': [0, 35, 21, -30, 57, -19],
    'crew-drumline-ducks-3': [0, 35, 21, 30, 61, -19],
    'crew-drumline-ducks-4': [0, 35, 21, -31, 62, -19],
    'crew-ferret-duo-1': [-21, 44, 17, 19, 51, -17],
    'crew-ferret-duo-2': [-30, 41, 17, -24, 48, -17],
    'crew-firefly-swarm-1': [0, 30, 16, 0, 24, 17],
    'crew-pretzel-pigeons-1': [-28, 42, 17, 34, 45, -17],
    'crew-pretzel-pigeons-2': [23, 42, 17, -34, 45, -17],
    'disco-panda': [-30, 32, 18, 29, 29, -18],
    'drumroll-dog': [0, 35, 21, 34, 60, -19],
    'fireworks-tower': [0, 103, -23, 0, 103, -23],
    'ghost-conductor': [-31, 62, 18, 28, 63, -18],
    'hype-dragon': [-25, 39, 17, 26, 52, -17],
    'hype-hamster': [-38, 40, 21, 36, 51, 21],
    'hype-train': [-9, 85, -21, 0, 85, -20],
    'inferno-tortoise': [0, 103, -23, 0, 103, -23],
    'kraken-tank': [0, 102, -22, 0, 102, -22],
    'lifeguard-capybara': [29, 53, 20, -34, 54, -20],
    'mailman-sprint': [-12, 37, 16, 20, 41, -16],
    'marching-mammoth': [-30, 95, 20, 0, 101, -19],
    'ninja-lemur': [-23, 29, 15, 27, 28, -15],
    'parade-float': [-25, 26, 17, -6, 91, -19],
    'peacock-prince': [14, 44, 16, -23, 65, -16],
    'phoenix-chick': [-37, 51, 19, 39, 56, -19],
    'piano-llama': [34, 46, 17, 32, 70, -18],
    'rocket-rabbit': [-19, 30, 19, 25, 32, -19],
    'rollercoaster-rex': [-26, 42, 17, 26, 53, -17],
    'shadow-raccoon': [26, 36, 17, -31, 37, -17],
    'sir-slothington': [-24, 36, 19, 34, 51, -19],
    'slippery-seal': [-39, 55, 21, 38, 55, -21],
    'snack-cart': [-24, 98, -23, 0, 102, -23],
    'snow-cone-yeti': [-20, 34, 18, 34, 36, 18],
    'squeaky-mouse': [-15, 44, 15, 21, 52, -15],
    'strongman-otter': [-39, 36, 23, 39, 38, 23],
    'unit-bouncer': [-38, 37, 19, 42, 37, -19],
    'unit-marcher': [-30, 53, 16, 27, 52, -16]
  };
  const standing = sides();
  function standThrow(k, back) {
    const of = standing[back ? 1 : 0];
    if (of[k]) return of[k];
    const grip = standGrips[k], full = throws(k, back);
    if (!grip || !full) return null;
    const j = back ? 3 : 0, w = grip[j + 2], point = [grip[j] / 100, -grip[j + 1] / 100, Math.abs(w) / 100, w > 0 ? 1 : 0];
    return (of[k] = { kind: full.kind, arc: full.arc, at: [point, point, point] });
  }
  /* what it throws, for a height of 1: { kind, arc: how high it flies, at: where the paint is in the 2nd, 3rd and 4th drawing
     [right of the feet, below them, wide, 1: in front of it] }; null: nobody has said it, the paint just comes out of its middle */
  const throwsOf = sides();
  function throws(k, back) {
    const of = throwsOf[back ? 1 : 0];
    if (of[k] === undefined) {
      const p = table(k, back)?.p;
      if (!p) return (of[k] = null);
      const grip = p.slice(2).map(([x, y, w, over], i) => [(turned(k, back, i + 2) ? OVER_X - x : x) / STAND, y / STAND, w / STAND, over || 0]);
      const poses = B._.poses[k + (back ? '/back' : '/front')];
      // Cache the full reach once. Even the widest wind-up stays in frame without moving the feet during the throw.
      let left = 0, right = 0;
      for (let i = 2; i <= 4; i++) {
        const [w, , x] = rows(k, back)[poses?.[i] ?? i], [a, , width] = grip[i - 2];
        left = Math.max(left, -x / STAND, width / 2 - a);
        right = Math.max(right, (x + w) / STAND, width / 2 + a);
      }
      of[k] = { kind: p[0], arc: p[1], at: grip, bend: (turned(k, back, 4) ? -1 : 1) * (p[4][4] || 0) / STAND, poses, left, right };
    }
    return of[k];
  }
  /* where the drawings stand on the sheet at f times the table's size; pack() of ride_match_figures.py, number for number */
  const packs = {};
  function pack(k, size, back) {
    const at = (back ? 'b/' : '') + k + size;
    if (packs[at]) return packs[at];
    const f = size / 100, out = [];
    let x = 2, y = 2, shelf = 0, W = 0, H = 0;
    for (const r of table(k, back).f) {
      if (typeof r === 'number') { out.push(out[r]); continue; }
      const w = Math.max(1, Math.floor(r[0] * f + 0.5)), h = Math.max(1, Math.floor(r[1] * f + 0.5));
      if (x + w + 2 > SHEET_W) { x = 2; y += shelf + 4; shelf = 0; }
      out.push([x, y, w, h]);
      x += w + 4; shelf = Math.max(shelf, h); W = Math.max(W, out[out.length - 1][0] + w); H = Math.max(H, y + h);
    }
    return (packs[at] = { rects: out, size: [W + 2, H + 2] });
  }
  /* how far a standing fighter reaches to the left and right of its feet, and how high, for a height of 1 */
  const spans = sides();
  function reach(k, back) {
    const of = spans[back ? 1 : 0];
    if (of[k]) return of[k];
    const q = rows(k, back) || rows(k, !back);
    if (!q) return [-0.36, 0.36, 1];
    const [w, h, x, y] = q[0];
    return (of[k] = [x / STAND, (x + w) / STAND, Math.min(-y, h) / STAND]);
  }
  /* EVERYTHING A PICTURE ASKS ABOUT A FIGURE SEEN FROM ONE SIDE, in one record: its drawings, its throw, the numbers of its reactions, how
     far it reaches, and where paint may lie on it (places, filled by the board). Each was found by the figure's name, nine times for each
     performer in every picture: a twentieth of a full board's script (2 Jan 2027). Whoever stands on a board keeps the record (r.ways) */
  const wayOf = sides();
  function ways(k, back) {
    const of = wayOf[back ? 1 : 0]; if (of[k]) return of[k];
    const r = rows(k, back), q = { key: k, rows: r, throws: throws(k, back), stand: standThrow(k, back), stopped: react(k, 'stopped', back), hit: react(k, 'hit', back), reach: reach(k, back), places: new Array(16).fill(null) };
    if (r) of[k] = q; return q;
  }
  /* the height at which it just fits into w x h, everybody as large as the place lets them be */
  const fit = (k, back, w, h) => { const [l, r, up] = reach(k, back); return Math.min(h / up, w / (r - l)); };

  // ---- files
  const SIZES = F._.sizes;
  function figureFile(k, n, back) {
    const size = SIZES[n], p = pack(k, size, back), name = k + (size === 100 ? '' : '-' + size);
    return { url: (back ? ROOT + 'back/' + name + '.webp?v=' : ROOT + 'fig/' + name + '.webp?v=') + table(k, back).v[n], o: { rects: p.rects, size: p.size, pages: { manifest: PAGES + 'gpu-astc5x5-' + (back ? 'back-' : '') + size + '.json?v=' + (back ? B : F)._.m[n], table: back ? 'back-' + k : k } } };
  }
  /* one picture with many small ones on it, and where each stands: [its number, left, above, wide, high], in the table's own px */
  function many(url, t, table) {
    const at = {}, file = { url: url + '?v=' + t.v, o: { rects: [], size: t.size } };
    for (const k of Object.keys(t.at)) { const r = t.at[k]; at[k] = [file.o.rects.length, r[4], r[5], r[2], r[3]]; file.o.rects.push(r.slice(0, 4)); }
    if (table) file.o.pages = { manifest: PAGES + 'gpu-astc5x5-paint.json?v=' + G.pages, table };
    return { file, at };
  }
  const small = many(ROOT + 'small.webp', P.small), smallBack = many(ROOT + 'small-back.webp', G.small), sheet = many(ROOT + 'paint.webp', G.paint, 'ride-paint'), roofs = many(ROOT + 'roofs.webp', G.roofs, 'ride-roofs');
  /* the tents, their puddles, the splats and the little rides once more, for a board drawn large: the first sheet has two px to a unit of
     the board, an iPad draws four to five, and the huts were soft there beside sharp fighters (the owner, 30 December 2026). FINE: from
     so many px to a unit on, a phone of three px to a point among them */
  const large = many(ROOT + 'paint-large.webp', G.large, 'ride-paint-large'), largeRoofs = many(ROOT + 'roofs-large.webp', G.largeRoofs, 'ride-roofs-large'), FINE = 2.6;
  /* What a new player's first board shows of that sheet before anybody has thrown: the clean tents, the puddles under them and what
     moves in its park, texel for texel the same (paint_the_park_board.py, cmd_opening). It is 37 KB on the line where the sheet, with
     its other thirty tents, is 330: a second and a half of 1.6 Mbit/s that nobody waits for any more (need, `opens`) */
  const opening = many(ROOT + 'paint-opening.webp', G.opening, 'ride-paint-opening'), opensIn = (arena) => (G.grounds[arena] ? arena : 'starter_park') === G.opening.arena;
  /* the arena's painting, the park alone: 390 x 844 of the board's units at two px each */
  function ground(arena) {
    const id = G.grounds[arena] ? arena : 'starter_park';
    return { url: ROOT + 'ground/' + id + '.webp?v=' + G.grounds[id], o: { rects: [[0, 0, 780, 1688]], size: [780, 1688] } };
  }
  /* the same painting for a board drawn large (FINE): compressed it takes less of the graphics' memory than the small one takes plain,
     and that one leaves when it is here (Shelf.one). It has 4 px to a unit, for a tablet. A phone of three px to a point shows 2.8 to 3.1
     (PHONE): it reads one of 3, little more than half the bytes on the line and in the graphics' memory, for every new park */
  const PHONE = 3.1;
  function floor(arena, px = 0) {
    const phone = Math.max(px, widest()) <= PHONE, t = phone ? G.phones : G.floors, id = G.grounds[arena] ? arena : 'starter_park';
    return { url: ROOT + 'ground/' + id + (phone ? '-phone' : '-large') + '.webp?v=' + t.v[id], o: { rects: [[0, 0, ...t.size]], size: t.size, pages: { manifest: PAGES + 'gpu-astc5x5-ground' + (phone ? '-phone' : '') + '.json?v=' + t.pages, table: 'ride-ground-' + (phone ? 'phone-' : '') + id } } };
  }
  /* the park and the two clean tents, small and soft (20 KB): a board stands on them until its own pictures are here, never on bare stages */
  const soft = many(ROOT + 'tents-first.webp', G.first), SOFT = [195, 422];
  const softly = (arena) => { const id = G.firsts[arena] ? arena : 'starter_park'; return [{ url: ROOT + 'ground/' + id + '-first.webp?v=' + G.firsts[id], o: { rects: [[0, 0, ...SOFT]], size: SOFT } }, soft.file]; };
  /* the little rides that move between its stages (paint.js `cars`) */
  const cars = (arena) => G.cars[G.cars[arena] ? arena : 'starter_park'] || [];

  /* which of the two sizes a fighter is read in: h = its height on the glass, px */
  const sizeFor = (h) => (h > 165 ? 1 : 0);
  /* a link known to be slow keeps the small size; one nobody knows gets the small one first and the large one after it */
  function link() {
    const c = globalThis.navigator && navigator.connection;
    if (!c) return 1;
    if (c.saveData || /2g/.test(c.effectiveType || '') || c.downlink < 1.6) return 0;
    return c.downlink >= 8 ? 2 : 1;
  }

  /* ---- A DOWNLOAD IS CUT FOR ITS SILENCE, never for its length (30 Dec 2026, an outside audit). A request that hung was never
     asked again: a match had clean tents and throws nobody saw to its end, for one file. No answer and no piece of the body for
     ten seconds of a page in view, longer for a file that fell silent before, and it is let go: it has failed, and whoever wanted
     it asks again as for any failure. Every picture goes through here, the renderer's too (`load`: rivals-route-gpu.js, _ask and
     readAhead; the park board brings a downloader of its own), where one that failed is asked once more first, as the store's own
     reads are. `__PARK_STALL_SCALE__`: for tests.
     NO BLOB WHERE NONE IS WANTED (31 Dec 2026). A Blob's bytes lie in the browser's own process, which on Android holds a
     hundredth of the phone's memory of them and writes what is over that to the phone's storage while the game plays
     (rivals-route-park.js, A GPU PAGE'S BYTES STAY THE PAGE'S OWN, with what it was worth on phones). So a compressed page is
     handed on as the bytes it came as, on phones with room for them (HypeRivalsRoom); and a file that is only read ahead,
     which the browser's cache keeps, gives its pieces back as they come, on every phone. A picture the browser decodes has to
     be a Blob, and a sheet's list is read */
  const SILENT_MS = 10000, silent = new Map(), PAGE = /\.ktx(?:[?#]|$)/, PICTURE = /\.(?:ktx|webp|avif|png)(?:[?#]|$)/;
  const room = () => { try { return !globalThis.HypeRivalsRoom || globalThis.HypeRivalsRoom() !== false; } catch (_) { return true; } };
  /* Given back at once: posted into a mailbox that is already closed. `transfer(0)` did that only for memory the page's own script had made:
     what the browser made itself (a download's pieces, a decoded sound) it held until its collector came by, up to Chromium 156 at least
     (159 no longer does): 43 MB of pieces on the way into a match, and a top of 28 MB of arrays there instead of 19 (1 Jan 2027). */
  function back(pieces) {
    const post = new MessageChannel();
    try { post.port2.close(); post.port1.postMessage(0, pieces.map((piece) => piece.buffer)); } catch (_) { /* the engine's own time, then */ } finally { post.port1.close(); }
  }
  /* (the first board's park, which the page has asked for already: rivals-preload.js, RIDES_FIRST_PARK) */
  const handed = (url, o) => { const e = globalThis.__HYPE_RIVALS_FIRST_PARK__; if (!e || e.url !== url) return null; globalThis.__HYPE_RIVALS_FIRST_PARK__ = null; return e.answer.catch(() => null).then((r) => r && r.ok ? r : fetch(url, o)); };
  function picture(url, why, { first, fresh, priority, signal, takeParkPage } = {}) {
    const o = { credentials: 'same-origin' }, own = why === 'restore' || why === 'whole', scale = Number(globalThis.__PARK_STALL_SCALE__);
    if (first || why === 'whole') o.priority = 'high'; else if (priority) o.priority = priority;
    if (fresh) o.cache = 'reload'; else if (own && url.includes('?v=')) o.cache = 'force-cache';
    return new Promise((yes, no) => {
      const cut = typeof AbortController === 'function' ? new AbortController() : null, most = SILENT_MS * Math.min(4, 1 + (silent.get(url) || 0)) * (scale > 0 && scale <= 1 ? scale : 1), step = Math.min(1000, most / 4);
      let quiet = 0, at = performance.now();
      // The next poll counts only time since the latest progress, even if that was just before the poll.
      const progress = () => { quiet = 0; at = performance.now(); };
      const end = (f, x) => { clearInterval(timer); if (signal) signal.removeEventListener('abort', off); f(x); };
      const off = () => { end(no, Object.assign(new Error('picture_let_go'), { gone: true })); if (cut) cut.abort(); };
      // (a page put away, or one that stood still itself, heard nothing for that reason)
      const timer = setInterval(() => {
        const now = performance.now(), gap = now - at; at = now;
        if (typeof document !== 'undefined' && document.hidden || gap > step + 1000 || (quiet += gap) < most) return;
        silent.set(url, (silent.get(url) || 0) + 1); end(no, Object.assign(new Error('picture_silent'), { silent: true })); if (cut) cut.abort();
      }, step);
      if (signal) { if (signal.aborted) return off(); signal.addEventListener('abort', off); }
      (!fresh && handed(url, o) || fetch(url, cut ? { ...o, signal: cut.signal } : o)).then((r) => {
        if (!r.ok) throw Object.assign(new Error('picture_http_' + r.status), { status: r.status });
        progress();
        const body = r.body && r.body.getReader ? r.body.getReader() : null, parts = [], ahead = why === 'ahead' && PICTURE.test(url), page = !ahead && PAGE.test(url) && room(); let size = 0;
        if (!body) return r.blob();
        const next = () => body.read().then((x) => { progress(); if (!x.done) { size += x.value.byteLength; if (ahead) back([x.value]); else parts.push(x.value); return next(); } if (ahead) return new Uint8Array(0); return page ? whole(parts, size, takeParkPage) : new Blob(parts, { type: r.headers.get('content-type') || '' }); });
        return next();
      }).then((b) => end(yes, b), (x) => end(no, x));
    });
  }
  /* the pieces of a page in one buffer, which the renderer may give back itself once the graphics have it (takeParkPage) */
  function whole(parts, size, take) {
    const bytes = new Uint8Array(size); let at = 0;
    for (const piece of parts) { bytes.set(piece, at); at += piece.byteLength; }
    back(parts);
    return take ? take(bytes.buffer) : bytes.buffer;
  }
  const loadNow = (url, why, o) => picture(url, why, o).catch((x) => x && (x.gone || x.status >= 400 && x.status < 500) ? Promise.reject(x) : new Promise((go) => setTimeout(go, x && x.silent ? 0 : 1500)).then(() => picture(url, why, o)));
  /* THE TAP'S ANSWERS FIRST (2 Jan 2027). Start tapped on the welcome page with the opening's pictures in: whatever is asked for from
     then on is for later in the match, and waits until the answers of that tap are here, the match's words among them (60 KB, which
     had half a slow line or less; rivals.js, tapAnswersFirst). A picture that is on its way goes on */
  let opened = false;
  const load = (url, why, o) => { const answers = opened && globalThis.HypeRivalsTapAnswers; return answers ? answers.then(() => loadNow(url, why, o)) : loadNow(url, why, o); };
  /* a file as the renderer is asked for it */
  const asked = (f, more) => ({ ...f.o, load, ...more });

  // ---- pictures for a plain canvas, shared by whoever draws them
  const IMAGES = new Map();
  /* (Chromium decodes an image element again when a canvas first draws it, a bitmap once and off the page's thread) */
  const BITMAPS = /Chrome\/\d/.test((globalThis.navigator && navigator.userAgent) || '') && typeof createImageBitmap === 'function';
  function image(url) {
    let e = IMAGES.get(url);
    if (e) { e.n++; return e; }
    e = { url, n: 1, img: null, failed: false, tries: 0, timer: 0, tell: new Set() };
    IMAGES.set(url, e);
    ask(e);
    return e;
  }
  function ask(e) {
    const cut = BITMAPS && typeof AbortController === 'function' ? new AbortController() : null;
    if (cut) e.cancel = () => cut.abort();
    const got = (img) => { e.cancel = null; if (!e.n) { if (img && img.close) img.close(); return; } e.img = img; for (const f of e.tell) f(); };
    const lost = () => {
      e.cancel = null;
      if (!e.n) return;
      e.failed = true;
      e.timer = setTimeout(() => { e.failed = false; ask(e); }, Math.min(15000, 700 * 2 ** e.tries++));
    };
    // A cancelled bitmap fetch must not fall back to a second download in an image element.
    const element = () => !e.n ? null : new Promise((yes, no) => {
      const img = new Image();
      e.cancel = () => { if (img.removeAttribute) { img.onload = img.onerror = null; img.removeAttribute('src'); } yes(); };
      // (an element says nothing of what has come: it has thirty seconds, and longer each time)
      const late = setTimeout(() => { if (!e.n) return; img.onload = img.onerror = null; img.removeAttribute?.('src'); no(new Error('picture')); }, 3 * SILENT_MS * Math.min(4, 1 + e.tries));
      try { if (new URL(e.url, document.baseURI).origin !== location.origin) img.crossOrigin = 'anonymous'; } catch (_) { /* its own origin */ }
      img.decoding = 'async';
      img.onload = () => { clearTimeout(late); yes(img); }; img.onerror = () => { clearTimeout(late); no(new Error('picture')); }; img.src = e.url;
    });
    (BITMAPS ? picture(e.url, 'first', { signal: cut?.signal }).then((b) => e.n ? createImageBitmap(b) : null).catch((x) => x?.silent ? Promise.reject(x) : element()) : element()).then(got, lost);
  }
  function drop(e, tell) {
    e.tell.delete(tell);
    if (--e.n > 0) return;
    clearTimeout(e.timer); IMAGES.delete(e.url); e.cancel?.();
    if (e.img && e.img.close) e.img.close();
    e.img = null;
  }

  /* one file on one surface. at(i): where its i-th rectangle is now ({src, x, y, w, h}), or null while it is not here.
     `after`: a promise it waits for before it is asked, so that it keeps off the line of what is needed first */
  class Shot {
    constructor(surface, file, tell, after) {
      this.file = file; this.s = surface; this.tell = tell; this.out = { src: null, x: 0, y: 0, w: 0, h: 0 }; this.h = null; this.e = null; this.tries = 0; this.again = 0; this.since = performance.now(); this.gone = false;
      const go = () => { if (this.gone) return; if (surface && surface.kind === 'gpu') this.ask(); else { this.e = image(file.url); this.e.tell.add(tell); } };
      if (after) after.then(go, go); else go();
    }
    ask() { this.h = this.s.sheet(this.file.url, asked(this.file, { first: true, ready: this.tell })); }
    get ready() { return this.h ? this.h.ready : !!(this.e && this.e.img); }
    at(i) {
      if (this.h) {
        if (this.h.failed) { // asked again, a little later each time
          const now = performance.now();
          if (!this.again) this.again = now + Math.min(15000, 700 * 2 ** this.tries++);
          else if (now > this.again) { this.again = 0; this.h.release(); this.ask(); }
          return null;
        }
        return this.h.frame(i, this.out);
      }
      const img = this.e && this.e.img, r = this.file.o.rects[i];
      if (!img || !r) return null;
      const o = this.out;
      o.src = img; o.x = r[0]; o.y = r[1]; o.w = r[2]; o.h = r[3];
      return o;
    }
    drop() { this.gone = true; if (this.h) { this.h.release(); this.h = null; } if (this.e) { drop(this.e, this.tell); this.e = null; } }
  }

  /* the pictures of one board on one surface */
  const PX = 2; // px of the sheets to a unit of the board
  const LAST = 8000; // ms a board without its large tents waits for the match's reading ahead before it asks for them itself
  const BARE_MS = 1500; // ms of a first board without its park or tents until the soft ones are asked for; the cover hides it for four seconds (screen.js)
  /* the parts of a won stage's long tent that keep their shape (the far end with its flag, the gable with the star and the doorway),
     rows of its picture; the cloth between them gives way on a lower or a higher board */
  const FIRM = [[0, 152], [1186, 1360]];
  // The clip's key erased the purple balloon along with the thrown paint. Back the hole
  // with the same balloon from idle. Centres are in 150 px figure coordinates, slots 2…8.
  const VENDOR = 'balloon-vendor';
  const PURPLE = [[35,-113],[28,-120],[28,-118],[43,-110],[52,-105],[54,-103],[50,-103]];
  const PURPLE_BACK = [[-35,-115],[-45,-111],[-51,-106],[-59,-99],[-63,-96],[-58,-98],[-51,-104]];
  function balloon(c, back, n, sheet, stand, s) {
    const a = sheet.at(0); if (!a) return;
    const x = back ? -44 : 38, y = back ? -112 : -114;
    const [toX, toY] = (back ? PURPLE_BACK : PURPLE)[n - 2];
    const sx = a.w / stand[0], sy = a.h / stand[1];
    c.drawImage(a.src, a.x + (x - 11 - stand[2]) * sx, a.y + (y - 13 - stand[3]) * sy,
      22 * sx, 26 * sy, (toX - 11) * s, (toY - 13) * s, 22 * s, 26 * s);
  }
  /* the pieces of the paint sheet that there are in both colours, by their names: written once, not for every piece in every picture */
  const POOL = [0, 0, 0, 0], PIECES = {}, piece = (kind, v) => (PIECES[kind] || (PIECES[kind] = [kind + '/0', kind + '/1']))[v], SPLATS = [0, 1].map((v) => [0, 1, 2].map((n) => 'splat/' + v + '/' + n));
  class Shelf {
    /* figs: the figures' own sheets, seen from the front [0] and from behind [1] */
    constructor(surface, { arena, tell, quiet, preload }) {
      this.s = surface; this.gen = this.turn = 0; this.figs = [new Map(), new Map()]; this.steps = G.steps; this.tell = () => { this.gen++; this.turn++; if (tell) tell(); }; // (turn: whenever a fighter may be drawn from another sheet)
      this.preload = surface && surface.kind === 'gpu' ? preload : null;
      this.releaseBase = preload?.releaseBase;
      const shot = (f) => new Shot(surface, f, this.tell);
      /* (a new player's first board: the player's own side comes first, whose next fighter may be here in four seconds) */
      this.smallBack = new Shot(surface, smallBack.file, this.tell, preload && preload.tents); this.small = new Shot(surface, small.file, this.tell, preload && preload.backs); this.open = preload && preload.tents ? shot(opening.file) : null; this.sheet = new Shot(surface, sheet.file, this.tell, preload && preload.tents); this.ground = shot(ground(arena)); this.long = null; this.link = link(); this.fine = undefined; this.floor = this.longer = null; this.arena = arena; this.px = 0; this.up = null; this.lie = 0;
      /* (a board that opens on the opening sheet stands behind its cover until the park and the tents are here in their own size: the
         soft ones, 20 KB that nobody saw, are asked for only where those have not come BARE_MS after it began) */
      this.soft = quiet || this.dressed || this.open ? null : softly(arena).map((f) => new Shot(null, f, this.tell)); this.late = 0; this.bare = this.open ? 0 : null;
    }
    /* the ground and the tents are here in their own size */
    get dressed() { return !!(this.lies() && (this.sheet.at(0) || (this.open && this.open.at(0)))); }
    /* everything the last picture asked for is here in its own drawing, nothing stands in for anything (film.js) */
    get whole() { return this.dressed && !!this.sheet.at(0) && (!this.long || this.long.ready) && this.figs.every((side) => [...side.values()].every((f) => f.large ? f.large.ready : f.small && f.small.ready)); }
    lies() { return (this.floor && this.floor.at(0)) || (this.ground && this.ground.at(0)); }
    park() { return this.lies() || (this.soft && this.soft[0].at(0)); }
    /* asked once a picture. A sheet that failed is asked for again here: what it draws lies in a layer that is drawn once, and
       nobody would look at it again (a won stage stayed without its tent for the rest of the match, 28 Dec 2026). And the soft ones go a moment after the others came, when nothing drawn shows them any more */
    settle(now, px = 0) {
      this.px = px;
      for (const s of [this.ground, this.floor, this.open, this.sheet, this.fine, this.long, this.longer, this.small, this.smallBack]) if (s && s.h && s.h.failed) s.at(0);
      if (px > FINE && (this.fine === undefined || (this.fine && (!this.floor || (this.long && !this.longer))))) this.finer(now);
      if (this.floor) this.one(now);
      if (this.open && this.sheet.at(0) && now > (this.opened ??= now + 1000)) { this.open.drop(); this.open = null; }
      if (this.bare !== null && !this.dressed && now - (this.bare ||= now) > BARE_MS) { this.bare = null; this.soft = softly(this.arena).map((f) => new Shot(null, f, this.tell)); }
      if ((!this.soft && !this.releaseBase) || !this.dressed) return;
      if (this.releaseBase) { this.releaseBase(); this.releaseBase = null; }
      if (!this.soft) return;
      if (!this.late) this.late = now + 1000;
      else if (now > this.late) { for (const s of this.soft) s.drop(); this.soft = null; }
    }
    /* The large tents come last, after everything a board needs to play, and the large park behind them: a match has read them behind its
       fighters and effects (need), and the long tent goes up when it may be needed soon (ahead). Once here they stay, so a tablet that is turned or a softer step of the board
       asks for nothing twice */
    finer(now) {
      if (!this.dressed || !this.sheet.at(0)) return;
      if (this.fine) {
        if (this.long && !this.longer) this.longer = new Shot(this.s, largeRoofs.file, this.tell);
        const f = floor(this.arena, this.px);
        if (this.floor || !this.fine.ready || (this.preload && !this.preload.readyOnGpu?.(f.url) && now - this.up < LAST * 2)) return;
        this.floor = new Shot(this.s, f, this.tell);
        if (this.floor.ready) this.tell();
        return;
      }
      this.up ??= now;
      if (this.preload && !this.preload.readyOnGpu?.(large.file.url) && now - this.up < LAST) return;
      this.fine = this.s && this.s.kind === 'gpu' && this.link > 0 && pagesRead() ? new Shot(this.s, large.file, this.tell) : null;
      if (this.fine && this.fine.ready) this.tell();
    }
    /* one painting of the park is enough: the small one leaves a moment after the large one came, when nothing drawn shows it any
       more, and is asked for again should the large one be lost (a graphics context that had to be made anew) */
    one(now) {
      if (!this.floor.ready) { this.lie = 0; if (!this.ground) this.ground = new Shot(this.s, ground(this.arena), this.tell); return; }
      if (!this.ground) return;
      if (!this.lie) this.lie = now + 1000;
      else if (now > this.lie) { const { url } = this.ground.file; this.ground.drop(); this.ground = null; this.preload?.releaseGpu?.(url); }
    }
    /* fighter k asked for, h px high on the glass */
    figure(k, h, back) {
      const figs = this.figs[back ? 1 : 0];
      let f = figs.get(k);
      if (!f) {
        /* A fighter enters at a fraction of its height. Its larger sheet may already be on this match's GPU. */
        const high = this.preload && this.preload.readyOnGpu && figureFile(k, 1, back);
        const large = high && this.preload.readyOnGpu(high.url) ? new Shot(this.s, high, this.tell) : null;
        figs.set(k, (f = { small: null, large }));
      }
      if (f.large && f.large.ready && !f.small) return f;
      const large = sizeFor(h) === 1 && this.link > 0 && this.s && this.s.kind === 'gpu', now = large && (this.link === 2 || WARMED.has(figureFile(k, 1, back).url));
      if (!f.small && (!now || (back && this.preload?.leads?.has('b/' + k)) || f.large?.h?.failed)) f.small = new Shot(this.s, figureFile(k, 0, back), this.tell);
      if (large && !f.large && (now || (f.small && f.small.ready))) f.large = new Shot(this.s, figureFile(k, 1, back), this.tell);
      if (f.small && f.large && f.large.ready) { this.preload?.releaseGpu?.(f.small.file.url); f.small.drop(); f.small = null; this.turn++; }
      return f;
    }
    /* fighter k's own drawings are here, in either size (until then a small stand-in of everybody is drawn) */
    has(k, back, px) {
      /* A reconnect can start on the release drawing. Look up a ready sheet before placing its first shot. */
      const f = this.figs[back ? 1 : 0].get(k) || (px > 0 && this.figure(k, px, back));
      return !!(f && (f.large?.ready || f.small?.ready));
    }
    /* draws fighter k's i-th drawing with its feet at 0, 0 and a height of h, whatever the context's own units */
    draw(c, k, i, h, px, back) {
      const r = rows(k, back);
      if (!r) return false;
      const n = i < r.length ? i : 0, f = this.figure(k, px, back);
      const large = f.large && f.large.at(n), o = large || (f.small && f.small.at(n));
      if (o) {
        const q = r[n], s = h / STAND;
        // A local reflection keeps the feet planted. The lane direction still applies to the
        // whole performer. The front Vendor's pivot is also the centre of its face mask.
        const pivot = k === VENDOR && n === CLIP.hit[0] ? (back ? 16.5 : -24)
          : back && k === 'hype-dragon' && n === 7 ? -2.5 : reflection(k, back, n) ? q[2] + q[0] / 2 : 0;
        if (pivot) { c.save(); c.translate(2 * pivot * s, 0); c.scale(-1, 1); }
        if (k === VENDOR && n >= 2 && n <= 8 && !c.mark) {
          const sheet = large ? f.large : f.small;
          balloon(c, back, n, sheet, r[0], s);
          sheet.at(n); // Shot.at reuses the same rectangle.
        }
        c.drawImage(o.src, o.x, o.y, o.w, o.h, q[2] * s, q[3] * s, q[0] * s, q[1] * s);
        if (pivot) c.restore();
        return true;
      }
      const t = (back ? smallBack : small).at[k], p = t && (back ? this.smallBack : this.small).at(t[0]);
      if (!p) return false;
      const s = h / P.small.h;
      c.drawImage(p.src, p.x, p.y, p.w, p.h, t[1] * s, t[2] * s, t[3] * s, t[4] * s);
      return true;
    }
    /* a piece of the paint sheet with its foot at x, y; k: CSS px to one of the board's units. wide, flat: stretched */
    paint(c, name, x, y, k, wide = 1, flat = 1) {
      let t = this.fine && this.px > PX && large.at[name], p = t && this.fine.at(t[0]), s = k / G.large.px;
      if (!p) { t = sheet.at[name]; s = k / PX; p = t && this.sheet.at(t[0]); }
      if (t && !p && this.open) { const q = opening.at[name] || opening.at[name.slice(0, 7) + '0']; p = q && this.open.at(q[0]); }
      if (t && !p && this.soft) { const q = soft.at[name] || soft.at[name.slice(0, 7) + '0']; p = q && this.soft[1].at(q[0]); } // (tent/1/7: a clean one stands for it)
      if (p) c.drawImage(p.src, p.x, p.y, p.w, p.h, x + t[1] * s * wide, y + t[2] * s * flat, t[3] * s * wide, t[4] * s * flat);
      return !!p;
    }
    /* somebody's own colour on the floor under it, w wide */
    puddle(c, v, x, y, w, alpha) { const name = piece('pool', v), k = w / (sheet.at[name][3] / PX); c.globalAlpha = alpha; this.paint(c, name, x, y + 1.5 * k, k, 1, 0.62); c.globalAlpha = 1; }
    /* how far such a puddle reaches from x, y, for one w = 1: left, up, right, down, in either colour and from either sheet */
    get reach() {
      if (POOL[2]) return POOL;
      for (const v of [0, 1]) for (const [at, px] of [[sheet.at, PX], [large.at, G.large.px]]) {
        const name = piece('pool', v), t = at[name], u = sheet.at[name][3] / PX; if (!t) continue;
        POOL[0] = Math.min(POOL[0], t[1] / px / u); POOL[1] = Math.min(POOL[1], (1.5 + 0.62 * t[2] / px) / u); POOL[2] = Math.max(POOL[2], (t[1] + t[3]) / px / u); POOL[3] = Math.max(POOL[3], (1.5 + 0.62 * (t[2] + t[4]) / px) / u);
      }
      return POOL;
    }
    /* paint in the air, its head at x, y, flying towards `a` (the picture flies up) */
    shot(c, v, x, y, a, k, wide, tall) { c.save(); c.translate(x, y); c.rotate(a + (v ? -Math.PI / 2 : Math.PI / 2)); this.paint(c, piece('shot', v), 0, 0, k, wide, tall); c.restore(); }
    /* a piece of paint in a paw, on a scoop or in the air, w wide, its middle at x, y */
    lump(c, kind, v, x, y, w, turn = 0, wide = 1, tall = 1) {
      const name = piece(kind, v), k = (w * PX) / sheet.at[name][3]; c.save(); c.translate(x, y); if (turn) c.rotate(turn); this.paint(c, name, 0, 0, k, wide, tall); c.restore();
    }
    splat(c, v, n, x, y, k) { this.paint(c, SPLATS[v][n], x, y, k); }
    /* a won stage's pictures are asked for as soon as a tent has lost a third of its health */
    ahead() { return this.long || (this.long = new Shot(this.s, roofs.file, this.tell)); }
    /* a strip over a whole stage, from y0 on `tall` px high, its share p from the top or from the bottom; x0 to x1: which part of its
       width (0 to 1). runs: it runs down with its own dripping end in front, else it is laid open where it lies, its edge a bow */
    roll(c, name, cx, y0, tall, k, p, top, x0, x1, runs) {
      const t = roofs.at[name], big = this.px > PX && largeRoofs.at[name], o = t && p > 0 && ((big && this.longer && this.longer.at(big[0])) || this.ahead().at(t[0]));
      if (!o) return p <= 0;
      const w = (t[3] / PX) * k, x = cx + (t[1] / PX) * k, H = t[4], sx = o.w / t[3], sy = o.h / H;
      const put = (a, b, y, h, l, r) => { if (b > a && h > 0) c.drawImage(o.src, o.x + l * o.w, o.y + a * sy, (r - l) * o.w, (b - a) * sy, x + l * w, y, (r - l) * w, h); };
      if (runs) { const n = H * p, h = tall * p; if (top) put(H - n, H, y0, h, x0, x1); else put(0, n, y0 + tall - h, h, x0, x1); return true; }
      /* where a row of the picture lies on the glass: the firm parts keep their shape as far as there is room for it */
      const r = tall / ((H / PX) * k), firm = Math.sqrt(r), stiff = FIRM.reduce((n, q) => n + q[1] - q[0], 0), soft = (H * r - stiff * firm) / (H - stiff), f = tall / (H * r), parts = [];
      let y = 0, at = 0;
      const part = (b, s) => { if (b > at) { parts.push([at, b, y * f, s * f]); y += (b - at) * s; at = b; } };
      for (const [a, b] of FIRM) { part(a, soft); part(b, firm); }
      part(H, soft);
      const n = p < 1 ? 12 : 1, bow = (9 * k) / tall;
      for (let i = 0; i < n; i++) {
        const l = x0 + ((x1 - x0) * i) / n, e = x0 + ((x1 - x0) * (i + 1)) / n, q = p < 1 ? clamp(p * (1 + bow) - bow * (l + e - 1) ** 2) : 1, from = top ? 0 : (1 - q) * tall, to = top ? q * tall : tall;
        for (const [a, b, y1, s] of parts) { const a0 = Math.max(a, a + (from - y1) / s), b0 = Math.min(b, a + (to - y1) / s); put(a0, b0, y0 + y1 + (a0 - a) * s, (b0 - a0) * s, l, e); }
      }
    }
    drop() { for (const s of [this.small, this.smallBack, this.open, this.sheet, this.fine, this.ground, this.floor, this.long, this.longer, ...(this.soft || [])]) if (s) s.drop(); this.soft = this.open = this.fine = this.floor = this.longer = null; for (const side of this.figs) { for (const f of side.values()) { if (f.small) f.small.drop(); if (f.large) f.large.drop(); } side.clear(); } }
  }

  /* the width of a board in this window, and the size one of its fighters will be read in there (it stands about 80 of the board's
     units high while there are few). `sure`: the large one at once, else a link nobody knows gets the small one first (Shelf.figure) */
  /* The window's size, asked for once and again after it has changed. Chrome on a phone lays the whole page out before it
     answers innerWidth or innerHeight, and every figure of a deck asks here: a layout of its own in the task of the tap on
     Find Rival, and another as the match's screen goes up (1 Jan 2027: 13 to 46 ms each on a processor four times slower) */
  let seen = null; const hears = typeof globalThis.addEventListener === 'function'; if (hears) globalThis.addEventListener('resize', () => { seen = null; });
  const windowSize = R.windowSize = () => (hears && seen) || (seen = { w: globalThis.innerWidth || 390, h: globalThis.innerHeight || 844 });
  const boardWide = () => { const s = windowSize(); return Math.min(s.w, s.h * 0.62); };
  const ratio = () => Math.min(3, globalThis.devicePixelRatio || 1);
  const widest = () => (boardWide() / 390) * ratio(); // how many px a unit of the board has here at most
  function sizeOf(q, sure) {
    const l = link();
    if (!l || canvasOnly() || !gpu() || !sizeFor(((80 * boardWide()) / 390) * ratio())) return 0;
    return sure || l === 2 || WARMED.has(figureFile(q.key, 1, q.back).url) ? 1 : 0;
  }
  /* the large tents and park, where this window's board will draw them (Shelf.finer) */
  const finely = (f) => (link() && !canvasOnly() && gpu() && widest() > FINE && pagesRead() ? f : []);
  /* everybody who may come from these cards, each figure once: the viewer's own from behind */
  function cast(ids, back) {
    const out = new Map();
    for (const id of ids) for (const q of figures(id)) if (!out.has(q.key) && table(q.key, back)) out.set(q.key, { key: q.key, back: !!back });
    return [...out.values()];
  }
  const common = (arena) => [ground(arena), sheet.file, small.file, smallBack.file];
  /* the effects' pictures: the one with every loose piece, and the painted clips these cards can show (fx-draw.js) */
  const effects = (ids, pieces) => (R.FxDraw ? (pieces ? [R.FxDraw.file] : []).concat(R.FxDraw.files(ids)) : []);
  /* whether this phone's graphics read the compressed pages: true, false, or null while nobody can say. A renderer still
     starting has its graphics long before it can draw, and they know */
  function pagesRead() {
    try { const g = gpu(), s = g && g.Stage && g.Stage.page(), gl = s && !s.fallen && s.gl; if (gl && !gl.isContextLost()) return !!gl.getExtension('WEBGL_compressed_texture_astc'); } catch (_) { /* the look below */ }
    try { const look = globalThis.HypeRivalsGpu && HypeRivalsGpu.look(); return look && look.tc ? look.tc.includes('astc') : null; } catch (_) { return null; }
  }

  /* Which version of the pictures this phone draws is known once the renderer's module has looked at it. Read before that,
     a sheet with compressed pages comes twice: as the picture nobody draws, then as the pages. Waits `ms` for it */
  const told = () => canvasOnly() || !!renderer() || (!!gpu() && pagesRead() !== null);
  /* (on a slow line the module itself takes longer than that: while it is on its way it is waited for, up to four times as long) */
  const coming = () => { try { return !!(R.app.rendererComing && R.app.rendererComing()); } catch (_) { return false; } };
  async function look(ms, over) { for (const t0 = Date.now(); !told() && !over() && Date.now() - t0 < (coming() ? ms * 4 : ms);) await new Promise((yes) => setTimeout(yes, 50)); }

  /* THE LOBBY READS AHEAD: the files the next match's board will ask for, one at a time and at low priority into the browser's
     cache; nothing is decoded or held. cards: the player's own deck, more: who else may come, turn(): waited for before every
     file. A file read once is not read again; done never rejects, stop() lets go at once. */
  const WARMED = new Set();
  function warm({ arena, cards: mine = [], more = [], turn } = {}) {
    let gone = false, letGo = null;
    const files = () => softly(arena).concat(common(arena), [...cast(mine, true), ...cast(more)].map((q) => figureFile(q.key, sizeOf(q, true), q.back)), roofs.file, effects(mine, true), finely([large.file, floor(arena), largeRoofs.file]));
    async function one(f) {
      const g = gpu(), up = renderer(), astc = pagesRead();
      if (g && !canvasOnly() && (up || astc !== null)) {
        const job = g.MatchRenderer.prefetch([{ url: f.url, ...asked(f) }], { astc, alongside: true });
        letGo = () => job.stop();
        const r = await job.done;
        // A failed download still counts as a visited entry. Only successes can seed the next walk.
        return !r.stopped && !r.left && r.fetched === r.asked;
      }
      const cut = typeof AbortController === 'function' ? new AbortController() : null;
      letGo = () => cut && cut.abort();
      await picture(f.url, 'ahead', { priority: 'low', signal: cut ? cut.signal : undefined });
      return true;
    }
    /* The renderer decides which compressed pages this phone can use. Start its wait alongside
       the small pictures the board needs in either case, and choose the fighter sizes afterwards. */
    const known = async () => { for (let i = 0; i < 60 && !gone && !told(); i++) await new Promise((yes) => setTimeout(yes, 500)); return !wanted() || !!gpu(); };
    async function walk(list) {
      let n = 0;
      for (const f of list) {
        if (gone) break;
        if (WARMED.has(f.url)) continue;
        try {
          if (turn) await turn();
          if (gone) break;
          if (await one(f)) { WARMED.add(f.url); n++; }
        } catch (_) { /* the match asks for it itself */ }
        letGo = null;
      }
      return n;
    }
    const done = Promise.resolve().then(async () => {
      if (gone) return 0;
      const ready = known();
      const early = told() ? 0 : await walk(softly(arena).concat(small.file, smallBack.file));
      if (gone || !await ready) return early;
      return early + await walk(files());
    });
    return { done, stop() { gone = true; if (letGo) try { letGo(); } catch (_) { /* it has ended */ } } };
  }

  /* reads a match's pictures before its board stands. On the match renderer they wait in graphics memory where there is
     room (hold), else in the browser's cache; a page still starting its renderer reads the files the renderer will ask for */
  const LOOK_MS = 3000, READ_MS = 20000, ASK_MS = 700, CRAWL_MS = 9000, OPEN_MS = 3000, LEAD_MS = 2200;
  /* `more` left out (null): the rival is not known yet, as while a match is searched for. Everything else is read, the won stage's
     tent too, and `foes(ids)` says later who comes */
  function need({ arena, cards: mine = [], more = [], lead = [], demo = false, falls = false }) {
    const held = [], jobs = new Set(), waiting = new Set();
    let gone = false;
    function stop() {
      gone = true;
      for (const finish of waiting) finish(false);
      for (const h of held) h.release();
      for (const j of jobs) if (j.stop) j.stop();
      held.length = 0; jobs.clear();
    }
    /* A picture that does not come never holds the ones behind it in the line (28 Dec 2026: one lost sheet of the crowd kept a
       whole deck from being read): it is given up after its second failure or after READ_MS, and comes when it can */
    // Readiness wakes the next batch immediately. The timer still handles failures, retries and missed callbacks.
    const settled = (has, lost, listen) => new Promise((yes) => {
      const t0 = performance.now();
      let timer;
      const finish = ok => { if (waiting.delete(finish)) { clearTimeout(timer); yes(ok); } };
      const look = () => {
        if (!waiting.has(finish)) return;
        if (has()) finish(true);
        else if (gone || lost() || performance.now() - t0 > READ_MS) finish(false);
        else timer = setTimeout(look, 200);
      };
      waiting.add(finish); listen(finish);
      if (has) look();
      else timer = setTimeout(() => finish(false), READ_MS);
    });
    const download = (job) => {
      jobs.add(job);
      return settled(null, null, finish => {
        const done = ok => { jobs.delete(job); finish(ok); };
        job.done.then(() => done(true), () => done(false));
      });
    };
    const own = cast(mine, true), open = !more, theirs = more || [];
    let foes = null; const known = open ? new Promise((yes) => { foes = (ids) => { theirs.push(...ids || []); yes(); }; }) : null;
    const base = common(arena), fileOf = (q) => figureFile(q.key, sizeOf(q), q.back);
    const plainFiles = (files) => Promise.all(files.map((f) => {
      const e = image(f.url);
      return settled(() => !!e.img, () => e.tries > 1, finish => {
        const tell = () => finish(true);
        e.tell.add(tell); held.push({ url: f.url, file: f, release: () => { finish(false); drop(e, tell); } });
      });
    }));
    /* A card replay always draws on a plain canvas. Keep exactly the WebPs that canvas uses, including both casts
       and the effect clips. Asking for a match here used to pin a second set of compressed pictures on the GPU. */
    if (demo) {
      const actors = [...own, ...cast(theirs)].map((q) => figureFile(q.key, 0, q.back));
      return { ready: plainFiles([...base, ...(falls ? [roofs.file] : []), ...actors, ...effects([...mine, ...theirs], true)]), stop };
    }
    const firstLook = lead.length && opensIn(arena) ? [] : softly(arena); // (Shelf, `bare`)
    for (const f of firstLook) { const e = image(f.url), tell = () => {}; e.tell.add(tell); held.push({ url: f.url, release: () => drop(e, tell) }); }
    /* here: only the files, into the browser's cache; not up in the graphics yet */
    function read(files, here, to) {
      if (gone || !files.length) return Promise.resolve(false);
      const g = to || renderer();
      if (g && !here) return Promise.all(files.map((f) => {
        let h = null, on = false, wake, tries = 0, at = 0;
        const ask = () => { try { h = g.MatchRenderer.hold(f.url, { ...asked(f), ready: () => { on = true; wake?.(true); } }); } catch (_) { h = null; } };
        ask();
        if (!h) return download(g.MatchRenderer.prefetch([{ url: f.url, ...asked(f) }], { alongside: true }));
        held.push({ url: f.url, gpu: () => h && h.ready, release: () => { if (h) h.release(); h = null; } });
        return settled(() => on || !!(h && h.ready), () => {
          if (!h) return true;
          if (!h.failed) return false;
          if (tries > 0 && !at) return true;
          if (!at) { at = performance.now() + 700; tries++; } else if (performance.now() > at) { at = 0; h.release(); ask(); }
          return false;
        }, finish => { wake = finish; });
      }));
      const G = gpu(), astc = pagesRead();
      if (g || (G && !canvasOnly() && astc !== null)) {
        return download(G.MatchRenderer.prefetch(files.map((f) => ({ url: f.url, ...asked(f) })), { astc, alongside: true }));
      }
      return plainFiles(files);
    }
    /* One part of the line: `up` when its pictures are here (on the graphics, where the renderer draws), `next` when the part
       behind it may be asked for. What the lobby has read (warm) takes nobody's place on the line, so the next part goes at
       once and the graphics take them up one behind the other, in this order: waited for one by one they were not done when
       a search of two seconds was. But it goes in a task of its own: all of them in one held the page for 90 to 105 ms on a
       processor four times slower, half a second after the tap on Find Rival (1 Jan 2027). A first lesson's go on at once */
    const task = () => lead.length ? null : new Promise((go) => { const way = new MessageChannel(); way.port1.onmessage = () => { way.port1.close(); go(); }; way.port2.postMessage(0); });
    function part(before, list, here) {
      let go; const next = new Promise((yes) => { go = yes; });
      const up = before.then(task).then(() => { const files = typeof list === 'function' ? list() : list, done = read(files, typeof here === 'function' ? here() : here); if (files.every((f) => WARMED.has(f.url))) go(); return done; });
      up.then(go, go);
      return { up, next };
    }
    /* the sheets with pages (the tents) wait a moment for that word, the others come at once. A match's board can stand on the small
       park and tents, but nothing stands in for a fighter: everybody's small pictures are first in the line then */
    const here = lead.length > 0, opens = here && opensIn(arena), crowd = [small.file, smallBack.file], paged = opens ? [opening.file] : base.filter((f) => f.o.pages), plain = base.filter((f) => !f.o.pages && !crowd.includes(f));
    const all = part(Promise.resolve(), here ? [] : crowd), seen = part(all.next, plain, here), version = all.next.then(() => told() || look(LOOK_MS, () => gone)), stand = part(version, paged, here), first = Promise.all([seen.up, stand.up]);
    /* Of a board that opens on one fighter the lists of the compressed pages (1 KB each) are asked for at once: each was its own way
       there and back with nothing else on the line, half a second on a phone's (31 Dec 2026). The renderer finds them in the browser's cache */
    if (here && !canvasOnly() && pagesRead() !== false) for (const url of new Set([...paged, ...cast(lead, true).map((q) => figureFile(q.key, 0, true))].map((f) => f.o.pages.manifest))) fetch(url, { credentials: 'same-origin' }).catch(() => {});
    let raw = here || !renderer(); // read into the browser's cache only: the renderer takes them when it can (up)
    /* `lead`: whom a board waits for before it opens; it waits for their files alone, the arena's painting covers it until
       they are up in the graphics (screen.js, cover). They come in the small size, so that a slow line is soon done with
       them (a quarter of a second, not four of them for the whole deck), then what their landing is made of, then
       everybody in the size to be drawn. Without them the player's own fighters come before the effects */
    const firstCast = cast(lead, true), leads = new Set(firstCast.map((q) => 'b/' + q.key));
    const front = firstCast.map((q) => figureFile(q.key, 0, true)), loose = R.FxDraw ? [R.FxDraw.file] : [];
    // Let the stage answer during the opening reads before choosing fighter sizes.
    let mates, since = 0, crawl = false, late = false, leadless = false;
    /* That one fighter is nowhere on the board as it opens, and the first drag takes a second. So on a line that brought the park and
       the tents (290 KB) within LEAD_MS, 1 Mbit/s, the board opens on those, and the fighter (80 KB) is on the line alone behind them:
       half a second at most, while the board comes up. On a slower one the board waits for that fighter as well */
    const begun = version.then(() => { since = performance.now(); });
    const fast = opens ? Promise.race([first.then(() => true), begun.then(() => new Promise((go) => setTimeout(go, LEAD_MS, false)))]).then((ok) => (leadless = ok)) : null;
    const team = () => (mates = own.map(fileOf)), head = part(here ? opens ? fast : version : Promise.all([seen.next, stand.next]), front, here);
    const alone = first.then(() => head.up).then((ok) => { const ms = performance.now() - since; crawl = here && !leadless && ms > CRAWL_MS; late = !leadless && ms > OPEN_MS; return ok; });
    const whole = alone.then((ok) => (crawl ? stands.up : late && tents ? tents.up : alone).then(() => ok)), lit = opens ? fast.then((ok) => (ok ? first : whole)) : whole;
    lit.then(() => { opened = true; }); // (load)
    /* The sheet with the painted tents, behind a board that opens on the clean ones: the first paint flies three seconds after the
       board at the earliest. A line on which the park, those tents and the fighter (370 KB) took OPEN_MS, 1 Mbit/s, would bring it
       after that paint, and there the board waits for it, as every other board does */
    const pause = () => new Promise((go) => setTimeout(go, ASK_MS)), early = () => !renderer();
    const tents = opens ? part(alone.then(() => late ? null : pause()), [sheet.file], early) : null;
    /* Such a board opens on one fighter alone, and that one is here in its own size: everybody's small pictures (290 KB, a second
       and a half of a slow line) stand in for whoever comes next, so they are right behind it and nobody waits for them on Start.
       A moment stays free before them: the match itself is asked for then (1 KB), and its answer would wait behind them. The
       player's own side goes first: asked together the two share the line, and the second card played stood there unseen. The
       board has asked for them itself by now, so they are waited for on its renderer: a prefetch of them is over at once.
       A line on which that one fighter and the tents (410 KB, asked for together: one way there and back less, 31 Dec 2026) took
       CRAWL_MS, about half a megabit (7.4 s at 0.7 Mbit/s and 11.4 s at 0.45, the painting on the line with them), brings the
       small ones too late for whoever is played next: there the board waits for them, as every other board does */
    const backs = here ? part(tents ? tents.next : alone.then(() => crawl ? null : pause()), [smallBack.file], early) : head;
    const stands = here ? part(backs.next, [small.file], early) : head;
    const third = part(stands.next, front.length ? loose : team), fourth = part(third.next, front.length ? team : loose), ready = Promise.all([first, head.up, tents && tents.up, stands.up, third.up, fourth.up]).then(() => fourth.up);
    /* the small pictures of whom the board opened with: the large ones have followed them (a board that still draws one holds it itself) */
    const lift = () => { const small = new Set(front.map((f) => f.url)); for (const f of mates) small.delete(f.url); for (let i = held.length; i--;) if (small.has(held[i].url)) held.splice(i, 1)[0].release(); };
    ready.then((ok) => { if (front.length && ok && !gone) setTimeout(lift, 2000); }, () => {});
    const rivals = () => cast(theirs).map(fileOf), tent = [roofs.file], hits = part(fourth.next, () => effects(mine)).next;
    const rest = part((open ? part(part(hits, tent).next.then(() => known), rivals) : part(part(hits, rivals).next, tent)).next, () => effects(theirs).filter((f) => !effects(mine).includes(f)));
    part(part(part(rest.next, () => finely([large.file])).next, () => finely([floor(arena)])).next, () => finely([largeRoofs.file]), true); // (the long one only into the browser's cache: a stage is won late or never)
    /* the pictures a board opens on, sent up to the renderer that has come meanwhile: its first frame has them all then,
       and is not a dark park with a hand in front of it. Answers when they are up. A board that opens on one fighter sends them
       while the stage is still starting (taker), and again to the stage of a start that had to begin anew */
    let sent = null, store = null;
    const up = () => {
      const g = here ? taker() : renderer(), at = here && g ? g.Stage.page().textures : null;
      if (gone || !g || !raw && (!here || at === store)) return sent || lit;
      if (!raw) for (let i = held.length; i--;) if (held[i].gpu && !held[i].gpu()) held.splice(i, 1)[0].release();
      raw = false; store = at;
      if (here) for (const [part, f] of [[backs, smallBack.file], [stands, small.file], ...(tents ? [[tents, sheet.file]] : [])]) part.up.then(() => { if (!held.some((h) => h.gpu && h.url === f.url)) read([f], false, g); });
      return sent = Promise.all([seen.up.then(() => read(plain, false, g)), stand.up.then(() => read(paged, false, g)), lit.then(() => { const lead = head.up.then(() => read(front, false, g)); return leadless ? null : lead; })]);
    };
    if (here) seen.up.then(up, () => {});
    /* The board's own handle keeps a fighter on the GPU. A small sheet which it has outgrown can leave the
       preload as well. Leave lookups and releases scoped to this match, even while a result overlaps the next one. */
    const readyOnGpu = (url) => held.some((p) => p.url === url && p.gpu && p.gpu());
    const releaseGpu = (url) => { for (let i = held.length; i--;) if (held[i].url === url && held[i].gpu) held.splice(i, 1)[0].release(); };
    // The shelf now owns the park and crowd. Retaining the preload's Canvas copies keeps them alive even after promotion.
    const releaseBase = () => {
      const done = () => {
        const urls = new Set([...firstLook, ...base, ...paged].map(f => f.url));
        for (let i = held.length; i--;) if (!held[i].gpu && urls.has(held[i].url)) held.splice(i, 1)[0].release();
      };
      first.then(done, done);
    };
    /* The board draws on the graphics: what was read for a plain canvas goes up there, one sheet behind the other in the order it
       was asked for, and leaves the page's memory with that. A phone whose renderer came late kept 40 MB of pictures that
       nobody drew any more until the match was over (the audit of 30 Dec 2026). */
    let rising = false;
    const rise = async () => {
      if (rising) return; rising = true;
      for (let p; !gone && renderer() && (p = held.find((h) => h.file));) {
        if (!held.some((h) => h.gpu && h.url === p.url)) await read([p.file]);
        const i = held.indexOf(p); if (i >= 0) held.splice(i, 1)[0].release();
      }
      rising = false;
    };
    return { first, lit, led: alone, tents: tents && tents.up, backs: here ? backs.up : null, stood: here ? stands.up : null, ready, up, foes, face: base[0].url, stop, leads, readyOnGpu, releaseGpu, releaseBase, rise };
  }
  const shelf = (surface, o) => new Shelf(surface, o);
  return { Shot, need, warm, ways, strike, strikeOf, throws, standThrow, face, figureFile, ground, floor, softly, cars, sheets: () => [sheet.file, roofs.file, large.file, largeRoofs.file, opening.file], figures, key, rows, react, reach, fit, shelf, renderer, wanted, gpu, CLIP, STAND };
})();

/* The board's small parts, painted once on one sheet and stamped from there: the level coin and the health bar under a fighter,
   the health of a tent, a folded group's number; and its words, each painted once. A new sheet for every size of the board. */
R.BoardKit = (function () {
  'use strict';
  const FONT = '"Baloo 2",system-ui,sans-serif', INK = '#1a1030';
  /* v = 0 the viewer (blue), 1 the rival (red): a bar's light, body and shade, the coin */
  const TINT = [
    { top: '#57c6ff', bar: '#3c9cff', low: '#2f63e6', coin: '#11307e' },
    { top: '#ff8d8f', bar: '#ff4a59', low: '#d81f38', coin: '#74234a' },
  ];
  const GOLD = [[0, '#fcedbd'], [0.5, '#f1d184'], [1, '#dda945']], BED = '#1c173c';
  const TONE = { no: '#ffffff' };
  const BAR = [0, 1, 2].map(i => ({ bed: 'bed' + i, lost: 'lost' + i, shield: 'shield' + i,
    fill: ['fill0' + i, 'fill1' + i], coin: ['coin0' + i, 'coin1' + i] }));
  const TENT_FILL = ['tentfill0', 'tentfill1'];
  /* a whole number as the game writes it in the player's language ("4,914", "4.914"), and every character it may need */
  const fmt = (n) => { try { return R.app.fmt(n); } catch (_) { return String(n); } };
  const glyphs = () => new Set(fmt(1234567890) + '-+');
  /* A font draws some signs as the page's language writes them: the Persian 4, 6 and 7, the Han of Japan. A canvas that does not
     stand in the page has no language, so it stands there, unseen, while words are measured or written on it (setting the
     language on the canvas alone helps in Chrome and not on an iPhone) */
  function inPage(canvas, write) {
    canvas.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
    canvas.setAttribute('aria-hidden', 'true'); document.documentElement.append(canvas);
    try { return write(canvas.getContext('2d')); } finally { canvas.remove(); canvas.removeAttribute('style'); }
  }

  /* Like the park board's rowRound: the first health bar must work even on a WebView without roundRect. */
  function rounded(q, x, y, w, h, r) {
    q.beginPath();
    if (typeof q.roundRect === 'function') { q.roundRect(x, y, w, h, r); return; }
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    q.moveTo(x + r, y);
    q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r);
    q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath();
  }

  class Kit {
    /* dens: device px to a css px; u: css px to one of the board's units */
    constructor(surface, dens, u) {
      this.s = surface; this.dens = dens; this.u = u; this.at = new Map(); this.tags = new Map(); this.canvas = null; this.num = {}; this.wide = new Map();
      const jobs = [], put = (name, w, h, paint) => jobs.push({ name, w, h, paint });
      const run = (q, h, cols) => { const g = q.createLinearGradient(0, 0, 0, h); for (const [o, c] of cols) g.addColorStop(o, c); return g; };
      const pill = (q, x, y, w, h, fill) => { q.fillStyle = fill; rounded(q, x, y, w, h, h / 2); q.fill(); };
      const body = (v) => [[0, TINT[v].top], [0.38, TINT[v].bar], [1, TINT[v].low]];
      /* a tent's bar, 85 x 15 units: a gold edge, a dark bed, the health that is left */
      const W = 85 * u, H = Math.max(15 * u, 13), edge = Math.max(0.75 * u, 0.7);
      this.tent = [W, H]; this.edge = edge;
      put('tentbed', W, H, (q) => { pill(q, 0, 0, W, H, run(q, H, GOLD)); pill(q, edge, edge, W - edge * 2, H - edge * 2, BED); });
      for (const v of [0, 1]) put(TENT_FILL[v], W - edge * 4, H - edge * 4, (q) => { const w = W - edge * 4, h = H - edge * 4; pill(q, 0, 0, w, h, run(q, h, body(v))); pill(q, h * 0.4, h * 0.14, w - h * 0.8, h * 0.2, 'rgba(255,255,255,.42)'); });
      const shield = () => [[0, '#fff6ca'], [0.44, '#ffcf46'], [1, '#ea8d20']];
      put('tentshield', W - edge * 4, H - edge * 4, (q) => { const w = W - edge * 4, h = H - edge * 4; pill(q, 0, 0, w, h, run(q, h, shield())); pill(q, h * 0.4, h * 0.14, w - h * 0.8, h * 0.2, 'rgba(255,255,255,.42)'); });
      put('tentlost', W - edge * 4, H - edge * 4, (q) => pill(q, 0, 0, W - edge * 4, H - edge * 4, '#f6e6c4'));
      /* the row under a fighter, painted for a wide, a middle and a narrow tile and drawn to the tile's own width */
      this.rows = [78, 52, 34].map((t) => t * u);
      this.dimensions = [];
      this.rows.forEach((w, i) => {
        const [D, bw, bh] = this.row(w), e = Math.max(D * 0.05, 0.6), bar = BAR[i];
        for (const v of [0, 1]) {
          put(bar.coin[v], D, D, (q) => {
            const r = D / 2;
            q.fillStyle = run(q, D, GOLD); q.beginPath(); q.arc(r, r, r, 0, 7); q.fill(); q.fillStyle = TINT[v].coin; q.beginPath(); q.arc(r, r, r - e, 0, 7); q.fill();
          });
          put(bar.fill[v], bw, bh, (q) => pill(q, 0, 0, bw, bh, run(q, bh, body(v))));
        }
        put(bar.bed, bw + e * 4, bh + e * 4, (q) => { pill(q, 0, 0, bw + e * 4, bh + e * 4, run(q, bh + e * 4, GOLD)); pill(q, e, e, bw + e * 2, bh + e * 2, BED); });
        put(bar.lost, bw, bh, (q) => pill(q, 0, 0, bw, bh, '#f6e6c4'));
        put(bar.shield, bw, bh, (q) => pill(q, 0, 0, bw, bh, run(q, bh, shield())));
      });
      put('shadow', 48, 20, (q) => {
        q.setTransform(q.getTransform().scale(1, 20 / 48));
        const g = q.createRadialGradient(24, 24, 2, 24, 24, 23); g.addColorStop(0, 'rgba(12,6,30,.55)'); g.addColorStop(0.55, 'rgba(12,6,30,.3)'); g.addColorStop(1, 'rgba(12,6,30,0)');
        q.fillStyle = g; q.fillRect(0, 0, 48, 48);
      });
      // numbers: one row of glyphs for each size
      const m = Kit.measure || (Kit.measure = document.createElement('canvas'));
      const sizes = { ride: Math.max(14 * u, 11), lv0: this.row(this.rows[0])[0] * 0.8, lv1: this.row(this.rows[2])[0] * 0.8 };
      const all = glyphs();
      for (const k of Object.keys(sizes)) {
        const s = sizes[k], cream = k !== 'ride';
        const adv = {};
        inPage(m, (q) => { q.font = `800 ${s}px ${FONT}`; for (const ch of all) adv[ch] = Math.max(q.measureText(ch).width, /\s/.test(ch) ? s * 0.22 : 0); }); // a narrow blank has hardly a width in this font
        const pad = s * 0.24, h = s * 1.34;
        this.num[k] = { s, adv, pad, h, runs: new Map() };
        for (const ch of all) put('n' + k + ch, adv[ch] + pad * 2, h, (q) => {
          q.font = `800 ${s}px ${FONT}`; q.textBaseline = 'middle'; q.textAlign = 'left'; q.lineJoin = 'round';
          if (!cream) { q.lineWidth = s * 0.17; q.strokeStyle = 'rgba(26,16,48,.9)'; q.strokeText(ch, pad, h * 0.54); }
          q.fillStyle = '#fffaf0'; q.fillText(ch, pad, h * 0.54);
        });
      }
      this.paint(jobs);
    }
    paint(jobs) {
      const d = this.dens, W = 1024;
      let x = 1, y = 1, shelf = 0;
      for (const j of jobs) {
        const w = Math.ceil(j.w * d) + 1, h = Math.ceil(j.h * d) + 1;
        if (x + w + 1 > W) { x = 1; y += shelf + 2; shelf = 0; }
        j.x = x; j.y = y; x += w + 2; shelf = Math.max(shelf, h);
        this.at.set(j.name, [j.x, j.y, j.w * d, j.h * d, j.w, j.h]);
      }
      this.canvas = this.s.offscreen(W, y + shelf + 2);
      inPage(this.canvas, (q) => { for (const j of jobs) { q.save(); q.setTransform(d, 0, 0, d, j.x, j.y); j.paint(q); q.restore(); } });
    }
    stamp(c, name, x, y, w, h) { const r = this.at.get(name); c.drawImage(this.canvas, r[0], r[1], r[2], r[3], x, y, w === undefined ? r[4] : w, h === undefined ? r[5] : h); }
    /* a bar's left part up to f (0 to 1), its whole length being w */
    part(c, name, x, y, f, w, h) {
      const r = this.at.get(name);
      if (f > 0) c.drawImage(this.canvas, r[0], r[1], r[2] * f, r[3], x, y, w * f, h);
    }
    /* the row under a tile w wide: the coin's size, the bar's inner length and height */
    row(w, out = []) {
      const D = this.coin(w), e = Math.max(D * 0.05, 0.6) * 2;
      out[0] = D; out[1] = w - D - e * 1.6; out[2] = Math.max(0.08 * w, 3); return out;
    }
    coin(w) { return Math.max(0.22 * w, 11); }
    /* a fighter's row with its left top at x, y: the level in its coin, then its health. f: what is left, g: what it was a moment ago,
       shield: the share of f that is a shield, the bar's golden end, spent before the health.
       b: where its pieces lie in the layer's list (drawBars), same: its place, size and level are those of the picture before, so its bed
       and its coin may stand as they are and only the health between them is drawn */
    unit(c, v, x, y, w, f, g, level, shield = 0, b = null, same = false) {
      const row = this.row(w, this.dimensions), D = row[0], bw = row[1], bh = row[2];
      const i = w > this.rows[1] ? 0 : w > this.rows[2] ? 1 : 2, bar = BAR[i], e = Math.max(D * 0.05, 0.6), x0 = x + D + e * 1.2, y0 = y + (D - bh) / 2;
      const a0 = c.drawn;
      if (!same || b.a0 !== a0 || !c.stand(b.bed)) this.stamp(c, bar.bed, x0 - e * 2, y0 - e * 2, bw + e * 4, bh + e * 4);
      const bed = c.drawn - a0, least = f > 0 ? Math.max(f, 0.05) : 0;
      if (g > least) this.part(c, bar.lost, x0, y0, Math.min(1, g), bw, bh);
      if (shield > 0) this.part(c, bar.shield, x0, y0, Math.min(1, least), bw, bh);
      if (least > shield) this.part(c, bar.fill[v], x0, y0, Math.min(1, least - shield), bw, bh);
      const a1 = c.drawn;
      if (!same || b.a1 !== a1 || !c.stand(b.end)) {
        this.stamp(c, bar.coin[v], x, y, D, D);
        const kind = i === 2 ? 'lv1' : 'lv0'; this.number(c, kind, level, x + D / 2, y + D / 2, (D * 0.8 * (level > 9 ? 0.84 : 1)) / this.num[kind].s);
      }
      if (b) { b.a0 = a0; b.bed = bed; b.a1 = a1; b.end = c.drawn - a1; }
    }
    /* f: what is left of the health, g: a moment ago; cover: what lies over the tent, the bar's golden end like a fighter's shield */
    tentBar(c, v, x, y, f, g, cover = 0, b = null, same = false) {
      const w = this.tent[0], h = this.tent[1], e = this.edge * 2, least = f > 0 ? Math.max(f, 0.04) : 0, a0 = c.drawn;
      if (!same || b.a0 !== a0 || !c.stand(b.bed)) this.stamp(c, 'tentbed', x, y);
      if (b) { b.a0 = a0; b.bed = c.drawn - a0; }
      if (cover > 0) { const all = 1 + cover; f /= all; this.part(c, 'tentshield', x + e, y + e, Math.min(1, f + cover / all), w - e * 2, h - e * 2); this.part(c, TENT_FILL[v], x + e, y + e, f, w - e * 2, h - e * 2); return; }
      if (g > least) this.part(c, 'tentlost', x + e, y + e, Math.min(1, g), w - e * 2, h - e * 2);
      this.part(c, TENT_FILL[v], x + e, y + e, Math.min(1, least), w - e * 2, h - e * 2);
    }
    /* how many stand in one tile, at its left top */
    count(c, n, x, y, w) { const t = this.tag('×' + fmt(n), Math.max(w * 0.27, 11), '#fff3d2', 'count'); c.drawImage(t.img, x - 1, y - 1, t.w, t.h); }
    /* the player's language, asked for once a picture and not for each of its numbers (drawBars): in another one they are written anew */
    hear() {
      const lang = R.app.activeLocale?.() || document.documentElement.lang; if (this.lang === lang) return false;
      this.lang = lang; for (const kind of Object.keys(this.num)) this.num[kind].runs.clear();
      return true;
    }
    number(c, kind, n, x, y, k = 1) {
      // Keep the glyphs and their unscaled widths on this sheet. The same number moves and changes size each frame.
      const q = this.num[kind];
      let run = q.runs.get(n);
      if (!run) {
        run = { text: fmt(n), width: 0, glyphs: [] };
        for (const ch of run.text) if (ch in q.adv) {
          run.width += q.adv[ch];
          run.glyphs.push({ r: this.at.get('n' + kind + ch), step: q.adv[ch] });
        }
        if (q.runs.size >= 32) q.runs.clear();
        q.runs.set(n, run);
      }
      if (kind === 'ride') this.said = run.text;
      let at = x - (run.width / 2 + q.pad) * k;
      const top = y - (q.h / 2) * k;
      for (let i = 0; i < run.glyphs.length; i++) {
        const glyph = run.glyphs[i], r = glyph.r;
        c.drawImage(this.canvas, r[0], r[1], r[2], r[3], at, top, r[4] * k, r[5] * k);
        at += glyph.step * k;
      }
      return run.width * k;
    }
    /* a word or a line of words: {img, w, h}. plate: on a dark plate with an edge of its own colour ('count': a small dark one) */
    tag(text, size, col, plate) {
      const k = text + '|' + size.toFixed(1) + '|' + col + (plate || '');
      let t = this.tags.get(k);
      if (t) { this.tags.delete(k); this.tags.set(k, t); return t; }
      if (this.tags.size > 90) for (const [o, e] of [...this.tags].slice(0, 30)) { this.tags.delete(o); this.s.release(e.img); }
      const lines = Array.isArray(text) ? text : [text], font = `800 ${size}px ${FONT}`, d = this.dens;
      const row = size * 1.14, w = Math.ceil(Math.max(...lines.map((l) => this.widthOf(l, size))) + size * (plate ? 1.1 : 0.7)), h = Math.ceil(row * lines.length + size * (plate ? 0.5 : 0.42));
      const img = this.s.offscreen(Math.ceil(w * d), Math.ceil(h * d));
      inPage(img, (q) => {
        q.scale(d, d); q.font = font; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; if (/^[^A-Za-z]*[\u0590-\u08ff]/.test(lines[0])) q.direction = 'rtl';
        if (plate === 'count') { q.fillStyle = 'rgba(16,24,66,.94)'; rounded(q, 0, 0, w, h, h * 0.3); q.fill(); } else if (plate) { rounded(q, 1, 1, w - 2, h - 2, Math.min(h / 2, size * 0.8) - 1); q.fillStyle = 'rgba(26,16,48,.94)'; q.fill(); q.strokeStyle = col; q.lineWidth = 1.6; q.stroke(); }
        lines.forEach((l, i) => {
          const y = h / 2 + (i - (lines.length - 1) / 2) * row + size * 0.05;
          if (!plate) { q.lineWidth = size * 0.26; q.strokeStyle = 'rgba(26,16,48,.92)'; q.strokeText(l, w / 2, y); }
          q.fillStyle = col; q.fillText(l, w / 2, y);
        });
      });
      t = { img, w, h };
      this.tags.set(k, t);
      return t;
    }
    /* asked for in every picture while a card is held: each line measured once */
    widthOf(text, size) {
      const k = size.toFixed(2) + '|' + text;
      let w = this.wide.get(k);
      if (w === undefined) {
        if (this.wide.size > 200) this.wide.clear();
        this.wide.set(k, (w = inPage(Kit.measure, (q) => { q.font = `800 ${size}px ${FONT}`; return q.measureText(text).width; })));
      }
      return w;
    }
    drop() { for (const e of this.tags.values()) this.s.release(e.img); this.tags.clear(); if (this.canvas) this.s.release(this.canvas); this.canvas = null; }
  }
  return { Kit, TINT, TONE, INK, FONT, inPage };
})();

/* The ride match's board: the park, three stages with a tent at each end, the fighters between them, their health, the paint they
   throw, and what a held card would do. It draws what R.Model says and changes nothing in the match.
     create({ host, model, arena, me, quality, surface, demo, stages })
       -> { layout(box), frame(view, now), record(run), present(period), stageAt, fighterAt, spot, marks, figure, layer, ... }
   The look is the owner's hand-off "Paint the Park" of 27 December 2026, made on 390 x 844: every length inside is in its
   units (u CSS px each), heights from the line in the middle of the stages. The viewer's team stands below, seen from behind.
   Every throw, entrance and hit is worked out from the match's own time, so a late or a corrected answer of the server
   never makes anybody jump: a figure is drawn from where it stands, and it walks to where it should be. */
R.Board = (function () {
  'use strict';
  const { Art, BoardKit } = R, { Kit, TONE } = BoardKit;
  /* the hand-off's own screen: the stages' middles, their width, a tent's height, the bar under it */
  const PARK_W = 390, PARK_H = 844, PARK_MID = 386, CX = [56, 195, 334], LANE = 112, TENT = 55, TENT_W = 72.5, BAR = 15, ENDS = 141;
  const LEAST = 118, MOST = 340; // how high a side's half may be, in units
  /* A throw: its drawings start WIND before the paint leaves the hand (the 4th drawing), and the paint is FLY on its way, so that it
     lands in the very moment in which the rules count the hit. Nobody hits before a second after its landing: WIND + FLY fit in */
  const FR = 1000 / 12, WIND = 250, FLY = 420, SPLAT = 210;
  /* paint has hit somebody: two drawings' time (8 a second) in its silly pose, unless it is throwing itself: so long, until its paint
     is gone and it is only coming back */
  const HURT_MS = 250, BUSY = 500;
  /* A tent's throw (the rules' `tent` entry): it ducks PUFF before its paint leaves it, and that paint is as long on its way as anybody's. A crowd is thinned out: at most TOSS lumps
     leave one tent at a time (half as many on a phone that has trouble) and at most DOTS of whom it hits are marked, evenly along the line; fighters who share a tile count once */
  const PUFF = 170, TOSS = 6, DOT = 240, DOTS = 12, TURN = 160;
  const RISE = 500, KO_MS = 680, KEEP_MS = 1500, MOVE_MS = 480, TURN_MS = 560;
  const THERE = 1e-5; // points from its place: a fighter that near stands there
  const PACE = 0.6; // the fastest anybody walks, units a millisecond: from its tent to the farthest place before its first paint leaves
  /* a stage is won: the floor and long tent roll out from the winner's end */
  const FLOOR_MS = 580, ROOF_AT = 155, ROOF_MS = 730;
  const LAYERS = ['ground', 'rides', 'fx-under', 'pk-fig', 'fx-over', 'bars', 'fx-top', 'held'];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const outC = (t) => 1 - (1 - t) ** 3, inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  /* ---- the places: the live game's own grid (rivals.js, packSquares to planActTiles), on a half of W x H px.
     Everybody of one side stands in tiles of one size, in rows from the middle of the stage back to its own tent, and the tiles grow smaller as more come. A tile is
     never under 28 px: before that, fighters of the same card share one, with their number on it. */
  const FLOOR = 28, ROOM = 0.7, TALL = 1.3;
  function pack(n, w, h, gap) {
    const all = [];
    for (let c = 1; c <= n; c++) { const rows = Math.ceil(n / c); all.push({ cols: c, size: Math.max(0, Math.min((w - (c - 1) * gap) / c, (h - (rows - 1) * gap) / rows)) }); }
    const good = all.filter((o) => o.size >= FLOOR), list = good.length ? good : all, most = Math.max(...list.map((o) => o.size));
    return list.find((o) => o.size >= most * 0.92) || list[0];
  }
  function gridSteps(w, u) {
    const x = 6.08 * u, y = 5.44 * u, wide = clamp(Math.round((w - 2 * x) * 0.06), 2, 6), out = [{ x, y, gap: wide }];
    for (let gap = wide; gap >= 2; gap--) out.push({ x: x * 0.4, y: y * 0.4, gap });
    out.push({ x: Math.min(x, 1), y: Math.min(y, 1), gap: 2 });
    return out;
  }
  function gridFit(n, w, h, s) {
    const W = w - 2 * s.x, H = h - 2 * s.y;
    if (W < 4 || H < 4) return null;
    const p = pack(n, W, H, s.gap), size = Math.min(p.size, W * ROOM), rows = Math.ceil(n / p.cols);
    return { cols: p.cols, rows, raw: p.size, w: size, h: Math.max(size, Math.min(size * TALL, (H - (rows - 1) * s.gap) / rows)), gap: s.gap };
  }
  function gridLayout(n, w, h, u) {
    let best = null;
    for (const s of gridSteps(w, u)) { const f = gridFit(n, w, h, s); if (!f) continue; if (f.w >= FLOOR) return f; if (!best || f.w > best.w) best = f; }
    return best;
  }
  function capacity(most, w, h, u) {
    const s = gridSteps(w, u).pop();
    let n = 0;
    while (n < most) { const f = gridFit(n + 1, w, h, s); if (!f || f.raw < FLOOR) break; n++; }
    return n;
  }
  /* list: [{ card, alone }] -> the tiles, [[its places in the list]]. The largest groups of one card fold first, and no more than needed */
  function planTiles(list, w, h, u) {
    const single = () => list.map((_, i) => [i]), n = list.length;
    if (n < 2) return single();
    const f = gridLayout(n, w, h, u);
    if (!f || f.raw >= FLOOR) return single();
    const cap = capacity(n, w, h, u), groups = new Map();
    if (!cap || n <= cap) return single();
    list.forEach((q, i) => { const k = q.alone ? '#' + i : q.card; if (groups.has(k)) groups.get(k).push(i); else groups.set(k, [i]); });
    const fold = new Set();
    let tiles = n;
    for (const [k, g] of [...groups].sort((a, b) => b[1].length - a[1].length)) { if (tiles <= cap) break; if (g.length > 1) { fold.add(k); tiles -= g.length - 1; } }
    const out = [];
    for (const [k, g] of groups) if (fold.has(k)) out.push(g); else for (const i of g) out.push([i]);
    // A group keeps its earliest seat. Unfolded copies keep their own order, even when another card was grouped.
    return out.sort((a, b) => a[0] - b[0]);
  }

  /* WHAT A PHONE CAN TAKE. Each step leaves something out or draws a little less sharp, never another picture: [effects step,
     share of the screen's sharpness]. The last is one pixel a CSS pixel, the last step of the first match too, for a phone that
     is under thirty at every other.
     Down only under thirty pictures a second, and then at once as far as it looks to take: a phone that is held needs a third
     of the work, and one step every 1.2 s made its player watch six seconds of it (measured, 30 Dec 2026). Up one step at a
     time, as soon as everything has been smooth for a while.
     A row of pauses is no slow phone, though its average is one (31 Dec 2026: good phones lost their sharpness to one in the
     middle of a match, and every new size stood still for a third of a second itself). So one slow stretch is enough only
     where MANY of its pictures are slow; one that a few long ones made slow has to be followed by another at once.
     Nor is a screen that beats 29 times a second by itself (some iPhones that save power, 1 Jan 2027: every picture 34.1 ms, 29
     of them idle; they lost their effects for nothing). A phone that can't keep up there misses whole beats of its screen, so
     some of its pictures are far longer than the rest (OFF); where none is, and it is hardly over thirty's time (EVEN), nothing is wrong.
     A sharpness that buys nothing is given back: then the page or the phone is what is slow, not the drawing. The page's next
     match knows that too (1 Jan 2027: it did not, went down for nothing, and the third match stood on the last step from its
     first second to its last, where nothing looks again). Whether it buys something is asked of six seconds (LONG), against what
     it would if all were drawing: under GAIN of that it is given back, over COST of it the sharpness stays away. */
  const LADDER = [[2, 1], [1, 1], [1, 0.85], [0, 0.72], [0, 0.58], [0, 0.25]], LAST = LADDER.length - 1;
  /* and what the match's frame report calls each (RivalsClientFaults, LookSteps): tk1 and tk2 the effects simpler and fewest,
     d1 to d3 less and less sharp, base the last but one, still the last of them all. After them the fewest effects at the
     screen's whole sharpness (Ladder.whole) */
  const WORDS = [['full'], ['tk1'], ['tk1', 'd1'], ['tk2', 'd2'], ['tk2', 'd3', 'base'], ['tk2', 'd3', 'base', 'still'], ['tk2']];
  const SLOW = 34.8, NEAR = 33.9, AIM = 31, DIRE = 50, SMOOTH = 24, MANY = 8, OFF = 39, EVEN = 36, LONG = 6000, GAIN = 0.3, COST = 0.4; // ms a picture, and how many slow ones are many (33.4: a phone that a power saver holds at thirty, nothing to help there)
  const WORK = [0.88, 0.94, 1]; // about what each effects step leaves of a full board's drawing: little, most of it is the park and the performers
  let left = null; // the step this page's last match ended on, whether the sharpness was whole there, and when: a phone held at its end is held as the next one begins
  class Ladder {
    /* at: a step to begin on (a lab's), nobody's memory then; px(share): how many pixels are drawn at that share */
    constructor(at, px) {
      this.free = typeof at !== 'number'; this.from = this.free ? 0 : clamp(at | 0, 0, LAST); this.px = px || ((s) => s * s);
      this.wait = this.last = this.first = 0; this.begin(0);
    }
    begin(now) {
      const was = this.free && left && performance.now() - left.t < 180000 ? left : null, l = was ? was.at : 0; // three minutes: phones cool down, power savers are switched off
      this.at = l || this.from; this.hold = l ? 2500 : 5000; this.since = this.good = now; this.took = this.seen = this.far = this.bad = this.skip = 0; this.need = 1200; this.rose = false;
      this.whole = l > 0 && was.whole; this.when = this.whole ? now : 0; this.again = 15000; this.look = null; // `whole`: the screen's sharpness whatever the step, since `when`
      this.clear();
    }
    clear() { this.n = this.sum = this.most = this.slow = this.over = 0; }
    get effects() { return LADDER[this.at][0]; }
    get rung() { return this.whole && !this.effects ? LADDER.length : this.at; } // its place in WORDS
    get share() { return this.whole ? 1 : LADDER[this.at][1]; }
    /* another surface draws from here on: what the one before it could not take says nothing about this one, and its first
       pictures, with everything still on its way to the graphics chip, say nothing either */
    anew(now) { this.begin(now); this.first = now; this.wait = now + 1500; }
    /* the board goes: the page's next match begins where this one stood, as sharp (a sharpness that was whole and is only being
       tried once more counts as whole) */
    leave() { if (this.free) left = { at: this.at, whole: this.whole || !!this.look && this.when > 0, t: performance.now() }; }
    /* the step is another one now. The next few pictures are still the old one's, or stood still for the new size */
    changed(now) { this.since = now; this.bad = 1; this.took = this.seen = this.far = 0; this.need = 1200; this.wait = now + 250; this.skip = 3; this.clear(); return true; }
    /* down to step k, from pictures of ms each */
    down(k, ms, now) {
      const base = this.look && !this.look.up ? this.look : { ms, px: this.load }; // (further down before that was known: from where it began)
      this.at = k; this.whole = this.rose = false;
      this.look = this.again < Infinity && this.load < base.px * 0.88 ? { up: false, ms: base.ms, px: base.px, t: 0, n: 0, first: true } : null;
      return this.changed(now);
    }
    /* what is drawn now, as a share of the full board on the whole screen */
    get load() { return this.px(this.share) * WORK[this.effects]; }
    /* how long a picture would take on step k, going by ms on this one: as if all of it were drawing */
    then(k, ms) { return ms * this.px(LADDER[k][1]) * WORK[LADDER[k][0]] / this.load; }
    /* the nearest step down that looks to be enough */
    enough(ms) { let k = Math.min(this.at + 1, LAST); while (k < LAST && this.then(k, ms) > AIM) k++; return k; }
    /* true when the step changed */
    tick(now) {
      const d = now - this.last;
      if (!this.last) { this.since = this.good = this.first = now; this.wait = Math.max(this.wait, now + 1000); if (this.whole) this.when = now; } // a match's first second is loading, not drawing
      this.last = now;
      if (!(d > 0) || d > 3000 || now < this.wait || this.skip > 0) { if (this.skip > 0) this.skip--; this.clear(); return false; }
      if (d > 400) return false; // the page stood still: no slow picture
      this.sum += d; this.n++; if (d > this.most) this.most = d; if (d > SLOW) this.slow++; if (d > OFF) this.over++;
      if (this.look && d < this.look.ms * 3) { this.look.t += d; this.look.n++; }
      if (d < 100) { this.took += d; this.seen++; if (d > OFF && d < 60) this.far++; } // (no pauses in it; a beat missed on a screen that runs at thirty is 67)
      if (this.sum < 600 || this.n < 3) return false;
      const ms = (this.sum - this.most) / (this.n - 1); // without the longest: one hitch is no slow phone
      const many = this.slow >= MANY, late = now - this.first > 5000;
      if (this.sum < this.need && !(ms > DIRE && many && now - this.first > 4000)) return false;
      const own = ms < EVEN && this.over < 2; // the screen's own beat
      this.clear(); this.bad = ms > SLOW && !own ? this.bad + 1 : 0; this.need = this.bad && late ? 600 : 1200;
      let near = false; // five seconds a little under thirty, and so is now: one picture in twenty a beat of the screen late
      if (this.took > 5000) { near = ms > AIM && this.took > NEAR * this.seen && this.far * 20 > this.seen; this.took = this.seen = this.far = 0; }
      const look = this.look;
      if (look && look.n) {
        /* mean: a picture since the change. all: what one would take if nothing but the drawing held the phone. Six seconds of pictures
           say it, not one window: a step comes at a bad moment, and after one of those it is better anyway. What is plain at once counts at once */
        const mean = look.t / look.n, all = look.ms * this.load / look.px, long = look.t > LONG, soon = look.first && this.bad > 0;
        look.first = false; if (long) this.look = null;
        if (look.up) { // the sharpness is back. It costs a good part of what drawing it can: it was worth it, and is never doubted again
          if (long && mean - look.ms > COST * (all - look.ms) || soon && ms - look.ms > 2 * COST * (all - look.ms)) { this.look = null; this.whole = false; this.again = Infinity; return this.changed(now); }
        } else if (long && look.ms - mean < GAIN * (look.ms - all) || soon && ms > look.ms * 0.94) { // far fewer pixels, and hardly quicker for it
          this.look = { up: true, ms: mean, px: this.load, t: 0, n: 0, first: true }; this.whole = true; this.when = now; return this.changed(now);
        }
      }
      if (this.bad > 1 || this.bad && many && late || near) { // under thirty pictures a second (twice running while a match begins, or where a few pictures made it so); or five seconds a little under it
        this.good = now;
        if (this.rose && now - this.since < 25000) this.hold = Math.min(90000, this.hold * 2.5); // it had gone up not long ago: longer before the next try (a stage fills and empties, and one match in the field changed thirteen times)
        if (!this.whole) return this.at < LAST && this.down(this.enough(ms), ms, now);
        const fewer = LADDER.findIndex((s) => s[0] < this.effects);
        if (fewer > 0) { this.at = fewer; this.rose = false; return this.changed(now); } // fewer effects are the page's relief as well
        if (now - this.when < this.again) return false;
        this.again = Math.min(90000, this.again * 2.5);
        return this.down(this.at, ms, now); // the sharpness once more: another cause, perhaps
      }
      if (ms > SMOOTH) this.good = now;
      if (this.at > 0 && now - this.good > this.hold && now - this.since > this.hold && (ms < 18 || this.then(this.at - 1, ms) < 36)) { this.at--; this.good = now; this.rose = true; this.look = null; if (!this.at) this.whole = false; return this.changed(now); }
      return false;
    }
  }

  function create(o) {
    const host = o.host, me = o.me ? 1 : 0, only = o.demo && o.stages && o.stages.length ? o.stages : [0, 1, 2];
    const ladder = new Ladder(typeof o.quality === 'number' ? 2 - o.quality : o.demo ? 0 : null, (s) => { const d = surface ? surface.densityFor ? surface.densityFor(s) : surface.density(s) : s; return d * d; });
    const firsts = [null, null]; // each view side's first fighter: its card, since when it stands here and since when with its own pictures
    const U = new Map(), gone = new Map();   // fighters on the board; those who have just left it, for spot()
    const ghosts = [];                       // who is knocked out or taken back
    /* Somebody on the board, or a tent: everything such a record will ever hold, in one order. Told apart only by what had happened to
       them first, 72 fighters were nine kinds of object, and every read of one a search: a twentieth of the picture's work. Whatever is
       drawn from one list with them is made here too. (Numbers begin as numbers: one that began as undefined would be made anew at every
       change. `p`: no throw yet, and not the NaN of somebody who is stopped) */
    const being = (id, key, s, v) => ({
      id, sd: id, key, s, v, x: undefined, y: 0, h: 0, w: 0, p: -Infinity, hurt: -1e9, nick: -1e9, hard: 0, stuck: -1e9, hp: -1, px: 0, py: 0, at: NOW, back: !v, tent: false,
      u: undefined, c: undefined, l: 0, seen: 0, more: false, front: false, n: 0, tx: 0, ty: 0, tw: 0, mirror: false, up: 0, sx: 0, sy: 0, rot: 0, white: 0, late: 0, i: undefined, cell: undefined, took: undefined,
      standIn: undefined, hold: undefined, air: undefined, from: undefined, fly: undefined, turn: undefined, lob: undefined, aims: undefined, aim: undefined, far: undefined, floor: undefined, body: undefined, bar: undefined, dabs: undefined,
      ways: undefined, nth: 0,
      sortY: undefined, alpha: undefined, out: undefined, how: undefined, end: undefined, fell: undefined, gx: undefined, gy: undefined, intercepted: undefined, left: false,
    });
    const blows = [], volleys = [], daubs = [], inked = [], pops = [], turned = [], came = new Map(), felled = []; // what the log has told since the last picture: throws that have landed, those of the tents, tents hit by anything else, fighters hit by a Trick, lines that turn round, who came, who fell as it came
    let coming = [];                         // who was on the way in the last picture
    const struck = [[0, 0, 0], [0, 0, 0]], shown = [[-1, -1, -1], [-1, -1, -1]], shutAt = [0, 0, 0];
    let surface = null, shelf = null, kit = null, layers = {}, looks = new Map(), g = null, box = null, m = null, T = 0, NOW = 0, was = 0, W = 0, H = 0, dens = 1;
    let list = null, listKey = '', room = [null, null, null], camera = { x: 0, y: 0, z: 1 }, drawnBy = camera, camKey = '', groundKey = '', rideKey = '', marksGen = 0, heldUp = false, disposed = false, stage = null, unhook = null, own = null, asked = 0, fonts = 0, first = true, paper = null;

    // ---- what it draws on -----------------------------------------------------------------------------------------
    /* the match renderer's surface where the page has one now, a plain canvas otherwise */
    function gpuSurface() {
      if (o.demo || o.plain) return null;
      if (o.surface) return o.surface.kind === 'gpu' ? o.surface : null;
      const G = Art.gpu();
      if (!G || !Art.wanted()) return null;
      try {
        const got = G.surfaceNow({ root: host, host, server: R.app.matchRendererServer ? R.app.matchRendererServer() : undefined, openingDensity: () => ladder.share, sameBuffer: true, stands: true });
        stage = got && got.stage;
        return got && got.surface && got.surface.kind === 'gpu' ? got.surface : null;
      } catch (_) { return null; }
    }
    const PLAIN = {
      kind: 'canvas', context: (c, a) => c.getContext('2d', a), offscreen(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; },
      sheet: () => null, release(c) { c.width = c.height = 0; }, dispose() {}, density: (s) => { const d = o.density || Math.min(o.demo ? 2.5 : 2, globalThis.devicePixelRatio || 1); return Math.max(d * s, Math.min(1, d * 0.58)); },
    };
    function hook(s) {
      if (unhook) unhook();
      unhook = null;
      stage = stage || (s && s.stage) || null;
      if (!stage || !stage.onLost) return;
      /* the graphics are gone for a moment: the same board on plain canvases until they are back */
      const lost = () => { if (surface === own && !disposed) use(PLAIN); };
      const back = () => { if (surface === PLAIN && own && !own.disposed && !disposed && !pending) use(own); };
      const fell = () => {
        if (disposed) return;
        const old = own;
        cancelPending(); own = null; asked = Infinity; // stay on the canvas for this match
        if (surface !== PLAIN) use(PLAIN);
        else if (parked) { tear(parked); parked = null; }
        releaseSurface(old); // the stage can recover for the next match only once its old surface is gone
      };
      stage.onLost.add(lost); stage.onBack.add(back); stage.onFallback.add(fell);
      unhook = () => { stage.onLost.delete(lost); stage.onBack.delete(back); stage.onFallback.delete(fell); };
    }
    /* everything the board draws on one surface; the match renderer's is kept while plain canvases stand in for it */
    let parked = null, pending = null;
    const PATIENCE = 8000; // ms
    const pictures = (s, quiet) => Art.shelf(s, { arena: o.arena, quiet, preload: o.preload, tell: () => { groundKey = rideKey = ''; } });
    function cancelPending() { if (pending) pending.drop(); pending = null; }
    function releaseSurface(s) { if (s && !o.surface && !s.disposed) try { s.dispose(); } catch (_) { /* it is gone already */ } }
    // On slow starts the match can already be in progress when the GPU arrives. Keep the canvas live until
    // the new surface can draw the park, both teams and any captured lanes in the very first frame.
    function promote(now) {
      if (!own && now - asked > 700) {
        asked = now;
        if (!o.surface && !Art.renderer()) return;
        const s = gpuSurface();
        if (!s) return;
        own = s; hook(s); pending = pictures(s, true);
      }
      if (!pending || stage?.lost || own.disposed) return;
      pending.settle(now, g ? g.u * dens : 0);
      const roof = shelf.long && pending.ahead();
      let ready = pending.dressed && pending.small.ready && pending.smallBack.ready && (!roof || roof.ready);
      for (const r of U.values()) if (r.n && shelf.has(r.key, r.back)) {
        // Ask for the standing cell just as a draw would, including priority and retries on a failed download.
        const f = pending.figure(r.key, r.h * dens, r.back);
        if (!f.large?.at(0) && !f.small?.at(0) && now - asked < PATIENCE) ready = false; // (then its small stand-in will do: a sheet that never comes must not keep a slow phone on the canvas)
      }
      if (!ready) return;
      const next = pending; pending = null;
      ladder.anew(now); use(own, next);
    }
    function use(s, prepared) {
      const now = surface && { surface, layers, looks, shelf, kit };
      if (now && now.surface === own && s !== own && own) parked = now;
      else if (now) tear(now);
      if (s === own && parked) {
        ({ surface, layers, looks, shelf, kit } = parked); parked = null;
        if (kit) kit.drop(); // (what was painted on it may have gone with the graphics)
        kit = null;
      } else {
        if (!own && parked) { tear(parked); parked = null; }
        surface = s; layers = {}; looks = new Map(); kit = null;
        shelf = prepared || pictures(s, o.demo);
        for (const name of LAYERS) layers[name] = layer(name, name === 'bars' || name === 'held' ? { crisp: true } : {});
      }
      if (box) { const b = box; box = null; layout(b); }
      if (s === own && o.preload && o.preload.rise) o.preload.rise(); // nobody draws the plain copies any more
    }
    function tear(b) {
      b.shelf.drop();
      if (b.kit) b.kit.drop();
      for (const l of [...Object.values(b.layers), ...b.looks.values()]) { l.el.remove(); if (b.surface === PLAIN) l.el.width = l.el.height = 0; }
    }
    function layer(name, attrs, after) {
      const el = document.createElement('canvas');
      el.className = 'rd-l rd-l-' + name; el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none'; // (its size in px, which the match renderer reads: resize)
      if (after) after.after(el); else host.appendChild(el);
      const c = surface.context(el, { layer: name, slim: true, ...attrs });
      if (surface === PLAIN && name.startsWith('fx-')) watched(c);
      return { el, c, name, full: false };
    }
    /* A plain canvas is handed to the browser anew by every stroke on it, its clearing too. The effects' three are asked for in every picture and
       drawn on in few of them: one that nobody has drawn on since it was cleared is not cleared again (the show on a card's sheet handed
       over five canvases in every picture, and now three) */
    function watched(c) {
      c.used = true;
      for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'strokeRect', 'fillText', 'strokeText']) { const draw = c[k]; c[k] = function (...a) { c.used = true; return draw.apply(c, a); }; }
    }
    function resize(l) { const w = Math.max(1, Math.round(W * dens)), h = Math.max(1, Math.round(H * dens)); if (l.el.width !== w) l.el.width = w; if (l.el.height !== h) l.el.height = h; l.el.style.width = W + 'px'; l.el.style.height = H + 'px'; l.full = true; }
    /* clears a layer and gives its context, scaled to the board's CSS px, zoomed and shaken with it */
    function begin(l) {
      const c = l.c, z = dens * camera.z;
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (l.full && c.used !== false) { c.clearRect(0, 0, l.el.width, l.el.height); if (c.used) c.used = false; }
      c.setTransform(z, 0, 0, z, ((W / 2) * (1 - camera.z) + camera.x) * dens, ((H / 2) * (1 - camera.z) + camera.y) * dens);
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      l.full = true;
      return c;
    }
    function empty(l) { if (l.full) { begin(l); l.full = false; } }

    // ---- where everything is --------------------------------------------------------------------------------------
    let stood = '';
    function layout(b) {
      const share = ladder.share, old = g;
      const nd = surface.density ? surface.density(share) || 1 : share * (globalThis.devicePixelRatio || 1);
      const at = [b.w, b.h, b.top, b.bottom, b.left, b.right].join(), k = at + ',' + nd;
      if (box && box.k === k) return;
      box = { ...b, k }; W = b.w; H = b.h; dens = nd;
      const n = only.length, aw = W - (b.left || 0) - (b.right || 0), ah = H - (b.top || 0) - (b.bottom || 0);
      const u = Math.max(0.3, Math.min(aw / (n === 3 ? PARK_W : 139 * n + 12), ah / (ENDS + LEAST * 2)));
      const half = Math.min((ah / u - ENDS) / 2, MOST), top = (b.top || 0) + (ah - (ENDS + half * 2) * u) / 2, mid = top + (ENDS / 2 + half) * u;
      const x0 = (b.left || 0) + aw / 2 - (n === 3 ? PARK_W / 2 : CX[1]) * u, cx = [0, 0, 0], X = [0, 0, 0];
      only.forEach((l, i) => { cx[l] = n === 3 ? x0 + CX[l] * u : (b.left || 0) + aw / 2 + (i - (n - 1) / 2) * 139 * u; X[l] = cx[l] - (LANE / 2) * u; });
      g = { u, lw: LANE * u, x0, top, bot: top + (ENDS + half * 2) * u, mid, half, cx, X,
        foot: [half + 0.5 + TENT, -half - 0.5 - BAR],            // where each side's tent stands, units from the middle; its bar is right under it
        x1: n === 3 ? x0 : cx[only[0]] - CX[only[0]] * u };      // the painting's left edge
      /* the small parts and the words are painted once for a size of the board, as sharp as this screen can be, and stay as they are while a step
         draws less sharp: a canvas painted and sent to the graphics chip in the middle of a match is a pause of its own */
      const sharp = Math.max(nd, surface.densityFor ? surface.densityFor(1) : surface === PLAIN ? PLAIN.density(1) : 0);
      if (!kit || kit.u !== u || kit.dens !== sharp) {
        if (kit) kit.drop();
        kit = new Kit(surface, sharp, u); fonts = document.fonts && document.fonts.check && !document.fonts.check('800 20px "Baloo 2"') ? 1 : 0;
        if (fonts === 1) document.fonts.load('800 20px "Baloo 2"').then(() => { fonts = 2; }, () => {});
      }
      for (const l of Object.values(layers)) resize(l);
      for (const l of looks.values()) if (l) resize(l);
      groundKey = rideKey = idleBars = ''; bars.list = figs.list = -1; heldUp = true;
      if (surface.kind === 'gpu') surface.steady = true; // from here on a step is drawn in a part of the buffer there is: a new one waits for all that a slow phone has still to draw
      /* another size: everybody stands at once where it puts them. Another sharpness or surface moves nobody, walkers walk on */
      if (old && stood !== at) {
        // A knockout on this very frame skips the new lineup. Keep the last visible point for its
        // impact, cloud and any helper that will come from there, in the new lane's coordinates.
        const scale = u / old.u, stretch = old.half > 0 ? half / old.half : 1, vertical = scale * stretch;
        const move = r => {
          r.px = cx[r.l] + (r.px - old.cx[r.l]) * scale;
          r.py = mid + (r.py - old.mid) * vertical;
          r.h *= scale; r.w *= scale;
        };
        // A flying throw keeps its release point relative to the old tile until gather knows the new one.
        for (const r of U.values()) {
          const f = r.from;
          if (f && (f.detached || r.fly || f.l !== r.l)) {
            // A shove or pull moved the thrower. The shot stays in its release lane's coordinates.
            f.detached = true; f.y *= stretch;
          } else if (f && r.x !== undefined) {
            f.x -= (r.x - old.cx[r.l]) / old.u;
            f.y -= (r.y - old.mid) / old.u;
          }
          move(r); r.x = undefined; r.fly = r.turn = null; r.up = 0;
        }
        // Splashes are in pixels. A tent moves with its foot, a body's offset with the drawing.
        for (const q of splats) {
          q.x = g.x1 + (q.x - old.x1) * scale;
          const v = 1 - q.v;
          q.y = q.tent ? mid + (g.foot[v] - old.foot[v]) * u + (q.y - old.mid) * scale : mid + (q.y - old.mid) * vertical;
          q.dx *= scale; q.dy *= scale;
        }
        // A tent's shots and ground drops already use board units, measured from the middle.
        for (const side of tosses) for (const q of side) for (let i = 0; i < q.n; i++) {
          const b = q.list[i];
          if (b.id) b.y *= stretch; else b.reseat = true;
        }
        for (const q of dots) if (!q.foe) q.y *= stretch;
        for (const r of gone.values()) { move(r); r.gx = r.x = r.px; r.gy = r.y = r.py; }
        for (const p of coming) if (p.at) {
          const a = p.at, l = p.l;
          a.x = cx[l] + (a.x - old.cx[l]) * scale; a.y = mid + (a.y - old.mid) * vertical;
          a.x0 = cx[l] + (a.x0 - old.cx[l]) * scale; a.y0 = mid + (a.y0 - old.mid) * vertical;
        }
      }
      stood = at;
    }
    const vOf = (s) => (s === me ? 0 : 1), Y = (y) => g.mid + y * g.u;
    /* who hits harder now: a friend on its stage helps it, or a song plays there (the rules' own test, Match.hits) */
    const helps = (u) => u.c.aura && T >= u.st && T >= u.fz;

    // ---- who stands where -----------------------------------------------------------------------------------------
    /* The first of a team takes the hits. It stands nearest the middle on both sides, the rows of the team at the top run upwards: paint
       meets it first and flies over nobody (owner's choice of 28 Dec 2026, instead of the handoff's order) */
    /* gives everybody of `list` a tile on its half of stage l: q.x the tile's middle, q.y its feet, q.h how large it is drawn, q.w and
       q.tall the tile, q.n how many stand on it (0: on somebody else's), all in px */
    function seats(v, l, list) {
      const w = LANE * g.u, h = g.half * g.u, tiles = planTiles(list.map((q, i) => ({ card: q.c.id, alone: !q.u || m.C.jobs && (i === 0 || i === list.length - 1) })), w, h, g.u), f = tiles.length && gridLayout(tiles.length, w, h, g.u);
      if (!f) return list;
      /* With jobs it matters who is first and who is last. Where several stand in a row, the first stands a step nearer the middle and the last a step nearer its own tent */
      const n = tiles.length, last = list.length - 1, step = m && m.C.jobs && n > 1 && f.cols > 1 ? 7 * g.u : 0;
      // The Vendor's long swing can reach the next face. Share the side margins between columns, keeping every sign inside the stage.
      // On tablets the grid's six-pixel gap alone leaves a throwing hand too close to its neighbour.
      const roomX = v && f.cols > 1 ? (w - 1.5 * g.u - f.cols * f.w) / (f.cols - 1) : f.gap;
      const gap = roomX <= f.gap ? f.gap : list.some((q) => q.key === 'balloon-vendor') ? roomX : clamp(4.5 * g.u, f.gap, roomX);
      const wide = f.cols * f.w + (f.cols - 1) * gap, high = f.rows * f.h + (f.rows - 1) * f.gap, x0 = g.cx[l] - wide / 2, y0 = (v ? g.mid - h : g.mid) + (h - high) / 2, sign = kit.coin(f.w);
      tiles.forEach((tile, i) => {
        const row = Math.floor(i / f.cols), alone = row === f.rows - 1 && n % f.cols === 1, off = !step || alone ? 0 : step * (tile.includes(last) - tile.includes(0)) * (v ? -1 : 1), x = x0 + (i % f.cols) * (f.w + gap) + f.w / 2, y = y0 + (v ? f.rows - 1 - row : row) * (f.h + f.gap) + f.h - sign + off;
        tile.forEach((j, k) => {
          const q = list[j], how = Art.throws(q.key, !v), h = Art.fit(q.key, !v, f.w, f.h - sign);
          q.mirror = mirrorLane(q.key, !v, how) === l;
          // Nobody gets smaller for a long throw. A single column has room to stand a little aside.
          const room = how && f.cols === 1 ? Math.max(0, (w - f.w) / 2) : 0;
          q.x = x + (room && clamp(Math.max(0, (q.mirror ? how.right : how.left) * h - x) - Math.max(0, x + (q.mirror ? how.left : how.right) * h - W), -room, room));
          // In a three-wide row a neighbour can lean into the swing. Let its middle tile use some of the far gap.
          if (v && f.cols === 3 && i % 3 === 1 && q.key !== 'balloon-vendor') {
            const dir = l === 0 ? 1 : -1, beside = tiles[i - dir];
            if (beside && list[beside[0]].key === 'balloon-vendor') q.x += dir * Math.min(2 * g.u, gap / 2);
          }
          q.y = y; q.h = h; q.w = f.w; q.tall = f.h; q.n = k ? 0 : tile.length;
        });
      });
      return list;
    }
    // Only the drawing and its stage determine which hand is visible. Reordering a line must not swap hands.
    // Use the tallest tile this grid can give a figure, including its boosted paint and the whole wind-up.
    const lanes = new WeakMap();
    function mirrorLane(key, back, how) {
      if (!how) return -1;
      if (lanes.has(how)) return lanes.get(how);
      const h = Art.fit(key, back, 100, 100 * TALL - kit.coin(100));
      let left = how.left, right = how.right;
      for (const [x, , w] of how.at) { const r = w * MORE / 2; left = Math.max(left, r - x); right = Math.max(right, r + x); }
      // The Tortoise's outstretched head would otherwise lean into the next Vendor's throw.
      const lane = !back && key === 'inferno-tortoise' ? 0 : Math.max(left, right) * h <= 50 ? -1 : left > right ? 0 : 2;
      lanes.set(how, lane);
      return lane;
    }
    const settled = []; // at most one standing lineup per side and stage
    /* the same units in the same order, each in the drawing it had (who is on the way stands between them) */
    function stand(list, team) {
      let i = 0;
      for (const q of list) if (q.u) { const u = team[i++], r = u === q.u && U.get(u.id); if (!r || u.c !== q.c || r.u !== u || r.key !== q.key) return false; }
      return i === team.length;
    }
    /* who of side s is on the way to stage l, and whether they are still these */
    const bound = (e, s, l) => e.s === s && e.l === l && !e.c.trick;
    function due(list, s, l) { let n = 0; for (const e of m.pend) if (bound(e, s, l) && e !== list[n++]) return false; return n === list.length; }
    /* everybody of side s on stage l: who stands there, who is on the way, and `extra`, a card held over it */
    function lineup(s, l, extra) {
      // The places stand while the same units stand in the same order and the same are on the way. (Until 2 Jan 2027 they were laid out
      // anew in every picture while somebody came. An arrival changes size on its way: gather begins from its tile again)
      const team = m.army[s][l], slot = 3 * s + l, saved = extra ? null : settled[slot];
      if (saved && saved.g === g && saved.jobs === m.C.jobs && due(saved.due, s, l) && stand(saved.list, team)) return saved.list;
      const list = team.map((u) => { const r = U.get(u.id); return { c: u.c, u, key: r && r.c === u.c && r.s === s ? r.key : Art.key(u.c.id, u.i) }; });
      const add = (c, n, more, first = 0) => { for (let i = first; i < first + n; i++) list.splice(R.Core.seat(list, c), 0, { c, nth: i, key: Art.key(c.id, i), ...more }); };
      const on = m.pend.filter((e) => bound(e, s, l)); for (const e of on) add(e.c, e.draw ? e.c.count || 1 : 1, { e }, e.i || 0);
      if (extra) add(extra, extra.count || 1, { held: true });
      seats(vOf(s), l, list);
      if (!extra) settled[slot] = { g, jobs: m.C.jobs, list, due: on };
      return list;
    }

    // ---- what has happened ----------------------------------------------------------------------------------------
    function take(e) {
      const r = e.u ? U.get(e.u) : null;
      switch (e.k) {
        case 'swing': blows.push(e); break;
        case 'tent': volleys.push(e); break;
        case 'dmg':
          /* a tent's small hit is a flinch, no more: everybody on a stage takes one every second, and nobody makes its silly face that often */
          if (r && e.why === 'hit' && chip(e)) { r.nick = NOW; break; }
          if (r) { r.took = (r.hurt === NOW ? r.took : 0) + e.n; r.hurt = NOW; r.hard = Math.min(1, (e.n / Math.max(1, r.u.max)) * 2.2); }
          if (e.why === 'trick' && m.C[e.by] && !m.C[e.by].cast.zone) inked.push(e); // (a cloud works slowly: no splat every second)
          break;
        case 'pop': {
          // The burst replaces exactly one impact. Keep simultaneous hits that got through, including a spray's other targets.
          if (r && r.hurt === NOW && r.took <= e.n) r.hurt = -1e9;
          if (r && volleys.some((q) => q.t === e.t && q.n === e.n && q.to.includes(e.u))) r.nick = -1e9;
          const i = inked.findIndex((q) => q.u === e.u && q.t === e.t && q.n === e.n);
          if (i >= 0) inked.splice(i, 1); else if (blows.length || volleys.length) pops.push(e);
          break;
        }
        case 'ride': if (e.n > 0) { struck[vOf(e.s)][e.l] = NOW; if (e.why !== 'hit') daubs.push(e); } break;
        case 'in': came.set(e.u, e); break;
        case 'out': if (r) r.out = true; else if (e.ko && came.has(e.u)) felled.push(came.get(e.u)); break;
        case 'move': if (r && r.x !== undefined) { r.fly = { at: NOW, x: r.x, y: r.y, mirror: r.mirror, from: e.from, t: e.t }; r.turn = null; } break;
        case 'round': turned.push(e); break;
        case 'stuck': if (r) r.stuck = NOW; break;
        case 'close': shutAt[e.l] = NOW; break;
      }
    }
    /* this damage is a tent's: its entry comes right before the damage it did, once for everybody it names. (A rival that does exactly as much in the same
       moment is taken for it, or it for that rival: one of the two is seen either way) */
    const chips = new Set();
    function chip(e) {
      for (const q of volleys) if (q.t === e.t && q.n === e.n && q.l === e.l && q.s !== e.s && q.to.includes(e.u)) { const key = e.t * 1e5 + e.u, fresh = !chips.has(key); chips.add(key); return fresh; }
      return false;
    }
    /* where somebody comes out of its tent: a rival through the doorway, one's own from behind the roof (its tent shows its back) */
    const exit = (v, l, i, n) => ({ x: g.cx[l] + (i - (n - 1) / 2) * 15 * g.u, y: Y(g.foot[v]) + (v ? 9 : -44) * g.u, k: 0.8 });
    /* A helper has no tent of its own: a float's drummer steps off the float, a bouncer hops out of its house, the phoenix gets up
       where it fell. The rules say who comes and when, not from whom: it is the one there that brings such a helper and did so nearest to
       a second ago. It comes from where that one stands now, or stood last if it falls or is pushed away in that second */
    const brings = (c, unit) => !!c && c.fx.some((f) => f.unit === unit), rises = (c, unit) => (c.cast.finale || []).some((f) => f.unit === unit);
    function cradle(q, taken) {
      const old = coming.find((p) => p.at && p.c === q.c && p.s === q.s && p.l === q.l && p.e.t === q.e.t && !taken.has(p.at));
      if (old) { taken.add(old.at); taken.add(old.at.r); return beside(old.at, q.l); }
      let best = null, far = 1e9;
      const won = !!q.e.share; // it was won over: it gets up where it fell, and stands on the other side from now on
      for (const r of [...U.values(), ...gone.values()]) {
        if (won ? r.s === q.s || r.c !== q.c || !r.out : r.s !== q.s || !brings(r.c, q.c)) continue;
        // A pulse happens before a shove on the same beat, whichever stage is laid out first.
        const source = r.fly && r.fly.t + m.R.summon === q.e.t ? r.fly.from : r.l;
        if (source !== q.l || taken.has(r)) continue;
        const u = r.u, when = won || rises(r.c, q.c) ? r.fell : u && (u.c.pulse ? u.pulse - u.c.pulse.step : u.start), d = when === undefined ? 1e9 : Math.abs(q.e.t - m.R.summon - when);
        if (d < far && d <= m.R.beat) { far = d; best = r; }
      }
      if (!best) return null;
      taken.add(best);
      const at = beside({ r: best, still: won || rises(best.c, q.c) }, q.l);
      taken.add(at); return at;
    }
    function beside(at, l) {
      const r = at.r, x = r.x ?? r.px, y = r.x === undefined ? r.py : r.y, u = g.u, side = x < g.cx[l] || (r.left && x === g.cx[l]) ? 1 : -1;
      if (at.x !== undefined && (at.still || U.get(r.id) !== r || r.l !== l)) return at;
      return Object.assign(at, at.still ? { x: r.gx, y: r.gy, x0: r.gx, y0: r.gy, k: 1 } : { x: clamp(x + side * r.w * 0.55, g.X[l] + 14 * u, g.X[l] + g.lw - 14 * u), y: y + 2 * u, x0: r.px || x, y0: (r.py || y) - r.h * 0.3, k: 0.86 });
    }
    /* where it stands in the moment it is there: { x, y, k: how large } */
    const born = (q, i, n) => q.at || exit(q.v, q.l, i, n);
    function gather() {
      for (const e of turned) for (const r of U.values()) if (r.s === e.s && r.l === e.l && r.x !== undefined && !r.fly) r.turn = { at: NOW, x: r.x, y: r.y };
      turned.length = 0;
      const dt = clamp(NOW - was, 0, 100), k = first ? 1 : 1 - Math.pow(0.86, dt / 16.7), order = [], arriving = [], u = g.u, taken = new Set();
      for (const l of only) for (let s = 0; s < 2; s++) {
        const team = m.army[s][l];
        if (!team.length && !m.pend.length) { settled[3 * s + l] = null; continue; }
        const v = vOf(s), row = lineup(s, l, s === me && room[l] && m.open[l] ? room[l] : null);
        // A single helper boosts everyone else. A second helper or a song boosts the whole line.
        let helper, all = m.zones.some((z) => z.s === s && z.l === l && z.e.op === 'amp');
        if (!all && team.length > 1) for (const u of team) if (helps(u)) { if (helper) { all = true; break; } helper = u; }
        let before = 0;
        for (const q of row) {
          if (q.held) continue;
          if (!firsts[v]) firsts[v] = { card: q.c.id, key: q.key, up: performance.now(), shown: null };
          if (!q.u) { if (q.tile) q.h = q.tile; Object.assign(q, { v, l, s, tile: q.h, before, atk: R.Core.scale(q.c.atkM, q.e.z) }); q.at = q.e.draw ? null : cradle(q, taken); arriving.push(q); continue; }
          before++;
          let r = U.get(q.u.id);
          if (r && (r.c !== q.u.c || r.s !== s)) { aside(r); r = null; } // somebody else had this number
          if (!r) {
            r = being(q.u.id, q.key, s, v);
            if (!first && T - q.u.start < 6) { const p = landed(v, s, l, q.u.c, q.u.i || 0); r.x = p.x; r.y = p.y; r.h = q.h * p.k; r.w = q.w; }
            U.set(r.id, r);
          }
          r.nth = order.length; r.u = q.u; r.c = q.c; r.l = l; r.v = v; r.s = s; r.seen = NOW; r.more = all || (!!helper && helper !== q.u); r.front = q.u === team[0]; r.n = q.n; r.tx = q.x; r.ty = q.y; r.tw = q.w; r.mirror = r.fly && NOW - r.fly.at < MOVE_MS / 2 ? r.fly.mirror : q.mirror; // (pushed to a stage where it faces the other way, it turns at the top of its way)
          if (r.x === undefined) {
            if (r.h) { // an existing fighter, newly laid out
              const k = q.h / r.h;
              if (r.from && !r.from.detached) { // same release and clock
                const f = r.from;
                f.x = (q.x - g.cx[l]) / u + f.x * k; f.y = (q.y - g.mid) / u + f.y * k;
                f.height *= k; f.w *= k;
              }
              if (k !== 1) { // fewer or more tiles per row, the paint stays below the face
                for (const p of splats) if (p.foe === r.id) { p.dx *= k; p.dy *= k; p.size *= k; }
                for (const p of dots) if (p.foe === r.id) { p.x *= k; p.y *= k; p.size *= k; }
              }
            }
            r.x = q.x; r.y = q.y; r.h = q.h; r.w = q.w;
          } else if (r.fly) {
            const t = clamp((NOW - r.fly.at) / MOVE_MS, 0, 1), e = inOut(t);
            r.x = lerp(r.fly.x, q.x, e); r.y = lerp(r.fly.y, q.y, e); r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k; r.up = Math.sin(Math.PI * t) * 54 * u;
            if (t >= 1) { r.fly = null; r.up = 0; r.left = false; }
          } else if (r.turn) {
            const t = clamp((NOW - r.turn.at) / TURN_MS, 0, 1), e = inOut(t), way = q.y - r.turn.y;
            // (the arc stays on the glass: whoever turns at the edge of a full stage goes round in what room there is)
            const x = lerp(r.turn.x, q.x, e), arc = clamp(way / (40 * u), -1, 1) * (r.w > 50 * u ? 45 : 30) * u, side = Math.max(r.w, q.w) / 2, spare = Math.max(0, arc > 0 ? W - side - Math.max(r.turn.x, q.x) : Math.min(r.turn.x, q.x) - side);
            r.x = x + Math.sin(Math.PI * e) * clamp(arc, -spare, spare); r.y = lerp(r.turn.y, q.y, e); r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k;
            r.up = Math.abs(Math.sin(Math.PI * 2 * t)) * (Math.abs(way) > 3 * u ? 5 : 9) * u;
            if (t >= 1) { r.turn = null; r.up = 0; r.left = false; }
          } else if (r.x !== q.x || r.y !== q.y || r.h !== q.h || r.w !== q.w || r.up !== 0) { const go = Math.min(k, (PACE * dt * u) / Math.max(1e-6, Math.hypot(q.x - r.x, q.y - r.y))); r.x += (q.x - r.x) * go; r.y += (q.y - r.y) * go; r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k; const far = Math.hypot(q.x - r.x, q.y - r.y) / u; r.up = far > 3 ? Math.abs(Math.sin(far / 13)) * Math.min(5, far / 5) * u : 0; // it walks: a small step up and down
            /* so near, it is there: no picture shows a hundred-thousandth of a point, and coming nearer went on for two seconds more.
               left: from which side it came, for in the very middle of a stage that says where its helper hops out (beside) */
            if (Math.abs(q.x - r.x) < THERE && Math.abs(q.y - r.y) < THERE && Math.abs(q.h - r.h) < THERE && Math.abs(q.w - r.w) < THERE) { if (r.x !== q.x) r.left = r.x < q.x; r.x = q.x; r.y = q.y; r.h = q.h; r.w = q.w; }
          }
          order.push(r);
        }
      }
      // who is not there any more: knocked out, its stage closed, or never really there (a guess taken back)
      for (const r of U.values()) if (r.seen !== NOW) {
        U.delete(r.id);
        r.how = r.out ? 'ko' : !m.open[r.l] ? 'leave' : 'fade'; r.end = NOW; r.fell = T; r.gx = r.x ?? r.px; r.gy = r.x === undefined ? r.py : r.y; r.front = false; r.from = r.hold = null;
        if (r.how === 'ko') r.cell = r.i = Math.max(0, Art.react(r.key, 'hit', r.back));
        if (r.how !== 'leave' && r.n) ghosts.push(r); // a won stage is empty at once, its paint covers everybody
        gone.set(r.id, r);
      }
      /* A defender can intercept a volley on its landing beat. Give the hit pose two drawings
         before the exit cloud covers it. It is already gone from targeting and the line. */
      for (const e of felled) {
        const c = m.C[e.id] || Object.values(m.C).flatMap((x) => x.fx).map((f) => f.unit).find((x) => x && x.id === e.id), v = vOf(e.s); if (!c || !m.open[e.l]) continue;
        const p = landed(v, e.s, e.l, c, e.i || 0), h = p.h || 60 * u, key = Art.key(e.id, e.i);
        const mirror = p.mirror ?? (mirrorLane(key, !v, Art.throws(key, !v)) === e.l);
        const r = Object.assign(being(e.u, key, e.s, v), { l: e.l, c, x: p.x, y: p.y, px: p.x, py: p.y, gx: p.x, gy: p.y, sortY: p.y + (e.i || 0) * 0.01, h, w: p.w || h * 0.7, n: 1, i: Math.max(0, Art.react(key, 'hit', !v)), mirror, sx: mirror ? -1 : 1, sy: 1, out: true, intercepted: true, how: 'ko', end: NOW, fell: T });
        ghosts.push(r); gone.set(r.id, r);
      }
      for (const r of gone.values()) if (NOW - r.end > KEEP_MS) gone.delete(r.id);
      came.clear(); felled.length = 0; coming = arriving;
      return { order: down(order), arriving };
    }
    /* everybody from the back to the front, whoever was laid out first before the others of the same height. Nearly all of them stand as
       in the picture before, so the list begins in that picture's order, and only who has moved goes on from there */
    let line = [];
    function down(order) {
      const same = line.length === order.length && line.every((r) => order[r.nth] === r);
      return (line = (same ? line : order).sort((a, b) => a.y - b.y || a.nth - b.nth));
    }
    /* Use each origin once. Two houses can send a bouncer on the same beat, and two chicks can rise together. */
    function landed(v, s, l, c, i) {
      const q = coming.find((p) => !p.used && p.s === s && p.l === l && p.c === c && p.nth === i), p = born(q || { v, l }, i, c.count || 1);
      if (q) q.used = true;
      return { x: p.x, y: p.y, k: p.k, h: q && q.h, w: q && q.w, mirror: q?.mirror };
    }
    /* a record whose fighter has another number now, or none: it leaves the board as somebody who is not there any more */
    function aside(r) { U.delete(r.id); r.id = 'was ' + r.id + ' ' + NOW; U.set(r.id, r); }
    /* The server's word has given fighters other numbers. All of them move at once: one after the other, 8 to 10 would find 6 on
       its way to 8 still in its place, and a fighter would go on in another one's drawing */
    function rename(map) {
      const all = [];
      for (const [a, b] of map) { const r = U.get(a); if (r) { U.delete(a); all.push([b, r]); } }
      for (const [b, r] of all) { const old = U.get(b); if (old) aside(old); r.id = b; U.set(b, r); }
      for (const list of [splats, dots]) for (const q of list) if (map.has(q.foe)) q.foe = map.get(q.foe);
      for (const side of tosses) for (const q of side) for (const b of q.list) if (map.has(b.id)) b.id = map.get(b.id);
    }
    /* how long ago (or, below 0, how soon) this fighter's nearest hit lands, in ms; NaN when none is near */
    const LEAD = WIND + FLY;
    function swing(q) {
      if (!q.atk) return NaN;
      const warm = m.R.warm, a = T - q.start, next = Math.max(warm, warm + Math.ceil((a - warm) / 10 - 1e-6) * 10), d = (a - next) * 100, free = (t) => q.st <= q.start + t && q.fz <= q.start + t && !(q.sl > q.start + t && ((t - warm) / 10) & 1); // (a slow one misses every second hit)
      if (d >= -LEAD && m.win === null && free(next)) return Math.min(0, d);
      const e = (a - next + 10) * 100;
      return next - 10 >= warm && e <= SPLAT && free(next - 10) ? e : NaN;
    }
    /* what is known of its figure (Art.ways), kept with it */
    const waysOf = (r) => { if (r.ways) return r.ways; const q = Art.ways(r.key, r.back); if (q.rows) r.ways = q; return q; };
    /* this picture's drawing of a fighter: its feet px, py; what it is doing; how it is squashed and turned */
    function pose(r) {
      const q = r.u, u = g.u, ice = T < q.fz, stun = T < q.st, dir = r.v ? 1 : -1;
      let i = 0, x = r.x, y = r.y - (r.up || 0), sx = 1, sy = 1, rot = 0, white = 0;
      const p = ice || stun ? NaN : swing(q), t = p + LEAD, last = r.p; // t: ms since its throw began
      const flies = p >= -FLY && p < 0, leaves = flies && (!r.from || last > p + 200); // (or already the next one)
      r.p = p;
      /* A THROW SEEN LATE: somebody thaws a moment before its hit, or in the very tick of it. The hit stays where the rules have it, so
         the throw has no time to wind up: it begins with the drawing in which the paint leaves the hand, and goes on from there */
      if (leaves && t >= WIND + 125 || p >= 0 && Number.isNaN(last)) r.late = NOW; else if (ice || stun || t >= 0 && t < WIND) r.late = 0;
      const d = r.late ? WIND + NOW - r.late : t; // the same, for its drawings
      // One grip from wind-up through release. A sheet arriving half-way through a throw
      // can replace the idle drawing immediately, but must not teleport the paint to another pose.
      const A = waysOf(r), own = Art.strikeOf(A, d), ready = shelf.has(r.key, r.back, r.n && r.h * dens);
      if (own < 0 || !(last <= p)) r.standIn = false;
      if (own >= 0 && !ready) r.standIn = true;
      const how = ready && !r.standIn ? A.throws : null;
      const grip = how || (own >= 0 ? A.stand : null);
      r.hold = grip && t >= 0 && t < WIND ? { how: grip, at: grip.at[t < WIND / 2 ? 0 : 1], t } : null;
      if (own >= 0 && how) i = own; // its throw is drawn: nothing else moves it
      else if (d < 9 * FR) {
        if (own >= 0) i = own;
        const f = d < WIND ? -0.4 * (d / WIND) : d < WIND + 90 ? lerp(-0.4, 1, (d - WIND) / 90) : Math.max(0, 1 - (d - WIND - 90) / 260); // back, then forward with the throw
        y += dir * 4 * f * u * (r.h / (90 * u)); sy += 0.03 * f;
      }
      const hurt = NOW - r.hurt, halt = ice || stun ? A.stopped : -1;
      if (halt >= 0) i = halt;
      else if (hurt < HURT_MS && !(d >= 0 && d < BUSY)) { const n = A.hit; if (n >= 0) i = n; } // its own throw goes first
      if (hurt < 240) { const f = 1 - hurt / 240; white = hurt < 110 ? (1 - hurt / 110) * (0.2 + 0.25 * r.hard) : 0; sx += 0.05 * f; sy -= 0.06 * f; }
      else if (NOW - r.nick < 180) { const f = 1 - (NOW - r.nick) / 180; sx += 0.03 * f; sy -= 0.04 * f; }
      if (NOW - r.stuck < 300) x += Math.sin((NOW - r.stuck) / 22) * 3 * u * (1 - (NOW - r.stuck) / 300);
      if (r.fly) rot = Math.sin(clamp((NOW - r.fly.at) / MOVE_MS, 0, 1) * Math.PI) * 0.22 * Math.sign(r.tx - r.fly.x || 1);
      // The strike slot still determines timing. The displayed cel and its face mask always travel together.
      r.air = null; r.px = x; r.py = y; r.i = i; r.cell = how ? (how.poses?.[i] ?? i) : 0; r.sx = r.mirror ? -sx : sx; r.sy = sy; r.rot = rot; r.white = white;
      if (!flies) r.from = null; else if (leaves) letGo(r, grip);
    }
    /* THE RELEASE: the paint leaves the hand once, in the first picture of its flight, from where that hand has it in the drawing of this
       moment. The place stays where it is on the board: whatever the thrower does next, a hit, a step aside, the paint is on its way */
    function letGo(r, how) {
      const at = (a) => { // a point of the drawing on the board, as put() lays it
        let x = a[0] * r.h * r.sx, y = a[1] * r.h * r.sy;
        if (r.rot) { const c = Math.cos(r.rot), s = Math.sin(r.rot), q = y + r.h * 0.45, x0 = x; x = x0 * c - q * s; y = x0 * s + q * c - r.h * 0.45; }
        return [(r.px + x - g.cx[r.l]) / g.u, (r.py + y - g.mid) / g.u];
      };
      const [x, y] = at(how ? how.at[2] : [r.v ? 0 : 0.06, r.v ? -0.45 : -0.72]);
      /* somebody who thaws a moment before the hit has less time: its paint leaves the hand all the same and flies the whole way, only faster */
      r.from = { more: r.more, l: r.l, detached: !!r.fly, t0: clamp(1 + r.p / FLY, 0, 0.9), x, y, height: r.h / g.u, mirror: r.mirror, how, w: how ? how.at[2][2] * r.h / g.u : HEAD * clamp(r.w / (62 * g.u), 0.5, 1) };
    }
    /* how much of its way the paint of r has behind it, 0 to 1 */
    const way = (r) => clamp((1 + r.p / FLY - r.from.t0) / (1 - r.from.t0), 0, 1);

    // ---- drawing --------------------------------------------------------------------------------------------------
    /* the park's painting, 390 x 844 of the board's units: its stages lie under the board's own, its middle under the line in the
       middle. A taller window stretches it a little above or below that line, a lower one shows less of it, a wider one has it go on
       mirrored and darker on both sides */
    function drawGround() {
      const c = begin(layers.ground), p = shelf.park(), u = g.u, wide = PARK_W * u, x0 = g.x1, over = 12;
      if (!p) { // the painting is still on its way: plain floors, so that everybody sees where the three stages are
        c.fillStyle = '#241a3a'; c.fillRect(-W, -H, W * 3, H * 3);
        for (const l of only) { c.fillStyle = '#4a3b6b'; c.fillRect(g.X[l], -H, g.lw, H * 3); }
        return;
      }
      const up = Math.max(PARK_MID * u, g.mid + over), down = Math.max((PARK_H - PARK_MID) * u, H - g.mid + over), cut = p.h * (PARK_MID / PARK_H);
      const lay = () => { c.drawImage(p.src, p.x, p.y, p.w, cut, x0, g.mid - up, wide, up + 1); c.drawImage(p.src, p.x, p.y + cut, p.w, p.h - cut, x0, g.mid, wide, down); };
      for (const left of [true, false]) for (let i = 1, need = left ? x0 + over : W - x0 - wide + over; need > 0; i++, need -= wide) {
        c.save(); c.translate(left ? 2 * x0 - (i - 1) * wide + i : 2 * (x0 + wide) + (i - 1) * wide - i, 0); // (one px under its neighbor: no seam)
        c.scale(-1, 1);
        if (i % 2 === 0) { c.translate(2 * x0 + wide, 0); c.scale(-1, 1); }
        lay(); c.restore();
      }
      lay();
      if (x0 > 2) for (const left of [true, false]) { // beside the board it stands back
        const a = left ? x0 : x0 + wide, q = c.createLinearGradient(a, 0, a + (left ? -1 : 1) * 40 * u, 0);
        q.addColorStop(0, 'rgba(26,14,48,0)'); q.addColorStop(1, 'rgba(26,14,48,.6)'); c.fillStyle = q; c.fillRect(left ? -W : a, -H, left ? W + x0 : W * 2, H * 3);
      }
      if (o.demo) return;
      /* a little darker behind the names, more behind the hand */
      const t0 = Math.max(24, g.top), a = c.createLinearGradient(0, 0, 0, t0);
      a.addColorStop(0, 'rgba(30,14,52,.55)'); a.addColorStop(1, 'rgba(30,14,52,0)'); c.fillStyle = a; c.fillRect(-W, -H, W * 3, H + t0);
      const b0 = g.bot - 26 * u;
      if (H - g.bot > 30) { const b = c.createLinearGradient(0, b0, 0, g.bot + 34 * u); b.addColorStop(0, 'rgba(38,16,66,0)'); b.addColorStop(1, 'rgba(38,16,66,.66)'); c.fillStyle = b; c.fillRect(-W, b0, W * 3, H * 2); }
    }
    /* a stage where the held card can't go, darker; its shade ends softly, above and below and outside the outer stages */
    function shade(c, l, a) {
      const y = Y(-g.half - 71), h = (g.half * 2 + ENDS) * g.u, q = c.createLinearGradient(0, y, 0, y + h);
      for (const [at, part] of [[0, 0], [0.05, 1], [0.95, 1], [1, 0]]) q.addColorStop(at, `rgba(24,12,44,${a * part})`);
      fill(c, l, q, y, h);
    }
    /* a stage's own ground in one color; on a wide window it fades out beside the first and the last stage */
    function fill(c, l, col, y, h) {
      const side = l === only[0] ? -1 : 1, w = 5 * g.u; c.fillStyle = col; c.fillRect(g.X[l], y, g.lw, h);
      if (l === only[0] || l === only[only.length - 1]) for (let i = 0; i < 6; i++) { c.globalAlpha = 1 - (i + 0.5) / 6; c.fillRect(side < 0 ? g.X[l] - (i + 1) * w : g.X[l] + g.lw + i * w, y, w, h); }
      c.globalAlpha = 1;
    }
    /* the little rides between the stages: some go round and round, some there and back, slowly and for ever. They come out from
       under the names and go away before the hand */
    function drawCars(c) {
      const u = g.u, up = Math.max(PARK_MID * u, g.mid + 12) / PARK_MID, down = Math.max((PARK_H - PARK_MID) * u, H - g.mid + 12) / (PARK_H - PARK_MID);
      for (const [name, x, a, b, sec, from, round] of Art.cars(o.arena)) {
        const f = (NOW / 1000 / sec + from) % 1, y = lerp(a, b, round ? f : (1 - Math.cos(2 * Math.PI * f)) / 2) - PARK_MID;
        const at = g.mid + y * (y < 0 ? up : down), seen = o.demo ? 1 : clamp((at - g.top) / u / 24 + 0.6, 0, 1) * clamp((g.bot - at) / u / 24, 0, 1);
        if (seen > 0) { c.globalAlpha = seen; shelf.paint(c, 'car/' + name, g.x1 + x * u, at, u); }
      }
      c.globalAlpha = 1;
    }
    const loss = (s, l) => (m ? 1 - m.hp[s][l] / m.max[s] : 0);
    /* the tents that nothing touches lie with the ground (R.Calm, calm.js: in the module's second file, so a new player's first board stands without) */
    let calm = null, lined = [], ranks = [];
    const calms = () => {
      if (!m || !g || surface !== own || !own || own.sinks !== true || U.size > 40 || !calm && !R.Rest.here()) return false;
      if (!calm) calm = R.Calm({ only, me, tosses, struck, shown, tents, tentStep, barAt, show, drawTent, again });
      calm.sees(m, g, NOW, dens, own, kit); return true;
    };
    const gens = () => calm ? calm.gen : 0;
    function drawRides() {
      let key = shelf.gen + '|' + marksGen + '|' + camKey + '|' + gens() + '|';
      for (const l of only) if (m && !m.open[l]) key += (Math.min(NOW - shutAt[l], ROOF_AT + ROOF_MS) | 0) + (m.hp[me][l] > 0 ? 'b' : m.hp[1 - me][l] > 0 ? 'r' : 'x'); else key += '-';
      if (key === rideKey) return;
      rideKey = key;
      const c = begin(layers.rides), u = g.u;
      for (const l of only) if (!m || m.open[l]) {
        for (let v = 0; v < 2; v++) shelf.paint(c, 'pool/' + v, g.cx[l], Y(g.foot[v]), u);
        const on = list && list.find((q) => q.k === 'stage' && q.l === l);
        if (on && on.on === 'no') { shade(c, l, 0.42); }
        else if (on && on.on === 'here') tint(c, l, 'rgba(120,214,255,.42)');
        else if (on && list.some((q) => q.k === 'stage' && q.on === 'here')) { shade(c, l, 0.16); }
      }
      for (const l of only) if (m && !m.open[l]) won(c, l, NOW - shutAt[l]);
      if (!m) return;
      /* (the tents and signs that lie with the ground, over the floors and the shades as they are among the fighters; on plain canvases none does, and drawFighters takes them all back) */
      if (calms()) calm.lay(c);
    }
    /* the viewer's own half of a stage in light, soft at both ends */
    function tint(c, l, col) {
      const y0 = g.mid - 14 * g.u, y1 = Y(g.half), clear = col.replace(/[\d.]+\)$/, '0)'), q = c.createLinearGradient(0, y0, 0, y1);
      q.addColorStop(0, clear); q.addColorStop(0.12, col); q.addColorStop(0.9, col); q.addColorStop(1, clear); fill(c, l, q, y0, y1 - y0);
    }
    /* a won stage: the viewer is always below the rival, in both seats and in a replay. On a shared stage the two halves
       unfold in opposite directions, with blue on the left and red on the right */
    function won(c, l, t) {
      const mine = m.hp[1 - me][l] <= 0, foes = m.hp[me][l] <= 0, a = outC(clamp(t / FLOOR_MS, 0, 1)), b = inOut(clamp((t - ROOF_AT) / ROOF_MS, 0, 1));
      const y0 = Y(-g.half) - 75 * g.u, tall = (g.half * 2 + 148) * g.u;
      for (const v of [0, 1]) if (v ? foes : mine) {
        const fromTop = v === 1, x0 = mine && foes && v ? 0.5 : 0, x1 = mine && foes && !v ? 0.5 : 1;
        c.globalAlpha = 0.9; const here = shelf.roll(c, 'floor/' + v, g.cx[l], y0, tall, g.u, a, fromTop, x0, x1, true); c.globalAlpha = 1; // the floor shows a little through it
        if (!here) { const w = g.lw - 10 * g.u; c.globalAlpha = 0.86; c.fillStyle = v ? '#e8283c' : '#1668e8'; c.fillRect(g.cx[l] + (x0 - 0.5) * w, fromTop ? y0 : y0 + tall * (1 - a), (x1 - x0) * w, tall * a); c.globalAlpha = 1; } // its picture is still on its way: the stage is the winner's color all the same
        shelf.roll(c, 'roof/' + v, g.cx[l], y0, tall, g.u, b, fromTop, x0, x1);
      }
    }
    function drawFig(c, r, h, white) {
      shelf.draw(c, r.key, r.cell ?? r.i, h, h * dens, r.back);
      if (white > 0.02) { c.globalCompositeOperation = 'lighter'; const a = c.globalAlpha; c.globalAlpha = a * Math.min(1, white); shelf.draw(c, r.key, r.cell ?? r.i, h, h * dens, r.back); c.globalAlpha = a; c.globalCompositeOperation = 'source-over'; }
    }
    /* a body in its place, turned round its middle and squashed: everything that is on it goes with it */
    function stance(c, x, y, h, sx, sy, rot) {
      c.translate(x, y);
      if (rot) { c.translate(0, -h * 0.45); c.rotate(rot); c.translate(0, h * 0.45); }
      if (sx !== 1 || sy !== 1) c.scale(sx, sy);
    }
    function put(c, r, x, y, h, sx, sy, rot, white, hold) {
      c.save(); stance(c, x, y, h, sx, sy, rot);
      if (hold && !hold.at[3]) inHand(c, r, h, hold);
      drawFig(c, r, h, white);
      if (hold && hold.at[3]) inHand(c, r, h, hold);
      c.restore();
    }
    /* the paint it is about to throw, behind its fingers (the drawing has a hole there) or in front of it: it swells up in the paw or on the scoop and
       quivers like something wet */
    function inHand(c, r, h, q) {
      const [x, y, w0] = q.at, w = w0 * (r.more ? MORE : 1), k = outC(clamp(q.t / 95, 0, 1)), j = Math.sin(q.t / 21) * 0.09 * (1 - q.t / (WIND * 1.4));
      if (q.how.kind === 'drops') { for (let i = -1; i < 2; i++) shelf.lump(c, 'ball', r.v, (x + i * w * 0.42) * h, (y - Math.abs(Math.sin(q.t / 40 + i)) * 0.04) * h, w * h * lerp(0.35, 0.46, k), 0, 1 + j, 1 - j); return; }
      shelf.lump(c, q.how.kind, r.v, x * h, y * h, w * h * lerp(0.76, 1, k), 0, 1 + j, 1 - j);
    }
    const tentStep = (v, l) => { const f = loss(v ? 1 - me : me, l), n = shelf.steps; return f <= 0 ? 0 : f >= 1 ? n - 1 : 1 + Math.min(n - 3, Math.floor(f * (n - 2))); };
    function drawTent(c, l, v) {
      if (!v) drawToss(c, l, v, true); // its doorway looks away from the viewer: the paint comes up behind the roof
      const f = loss(v ? 1 - me : me, l), t = NOW - struck[v][l], hit = t < 260 ? 1 - t / 260 : 0, i = tentStep(v, l);
      if (f > 0.33) shelf.ahead(); // its long tent may be needed soon
      c.save(); c.translate(g.cx[l], Y(g.foot[v]));
      if (hit) { c.rotate(Math.sin(t / 30) * 0.018 * hit); c.scale(1 + 0.025 * hit, 1 - 0.04 * hit); }
      const puff = tosses[v][l].puff; if (puff) c.scale(1 - 0.03 * puff, 1 + 0.055 * puff);
      shelf.paint(c, 'tent/' + v + '/' + i, 0, 0, g.u); c.restore();
    }
    /* what a fighter had at first, a shield too, and the share of it that is gone: its bar and the paint on it say the same */
    // A shield bearer won over by the Conductor starts on its new side without a shield.
    const whole = (q) => q.max + (q.c.shieldM && !q.wo ? R.Core.scale(q.c.shieldM, q.z) : 0), lost = (q) => Math.max(0, 1 - (q.hp + q.sh) / whole(q));
    const aboveStain = (r) => r.v && r.n && r.hold && r.hold.at[3] && lost(r.u) > 0;
    /* WHAT STANDS KEEPS ITS PIECES. Most of what a board draws lies where the picture before had it, number for number: the puddle and the
       shadow under a fighter, the fighter between two throws, its bar. So whatever is drawn remembers what it was drawn from and where its
       pieces lie in the layer's list, and the stage leaves those that are the same lying there instead of writing them anew (Painter.stand).
       A view: the list a layer was drawn into last, and what it was drawn for. stays: this list comes right after it, for the same */
    function view() { return { list: -1, kit: null, dens: 0, x: 0, y: 0, z: 0, art: -1 }; }
    function stays(q, c) {
      const same = q.list === c.list - 1 && q.kit === kit && q.dens === dens && q.x === camera.x && q.y === camera.y && q.z === camera.z && q.art === shelf.turn;
      q.list = c.list; q.kit = kit; q.dens = dens; q.x = camera.x; q.y = camera.y; q.z = camera.z; q.art = shelf.turn; return same;
    }
    /* Everybody's own colour on the floor under it, and its shadow. The two lie in two pictures, and one after the other they were 144
       changes of picture with 72 fighters, which the stage then had to sort out again (Layer._join: a twentieth of the picture's work). So
       first the puddles of as many as there are before a puddle lies on a shadow already among them, a row or more, then their shadows:
       what lies over what is the same */
    const dark = []; // (the shadows since the last turn: left, top, right, bottom, and the lowest bottom so far)
    function floor(c, all, still, list) {
      const out = shelf.reach, before = list - 1; let from = 0;
      const lay = (to) => {
        for (let pass = 0; pass < 2; pass++) for (let i = from; i < to; i++) {
          const r = all[i], b = r.floor, at = c.drawn;
          if (b.same && b.at[pass] === at && c.stand(1)) continue;
          if (pass) kit.stamp(c, 'shadow', b.px - b.w * 0.36, b.y - b.w * 0.1, b.w * 0.72, b.w * 0.2); else shelf.puddle(c, b.v, b.x, b.y, b.w, 0.85);
          b.at[pass] = c.drawn > at ? at : -1;
        }
        from = to; dark.length = 0;
      };
      for (let i = 0; i < all.length; i++) {
        const r = all[i], w = r.w * 1.16, b = r.floor || (r.floor = { list: -1, at: [-1, -1], same: false, v: 0, x: 0, y: 0, w: 0, px: 0 });
        b.same = still && b.list === before && b.x === r.x && b.y === r.y && b.w === w && b.px === r.px && b.v === r.v;
        b.list = list; b.x = r.x; b.y = r.y; b.w = w; b.px = r.px; b.v = r.v;
        const x0 = r.x + out[0] * w - 2, y0 = r.y + out[1] * w - 2, x1 = r.x + out[2] * w + 2, y1 = r.y + out[3] * w + 2;
        /* (everybody comes from the back to the front: behind the shadows that end above this puddle there is none that reaches it) */
        for (let k = dark.length - 5; k >= 0 && dark[k + 4] > y0; k -= 5) if (x0 < dark[k + 2] && x1 > dark[k] && y0 < dark[k + 3] && y1 > dark[k + 1]) { lay(i); break; }
        const k = dark.length, low = r.y + w * 0.1; dark.push(r.px - w * 0.36, r.y - w * 0.1, r.px + w * 0.36, low, k && dark[k - 1] > low ? dark[k - 1] : low);
      }
      lay(all.length);
    }
    const figs = view(), rides = [[], []]; // (the tents among them)
    function drawFighters(order, arriving) {
      const all = [];
      for (const r of order) { pose(r); if (r.n) all.push(r); }
      toss();
      if (calm && calm.back(calms())) drawRides();
      for (const r of order) if (r.from) { r.aims = aimsAt(r); r.aim = r.aims[0]; r.far = passed(r); }
      const stand = all.slice();
      for (const l of only) if (m.open[l]) for (const v of [0, 1]) { const t = rides[v][l] || (rides[v][l] = Object.assign(being(0, '', 0, v), { tent: true, l })); t.y = Y(g.foot[v]); all.push(t); }
      for (let i = ghosts.length - 1; i >= 0; i--) {
        const r = ghosts[i], t = NOW - r.end, ko = r.how === 'ko';
        if (t > KO_MS || (r.intercepted && !m.open[r.l])) { ghosts.splice(i, 1); continue; }
        if (t > (r.intercepted ? HURT_MS : ko ? 110 : 180)) continue;
        r.alpha = ko ? 1 : 1 - t / 180;
        r.white = ko ? 0.4 * Math.max(0, 1 - t / 110) : 0;
        all.push(r);
      }
      for (const q of arriving) if (m.open[q.l]) { emerge(q); if (q.alpha > 0) all.push(arrival(q)); }
      all.sort((a, b) => (a.sortY === undefined ? a.y : a.sortY) - (b.sortY === undefined ? b.y : b.sortY));
      lined = order; ranks = all;
      const c = begin(layers['pk-fig']); paintFigs(c, stand, stays(figs, c));
    }
    /* the cars, what lies under everybody, and everybody from the back to the front (`ranks`). `still`: the list before was written for the same place */
    function paintFigs(c, stand, still) {
      const list = c.list, before = list - 1, many = lined.length > 16, low = calms() ? calm : null;
      if (!still) stays(figs, c);
      drawCars(c); floor(c, stand, still, list);
      for (const r of ranks) {
        if (r.tent) { const at = c.drawn; if (!low || !low.lies(r.v, r.l, 0)) drawTent(c, r.l, r.v); if (low) low.stood(c, at, r.v, r.l, 0); continue; }
        const alpha = r.alpha === undefined ? 1 : r.alpha, flies = r.from && !r.far, hold = aboveStain(r) ? null : r.hold; // (a grip over a stained body goes on the top layer once, after the stain pass)
        if (!flies && !hold && !(r.white > 0.02)) { // (it does nothing that moves: only its drawing)
          const i = r.cell ?? r.i, b = r.body || (r.body = { list: -1, at: 0, k: 0, i: 0, x: 0, y: 0, h: 0, sx: 0, sy: 0, rot: 0, alpha: 0, back: false }), at = c.drawn;
          const same = still && b.list === before && b.at === at && b.i === i && b.x === r.px && b.y === r.py && b.h === r.h && b.sx === r.sx && b.sy === r.sy && b.rot === r.rot && b.alpha === alpha && b.back === r.back;
          b.list = list; if (same && c.stand(b.k)) continue;
          c.globalAlpha = alpha; put(c, r, r.px, r.py, r.h, r.sx, r.sy, r.rot, 0, null); c.globalAlpha = 1;
          b.at = at; b.i = i; b.x = r.px; b.y = r.py; b.h = r.h; b.sx = r.sx; b.sy = r.sy; b.rot = r.rot; b.alpha = alpha; b.back = r.back; b.k = c.drawn - at;
          continue;
        }
        c.globalAlpha = alpha;
        if (flies) fly(c, r, many);
        put(c, r, r.px, r.py, r.h, r.sx, r.sy, r.rot, r.white, hold); c.globalAlpha = 1;
      }
    }
    /* who is coming, as one of those that are drawn */
    function arrival(q) {
      const r = being(0, q.key, q.s, q.v);
      r.y = q.y; r.h = q.h; r.w = q.w; r.px = q.px; r.py = q.py; r.back = q.back; r.l = q.l; r.mirror = q.mirror; r.sx = q.sx; r.sy = q.sy; r.i = q.i; r.sortY = q.sortY; r.alpha = q.alpha; return r;
    }
    /* somebody is coming out of its tent: ears first over the roof, or through the doorway, in two hops, growing with each */
    function emerge(q) {
      const p = outC(clamp(1 - ((q.e.t - T) * 100) / RISE, 0, 1)), v = q.v, at = q.at, e = born(q, q.nth, q.e.draw ? q.c.count || 1 : 1), u = g.u;
      q.back = !v; q.i = q.rot = q.white = 0; q.sx = q.mirror ? -1 : 1; q.sy = 1;
      if (at) { // off the one that brings it, in one hop; the phoenix gets up in its fire's last moment
        q.px = lerp(at.x0, at.x, p); q.py = lerp(at.y0, at.y, p) - (at.still ? 0 : Math.sin(p * Math.PI) * 16 * u); q.h *= at.still ? 1 : lerp(0.5, at.k, p); q.sortY = at.y + 1; q.alpha = at.still ? clamp((p - 0.7) / 0.3, 0, 1) : clamp(p * 5, 0, 1);
        return;
      }
      const y0 = Y(g.foot[v]) - (v ? 0 : 3 * u), k = lerp(v ? 0.28 : 0.5, e.k, p);
      q.px = lerp(g.cx[q.l], e.x, p); q.py = lerp(y0, e.y, p) - Math.abs(Math.sin(p * Math.PI * 2)) * 5 * u; q.h *= k; q.sortY = Y(g.foot[v]) + (v ? 1 : -1);
      q.alpha = p <= 0 ? 0 : v ? clamp(p * 5, 0, 1) : 1;
    }

    // ---- the paint in the air -----------------------------------------------------------------------------------------
    /* every hit of a fighter is paint it throws: a drop with a tail that leaves its hand, a splat where it lands. While it flies it goes
       to whomever its card hits (Match.whom: as a rule the first on the other side now, or whoever will have come there by then), or to the tent. Whom it HITS the rules say, in the very
       moment they count it (`swing`), and there it lands. A rival throws towards us, its paint is in front of everybody. The viewer's own
       throw away from us: their paint is BEHIND the thrower, its hat and its ears, until it has come out above them */
    const REACH = 22 * 0.74; // from a splat's middle to the ends of its arms, in the board's units, at size 1
    /* where paint lands on a body so that its face stays free, for a height of 1: [x, y from its feet, how far it reaches]. Under the
       chin; whoever has its face low down gets it beside the face or above it, where there is more room */
    const BEHIND = [0, -0.24, 0.27];
    function place(A, i, back) {
      if (back) return BEHIND; const at = A.places; if (at[i]) return at[i];
      const f = Art.face(A.key, i); let q = BEHIND;
      if (f) {
        const [l, r, up] = A.reach, chin = -f.y - f.r, room = [[0, -chin * 0.44, clamp(chin * 0.52, 0, 0.34) * 1.3, 1.3], [0, -(up + f.r - f.y) / 2, (up - f.r + f.y) / 2 * 0.92, 1], [(l + f.x - f.r) / 2, f.y, (f.x - f.r - l) / 2 * 0.92, 1], [(r + f.x + f.r) / 2, f.y, (r - f.x - f.r) / 2 * 0.92, 1]];
        q = room.reduce((a, b) => (b[2] > a[2] + 0.01 ? b : a)); q = [q[0], q[1], clamp(q[2] / q[3], 0.08, 0.32)];
      }
      return (at[i] = q);
    }
    /* the mark of the n-th throw of r: on `foe`, somebody of the other side as it stands in this picture, or on the tent */
    function mark(r, foe, n, lane = r.l) {
      const a = rnd(r.sd * 3 + n) - 0.5, b = rnd(r.sd * 7 + 5) - 0.5;
      if (!foe) return { x: g.cx[lane] + a * 44 * g.u, y: Y(g.foot[1 - r.v]) - (22 + 14 * b) * g.u, size: 1, id: 0 };
      const [x, y, w] = place(waysOf(foe), foe.cell ?? foe.i ?? 0, foe.back);
      return { x: foe.px + ((foe.mirror ? -x : x) + a * 0.5 * w) * foe.h, y: foe.py + y * foe.h, size: clamp((foe.h * w) / (REACH * g.u), 0.3, 1.25), id: foe.id };
    }
    const MANY = 5; // a throw at everybody: so many lumps at most are drawn in the air
    function aimsAt(r) {
      const n = Math.ceil((T - r.u.start) / 10 - 1e-6), line = m.army[1 - r.s][r.l];
      if (r.c.raid) { r.lob = !!line.length; return [mark(r, null, n)]; }
      // A performer due on the impact beat joins before throws resolve. Use its place in the same line as the preview.
      const by = T - r.p / 100 + 1e-6;
      let targets = line;
      for (const q of coming) if (q.s !== r.s && q.l === r.l && q.e.t <= by) {
        if (targets === line) targets = line.slice();
        targets.splice(q.before + targets.length - line.length, 0, q);
      }
      const foes = m.whom(r.u, targets);
      r.lob = targets.length > 1 && foes.length === 1 && foes[0] !== targets[0];
      if (!foes.length) return [mark(r, null, n)];
      return foes.slice(0, MANY).map((q, i) => {
        if (!q.e) return mark(r, U.get(q.id), n + i);
        const p = born(q, q.nth, q.e.draw ? q.c.count || 1 : 1);
        return mark(r, { key: q.key, i: 0, back: !q.v, mirror: q.mirror, px: p.x, py: p.y, h: q.tile * p.k, id: 0 }, n + i);
      });
    }
    /* one throw in the air, k of its way (0 to 1): it leaves the paw where the drawing has it, stretches, swings back into shape and
       pulls its drops behind it. A heap from a scoop flies high and tumbles a little, a ball goes straight */
    const HEAD = 24; // the drop's head on its picture, in the board's units
    const MORE = 1.34; // the paint of a fighter that hits harder
    const LOB = 0.3; // how high a throw goes that has to pass over somebody (the others: up to 0.16)
    /* its way: from the hand to the mark, in an arc. Filled anew for each throw (`track`), then read at any point f of it, 0 to 1 */
    const path = { thrown: false, x0: 0, y0: 0, X: 0, Y1: 0, up: 0, peak: 0, d: 0, delay: false, bend: 0 };
    /* how high the arc over X, Y1 is */
    const arcOf = (r, how, X, Y1) => Math.max(how ? how.arc : 0, r.lob ? LOB : 0) * (Math.hypot(X, Y1) + 30 * g.u);
    function track(r, how, aim = r.aim) {
      const u = g.u, q = r.from, x0 = g.cx[q.l] + q.x * u, y0 = g.mid + q.y * u, X = aim.x - x0, Y1 = aim.y - y0, up = arcOf(r, how, X, Y1);
      const h = q.height * u, room = q.w * u * 0.56;
      // Wind-ups over the head need their turn later on short throws. On a diagonal let a side-arm
      // throw clear its own hand before it cuts across the lane. Both arcs end at the actual mark.
      const reach = clamp((how?.bend || 0) * h * (q.mirror ? -1 : 1), Math.min(0, room - x0), Math.max(0, W - room - x0));
      path.x0 = x0; path.y0 = y0; path.X = X; path.Y1 = Y1; path.up = up; path.thrown = !!(r.v && how);
      if (path.thrown) {
        path.peak = clamp(0.55 * h / Math.max(0.1, Y1 - 2.5 * up), 0.14, 0.55);
        path.d = reach * clamp(1.25 - Math.abs(how.at[2][0]) * 1.5, 0.15, 1);
      } else { path.delay = reach * X < 0; path.bend = reach * (256 / 27); }
      return path;
    }
    const py = (f) => path.y0 + path.Y1 * f - 4 * path.up * f * (1 - f);
    function px(f) {
      const { x0, X, d, peak } = path;
      if (!path.thrown) return x0 + X * (path.delay ? f * f : f) + path.bend * f * (1 - f) ** 3;
      if (f < peak) { const a = f / peak; return x0 + d * a * (2 - a); }
      const b = (f - peak) / (1 - peak);
      return x0 + d + (X - d) * b * b * (2 - b);
    }
    // The streak points along the instantaneous velocity of its head.
    function vx(f) {
      const { X, d, peak } = path;
      if (!path.thrown) return X * (path.delay ? 2 * f : 1) + path.bend * (1 - f) ** 2 * (1 - 4 * f);
      if (f < peak) return 2 * d * (1 - f / peak) / peak;
      const b = (f - peak) / (1 - peak);
      return (X - d) * b * (4 - 3 * b) / (1 - peak);
    }
    function passed(r) { // an exposed release stays in front. A hidden one comes out beyond the silhouette.
      const q = r.from; if (r.v || q.how?.at[2][3]) return true;
      const k = way(r); if (k > 0.75) return true;
      const y0 = g.mid + q.y * g.u, Y1 = r.aim.y - y0, up = arcOf(r, q.how, r.aim.x - (g.cx[q.l] + q.x * g.u), Y1);
      return y0 + Y1 * k - 4 * up * k * (1 - k) + q.w * g.u < r.py - r.h * 1.04;
    }
    function fly(c, r, many) { for (const aim of r.aims) lump(c, r, many || aim !== r.aim, aim, aim === r.aim ? 1 : 0.72); }
    function lump(c, r, many, aim, part) {
      const u = g.u, k = way(r), q0 = r.from, how = q0.how, { Y1, up } = track(r, how, aim);
      const size = part * (q0.more ? MORE : 1) * q0.w / HEAD, s = size * lerp(1, r.v ? 1.06 : 0.84, k), turn = Math.atan2(Y1 - 4 * up * (1 - 2 * k), vx(k)), q = Math.exp(-5 * k) * Math.sin(14 * k), wide = 1 - 0.2 * q, tall = 1 + 0.34 * q, along = turn + (r.v ? -Math.PI / 2 : Math.PI / 2);
      if (q0.more || r.c.slow) (r.air = r.air || []).push({ x: px(k), y: py(k), a: turn, w: u * s * HEAD, more: q0.more, cold: r.c.slow > 0, k });
      if (how && k < 0.15 && how.kind === 'ball') { shelf.lump(c, 'ball', r.v, px(k), py(k), u * s * HEAD, along, wide, tall); return; } // still the ball of its paw
      if (how && how.kind === 'drops') { // three fat drops, one behind the other
        for (let i = 2; i >= 0; i--) { const f = k - 0.09 * i; if (f >= 0) shelf.lump(c, 'ball', r.v, px(f) + [0, -5, 5][i] * u * s * Math.sin(Math.PI * Math.min(1, f + 0.15)), py(f), u * s * HEAD * [0.62, 0.5, 0.4][i], along, wide, 1.25 * tall); }
        return;
      }
      if (!how || how.kind === 'ball') { shelf.shot(c, r.v, px(k), py(k), turn, u * s * (how ? 1 : clamp(k * 6, 0.4, 1)), wide, lerp(0.6, 1, clamp(k * 2.5, 0, 1))); return; }
      if (!many) for (let i = 1; i < 4; i++) { const f = k - 0.055 * i - 0.03; if (f > 0) shelf.lump(c, 'ball', r.v, px(f) + Math.sin(i * 2.4) * 3.4 * u, py(f) + 2 * i * i * k * u, u * s * HEAD * (0.3 - 0.06 * i)); }
      shelf.lump(c, how.kind, r.v, px(k), py(k), u * s * HEAD, along + Math.sin(k * 7) * 0.25, wide, (r.v ? 1.1 : 1.25) * tall);
    }
    /* ---- THE TENTS THROW TOO: once a second, at whom the rules' tentFoes() names. It is seen as a performer's throw is: the paint is on its way before
       the moment in which the rules count it, and lands in it. It is small and of the tent's own colour, and it leaves a tent that ducks and hops a little for it: the
       rival's out of the doorway, the viewer's own (which shows its back) from behind the roof.
       `tosses` keeps what is on its way, and nothing is made anew for it: each lump knows whom it flies to and stays on that one's heels. Whoever falls or is pushed
       away under it leaves it the place where it stood; whoever comes in late has one thrown after it, faster; nobody is thrown at whom the rules don't hit.
       A throw at one alone stays ONE lump: when another is the one to be hit now, it turns to that one as long as there is time */
    const lump0 = () => ({ id: 0, c: null, slot: 0, reseat: false, t0: 0, x: 0, y: 0, size: 0, lost: false, turn: -1e9 }), NONE = [];
    const tosses = [0, 1].map(() => [0, 1, 2].map(() => ({ beat: -1, n: 0, k: 0, all: 0, puff: 0, size: 0, lane: 0, list: Array.from({ length: TOSS }, lump0) })));
    const dots = []; let dotAt = 0;
    const GAPE = [47, 9]; // where the paint leaves a tent, units above its foot: the top of a roof, a doorway
    /* where on a body a tent's paint lands: a little beside a performer's, and its face stays free too. Into q, in the board's units from the middle of stage l; `k`: how far it gets there from where q was */
    function bodyOf(q, l, sd, A, i, back, mirror, px, py, h, k = 1) {
      const [x, y, w] = place(A, i, back), side = (sd * 7) % 3 - 1;
      q.x = lerp(q.x, (px + ((mirror ? -x : x) + (side || 0.4) * 0.5 * w) * h - g.cx[l]) / g.u, k); q.y = lerp(q.y, (py + (y - 0.12 * w * side) * h - g.mid) / g.u, k); q.size = clamp((h * w) / (REACH * g.u), 0.42, 1.1);
    }
    const body = (q, l, r, k) => bodyOf(q, l, r.sd, waysOf(r), r.cell ?? r.i ?? 0, r.back, r.mirror, r.px, r.py, r.h, k);
    const seen = (f) => f.e || U.get(f.id)?.n; // (`e`: it is still coming)
    /* somebody who lands in the very moment of the throw is hit as well */
    const lands = (p, l, s, beat) => p.l === l && p.s === s && p.n > 0 && p.e.t <= beat;
    /* the i-th of `all` has a lump, or a mark, of its own where there are only `most` */
    const chosen = (i, all, most) => all <= most || Math.floor((i * most) / all) !== Math.floor(((i - 1) * most) / all);
    /* how a tent ducks (-1) and jumps (1), ms since its paint has left it */
    const jump = (ms) => (ms < -PUFF || ms > 330 ? 0 : ms < 0 ? -outC(1 + ms / PUFF) : ms < 90 ? lerp(-1, 1, ms / 90) : Math.cos(((ms - 90) / 240) * Math.PI * 1.5) * (1 - (ms - 90) / 240));
    function toss() {
      const throws = m.R.tentM > 0 && m.win === null, beat = (Math.floor(T / 10 + 1e-6) + 1) * 10, k = 1 + (T - beat) * 100 / FLY, most = ladder.effects ? TOSS : TOSS / 2;
      for (const l of only) for (let v = 0; v < 2; v++) {
        const q = tosses[v][l], s = v ? me : 1 - me, open = throws && m.open[l];
        if (q.beat !== beat || !open) { // the last one has landed: on the ground, where nobody stands any more
          const late = (T - q.beat) * 100, hit = open && q.n && late < SPLAT ? volleys.find((e) => e.t === q.beat && e.l === l && e.s !== s) : null;
          for (let i = 0; i < q.n && open && late < SPLAT; i++) { const b = q.list[i]; if (b.id && (b.lost || !hit || !hit.to.includes(b.id))) { const d = dot(v, l, b.id, late); d.foe = 0; d.x = b.x; d.y = b.y; d.size = b.size; } }
          q.beat = beat; q.n = 0;
        }
        // Two houses can send the same helper on one beat. Distinguish arrivals by their order
        // on this side of this stage, without counting standing fighters or later arrivals.
        let line = open ? m.army[s][l] : NONE, slot = 0;
        if (open) for (const p of coming) if (lands(p, l, s, beat)) {
          if (line === m.army[s][l]) line = line.slice();
          p.slot = slot++; line.splice(R.Core.seat(line, p.c), 0, p);
        }
        const foes = open ? m.tentFoes(1 - s, l, line) : NONE;
        q.k = k; q.all = 0; for (const f of foes) if (seen(f)) q.all++;
        const want = q.all || q.n ? jump(k * FLY) : 0;
        q.puff = Math.abs(want - q.puff) < 0.02 || first ? want : q.puff + (want - q.puff) * Math.min(1, Math.max(0, NOW - was) / 30);
        if (k < 0 || !open) continue;
        if (!q.n) { q.size = q.all < 4 ? 0.46 : q.all < 7 ? 0.38 : 0.34; q.lane = q.all > 1 ? 0 : (m.army[1 - s][l].length ? 1.27 : 0.4) * (l === 1 === !v ? 1 : -1); } // (a lump alone goes round the heads of its own side)
        let i = 0;
        if (k <= 0.7) for (const f of foes) if (seen(f) && chosen(i++, q.all, most) && !after(q, f)) { // too late, and nobody would see a throw any more: whoever comes now is marked all the same
          if (q.all < 2 && q.n === 1 && !f.e) { const b = q.list[0]; b.id = f.id; b.turn = NOW; break; }
          if (q.n >= most) break; // (more than `most` when the phone has just got into trouble under it)
          const b = q.list[q.n++]; b.id = f.e ? 0 : f.id; b.c = f.c; b.slot = f.slot; b.t0 = k; b.lost = false; b.turn = -1e9;
          if (f.e) comingMark(b, l, f);
        }
        for (let i = 0; i < q.n; i++) {
          const b = q.list[i], r = b.id && U.get(b.id);
          if (!b.id) {
            if (b.reseat) for (const f of foes) if (f.e && b.c === f.c && b.slot === f.slot) { comingMark(b, l, f); break; }
            continue;
          }
          b.lost = !r || r.l !== l; if (!b.lost && r.n) body(b, l, r, NOW - b.turn < TURN ? Math.max(0, NOW - was) / Math.max(1, b.turn + TURN - was) : 1); // (it turns evenly, and is there after TURN however that one walks)
        }
      }
    }
    // Aim at an arrival once, and again if the screen turns while the paint is in the air.
    function comingMark(b, l, f) {
      const at = born(f, f.nth, f.e.draw ? f.c.count || 1 : 1);
      bodyOf(b, l, f.nth + 1, Art.ways(f.key, !f.v), 0, !f.v, f.mirror, at.x, at.y, f.tile * at.k);
      b.reseat = false;
    }
    /* a lump is on its way to this one already (who is still coming has no number yet) */
    function after(q, f) { for (let i = 0; i < q.n; i++) { const b = q.list[i]; if (f.e ? !b.id && b.c === f.c && b.slot === f.slot : b.id === f.id) return true; } return false; }
    /* what tent v of stage l throws: `near` the tent, or on its way. Its own tent hides the viewer's paint until it is over the roof */
    function drawToss(c, l, v, near) {
      const q = tosses[v][l], u = g.u, ms = q.k * FLY, x0 = g.cx[l], y0 = Y(g.foot[v]) - GAPE[v] * u;
      if (near && ms > -110 && ms < 0 && q.puff < 0) { const w = outC(1 + ms / 110), j = 0.1 * Math.sin(ms / 14); shelf.lump(c, 'ball', v, x0, y0 - (v ? 0 : 6 * u * w), (v ? 11 : 14) * u * w, 0, 1 + j, 1 - j); } // it wells up in there first
      if (ms < 0) return;
      for (let i = 0; i < q.n; i++) {
        const b = q.list[i], k = clamp((q.k - b.t0) / (1 - b.t0), 0, 1), X = b.x * u, Y1 = g.mid + b.y * u - y0, up = 0.13 * (Math.hypot(X, Y1) + 30 * u), y = y0 + Y1 * k - 4 * up * k * (1 - k);
        if ((!v && y > Y(g.foot[0]) - 66 * u) !== near) continue;
        /* they fan out and close again over their marks: past the heads of whoever stands in between, and never out of the stage */
        const side = (!i && q.lane) || ((Math.abs(b.x) > 9 ? b.x > 0 : i & 1) ? 1 : -1), bend = clamp(X / 2 + side * (15 + 5 * (i >> 1)) * u, -44 * u, 44 * u) - X / 2;
        shelf.shot(c, v, x0 + X * k + bend * Math.sin(Math.PI * k), y, Math.atan2(Y1 - 4 * up * (1 - 2 * k), X + bend * Math.PI * Math.cos(Math.PI * k)), u * q.size * lerp(0.66, 1, clamp(k * 5, 0, 1)), 1, lerp(0.6, 0.95, clamp(k * 2.5, 0, 1)));
      }
    }
    /* what it leaves: a splat a third as large as a performer's, gone before the next one */
    function dot(v, l, id, late) { const q = dots.length < DOTS * 6 ? dots[dots.push({ at: 0, v: 0, l: 0, n: 0, foe: 0, x: 0, y: 0, size: 1 }) - 1] : dots[dotAt++ % dots.length]; q.at = NOW - late; q.v = v; q.l = l; q.n = id % 3; q.foe = id; return q; }
    function drawDots(c) {
      const u = g.u;
      for (const q of dots) {
        const t = (NOW - q.at) / DOT, r = q.foe ? U.get(q.foe) : null; if (t < 0 || t >= 1 || q.foe && !r?.n) continue;
        c.globalAlpha = t < 0.6 ? 1 : (1 - t) / 0.4;
        shelf.splat(c, q.v, q.n, (r ? r.px : g.cx[q.l]) + q.x * u, (r ? r.py : g.mid) + q.y * u, u * q.size * 0.36 * (t < 0.25 ? 0.6 + 1.8 * t : 1.05));
      }
      c.globalAlpha = 1;
    }
    const splats = [];
    const heavy = (n) => clamp(0.9 + n / (R.Core.SHOW * 330), 0.95, 1.75); // a splat on a tent, by what it took
    function daub(v, f, late, n, k) {
      const foe = f.id && U.get(f.id); splats.push({ at: NOW - late, v, n, size: f.size * k, x: f.x, y: f.y, tent: !f.id, foe: foe ? foe.id : 0, dx: foe ? f.x - foe.px : 0, dy: foe ? f.y - foe.py : 0 });
      if (splats.length > 60) splats.shift();
    }
    function drawPaint(order) {
      const c = layers['fx-over'].c, u = g.u, many = order.length > 16; // frame has cleared this layer already
      if (m.R.tentM > 0) { drawDots(c); for (const l of only) for (let v = 0; v < 2; v++) { if (v) drawToss(c, l, v, true); drawToss(c, l, v, false); } } // under the paint of the performers
      for (const r of order) {
        const p = r.p;
        if (aboveStain(r)) { c.save(); stance(c, r.px, r.py, r.h, r.sx, r.sy, r.rot); inHand(c, r, r.h, r.hold); c.restore(); } // paint before a body lies over the stains on it
        if (!(p >= -FLY)) continue;
        if (p < 0 && r.far && r.from) fly(c, r, many);
      }
      /* what the rules have counted since the last picture: each throw lands on the one it has hit, be it somebody who came in that very
         moment, or somebody it has knocked out, who stood here a picture ago */
      for (const e of blows) {
        const r = U.get(e.u) || gone.get(e.u), late = Math.max(0, (T - e.t) * 100);
        if (!r || !r.u || !m.open[e.l] || late >= SPLAT) continue;
        [e.to, ...(e.also || [])].forEach((id, i, ids) => {
          if (id && pops.length) {
            const j = pops.findIndex((q) => q.u === id && q.t === e.t && q.n === R.Core.share(e.n, ids.length, i));
            if (j >= 0) { pops.splice(j, 1); return; }
          }
          const foe = id ? U.get(id) || gone.get(id) : null; if (id && (!foe || foe.px === undefined)) return;
          daub(r.v, mark(r, foe, Math.round((e.t - r.u.start) / 10) + i, e.l), late, r.sd + e.t + i, (r.n > 1 ? 1.2 : 1) * (i ? 0.75 : 1) * (r.more ? 1.2 : 1) * (id ? 1 : heavy(e.n))); // (on a tent the size says how much it was: a train's is the largest)
        });
      }
      /* a Trick or an ability has reached a tent: paint on its cloth in the color of whoever did it, in the same moment on all of them */
      for (const e of inked) { // a Trick is paint too: it leaves a splat on whom it has hit
        const foe = U.get(e.u) || gone.get(e.u), late = Math.max(0, (T - e.t) * 100); if (!foe || foe.px === undefined || !m.open[foe.l] || late >= SPLAT || foe.hurt < 0) continue;
        const f = mark({ sd: foe.sd, v: 1 - foe.v, l: foe.l }, foe, e.t); daub(1 - foe.v, f, late, foe.sd + e.t, 1.3);
      }
      for (const e of daubs) if (m.open[e.l] && (T - e.t) * 100 < SPLAT) { const v = 1 - vOf(e.s); daub(v, { x: g.cx[e.l], y: Y(g.foot[1 - v]) - 27 * u, size: 1.3, id: 0 }, Math.max(0, (T - e.t) * 100), e.l + 1, 1); }
      for (const e of volleys) { // whom the tents have hit, somebody the hit has knocked out too: it stood here a picture ago
        const late = Math.max(0, (T - e.t) * 100), n = e.to.length; if (!m.open[e.l] || late >= SPLAT) continue;
        for (let i = 0; i < n; i++) {
          const id = e.to[i], r = U.get(id) || gone.get(id), j = pops.length ? pops.findIndex((q) => q.u === id && q.t === e.t && q.n === e.n) : -1;
          if (j >= 0) { pops.splice(j, 1); continue; } // its bubble has burst for it
          if (!r || !r.n || r.px === undefined || !chosen(i, n, DOTS)) continue;
          const q = dot(vOf(e.s), e.l, id, late), here = U.get(id) === r; body(q, e.l, r);
          if (here) { q.x -= (r.px - g.cx[e.l]) / g.u; q.y -= (r.py - g.mid) / g.u; } else q.foe = 0;
        }
      }
      chips.clear(); blows.length = volleys.length = daubs.length = inked.length = pops.length = 0;
      // Keep the newest six on each body or tent spot. Smaller volleys need no bookkeeping.
      const seen = splats.length > 6 ? new Map() : null;
      for (let i = splats.length - 1; i >= 0; i--) {
        const q = splats[i], t = Math.max(0, NOW - q.at) / SPLAT, foe = q.foe && U.get(q.foe);
        if (t >= 1) { splats.splice(i, 1); continue; }
        if (seen) {
          const key = q.foe || 'tent' + Math.round(q.x), n = seen.get(key) || 0;
          if (n >= 6) continue;
          seen.set(key, n + 1);
        }
        const k = t < 0.3 ? 0.55 + 1.6 * t : 1.03; c.globalAlpha = t < 0.7 ? 1 : (1 - t) / 0.3;
        const x = foe ? foe.px + q.dx : q.x, y = foe ? foe.py + q.dy : q.y;
        shelf.splat(c, q.v, q.n % 3, x, y, u * q.size * k * 0.72);
        if (foe && !many) for (let i = 0; i < 4; i++) { // and drops that fly off it to both sides and fall
          const a = [0, 3.0, -0.6, 3.8][i] + 0.4 * rnd(q.n + i) - 0.2, d = REACH * u * q.size * (0.5 + 1.35 * outC(t));
          shelf.lump(c, 'ball', q.v, x + Math.cos(a) * d, y - Math.sin(a) * d * 0.7 + 16 * u * t * t, u * q.size * (6.5 - i * 0.6) * (1 - 0.45 * t), 0);
        }
        c.globalAlpha = 1;
      }
      /* a tent has fallen: the paint bursts out of it */
      for (const l of only) if (!m.open[l] && NOW - shutAt[l] < 460) for (const v of [0, 1]) if (m.hp[v ? 1 - me : me][l] <= 0) {
        const t = (NOW - shutAt[l]) / 460; c.globalAlpha = t < 0.5 ? 1 : 2 - 2 * t; shelf.splat(c, 1 - v, l, g.cx[l], Y(g.foot[v]) - 26 * u, u * (0.9 + 0.75 * outC(Math.min(1, t * 2.4)))); c.globalAlpha = 1;
      }
      /* knocked out: a cloud with gold stars where it stood */
      for (const r of ghosts) if (r.how === 'ko') {
        const delay = r.intercepted ? HURT_MS - 70 : 0;
        if (NOW - r.end < delay) continue;
        const t = (NOW - r.end - delay) / (KO_MS - delay), k = t < 0.2 ? 0.45 + 2.9 * t : 1.03 + 0.12 * (t - 0.2);
        c.globalAlpha = t < 0.55 ? 1 : Math.max(0, 1 - (t - 0.55) / 0.45); shelf.paint(c, 'cloud', r.gx, r.gy - r.w * 0.36, (r.w / 100) * k); c.globalAlpha = 1;
      }
    }
    /* the paint a rival has taken stays on it and grows with the health it has lost; its face stays free to the last, so that everybody
       still sees who it is; the viewer's own team stays clean */
    const PAINT = { look: 'paint', lookColor: [0, 0.4, 1.08] };
    let dabbed = false; // (this picture's paint lies among the fighters as splashes: `again` draws it there once more, though the look may have come up since)
    function drawStains(order, again = false) {
      dabbed = false;
      const some = order.filter((r) => r.v && r.n && lost(r.u) > 0);
      if (!some.length) return;
      const gpu = surface.kind === 'gpu'; dabbed = again || gpu && surface.lookDrawn === false; const c = gpu && !dabbed ? layerOf('fx-look-paint', PAINT) : layers['pk-fig'].c;
      if (!c) return;
      if (dabbed) { for (const r of some) dabs(c, r, clamp(lost(r.u), 0.04, 0.985)); return; }
      for (const r of some) {
        const a = clamp(lost(r.u), 0.04, 0.985);
        if (surface.kind === 'gpu') { const f = Art.face(r.key, r.cell ?? r.i); c.globalAlpha = a; c.mark = f ? f.mark : 0; put(c, r, r.px, r.py, r.h, r.sx, r.sy, r.rot, 0); c.mark = 0; c.globalAlpha = 1; } else plainStain(c, r, a);
      }
    }
    /* the same without that look (WebGL 1): splashes that stay, more and larger ones the less health is left, on its body and never on its face */
    function dabs(c, r, a) {
      const most = Math.ceil(a * 8), s = 0.09 + 0.05 * a;
      c.save(); stance(c, r.px, r.py, r.h, r.sx, r.sy, r.rot); c.globalAlpha = 0.94;
      dabsAt(r).slice(0, most).forEach(([x, y], j) => shelf.splat(c, 0, j % 3, x * r.h, y * r.h, (s * r.h) / REACH));
      c.globalAlpha = 1; c.restore();
    }
    /* where they lie, the same in all its drawings: beside the face in every one of them, or they would come and go with each move */
    function dabsAt(r) {
      if (r.dabs && r.dabs.key === r.key) return r.dabs;
      const [x0, x1, up] = Art.reach(r.key, r.back), faces = Art.rows(r.key, r.back).map((_, i) => Art.face(r.key, i)).filter(Boolean), out = [];
      const spots = [place(waysOf(r), 0, r.back)]; for (let j = 1; j < 60; j++) spots.push([lerp(x0, x1, 0.27 + 0.46 * rnd(r.sd * 11 + j * 5)), -lerp(0.15, up * 0.8, rnd(r.sd * 5 + j * 3))]);
      for (const room of [0.11, 0.07, 0]) if (out.length < 3) for (const q of spots) if (out.length < 8 && !out.includes(q) && faces.every((f) => Math.hypot(q[0] - f.x, q[1] - f.y) >= f.r + room)) out.push(q);
      out.key = r.key; r.dabs = out; return out;
    }
    /* the same on a plain canvas: the figure once more, painted on a sheet of its own */
    function plainStain(c, r, a) {
      const k = dens, w = Math.ceil(r.h * 1.5 * k), h = Math.ceil(r.h * 1.4 * k);
      paper = paper || document.createElement('canvas');
      if (paper.width < w || paper.height < h) { paper.width = Math.max(w, paper.width); paper.height = Math.max(h, paper.height); }
      const q = paper.getContext('2d'), p = painted, cell = r.cell ?? r.i, art = shelf.turn, gen = shelf.gen;
      /* (its drawing changes some twelve times a second: in between the sheet holds it already) */
      if (p.on === paper && p.id === r.id && p.key === r.key && p.cell === cell && p.h === r.h && p.back === r.back && p.a === a && p.k === k && p.art === art && p.gen === gen && p.shelf === shelf) { layStain(c, r, k, w, h); return; }
      p.on = paper; p.id = r.id; p.key = r.key; p.cell = cell; p.h = r.h; p.back = r.back; p.a = a; p.k = k; p.art = art; p.gen = gen; p.shelf = shelf;
      q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, w, h);
      q.setTransform(k, 0, 0, k, w / 2, h * 0.9); shelf.draw(q, r.key, r.cell ?? r.i, r.h, r.h * dens, r.back);
      q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(12,96,250,.8)'; q.beginPath();
      for (let i = 0; i < 9; i++) { const e = r.h * (0.05 + 0.3 * a) * (0.6 + 0.4 * rnd(r.id + i)), x = (rnd(i * 5 + 1) - 0.5) * r.h * (0.1 + 0.6 * a), y = -r.h * (0.3 + (i ? (rnd(i * 3 + 2) - 0.5) * 0.56 * a : 0)); q.moveTo(x + e, y); q.arc(x, y, e, 0, 7); }
      q.fill();
      const f = Art.face(r.key, r.cell ?? r.i);
      if (f) { // its face shows again, through a hole with an uneven edge
        q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; q.beginPath();
        for (let i = 0; i < 7; i++) { const e = f.r * r.h * (0.62 + 0.3 * rnd(r.id + i * 7)), x = f.x * r.h + Math.cos(i * 0.9) * f.r * r.h * 0.55, y = f.y * r.h + Math.sin(i * 0.9) * f.r * r.h * 0.55; q.moveTo(x + e, y); q.arc(x, y, e, 0, 7); }
        q.fill();
      }
      layStain(c, r, k, w, h);
    }
    const painted = { on: null };
    function layStain(c, r, k, w, h) { c.save(); stance(c, r.px, r.py, r.h, r.sx, r.sy, r.rot); c.drawImage(paper, 0, 0, w, h, -w / 2 / k, (-h * 0.9) / k, w / k, h / k); c.restore(); }

    // ---- health ---------------------------------------------------------------------------------------------------
    const show = (n) => Math.max(n > 0 ? 1 : 0, Math.round(n / R.Core.SHOW));
    const hits = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    const barAt = (v, l) => { const [w, h] = kit.tent; return [g.cx[l] - w / 2, Y(g.foot[v]) - 0.5 * g.u, w, h]; };
    const levelOf = (u) => Math.max(1, Math.round((u.z - R.Core.HP) / m.R.lvStep) + 1);
    let idleBars = '';
    /* (WHAT STANDS KEEPS ITS PIECES: a bar stands still in 95 pictures of 100, and 72 of them are a third of all that a full board draws) */
    const bars = view(), tents = [[], []];
    const fresh = () => ({ list: -1, v: 0, x: 0, y: 0, w: 0, h: 0, n: 0, lv: 0, f: 0, g: 0, sh: 0, at: 0, k: 0, a0: 0, bed: 0, a1: 0, end: 0 });
    function drawBars(order) {
      // Before anyone lands, the six untouched tents keep the same signs across frames.
      const key = !order.length && !camera.x && !camera.y && camera.z === 1 && only.every((l) => m.open[l] &&
        m.hp[0][l] === m.max[0] && m.hp[1][l] === m.max[1] && !m.cover[0][l] && !m.cover[1][l] &&
        shown[0][l] <= m.max[me] && shown[1][l] <= m.max[1 - me]) ? m.max[0] + '|' + m.max[1] + '|' + gens() : '';
      if (key && key === idleBars) return;
      idleBars = '';
      const other = kit.hear(), c = begin(layers.bars), k = 1 - Math.exp(-clamp(NOW - was, 0, 100) / 150), list = c.list, before = list - 1;
      const still = stays(bars, c) && !other, gen = gens(), low = calms() ? calm : null;
      if (other && low) low.wake();
      for (const r of order) {
        const q = r.u, all = whole(q), left = q.hp + q.sh;
        r.hp = r.hp < left ? left : r.hp + (left - r.hp) * k;
        if (!r.n) continue;
        const x = r.x - r.w / 2, y = r.y - (r.up || 0), f = left / all, g = r.hp / all, lv = levelOf(q), sh = q.sh / all, b = r.bar || (r.bar = fresh()), at = c.drawn;
        const same = still && b.list === before && b.x === x && b.y === y && b.w === r.w && b.h === r.h && b.n === r.n && b.lv === lv && b.v === r.v;
        b.list = list;
        if (same && b.f === f && b.g === g && b.sh === sh && b.at === at && c.stand(b.k)) continue;
        kit.unit(c, r.v, x, y, r.w, f, g, lv, sh, b, same);
        if (r.n > 1) kit.count(c, r.n, x, y - r.h, r.w);
        b.v = r.v; b.x = x; b.y = y; b.w = r.w; b.h = r.h; b.n = r.n; b.lv = lv; b.f = f; b.g = g; b.sh = sh; b.at = at; b.k = c.drawn - at;
      }
      for (const l of only) {
        if (!m.open[l]) continue;
        for (let v = 0; v < 2; v++) {
          const s = v ? 1 - me : me, hp = m.hp[s][l], [x, y, w, h] = barAt(v, l);
          shown[v][l] = shown[v][l] < hp ? hp : shown[v][l] + (hp - shown[v][l]) * k;
          if (low && low.sign(v, l)) continue;
          const g = shown[v][l], n = show(hp), sh = m.cover[s][l], b = tents[v][l] || (tents[v][l] = fresh()), at = c.drawn;
          const same = still && b.list === before && b.x === x && b.y === y && b.lv === m.max[s];
          b.list = list;
          if (same && b.f === hp && b.g === g && b.sh === sh && b.n === n && b.at === at && c.stand(b.k)) continue;
          kit.tentBar(c, v, x, y, hp / m.max[s], g / m.max[s], sh / m.max[s], b, same);
          const a1 = c.drawn;
          if (!same || b.n !== n || b.a1 !== a1 || !c.stand(b.end)) kit.number(c, 'ride', n, x + w / 2, y + h / 2);
          b.a1 = a1; b.end = c.drawn - a1;
          b.x = x; b.y = y; b.lv = m.max[s]; b.f = hp; b.g = g; b.sh = sh; b.n = n; b.at = at; b.k = c.drawn - at;
          if (low) low.stood(c, at, v, l, 1);
        }
      }
      idleBars = key;
      if (gen !== gens()) drawRides();
    }
    /* the health of the tents: no word may cover it */
    function signs() {
      const out = [];
      if (m && g) for (const l of only) if (m.open[l]) for (let v = 0; v < 2; v++) { const [x, y, w, h] = barAt(v, l); out.push([x - 2, y - 2, x + w + 2, y + h + 2]); }
      return out;
    }

    // ---- a held card ----------------------------------------------------------------------------------------------
    /* whoever a mark is about: the card's fighter, or the helper a Trick calls */
    const who = (q) => { const c = m.C[q.id]; return !c ? null : q.helper ? (c.fx.find((f) => f.unit) || {}).unit || null : c.trick ? null : c; };
    function marks(next) {
      const key = next && next.length ? JSON.stringify(next) : '';
      if (key === listKey) return;
      listKey = key; list = key ? next : null; marksGen++; heldUp = true; room = [null, null, null];
      /* the stage under the card makes room for it: its own team stands as it will stand then */
      if (list && m) for (const q of list) if (q.k === 'place' && !q.soft) { const c = who(q); if (c) room[q.l] = c; }
    }
    let taken = [];
    /* the nearest free place for a word: up or down from where it belongs, inside its own stage */
    function note(c, t, x, y, l) {
      const w = t.w / 2, h = t.h / 2, lo = g.X[l] + w - 10 * g.u, hi = g.X[l] + g.lw - w + 10 * g.u;
      x = clamp(lo > hi ? (lo + hi) / 2 : clamp(x, lo, hi), w + 2, W - w - 2);
      let at = y;
      for (let i = 0; i < 60; i++) {
        const q = y + (i & 1 ? -1 : 1) * ((i + 1) >> 1) * 6 * g.u, b = [x - w + 2, q - h + 1, x + w - 2, q + h - 1];
        if (b[1] < g.top - 4 || b[3] > g.bot + 4 || taken.some((z) => hits(b, z))) continue;
        at = q; break;
      }
      taken.push([x - w, at - h, x + w, at + h]); c.drawImage(t.img, x - w, at - h, t.w, t.h);
    }
    /* the place under somebody a card is for: an ellipse with a broken white edge, as under a fighter about to come. The edge
       walks round in 28 steps of 16.5 ms: each picture stands at the nearest of them, 8 ms away at most. In between every picture had
       an edge of its own, which the stage worked out anew (its kept shapes never fit): a card held cost 0.6 ms of script a picture
       beside the board's own 0.55, and now 0.3 */
    function spotUnder(c, x, y, w, fill, line, over) {
      const a = w * 0.52, b = w * 0.15, cy = y - b * 0.3, low = over === undefined ? Math.PI / 2 : Math.asin(clamp((over - cy) / b, -1, 1)); // `over`: it goes behind what stands from there down
      c.beginPath(); c.ellipse(x, cy, a, b, 0, Math.PI - low, 2 * Math.PI + low); if (fill) { c.fillStyle = fill; c.fill(); }
      c.setLineDash([5 * g.u, 3.4 * g.u]); c.lineDashOffset = -(Math.round(NOW / 16.5) % 28) * 0.3 * g.u; c.lineWidth = 2 * g.u; c.strokeStyle = line || '#fff'; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
    }
    function arrow(c, x0, y0, x1, y1) {
      const d = x1 > x0 ? 1 : -1, u = g.u, top = Math.min(y0, y1) - 34 * u;
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const [col, w] of [['rgba(26,16,48,.6)', 8 * u], ['#ffffff', 4.4 * u]]) {
        c.strokeStyle = c.fillStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, top - 14 * u, x1 - d * 6 * u, y1 - 6 * u); c.stroke();
        c.beginPath(); c.moveTo(x1 + d * 5 * u, y1 + 6 * u); c.lineTo(x1 - d * 15 * u, y1 + u); c.lineTo(x1 + d * 3 * u, y1 - 16 * u); c.closePath(); c.fill(); if (w > 5 * u) { c.lineWidth = 4 * u; c.stroke(); }
      }
    }
    /* the words of a stage: one line where it leaves the stage some air, else two, as large as the stage takes them and never
       under 11 px. A number stays with its unit; Chinese, Japanese and Thai have no spaces and break between their words */
    const wrapped = new Map();
    function word(q) {
      const u = g.u, key = q.text + '|' + g.lw + '|' + u, col = TONE[q.tone] || '#fff';
      let got = wrapped.get(key);
      if (!got) {
        const wide = (l, s) => Math.max(...l.map((t) => kit.widthOf(t, s))) + s * 1.1, most = g.lw + 10 * u;
        let lines = Array.isArray(q.text) ? q.text.filter(Boolean) : [String(q.text || '')], s = Math.max(13.5 * u, u < 0.55 ? 11 : 12);
        if (lines.length === 1 && wide(lines, s) > g.lw * 0.94) {
          const split = (t) => t.split(/[ \n]+/), tied = split(lines[0].replace(/(\d) (\S{1,4})$/, '$1\u00a0$2'));
          let w = Math.max(...tied.map((t) => wide([t], 11))) > most ? split(lines[0]) : tied, glue = ' ';
          if (w.length === 1 && /[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff]/.test(lines[0]) && window.Intl && Intl.Segmenter) { w = Array.from(new Intl.Segmenter(undefined, { granularity: 'word' }).segment(lines[0]), (x) => x.segment); glue = ''; }
          const cut = (i) => [w.slice(0, i).join(glue), w.slice(i).join(glue)];
          let best = 0;
          for (let i = 1; i < w.length; i++) if (!best || wide(cut(i), s) < wide(cut(best), s)) best = i;
          if (best) lines = cut(best);
        }
        while (s > 11 && wide(lines, s) > most) s = Math.max(11, s - 0.5);
        if (wrapped.size > 60) wrapped.clear();
        wrapped.set(key, got = { lines, s });
      }
      return kit.tag(got.lines, got.s, col, true);
    }
    function drawHeld() {
      if (!list || !m || m.win !== null) { if (heldUp) { heldUp = false; empty(layers.held); } return; }
      const c = begin(layers.held), u = g.u;
      heldUp = true;
      taken = signs();
      // 1. who would land where: the performer itself, half to be seen through, on the place it will have
      for (const q of list) if (q.k === 'place' && m.open[q.l]) {
        const card = who(q);
        if (!card) continue;
        for (const p of lineup(me, q.l, card)) if (p.held && p.n) {
          spotUnder(c, p.x, p.y, p.w, 'rgba(24,120,236,.85)');
          c.globalAlpha = q.soft ? 0.5 : 0.74; put(c, { key: p.key, i: 0, back: true }, p.x, p.y, p.h, p.mirror ? -1 : 1, 1, 0, 0); c.globalAlpha = 1;
        }
      }
      // 2. whom a Trick would reach
      for (const q of list) {
        if (q.k === 'hit' || q.k === 'heal' || q.k === 'glow') { const r = U.get(q.u); if (r && r.n && m.open[r.l]) spotUnder(c, r.x, r.y - r.w * 0.08, r.w * 1.08, q.k === 'hit' ? 'rgba(24,120,236,.55)' : 'rgba(120,255,170,.4)'); }
        else if (q.k === 'ride' && m.open[q.l] && !list.some((x) => x.k === 'place' && x.l === q.l && !who(x)?.raid)) spotUnder(c, g.cx[q.l], Y(g.foot[vOf(q.s)]) - 3 * u, 92 * u, q.own ? 'rgba(120,255,170,.4)' : 'rgba(24,120,236,.3)', '', barAt(vOf(q.s), q.l)[1]);
        else if (q.k === 'arrow') {
          const r = U.get(q.u);
          if (r && m.open[q.to]) { const side = q.to > r.l ? -1 : 1, x1 = g.cx[q.to] + side * 24 * u, y1 = Y(r.v ? -g.half * 0.5 : g.half * 0.5); spotUnder(c, g.cx[q.to], y1 + 8 * u, 56 * u, 'rgba(24,120,236,.4)'); arrow(c, r.x - side * r.w * 0.3, r.y - r.h * 0.5, x1, y1); }
        }
      }
      // 3. why a card does not go there
      for (const q of list) if (q.k === 'word' && q.tone === 'no' && only.includes(q.l)) note(c, word(q), g.cx[q.l], Y(g.half * 0.45), q.l);
    }

    // ---- one picture ----------------------------------------------------------------------------------------------
    /* ONE ASK A PICTURE. Every draw on a layer asks the match's stage for a frame: 370 times a picture with thirty fighters
       out, 1,080 with seventy, each a look through all its layers and at the clock. Inside recordView they share the first
       one's answer. A plain canvas has no stage to ask */
    function record(run, at) { if (surface === own && stage && stage.recordView) stage.recordView({ frame: run }, at > 0 ? { now: at } : null); else run(); } // (at: when this began, for the stage)
    function frame(view, now) {
      if (disposed || !g) return;
      if (fonts === 2) { fonts = 0; if (kit) kit.drop(); kit = null; const b = box; box = null; layout(b); }
      if (surface === PLAIN && !o.demo && !o.plain && (!own || pending)) promote(now);
      if (ladder.tick(now) && !o.demo) { const b = box; box = null; layout(b); }
      NOW = now; m = view && view.m; drawnBy = camera;
      const ck = camera.x.toFixed(2) + ',' + camera.y.toFixed(2) + ',' + camera.z.toFixed(4);
      if (ck !== camKey) { camKey = ck; groundKey = rideKey = ''; }
      shelf.settle(now, g ? g.u * dens : 0);
      const gk = shelf.gen + '|' + camKey;
      if (gk !== groundKey) { groundKey = gk; drawGround(); }
      // Paint always uses the middle layer. The other two only need clearing after an effect used them.
      for (const n of ['fx-under', 'fx-over', 'fx-top']) { const l = layers[n]; begin(l); l.full = n === 'fx-over'; }
      // Only a look used during this frame needs clearing next time.
      for (const l of looks.values()) if (l) { begin(l); l.full = false; }
      if (!m) { drawRides(); was = now; return; }
      T = m.t + (view.part || 0);
      if (view.renamed) rename(view.renamed);
      if (first) for (const l of only) if (!m.open[l]) shutAt[l] = -1e9;
      for (const l of only) if (m.open[l]) shutAt[l] = 0; else if (!shutAt[l]) shutAt[l] = now; // closed while nobody looked; or open again: a card that arrived late has saved it
      for (const e of view.log || []) take(e);
      const { order, arriving } = gather();
      drawRides();
      drawFighters(order, arriving);
      drawStains(order);
      drawPaint(order);
      for (const f of firsts) if (f && f.shown === null && shelf.has(f.key, f === firsts[0])) f.shown = performance.now();
      drawBars(order);
      drawHeld();
      was = now; first = false;
    }

    // ---- what others ask ------------------------------------------------------------------------------------------
    function stageAt(x, y) {
      if (!g || y < g.top - 10 * g.u || y > g.bot + 4 * g.u) return -1;
      let best = only[0];
      for (const l of only) if (Math.abs(x - g.cx[l]) < Math.abs(x - g.cx[best])) best = l;
      return Math.abs(x - g.cx[best]) > g.lw / 2 + 24 * g.u ? -1 : best;
    }
    function fighterAt(x, y, side) {
      let id = 0, far = Infinity;
      for (const r of U.values()) {
        if (side !== undefined && r.s !== side) continue;
        const w = Math.max(r.h * 0.42, 20);
        if (Math.abs(x - r.x) > w || y < r.y - r.h * 1.08 || y > r.y + 10 * g.u) continue;
        const d = Math.hypot(x - r.x, (y - r.y + r.h * 0.42) * 0.7);
        if (d < far) { far = d; id = r.id; }
      }
      return id;
    }
    /* (for a fighter b may be the answer to an earlier ask, to be written over: the effects ask for everybody in every picture) */
    function spot(kind, a, b, c) {
      if (!g) return null;
      const u = g.u, on = (l) => only.includes(l);
      if (kind === 'fighter') {
        const r = U.get(a) || gone.get(a);
        if (!r || r.h === undefined) return null;
        const x = r.px || r.x, y = r.py || r.y, wide = waysOf(r).reach, l0 = wide[0], r0 = wide[1], up = wide[2];
        const at = b || { x: 0, y: 0, w: 0, h: 0, fx: 0, fy: 0, hx: 0, hy: 0, front: false, l: 0, s: 0, more: false, air: null };
        at.x = x + (r.mirror ? -r0 : l0) * r.h; at.y = y - up * r.h; at.w = (r0 - l0) * r.h; at.h = up * r.h; at.fx = at.hx = x; at.fy = y; at.hy = y - 0.5 * up * r.h;
        at.front = r.front; at.l = r.l; at.s = r.s; at.more = r.more; at.air = r.air; return at;
      }
      if (kind === 'seat') { const r = U.get(a); return r && r.tx !== undefined ? { x: r.tx, y: r.ty, h: r.h } : null; } // where it is going to stand
      if (kind === 'last') { const q = m && on(b) && lineup(a, b, { ...(c || { id: 'bruno_the_bear', cat: 'performer', traits: [] }), count: 1 }).find((p) => p.held); return q ? { x: q.x, y: q.y, h: q.h } : null; } // where c will, if it comes to this stage now
      if (kind === 'stage') return on(a) ? { x: g.X[a], y: g.top, w: g.lw, h: g.bot - g.top, r: 6 * u } : null;
      if (kind === 'half') return on(b) ? { x: g.X[b], y: vOf(a) ? g.mid - g.half * u : g.mid, w: g.lw, h: g.half * u } : null;
      if (kind === 'ride') return on(b) ? { x: g.cx[b] - (TENT_W / 2) * u, y: Y(g.foot[vOf(a)]) - TENT * u, w: TENT_W * u, h: TENT * u } : null;
      if (kind === 'place' && on(b)) {
        if (!m) return { x: g.cx[b] - 35 * u, y: Y(g.half * (vOf(a) ? -0.5 : 0.5)) - 45 * u, w: 70 * u, h: 90 * u };
        const q = list && a === me && list.find((k) => k.k === 'place' && k.l === b), c = (q && who(q)) || { id: 'rocket_rabbit', cat: 'performer', count: 1, traits: [] };
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const p of lineup(a, b, c)) if (p.held) { x0 = Math.min(x0, p.x - p.w / 2); x1 = Math.max(x1, p.x + p.w / 2); y0 = Math.min(y0, p.y - p.tall); y1 = Math.max(y1, p.y); }
        return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      }
      return null;
    }
    /* a fighter as it stands in this picture, drawn into somebody else's layer */
    function figure(c, id, at) {
      const r = U.get(id) || gone.get(id), q = at || {};
      if (!r || r.i === undefined || !shelf || !r.n) return false;
      const a = c.globalAlpha;
      c.globalAlpha = a * (q.alpha === undefined ? 1 : q.alpha);
      put(c, r, q.x === undefined ? r.px : q.x, q.y === undefined ? r.py : q.y, r.h, r.sx * (q.sx || 1), r.sy * (q.sy || 1), q.rot === undefined ? r.rot : q.rot, q.white || 0);
      c.globalAlpha = a;
      return true;
    }
    function layerOf(name, attrs) {
      if (!g) return null;
      if (layers[name]) { const l = layers[name]; l.full = true; return l.c; }
      if (!String(name).startsWith('fx-look-') || surface.kind !== 'gpu') return null;
      let l = looks.get(name);
      if (!l) { l = layer(name, { keep: true, ...attrs }, layers['pk-fig'].el); resize(l); begin(l); looks.set(name, l); }
      l.full = true;
      return l.c;
    }
    /* (by now the effects have said where the camera stands in the NEXT picture, while the board shakes: what is drawn again belongs to this one) */
    function settleHere() { const next = camera; camera = drawnBy; try { if (calms()) calm.settle(layers, looks.values()); else if (calm) calm.mix(false); } finally { camera = next; } }
    /* (what stood with the ground is among the fighters again, in this very picture) */
    function again() {
      for (const r of lined) r.air = null;
      paintFigs(begin(layers['pk-fig']), lined.filter((r) => r.n), false); if (dabbed) drawStains(lined, true); drawRides();
    }
    function present(period, at) { if (surface === own && stage && own.sinks) record(settleHere, at); if (surface === own && stage && stage.present) return stage.present(period, at) === true; return false; }
    function dispose() {
      if (disposed) return;
      disposed = true;
      if (unhook) unhook();
      if (own && surface === own && m) ladder.leave();
      cancelPending();
      if (surface) tear({ surface, layers, looks, shelf, kit });
      if (parked) tear(parked);
      releaseSurface(own);
      U.clear(); gone.clear(); settled.length = ghosts.length = splats.length = 0; layers = {}; paper = null; looks.clear(); shelf = kit = surface = own = parked = m = null; g = null;
    }
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.style.isolation = 'isolate'; // the match renderer's canvas lies under the board's own layers, and nowhere below its host
    own = gpuSurface();
    if (own) hook(own);
    use(own || PLAIN);
    return {
      layout, frame: (view, now, at) => record(() => frame(view, now), at), record, present, stageAt, fighterAt, spot, marks, figure, signs, dispose, layer: layerOf, view, stays,
      cam(c) { camera = c ? { x: c.x || 0, y: c.y || 0, z: c.z || 1 } : { x: 0, y: 0, z: 1 }; },
      size: () => ({ w: W, h: H, dpr: dens }), get firsts() { return { you: firsts[0], rival: firsts[1] }; }, get dressed() { return !!(shelf && shelf.dressed); }, get whole() { return !!(shelf && shelf.whole); },
      /* its picture is on the screen: the graphics can have every picture and still be busy with their first frame, their canvas hidden till then */
      get shown() { return !(surface && surface === own && stage) || stage.shown === true; }, step: () => ladder.effects, get rung() { return ladder.rung; }, get surface() { return surface && surface.kind === 'gpu' ? surface : null; },
      /* the lab's and the suites' own look inside */
      /* (for the suites and the labs alone: state.js) */
      get state() { return R.boardState?.({ ladder, calm, dens, g, surface, U, ghosts, splats, dots, tosses, shelf, kit, NOW, DOT }); },
    };
  }
  /* the part of the screen's sharpness the page's next match begins at: its versus card makes the buffer of both (Stage.bufferAhead) */
  const opening = () => new Ladder().share;
  return { create, opening, ladder: LADDER, Ladder, words: WORDS, grid: { layout: gridLayout, plan: planTiles, FLOOR } };
})();

/* A TENT THAT NOTHING TOUCHES LIES WITH THE GROUND (2 Jan 2027, the performance project). The six tents and their signs stand still nearly
   all the time. They were half of all that a quiet board draws over its ground, and standing at both ends of the stages they kept the match's
   stage from leaving the ground alone (THE GROUND LIES UNDER THE BOARD in rivals-route-gpu.js). So a tent, and with it its sign, that
   has been the same for MS is drawn into the floor's layer. That is the same picture as long as nothing that is drawn after the floor
   and before the tent reaches into it. Every picture is looked at once all of it is written down (settle), and where something does, the
   tent stands among the fighters again in that very picture.
   `mixed`: a draw among the fighters mixes with what their layer holds (a hit's white), so the stage puts that layer together by itself and
   lays it over the board, a level of 255 from drawing it straight at a tent's edge. Until that is over all the tents are drawn
   there as ever, and what is kept of the ground stays as it is (surface.brief).
   Only where the stage keeps the ground (surface.sinks), on boards of 40 performers at most, and in the module's second file (R.Rest): a new
   player's first board doesn't wait for it, and its tents stand among the fighters until the file is in. `b`: what it needs of the board (board.js, calms) */
R.Calm = (b) => {
  const MS = 400, { only, me, tosses, struck, shown, tents } = b, ends = [];
  const all = [0, 1].map(() => [0, 1, 2].map(() => [0, 1].map(() => ({ low: false, since: 0, key: '', cut: 0, box: [0, 0, 0, 0] })))); // (of each side and stage: the tent, its sign)
  let m, g, NOW, dens, own, kit, gen = 0, last = 0, mixed = false;
  const lies = (q) => q.low && !mixed, open = (f) => { for (const l of only) if (m.open[l]) for (let v = 0; v < 2; v++) f(all[v][l], v, l); };
  /* what stands there while it does nothing, the tent by its drawing and the sign by its numbers; '' while it does something */
  const idle = (v, l) => { const q = tosses[v][l]; return NOW - struck[v][l] < 260 || q.puff || q.n ? '' : 'tent' + b.tentStep(v, l); };
  const sign = (v, l) => { const s = v ? 1 - me : me, hp = m.hp[s][l], rest = Math.abs(shown[v][l] - hp) / m.max[s] * g.lw * dens; return rest < 1 / 65536 ? m.max[s] + '/' + m.cover[s][l] + '/' + hp + (rest ? '+' : '') : ''; };
  /* (the light part behind a loss runs out in the end, with no more than a soft edge less to see: no reason to wait anew) */
  const runsOut = (q, n) => q.key === n + '+' && !!(q.key = n);
  function wake(q) { if (!q.low) return false; q.low = false; gen++; return true; }
  function mix(on) { if (mixed !== on) { mixed = on; gen++; if (own) own.brief = on; } }
  /* (a tent's sign as the board's drawBars draws it, on any layer) */
  function drawSign(c, v, l) {
    const s = v ? 1 - me : me, hp = m.hp[s][l], [x, y, w, h] = b.barAt(v, l);
    kit.tentBar(c, v, x, y, hp / m.max[s], shown[v][l] / m.max[s], m.cover[s][l] / m.max[s]); kit.number(c, 'ride', b.show(hp), x + w / 2, y + h / 2);
  }
  return {
    get gen() { return gen; }, get count() { return all.flat(2).filter((q) => q.low).length; }, mix,
    sees(m_, g_, now, dens_, own_, kit_) { m = m_; g = g_; NOW = now; dens = dens_; own = own_; kit = kit_; },
    lies: (v, l, i) => lies(all[v][l][i]),
    /* (its place among the others begins at `from`. Drawn there, it has its box from it; lying with the ground it drew nothing and keeps the box it has) */
    stood(c, from, v, l, i) { const q = all[v][l][i]; q.cut = from; if (c.drawn > from) c.span(from, c.drawn, q.box); },
    /* the tents and signs that lie with the ground, over the floors and the shades as they are among the fighters */
    lay(c) { for (let i = 0; i < 2; i++) open((a, v, l) => { const at = c.drawn; if (!lies(a[i])) return; if (i) drawSign(c, v, l); else b.drawTent(c, l, v); c.span(at, c.drawn, a[i].box); }); },
    /* before the fighters are drawn: those that do something come back, and where `may` is false, all. True where the ground's list is another for it */
    back(may) {
      const was = gen; if (!may) mix(false);
      for (let v = 0; v < 2; v++) for (const l of [0, 1, 2]) for (const q of all[v][l]) if (q.low && (!may || !m.open[l] || !all[v][l][0].low || q === all[v][l][0] && idle(v, l) !== q.key)) wake(q);
      return was !== gen;
    },
    /* the signs, all written anew (a font came), and one as it is drawn: true where it lies with the ground */
    wake() { for (const a of all) for (const q of a) wake(q[1]); },
    sign(v, l) { const q = all[v][l][1]; if (q.low) { const n = sign(v, l); if (n !== q.key) { if (runsOut(q, n)) gen++; else wake(q); } } return lies(q); },
    settle(layers, looks) {
      const figs = layers['pk-fig'].c, top = layers.bars.c, ready = [], up = [], was = mixed;
      /* (only what reaches the two ends of the stages is asked, tent by tent) */
      let y0 = -1e9, y1 = 1e9, n = 0;
      open((a, v) => { for (const q of a) if (v) y0 = Math.max(y0, q.box[3] + 1); else y1 = Math.min(y1, q.box[1] - 1); });
      const far = (c) => { c.beyond(y0, y1, ends[n] || (ends[n] = [])); n++; }, hit = (i, c, B, k) => ends[i].length > 0 && c.meets(B, ends[i], k), under = layers['fx-under'].c, over = [layers['fx-over'].c];
      for (const q of looks) if (q) over.push(q.c);
      far(under); far(figs); far(top); for (const c of over) far(c);
      open(([t, s], v, l) => {
        const k = idle(v, l), n = sign(v, l);
        if (!k || k !== t.key || hit(0, under, t.box) || hit(1, figs, t.box, t.cut) || own.looksUnder(t.box, dens)) { t.key = k; t.since = NOW; if (wake(t) && !was) up.push(t); } else if (!t.low) ready.push(t);
        /* (the tent's shade lies on its sign: the sign never lies lower than the tent) */
        if (!n || n !== s.key && !runsOut(s, n) || s.low && !t.low || hit(0, under, s.box) || hit(1, figs, s.box) || hit(2, top, s.box, lies(s) ? top.drawn : s.cut) || over.some((c, i) => hit(3 + i, c, s.box)) || own.looksUnder(s.box, dens)) { s.key = n; s.since = NOW; if (wake(s) && !was) up.push([v, l]); } else if (!s.low && t.low) ready.push(s);
      });
      const now = figs.mixed;
      if (!was && now) open((a, v, l) => { for (const q of a) if (q.low) up.push(q === a[1] ? [v, l] : q); });
      if (up.length || was) mix(now);
      if (up.length) {
        b.again();
        for (const q of up) if (Array.isArray(q)) { drawSign(top, q[0], q[1]); tents[q[0]][q[1]].list = -1; }
        return;
      }
      if (mixed || NOW - last < MS / 2) return; // (several at a time: each makes the picture of the ground anew)
      for (const q of ready) if (NOW - q.since >= MS) { q.low = true; gen++; last = NOW; }
    },
  };
};

/* What a board (board.js) says of itself to the suites and the labs: nothing in the game asks. In the module's second file (R.Rest), so that no
   new player waits for it. */
R.boardState = ({ ladder, calm, dens, g, surface, U, ghosts, splats, dots, tosses, shelf, kit, NOW, DOT }) => ({ step: ladder.at, whole: ladder.whole, calm: calm ? calm.count : 0, dens, unit: g && g.u, kind: surface && surface.kind, fighters: U.size, ghosts: ghosts.length, splats: splats.length, stuck: splats.map((p) => ({ v: p.v, foe: p.foe })), dots: dots.filter((p) => NOW >= p.at && NOW - p.at < DOT).map((p) => ({ v: p.v, l: p.l, foe: p.foe, size: p.size })), tosses: tosses.flatMap((side, v) => side.map((q, l) => ({ v, l, beat: q.beat, k: q.k, puff: q.puff, to: q.list.slice(0, q.n).map((b) => ({ id: b.id, t0: b.t0, lost: b.lost, x: b.x, y: b.y })) }))), gen: shelf && shelf.gen, g, ground: !!(shelf && shelf.lies()), large: !!(shelf && shelf.fine && shelf.fine.ready), floor: !!(shelf && shelf.floor && shelf.floor.ready), said: kit && kit.said, glyphs: kit && kit.num.ride.adv, who: [...U.values()].map((r) => ({ id: r.id, s: r.s, l: r.l, front: r.front, x: r.x, y: r.y, h: r.h, w: r.w, n: r.n, box: r.n ? [r.x - r.w / 2, r.y - (r.up || 0), r.x - r.w / 2 + r.w, r.y - (r.up || 0) + kit.coin(r.w)] : null, i: r.i, back: r.back, sx: r.sx, p: r.p, lob: !!r.lob, aims: (r.aims || []).map((a) => a.id) })) });

/* Where every piece of the ride match's effects is: [x, y, wide, high], and for a picture of a clip its middle from the
   middle of the clip's canvas and how wide that canvas is. f: the one picture every match loads; clips: one for each
   Trick and great ability. Written by tools/match-renderer/rides/build_fx_atlas.py; run it again after a change of the
   art, never edit this file. */
R.FxAtlas={url:'/img/rivals/park/rides/fx/fx.webp?v=1c9589e7e049f424',w:2048,h:1132,pages:'/img/rivals/park-gpu/rides/fx/gpu-astc5x5-fx.json?v=e365680d48bf4b84',f:{"magnet-beam":[0,0,134,282],"flame-swirl":[137,0,124,276],"wave-crest":[264,0,247,251],"snow-vortex":[514,0,245,239],"fx-flare":[762,0,221,196],"frost-burst":[986,0,194,181],"prop-magnet":[1183,0,164,166],"prop-ice-pop":[1350,0,124,166],"prop-speaker":[1477,0,100,166],"prop-water-balloon":[1580,0,155,164],"prop-bouquet":[1738,0,134,164],"prop-popcorn-bucket":[1875,0,134,164],"prop-spotlight":[0,285,128,164],"prop-snowball":[131,285,164,163],"kraken-arm":[298,285,91,161],"rays.c":[392,285,160,160],"ring.k":[555,285,160,160],"ring.t":[718,285,160,160],"ring.w":[881,285,160,160],"ring.y":[1044,285,160,160],"star.b":[1207,285,160,160],"star.c":[1370,285,160,160],"star.k":[1533,285,160,160],"star.o":[1696,285,160,160],"star.r":[1859,285,160,160],"star.v":[0,452,160,160],"star.w":[163,452,160,160],"star.y":[326,452,160,160],"prop-parade-drum":[489,452,166,152],"splash-crown":[658,452,160,146],"stink-puff-3":[821,452,118,139],"stink-puff-2":[942,452,139,138],"prop-glove":[1084,452,164,130],"fx-smoke-2":[1251,452,112,130],"fx-smoke-2.v":[1366,452,112,130],"fx-smoke-2.w":[1481,452,112,130],"fx-dust-1":[1596,452,132,120],"fx-dust-2":[1731,452,138,116],"stink-puff-1":[1872,452,138,116],"frost-floor":[0,615,294,114],"confetti-cannon":[297,615,109,111],"puddle":[409,615,296,107],"crack-floor":[708,615,295,104],"fx-smoke-1":[1006,615,131,104],"fx-smoke-1.w":[1140,615,131,104],"fx-dust-ring":[1274,615,242,102],"prop-air-horn":[1519,615,164,98],"glow.c":[1686,615,96,96],"glow.g":[1785,615,96,96],"glow.i":[1884,615,96,96],"glow.o":[0,732,96,96],"glow.v":[99,732,96,96],"t-drumroll_dog":[198,732,84,84],"t-slippery_seal":[285,732,84,84],"t-bouncer":[372,732,81,84],"t-cannonball_coyote":[456,732,78,84],"t-snow_cone_yeti":[537,732,59,84],"land-big.4":[599,732,196,83,0.0,-5.5,232],"land-big.3":[798,732,180,82,0.0,-7.0,232],"t-ninja_lemur":[981,732,84,82],"confetti-floor":[1068,732,296,80],"petals-floor":[1367,732,296,80],"floorring.b":[1666,732,184,80],"floorring.c":[1853,732,184,80],"floorring.g":[0,831,184,80],"floorring.i":[187,831,184,80],"floorring.k":[374,831,184,80],"floorring.o":[561,831,184,80],"floorring.r":[748,831,184,80],"floorring.w":[935,831,184,80],"floorring.y":[1122,831,184,80],"pool.c":[1309,831,184,80],"pool.k":[1496,831,184,80],"pool.y":[1683,831,184,80],"land-big.6":[0,914,205,78,1.5,7.0,232],"land-big.5":[208,914,206,77,0.0,-1.5,232],"t-bounce_house":[417,914,84,77],"t-lifeguard_capybara":[504,914,84,74],"land-big.2":[591,914,158,73,0.0,-5.5,232],"land-small.4":[752,914,152,67,0.0,-7.5,200],"land-small.3":[907,914,139,65,-0.5,-8.5,200],"applause-star-blue":[1049,914,64,63],"applause-star-gold":[1116,914,64,63],"applause-star-red":[1183,914,64,63],"ticket-stub-blue":[1250,914,58,63],"ticket-stub-red":[1311,914,58,63],"land-small.5":[1372,914,158,62,0.0,-4.0,200],"land-small.6":[1533,914,158,60,0.0,7.0,200],"land-big.1":[1694,914,130,60,0.0,-5.0,232],"land-small.2":[1827,914,122,59,-1.0,-7.5,200],"confetti-c":[1952,914,58,59],"bubble":[0,995,58,58],"snowflake":[61,995,55,58],"rose":[119,995,70,56],"steam-puff":[192,995,32,56],"t-mailman_sprint":[227,995,84,55],"confetti-b":[314,995,58,55],"petal-pink":[375,995,58,54],"firefly-glow":[436,995,56,54],"spark-neon":[495,995,46,54],"fx-sparkle-gold":[544,995,40,54],"ember":[587,995,32,54],"ice-shard-1":[622,995,46,52],"note-1":[671,995,42,52],"note-2":[716,995,52,49],"plus.g":[771,995,48,48],"ice-shard-2":[822,995,47,48],"land-small.1":[872,995,100,47,0.0,-5.5,200],"t-rocket_rabbit":[975,995,84,47],"t-shadow_raccoon":[1062,995,84,46],"snow-chunk-1":[1149,995,42,46],"prop-spring":[1194,995,96,44],"t-peacock_prince":[1293,995,84,44],"balloon-scraps":[1380,995,58,43],"land-big.0":[1441,995,96,41,0.0,-1.5,232],"trail.b":[1540,995,192,40],"trail.c":[1735,995,192,40],"trail.o":[0,1056,192,40],"trail.r":[195,1056,192,40],"trail.v":[390,1056,192,40],"trail.w":[585,1056,192,40],"sneak-wisp-1":[780,1056,136,40],"confetti-a":[919,1056,58,40],"debris.1":[980,1056,51,40,0.5,0.0,64],"ice-shard-3":[1034,1056,42,40],"sneak-wisp-2":[1079,1056,135,39],"water-drop-1":[1217,1056,30,38],"dizzy-star":[1250,1056,36,36],"popcorn-2":[1289,1056,36,36],"debris.0":[1328,1056,58,34,0.0,-1.0,64],"debris.11":[1389,1056,52,34,0.0,-5.0,64],"popcorn-1":[1444,1056,36,34],"popcorn-3":[1483,1056,36,34],"debris.10":[1522,1056,48,33,1.0,0.5,64],"land-small.0":[1573,1056,70,32,0.0,-2.0,200],"snow-chunk-2":[1646,1056,42,31],"streamer-blue":[1691,1056,98,30],"streamer-gold":[1792,1056,98,30],"streamer-red":[1893,1056,98,30],"debris.2":[1994,1056,53,30,0.5,-1.0,64],"debris.3":[0,1099,51,30,-0.5,0.0,64],"water-drop-2":[54,1099,28,30],"bulb.b":[85,1099,28,28],"bulb.g":[116,1099,28,28],"bulb.k":[147,1099,28,28],"bulb.o":[178,1099,28,28],"bulb.r":[209,1099,28,28],"bulb.v":[240,1099,28,28],"bulb.y":[271,1099,28,28],"streak.v":[302,1099,192,24],"streak.w":[497,1099,192,24]},
clips:{'water-balloon':{url:'/img/rivals/park/rides/fx/water-balloon.webp?v=46a6b638ea00cbcd',w:708,h:868,f:{"0":[250,528,135,186,0.0,-53.5,369],"1":[388,528,171,171,0.0,4.0,369],"2":[0,730,235,135,0.0,53.0,369],"3":[0,528,247,199,0.0,57.0,369],"4":[338,277,253,228,0.0,48.5,369],"5":[316,0,293,261,0.0,3.0,369],"6":[0,0,313,274,0.0,3.5,369],"7":[0,277,335,248,0.0,16.5,369]}},
'big-splash':{url:'/img/rivals/park/rides/fx/big-splash.webp?v=0b67c19225fee698',w:1004,h:1080,f:{"0":[550,865,155,69,7.0,58.0,369],"1":[339,865,208,142,6.5,27.5,369],"2":[653,590,247,227,5.0,-6.0,369],"3":[661,305,272,276,5.5,-10.5,369],"4":[311,0,301,302,-2.0,-7.5,369],"5":[0,0,308,302,-1.5,0.5,369],"6":[338,305,320,279,-1.5,18.0,369],"7":[324,590,326,264,-2.5,29.5,369],"8":[0,305,335,282,-1.0,22.5,369],"9":[615,0,335,299,-1.0,11.0,369],"10":[0,590,321,272,0.0,15.5,369],"11":[0,865,336,212,2.5,38.5,369]}},
'snowball-toss':{url:'/img/rivals/park/rides/fx/snowball-toss.webp?v=4a4a883ff3da788b',w:744,h:896,f:{"0":[475,522,154,159,1.5,-51.0,369],"1":[300,522,172,166,0.5,0.5,369],"2":[0,743,285,152,0.0,31.5,369],"3":[0,522,297,218,0.0,3.5,369],"4":[337,0,282,268,-3.5,-7.5,369],"5":[0,0,334,278,-7.5,-2.5,369],"6":[0,281,337,238,-6.0,20.5,369],"7":[340,281,323,222,-8.0,27.5,369]}},
'freeze-pop':{url:'/img/rivals/park/rides/fx/freeze-pop.webp?v=2acf4ef42948aa3d',w:944,h:1224,f:{"0":[597,929,144,220,-47.5,-62.5,369],"1":[456,929,138,251,-27.5,-45.0,369],"2":[328,929,125,258,-11.0,-5.5,369],"3":[337,629,297,296,0.0,24.5,369],"4":[0,0,311,320,0.0,6.5,369],"5":[314,0,336,308,0.5,12.5,369],"6":[0,323,336,303,0.5,15.0,369],"7":[339,323,336,302,0.5,14.5,369],"8":[0,629,334,297,0.5,12.0,369],"9":[0,929,325,292,1.0,9.5,369]}},
'blizzard':{url:'/img/rivals/park/rides/fx/blizzard.webp?v=a43ce22e772a74b0',w:1048,h:1004,f:{"0":[668,766,324,237,5.5,8.0,369],"1":[0,522,333,241,2.0,8.0,369],"2":[0,766,331,238,-3.0,8.5,369],"3":[334,766,331,238,1.0,4.5,369],"4":[663,265,327,242,0.0,7.5,369],"5":[663,0,326,255,-2.5,3.0,369],"6":[672,522,324,240,-5.5,10.5,369],"7":[336,522,333,241,-2.0,6.0,369],"8":[330,265,330,249,2.5,3.0,369],"9":[330,0,330,258,-0.5,6.5,369],"10":[0,0,327,262,0.0,4.5,369],"11":[0,265,327,254,2.0,2.5,369]}},
'spotlight-flick':{url:'/img/rivals/park/rides/fx/spotlight-flick.webp?v=15e70bb0eeddc897',w:732,h:836,f:{"0":[188,569,197,240,-39.0,21.5,369],"1":[0,569,185,264,-30.0,9.5,369],"2":[0,0,224,282,10.5,0.5,369],"3":[227,0,207,282,0.0,0.5,369],"4":[437,0,225,281,-12.0,1.0,369],"5":[0,285,225,281,-12.0,1.0,369],"6":[228,285,225,281,-12.0,1.0,369],"7":[456,285,225,281,-12.0,1.0,369]}},
'startle-horn':{url:'/img/rivals/park/rides/fx/startle-horn.webp?v=73772998748f3523',w:760,h:940,f:{"0":[0,791,235,149,-11.0,-6.0,369],"1":[316,544,202,156,-15.5,-1.5,369],"2":[521,544,197,152,-25.0,2.5,369],"3":[0,0,325,278,8.0,-4.5,369],"4":[328,0,315,273,8.0,-4.0,369],"5":[0,281,315,260,10.0,-4.5,369],"6":[0,544,313,244,20.0,-17.5,369],"7":[318,281,306,245,24.5,-18.0,369]}},
'shove':{url:'/img/rivals/park/rides/fx/shove.webp?v=d5fd53ef644531e3',w:592,h:744,f:{"0":[0,615,206,127,-64.5,2.0,369],"1":[209,615,183,127,-76.0,11.0,369],"2":[339,316,224,142,-55.5,-13.5,369],"3":[0,0,335,155,0.0,-2.0,369],"4":[0,158,332,155,-1.5,-13.0,369],"5":[0,316,336,152,0.5,7.5,369],"6":[0,471,277,141,-29.0,-5.0,369],"7":[280,471,224,127,-55.5,0.0,369]}},
'encore-flowers':{url:'/img/rivals/park/rides/fx/encore-flowers.webp?v=7aaacf9c6c5e5f86',w:972,h:1232,f:{"0":[453,978,116,152,-1.5,-79.5,369],"1":[250,978,200,204,-11.5,-46.5,369],"2":[0,978,247,254,-8.0,8.5,369],"3":[653,659,277,268,-7.0,16.5,369],"4":[343,659,307,300,-1.0,-2.5,369],"5":[341,334,329,322,-4.0,-6.5,369],"6":[343,0,341,322,-2.0,-3.5,369],"7":[0,0,340,331,2.5,0.0,369],"8":[0,334,338,322,-1.5,9.5,369],"9":[0,659,340,316,0.5,11.5,369]}},
'popcorn-blast':{url:'/img/rivals/park/rides/fx/popcorn-blast.webp?v=58ad0fdaa9167e2c',w:944,h:1156,f:{"0":[468,958,138,169,10.5,49.0,369],"1":[318,958,147,182,-15.0,52.5,369],"2":[627,644,285,285,0.0,0.0,369],"3":[0,644,311,311,0.0,0.0,369],"4":[0,324,317,317,0.0,0.0,369],"5":[0,0,321,321,0.0,0.0,369],"6":[324,0,323,317,-1.0,0.0,369],"7":[320,324,323,311,-1.0,0.0,369],"8":[314,644,310,292,0.5,-3.5,369],"9":[0,958,315,197,2.0,53.0,369]}},
'amp-up':{url:'/img/rivals/park/rides/fx/amp-up.webp?v=6c1c53bf919e1e9c',w:816,h:928,f:{"0":[0,0,168,235,-86.5,-39.0,369],"1":[339,0,164,233,-84.5,-30.0,369],"2":[342,238,157,230,-80.0,-6.5,369],"3":[326,472,148,226,-76.5,16.5,369],"4":[305,703,144,224,-74.5,19.5,369],"5":[477,472,148,226,-76.5,16.5,369],"6":[502,238,157,230,-80.0,-6.5,369],"7":[171,0,165,233,-84.0,-30.0,369],"4r":[506,0,172,231,83.5,-39.0,369],"3r":[0,238,168,231,81.5,-29.0,369],"5r":[171,238,168,231,81.5,-29.0,369],"2r":[0,472,160,228,77.5,-6.5,369],"6r":[163,472,160,228,77.5,-6.5,369],"1r":[628,472,153,225,74.0,17.0,369],"7r":[0,703,151,225,73.0,17.0,369],"0r":[154,703,148,224,71.5,19.5,369]}},
'stink-cloud':{url:'/img/rivals/park/rides/fx/stink-cloud.webp?v=47c4ac4130d5887b',w:1040,h:1056,f:{"0":[317,0,295,269,-2.0,-3.0,369],"1":[628,539,302,256,-0.5,-6.5,369],"2":[612,800,305,248,1.0,-2.5,369],"3":[0,273,307,263,3.0,-1.0,369],"4":[0,539,310,258,3.5,-7.5,369],"5":[627,273,314,258,1.5,-5.5,369],"6":[0,0,314,270,-0.5,-5.5,369],"7":[313,539,312,256,-5.5,-4.5,369],"8":[310,273,314,260,-4.5,-6.5,369],"9":[615,0,312,265,-3.5,-2.0,369],"10":[302,800,307,248,-2.0,-2.5,369],"11":[0,800,299,255,-6.0,-6.0,369]}},
'magnet-beam':{url:'/img/rivals/park/rides/fx/magnet-beam.webp?v=8d432f8534e146ac',w:816,h:900,f:{"0":[0,615,238,283,-9.5,7.0,369],"1":[0,311,241,301,-4.0,-11.0,369],"2":[265,0,255,307,0.0,-17.0,369],"3":[244,311,269,291,4.0,1.0,369],"4":[523,0,248,304,-3.5,-8.5,369],"5":[0,0,262,308,2.5,-19.5,369],"6":[516,311,244,288,-2.5,2.5,369],"7":[241,615,235,273,-4.0,4.0,369]}},
'grand-parade':{url:'/img/rivals/park/rides/fx/grand-parade.webp?v=71e6acbcd94cccac',w:1124,h:1160,f:{"0":[0,926,325,234,3.0,34.5,369],"1":[672,926,330,213,0.5,45.0,369],"2":[683,643,334,269,-1.5,17.0,369],"3":[692,0,339,305,-4.0,-1.0,369],"4":[0,341,330,299,0.5,2.0,369],"5":[333,341,334,290,-1.5,6.5,369],"6":[328,926,341,213,-3.0,45.0,369],"7":[331,643,349,269,-2.0,20.0,369],"8":[346,0,343,307,1.0,1.0,369],"9":[0,643,328,280,-4.5,-30.5,369],"10":[670,341,343,288,-4.0,-9.5,369],"11":[0,0,343,338,2.0,-3.5,369]}},
'dragon-fire':{url:'/img/rivals/park/rides/fx/dragon-fire.webp?v=b067145374428c56',w:604,h:824,f:{"0":[484,735,48,30,-147.0,2.0,384],"1":[308,735,140,51,-103.0,-2.5,384],"2":[78,735,227,81,-60.5,-2.5,384],"3":[247,608,292,105,-32.0,-1.5,384],"4":[0,475,326,130,-15.0,0.0,384],"5":[0,167,346,152,-5.0,1.0,384],"6":[0,0,350,164,-1.0,0.0,384],"7":[0,322,320,150,8.0,-4.0,384],"8":[0,608,244,124,41.0,-12.0,384],"9":[329,475,136,125,92.0,-11.5,384],"10":[0,735,75,89,117.5,7.5,384],"11":[451,735,30,33,129.0,-15.5,384]}},
'ghost-choir':{url:'/img/rivals/park/rides/fx/ghost-choir.webp?v=1953c4de1c0e33fb',w:804,h:1072,f:{"0":[0,961,173,111,-1.0,68.0,317],"1":[451,793,240,151,0.5,56.0,317],"2":[286,605,272,171,3.5,46.0,317],"3":[0,605,283,185,-2.0,31.0,317],"4":[0,211,295,198,-2.0,23.5,317],"5":[0,0,298,208,0.5,18.5,317],"6":[301,0,287,200,4.0,1.5,317],"7":[0,412,281,190,-3.0,-17.5,317],"8":[298,211,286,197,-1.5,-23.0,317],"9":[284,412,277,188,1.0,-34.5,317],"10":[0,793,245,165,3.0,-53.0,317],"11":[248,793,200,153,-2.5,-60.0,317]}},
'kraken-arm':{url:'/img/rivals/park/rides/fx/kraken-arm.webp?v=2dea3caf253cd14e',w:532,h:608,f:{"0":[0,561,81,46,-14.0,86.5,159],"1":[246,440,101,106,-15.0,61.5,159],"2":[407,0,122,183,-9.5,24.0,159],"3":[137,0,131,242,-5.0,-5.5,159],"4":[0,0,134,253,-5.5,-14.0,159],"5":[271,0,133,233,-4.0,-7.0,159],"6":[0,256,129,181,-6.0,20.0,159],"7":[276,256,142,172,-0.5,64.5,159],"8":[132,256,141,176,0.0,39.5,159],"9":[0,440,139,118,1.0,54.5,159],"10":[142,440,101,108,-9.0,56.5,159],"11":[350,440,113,88,-6.0,59.5,159]}},
'phoenix-rebirth':{url:'/img/rivals/park/rides/fx/phoenix-rebirth.webp?v=877ed06352a7f850',w:984,h:1028,f:{"0":[534,780,279,241,7.5,7.5,348],"1":[0,780,261,248,-9.5,5.0,348],"2":[588,528,276,248,-8.0,-4.0,348],"3":[264,780,267,245,3.5,-8.5,348],"4":[306,528,279,248,1.5,-20.0,348],"5":[618,272,281,250,-4.5,-30.0,348],"6":[554,0,272,259,8.0,-29.5,348],"7":[0,0,275,269,12.5,-24.5,348],"8":[278,0,273,262,1.5,-28.0,348],"9":[0,272,298,253,0.0,-32.5,348],"10":[301,272,314,251,0.0,-33.5,348],"11":[0,528,303,249,0.5,-34.5,348]}},
'train-steam':{url:'/img/rivals/park/rides/fx/train-steam.webp?v=9b66ee50f5765b3b',w:860,h:1020,f:{"0":[177,809,138,160,-75.5,-6.5,307],"1":[0,809,174,208,-53.5,-4.5,307],"2":[606,553,181,216,-26.0,-3.5,307],"3":[383,553,220,226,-10.5,-11.5,307],"4":[503,282,245,253,5.0,-7.0,307],"5":[524,0,248,271,14.5,0.0,307],"6":[265,0,256,279,14.5,0.0,307],"7":[0,0,262,279,13.5,-1.0,307],"8":[0,282,251,268,20.0,-4.5,307],"9":[254,282,246,261,23.5,-10.0,307],"10":[0,553,202,253,45.5,-14.0,307],"11":[205,553,175,248,58.0,-15.5,307]}},
'popcorn-cover':{url:'/img/rivals/park/rides/fx/popcorn-cover.webp?v=bae2673c7163cf63',w:284,h:244,f:{"full":[0,0,278,116,0.0,3.0,288],"half":[0,119,277,81,-0.5,20.5,288],"last":[0,203,277,41,-0.5,40.5,288]}},
'soap-bubble':{url:'/img/rivals/park/rides/fx/soap-bubble.webp?v=466c8b86a6285083',w:396,h:524,f:{"pop":[0,0,260,260,0.0,0.0,276],"whole":[0,263,260,260,0.0,0.0,276]}}}};

/* The ride match's effects, part 1 of 4: the pen. Every loose piece comes from one picture (fx-atlas.js), so a crowded board
   is a handful of draws; every Trick and every great ability has a painted clip in a small picture of its own, which a match
   reads only when one of its two decks has the card (`files`). Every effect is a plain function of its own age, so a slow phone skips pictures and never
   slows an effect down. Colours of light are one letter (build_fx_atlas.py, INK): w white, y gold, o orange, r red,
   k pink, g green, b blue, i ice, v violet, t teal, c cream, s smoke. */
R.FxDraw = (() => {
  const TAU = Math.PI * 2, RND = new Float32Array(512);
  { let a = 77; for (let i = 0; i < 512; i++) { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; RND[i] = a / 0x7fffffff; } }
  const rnd = i => RND[i & 511],
    clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
    seg = (t, a, b) => clamp((t - a) / (b - a || 1e-6)),
    out = t => 1 - (1 - t) * (1 - t),
    out3 = t => 1 - (1 - t) ** 3,
    io = t => t * t * (3 - 2 * t),
    back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
    fade = (t, a = .6) => (t < a ? 1 : t >= 1 ? 0 : (1 - t) / (1 - a)),
    env = (u, a, b, c, d) => seg(u, a, b) * (1 - seg(u, c, d)),
    lerp = (a, b, t) => a + (b - a) * t,
    pop = (t, a = .16) => (t < a ? back(Math.max(0, t) / a) : 1),
    M = { TAU, rnd, clamp, seg, out, out3, io, back, fade, env, lerp, pop };

  /* the big soft lights: they pale when too much has just flashed (fx.js, the flash guard) */
  const BRIGHT = new Set(['star', 'glow', 'rays', 'pool', 'fx-flare', 'frost-burst', 'splash-crown', 'wave-crest', 'snow-vortex', 'magnet-beam', 'fx-dust-ring']);
  const bright = new Map(), isBright = k => { let b = bright.get(k); if (b === undefined) bright.set(k, b = BRIGHT.has(k.split('.')[0])); return b; };
  const DROPS = ['water-drop-1', 'water-drop-2'], CORN = ['popcorn-1', 'popcorn-2', 'popcorn-3'], SHARD = ['ice-shard-1', 'ice-shard-2', 'ice-shard-3'],
    CONF = ['confetti-a', 'confetti-b', 'confetti-c'], WOOD = [0, 1, 2, 3, 10, 11].map(n => 'debris.' + n), SNOW = ['snow-chunk-1', 'snow-chunk-2'],
    STREAM = ['streamer-gold', 'streamer-blue', 'streamer-red'], NOTES = ['note-1', 'note-2'], DUST = ['fx-dust-1', 'fx-dust-2'], STARS = ['applause-star-blue', 'applause-star-red'];

  const frames = {}; // how many pictures each clip has
  class Pen {
    constructor() {
      this.c = null; this.shot = null; this.on = null; this.clips = {}; this.ox = this.oy = 0; this.z = 1;
      this.share = 1; // how many pieces an effect uses: 1 all, .6 fewer, .35 few. The effect itself never changes
      this.soft = 1; this.plain = false; this.drawn = 0; this.free = this.lim = null; // where nothing is in the way of an effect at x (fx.js, Scene.free)
      this.A = R.FxAtlas.f; this.missing = new Set();
    }
    /* on what the board draws on now, or on nothing any more */
    stand(surface, gone, after) { if (this.shot) this.shot.drop(); for (const k in this.clips) this.clips[k].drop(); this.clips = {}; this.on = surface; this.shot = gone ? null : new R.Art.Shot(surface, file, NONE, after); }
    use(c) { this.c = c; this.ox = this.oy = 0; this.z = 1; this.lim = null; this.drawn = 0; }
    /* from here on everything is drawn round (x, y), z times as large */
    at(x, y, z = 1) { this.ox = x; this.oy = y; this.z = z; this.lim = this.free ? this.free(x) : null; }
    n(k) { return Math.max(1, Math.round(k * this.share)); }
    /* one piece: its middle x, y, its width w, how much of it, turned by rot; o: {h height, flip mirrored, stay: too faint to be seen it is
       drawn with nothing of it, so that the pieces after it keep their places in the list and can stand (fx.js, moods)} */
    S(k, x, y, w, al = 1, rot = 0, o) {
      const f = this.A[k], c = this.c;
      if (!f) { if (!this.missing.has(k)) this.missing.add(k); return; }
      if (!(al > .01) && o && o.stay) al = .001; else if (!(al > .01)) return;
      if (!c || !(w > .5)) return; const q = this.shot && this.shot.at(nth[k]); if (!q) return;
      this.put(q, x, y, w, o && o.h ? o.h : w * f[3] / f[2], this.soft < 1 && isBright(k) ? al * this.soft : al, rot, o && o.flip);
    }
    put(q, x, y, w, h, al, rot, fl) {
      const c = this.c, z = this.z, X = this.ox + x * z, Y = this.oy + y * z; w *= z; h *= z; const lim = this.lim; if (lim) { const a = Math.abs(rot) > .1 ? Math.min(w, h) : w; if (X <= lim[0] || X >= lim[1]) return; if (X - a / 2 < lim[0] || X + a / 2 > lim[1]) { this.cut(q, X, Y, w, h, al, rot, fl, lim); return; } }
      c.globalAlpha = al > 1 ? 1 : al; this.drawn++;
      if (rot || fl) {
        c.save(); c.translate(X, Y); if (rot) c.rotate(rot); if (fl) c.scale(-1, 1);
        c.drawImage(q.src, q.x, q.y, q.w, q.h, -w / 2, -h / 2, w, h); c.restore();
      } else c.drawImage(q.src, q.x, q.y, q.w, q.h, X - w / 2, Y - h / 2, w, h);
    }
    /* the same beside a won stage's long tent, which stands in front of it: what is upright ends at its edge, the rest is as much smaller as it takes */
    cut(q, X, Y, w, h, al, rot, fl, lim) {
      const c = this.c; c.globalAlpha = al > 1 ? 1 : al; this.drawn++;
      if (Math.abs(rot) > .1) { const k = Math.min(X - lim[0], lim[1] - X) * 2 / Math.max(w, h); if (k < .25) return; const e = Math.min(1, k); c.save(); c.translate(X, Y); c.rotate(rot); if (fl) c.scale(-1, 1); c.drawImage(q.src, q.x, q.y, q.w, q.h, -w * e / 2, -h * e / 2, w * e, h * e); c.restore(); return; }
      const x0 = Math.max(lim[0], X - w / 2), x1 = Math.min(lim[1], X + w / 2), a = (x0 - X) / w + .5, b = (x1 - X) / w + .5; if (x1 - x0 < .5) return;
      if (fl) { c.save(); c.translate(X, Y); c.scale(-1, 1); c.drawImage(q.src, q.x + (1 - b) * q.w, q.y, (b - a) * q.w, q.h, X - x1, -h / 2, x1 - x0, h); c.restore(); }
      else c.drawImage(q.src, q.x + a * q.w, q.y, (b - a) * q.w, q.h, x0, Y - h / 2, x1 - x0, h);
    }
    /* whether piece k lies where it lay when this was last asked with v, an object of the caller's: the picture can go up again meanwhile */
    lies(k, v) { const q = this.shot && this.shot.at(nth[k]), same = !!q && v.src === q.src && v.sx === q.x && v.sy === q.y; v.src = q ? q.src : null; if (q) { v.sx = q.x; v.sy = q.y; } return same; }
    /* whether a painted clip is here; asked for the first time it reads it (a match has read its decks' own before, R.Art.need) */
    has(name) { let s = this.clips[name]; if (!s) { if (!CLIPS[name] || !this.shot) { this.missing.add(name); return false; } s = this.clips[name] = new R.Art.Shot(this.on, CLIPS[name].file, NONE); } return !!s.at(0); }
    /* picture i of a painted clip (a number, held at its ends, or its name): x, y the middle of its canvas, w how wide that canvas
       is; o: {flip, mid: x, y is the middle of what can be seen}. false while the clip is not here */
    K(name, i, x, y, w, al = 1, rot = 0, o) {
      if (!this.c || !this.has(name)) return false; const C = CLIPS[name], k = typeof i === 'number' ? String(Math.max(0, Math.min(C.n - 1, Math.floor(i)))) : i, f = C.f[k]; if (!f) { this.missing.add(name + '.' + k); return false; }
      if (!(al > .01) || !(w > .5)) return true; const q = this.clips[name].at(C.nth[k]); if (!q) return false;
      const z = w / f[6], fl = o && o.flip ? -1 : 1, m = o && o.mid ? 0 : z, dx = f[4] * m * fl, dy = f[5] * m, c = Math.cos(rot), s = Math.sin(rot);
      this.put(q, x + dx * c - dy * s, y + dx * s + dy * c, f[2] * z, f[3] * z, al, rot, fl < 0); return true;
    }
    cover(name, w, alpha = 1) {
      if (this.K('popcorn-cover', name, 0, 0, w, alpha) || !this.c || alpha <= .01) return;
      const c = this.c, count = name === 'full' ? 3 : name === 'half' ? 2 : 1, r = w * .078;
      c.save(); c.globalAlpha = alpha; c.beginPath();
      for (let row = 0; row < count; row++) for (let i = row; i < 7 - row; i++) {
        const a = (i - 3) / 3, x = this.ox + a * w * .41, y = this.oy + w * (.056 + .076 * a * a - row * .1);
        c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
      }
      c.fillStyle = '#ffe18a'; c.fill(); c.restore(); this.drawn++;
    }
    /* one picture of a clip, q from 0 to 1 along it, w how wide the clip's whole canvas is */
    C(name, q, x, y, w, al = 1, rot = 0, o) {
      let n = frames[name]; if (n === undefined) { n = 0; while (this.A[name + '.' + n]) n++; frames[name] = n; }
      const k = name + '.' + Math.max(0, Math.min(n - 1, Math.floor(q * n))), f = this.A[k]; if (!f) { this.missing.add(k); return; }
      const z = w / f[6], fl = o && o.flip ? -1 : 1, dx = f[4] * z * fl, dy = f[5] * z, c = Math.cos(rot), s = Math.sin(rot); this.S(k, x + dx * c - dy * s, y + dx * s + dy * c, f[2] * z, al, rot, o);
    }
    /* the same as light: it is added to what is there. On the lower effects steps it is laid over it (`plain`): the same light on the bare floor, and the layer needs no second picture, which was up to a quarter of all a full board painted */
    L(k, x, y, w, al, rot, o) { if (!(al > .01) || !this.c) return; if (this.plain) { this.S(k, x, y, w, al, rot, o); return; } this.c.globalCompositeOperation = 'lighter'; this.S(k, x, y, w, al, rot, o); this.c.globalCompositeOperation = 'source-over'; }
    glow(ink, x, y, w, al, h) { if (this.share >= .5) this.L('glow.' + ink, x, y, w, al, 0, { h: h || w }); }
    ring(x, y, w, t, ink, al = 1) { this.S('floorring.' + ink, x, y, w * (.25 + .75 * out3(t)), al * (1 - t)); }
    /* pieces thrown from one point at age t (0 to 1). o: {v how far, a0..a1 the angles, g fall, w size, spin, sd seed, sq flat,
       f from when they fade, sway, shrink, al, rot:'out' they point outwards, any:0 they stand upright} */
    B(names, k, x, y, t, o) {
      const m = this.n(k), sd = o.sd || 0, a0 = o.a0 === undefined ? 0 : o.a0, a1 = o.a1 === undefined ? TAU : o.a1, e = o.drag ? out3(t) : out(t) * .55 + t * .45;
      for (let i = 0; i < m; i++) {
        const a = a0 + (a1 - a0) * (i + rnd(sd + i) * .9) / m, v = o.v * (.45 + .75 * rnd(sd + i + 40));
        this.S(names[(i + (sd | 0)) % names.length], x + Math.cos(a) * v * e + (o.sway ? Math.sin(t * 9 + i * 2) * o.sway * t : 0), y + Math.sin(a) * v * e * (o.sq || 1) + (o.g || 0) * t * t,
          o.w * (.7 + .6 * rnd(sd + i + 90)) * (o.shrink ? 1 - o.shrink * t : 1), fade(t, o.f === undefined ? .6 : o.f) * (o.al || 1),
          (o.spin || 0) * (rnd(sd + i + 7) - .5) * 2 * t + (o.rot === 'out' ? a + Math.PI / 2 : rnd(i + sd) * TAU * (o.any === 0 ? 0 : 1)));
      }
    }
  }

  /* The one picture, asked for the way the board asks for its own (R.Art.Shot): from the renderer's store as compressed pages, six
     times less memory and nothing to unpack, or unpacked off the page's thread and sent up a few rows a picture. Until 26 December
     it was an <img>, which Chrome unpacked whole on the page's thread for the first Trick: 0.8 s on a slow phone (part 13 found it).
     R.Art.need reads it ahead with the board's pictures. */
  const A = R.FxAtlas, NONE = () => { }, names = Object.keys(A.f), nth = {}, file = { url: A.url, o: { rects: names.map(k => A.f[k].slice(0, 4)), size: [A.w, A.h], pages: { manifest: A.pages, table: 'ride-fx' } } }; names.forEach((k, i) => { nth[k] = i; });
  /* the painted clips, and whose they are. A match reads the ones its two decks can show, about half a megabyte of graphics memory
     each; what is not here yet is drawn from the loose pieces */
  const CLIPS = {};
  for (const name of Object.keys(A.clips)) {
    const c = A.clips[name], keys = Object.keys(c.f), at = {}; let n = 0; keys.forEach((k, i) => { at[k] = i; if (/^\d+$/.test(k)) n++; });
    CLIPS[name] = { f: c.f, n, nth: at, file: { url: c.url, o: { rects: keys.map(k => c.f[k].slice(0, 4)), size: [c.w, c.h], pages: { manifest: A.pages, table: 'ride-fx-' + name } } } };
  }
  const OWN = { hype_dragon: 'dragon-fire', phoenix_chick: 'phoenix-rebirth', hype_train: 'train-steam', ghost_conductor: 'ghost-choir', kraken_tank: 'kraken-arm' };
  const JOBS = { popcorn_blast: 'popcorn-cover', slippery_seal: 'soap-bubble', lifeguard_capybara: 'soap-bubble' }; // what they need as cards that have jobs
  /* the clips these cards can show */
  const files = ids => {
    const out = new Set();
    for (const id of ids) {
      const own = OWN[id] || id.replace(/_/g, '-'); if (CLIPS[own]) out.add(own);
      if (JOBS[id] && R.version() === 2) out.add(JOBS[id]);
    }
    return [...out].map(k => CLIPS[k].file);
  };
  return { M, Pen, file, files, DROPS, CORN, SHARD, CONF, WOOD, SNOW, STREAM, NOTES, DUST, STARS };
})();

/* The ride match's effects, part 2 of 4: the light of a strong phone, and the 14 Tricks.

   Every Trick has two layers that belong to one picture. `air` and `under` are painted pieces and are drawn everywhere.
   `look` is what the match renderer's Trick looks draw on top (GpuSurface.trickLooks): water with light dancing in it,
   fog, frost that grows, shock waves, thousands of moving pieces. A phone that falls under 30 pictures a second loses
   layers one after the other (the board's step 2, 1, 0), never the effect.

   e, a Trick that plays: s who played it and vs whose side it strikes (0 below, 1 above), l stage, u seconds since it
   landed, P the body it strikes ({x, y middle, feet, head, h, ride}), q the ids it reaches, box the struck half, st the
   stage, lanes [{l, box, st, q, y}] for a Trick on all stages, sd a seed, key its own name.

   clip, its painted clip: n its name, w how wide its canvas is, y the middle of the canvas over the feet (mid: over the body's
   middle) in canvases, fly the picture that flies and how wide its canvas is then, lead for how many ms before the blow it
   plays at the place of the blow already (`pre`, a the ms since then).
   Health changes at u = 0, so every clip strikes there.

   Nobody loses its face to a Trick: what is large strikes in front of the body and is behind it a moment later (`air` before
   BACK ms, `under` from then on); what lies or stands there for longer is behind from its first picture (behind: true, its `pre` too). */
R.FxLight = (() => {
  const { clamp, seg, env } = R.FxDraw.M;
  const WATER = [.62, .86, 1], ICE = [.78, .94, 1], GOLD = [1, .82, .4], VIOLET = [.72, .5, 1], CYAN = [.45, .9, 1], PINK = [1, .42, .85], WARM = [1, .93, .78], FIRE = [1, .5, .16], GREEN = [.45, 1, .6], WHITE = [1, 1, 1], NIGHT = [.07, .02, .12],
    SIDE = [[.35, .62, 1], [1, .34, .45]];
  /* ONE KIND OF RECORD: a field of light ('q') and a burst ('b') have every field that either has, in the same order; `more`: what else this one
     says. Said one after the other they were nine kinds, and the renderer, which reads each five times in a picture, searched for every field. */
  const said = (k, x, y, w, h, m, p, c, b, more, rot, cl) => Object.assign({ k, x, y, w, h, m, p, c, b, rot, q: undefined, cl, t: undefined, s: undefined, under: undefined, night: undefined, id: undefined, o: undefined, delay: undefined, add: undefined }, more);
  class Light {
    constructor() { this.list = []; this.figs = []; this.soft = 1; this.on = false; this.step = 2; this.faint = .004; }
    begin(on, step) { this.list = []; this.figs = []; this.soft = 1; this.on = on; this.step = step; this.faint = [.035, .015, .004][step]; } // faint: light this weak is left out, sooner on a slow phone
    get rich() { return this.on && this.step === 2; }
    /* every field of light comes through here: one made by `said`, or plain words */
    q(o) {
      if (!this.on) return; const e = o.k === 'q' ? o : said('q', o.x, o.y, o.w, o.h, o.m, o.p, o.c, o.b, o), c = e.c || [1, 1, 1, 1];
      e.c = [c[0], c[1], c[2], (c[3] === undefined ? 1 : c[3]) * (e.b === 'add' || e.m === 'dim' || e.night ? this.soft : .45 + .55 * this.soft)]; this.list.push(e);
    }
    b(e, name, p, x, y, o, extra) {
      if (!this.on) return; if (this.soft < .5 && o && o.n) o = Object.assign({}, o, { n: [Math.ceil(o.n[0] * .4), Math.ceil(o.n[1] * .4)] }); // a paler effect also throws fewer pieces
      this.list.push(said('b', x, y, undefined, undefined, undefined, p, undefined, undefined, { id: e.key + '|' + name, o: o || null, ...extra }));
    }
    fig(look, id, a, extra) { if (look === 'flash') a *= this.soft; if (this.on && id && a > .01) this.figs.push({ look, id, a: Math.min(1, a), c: undefined, crack: undefined, ...extra }); }
    glow(x, y, rx, ry, c, a, o) { if (a > this.faint) this.q(said('q', x, y, rx, ry, 'glow', undefined, [c[0], c[1], c[2], a], 'add', o)); }
    ring(x, y, r, w, c, a, chroma, o) { if (!(a > this.faint) || !(r > 0)) return; const T = r + w * 3 + 2; this.q(said('q', x, y, T, T, 'ring', [r / T, w / T, chroma ? 1 : 0, 0], [c[0], c[1], c[2], a], 'add', o)); }
    shock(x, y, r, w, a, o) { if (!(a > this.faint) || !(r > 0)) return; const T = r + w * 2 + 2; this.q(said('q', x, y, T, T, 'shock', [r / T, w / T, a, 0], undefined, 'add', o)); }
    /* a field over a box; a half of a stage is round only at the stage's own ends (owner, 14 December) */
    box(b, m, p, c, o) { if (b && b.w > 0 && b.h > 0) this.q(said('q', b.x + b.w / 2, b.y + b.h / 2, b.w / 2, b.h / 2, m, p, c, undefined, o, undefined, b.ft === undefined ? null : [Math.max(0, b.y - b.ft), Math.max(0, b.fb - b.y - b.h)])); }
    beam(x0, y0, x1, y1, r, top, a, dust, c, o) { if (!(a > .004)) return; const dx = x1 - x0, dy = y1 - y0; this.q(said('q', (x0 + x1) / 2, (y0 + y1) / 2, r, (Math.hypot(dx, dy) || 1) / 2, 'beam', [top, a, dust, 0], [c[0], c[1], c[2], 1], 'add', o, Math.atan2(-dx, dy))); }
    streak(x0, y0, x1, y1, h, c, a, o) { if (!(a > .004)) return; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); this.q(said('q', (x0 + x1) / 2, (y0 + y1) / 2, Math.max(4, L / 2 + h), h, 'streak', [2.4, 1.2 / Math.max(1, L / 40), 0, 0], [c[0], c[1], c[2], a], 'add', o, Math.atan2(dy, dx))); }
    star(x, y, r, points, a, c, s = 0) { if (a > .01 && r > .5) this.q({ x, y, w: r, h: r, m: 'star', p: [points, a, 0, 0], c: [c[0], c[1], c[2], 1], s }); }
    neon(b, w, c, a, r) { if (a > .004) this.q({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w / 2 + 12, h: b.h / 2 + 12, q: [b.w / 2, b.h / 2, 0, 0], m: 'neon', p: [a, r === undefined ? b.r || 0 : r, w, 0], c: [c[0], c[1], c[2], 1], b: 'add', cl: b.ft === undefined ? null : [Math.max(0, b.y - b.ft), Math.max(0, b.fb - b.y - b.h)] }); }
    /* a column of light or fire from one point to the other, r wide on each side: it dies away at its ends too. A beam ends in a
       straight line, so it may only end where a painted piece hides that */
    pillar(x0, y0, x1, y1, r, c, a, o) { const dx = x1 - x0, dy = y1 - y0; this.glow((x0 + x1) / 2, (y0 + y1) / 2, r, Math.hypot(dx, dy) / 2, c, a, Object.assign({ rot: Math.atan2(-dx, dy) }, o || null)); }
    /* half a stage in the dark for a moment, under the fighters: on a bright floor light has no colour, on a dim one it burns.
       The stages have no frame that would hide an edge, so it is a round shadow that ends in nothing beside the stage */
    dark(b, a) { if (b && this.step > 0) this.glow(b.x + b.w / 2, b.y + b.h / 2, b.w * .74, b.h * .62, NIGHT, a, { p: [1.5, 0, 0, 0], b: '', under: true, night: true }); }
    floor(x, y, w, h, c, a) { this.glow(x, y, w, h, c, a, { under: true }); }
    speed(x, y, r, inner, a, s, c) { if (a > .01) this.q({ x, y, w: r, h: r, m: 'speed', p: [inner, a, 0, 0], c: c ? [c[0], c[1], c[2], 1] : [1, 1, 1, 1], b: 'add', s }); }
  }
  return { Light, WATER, ICE, GOLD, VIOLET, CYAN, PINK, WARM, FIRE, GREEN, WHITE, SIDE, clamp, seg, env };
})();

R.FxTricks = (() => {
  const { M, DROPS, CORN, SHARD, CONF, SNOW, STREAM, NOTES } = R.FxDraw, { rnd, clamp, seg, out, out3, io, back, fade, env, lerp, pop, TAU } = M,
    { WATER, ICE, GOLD, VIOLET, CYAN, PINK, WARM, WHITE } = R.FxLight, PI = Math.PI;
  const BACK = 110; // ms a big clip stays in front of whom it strikes
  const walls = b => (b ? [b.x + 3, b.x + b.w - 3] : null), avg = b => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
  /* the picture of a clip after ms: `first`, and one further at each of `ends` */
  const at = (ms, first, ends) => { let i = 0; while (i < ends.length && ms >= ends[i]) i++; return first + i; };
  /* one picture of a Trick's clip in its place; false while the clip is not here */
  const show = (p, C, i, e, al = 1, rot = 0, o) => p.K(C.n, i, (o && o.x || 0), (C.mid ? -e.b : 0) + C.y * C.w * (o && o.z || 1), C.w * (o && o.z || 1), al, rot, o);
  /* drops to both sides of whom it hits: straight up they lie over the number and, on a low screen, over the ride's bar */
  const fans = (g, e, P, o, extra) => { for (const d of [-1, 1]) g.b(e, 'crown' + d, 'drops', P.x + d * P.h * .34, P.y, { ...o, angle: d < 0 ? .3 - PI : -.3, spread: .4 }, extra); };
  /* the ones a Trick on many reaches, each with its place now */
  const each = (e, X, f) => { for (const id of e.q) { const g = X.body(id); if (g) f(g, id); } };

  return {
    /* It bursts on the head in a crown of drops that fall and bounce, the body soaked and standing in a rippling puddle */
    water_balloon: {
      d: 780, end: 2.7, decal: ['puddle', 96, 1900], weight: 1,
      clip: { n: 'water-balloon', w: 178, y: -.3, fly: [0, 150] },
      draw(ms, e, p) { return show(p, this.clip, at(ms, 2, [40, 100, 170, 330, 470]), e, 1 - seg(ms, 520, 700)); },
      under(t, e, X, p) { if (t * 780 >= BACK) this.draw(t * 780, e, p); },
      air(t, e, X, p) {
        const y = -e.b, ms = t * 780;
        p.glow('i', 0, y, 120 * pop(t), .4 * (1 - seg(t, 0, .5)));
        if (ms < BACK ? !this.draw(ms, e, p) : !p.has('water-balloon')) p.S('splash-crown', 0, y - 6 * t, 108 * pop(t, .2) * (1 + .12 * t), fade(t, .35));
        p.B(['balloon-scraps'], 3, 0, y, t, { v: 60, a0: -2.6, a1: -.5, g: 110, w: 26, sd: e.n + 3, spin: 4 });
        if (!X.light.on) { p.B(DROPS, 14, 0, y, t, { v: 92, a0: -PI * .95, a1: -PI * .05, g: 150, w: 15, sd: e.n, rot: 'out', f: .7 }); p.ring(0, 0, 118, t, 'i'); }
      },
      look(e, u, X, g) {
        const P = e.P, w = walls(e.st), s = P.h, hy = P.head + s * .12, k = seg(u, 0, .45), Z = Math.min(1, X.Z);
        fans(g, e, P, { n: [26, 31], speed: [110 * Z, 340 * Z], size: [1.8 * Z, 3.4 * Z], floor: P.feet - s * .1, walls: w, rest: [.25, .35] });
        g.b(e, 'spray', 'drops', P.x, P.y, { n: [16, 20], speed: [60, 150], size: [1.1, 2], floor: P.feet + 2, walls: w });
        g.b(e, 'mist', 'mist', P.x, hy, { n: [6, 8], radius: s * .2, size: [6, 11], alpha: .26 });
        for (let n = 0; n < 3; n++) g.b(e, 'drip' + n, 'drops', P.x + (n % 2 ? -1 : 1) * s * (.16 + .05 * n), P.y + s * .1, { n: [3, 4], angle: PI / 2, spread: .3, speed: [10, 40], gravity: [520, 620], size: [1.2, 1.9], life: [.35, .5], floor: P.feet + 2, walls: w }, { delay: .5 + n * .4 });
        g.ring(P.x, hy, s * .18 + s * .55 * out3(k), 3.6 * (1 - k) + .8, WATER, .9 * (1 - seg(u, .12, .45)), true);
        g.glow(P.x, hy, s, s, WATER, .3 * (1 - seg(u, 0, .3)));
        g.q({ x: P.x, y: P.feet + 1, w: s * .85, h: s * .22, m: 'puddle', p: [env(u, .06, .3, 1.8, 2.7), 0, 0, 0], c: [.42, .72, 1, 1], t: u, s: e.sd, under: true });
        if (!P.ride) g.fig('wet', e.tgt, env(u, 0, .12, 1.7, 2.6));
      },
    },
    /* A wave rises at the first of the rivals and rolls over all of them to the last, everybody soaked as it passes; behind the last one it breaks */
    big_splash: {
      d: 980, end: 2.2, decal: ['puddle', 124, 2400], pools: true, shake: 5, weight: 1.4,
      clip: { n: 'big-splash', w: 176, y: -.29, lead: 310 }, over_ms: 220, // for so long after the blow it rolls, in front of them
      /* its way, from before the first one to the last: [y at the start, y at the end]. Without anybody there: over the tent */
      way(e, X) {
        const us = (e.q || X.army(e.vs, e.l)).map(id => X.body(id)).filter(Boolean), up = e.vs ? 1 : -1; if (!us.length) return [e.y + up * 60 * X.Z, e.y];
        const ys = us.map(b => b.feet), a = Math.max(...ys), z = Math.min(...ys); return up > 0 ? [a + 46 * X.Z, z + 6 * X.Z] : [z - 30 * X.Z, a + 6 * X.Z];
      },
      wave(ms, e, X, p, al = 1) {
        const [a, z] = e.way || (e.way = this.way(e, X)), q = seg(ms, -310, 260); p.at(e.st.x + e.st.w / 2, lerp(a, z, q * (1.6 - .6 * q)), X.Z);
        return p.K('big-splash', ms < 0 ? at(ms + 310, 0, [75, 150, 230]) : at(ms, 4, [130, 280, 390, 480, 580, 700, 820]), (e.s ? 1 : -1) * 10 * (1 - 2 * q), this.clip.y * 176, 176, al, 0, { flip: !!e.s });
      },
      under(t, e, X, p) { const ms = t * 980; if (ms >= this.over_ms) this.wave(ms, e, X, p, 1 - seg(ms, 760, 940)); },
      pre(a, e, X, p) { return this.wave(a - 310, { ...e, way: 0 }, X, p); },
      air(t, e, X, p) {
        const ms = t * 980, clip = p.has('big-splash'); if (clip && ms < this.over_ms) this.wave(ms, e, X, p);
        const [a, z] = e.way || (e.way = this.way(e, X)), y0 = lerp(a, z, .5);
        if (!clip) { const q = seg(ms, 0, 420); p.at(e.st.x + e.st.w / 2, lerp(a, z, q), X.Z); p.S('wave-crest', 0, 14 - 79, 158, fade(t, .5) * Math.min(1, t * 15), .1 * q, e.s ? null : { flip: true }); p.ring(0, 4, 150, t, 'i'); }
        if (e.q.length) each(e, X, b => { const k = seg(ms, this.pass(b, a, z), this.pass(b, a, z) + 560); if (k <= 0 || k >= 1) return; p.at(b.x, b.feet, X.Z); const w = b.h / X.Z; p.S('splash-crown', 0, -w * .3, w * 1.05 * pop(k, .25), fade(k, .25) * .95); if (!X.light.on) p.B(DROPS, 8, 0, -w * .4, k, { v: 84, a0: -PI, a1: 0, g: 170, w: 14, sd: e.n + b.id, rot: 'out', f: .7 }); });
        else { p.at(e.x, y0, X.Z); p.B(DROPS, 14, 0, -56, seg(t, .1, 1), { v: 138, a0: -PI, a1: 0, g: 210, w: 15, sd: e.n, rot: 'out', f: .7 }); }
      },
      pass: (b, a, z) => { const q = Math.abs(a - z) < 1 ? .5 : clamp((b.feet - a) / (z - a)); return Math.max(0, -310 + 570 * (1.6 - Math.sqrt(2.56 - 2.4 * q)) / 1.2 - 60); }, // when the wave is at b, in ms after the blow
      look(e, u, X, g) {
        const [a, z] = e.way || (e.way = this.way(e, X)), w = walls(e.st), Z = Math.min(1, X.Z), P = e.P; let n = 0;
        if (!e.q.length) { fans(g, e, P, { n: [32, 38], speed: [150 * Z, 400 * Z], size: [1.9 * Z, 3.8 * Z], floor: P.feet, walls: w, rest: [.22, .32] }); g.b(e, 'mist', 'mist', P.x, P.y, { n: [10, 12], radius: P.h * .4, size: [9, 16], alpha: .24 }); return; }
        const many = e.q.length > 4;
        each(e, X, (b, id) => {
          if (n++ > (g.rich ? 7 : 3)) return; const d = this.pass(b, a, z) / 1000, s = b.h, k = u - d;
          fans(g, { key: e.key + '.' + id }, b, { n: many ? [7, 9] : [15, 18], speed: [120 * Z, 330 * Z], size: [1.8 * Z, 3.6 * Z], floor: b.feet, walls: w, rest: [.22, .32] }, { delay: d });
          g.b(e, 'mist' + id, 'mist', b.x, b.y, { n: [4, 5], radius: s * .4, size: [8, 14], alpha: .24 }, { delay: d });
          g.q({ x: b.x, y: b.feet + 1, w: s * .85, h: s * .24, m: 'puddle', p: [env(k, 0, .25, 1, 1.7), 0, 0, 0], c: [.42, .72, 1, 1], t: u, s: e.sd + n * .1, under: true });
          g.fig('wet', id, env(k, 0, .15, 1.1, 1.8));
        });
      },
    },
    /* The bucket kicks and erupts, warm light flaring as the popcorn pops; it goes on popping as long as the cloud lies (fx.js, zones) */
    popcorn_blast: {
      d: 1050, end: 1.6, weight: 1,
      clip: { n: 'popcorn-blast', w: 168, y: -.3, fly: [0, 130] },
      air(t, e, X, p) {
        const k = seg(t, 0, .14);
        if (t < .3) p.S('star.y', 0, -26, 116 * out(seg(t, 0, .12)), .85 * (1 - t / .3), .3);
        if (e.s === e.vs ? !p.K('popcorn-blast', at(t * 1050, 1, [60, 120, 190, 260, 330, 410, 490, 570]), 0, -50, 138, 1 - seg(t, .56, .72)) /* over its own tent it empties itself and is gone: the heap stays (fx.js, covers) */ : !p.has('popcorn-blast')) p.S('prop-popcorn-bucket', 0, -20 - 10 * Math.sin(PI * k), 52 * (.8 + .2 * back(k)), 1 - seg(t, .8, 1), .12 * Math.sin(t * 34) * (1 - seg(t, 0, .5)));
        for (let i = 0, m = p.n(X.light.on ? 14 : 30); i < m; i++) {
          const d = .3 * rnd(i + e.n), q = seg(t, d, Math.min(1, d + .7)); if (q <= 0) continue;
          const vy = 120 + 120 * rnd(i + 90), y0 = -44 - vy * 1.5 * q + vy * 1.62 * q * q;
          p.S(CORN[i % 3], (rnd(i + 20) - .5) * 22 + (rnd(i + 60) - .5) * 118 * q, q > .55 ? Math.min(y0, 4 + 16 * (rnd(i + 30) - .5)) : y0, 15 + 8 * rnd(i + 5), fade(q, .75), (rnd(i) - .5) * 9 * Math.min(q, .86));
        }
      },
      /* a few of them land on every rival there */
      over(t, e, X, p) { each(e, X, g => { p.at(g.x, g.head, X.Z); for (let i = 0; i < 4; i++) { const q = seg(t, .16 + .07 * i, .62 + .07 * i); if (q > 0 && q < 1) p.S(CORN[i % 3], (rnd(i * 5 + g.x) - .5) * 22 + (rnd(i * 9 + e.n) - .5) * 58 * q, 8 - 92 * q * (1 - q) + 34 * q, 15 + 4 * rnd(i), fade(q, .7), (rnd(i) - .5) * 8 * q); } }); },
      look(e, u, X, g) {
        const P = e.P && e.P.ride ? e.P : avg(e.box), b = e.box, fl = e.P && e.P.ride ? e.P.feet : Math.min(b.y + b.h - 8, e.y + 14 * X.Z); // it pops where the rivals stand, or on the tent it covers
        for (let n = 0; n < 3; n++) {
          const d = n * .22, x = P.x + (n - 1) * b.w * .16, k = seg(u - d, 0, .4);
          g.b(e, 'pop' + n, 'kernels', x, fl - 20, { n: [22, 28], floor: fl, walls: walls(e.st) }, { delay: d });
          if (u >= d) { g.glow(x, fl - 24, b.w * .5, b.w * .42, [1, .85, .45], .3 * (1 - k)); g.ring(x, fl - 24, 6 + b.w * .42 * out3(k), 2.6 * (1 - k) + .6, [1, .9, .55], .7 * (1 - k)); }
          g.b(e, 'steam' + n, 'steam', x, fl - 24, { n: [4, 5] }, { delay: d });
        }
        g.b(e, 'butter', 'sparks', P.x, fl - 24, { n: [24, 30], colors: [0xfff0a0, 0xffd34d, 0xffffff], angle: -PI / 2, spread: .9 });
      },
    },
    /* Shock waves with a split of colour at their edge ring out over the stage, a star pops over every head, and the line turns round (board.js) */
    startle_horn: {
      d: 860, end: .95, shake: 3, weight: 1,
      clip: { n: 'startle-horn', w: 158, y: 0, fly: [0, 158], lead: 200 },
      from: e => e.b + (e.s ? 1 : -1) * 78, // how high over the feet the horn is: at the thrower's end of what it blows at
      behind: true, pre(a, e, X, p) { const up = e.s ? 1 : -1; return p.K('startle-horn', at(a, 0, [70, 130]), 0, -this.from(e), 158, 1, up * PI / 2, e.s ? { flip: false } : null); },
      under(t, e, X, p) { const ms = t * 860; p.K('startle-horn', at(ms, 3, [130, 240, 350, 470]), 0, -this.from(e), 158 * (1 + .1 * Math.exp(-ms / 90)), 1 - seg(ms, 520, 760), (e.s ? 1 : -1) * PI / 2 + Math.sin(t * 60) * .05 * (1 - t)); },
      air(t, e, X, p) {
        const up = e.s ? 1 : -1, y0 = -e.b - up * 74, k = pop(t, .12);
        if (!X.light.on) for (let i = 0; i < 4; i++) { const q = clamp(t * 1.55 - i * .16); if (q > 0 && q < 1) p.S(i & 1 ? 'ring.w' : 'ring.y', 0, y0 + up * 60 * q, 40 + 190 * q, .85 * (1 - q)); }
        if (!p.has('startle-horn')) p.S('prop-air-horn', -3, y0 - up * 6, 70 * k, fade(t, .55), up * PI / 2 + Math.sin(t * 60) * .07 * (1 - t));
      },
      over(t, e, X, p) { each(e, X, g => { p.at(g.x, g.head, X.Z); p.S('star.y', 0, 4, 50 * out(seg(t, .05, .25)), .9 * (1 - seg(t, .05, .5)), .4); }); },
      look(e, u, X, g) {
        const st = e.st, b = e.box, up = e.s ? 1 : -1, mx = st.x + st.w / 2, my = up > 0 ? b.y + 14 : b.y + b.h - 14;
        for (let n = 0; n < 3; n++) { const k = (u - n * .13) / .8; if (k > 0 && k < 1) g.shock(mx, my, st.w * .8 * out3(k), (12 - 3 * n) * (1 - k) + 2, (1 - k) * [1, .34, .2][n]); }
        if (u < .4) g.speed(mx, my, st.w * .95, .3, .55 * (1 - seg(u, 0, .4)), e.sd);
        g.glow(mx, my, st.w * .6, st.w * .6, [1, .8, .45], .34 * (1 - seg(u, 0, .4)));
        g.b(e, 'notes', 'notes', mx, my, { n: [9, 11], spread: 1.2, speed: [60, 130], angle: up > 0 ? PI / 2 : -PI / 2 });
        each(e, X, v => { const d = Math.max(0, (Math.hypot(v.x - mx, v.y - my) - 12) / (480 * X.Z)), a = env(u - d, 0, .08, .32, .55); g.star(v.x + v.h * .2, v.head - v.h * .1, v.h * .28 * back(seg(u - d, 0, .12)), 4, a, [1, .95, .55], .3); });
      },
    },
    /* The board dims for a moment, a lamp flicks on the body like a camera, its light streaks across the stage */
    spotlight_flick: {
      d: 760, end: 1.4, weight: 1.5,
      clip: { n: 'spotlight-flick', w: 124, y: -.38, fly: [0, 110], lead: 250 },
      side: e => (e.l ? -1 : 1) * 56, // the lamp stands where there is room beside the body: on the first stage to its right
      pre(a, e, X, p) { const x = this.side(e); return show(p, this.clip, at(a, 0, [65, 125, 190]), e, Math.min(1, a / 50), 0, { x, flip: x > 0 }); },
      under(t, e, X, p) { p.L('pool.c', 0, 0, 120, .9 * Math.min(1, t * 9) * fade(t, .3), 0, { h: 46 }); },
      air(t, e, X, p) {
        const q = seg(t, .04, .4), d = e.l ? -1 : 1;
        const x = this.side(e), ms = t * 760; if (!show(p, this.clip, 4 + Math.floor(ms / 90) % 4, e, 1 - seg(ms, 560, 740), 0, { x: x + Math.sign(x) * 7 * Math.exp(-ms / 70), flip: x > 0 })) p.S('prop-spotlight', d * (54 - 6 * pop(t, .1)), -e.b - 58, 46 * pop(t, .1), fade(t, .55), d * -.35, d > 0 ? null : { flip: true });
        p.S('fx-flare', 0, -e.b, 140 * Math.sin(PI * q), 1, .5 * q);
        if (!X.light.on) { p.L('rays.c', 0, -e.b, 150 * out(q), .8 * (1 - q), .3); p.B(['fx-sparkle-gold', 'spark-neon'], 9, 0, -e.b, seg(t, .04, 1), { v: 66, w: 15, sd: e.n, g: 18, any: 0, shrink: .6 }); }
      },
      look(e, u, X, g) {
        const P = e.P, s = P.h, st = e.st, k = 1 - seg(u, 0, .5), dim = .5 * env(u, 0, .06, .4, 1.15), d = e.l ? -1 : 1, ba = env(u, 0, .05, .16, .5) * .5 + env(u, 0, .05, .6, 1.3) * .5;
        if (dim > .004) g.q({ x: X.W / 2, y: X.H / 2, w: X.W / 2, h: X.H / 2, m: 'dim', p: [P.x - X.W / 2, P.y - X.H / 2, s * .7, s * .6], c: [0, 0, .03, dim] });
        if (!P.ride) g.fig('flash', e.tgt, .8 * (1 - out3(seg(u, 0, .3))));
        const lx = this.side(e) * .97, ly = P.feet - 56 * X.Z; g.beam(P.x + lx * X.Z, ly, P.x - d * s * 1.15, lerp(ly, P.y, 1.7), s * .46, .14, ba * .36, .5, WARM); // the lamp's own light, full of dust, through the body and on
        g.q({ x: P.x, y: P.y, w: Math.max(90, st.w * 1.5), h: 12, m: 'streak', p: [3, 2, 0, 0], c: [.86, .95, 1, .7 * k], b: 'add' });
        g.q({ x: P.x, y: P.y, w: s, h: 7, rot: PI / 2, m: 'streak', p: [3, 2.4, 0, 0], c: [.86, .95, 1, .8 * k], b: 'add' });
        g.glow(P.x, P.y, s * 1.3, s * 1.3, WHITE, .24 * (1 - seg(u, 0, .2)));
        g.b(e, 'burst', 'burst', P.x, P.y, { n: [24, 30] });
        g.b(e, 'sparkles', 'sparkles', P.x, P.y, { n: [18, 22], radius: s * .4, colors: [0xffffff, 0xfff1c4] }, { delay: .12 });
        g.floor(P.x, P.feet, s * .8, s * .24, WARM, .9 * (1 - seg(u, .6, 1.4)));
      },
    },
    /* A boxing glove shoots out from the opposite side, a comic impact, then a streak of speed behind the body to where it lands */
    shove: {
      d: 700, end: 1.3, shake: 5, weight: 1,
      clip: { n: 'shove', w: 196, y: 0, mid: 1, fly: [0, 180], lead: 130 },
      pre(a, e, X, p) { X.inside(p, e.l); return show(p, this.clip, at(a, 0, [70]), e, 1, 0, { x: -e.dir * (50 + 8 * seg(a, 60, 130)), flip: e.dir < 0 }); },
      air(t, e, X, p) {
        X.inside(p, e.l); // it comes out of the bushes beside its stage, never over the stage behind them
        if (p.has('shove')) {
          const d = e.dir, ms = t * 700, y = -e.b, q = seg(ms, 80, 340), a = 1 - seg(ms, 430, 600);
          if (ms > 40) p.S('star.y', d * 26, y, 150 * out3(q), .95 * (1 - q), .2);
          p.S('trail.' + (e.s ? 'r' : 'b'), -d * 60, y, 150, .85 * (1 - seg(ms, 100, 380)), 0, { flip: d < 0, h: 52 });
          show(p, this.clip, at(ms, 2, [45, 190, 270, 340, 410]), e, a, 0, { x: -d * (50 - 8 * seg(ms, 0, 60) + 26 * seg(ms, 260, 500)), flip: d < 0 });
          if (ms > 60) { p.S('fx-dust-2', -d * 20, -10, 50 + 26 * q, .8 * (1 - seg(ms, 90, 620)), 0, { flip: d > 0 }); if (!X.light.on) p.B(['fx-sparkle-gold', 'dizzy-star'], 8, 0, y, seg(ms, 80, 700), { v: 84, a0: d > 0 ? -1.1 : PI - 1.1, a1: d > 0 ? 1.1 : PI + 1.1, w: 15, sd: e.n, spin: 4 }); }
          return;
        }
        const d = e.dir, k = t < .2 ? out3(t / .2) : 1 - .28 * io(seg(t, .38, .8)), x = -d * (118 - 84 * k), a = Math.min(1, t * 12) * fade(t, .62), y = -e.b;
        p.S('trail.' + (e.s ? 'r' : 'b'), x - d * 58, y, 130, .8 * a * (1 - seg(t, .2, .55)), 0, { flip: d < 0, h: 44 });
        p.S('prop-spring', x - d * 46, y + 3, 54, a, 0, { h: 24 });
        p.S('prop-glove', x, y, 78 * (t > .16 && t < .3 ? 1.14 : 1), a, 0, { flip: d < 0 });
        if (t > .13) {
          const q = seg(t, .13, .5);
          p.S('star.y', -d * 8, y, 104 * out3(q), .95 * (1 - q), .2);
          if (!X.light.on) p.B(['fx-sparkle-gold', 'dizzy-star'], 8, 0, y, seg(t, .13, 1), { v: 84, a0: d > 0 ? -1.1 : PI - 1.1, a1: d > 0 ? 1.1 : PI + 1.1, w: 15, sd: e.n, spin: 4 });
          p.S('fx-dust-2', -d * 20, -10, 50 + 26 * q, .8 * (1 - seg(t, .13, .9)), 0, { flip: d > 0 });
        }
      },
      look(e, u, X, g) {
        const x = e.x, y = e.y - e.b * X.Z, s = e.P0h, v = u - .09, d = e.dir; if (v < 0) return;
        g.speed(x, y, s * 1.6, .46, .5 * (1 - seg(v, 0, .3)), e.sd); // round the glove, never over it
        g.shock(x, y, s * .2 + s * 1.3 * out3(seg(v, 0, .4)), 6 * (1 - seg(v, 0, .4)) + 1, .5 * (1 - seg(v, 0, .4)));
        g.b(e, 'sparks', 'sparks', x, y, { n: [30, 38], colors: [0xfff1b0, 0xffffff, 0xffd34d], angle: d > 0 ? 0 : PI, spread: 1.2 }, { delay: .09 });
        g.b(e, 'dust', 'dust', x, e.y, { n: [12, 14] }, { delay: .09 });
        X.flight(e, g, R.FxLight.SIDE[e.s]);
      },
    },
    /* It bursts to powder, the body frosts over from where it struck; when it thaws the snow flakes off */
    snowball_toss: {
      d: 780, decal: ['frost-floor', 108, 2100], weight: 1,
      clip: { n: 'snowball-toss', w: 186, y: -.07, mid: 1, fly: [0, 126] },
      draw(ms, e, p) { return show(p, this.clip, at(ms, 2, [70, 160, 280, 420, 560]), e, 1 - seg(ms, 560, 700)); },
      under(t, e, X, p) { if (t * 780 >= BACK) this.draw(t * 780, e, p); },
      air(t, e, X, p) {
        const y = -e.b, ms = t * 780;
        if (ms < BACK ? !this.draw(ms, e, p) : !p.has('snowball-toss')) p.S('fx-smoke-1.w', 0, y, 100 * pop(t, .2) * (1 + .2 * t), .8 * (1 - t));
        p.B(SNOW, X.light.on ? 7 : 14, 0, y, t, { v: 82, g: 105, w: 20, sd: e.n, spin: 5 });
        if (!X.light.on) { p.B(['snowflake'], 7, 0, y - 8, t, { v: 70, g: 30, w: 17, sd: e.n + 11, spin: 3 }); p.ring(0, 0, 110, t, 'w'); }
      },
      look(e, u, X, g) {
        const P = e.P, w = walls(e.st), s = P.h, hy = P.y - s * .1, k = seg(u, 0, .4);
        g.b(e, 'burst', 'snow', P.x, hy, { n: [46, 56], floor: P.feet + 2, walls: w, rest: [.18, .28] });
        g.b(e, 'powder', 'powder', P.x, hy, { radius: s * .2, alpha: .45 });
        g.b(e, 'sparkle', 'sparkles', P.x, hy, { n: [14, 18], colors: [0xffffff, 0xd8f0ff] });
        g.ring(P.x, hy, s * .2 + s * .5 * out3(k), 3.4 * (1 - k) + .8, ICE, .85 * (1 - seg(u, .1, .4)));
        g.glow(P.x, hy, s * .9, s * .9, ICE, .2 * (1 - seg(u, 0, .3)));
      },
    },
    /* Frost races over the floor, ice needles shoot up, the body stands sealed in clear ice (fx.js draws the ice as long as it lasts) */
    freeze_pop: {
      d: 1000, end: 1.2, decal: ['frost-floor', 132, 2400], shake: 4, weight: 1.2,
      clip: { n: 'freeze-pop', w: 196, y: -.4, fly: [0, 200], lead: 170 },
      behind: true, pre(a, e, X, p) { return show(p, this.clip, at(a, 0, [55, 115]), e, 1, 0, { z: .94 }); },
      under(t, e, X, p) { const ms = t * 1000; show(p, this.clip, at(ms, 3, [50, 120, 220, 340, 460, 560]), e, 1 - seg(ms, 560, 700), 0, { z: .9 + .06 * Math.exp(-ms / 60) }); },
      air(t, e, X, p) {
        if (p.has('freeze-pop')) {
          p.glow('i', 0, -e.b, 150, .4 * (1 - seg(t, 0, .5)));
          if (!X.light.on) { p.B(SHARD, 11, 0, -e.b, t, { v: 112, g: 120, w: 20, sd: e.n, spin: 5, f: .65 }); p.ring(0, 0, 140, t, 'i'); } return;
        }
        const q = seg(t, 0, .16), y = -e.b, k = out3(seg(t, .08, .3));
        p.glow('i', 0, y, 180, .55 * (1 - t));
        p.S('frost-burst', 0, y, 168 * k, fade(t, .6), .35 * (1 - k));
        p.S('prop-ice-pop', 4, y - 26 - 84 * (1 - q * q), 62, fade(t, .6), .35 + .2 * (1 - q));
        if (!X.light.on) { if (t > .14) p.B(SHARD, 13, 0, y, seg(t, .14, 1), { v: 112, g: 120, w: 21, sd: e.n, spin: 5, f: .65 }); p.ring(0, 0, 140, t, 'i'); }
      },
      look(e, u, X, g) {
        const P = e.P, w = walls(e.st), s = P.h, cy = P.feet - s * .5, k = seg(u, 0, .4);
        g.b(e, 'powder', 'powder', P.x, P.feet - s * .15, { n: [9, 12], radius: s * .3, alpha: .38 });
        g.b(e, 'glints', 'sparkles', P.x, cy, { n: [16, 20], radius: s * .4, colors: [0xffffff, 0xcff1ff] });
        g.b(e, 'strike', 'shards', P.x, cy, { n: [20, 26], speed: [180, 400], floor: P.feet + 2, walls: w, rest: [.15, .25] });
        g.ring(P.x, cy, s * .3 + s * .45 * out3(k), 5.4 * (1 - k) + 1.2, ICE, 1 - seg(u, .15, .45), true);
        g.ring(P.x, cy, s * .2 + s * .42 * out3(seg(u, .06, .4)), 3 * (1 - seg(u, .06, .4)) + .8, WHITE, .8 * (1 - seg(u, .15, .4)));
        g.glow(P.x, cy, s * 1.2, s * 1.2, ICE, .26 * (1 - seg(u, 0, .3)));
      },
    },
    /* A storm runs over every open stage, starting where it was played: driven snow, a white squall, frost creeping in from the edge */
    blizzard: {
      d: 1700, end: 2.9, wide: true, decal: ['frost-floor', 126, 2600], shake: 4, weight: 2,
      clip: { n: 'blizzard', w: 176, y: 0, mid: 1, fly: [0, 84] },
      under(t, e, X, p) { this.over(t, e, X, p, 0); },
      over(t0, e, X, p, place = 1) {
        for (const o of e.lanes) {
          const t = clamp(t0 * 1.1 - .05 * Math.abs(o.l - e.l)), a = Math.min(1, t * 7) * fade(t, .66), sd = e.n + o.l * 17; if (a <= 0 || t >= 1) continue;
          const c = avg(o.box); p.at(c.x, lerp(c.y, o.y - 36 * X.Z, .7), X.Z);
          const w = 176 * (.6 + .4 * out3(seg(t, 0, .2)));
          if (place === 0) { // the storm turns behind them, only its flakes and streaks fly in front
            const n = t0 * 1700 / 78 + o.l * 4, f = n % 1, z = w * 1.02, b = a; // two pictures run into each other, so twelve are a storm that turns without a step
            if (p.K('blizzard', Math.floor(n) % 12, 0, 6, z, b * (p.share < 1 ? 1 : 1 - f * f))) { if (p.share >= 1) p.K('blizzard', (Math.floor(n) + 1) % 12, 0, 6, z, b * (1 - (1 - f) * (1 - f))); }
            else p.S('snow-vortex', 0, 8, w, .8 * a, -t * 7);
            continue;
          }
          if (X.light.on) continue;
          const half = o.box.w / X.Z / 2;
          for (let i = 0, m = p.n(17); i < m; i++) {
            const q = (rnd(i + sd) + t * (1.7 + .9 * rnd(i + 40))) % 1, k = Math.sin(q * PI), x = -92 + rnd(i + 90) * 130 + q * 74; if (Math.abs(x) > half) continue;
            if (i % 3) p.S('streak.w', x, -90 + q * 180, 34, .75 * a * k, 1.24); else p.S('snowflake', x, -90 + q * 180, 12 + 9 * rnd(i), a * k, q * 6);
          }
          p.B(SHARD, 6, 0, 0, seg(t, .02, .5), { v: 96, g: 60, w: 16, sd, spin: 5 }); p.ring(0, 30, 150, seg(t, 0, .4), 'i');
        }
      },
      look(e, u0, X, g) {
        for (const o of e.lanes) {
          const u = u0 - .16 * Math.abs(o.l - e.l), b = o.box, w = walls(o.st), sd = (e.sd + o.l * .31) % 1, K = '_' + o.l; if (u < 0) continue;
          g.box(b, 'fog', [.26 * env(u, 0, .25, 1.1, 2.4), b.r, out3(seg(u, 0, .4)), 0], [.96, .99, 1, 1], { q: [.6, .72, .88, 0], t: u * 1.6 + sd * 10, s: sd });
          for (let n = 0; n < 5; n++) g.b(e, 'snow' + n + K, 'flakes', b.x + b.w / 2, b.y + 8, { n: [14, 18], box: [b.w, 10], angle: PI / 2 - .55, spread: .3, speed: [90, 220], life: [.8, 1.2], walls: w }, { delay: .16 * Math.abs(o.l - e.l) + n * .22 });
          g.b(e, 'hail' + K, 'shards', b.x + b.w / 2, b.y + b.h / 2, { n: [12, 16], box: [b.w * .7, b.h * .4], speed: [120, 260], floor: b.y + b.h - 6, walls: w }, { delay: .16 * Math.abs(o.l - e.l) });
          g.glow(b.x + b.w / 2, b.y + b.h / 2, b.w * .8, b.h * .6, ICE, .26 * (1 - seg(u, 0, .5)));
          for (const id of g.rich ? o.q : o.q.slice(0, 2)) { const v = X.body(id); if (v) g.q({ x: v.x, y: v.feet - v.h * .04, w: Math.max(v.h * .9, b.w * .56), h: v.h * .4, m: 'frostfloor', p: [out3(seg(u, .2, .6)), seg(u, 1.9, 2.4), 0, 0], c: [1, 1, 1, 1], s: sd, under: true }); }
        }
      },
    },
    /* Bouquets land, petals spiral up round your own team and shower down, everybody lit gold */
    encore_flowers: {
      d: 1250, end: 2.1, weight: .6, decal: ['petals-floor', 124, 2300],
      clip: { n: 'encore-flowers', w: 168, y: -.31, fly: [1, 104] },
      under(t, e, X, p) { p.L('pool.k', 0, -6, 150, .7 * Math.min(1, t * 6) * fade(t, .55), 0, { h: 110 }); const ms = t * 1250; show(p, this.clip, at(ms, 2, [80, 160, 240, 330, 460, 620, 800]), e, 1 - seg(ms, 1000, 1240), 0, { z: 1 + .05 * Math.sin(ms / 70) * Math.exp(-ms / 300) }); },
      air(t, e, X, p) {
        const q = seg(t, 0, .2);
        if (!p.has('encore-flowers')) p.S('prop-bouquet', 0, -34 - 26 * out3(q), 64 * back(q), fade(t, .3), .1 * Math.sin(t * 16));
        if (!X.light.on) for (let i = 0, m = p.n(22); i < m; i++) {
          const k = clamp(t * 1.3 - rnd(i) * .3); if (k <= 0 || k >= 1) continue;
          p.S(i % 4 ? 'petal-pink' : 'rose', (rnd(i + e.n) - .5) * 104 + Math.sin(k * 6 + i) * 9, -118 + k * 146, i % 4 ? 13 : 24, Math.min(1, k * 8) * fade(k, .75), k * 4 * (rnd(i + 5) - .5) + i);
        }
      },
      over(t, e, X, p) { each(e, X, g => { p.at(g.x, g.y, X.Z); p.B(['fx-sparkle-gold', 'rose'], 4, 0, 0, seg(t, .1, .8), { v: 44, a0: -2.6, a1: -.5, w: 14, any: 0, sd: e.n }); }); },
      look(e, u, X, g) {
        const b = e.box; let n = 0;
        each(e, X, (v, id) => {
          if (n++ > 4) return; const s = v.h, a = out3(seg(u, 0, .25)) * (1 - seg(u, 1.2, 2));
          g.fig('gold', id, a); g.floor(v.x, v.feet + 1, s * .65, s * .18, GOLD, .65 * a);
          for (let k = 0; k < 4; k++) { const th = k * 1.9 + n; g.b(e, 'spiral' + id + '.' + k, 'petals', v.x + Math.cos(th) * s * .42, v.feet - s * .1 - k * s * .2, { n: [5, 7], angle: -PI / 2 + Math.cos(th) * .6, spread: .5, speed: [50, 130], life: [1.1, 1.7] }, { delay: k * .1 }); }
        });
        g.b(e, 'shower', 'petals', b.x + b.w / 2, b.y + 10, { n: [38, 46], box: [b.w * .8, 6], angle: PI / 2, spread: 1.2, speed: [30, 110], gravity: [70, 130], walls: walls(e.st) }, { delay: .35 });
        g.b(e, 'glint', 'sparkles', b.x + b.w / 2, b.y + b.h / 2, { n: [18, 24], box: [b.w * .8, b.h * .6], colors: [0xfff1b0, 0xffffff, 0xffb3e6] }, { delay: .2 });
      },
    },
    /* Two speakers jump up; the stage half turns into a dance floor for as long as the song lasts (fx.js, zones) */
    amp_up: {
      d: 820, end: .9, weight: .8,
      clip: { n: 'amp-up', w: 118, y: -.35, fly: [2, 78] },
      air(t, e, X, p) {
        const k = 1 + .12 * Math.max(0, Math.sin(t * 25)) * (1 - t), w = pop(t) * k;
        for (let i = 0; i < 3; i++) { const q = clamp(t * 1.5 - i * .22); if (q > 0 && q < 1) p.S('floorring.y', 0, 8 - 100 * q, 130 * (1 - q * .3), 1 - q); }
        if (!p.has('amp-up')) { p.S('prop-speaker', -36, -20, 40 * w, fade(t, .5), -.08); p.S('prop-speaker', 36, -20, 40 * w, fade(t, .5), .08, { flip: true }); }
        p.B(NOTES, 8, 0, -30, t, { v: 80, a0: -2.5, a1: -.6, w: 20, any: 0, sd: e.n, sway: 8 });
      },
      look(e, u, X, g) {
        const b = e.box, k = seg(u, 0, .6), c = avg(b);
        g.ring(c.x, c.y, 10 + b.w * out3(k), 8 * (1 - k) + 1, [1, .83, .45], 1 - k, true);
        g.b(e, 'sparks', 'sparks', c.x, b.y + b.h - 10, { n: [24, 30], colors: [0xffd46e, 0xffb3e6, 0x9fe8ff], angle: -PI / 2, spread: 1 });
      },
    },
    /* A green cloud rises to fill the struck half; it stays for as long as it lies there (fx.js, zones) */
    stink_cloud: {
      d: 760, end: .7, weight: .8,
      clip: { n: 'stink-cloud', w: 150, y: -.3, fly: [0, 76] },
      under(t, e, X, p) {
        for (let i = 0; i < p.n(9); i++) { const q = out3(clamp(t * 1.2 - .03 * i)), a = rnd(i + e.n) * TAU; p.S('stink-puff-' + (1 + i % 3), Math.cos(a) * 48 * q, -34 + Math.sin(a) * 36 * q, 32 + 46 * q, .95 * (1 - t), (rnd(i) - .5) * 1.4 * t); }
      },
      look(e, u, X, g) {
        const b = e.box, c = avg(b);
        g.b(e, 'blast', 'steam', c.x, c.y, { n: [16, 20], colors: [0x9be05a, 0xc8f27a, 0x7cc443], alpha: .3, size: [12, 22], speed: [50, 160], spread: 1.6, box: [b.w * .3, b.h * .2], walls: walls(e.st) });
        g.glow(c.x, c.y, b.w * .75, b.h * .5, [.62, .95, .3], .3 * (1 - seg(u, 0, .55)));
      },
    },
    /* Lightning bridges the two stages, the body dragged along it crackling, field lines round the magnet */
    magnet_beam: {
      d: 900, end: 1.1, weight: 1.2,
      clip: { n: 'magnet-beam', w: 132, y: 0, fly: [0, 112] },
      goal: (e, X) => { const b = X.half(e.vs, e.l), u = e.lock && X.unit(e.lock); return X.next(e.vs, e.l, u && u.c) || b && { x: b.x + b.w / 2, y: b.y + b.h * .55 }; }, // the magnet lands where the body will come to
      over(t, e, X, p) {
        const g = X.body(e.tgt) || e.P, B = e.to, a = Math.min(1, t * 10) * (e.moved ? fade(t, .55) : 1 - seg(t, .3, .5)), dx = B.x - e.x, dy = B.y - (e.y - e.b * X.Z), L = Math.hypot(dx, dy), d = dx < 0 ? 1 : -1;
        if (!X.light.on && L > 20) { p.at(B.x - dx / 2, B.y - dy / 2, 1); p.S('magnet-beam', 0, 0, 74 * X.Z, .95 * a, Math.atan2(-dy, -dx) + PI / 2 + PI, { h: L + 30, flip: (t * 14 | 0) & 1 }); }
        p.at(B.x, B.y, X.Z);
        for (let i = 0; i < 3; i++) { const q = (t * 2.6 + i / 3) % 1; p.S('ring.k', 0, 0, 30 + 60 * (1 - q), .8 * a * q); }
        const an = Math.atan2(e.y - e.b * X.Z - B.y, e.x - B.x); // its poles look to where the body came from
        if (!p.K('magnet-beam', 1 + Math.floor(t * 900 / 70) % 6, -Math.cos(an) * 26, -Math.sin(an) * 26, 132 * (.8 + .2 * pop(t)), a, an + PI / 2 + .05 * Math.sin(t * 50), { mid: 1 })) p.S('prop-magnet', -d * 34, -4, 64 * pop(t), a, d * PI / 2 + .06 * Math.sin(t * 50));
        if (e.moved) { p.at(g.x, g.y, X.Z); p.S('star.k', 0, 0, 84 * out3(seg(t, .5, .75)), .9 * (1 - seg(t, .5, .8))); }
      },
      look(e, u, X, g) {
        const b = X.body(e.tgt), B = e.to, A = b ? { x: b.x, y: b.y } : { x: e.x, y: e.y - e.b * X.Z }, a = e.moved ? env(u, 0, .05, .42, .6) : env(u, 0, .05, .2, .42), fl = .75 + .25 * Math.sin(u * 40) * Math.sin(u * 17), s = e.P0h;
        if (a > .004) {
          const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, rot = Math.atan2(dy, dx), x = (A.x + B.x) / 2, y = (A.y + B.y) / 2;
          if (L > 14) { g.q({ x, y, w: L / 2, h: 34, rot, m: 'arc', p: [15, 1.9, 22, a * fl], c: [...VIOLET, 1], b: 'add', t: u, s: e.sd }); g.q({ x, y, w: L / 2, h: 27, rot, m: 'arc', p: [9, 1.1, 31, .8 * a * fl], c: [...CYAN, 1], b: 'add', t: u, s: e.sd + .5 }); }
          g.glow(A.x, A.y, 38, 38, VIOLET, .7 * a * fl); g.glow(B.x, B.y, 40, 40, CYAN, .34 * a * fl);
          g.q({ x: B.x, y: B.y, w: e.st.w * .6, h: e.st.w * .6, m: 'fieldlines', p: [.85 * a, 0, 0, 0], c: [...VIOLET, 1], b: 'add', t: u });
        }
        g.b(e, 'sparksA', 'sparks', e.x, e.y - e.b * X.Z, { n: [26, 32], colors: [0xd9c2ff, 0xffffff, 0x9fe8ff] });
        if (u >= .46 && e.moved) { g.b(e, 'sparksB', 'sparks', B.x, B.y, { n: [24, 28], colors: [0xd9c2ff, 0xffffff, 0x9fe8ff] }); const k = seg(u, .46, .9); g.shock(B.x, B.y, s * .2 + s * 1.3 * out3(k), 6 * (1 - k) + 1, .8 * (1 - k)); }
        g.fig('jolt', e.tgt, .85 * (1 - seg(u, .42, .62))); // it ends as the body lands: what the paint has done to it has to be seen
      },
    },
    /* The big drum beats in the middle, and over the tent of every open stage a rocket bursts and confetti blasts out: there a helper comes out */
    grand_parade: {
      d: 1900, end: 2.4, wide: true, shake: 6, weight: 2, decal: ['confetti-floor', 122, 3000],
      clip: { n: 'grand-parade', w: 158, y: -.1, mid: 1, fly: [0, 130], lead: 470 },
      door: (q, v) => ({ x: q.x, y: v ? q.feet + q.h * .28 : q.head - q.h * .02 }), // where a helper comes out of its tent
      goal: (e, X) => { const l = X.m.open[1] ? 1 : X.m.open[e.l] ? e.l : Math.max(0, X.m.open.indexOf(true)), b = X.half(e.vs, l); return b && { x: b.x + b.w / 2, y: b.y + b.h * (e.vs ? .94 : .06) }; },
      behind: true, pre(a, e, X, p) { return p.K('grand-parade', at(a, 0, [80, 160, 235, 315, 395]), 0, -8, 158, Math.min(1, a / 60)); },
      under(t, e, X, p) { const c = this.goal(e, X), ms = t * 1900; if (!c) return; p.at(c.x, c.y, X.Z); p.K('grand-parade', at(ms, 6, [70, 160, 280, 400, 540]), 0, -8, 158 * (1 + .05 * Math.exp(-ms / 80)), 1 - seg(ms, 760, 1000)); },
      over(t, e, X, p) {
        const m = e.lanes.find(o => o.l === 1) || e.lanes.find(o => o.l === e.l) || e.lanes[0] || { box: e.box }, c = this.goal(e, X) || avg(m.box), k = 1 + .16 * Math.max(0, Math.sin(t * 30)) * (1 - t);
        for (const [i, o] of e.lanes.entries()) {
          const q = seg(t, .02 + .06 * i, .26 + .06 * i), tent = X.ride(e.vs, o.l), b = tent ? this.door(tent, e.vs) : avg(o.box); if (q <= 0 || q >= 1) continue;
          p.at(b.x, b.y, X.Z); p.S('star.' + 'ykb'[i % 3], 0, 0, 104 * out3(q), .7 * (1 - q), i);
          if (!X.light.on) { p.ring(0, 34, 140, q, 'c'); p.B(CONF, 16, 0, 0, q, { v: 110, g: 60, w: 14, sd: e.n + i * 9, spin: 5 }); p.B(STREAM, 4, 0, 0, q, { v: 90, g: 40, w: 30, sd: e.n + i, spin: 2 }); }
        }
        p.at(c.x, c.y, X.Z); if (!p.has('grand-parade')) p.S('prop-parade-drum', 0, 0, 104 * pop(t, .1) * k, fade(t, .35), .05 * Math.sin(t * 30));
      },
      look(e, u0, X, g) {
        const ink = [GOLD, [1, .45, .8], [.45, .85, 1]], hex = [0xffb21e, 0xff3f9c, 0x2fb4ff], pale = [0xffe08a, 0xffa3d0, 0xa6e6ff];
        e.lanes.forEach((o, n) => {
          const b = o.box, d = .12 + n * .16, x = b.x + b.w / 2, tent = X.ride(e.vs, o.l), u = u0 - d, up = e.vs ? 1 : -1, foot = tent ? this.door(tent, e.vs).y : b.y + b.h / 2,
            y = foot + up * 26 * X.Z, // over the door, never over the health number of the tent
            k = seg(u, 0, .7), K = '_' + o.l;
          g.b(e, 'rocket' + K, 'rockets', x, y + 60 * X.Z, { speed: [260, 260], gravity: [300, 300], drag: [.45, .45], life: [.3, .3], spread: 0 }, { delay: Math.max(0, d - .3) });
          g.b(e, 'fw' + K, 'firework', x, y, { n: [40, 50], speed: [120, 250], colors: [hex[n % 3], hex[n % 3], pale[n % 3]] }, { delay: d });
          g.b(e, 'fw2' + K, 'sparkles', x, y, { n: [14, 18], radius: o.st.w * .3, colors: [pale[n % 3]] }, { delay: d + .25 });
          g.b(e, 'confetti' + K, 'confetti', x, foot, { n: [44, 54], box: [b.w * .3, 6], walls: walls(o.st), speed: [180, 400], angle: up * PI / 2 }, { delay: d + .05 });
          if (u < 0) return;
          g.glow(x, y, o.st.w * 1.2, o.st.w * 1.2, ink[n % 3], (n ? .24 : .4) * (1 - seg(u, 0, .6))); // three bangs, one flash: the later two are colour more than light
          g.ring(x, y, 10 + o.st.w * .42 * out3(k), 3.4 * (1 - k) + .8, ink[n % 3], (n ? .5 : .85) * (1 - k), true);
        });
      },
    },
  };
})();

/* The ride match's effects, part 3 of 4: the fighters' abilities, and the win.

   f, an ability that plays: s whose (0 below, 1 above), l stage, id card, key, sd seed, P the fighter that does it and
   T everybody it reaches (bodies as in fx-tricks.js, ride:true for a ride), all in CSS px. `air` is painted round the fighter with
   everything else in local units: b the first target, q all targets [{x, y feet, h}], x0 the middle of the stage, foot its feet. */
R.FxActs = (() => {
  const { M, DROPS, CORN, SHARD, CONF, WOOD, SNOW, STREAM, NOTES } = R.FxDraw, { rnd, clamp, seg, out, out3, io, back, fade, env, lerp, pop, TAU } = M,
    { WATER, ICE, GOLD, VIOLET, CYAN, PINK, FIRE, GREEN, WHITE, SIDE } = R.FxLight, PI = Math.PI;

  /* what an ability throws is a thing of the fighter's own (`t-<card>`, pointing to the right); these fly with their point ahead */
  const FLY = new Set(['rocket_rabbit', 'shadow_raccoon']),
    HEX = { w: 0xffffff, y: 0xffd34d, o: 0xff9d3c, r: 0xff5c6c, k: 0xff8fe0, g: 0x7dff9c, b: 0x57b0ff, i: 0xbfeaff, v: 0xc79bff, t: 0x3fe0c5, c: 0xffe9b0 }, RGB = {}, A = R.FxAtlas.f;
  for (const k in HEX) RGB[k] = [(HEX[k] >> 16) / 255, (HEX[k] >> 8 & 255) / 255, (HEX[k] & 255) / 255];
  /* a fighter's thing, size how long its longer side is; one that points somewhere is mirrored, never upside down */
  function thing(p, id, x, y, size, al, rot, aimed) { const k = p.A['t-' + id] ? 't-' + id : 'applause-star-gold', f = p.A[k], back = aimed && Math.cos(rot) < -.01; p.S(k, x, y, size * Math.min(1, f[2] / f[3]), al, back ? rot + PI : rot, back ? { flip: true } : null); }

  /* one thing thrown hard at b, then it bursts */
  function bolt(p, t, f, id, w, ink, bits, to = f.b, quiet) {
    if (t <= 0) return; const e = clamp(t / .22), an = Math.atan2(to[1], to[0]);
    if (e < 1) { const q = e * e, x = to[0] * q, y = to[1] * q; p.L('trail.' + ink, x - Math.cos(an) * w, y - Math.sin(an) * w, w * 2.8, .85, an, { h: w * .85 }); const fly = FLY.has(id); if (A[id]) p.S(id, x, y, w, 1, e * 5); else thing(p, id, x, y, w * 1.25, 1, fly ? an : an * .2 + e * 5, fly); return; }
    const q = seg(t, .22, 1);
    if (!quiet) { p.glow(ink, to[0], to[1], 110, .6 * (1 - q)); p.S('star.' + (q < .2 ? 'w' : ink), to[0], to[1], 94 * out3(clamp(q * 2)), 1 - q, .3); }
    p.B(bits, 7, to[0], to[1], q, { v: 74, g: 70, w: 15, sd: 5, spin: 6 });
  }
  /* the light of the same: sparks fly on, a ring, a short glow. at = seconds until it arrives */
  function boltLook(g, f, u, X, at, ink, hex, o) {
    const T = f.T[0] || f.P, x = T.x, y = T.y, k = seg(u, at, at + .4), Z = X.Z;
    if (u < at) { const q = u / at, q0 = Math.max(0, q - .35); g.streak(lerp(f.P.x, x, q0 * q0), lerp(f.P.y, y, q0 * q0), lerp(f.P.x, x, q * q), lerp(f.P.y, y, q * q), 9 * Z, RGB[ink], .8); }
    g.b(f, 'hit', 'sparks', x, y, Object.assign({ n: [26, 34], colors: hex || [HEX[ink], 0xffffff], speed: [90, 330] }, o), { delay: at });
    if (u >= at) { g.ring(x, y, (10 + 62 * out3(k)) * Z, 4 * (1 - k) + .8, RGB[ink], .9 * (1 - k), true); g.glow(x, y, 80 * Z, 80 * Z, RGB[ink], .3 * (1 - k)); }
  }
  const flood = (g, f, X, f2) => { for (const [i, T] of f.T.entries()) if (i < 12) f2(T, i); };

  const ACTS = {
    /* ---- on landing */
    rocket_rabbit: { d: 640, air: (t, f, p) => bolt(p, t, f, 'rocket_rabbit', 40, 'o', ['ember']), look(e, u, X, g) { boltLook(g, e, u, X, .14, 'o', [0xffe08a, 0xff9d3c, 0xff5a2a]); g.b(e, 'smoke', 'dust', (e.T[0] || e.P).x, (e.T[0] || e.P).y, { n: [8, 10] }, { delay: .15 }); } },
    ninja_lemur: {
      d: 640,
      air(t, f, p) {
        const g = out3(clamp(t * 3)), [x, y] = f.b, an = Math.atan2(y, x), L = Math.hypot(x, y);
        p.S('streak.v', x / 2, y / 2, L + 30, .9 * (1 - t), an, { h: 26 });
        for (const k of [-1, 1]) p.S('streak.w', x, y, 124 * g, 1 - t, k * .8, { h: 20 });
        p.B(['t-ninja_lemur'], 3, x, y, t, { v: 60, w: 24, spin: 9, sd: 4 });
      },
      look(e, u, X, g) {
        const T = e.T[0] || e.P, k = seg(u, .06, .5), s = T.h || 70 * X.Z;
        for (const d of [-1, 1]) { const q = out3(seg(u, .05 + .06 * (d > 0), .22 + .06 * (d > 0))), L = s * .95 * q, a = d * .8; g.streak(T.x - Math.cos(a) * L, T.y - Math.sin(a) * L, T.x + Math.cos(a) * L, T.y + Math.sin(a) * L, 8 * X.Z, [.9, .84, 1], 1.2 * (1 - k)); }
        g.b(e, 'cut', 'sparks', T.x, T.y, { n: [22, 28], colors: [0xe6dcff, 0xffffff, 0xb48cff], speed: [120, 380] }, { delay: .07 });
        g.shock(T.x, T.y, s * .9 * out3(k), 6 * (1 - k) + 1, .7 * (1 - k));
      },
    },
    mailman_sprint: {
      d: 700,
      air(t, f, p) { for (let i = 0; i < 3; i++) bolt(p, clamp(t * 1.25 - i * .09), f, 'mailman_sprint', 34, 'v', ['ticket-stub-blue', 'spark-neon'], [f.b[0] + (i - 1) * 12, f.b[1] + (i - 1) * 7], i !== 1); },
      look(e, u, X, g) { boltLook(g, e, u, X, .18, 'v', [0xffffff, 0xd9ccff]); const T = e.T[0]; if (T) for (let i = 0; i < 3; i++) g.star(T.x + (i - 1) * T.h * .3, T.head - T.h * .06, T.h * .16 * back(seg(u, .18 + i * .06, .32 + i * .06)), 4, env(u, .18 + i * .06, .24 + i * .06, .5, .7), [1, .95, .55], i * .2); },
    },
    hype_dragon: {
      d: 1100, big: 1, shake: 6,
      air(t, f, p, X) {
        const up = f.s ? 1 : -1, y = f.b[1], ms = t * 1100;
        if (p.has('dragon-fire')) { // from its mouth, as long as the way to the last one it reaches
          const L = Math.max(150, ...f.q.map(o => Math.abs(o.y - o.h * .4))) + 40, w = L / .84, n = 2 + ms / 72; p.glow('o', 0, y / 2, 190, .5 * (1 - t));
          for (const [k, z, a] of p.share < .5 ? [[0, 1, 1]] : [[-1, .84, .8], [1, .84, .8], [0, 1, 1]]) p.K('dragon-fire', n - Math.abs(k) * 1.2, Math.sin(.24 * k) * w * .46, up * (12 + Math.cos(.24 * k) * w * z * .46), w * z, a, up * PI / 2 - up * .24 * k, { flip: false });
          const q = seg(t, .16, 1); if (q > 0) for (const [i, u] of f.q.entries()) if (i < 12) p.S('flame-swirl', u.x, u.y - u.h * .4 - 8 * q, u.h * .5 * pop(q, .2), fade(q, .4), .14 * Math.sin(t * 22 + i)); return;
        }
        if (X.light.rich) p = X.thin(p);
        for (let i = 0, m = p.n(26); i < m; i++) { const q = clamp(t * 1.9 - i / m * .8); if (q <= 0 || q >= 1) continue; p.S('flame-swirl', ((i % 5) / 2 - 1) * 46 * q, (f.b[1] + up * 40) * q, 22 + 34 * q, fade(q, .6), (f.s ? PI : 0) + (rnd(i) - .5) * .8); }
        p.glow('o', 0, f.b[1] / 2, 190, .55 * (1 - t));
        const q = seg(t, .16, 1); if (q > 0) for (const [i, u] of f.q.entries()) if (i < 12) p.S('flame-swirl', u.x, u.y - u.h * .4 - 8 * q, u.h * .5 * pop(q, .2), fade(q, .4), .14 * Math.sin(t * 22 + i));
      },
      look(e, u, X, g) {
        const P = e.P, up = e.s ? 1 : -1, b = X.half(1 - e.s, e.l), w = b ? [b.x + 3, b.x + b.w - 3] : null, a = env(u, 0, .1, .6, 1), Z = X.Z, y1 = b ? (up < 0 ? b.y + 10 : b.y + b.h - 10) : P.y + up * 200;
        // a cone of fire: a pillar of light inside, waves of embers and a floor that glows on
        const wide = b ? b.w : 110; g.dark(b, .66 * env(u, 0, .1, .55, 1.1)); g.pillar(P.x, P.y, P.x, y1 + up * 30 * Z, wide * .66, [1, .26, .05], .55 * a); g.pillar(P.x, P.y, P.x, y1, wide * .3, [1, .62, .16], .5 * a);
        for (let n = 0; n < 5; n++) g.b(e, 'fire' + n, 'sparks', P.x, P.y + up * 14 * Z, { n: [16, 20], colors: [0xfff0b0, 0xffa53c, 0xff5a1f], angle: up * PI / 2, spread: .8, speed: [240, 560], size: [1.8, 4], life: [.35, .7], gravity: [-60, 20], drag: [.4, .6], walls: w }, { delay: n * .1 });
        g.b(e, 'smoke', 'steam', P.x, (P.y + y1) / 2, { n: [7, 9], colors: [0x5a3f52, 0x3d2c44], alpha: .4, box: [60 * Z, 40 * Z] }, { delay: .35 });
        if (b) { g.box(b, 'haze', [.6 * env(u, .1, .3, .8, 1.6), 0, 0, 0], [1, .6, .3, 1], { t: u, s: e.sd }); g.glow(b.x + b.w / 2, b.y + b.h / 2, b.w * .7, b.h * .5, FIRE, .5 * env(u, .1, .2, .5, 1.5), { under: true }); }
        flood(g, e, X, T => { g.fig('flash', T.id, .7 * env(u, .15, .22, .25, .7), { c: [1, .55, .15] }); g.b(e, 'on' + T.id, 'sparks', T.x, T.feet - T.h * .2, { n: [10, 14], colors: [0xffd34d, 0xff7a2f], angle: -PI / 2, spread: .7, speed: [50, 150], life: [.4, .8], gravity: [-80, -20] }, { delay: .25 }); });
      },
    },
    peacock_prince: {
      d: 900, wide: 1,
      air(t, f, p, X) {
        const u = f.s ? 1 : -1;
        for (let i = 0; i < 9; i++) { const a = u * PI / 2 + (i - 4) * .24, e = out3(clamp(t * 2.4)); p.S('t-peacock_prince', Math.cos(a) * 70 * e, Math.sin(a) * 70 * e, 46 * (.5 + .5 * e), fade(t, .45), a); }
        if (!X.light.on) for (let i = 0; i < 2; i++) { const q = clamp(t * 1.5 - i * .2); if (q > 0 && q < 1) p.S('ring.t', 0, u * 40 * q, 60 + 110 * q, .8 * (1 - q)); }
      },
      look(e, u, X, g) {
        const P = e.P, up = e.s ? 1 : -1, Z = X.Z, k = seg(u, 0, .9);
        for (let i = 0; i < 9; i++) { const a = up * PI / 2 + (i - 4) * .24, q = out3(seg(u, .02 * i, .3 + .02 * i)), R1 = 86 * Z * q; g.streak(P.x + Math.cos(a) * 24 * Z, P.y + Math.sin(a) * 24 * Z, P.x + Math.cos(a) * R1, P.y + Math.sin(a) * R1, 7 * Z, i % 2 ? [.25, .9, .78] : [.35, .6, 1], .9 * (1 - seg(u, .35, .85))); }
        g.shock(P.x, P.y + up * 60 * Z * k, 130 * Z * out3(k), 8 * (1 - k) + 1, .8 * (1 - k)); g.ring(P.x, P.y, 120 * Z * out3(k), 5 * (1 - k) + 1, [.35, .95, .82], 1 - k, true);
        g.b(e, 'glitter', 'sparkles', P.x, P.y + up * 40 * Z, { n: [26, 32], radius: 60 * Z, colors: [0x7ff0dc, 0x9fc0ff, 0xffffff, 0xffe27a] }, { delay: .08 });
        flood(g, e, X, (T, i) => g.fig('flash', T.id, .5 * env(u, .14 + .04 * i, .2 + .04 * i, .24, .6), { c: [.45, 1, .85] }));
      },
    },
    bulldozer_beetle: {
      d: 900, big: 1, shake: 7,
      air(t, f, p) {
        const [x, y] = f.b, g = out3(clamp(t * 2));
        p.S('crack-floor', x, y + 26, 124 * g, fade(t, .6)); p.B(['fx-dust-1', 'fx-dust-2'], 6, x, y + 18, t, { v: 66, a0: -2.8, a1: -.3, w: 46, any: 0, f: .2 });
        p.B(WOOD, 6, x, y + 10, t, { v: 100, a0: -2.8, a1: -.3, g: 160, w: 22, spin: 6 }); p.S('star.o', x, y, 100 * out3(seg(t, 0, .25)), .9 * (1 - seg(t, .05, .4)), .3);
      },
      look(e, u, X, g) { const T = e.T[0] || e.P, k = seg(u, 0, .5), Z = X.Z; g.shock(T.x, T.y, (14 + 90 * out3(k)) * Z, 9 * (1 - k) + 1, 1 - k); g.speed(T.x, T.y, 110 * Z, .25, .8 * (1 - seg(u, 0, .3)), e.sd); boltLook(g, e, u + .1, X, .1, 'o', [0xffe9b0, 0xffa53c]); g.b(e, 'dust', 'dust', T.x, T.feet, { n: [18, 22], speed: [60, 190] }); },
    },
    snow_cone_yeti: {
      d: 900, big: 1, shake: 4,
      air(t, f, p) { const [x, y] = f.b; if (t < .18) { thing(p, 'snow_cone_yeti', x * (t / .18), y * (t / .18) - 30 * Math.sin(PI * t / .18), 58, 1, t * 20); return; } const q = seg(t, .18, 1); p.S('frost-burst', x, y, 130 * out3(clamp(q * 3)), fade(q, .4), .2); p.B(SNOW, 9, x, y, q, { v: 80, g: 90, w: 20, spin: 5 }); },
      look(e, u, X, g) {
        const T = e.T[0] || e.P, k = seg(u, .16, .6), Z = X.Z, at = { delay: .16 };
        g.b(e, 'snow', 'snow', T.x, T.y, { n: [44, 54], floor: T.feet + 2 }, at); g.b(e, 'powder', 'powder', T.x, T.y, { radius: 24 * Z, alpha: .45 }, at); g.b(e, 'shard', 'shards', T.x, T.y, { n: [14, 18], floor: T.feet + 2 }, at);
        if (u > .16) { g.ring(T.x, T.y, (12 + 78 * out3(k)) * Z, 5 * (1 - k) + 1, ICE, 1 - k, true); g.glow(T.x, T.y, 84 * Z, 84 * Z, ICE, .5 * (1 - k)); }
      },
    },
    lifeguard_capybara: { d: 900, heal: 1, air(t, f, p) { p.S('t-lifeguard_capybara', 0, 0, 40 + 76 * out3(t), .95 * (1 - t), t * 3); for (const u of f.q) p.S('floorring.g', u.x, u.y, 84 * out3(t), 1 - t); }, look: (e, u, X, g) => healLook(e, u, X, g, [.35, .8, 1]) },
    parade_float: { d: 900, air(t, f, p) { p.B([...STREAM, ...CONF], 14, 0, 0, t, { v: 96, a0: -2.8, a1: -.3, g: 80, w: 20, spin: 4, sway: 6 }); }, look(e, u, X, g) { const P = e.P; g.b(e, 'conf', 'confetti', P.x, P.feet, { n: [36, 44], walls: X.walls(e.l) }); g.glow(P.x, P.y, 90 * X.Z, 90 * X.Z, GOLD, .4 * (1 - seg(u, 0, .5))); } },

    /* ---- every few seconds */
    drumroll_dog: {
      d: 760, wide: 1,
      air(t, f, p, X) {
        thing(p, 'drumroll_dog', 0, -34 - 12 * Math.abs(Math.sin(t * 22)), 46, fade(t, .5), .4 * Math.sin(t * 22));
        for (let i = 0; i < 3; i++) { const q = clamp(t * 1.6 - i * .2); if (q > 0 && q < 1 && !X.light.on) p.S('floorring.r', f.x0, f.b[1] * q, 60 + 90 * q, .9 * (1 - q)); }
        const q = seg(t, .22, .8); if (q > 0) for (const u of f.q) p.S('star.r', u.x, u.y - u.h * .4, 46 * out3(q), 1 - q, u.x);
      },
      look(e, u, X, g) {
        const P = e.P, st = X.st(e.l), up = e.s ? 1 : -1, Z = X.Z;
        for (let n = 0; n < 3; n++) { const k = (u - n * .1) / .5; if (k > 0 && k < 1) g.shock(P.x, P.y + up * 10 * Z, st.w * out3(k), 7 * (1 - k) + 1, .75 * (1 - k)); }
        flood(g, e, X, (T, i) => g.b(e, 'hit' + T.id, 'sparks', T.x, T.y, { n: [8, 11], colors: [0xff9aa5, 0xffe9b0], speed: [60, 190] }, { delay: .16 + .03 * i }));
        g.b(e, 'notes', 'notes', P.x, P.y, { n: [4, 5], angle: up * PI / 2, spread: 1 });
      },
    },
    shadow_raccoon: {
      d: 900,
      air(t, f, p) {
        const q = io(clamp(t / .3)), up = f.s ? 1 : -1, [x, y] = f.b;
        if (t < .42) p.S('sneak-wisp-1', x * q + 34 * Math.sin(PI * q), (y + up * 20) * q, 84, .95 * (1 - seg(t, .26, .42)), Math.atan2(y, x) * .5, { flip: x < 0 });
        if (t > .24) { const e = seg(t, .24, 1); p.S('fx-smoke-2.v', x, y + up * 14, 58 + 40 * out3(e), .85 * (1 - e)); thing(p, 'shadow_raccoon', x, y - 10 - 16 * out3(e), 58 * pop(e, .2), fade(e, .4), .12 * Math.sin(e * 14)); }
      },
      look(e, u, X, g) { const P = e.P, T = e.T[0]; if (!T) return; const q = io(seg(u, 0, .27)); if (u < .32) g.streak(lerp(P.x, T.x, Math.max(0, q - .4)), lerp(P.y, T.y, Math.max(0, q - .4)), lerp(P.x, T.x, q), lerp(P.y, T.y, q), 14 * X.Z, [.55, .32, .95], .9); g.b(e, 'smoke', 'steam', T.x, T.y, { n: [8, 10], colors: [0x6b46c1, 0x432a80], alpha: .5 }, { delay: .22 }); if (u > .24) g.glow(T.x, T.y, T.h, T.h, VIOLET, .5 * (1 - seg(u, .24, .7))); },
    },
    bounce_house: { d: 720, air(t, f, p) { p.B(['t-bouncer', 't-bounce_house'], 4, 0, 0, t, { v: 86, a0: -2.4, a1: -.7, g: 90, w: 24, spin: 5 }); }, look(e, u, X, g) { const P = e.P, k = seg(u, 0, .4); g.ring(P.x, P.y, 60 * X.Z * out3(k), 4 * (1 - k) + .8, [.45, .8, 1], .8 * (1 - k), true); g.b(e, 'conf', 'confetti', P.x, P.y, { n: [12, 16], speed: [90, 240] }); } },
    snack_cart: { d: 800, heal: 1, air(t, f, p) { p.B(CORN, 13, 0, -14, t, { v: 96, a0: -2.7, a1: -.4, g: 130, w: 18, spin: 5 }); for (const u of f.q) p.S('floorring.g', u.x, u.y, 74 * out3(t), .9 * (1 - t)); }, look(e, u, X, g) { g.b(e, 'corn', 'kernels', e.P.x, e.P.y, { n: [14, 18], floor: e.P.feet }); healLook(e, u, X, g, [.5, 1, .62]); } },
    carousel: {
      d: 1000, heal: 1,
      /* green lights fly from it to everybody it heals; the friend shows it, not the Carousel */
      air(t, f, p) {
        for (const [k, u] of f.q.entries()) {
          for (let i = 0, m = p.n(5); i < m; i++) { const q = io(clamp(t * 2.4 - i * .1)); if (q > 0 && q < 1) p.S('bulb.g', lerp(0, u.x, q) + Math.sin(q * PI) * (i - 2) * 11, lerp(-14, u.y - u.h * .4, q) - 26 * Math.sin(q * PI), Math.min(1, u.h / 70) * (19 - i * 2), 1); }
          const q = clamp((t - .3) / .7); if (q > 0 && k < 8) { p.S('floorring.g', u.x, u.y, u.h * (.6 + .7 * out3(q)), 1 - q); p.S('floorring.g', u.x, u.y - u.h * .7 * q, u.h * 1.05, (1 - q) * Math.min(1, q * 6)); }
        }
      },
      look(e, u, X, g) { flood(g, e, X, (T, i) => { const d = .26 + .04 * i; if (u > d) { const a = env(u, d, d + .12, .6, 1); g.fig('gold', T.id, .7 * a, { c: [.5, 1, .65] }); g.floor(T.x, T.feet, T.h * .6, T.h * .18, GREEN, .7 * a); } g.b(e, 'up' + T.id, 'sparkles', T.x, T.feet - T.h * .2, { n: [9, 12], box: [T.h * .4, 6], colors: [0x9dffb8, 0xffffff, 0x4be07a], angle: -PI / 2, spread: .3, speed: [50, 140], gravity: [-60, -20] }, { delay: d }); }); },
    },
    inferno_tortoise: {
      d: 1000, wide: 1,
      air(t, f, p) {
        const e = out3(clamp(t * 1.5)); p.glow('o', 0, 0, 160, .6 * (1 - t));
        p.S('floorring.o', 0, 26, 200 * e, 1 - t); p.S('floorring.y', 0, 26, 136 * e, .8 * (1 - t));
        for (let i = 0; i < 4; i++) p.S('flame-swirl', (i - 1.5) * 24, -8 - 26 * e, 21, fade(t, .3), (i - 1.5) * .22);
        const q = seg(t, .12, 1); if (q > 0) for (const [i, u] of f.q.entries()) if (i < 12) p.S('flame-swirl', u.x, u.y - u.h * .35 - 8 * q, u.h * .44 * pop(q, .25), fade(q, .45), .14 * Math.sin(t * 22 + i));
      },
      look(e, u, X, g) {
        const P = e.P, Z = X.Z, k = seg(u, 0, .6), w = X.walls(e.l);
        g.ring(P.x, P.y, 150 * Z * out3(k), 12 * (1 - k) + 1, FIRE, 1 - k); g.ring(P.x, P.y, 118 * Z * out3(k), 6 * (1 - k) + 1, GOLD, .9 * (1 - k)); g.floor(P.x, P.feet, 120 * Z, 40 * Z, FIRE, .6 * (1 - seg(u, .2, 1)));
        g.b(e, 'nova', 'sparks', P.x, P.y, { n: [38, 46], colors: [0xfff0b0, 0xffa53c, 0xff5a1f], speed: [150, 420], size: [1.4, 3], gravity: [-60, 20], walls: w });
        flood(g, e, X, (T, i) => { g.b(e, 'on' + T.id, 'sparks', T.x, T.feet - T.h * .2, { n: [8, 11], colors: [0xffd34d, 0xff7a2f], angle: -PI / 2, spread: .7, speed: [50, 150], life: [.4, .8], gravity: [-80, -20] }, { delay: .12 + .04 * i }); g.fig('flash', T.id, .5 * env(u, .1, .16, .2, .6), { c: [1, .55, .15] }); });
      },
    },
    hype_train: {
      d: 900, big: 1, shake: 5,
      air(t, f, p) { const [x, y] = f.b, L = Math.hypot(x, y); // the light of the engine runs through its steam to the one it hits
        if (p.has('train-steam')) { // no wider than its own stage: it runs there, a smaller one behind it where the way is long
          const an = Math.atan2(y, x), fl = x < 0, puff = (k, w, a) => p.K('train-steam', 1 + t * 900 / 74, x * k, y * k, w, a, fl ? an + PI : an, { flip: fl }), k = .22 + .56 * out(clamp(t * 1.7)); if (L > 190) puff(k * .5, 112, .8); puff(k, 150, 1); const q = seg(t, .2, .7); p.glow('c', x, y, 110, .6 * (1 - q)); p.S('star.c', x, y, 104 * out3(q), 1 - q, .3); p.B(['fx-sparkle-gold'], 7, x, y, q, { v: 74, g: 70, w: 15, sd: 5, spin: 6 }); return; }
        for (let i = 0, m = p.n(9); i < m; i++) { const q = clamp(t * 1.5 - i * .05); if (q > 0 && q < 1) p.S('fx-smoke-' + (1 + (i & 1)) + '.w', f.b[0] * q + (rnd(i) - .5) * 34, f.b[1] * q, 24 + 36 * q, .85 * (1 - q)); } bolt(p, clamp(t * 1.2), f, 'star.y', 36, 'c', ['fx-sparkle-gold']); },
      look(e, u, X, g) { const T = e.T[0] || e.P, P = e.P; boltLook(g, e, u, X, .16, 'c', [0xffffff, 0xffe27a]); for (let n = 0; n < 4; n++) g.b(e, 'steam' + n, 'steam', lerp(P.x, T.x, n / 4), lerp(P.y, T.y, n / 4), { n: [3, 4], size: [8, 15], speed: [30, 120], spread: PI, alpha: .4 }, { delay: n * .04 }); g.speed(T.x, T.y, 120 * X.Z, .5, .4 * (1 - seg(u, .16, .5)) * (u > .16), e.sd); },
    },
    kraken_tank: {
      d: 1000, wide: 1, big: 1, shake: 4,
      /* the arms rise while its last lamps light up (fx.js, `coming`), and strike when the health changes */
      pre: 420, rise(a, f, p) { for (let i = 0; i < Math.min(3, f.q.length); i++) p.K('kraken-arm', a / 70, ...arm(f.q[i], i), i & 1 ? { flip: true } : null); },
      air(t, f, p) {
        if (p.has('kraken-arm')) { const to = f.q.length ? f.q : [{ x: f.b[0], y: f.b[1] + 20, h: 40 }]; for (let i = 0; i < Math.min(3, to.length); i++) { p.K('kraken-arm', t < .06 ? 6 : 6.4 + t * 10.4, ...arm(to[i], i), i & 1 ? { flip: true } : null); p.B(DROPS, i ? 4 : 8, to[i].x, to[i].y - 6, t, { v: 92, a0: -2.8, a1: -.3, g: 140, w: 14, rot: 'out', sd: i * 5 }); } return; }
        const g = t < .25 ? back(t / .25) : 1, to = f.q.length ? f.q : [{ x: f.b[0], y: f.b[1] + 20, h: 40 }];
        for (let i = 0; i < Math.min(3, to.length); i++) { const u = to[i], h = (i ? 88 : 122) * g; p.S('kraken-arm', u.x + (i & 1 ? -8 : 6), u.y + 10 - h / 2, i ? 50 : 69, fade(t, .65), .12 * Math.sin(t * 14 + i), { h, flip: i & 1 }); p.B(DROPS, i ? 4 : 8, u.x, u.y - 6, t, { v: 92, a0: -2.8, a1: -.3, g: 140, w: 14, rot: 'out', sd: i * 5 }); }
      },
      look(e, u, X, g) {
        const b = X.half(1 - e.s, e.l), w = X.walls(e.l);
        if (b) { const k = out3(seg(u, .02, .4)); g.glow(b.x + b.w / 2, b.y + b.h / 2, b.w * .8 * k, b.h * .62 * k, [.16, .62, .8], .62 * env(u, .02, .2, .85, 1.4), { p: [1.5, 0, 0, 0], b: '', under: true }); } // the tank runs over: the floor is wet under all of them
        flood(g, e, X, (T, i) => { if (i > 2) return; g.b(e, 'spl' + T.id, 'drops', T.x, T.feet - 6, { n: [22, 28], speed: [110, 320], floor: T.feet + 2, walls: w }); g.q({ x: T.x, y: T.feet + 1, w: T.h * .9, h: T.h * .27, m: 'puddle', p: [env(u, .04, .2, .9, 1.4), 0, 0, 0], c: [.3, .85, .85, 1], t: u, s: e.sd + i * .2, under: true }); g.fig('wet', T.id, env(u, .05, .2, .9, 1.4)); });
      },
    },

    /* ---- the last act, in the moment of a knock-out */
    confetti_kid: {
      d: 900,
      air(t, f, p) {
        p.S('confetti-cannon', 0, 12, 56 * pop(t), fade(t, .5), f.s ? 2.2 : -.5); const to = f.q.length ? f.q : [{ x: f.b[0], y: f.b[1], h: 0 }];
        for (let i = 0, m = p.n(26); i < m; i++) { const q = clamp(t * 1.6 - rnd(i) * .25), o = to[i % to.length]; if (q <= 0 || q >= 1) continue; p.S(CONF[i % 3], o.x * q + (rnd(i + 9) - .5) * 50 * q, (o.y - o.h * .5) * q + (rnd(i + 19) - .5) * 36 * q - 26 * Math.sin(PI * q), 14, fade(q, .7), q * 9 + i); }
      },
      look(e, u, X, g) { const up = e.s ? 1 : -1; for (let n = 0; n < 2; n++) g.b(e, 'c' + n, 'confetti', e.P.x, e.P.y, { n: [40, 48], angle: up * PI / 2, spread: .7, speed: [200, 480], walls: X.walls(e.l) }, { delay: n * .1 }); g.glow(e.P.x, e.P.y, 80 * X.Z, 80 * X.Z, PINK, .5 * (1 - seg(u, 0, .35))); },
    },
    cannonball_coyote: { d: 900, big: 1, shake: 7, air: (t, f, p) => bolt(p, clamp(t * 1.1), f, 'cannonball_coyote', 48, 'o', ['fx-smoke-2', 'ember']), look(e, u, X, g) { const T = e.T[0] || e.P, k = seg(u, .19, .7), Z = X.Z; boltLook(g, e, u, X, .19, 'o', [0xfff0b0, 0xffa53c, 0xff5a1f], { n: [44, 54], speed: [140, 460], size: [1.6, 3.2] }); if (u > .19) { g.shock(T.x, T.y, (16 + 110 * out3(k)) * Z, 8 * (1 - k) + 1, .8 * (1 - k)); g.speed(T.x, T.y, 130 * Z, .3, .55 * (1 - seg(u, .19, .5)), e.sd); } g.b(e, 'smoke', 'steam', T.x, T.y, { n: [10, 12], colors: [0x6b5a70, 0x4a3d55], alpha: .45, spread: PI }, { delay: .22 }); } },
    slippery_seal: { d: 900, air(t, f, p) { const q = out(clamp(t * 1.6)); for (let i = 0; i < 6; i++) p.S('t-slippery_seal', f.b[0] * q + (rnd(i) - .5) * 60, f.b[1] * q + (rnd(i + 5) - .5) * 36, 12 + 13 * rnd(i + 9), fade(t, .4)); p.S('splash-crown', f.b[0], f.b[1] + 6, 86 * pop(clamp(t * 1.4), .25), fade(t, .35)); }, look(e, u, X, g) { const T = e.T[0] || e.P, k = seg(u, .05, .5); g.b(e, 'drops', 'drops', T.x, T.y, { n: [34, 42], speed: [100, 340], floor: T.feet + 2, walls: X.walls(e.l) }, { delay: .05 }); g.b(e, 'bub', 'bubbles', T.x, T.feet, { n: [8, 10], box: [30 * X.Z, 6] }); g.ring(T.x, T.y, 76 * X.Z * out3(k), 4 * (1 - k) + .8, WATER, .9 * (1 - k), true); } },
    phoenix_chick: {
      d: 1000, big: 1,
      air(t, f, p) { const e = out(t); if (!p.K('phoenix-rebirth', t * 1000 / 78, 0, f.foot - 172 * .28, 172, 1 - seg(t, .86, 1))) for (let i = 0; i < 3; i++) p.S('flame-swirl', (i - 1) * 24, -34 * e, 40, fade(t, .4), (i - 1) * .25); p.B(['ember'], 12, 0, 0, t, { v: 104, a0: -2.8, a1: -.3, w: 15, rot: 'out' }); p.glow('o', 0, 0, 140, .6 * (1 - t)); },
      look(e, u, X, g) { const P = e.P, Z = X.Z, k = seg(u, 0, .8); g.pillar(P.x, P.feet + 26 * Z, P.x, P.feet - 200 * Z, 46 * Z, FIRE, .8 * env(u, 0, .12, .25, .7)); for (let n = 0; n < 4; n++) g.b(e, 'rise' + n, 'sparks', P.x, P.feet, { n: [14, 18], box: [34 * Z, 4], colors: [0xfff0b0, 0xffa53c, 0xff5a1f], angle: -PI / 2, spread: .35, speed: [120, 380], gravity: [-140, -40], life: [.6, 1.1] }, { delay: n * .14 }); g.ring(P.x, P.feet, 74 * Z * out3(k), 6 * (1 - k) + 1, GOLD, 1 - k); g.floor(P.x, P.feet, 70 * Z, 24 * Z, FIRE, .8 * (1 - seg(u, .4, 1.2))); },
    },
    fireworks_tower: {
      d: 1200, wide: 1, big: 1, weight: 1,
      air(t, f, p) {
        for (let i = 0; i < 3; i++) {
          const q = clamp(t * 1.5 - i * .2), x = f.x0 + (i - 1) * 34, y = f.b[1] - 6 - 18 * (i & 1); if (q <= 0 || q >= 1) continue;
          p.S('ring.' + 'ytk'[i], x, y, 80 * out3(q), .8 * (1 - q)); for (let k = 0, m = p.n(10); k < m; k++) { const a = k / m * TAU + i; p.S('bulb.' + 'ybk'[i], x + Math.cos(a) * 46 * out3(q), y + Math.sin(a) * 40 * out3(q) + 18 * q * q, 12 * (1 - q * .5), 1 - q); } p.glow('oiv'[i], x, y, 84, .7 * (1 - q));
        }
      },
      look(e, u, X, g) { // the struck half turns to night for a second, and three fireworks open in it
        const st = X.st(e.l), T = e.T[0] || e.P, Z = X.Z, b = X.half(1 - e.s, e.l), hi = b ? b.y + (e.s ? b.h * .46 : b.h * .54) : T.y - 40 * Z, lo = b ? b.y + (e.s ? b.h * .2 : b.h * .8) : T.y; if (b) g.dark(b, .92 * env(u, 0, .12, .8, 1.5));
        for (let i = 0; i < 3; i++) {
          const x = st.x + st.w * [.3, .7, .48][i], y = [lo, hi, (hi + lo) / 2][i], d = .08 + i * .2, hex = [0xffb21e, 0x2fb4ff, 0xff3f9c][i], pale = [0xffe08a, 0xa6e6ff, 0xffa3d0][i], col = [GOLD, CYAN, PINK][i], k = seg(u, d, d + .7);
          g.b(e, 'fw' + i, 'firework', x, y, { n: [44, 54], speed: [150, 300], colors: [hex, hex, pale] }, { delay: d }); g.b(e, 'tw' + i, 'sparkles', x, y, { n: [8, 12], radius: st.w * .28, colors: [pale] }, { delay: d + .28 });
          if (u > d) { g.glow(x, y, 80 * Z, 80 * Z, col, (i ? .34 : .5) * (1 - k)); g.ring(x, y, (8 + 52 * out3(k)) * Z, 2.6 * (1 - k) + .6, col, .6 * (1 - k), true); }
        }
      },
    },
    ghost_conductor: {
      d: 1000, wide: 1,
      air(t, f, p) {
        if (!p.K('ghost-choir', t * 1000 / 82, 0, f.foot - 60, 196)) p.S('sneak-wisp-2', 0, 0, 116, .9 * (1 - t), .1); p.B(NOTES, 9, 0, 0, t, { v: 100, a0: -2.8, a1: -.3, w: 20, any: 0, sway: 10 });
        for (const u of f.q) { const q = clamp(t * 1.8); p.S('note-1', u.x * q, (u.y - u.h * .6) * q - 20 * Math.sin(PI * q), 22, fade(t, .5)); p.S('floorring.i', u.x, u.y, 80 * out3(t), 1 - t); }
      },
      look(e, u, X, g) { const P = e.P, Z = X.Z, b = X.half(1 - e.s, e.l), k = seg(u, 0, .8); g.b(e, 'notes', 'notes', P.x, P.y, { n: [12, 15], spread: PI }); g.ring(P.x, P.y, 140 * Z * out3(k), 8 * (1 - k) + 1, [.8, .7, 1], 1 - k, true); if (b) g.box(b, 'fog', [.5 * env(u, .1, .35, .6, 1.3), b.r, out3(seg(u, .1, .6)), 0], [.86, .82, 1, 1], { q: [.45, .4, .75, 0], t: u * 1.4, s: e.sd }); flood(g, e, X, T => g.b(e, 'fr' + T.id, 'powder', T.x, T.y, { radius: 18 * Z, alpha: .35 }, { delay: .3 })); },
    },
  };
  /* an arm of the kraken comes down on the i-th it reaches: x, y, w, al, rot of its clip */
  function arm(o, i) { const w = i ? 74 : 92; return [o.x + (i & 1 ? 1 : -1) * w * .1, o.y + 8 - w * .8, w, 1, 0]; }
  function healLook(e, u, X, g, c) {
    const P = e.P, k = seg(u, 0, .7), hex = (c[0] * 255 << 16) | (c[1] * 255 << 8) | c[2] * 255 | 0;
    g.ring(P.x, P.y, 110 * X.Z * out3(k), 6 * (1 - k) + 1, c, .55 * (1 - k), true);
    flood(g, e, X, (T, i) => { const d = .1 + .05 * i; if (u > d) { const a = env(u, d, d + .12, .5, 1); g.fig('gold', T.id, .55 * a, { c: [.5, 1, .65] }); g.floor(T.x, T.feet, T.h * .55, T.h * .16, GREEN, .7 * a); } g.b(e, 'up' + T.id, 'sparkles', T.x, T.feet - T.h * .2, { n: [9, 12], box: [T.h * .4, 6], colors: [0x9dffb8, 0xffffff, hex], angle: -PI / 2, spread: .3, speed: [50, 140], gravity: [-60, -20] }, { delay: d }); });
  }
  return { HEX, RGB, thing, ACTS };
})();

/* The match is won. */
R.FxRide = (() => {
  const { CONF } = R.FxDraw;
  /* ---- the match is won: confetti from both lower corners of the board, for the viewer's own win only */
  function win(p, ms, X) {
    const t = (ms - 480) / 2300; if (t <= 0 || t >= 1 || X.confetti) return;
    for (const d of [0, 1]) { p.at(d ? X.W + 6 : -6, X.H - 6, 1); p.B([...CONF, 'streamer-gold', 'streamer-blue'], 38, 0, 0, t, { v: X.H * 1.05, a0: d ? -2.4 : -1.38, a1: d ? -1.76 : -.74, g: X.H * .85, w: 21 * X.Z, sd: 3 + d * 40, spin: 7, sway: 9, f: .75 }); }
  }
  return { win };
})();

/* The ride match's effects, part 4 of 4: what plays when. The rules write a list of what happened (Core's log); `take` keeps
   it and `frame` turns it into effects: Tricks, abilities, the dust of a landing, the confetti of a win. What lasts (clouds, a dance
   floor, Tricks in flight) is read from the match itself in every frame, never remembered, so a correction by the server or a
   phone that slept for ten seconds shows the truth at once. The paint, the tents and who is knocked out are the board's.

   fx = R.Fx.create({board, me, quality}); every frame: fx.take(entry, view) for each log entry, board.frame(view, now),
   fx.frame(now, view). Docs: docs/plans/2026-12-26-ride-match/CONTRACT.md, section 5. */
R.Fx = (() => {
  const { M, Pen, CONF, CORN } = R.FxDraw, { rnd, clamp, seg, out, out3, io, fade, lerp, TAU } = M,
    { Light, GOLD } = R.FxLight, T = R.FxTricks, A = R.FxActs, RD = R.FxRide, PI = Math.PI,
    TICK = 100,
    PROP = { water_balloon: 'prop-water-balloon', big_splash: 'water-drop-1', popcorn_blast: 'prop-popcorn-bucket', startle_horn: 'prop-air-horn', spotlight_flick: 'prop-spotlight', shove: 'prop-glove', snowball_toss: 'prop-snowball', freeze_pop: 'prop-ice-pop', blizzard: 'snowflake', encore_flowers: 'prop-bouquet', amp_up: 'prop-speaker', stink_cloud: 'stink-puff-2', magnet_beam: 'prop-magnet', grand_parade: 'prop-parade-drum' }, // for as long as a Trick's own clip is not here
    TUMBLE = { water_balloon: 5, snowball_toss: 6, big_splash: 5, blizzard: 5 },
    ROOF = 360, // ms after a stage is won: from then on its long tent covers it (board.js, ROOF_AT, ROOF_MS)
    OVER = new Set(['flecks', 'win', 'orb']), // what plays over a won stage too
    HEAP = ['', 'last', 'half', 'full'], COVER = (m, level) => { const c = m.C.popcorn_blast, K = R.Core; return c && c.cover ? K.scale(c.cast.trick[0].amountM, K.HP + m.R.lvStep * (level - 1)) : 0; },
    MOST = 170, SHARE = [.35, .6, 1];

  /* ---- three flashes a second at most (WCAG 2.3.1): of everything bright and large only the first two inside 1.1 s play at
     full light, the next ones at a quarter. What lands in the same moment is one flash, each of them a little paler; one over all
     stages counts twice. Measured on real pictures: tools/match-renderer/rides/fx-lab/flash.mjs. */
  class Guard {
    constructor() { this.list = []; this.held = 0; }
    ask(now, n) {
      this.list = this.list.filter(f => now - f.t < 1100 && f.t <= now + 1);
      const same = this.list.find(f => now - f.t < 60); if (same) { same.n = Math.max(same.n, n); return same.soft * (++same.k > 2 ? .4 : .6); }
      const soft = this.list.reduce((a, f) => a + (f.soft === 1 ? f.n : 0), 0) + n > 2.01 ? this.list.length > 2 ? .12 : .25 : 1; if (soft < 1) this.held++;
      this.list.push({ t: now, n, soft, k: 1 }); return soft;
    }
  }

  /* what is kept of a fighter from picture to picture: its next pulse, its card, where it stood (b) and in which picture last, and its pieces that stand (moods) */
  const known = (pl, id) => ({ pl, id, b: undefined, on: 0, light: undefined, frost: undefined });

  /* a list by fighters' numbers after the server has given some of them other ones (R.Model, renamed): all of them move at once */
  const renamed = (map, to) => { const all = new Map(); for (const [id, x] of map) if (to.has(id)) all.set(to.get(id), x); for (const [id, x] of map) if (!to.has(id) && !all.has(id)) all.set(id, x); return all; };

  /* ---- everything an effect may ask: where things are in this frame, seen by the viewer (side 0 below, 1 above) */
  class Scene {
    constructor(fx) { this.fx = fx; this.light = fx.light; this.bodies = new Map(); this.W = this.H = 0; this.Z = 1; this.soft = 1; }
    begin(m, now) {
      const old = this.anchor;
      const s = this.fx.board.size(); this.W = s.w; this.H = s.h; this.m = m; this.now = now; this.bodies.clear(); this.stages = [null, null, null]; this.halves = [[], []]; this.rides = [[], []]; this.units = null;
      let a = null, b = null; for (let l = 0; l < 3 && !a; l++) { a = this.st(l); b = this.half(0, l); }
      if (a) this.Z = clamp(Math.min(a.w / 118, b && b.h ? b.h / 165 : 1), .75, 1.9);
      if (a && a.w > 0 && a.h > 0) {
        this.anchor = a;
        if (old && (a.x !== old.x || a.y !== old.y || a.w !== old.w || a.h !== old.h)) this.fx.relayout(old, a);
      }
    }
    /* From where to where an effect at x may be seen: a won stage's long tent stands in front of what plays on the stages beside it.
       null: nothing is in the way */
    free(x) {
      if (!this.m || this.m.open[0] && this.m.open[1] && this.m.open[2]) return null; const l = this.laneAt(x); if (l < 0) return null;
      if (!this.m.open[l]) { const s = this.st(l), left = x < s.x, k = l + (left ? -1 : 1), far = this.st(l + (left ? -2 : 2)); return this.now - this.fx.closed[l] <= ROOF ? null : x >= s.x && x <= s.x + s.w || !this.m.open[k] ? [1e4, -1e4] : left ? [far && !this.m.open[l - 2] ? far.x + far.w : -1e4, s.x] : [s.x + s.w, far && !this.m.open[l + 2] ? far.x : 1e4]; }
      let a = l, z = l; while (a > 0 && this.m.open[a - 1]) a--; while (z < 2 && this.m.open[z + 1]) z++;
      const p = a > 0 && this.st(a - 1), q = z < 2 && this.st(z + 1); return [p ? p.x + p.w : -1e4, q ? q.x : 1e4];
    }
    /* the pen draws only between the two stages beside stage l from here on, up to the next `at` */
    inside(p, l) { const a = l > 0 && this.st(l - 1), z = l < 2 && this.st(l + 1), q = p.lim || [-1e4, 1e4]; p.lim = [Math.max(q[0], a ? a.x + a.w : -1e4), Math.min(q[1], z ? z.x : 1e4)]; }
    laneAt(x) { let l = -1, far = 1e9; for (let k = 0; k < 3; k++) { const s = this.st(k), d = s ? Math.abs(x - s.x - s.w / 2) : 1e9; if (d < far) { far = d; l = k; } } return l; }
    side(v) { return v === 0 ? this.fx.me : 1 - this.fx.me; }
    st(l) { let b = this.stages[l]; if (b === null) { b = this.fx.board.spot('stage', l); this.stages[l] = b = b ? { x: b.x, y: b.y, w: b.w, h: b.h, r: b.r || 18 * this.Z } : false; } return b || null; }
    half(v, l) {
      let b = this.halves[v][l];
      if (b === undefined) { const q = this.fx.board.spot('half', this.side(v), l), s = this.st(l); this.halves[v][l] = b = q ? { x: q.x, y: q.y, w: q.w, h: q.h, r: s ? s.r : 0, ft: s ? s.y : q.y, fb: s ? s.y + s.h : q.y + q.h } : false; }
      return b || null;
    }
    ride(v, l) { let b = this.rides[v][l]; if (b === undefined) { const q = this.fx.board.spot('ride', this.side(v), l); this.rides[v][l] = b = q ? { x: q.x + q.w / 2, y: q.y + q.h / 2, w: q.w, h: q.h, head: q.y, feet: q.y + q.h, k: q.h / 68 / this.Z, ride: true, l } : false; } return b || null; }
    body(id) { let b = this.bodies.get(id); if (b === undefined) this.bodies.set(id, b = this.stands(id)); return b; }
    /* where a fighter stands in this picture, written over b (of an earlier picture) or anew; null: nowhere, and b stays as it was */
    stands(id, b) {
      const q = this.fx.board.spot('fighter', id, this.at); if (!q) return null; this.at = q;
      const h = q.h, x = q.fx === undefined ? q.x + q.w / 2 : q.fx, f = q.fy === undefined ? q.y + h : q.fy; if (!b) b = { id, x: 0, y: 0, head: 0, feet: 0, h: 0, w: 0, l: 0, front: false, more: false, air: null, hx: 0, hy: 0 };
      b.id = id; b.x = x; b.y = f - h * .48; b.head = f - h; b.feet = f; b.h = h; b.w = q.w; b.l = q.l; b.front = q.front; b.more = q.more; b.air = q.air; b.hx = q.hx === undefined ? x : q.hx; b.hy = q.hy === undefined ? f - h * .48 : q.hy; return b;
    }
    /* where a fighter is going to stand, its middle; and where c would, if it came to this stage now */
    seat(id) { const q = this.fx.board.spot('seat', id); return q ? { x: q.x, y: q.y - q.h * .48 } : null; }
    next(v, l, c) { const q = this.fx.board.spot('last', this.side(v), l, c); return q ? { x: q.x, y: q.y - q.h * .48 } : null; }
    army(v, l) { return this.m.army[this.side(v)][l].map(u => u.id); }
    /* the fighter itself, as the rules know it */
    unit(id) { if (!this.units) { this.units = new Map(); for (const s of this.m.army) for (const a of s) for (const u of a) this.units.set(u.id, u); } return this.units.get(id) || null; }
    walls(l) { const s = this.st(l); return s ? [s.x + 3, s.x + s.w - 3] : null; }
    thin(p) { p.share *= .45; return p; }
    /* light behind a fighter that a blow sends to another stage, and dust where it comes down */
    flight(e, g, col) {
      const b = this.body(e.tgt), u = e.u; if (!b || !e.moved) return;
      const L = b.x - e.x; if (u < .75 && Math.abs(L) > 6) { const back = Math.max(0, seg(u, .3, .75)); g.streak(lerp(e.x, b.x, back), lerp(e.y - e.b * this.Z, b.y, back), b.x, b.y, b.h * .32, col, .9 * (1 - seg(u, .45, .75))); }
      if (u > .52) { const k = seg(u, .52, .95); g.ring(b.x, b.feet - 2, b.h * .7 * out3(k), 4 * (1 - k) + .8, col, .7 * (1 - k)); g.b(e, 'down', 'dust', b.x, b.feet, { n: [10, 13] }); }
    }
  }

  class Fx {
    constructor(o) {
      this.board = o.board; this.me = o.me === 1 ? 1 : 0; this.quality = o.quality;
      this.pen = new Pen(); this.light = new Light(); this.guard = new Guard(); this.X = new Scene(this);
      this.queue = []; this.items = []; this.seen = new Map(); this.flying = new Map(); this.cover = new Map(); this.blown = new Map(); this.heaps = []; this.popcornLevels = o.popcornLevels || [];
      this.jolts = []; this.closed = [0, 0, 0]; this.did = []; this.moves = new Map(); this.n = 0;
      this.lookOk = true; this.lookAt = 0; this.told = false; this.lit = new Set(); this.cam = false; this.dead = false; this.view = null;
      this.stats = { frames: 0, drawn: 0, fields: 0, figures: 0, most: 0, errors: 0 };
      this.behind = o.behind || null; // whom the effects' pictures (670 KB) let go first: on a new player's first board the fighters (Art.need, stood)
      this.on = undefined; // the picture is asked for with the first frame, which knows the surface: on none it would be the plain one, read beside the pages
    }
    take(entry, view) { if (this.dead) return; if (view) this.view = view; if (this.queue.length < 400) this.queue.push(entry); }
    /* one effect that runs by itself: d how long it lasts, in ms. The oldest leaves when there are too many */
    add(o) { if (this.items.length >= MOST) this.items.shift(); o.key = (o.key || o.k) + '#' + (++this.n); o.sd = (this.n * .381) % 1; if (o.t === undefined) o.t = this.now; if (o.soft === undefined) o.soft = 1;
      this.items.push(o); return o; }
    kick(a, wait = 0) { if (this.jolts.length > 8) this.jolts.shift(); this.jolts.push({ a, t: this.now + wait }); }

    /* All three lanes have the same spacing in board units. Keep effects on that board through a turn
       or an inset change, without replaying a cast, changing its age or touching it on a density step. */
    relayout(old, next) {
      const X = this.X, scale = next.w / old.w, x = v => next.x + (v - old.x) * scale, y = v => next.y + (v - old.y) * next.h / old.h;
      const body = b => b && { ...b, x: x(b.x), y: y(b.y), head: y(b.head), feet: y(b.feet), h: b.h * scale, w: b.w * scale };
      this.cover.clear(); // the clouds settle over the current row immediately
      for (const q of this.seen.values()) if (q.b) q.b = body(q.b);
      for (const f of this.items) {
        if (f.x !== undefined) f.x = x(f.x);
        if (f.y !== undefined) f.y = y(f.y);
        if (f.feet !== undefined) f.feet = y(f.feet);
        if (f.k === 'pop') f.w *= scale;
        if (f.k === 'flecks') f.st = X.st(f.l);
        if (f.k === 'act') {
          f.from = body(f.from);
          for (const q of f.q) if (q.b) q.b = body(q.b);
        }
        if (f.k !== 'trick') continue;
        f.st = X.st(f.l); f.box = X.half(f.vs, f.l); f.way = null;
        for (const lane of f.lanes || []) {
          lane.st = X.st(lane.l); lane.box = X.half(f.vs, lane.l); lane.y = y(lane.y);
        }
        f.to = (f.moved && f.id === 'magnet_beam' && X.seat(f.tgt)) || { x: x(f.to.x), y: y(f.to.y) };
        f.P = (f.P.ride && X.ride(f.vs, f.l)) || (!f.moved && f.tgt && X.body(f.tgt)) || body(f.P);
        f.P0h = f.P.h;
        if (f.tgt || f.P.ride) { f.x = f.P.x; f.y = f.P.feet; f.b = (f.P.feet - f.P.y) / X.Z; }
      }
    }

    /* ---- one picture. A fault in one effect must never stop the match: it is dropped, counted, and the board goes on */
    frame(now, view, at) { const b = this.board; if (b.record) b.record(() => this.draw(now, view), at); else this.draw(now, view); }
    draw(now, view) {
      if (this.dead) return; view = view || this.view; if (!view || !view.m) return;
      this.view = view; this.now = now; if (view.renamed) this.rename(view.renamed); const m = view.m, X = this.X, p = this.pen, g = this.light, board = this.board;
      this.gt = m.t + (view.part || 0); X.begin(m, now); if (!X.W || !X.st(0) && !X.st(1) && !X.st(2)) { this.queue.length = 0; return; }
      if (board.surface !== this.on) { this.on = board.surface; this.picture(); } // other canvases now
      const step = clamp(board.step ? board.step() | 0 : 2, 0, 2); this.step = step; p.share = SHARE[step] * (this.items.length > 30 ? .7 : 1); p.soft = X.soft = 1; p.plain = step < 2;
      p.free = m.open[0] && m.open[1] && m.open[2] ? null : x => X.free(x);
      this.did.length = 0; this.moves.clear();
      if (this.queue.length) { const q = this.queue; this.queue = []; this.safe(() => this.read(q, m)); }
      this.safe(() => this.watch(m));
      const surf = board.surface, can = !!surf && typeof surf.trickLooks === 'function'; // a stage that lost its graphics is asked again every two seconds
      g.begin(can && (this.lookOk || now - this.lookAt > 2000), step);
      const under = this.items.length || this.fighters || m.zones.length || m.pend.length || this.flying.size;
      const cu = under && this.layer('fx-under'), co = this.layer('fx-over'), ct = this.items.length && this.layer('fx-top'); let drawn = 0;
      if (cu) { p.use(cu); this.safe(() => this.under(m)); this.run(0); drawn += p.drawn; cu.globalAlpha = 1; }
      if (co) { p.use(co); this.safe(() => this.over(m)); this.run(1); drawn += p.drawn; co.globalAlpha = 1; }
      if (ct) { p.use(ct); this.run(2); drawn += p.drawn; ct.globalAlpha = 1; }
      if (this.items.length) this.items = this.items.filter(f => now - f.t < f.d);
      this.safe(() => this.looks(surf, can)); this.safe(() => this.camera());
      const s = this.stats; s.frames++; s.drawn = drawn; s.fields = g.list.length; s.figures = g.figs.length; s.most = Math.max(s.most, this.items.length);
    }
    rename(to) {
      const id = k => to.get(k) || k, one = q => (q && typeof q === 'object' ? q.id ? Object.assign({}, q, { id: id(q.id) }) : q : id(q)); this.seen = renamed(this.seen, to); this.blown = renamed(this.blown, to);
      for (const f of this.items) { for (const k of ['u', 'src', 'tgt']) if (f[k]) f[k] = id(f[k]); if (f.q) f.q = f.q.map(one); for (const o of f.lanes || []) o.q = o.q.map(one); }
    }
    safe(f) { try { f(); } catch (e) { this.fault(e); } }
    fault(e) { if (++this.stats.errors <= 3) { this.stats.last = String(e && e.stack || e); if (typeof this.onfault === 'function') this.onfault(e); } }
    /* the effects' pictures on what the board draws on now */
    picture() { this.pen.stand(this.on, this.dead, this.behind); }
    layer(name, attrs) { const c = this.board.layer(name, attrs); return c || null; }

    /* the list of what plays: place 0 under the fighters, 1 over them, 2 above everything */
    run(place) {
      const now = this.now, p = this.pen, X = this.X, g = this.light;
      for (const f of this.items) {
        const ms = now - f.t; if (ms < 0 || ms >= f.d || f.off || this.gone(f)) continue;
        const share = p.share, free = p.free; p.soft = X.soft = f.soft; if (OVER.has(f.k)) p.free = null;
        try { (KINDS[f.k] || R.FxLate?.KINDS[f.k]).call(this, f, ms / f.d, ms, place, p, X, g); } catch (e) { f.off = 1; this.fault(e); }
        p.share = share; p.free = free; p.soft = X.soft = 1;
      }
    }

    /* its stage has been won meanwhile: the long tent rolls over what was still playing there */
    gone(f) { const X = this.X; if (!this.pen.free || OVER.has(f.k) || f.lanes) return false; const l = f.l !== undefined ? f.l : f.x !== undefined ? X.laneAt(f.x) : -1; return l >= 0 && !X.m.open[l] && this.now - this.closed[l] > ROOF; }

    /* ---- what happened since the last frame */
    read(list, m) {
      const X = this.X, me = this.me, now = this.now, did = this.did, moves = this.moves, v = s => (s === me ? 0 : 1);
      for (const e of list) {
        if (e.k === 'heal' || e.by && (e.k === 'dmg' || e.k === 'ride' || e.k === 'freeze' || e.k === 'startle' || e.k === 'move' || e.k === 'stuck')) did.push(e);
        if (e.k === 'move') moves.set(e.u, e);
      }
      // who was hit by which card in this moment, so that one effect can reach all its targets
      const reach = (id, why, s, l) => did.filter(e => e.by === id && e.why === why && e.s === 1 - s && (l === null || e.l === l)).map(e => (e.k === 'ride' ? { ride: 1, v: v(e.s), l: e.l } : { id: e.u, l: e.l })),
        act = (c, id, why, s, l, wait, tick) => {
          const def = A.ACTS[c.id]; if (!def) return;
          const q = this.targets(m, c, why, id, s, l, tick);
          if (!q.length) return;
          const P = X.body(id) || this.last(id); if (!P) return;
          this.add({ k: 'act', id: c.id, s: v(s), l, src: id, from: P, q, d: Math.max(def.d, 1000), t: now + wait, soft: def.big || def.wide ? this.guard.ask(now + wait, 1) : 1 });
          if (def.shake) this.kick(def.shake, wait + 90);
        };
      for (const e of list) {
        const age = clamp((this.gt - (e.t || 0)) * TICK, 0, 250), b = e.u ? X.body(e.u) || this.last(e.u) : null, mine = e.s === me; // b: where it stands, or stood
        if (e.k === 'in') {
          // A fighter can have already fallen in this frame, after its entrance took effect.
          const u = X.unit(e.u), c = u ? u.c : m.C[e.id] || this.helper(m, e.id); if (!c) continue;
          this.seen.set(e.u, known(u ? u.pulse : 1e9, c.id));
          if (!b) continue; this.add({ k: 'land', u: e.u, x: b.x, y: b.feet, big: this.heavy(c), d: 560, t: now + 30 });
          if (!e.i && !u?.wo && c.cast.entrance) act(c, e.u, 'entrance', e.s, e.l, 60, e.t);
          if (c.id === 'phoenix_reborn') this.add({ k: 'grow', u: e.u, x: b.x, y: b.feet, d: 620 }); // (its fire has burned since it fell: board.js has it get up in it)
        } else if (e.k === 'over') { // won over: it neither plays its finale now nor repeats its entrance when it returns
          const q = this.seen.get(e.u); if (q) q.won = true;
          if (b) this.add({ k: 'charm', x: b.x, y: b.feet, h: b.h, d: 1050 });
        } else if (e.k === 'cover' && e.n > 0) { // before paint on the same tick, this is exactly one full cover
          const key = e.s * 3 + e.l, q = this.heaps[key] ||= { is: 0, was: 0, at: 0 };
          q.all = e.left;
        } else if (e.k === 'cover' && e.n < 0) { // paint has hit what lies on the tent: some of it jumps off
          const q = X.ride(v(e.s), e.l); if (q) this.add({ k: 'burst', names: CORN, n: 5, x: q.x, y: q.head + q.h * .3, o: { v: 62, w: 13, g: 120, a0: -PI * .9, a1: -PI * .1, sd: e.t + e.l, spin: 5 }, d: 460 });
        } else if (e.k === 'bubble') this.blown.set(e.u, now + clamp(120 - age, 0, 120)); // it grows round the fighter once that stands (bubbles)
        else if (e.k === 'pop') { // it bursts
          const w = this.blown.get(e.u), q = b || w && w.b; this.blown.delete(e.u); if (q) { const r = this.round(q); this.add({ k: 'pop', x: r.x, y: r.y, w: r.w, d: 220 }); }
        } else if (e.k === 'move' && b) {
          const q = this.last(e.u) || b; this.add({ k: 'trail', u: e.u, x: q.x, y: q.y, feet: q.feet, d: 900 });
        } else if (e.k === 'freeze' && b) {
          this.add({ k: 'burst', names: ['ice-shard-1', 'ice-shard-3', 'snowflake'], n: 7, u: e.u, x: b.x, y: b.y, o: { v: 58, w: 15, g: 40, sd: e.u, spin: 4 }, d: 520 });
        } else if (e.k === 'startle' && b) this.add({ k: 'burst', names: ['dizzy-star'], n: 5, u: e.u, up: 1, x: b.x, y: b.head, o: { v: 44, w: 15, sq: .6, sd: e.u, spin: 4 }, d: 460 });
        else if (e.k === 'heal' && b) { this.add({ k: 'plus', u: e.u, x: b.x, y: b.y, d: 760 }); }
        else if (e.k === 'round') { for (const id of X.army(v(e.s), e.l)) { const q = X.body(id); if (q) this.add({ k: 'land', u: id, x: q.x, y: q.feet, big: 0, d: 480, t: now + 500 }); } } // the line has turned round: everybody comes to stand in its new place
        else if (e.k === 'grow' && b) this.add({ k: 'grow', u: e.u, x: b.x, y: b.feet, d: 620 });
        else if (e.k === 'cast' || e.k === 'zone') this.trick(e, m, reach, moves, age);
        else if (e.k === 'late') { if (e.back && mine) { const h = X.half(0, e.l); if (h) this.add({ k: 'orb', x: h.x + h.w / 2, y: h.y + h.h / 2, n: Math.min(6, e.back), d: 900 }); } }
        else if (e.k === 'out') {
          const q = this.seen.get(e.u), c = q && R.Core && m.C ? m.C[q.id] || this.helper(m, q.id) : null; this.seen.delete(e.u); if (!e.ko || !b) continue;
          // watch() only sees survivors. A last pulse can hit on the same tick as the knockout.
          if (c && c.pulse && q.pl === e.t && did.some(d => d.t === e.t && d.l === e.l && (d.by === c.id && d.s !== e.s || d.k === 'heal' && c.pulse.op === 'heal' && d.s === e.s))) act(c, e.u, 'pulse', e.s, e.l, 0, e.t);
          if (c && !q.won && c.cast.finale) act(c, e.u, 'finale', e.s, e.l === undefined ? b.l : e.l, 40);
        } else if (e.k === 'close') this.won(e.l);
      }
    }
    /* A summon plays at its source. A hit can knock its target out or move it to another stage in the same tick.
       Prefer the targets in the log, including a freeze or a shove that writes no damage. */
    targets(m, c, why, src, s, l, tick) {
      const effect = c.cast[why][0];
      if (effect.target === 'own_stage') return [{ id: src, l }];
      // A full-health friend receives nothing. A healed one can be shoved away in this same tick.
      if (effect.op === 'heal') return this.did.filter(e => e.k === 'heal' && e.t === tick && e.l === l && e.s === s).map(e => ({ id: e.u, l }));
      const hit = new Set();
      for (const e of this.did) {
        if (e.by !== c.id || e.s !== 1 - s || (e.k === 'move' ? e.from : e.l) !== l) continue;
        if (e.k === 'ride') return [{ ride: 1, v: s === this.me ? 1 : 0, l }];
        hit.add(e.u);
      }
      if (hit.size) return [...hit].map(id => ({ id, l }));
      return []; // (nobody hit: the next in line had nothing to do with it)
    }
    helper(m, id) { for (const k in m.C) for (const e of m.C[k].fx) if (e.unit && e.unit.id === id) return e.unit; return null; }
    heavy(c) { return c.cat === 'attraction' || c.cost >= 6 || c.hp * c.count > 60 ? 2 : c.cost >= 4 && c.count < 2 ? 1 : 0; }
    last(id) { const q = this.seen.get(id); return q && q.b ? { ...q.b } : null; } // (watch() writes over its own in every picture)

    /* a Trick lands, or a cloud, or a song begins */
    trick(e, m, reach, moves, age) {
      const X = this.X, c = m.C[e.id], def = T[e.id]; if (!def) return;
      const song = c.own || e.k === 'zone' && c.cast.zone[0].op === 'amp', s = e.s === this.me ? 0 : 1, vs = song || c.friends ? s : 1 - s, side = X.side(vs), l = e.l;
      const hit = song ? m.army[side][l].map(u => ({ id: u.id, l })) : reach(e.id, 'trick', e.s, c.wide || c.target === 'pull' ? null : l), box = X.half(vs, l), st = X.st(l); if (!box || !st) return;
      const ids = hit.filter(q => q.id).map(q => q.id), lock = e.lock || (c.aimed || c.target === 'pull' ? ids[0] : 0) || 0, ride = c.cover || !lock && !ids.length && !song && !c.wide && e.k === 'cast' ? X.ride(vs, l) : null, P0 = lock ? X.body(lock) || this.last(lock) : null, mv = lock && moves.get(lock), prior = mv && this.last(lock) || P0;
      const mean = (q, b) => { const y = q.map(id => X.body(id) || this.last(id)).filter(Boolean); return y.length ? y.reduce((a, o) => a + o.feet, 0) / y.length : b.y + b.h * .62; };
      const lanes = c.wide ? [0, 1, 2].filter(k => m.open[k] || hit.some(q => q.l === k)).map(k => { const b = X.half(vs, k), q = hit.filter(o => o.l === k && o.id).map(o => o.id); return b && { l: k, box: b, st: X.st(k), q, y: mean(q, b) }; }).filter(Boolean) : null;
      const at = prior || ride, f = { k: 'trick', id: e.id, s, vs, l, tgt: lock, q: ids, box, st, lanes, n: this.n * 7 & 255, moved: !!mv, x: at ? at.x : box.x + box.w / 2, y: at ? at.feet : mean(ids, box), b: at ? (at.feet - at.y) / X.Z : 34, P: at || { x: box.x + box.w / 2, y: box.y + box.h / 2, head: box.y, feet: box.y + box.h * .62, h: 80 * X.Z }, P0h: at ? at.h : 80 * X.Z, dir: 1, t: this.now - Math.min(60, age) };
      if (mv) { const a = X.st(mv.from), z = X.st(mv.l); f.dir = a && z && z.x < a.x ? -1 : 1; if (c.target === 'pull') f.to = X.seat(lock) || null; }
      else if (c.id === 'shove') f.dir = (this.flying.get(e.s + e.id + l) || f).dir || 1;
      if (!f.to && c.target === 'pull') { const q = this.seen.get(lock), u = X.unit(lock); f.to = X.next(vs, l, u ? u.c : q && m.C[q.id]); } // knocked out by it: nobody comes, the magnet stands where it has landed
      if (!f.to) f.to = { x: box.x + box.w / 2, y: box.y + box.h * .55 };
      f.d = Math.max(def.d, (def.end || 0) * 1000); f.key = 'trick'; f.soft = this.guard.ask(this.now, def.wide ? 2 : 1); this.add(f);
      if (def.decal) for (const o of lanes || [f]) { const q = def.door && X.ride(vs, o.l); if (def.pools && ids.length) for (const id of ids.slice(0, 6)) { const b = X.body(id); if (b) this.add({ k: 'decal', name: def.decal[0], x: b.x, y: b.feet + 1, w: Math.min(def.decal[1], b.h * 1.25 / X.Z), d: def.decal[2] }); } else this.add({ k: 'decal', name: def.decal[0], x: o.box.x + o.box.w / 2 * (lanes ? 1 : 0) + (lanes ? 0 : f.x - o.box.x), y: q ? def.door(q, vs).y : o.y + 2, w: def.decal[1], d: def.decal[2] }); }
      if (def.shake) this.kick(def.shake, e.id === 'shove' ? 80 : 0);
    }

    /* a stage is won: the ground shakes once under the paint (the board paints it), and flecks of paper fall on the long tent */
    won(l) { if (this.closed[l]) return; this.closed[l] = this.now; this.kick(6, 60); const s = this.X.st(l); if (s) this.add({ k: 'flecks', l, st: s, d: 1500, t: this.now + 260 }); }

    /* ---- what the match says without a word in the list: timed abilities, a stage that the server alone saw won, the end */
    watch(m) {
      const X = this.X, now = this.now, was = this.was;
      for (let l = 0; l < 3; l++) if (m.open[l]) this.closed[l] = 0; else if (!this.closed[l]) { if (was && was[l] && now - this.wasAt < 1500) this.won(l); else this.closed[l] = now; }
      this.was = m.open.slice(); this.wasAt = now; this.fighters = 0;
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) for (const u of m.army[s][l]) {
        this.fighters++;
        let q = this.seen.get(u.id); if (!q) this.seen.set(u.id, q = known(u.pulse, u.c.id));
        const pl = u.c.pulse;
        if (pl && q.pl <= m.t && u.pulse > m.t && pl.op !== 'crescendo' && A.ACTS[u.c.id] && m.open[l]) {
          // A shove moves the source after its pulse has landed on the original stage.
          const move = this.moves.get(u.id);
          this.pulse(m, u, s, move && move.t >= q.pl ? move.from : l, q.pl);
        }
        q.pl = u.pulse; const b = X.stands(u.id, q.b); if (b) { q.b = b; q.on = now; } // (on: it stands there in this picture)
      }
      if (this.seen.size > 80) for (const id of this.seen.keys()) if (!X.unit(id)) this.seen.delete(id);
      if (m.win === null && this.cheered) { this.cheered = false; this.items = this.items.filter(f => f.k !== 'win'); } // it was not won after all: a card of the rival's has come late
      if (m.win === this.me && !this.cheered) { this.cheered = true; const sf = this.board.surface; let on = false; if (sf && typeof sf.celebrate === 'function') try { on = sf.celebrate('win', { x: X.W / 2, y: X.H * .4 }) === true; } catch (err) { this.fault(err); } X.confetti = on; if (!on) this.add({ k: 'win', d: 2900 }); }
    }
    pulse(m, u, s, l, tick) {
      const X = this.X, c = u.c, def = A.ACTS[c.id], v = s === this.me ? 0 : 1, P = X.body(u.id); if (!P) return;
      const q = this.targets(m, c, 'pulse', u.id, s, l, tick);
      if (!q.length) return;
      this.add({ k: 'act', id: c.id, s: v, l, src: u.id, from: P, q, d: Math.max(def.d, 1000), soft: def.big || def.wide ? this.guard.ask(this.now, 1) : 1 }); if (def.shake) this.kick(def.shake, 90);
    }

    /* ---- under the fighters: clouds and dance floors */
    under(m) { for (const z of m.zones) if (m.open[z.l]) this.zone(z, m, 0); if (m.win === null) { this.moods(m, 0); this.flights(m, 0); } }
    /* What a fighter's friends or rivals have done to it, for as long as it lasts, on the fighter itself (28 Dec 2026).
       Hits harder (a friend that helps, a song): violet light rises round it, sparks beside it, and its paint is larger with a violet tail.
       Cold (it throws half as often): frost under it, snow falls round it. Neither looks like a shield or a stop.
       The light and the frost on the floor lie still while the fighter does, so they keep their pieces of the picture before (board.js,
       WHAT STANDS KEEPS ITS PIECES): with 72 fighters 90 of the 135 pieces under them. `watch` has just asked where everybody stands. */
    moods(m, place) {
      const X = this.X, p = this.pen, now = this.now, c = p.c, list = c.list, board = this.board, keep = { stay: true }; let calm = false;
      if (!place && board.stays) { const v = this.sight || (this.sight = board.view()), same = board.stays(v, c); calm = p.lies('glow.v', v) && same && !p.free; }
      const lies = (q, b) => { const same = calm && q.list === list - 1 && q.at === c.drawn && q.x === b.x && q.y === b.feet && q.h === b.h; q.list = list; if (same && c.stand(q.n)) { p.drawn += q.n; return true; } q.at = c.drawn; q.x = b.x; q.y = b.feet; q.h = b.h; return false; };
      const few = p.share < .5, all = this.fighters; // (a full park is bright enough with fewer pieces on each)
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) if (m.open[l]) { const us = m.army[s][l], many = us.length > 6 || all > 14; for (const u of us) {
        const cold = u.sl > this.gt && !(u.fz > this.gt || u.st > this.gt), slow = !!u.c.slow; if (!cold && !u.c.aura && !slow && us.length < 2 && !m.zones.length) continue;
        const e = this.seen.get(u.id), b = e && e.on === now ? e.b : null; if (!b) continue; const h = b.h, sd = u.id * .37 % 1, wide = Math.min(b.w, h * 1.1);
        if (b.more) {
          if (!place) {
            p.at(b.x, b.feet, 1); const q = e.light || (e.light = {}); if (!lies(q, b)) { p.S('bulb.v', 0, -h * .04, h * 1.5, .42, 0, { h: h * .5 }); p.S('glow.v', 0, -h * .06, h * 1.7, 1, 0, { h: h * .72 }); q.n = c.drawn - q.at; } if (!few && all <= 24) p.S('glow.v', 0, -h * .5, h * 1.35, .5 + .14 * Math.sin(now / 190 + sd * 9), 0, { h: h * 1.5 });
            for (let i = 0, n = few || many ? 1 : 2; i < n; i++) { const t = (now / 1150 + sd + i / 2) % 1; p.S('floorring.k', 0, -h * .72 * t, h * (1.1 - .16 * t), Math.min(1, t * 6) * (1 - t * t), 0, keep); }
          } else for (let i = 0, n = few || many ? 2 : 4; i < n; i++) { // sparks at both sides, never over its face
            const t = (now / 900 + rnd(i * 7 + u.id)) % 1, d = i & 1 ? 1 : -1; p.at(b.x, b.feet, 1); p.S('spark-neon', d * (wide * .52 + h * .05 * Math.sin(t * 5 + i)), -h * (.1 + .85 * t), h * .34 * (1 - .3 * t), Math.min(1, t * 7) * fade(t, .6));
          }
        }
        if (cold) {
          p.at(b.x, b.feet, 1);
          if (!place) { const q = e.frost || (e.frost = {}); if (!lies(q, b)) { p.S('frost-floor', 0, 0, h * 1.35, 1); q.n = c.drawn - q.at; } }
          else for (let i = 0, n = few || many ? 3 : 5; i < n; i++) { const t = (now / 1300 + rnd(i * 5 + u.id)) % 1, d = i & 1 ? 1 : -1; p.S('snowflake', d * h * (.3 + .2 * rnd(i + 9)) + h * .05 * Math.sin(t * 6 + i), -h * (1 - .95 * t), Math.max(9, h * (.14 + .07 * rnd(i + 3))), Math.min(1, t * 6) * fade(t, .75), t * 2 + i); }
        }
        if (place && b.air) for (const q of b.air) { // its paint in the air: with a violet tail, or full of snow
          const dx = Math.cos(q.a), dy = Math.sin(q.a), w = q.w; p.at(q.x, q.y, 1);
          if (q.more) { p.S('trail.v', -dx * w * 1.75, -dy * w * 1.75, w * 3.4, .95, q.a, { h: w * 1.25 }); for (let i = 0, n = few || many ? 1 : 3; i < n; i++) { const t = (now / 260 + i / 3) % 1; p.S('spark-neon', -dx * w * (.5 + 2.2 * t) + (i - 1) * w * .45 * dy, -dy * w * (.5 + 2.2 * t) - (i - 1) * w * .45 * dx, w * .8 * (1 - .4 * t), 1 - t); } }
          if (q.cold) for (let i = 0, n = few || many ? 2 : 4; i < n; i++) { const t = (now / 340 + i / 4) % 1; p.S(i & 1 ? 'snowflake' : 'snow-chunk-1', -dx * w * (.3 + 1.7 * t) + (i - 1.5) * w * .36 * dy, -dy * w * (.3 + 1.7 * t) - (i - 1.5) * w * .36 * dx + w * .3 * t, w * (.42 - .16 * t), 1 - t * t, i + t * 3); }
        }
      } }
    }
    /* where a cloud lies: over the rivals it hits, wherever they stand, and over their half when nobody is there. It glides after them */
    lies(z, vs) {
      const X = this.X, b = X.half(vs, z.l), key = z.s + '.' + z.l + '.' + z.c.id, us = X.army(vs, z.l).map(id => X.body(id)).filter(Boolean); if (!b) return null;
      let a = us.length ? Math.min(...us.map(o => o.head + o.h * .2)) : b.y + b.h * .18, d = us.length ? Math.max(...us.map(o => o.feet)) + 4 : b.y + b.h * .82; const more = (96 * X.Z - (d - a)) / 2; if (more > 0) { a -= more; d += more; }
      let c = this.cover.get(key); if (!c || this.now - c.t > 400) this.cover.set(key, c = { a, d, t: this.now }); const e = 1 - Math.exp((c.t - this.now) / 190); c.a += (a - c.a) * e; c.d += (d - c.d) * e; c.t = this.now;
      if (this.cover.size > 12) for (const [k, q] of this.cover) if (this.now - q.t > 1000) this.cover.delete(k); return [c.a, c.d];
    }
    zone(z, m, place) {
      const X = this.X, p = this.pen, g = this.light, now = this.now, amp = z.e.op === 'amp', v = z.s === this.me ? 0 : 1, vs = amp ? v : 1 - v, box = X.half(vs, z.l), st = X.st(z.l); if (!box || !st) return;
      const u = (this.gt - z.t) / 10, len = z.e.len / 10, left = len - u, a = Math.min(1, left / .9, u / .35), cx = box.x + box.w / 2, f = { key: 'z' + z.s + z.l + z.c.id + z.t }, Z = X.Z, sd = (z.t * .137 + z.l * .31) % 1; if (!(a > 0)) return; // in its last second it gets thinner: the end never comes as a surprise
      if (amp) { if (!place) R.FxLate?.song(this, z, f.key, box, vs, u, a, cx); return; }
      const q = this.lies(z, vs); if (!q) return; const [y0, y1] = q, sp = y1 - y0, few = p.share < .5;
      if (z.c.id === 'popcorn_blast') { // popcorn all over the floor; with every hit the bucket hops and more of it pops up between the rivals
        const per = z.e.step / 10, k = Math.floor(u / per), b = u / per - k, hop = Math.sin(PI * clamp(b / .3)); p.at(cx, y0, Z);
        if (!place) { for (let i = 0, n = few ? 6 : 14; i < n; i++) p.S('popcorn-' + (1 + i % 3), (rnd(i + 3) - .5) * 100, 14 + sp / Z * ((i + .5) / n) - 3 * hop * rnd(i + 50), 15 + 5 * rnd(i + 9), a * .95, rnd(i) * 6); if (!p.K('popcorn-blast', 1 + b * per / .068, 0, sp / Z / 2 - 22, k ? 150 : 150 + 40 * (1 - out3(b)), a)) p.S('prop-popcorn-bucket', 0, sp / Z / 2 - 9 * hop, 48 + 5 * hop, a, .1 * Math.sin(now / 45) * hop); if (g.on) g.floor(cx, (y0 + y1) / 2, box.w * .5, box.h * .24, [1, .8, .35], .3 * a * (1 - b * .6)); return; }
        if (k >= 1) for (let i = 0, n = few ? 5 : 11; i < n; i++) { const r = j => rnd(i * 7 + k % 9 * 31 + j), t = (b * per - .12 * r(1)) / .62; if (t <= 0 || t >= 1) continue; p.S('popcorn-' + (1 + i % 3), (r(2) - .5) * 84 + (r(3) - .5) * 46 * t, 22 + (sp / Z - 14) * ((i + .5) / n) - (110 + 90 * r(4)) * t * (1 - t) * 1.6, 15 + 6 * r(5), a * fade(t, .8), (r(6) - .5) * 9 * t); }
        if (k >= 1) { const e = { key: f.key + '.' + k }; g.b(e, 'pop', 'kernels', cx, (y0 + y1) / 2, { n: [9, 12], speed: [180, 380], floor: Math.min(y1 + 4, box.fb - 4), walls: X.walls(z.l), life: [.7, 1.1], box: [box.w * .5, 6] }); if (b < .35) g.glow(cx, (y0 + y1) / 2, box.w * .45, box.w * .35, [1, .85, .45], .28 * (1 - b / .35)); }
        return;
      }
      R.FxLate?.cloud(this, z, f, box, vs, u, a, cx, place, y0, y1, few, sd);
    }

    /* ---- over the fighters: the front of a cloud, Tricks on their way, what is about to come out of the floor */
    over(m) {
      const p = this.pen;
      for (const z of m.zones) if (m.open[z.l]) this.zone(z, m, 1);
      if (m.win === null) this.flights(m, 1);
      if (m.win === null) { this.coming(m); this.moods(m, 1); }
      this.covers(m); R.FxLate?.round(this, m);
      p.at(0, 0, 1);
    }
    /* what lies on a tent and takes the paint: popcorn heaped on its roof, less of it the more has been hit off */
    covers(m) {
      const X = this.X, p = this.pen, now = this.now;
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) {
        const left = m.cover[s][l], key = s * 3 + l; let q = this.heaps[key]; if (!q && !left) continue;
        // A snapshot can start part-way through a cover. Use this side's actual card level.
        if (!q) this.heaps[key] = q = { all: COVER(m, m.p?.[s]?.lv?.popcorn_blast || this.popcornLevels[s] || 9), is: 0, was: 0, at: 0 };
        if (left > q.all) q.all = left;
        const n = !left ? 0 : left > q.all * .6 ? 3 : left > q.all * .25 ? 2 : 1; if (n !== q.is) { q.was = q.is; q.is = n; q.at = now; }
        const t = clamp((now - q.at) / 150), b = m.open[l] && X.ride(s === this.me ? 0 : 1, l); if (!n && (t >= 1 || !b)) { this.heaps[key] = null; continue; } if (!b) continue;
        /* one goes over into the other: the smaller heap is part of the larger one, so only that one fades */
        const less = Math.min(q.is, q.was), more = Math.max(q.is, q.was), w = b.w * .97; p.at(b.x, b.head + b.h * .43 - w * .15, 1); // (the heap's lower edge is the arch of the roof's hem)
        if (t >= 1) p.cover(HEAP[n], w); else { if (less) p.cover(HEAP[less], w); p.cover(HEAP[more], w, q.is > q.was ? t : 1 - t); }
      }
    }
    /* a soap bubble round a fighter's whole drawing (R.FxLate below). Its picture is a circle of 960 on a canvas of 1024 */
    round(b) { return { x: b.x, y: b.feet - b.h * .5, w: b.h * 1.15 / .9375 }; }
    /* a timed ability that is about to come and shows it: the kraken's arms rise out of the floor */
    coming(m) {
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) if (m.open[l]) for (const u of m.army[s][l]) {
        /* The burst is brief. Keep a little flake or star beside the feet until the exact tick play resumes. */
        const stop = u.fz > this.gt || u.st > this.gt;
        if (stop) {
          const b = this.X.body(u.id);
          if (b) {
            const w = clamp(b.h * .25, 9 * this.X.Z, 20 * this.X.Z);
            this.pen.at(b.x, b.feet, 1);
            this.pen.S(u.fz > this.gt ? 'snowflake' : 'dizzy-star', b.w * .36, -w * .65, w, 1, .15 * Math.sin(this.gt * 1.4));
          }
        }
        const def = u.pulse < 1e8 && A.ACTS[u.c.id]; if (!def || !def.pre || u.pulse < Math.max(u.st, u.fz)) continue; const left = (u.pulse - this.gt) * TICK; if (left <= 0 || left > def.pre) continue;
        const X = this.X, P = X.body(u.id); if (!P) continue;
        const q = m.army[1 - s][l].map(o => X.body(o.id)).filter(Boolean).map(o => local(P, o, X.Z)); if (!q.length) continue;
        this.pen.at(P.x, P.y, X.Z); def.rise(def.pre - left, { q }, this.pen);
      }
    }
    /* Tricks on their way: they arrive exactly when the health changes */
    flights(m, place) {
      if (!m.pend.length && !this.flying.size) return;
      const X = this.X, p = this.pen, now = this.now, gt = this.gt, live = new Set();
      for (const e of m.pend) {
        if (!e.c.trick || !e.draw) continue; const id = e.s + e.c.id + e.l; live.add(id); let f = this.flying.get(id); const due = Math.max(0, (e.t - gt) * TICK);
        if (!f) { this.flying.set(id, f = { t: now, q: 0 }); f.d = Math.max(60, due); } f.q = Math.max(f.q, Math.min(.999, 1 - due / Math.max(f.d, due, 60))); // put off by a slow connection: it goes on from where it is, slower, never back
        const c = e.c, def = T[c.id]; if (!def || !place && !def.behind) continue; const song = c.own || c.cast.zone && c.cast.zone[0].op === 'amp', s = e.s === this.me ? 0 : 1, vs = song || c.friends ? s : 1 - s, Z = X.Z, st = X.st(e.l), h = X.half(vs, e.l), us = X.army(vs, e.l).map(id => X.body(id)).filter(Boolean),
          b = e.lock && X.body(e.lock.id) || (c.aimed && us[0]) || (!us.length && !c.cast.zone && !song && !c.wide && X.ride(vs, e.l)) || (c.cover && X.ride(vs, e.l)) || null; if (!b && !h || !st) continue;
        /* the same place as `trick` finds in the moment it lands */
        const E = { s, vs, l: e.l, lock: e.lock && e.lock.id, st, x: b ? b.x : h.x + h.w / 2, y: b ? b.feet : us.length && !c.cast.zone ? us.reduce((n, o) => n + o.feet, 0) / us.length : h.y + h.h * .62, b: b ? (b.feet - b.y) / Z : 34, dir: 1 }, C = def.clip, g = def.goal && def.goal(E, X), left = (1 - f.q) * f.d, lead = def.pre && p.has(C.n) ? C.lead : 0;
        if (c.id === 'shove' && e.lock) { const z = X.st(m.dest(e.lock)); E.dir = f.dir = z && z.x < st.x ? -1 : 1; } // the glove comes from the other side
        if (left <= lead) { p.at(g ? g.x : E.x, g ? g.y : E.y, Z); if (place !== (def.behind ? 0 : 1) || def.pre(lead - left, E, X, p)) continue; } if (!place) continue;
        const q0 = lead ? clamp((f.d - left) / Math.max(1, f.d - lead)) : f.q, q = q0 * q0, to = g || { x: E.x + (def.side ? def.side(E) : c.id === 'shove' ? -50 * E.dir : 0) * Z, y: E.y - (def.from ? def.from(E) : E.b) * Z },
          a = s ? { x: st.x + st.w / 2 + 26 * Z, y: st.y - 30 } : { x: st.x + st.w / 2 - 18 * Z, y: st.y + st.h + 20 }, an = Math.atan2(to.y - a.y, to.x - a.x), turn = TUMBLE[c.id] ? q0 * TUMBLE[c.id] : def.from ? (s ? PI : -PI) / 2 : .16 * Math.sin(q0 * 9); p.at(lerp(a.x, to.x, q), lerp(a.y, to.y, q), Z);
        p.L('trail.' + (s ? 'r' : 'b'), -Math.cos(an) * 40, -Math.sin(an) * 40, 118, .8, an, { h: 40 });
        if (!C.fly || !p.K(C.n, C.fly[0], 0, 0, C.fly[1] * (.7 + .3 * q), 1, turn, { mid: 1, flip: E.dir < 0 })) p.S(PROP[c.id], 0, 0, 40 + 16 * q, 1, turn);
      }
      if (this.flying.size) for (const k of this.flying.keys()) if (!live.has(k)) this.flying.delete(k);
    }

    /* ---- the light: this frame's list to the match renderer, and the fighters drawn again through a look (ice, water, gold) */
    looks(surf, can) {
      const g = this.light, list = g.list;
      if (can && (list.length || this.told)) {
        const ok = surf.trickLooks(list, this.step) === true; this.told = list.length > 0;
        if (list.length) { if (!ok) { this.lookOk = false; this.lookAt = this.now; this.told = false; } else this.lookOk = true; }
      } else if (this.told && surf && typeof surf.trickLooks === 'function') { surf.trickLooks([], this.step); this.told = false; }
      if (!this.lit.size && (!g.on || !this.lookOk || !g.figs.length)) return;
      const by = new Map(); if (g.on && this.lookOk) for (const f of g.figs) { const c = f.c ? f.look === 'gold' ? f.c : f.c : null, key = (c && f.look === 'flash' ? 'ghost' : f.look) + (c ? '-' + c.map(v => Math.round(v * 9)).join('') : ''); let q = by.get(key); if (!q) by.set(key, q = { look: c && f.look === 'flash' ? 'ghost' : f.look, c: c || TINT[f.look] || [0, 0, 0], list: [], crack: 0 }); q.crack = Math.max(q.crack, f.crack || 0); q.list.push(f); }
      for (const key of this.lit) if (!by.has(key)) { this.layer('fx-look-' + key, this.attrs && this.attrs.get(key)); this.lit.delete(key); }
      this.attrs = this.attrs || new Map();
      for (const [key, q] of by) {
        let at = this.attrs.get(key); if (!at) { if (this.attrs.size >= 10) continue; this.attrs.set(key, at = { look: q.look, lookColor: q.c.slice() }); }
        if (q.look === 'ice') at.lookColor[0] = q.crack; const c = this.layer('fx-look-' + key, at); if (!c) continue; this.lit.add(key);
        const amount = new Map(); for (const f of q.list) amount.set(f.id, Math.max(amount.get(f.id) || 0, f.a));
        /* The board keeps a last position for impacts. A lingering wet or gold look must not bring a fallen fighter back. */
        for (const [id, a] of amount) if (this.X.unit(id)) this.board.figure(c, id, { alpha: a });
      }
    }
    camera() {
      if (!this.cam && !this.jolts.length) return;
      const cam = this.board.cam; if (typeof cam !== 'function') return; const now = this.now, X = this.X; let x = 0, y = 0, z = 1, a = 0;
      this.jolts = this.jolts.filter(j => now - j.t < 520); for (const j of this.jolts) if (now >= j.t) a += j.a * (1 - (now - j.t) / 520) ** 2; a = Math.min(6.5, a);
      if (a > .05) { x = Math.sin(now / 19) * a; y = Math.cos(now / 23.5) * a * .8; z = 1 + 2.1 * a / Math.min(X.W, X.H); } // as much larger as it shakes, so no edge comes in
      const on = x !== 0 || y !== 0 || z !== 1; if (on || this.cam) this.board.cam({ x, y, z }); this.cam = on;
    }
    dispose() {
      if (this.dead) return; this.dead = true; const s = this.board.surface; try { if (this.told && s && typeof s.trickLooks === 'function') s.trickLooks([], 2); if (this.cam && this.board.cam) this.board.cam({ x: 0, y: 0, z: 1 }); } catch (_) { }
      try { this.picture(); } catch (_) { /* the stage has gone before */ }
      this.items = []; this.queue = []; this.seen.clear(); this.cover.clear(); this.flying.clear(); this.blown.clear(); this.heaps = []; this.view = null;
    }
  }
  const TINT = { gold: [1, .8, .38], ghost: [.6, .8, 1], ice: [0, 1, 0], snow: [0, 1, 0] };

  /* ---- the kinds of effects in the list: (effect, t 0..1, ms, place, pen, scene, light). Five more are in R.FxLate below */
  const local = (P, o, Z) => (o ? { x: (o.x - P.x) / Z, y: ((o.ride ? o.feet - o.h * .3 : o.feet) - P.y) / Z, h: o.h / Z } : null);
  const KINDS = {
    trick(e, t0, ms, place, p, X, g) {
      const def = T[e.id], u = ms / 1000, t = ms / def.d; e.u = u; if (e.lanes) { e.lanes = e.lanes.filter(o => X.m.open[o.l] || X.now - X.fx.closed[o.l] <= ROOF); if (!e.lanes.length) return; }
      if (e.tgt && e.id !== 'shove' && e.id !== 'magnet_beam') { const b = X.body(e.tgt); if (b) { e.P = b; e.x = b.x; e.y = b.feet; } }
      if (place === 0) { if (t < 1 && def.under) { p.at(e.x, e.y, X.Z); def.under(t, e, X, p); } }
      else if (place === 1) { if (t < 1) { if (def.air) { p.at(e.x, e.y, X.Z); def.air(t, e, X, p); } if (def.over) def.over(t, e, X, p); } if (g.on && def.look && u < (def.end || 1.2)) { g.soft = e.soft; def.look(e, u, X, g); g.soft = 1; } }
    },
    act(f, t0, ms, place, p, X, g) {
      if (place !== 1) return; const def = A.ACTS[f.id], t = ms / def.d, P = X.body(f.src) || f.from, tg = []; f.from = P; f.P = P; f.T = f.T || [];
      for (const o of f.q) { const b = o.ride ? X.ride(o.v, o.l) : X.body(o.id) || o.b; if (b) { o.b = b; tg.push(b); } } if (!tg.length) return; f.T = tg; const st = X.st(f.l), Z = X.Z, B = tg[0];
      if (t < 1 && def.air) { p.at(P.x, P.y, Z); def.air(t, { s: f.s, id: f.id, b: [(B.x - P.x) / Z, (B.y - P.y) / Z], x0: st ? (st.x + st.w / 2 - P.x) / Z : 0, foot: (P.feet - P.y) / Z, q: tg.filter(o => !o.ride).map(o => local(P, o, Z)) }, p, X); }
      if (g.on && def.look) { g.soft = f.soft; def.look(f, ms / 1000, X, g); g.soft = 1; }
    },
    win(f, t, ms, place, p, X) { if (place === 2) RD.win(p, ms, X); },
    flecks(f, t, ms, place, p, X) { if (place !== 1) return; const n = p.n(26); for (let i = 0; i < n; i++) { const q = clamp(t * 1.5 - .5 * rnd(i + 3)); if (q <= 0 || q >= 1) continue; p.at(f.st.x + f.st.w * (.04 + .92 * rnd(i + 40)) + Math.sin(q * 9 + i) * 5 * X.Z, f.st.y + f.st.h * (rnd(i + 80) * .86 + .14 * q), X.Z); p.S(CONF[i % 3], 0, 0, 6 + 3 * rnd(i + 9), Math.min(1, q * 8) * fade(q, .7), q * 8 + i); } },
    decal(f, t, ms, place, p, X) { if (place) return; p.at(f.x, f.y, X.Z); p.S(f.name, 0, 0, Math.min(f.w, 116) * (.7 + .3 * out3(clamp(t * 9))), .9 * Math.min(1, t * 14) * fade(t, .55)); },
    /* it comes down: dust round the feet, under it */
    land(f, t, ms, place, p, X) { if (place) return; const b = X.body(f.u); p.at(b ? b.x : f.x, b ? b.feet : f.y, X.Z); p.C(f.big > 1 ? 'land-big' : 'land-small', t, 0, -2, [104, 124, 168][f.big], 1); },
    burst(f, t, ms, place, p, X) { if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = f.up ? b.head : b.y; } p.at(f.x, f.y, X.Z); p.B(f.names, f.n, 0, 0, t, f.o); },
    orb(f, t, ms, place, p, X) { if (place !== 2) return; for (let i = 0; i < f.n; i++) { const q = io(clamp(t * 1.4 - i * .07)); if (q <= 0 || q >= 1) continue; p.at(lerp(f.x, X.W / 2, q) + Math.sin(q * PI) * (i - f.n / 2) * 16, lerp(f.y, X.H + 20, q), X.Z); p.L('glow.v', 0, 0, 44, .9); p.S('bulb.' + 'v', 0, 0, 15, 1); } },
  };
  return { create: o => new Fx(o), PROP, KINDS, Guard };
})();

/* ---- WHAT NO NEW PLAYER'S FIRST MATCH SHOWS ---- a song or a green cloud on a stage, the soap bubbles of the seal and the capybara,
   somebody moved to another stage, healed, charmed or grown stronger: in the module's second file (R.Rest), which a match with any of these cards waits for */
R.FxLate = (() => {
  const { M } = R.FxDraw, { TAU, rnd, clamp, seg, out, out3, io, fade, lerp } = M, PI = Math.PI,
    LAMPS = [[1, .32, .78], [.5, .3, 1], [.1, .72, 1]]; // the lights of a dance floor
  return {
    /* kinds of effects, as in KINDS above: somebody is taken to another stage, a bubble bursts, somebody is healed, goes over to the other side, grows stronger */
    KINDS: {
      trail(f, t, ms, place, p, X, g) {
        const b = X.body(f.u); if (!b || place > 1) return; const L = b.x - f.x, k = clamp(ms / 500);
        if (place === 1 && k < 1 && Math.abs(L) > 8) { const q = io(seg(k, .35, 1)), x0 = lerp(f.x, b.x, q), y0 = lerp(f.y, b.y, q); p.at((x0 + b.x) / 2, (y0 + b.y) / 2, 1); p.L('trail.w', 0, 0, Math.hypot(b.x - x0, b.y - y0) + 24, .75 * (1 - k * .6), Math.atan2(b.y - y0, b.x - x0), { h: b.h * .5 }); }
        if (place === 0) { p.at(f.x, f.feet, X.Z); p.S('fx-dust-2', 0, -8, 46, .8 * (1 - clamp(ms / 420)), 0, { flip: L > 0 }); if (ms > 480) { p.at(b.x, b.feet, X.Z); const q = clamp((ms - 480) / 420); p.S('fx-dust-ring', 0, 0, 40 + 60 * out3(q), .9 * (1 - q)); } }
      },
      /* a bubble bursts: its skin flies off as a ring of drops */
      pop(f, t, ms, place, p, X) { if (place !== 1) return; p.at(f.x, f.y, 1); R.FxLate.skin(p, true, f.w * (1 + .15 * out(t)), fade(t, .3)); },
      plus(f, t, ms, place, p, X, g) {
        if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = b.y; } p.at(f.x, f.y, X.Z); for (let i = 0; i < 3; i++) { const q = clamp(t * 1.3 - i * .14); if (q > 0 && q < 1) p.S('plus.g', (i - 1) * 21, -10 - 38 * q, 23 - i % 2 * 5, fade(q, .5)); } p.glow('g', 0, 10, 88, .4 * (1 - t));
      },
      charm(f, t, ms, place, p, X) { if (place !== 1) return; p.at(f.x, f.y, X.Z); p.L('glow.v', 0, 0, 96 * out3(clamp(t * 3)), .9 * (1 - t), 0, { h: 40 }); for (let i = 0; i < 5; i++) { const q = clamp(t * 1.5 - i * .12); if (q > 0 && q < 1) p.S(i & 1 ? 'note-1' : 'dizzy-star', (i - 2) * 13 + 6 * Math.sin(q * 7 + i), -14 - 62 * q, 15, Math.min(1, 4 * q) * (1 - q)); } },
      grow(f, t, ms, place, p, X, g) { if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = b.feet; } p.at(f.x, f.y, X.Z); for (let i = 0; i < 2; i++) p.S('floorring.o', 0, -62 * clamp(t * 1.2 - i * .2), 62 * (1 - .3 * t), 1 - t); if (g.on && b) { g.fig('gold', f.u, .7 * (1 - t), { c: [1, .55, .2] }); g.b(f, 'up', 'sparks', f.x, f.y, { n: [8, 11], box: [b.h * .4, 4], colors: [0xffd34d, 0xff8a2b], angle: -PI / 2, spread: .3, speed: [90, 240], gravity: [-120, -40] }); } },
    },
    /* a green cloud over the rivals it hits (zone): it lies behind them, its fog and its flies in front */
    cloud(fx, z, f, box, vs, u, a, cx, place, y0, y1, few, sd) {
      const X = fx.X, p = fx.pen, g = fx.light, now = fx.now, Z = X.Z, sp = y1 - y0;
      if (!place) {
        p.at(cx, y0, Z); for (let i = 0, n = few ? 4 : 8; i < n; i++) { const w = (now / 3100) + rnd(i) * 7; p.S('stink-puff-' + (1 + i % 3), Math.sin(w + i * 2) * 30, sp / Z * (.08 + .84 * (i + .5) / n) + Math.cos(w * 1.3 + i) * 6, Math.max(64 + 16 * rnd(i + 20), sp / Z / n * 1.7), a * ((g.rich ? .4 : .54) + .08 * Math.sin(w * 2)), .12 * Math.sin(w), i & 1 ? { flip: true } : null); }
        { const n = u / .1, w = clamp(sp / Z / .66, 132, 176) * (.5 + .5 * M.back(clamp(u / .4))); p.K('stink-cloud', Math.floor(n) % 12, 5 * Math.sin(u * 1.1), sp / Z * .46 + (3 * Math.sin(u * 1.7)), w, a * .96); } // it sleeps where it lies, behind them
        return;
      }
      if (g.on) {
        g.box(box, 'fog', [a * (.28 + .3 * (1 - seg(u, .5, 1.4))), box.r, .05 + .95 * out3(seg(u, 0, 1.2)), 0], [.74, .96, .38, 1], { q: [.44, .7, .2, 0], t: u + sd * 10, s: sd }); if (a > .6) g.b(f, 'flies' + Math.floor(u / 1.3), 'flies', cx, box.y + box.h * .45, { n: [3, 4], life: [1, 1.5], box: [box.w * .6, box.h * .5], walls: X.walls(z.l) }); // short lives: none is left when the cloud has gone
        const k = Math.floor(u); g.b({ key: f.key + '.' + k }, 'puff', 'steam', box.x + box.w * (.25 + .5 * ((k * .37 + sd) % 1)), y1 - 8, { n: [3, 4], colors: [0x9be05a, 0xc8f27a], alpha: .4, size: [6, 11] }); if (fx.step === 2) for (const id of X.army(vs, z.l)) g.fig('haze', id, .7 * a);
      }
    },
    /* a song plays on a whole stage: speakers that hop, rings, notes and lamps on its beat (zone) */
    song(fx, z, key, box, vs, u, a, cx) {
      const X = fx.X, p = fx.pen, g = fx.light, now = fx.now, Z = X.Z;
      const B = .5, ph = u % B / B, beat = Math.exp(-ph * 6), nb = Math.floor(u / B), up = vs ? -1 : 1;
      if (!g.on || fx.step < 2) { p.at(cx, box.y + box.h / 2, 1); p.L('pool.y', 0, 0, box.w * 1.05, (.42 + .3 * beat) * a, 0, { h: box.h * 1.1 }); }
      const N = p.share < .5 ? 3 : 5; if (p.has('amp-up')) { const w = 122, n = Math.floor(u / .0625) % 8, grow = (1 + .05 * beat) * (.6 + .4 * M.back(clamp(u / .3))); p.at(cx, up > 0 ? box.y + box.h * .33 : box.y + box.h * .58, Z); for (const d of [-1, 1]) p.K('amp-up', d < 0 ? n : n + 'r', d * box.w / Z * .13, 0, w * grow, a); } // both speakers hop on every beat
      for (let i = 0; i < N; i++) { const q = (now / 1500 + i / N) % 1, y = (up > 0 ? box.y + box.h : box.y) - up * q * box.h; p.at(cx, y, Z); p.S('floorring.' + 'ykb'[i % 3], 0, 0, 104 - 30 * q, .75 * a * (1 - q) * Math.min(1, q * 8)); p.S(i & 1 ? 'note-1' : 'note-2', (rnd(i + nb % 7) - .5) * 80, -8, 13, .85 * a * (1 - q) * Math.min(1, q * 8), .3 * Math.sin(now / 200 + i)); }
      if (!g.on) return;
      for (let i = 0; i < 4; i++) { const w = u * 1.3 + i * 1.7, c = LAMPS[(i + nb) % 3]; g.q({ x: cx + Math.sin(w) * box.w * .24, y: box.y + box.h * (.17 + .22 * i) + Math.cos(w * .8) * box.h * .05, w: box.w * .44, h: box.w * .24, m: 'glow', p: [1.6, 0, 0, 0], c: [c[0], c[1], c[2], (.42 + .3 * beat) * a], under: true }); } // round lamps wander over the stage and change their color with the beat
      const n = Math.floor(u / 1.5); for (const id of X.army(vs, z.l).slice(0, 3)) { const b = X.body(id); if (b) g.b({ key: key + n + '.' + id }, 'note', 'notes', b.x, b.head, { n: [1, 2], colors: [0xfff1c8, 0xffd46e, 0xffb3e6] }); }
    },
    /* A protection can be spent before its first picture arrives. Keep its rim and the burst legible
       even with no atlas. The ordinary clip takes over on the first frame that can draw it. */
    skin(p, pop, w, alpha, turn = 0) {
      if (p.K('soap-bubble', pop ? 'pop' : 'whole', 0, 0, w, alpha, turn) || !p.c || alpha <= .01) return;
      const c = p.c, x = p.ox, y = p.oy, r = .465 * w, thick = Math.max(1.6, w * .035);
      if (p.lim && (x <= p.lim[0] || x >= p.lim[1])) return;
      c.save(); c.globalAlpha = alpha; c.lineCap = 'round';
      c.beginPath();
      if (pop) {
        for (let i = 0; i < 10; i++) {
          const a = i * TAU / 10;
          c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); c.arc(x, y, r, a, a + .12);
        }
      } else c.arc(x, y, r, 0, TAU);
      c.lineWidth = thick; c.strokeStyle = '#39d3ea'; c.stroke();
      c.lineWidth = thick * .48; c.strokeStyle = '#fff'; c.stroke();
      if (!pop) {
        c.beginPath(); c.arc(x, y, r * .89, 3.7 + turn, 4.33 + turn);
        c.lineWidth = thick; c.stroke();
      }
      c.restore(); p.drawn++;
    },
    /* for as long as it takes the next hit */
    round(fx, m) {
      const X = fx.X, p = fx.pen, now = fx.now, live = fx.blown.size ? new Set() : null;
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) if (m.open[l]) for (const u of m.army[s][l]) if (u.bub) {
        const b = X.body(u.id); if (live) live.add(u.id); if (!b) continue; const at = fx.blown.get(u.id) || 0, t = at ? (now - at) / 360 : 1; if (t <= 0) continue;
        const r = fx.round(b), k = t < 1 ? .3 + .7 * M.back(t) : 1 + .014 * Math.sin(now / 520 + u.id * 2.4); p.at(r.x, r.y, 1);
        this.skin(p, false, r.w * k, Math.min(1, 4 * t), .07 * Math.sin(now / 1100 + u.id));
      }
      if (live) for (const id of fx.blown.keys()) if (!live.has(id)) fx.blown.delete(id);
    },
  };
})();

/* THE HAND'S PAINTS BEFORE PLAY, a ride match's. Chromium's painter builds a small graphics program for every new KIND of
   paint on the page (a card lifted, a card the bar cannot pay for, a tag that swells) as it meets it first, and no
   picture is shown meanwhile. A page's first ride match built 30 and more of them, most in the second in which the
   versus card opens and the first card is taken up; its second match none (cloud lab, 30 Dec 2026).
   So the match's screen stands in the page's first search once, painted at an opacity that adds to no pixel, and goes
   through what a play does to it. It is the match's own markup (R.Screen.shell) and its own hand (R.Hand): a look put
   together another way is another program. No board, no sound, no word to a screen reader; the hand is at rest, so no
   key and no finger reaches it. rivals.js runs it (HandRehearsal, A RIDE PLAYER'S).

   create({ root, match, deck, lesson, bare }) answers (lesson: the guided match's, with Coach Bravo's sentence and his glove;
   bare: the match's own pictures are still on their way, and nothing is asked before them, so a picture made here stands in
   the place of each: it is the way a picture is painted that a program is built for, not what is on it)
     looks     what is to be painted, in order: each a function that answers how long it stands, in ms, or { ms, after }
     dispose() */
R.Practice = (function () {
  'use strict';
  const { app } = R, K = R.Core, ME = 0;
  const noop = () => {};
  /* two small pictures of the kind of the game's, WebP, 64 px: see-through round its edge (a card's) and not (a painting). Written
     down, not made on a canvas: reading one back waited for all the page's painting, 1.2 to 1.8 s in the lab */
  const CARD = 'data:image/webp;base64,UklGRsQAAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSBYAAAABUNu2DeP/n/burSWIiAlADFL+n+d7VlA4IIgAAAAwCACdASpAAEAAP3GwzmA0rSklqAgCkC4JagDOcgF+3aAAB8okx6StUgueHUL/lPxSrsi60g5eaQ+3dVsH0CBNuMAeqNoBYEKRgAD+8pV950PnLNsCl+wI32vV2jOIey7tmJlkZHbGoCs7/jfI610gTFvGUowlMf5atZcOquMMCx7v6EWlAAAA';
  const PAINTING = 'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACwBgCdASpAAEAAP3GmyVq0rKikMBgJApAuCWQAy6EANAAA4WGbqj//EeTwn76CeJ1CXPEdVuH0Bp/wtm7PAAD+bxPzsaXMW0FDHxlLH0jMQJ+2HABfs145n2gNciepQY+mVXG50ZPJzT3HlyRhMwZqVwGcsxYA';

  function create({ root, match, deck, lesson, bare }) {
    const face = bare ? (c, l) => R.Hand.face(c, l).replace(/<img [^>]*>/, '<img class="rd-art" draggable="false" decoding="sync" alt="" src="' + CARD + '">') : R.Hand.face;
    const cards = K.compile(R.cardsOf(R.version())), known = deck.filter((c) => cards[c.id]);
    const more = R.CARDS.map((c) => c.id).filter((id) => cards[id] && !known.some((c) => c.id === id));
    const list = [...known, ...more.map((id) => ({ id, level: 1 }))].slice(0, 8);
    /* a Trick among the four in hand, and not the first */
    const trick = list.findIndex((c) => cards[c.id].trick); if (trick > 3 && !lesson) [list[2], list[trick]] = [list[trick], list[2]];
    const order = list.map((c) => c.id), level = Object.fromEntries(list.map((c) => [c.id, c.level || 1]));
    const m = new K.Match(cards, K.RULES, { order, level }, { order, level }), n = (id) => cards[id].n, own = () => m.p[ME];
    const model = { cards, energy: K.RULES.cap, get hand() { return own().hand.map(n); }, get next() { return own().q.length ? n(own().q[0]) : 0; }, forecast: () => null, play: () => ({ ok: false }), cancel: () => false };
    root.innerHTML = R.Screen.shell(match); root.setAttribute('data-rides', '');
    const q = (s) => root.querySelector(s), box = q('.rd'), layer = q('.rd-layer');
    const hand = R.Hand.create({ root, model, me: ME, dress: face, at: { stage: () => -1, fighter: () => 0, ride: () => null }, allow: () => true, offers: () => 0, tell: { refused: noop, played: noop, said: noop, scene: noop, ui: noop, say: noop, changed: noop } });
    hand.rest(true);
    const view = { m, waiting: null }, show = (energy, waiting) => { if (energy !== undefined) model.energy = energy; view.waiting = waiting ? { card: waiting } : null; hand.frame(view); };
    const ghost = q('.rd-ghost'), slot = (i) => q('#m-hand').children[i], first = () => n(own().hand[0]);
    let look = null, glove = null;
    if (lesson) { box.dataset.lesson = 'first'; q('#m-rivalchip').insertAdjacentHTML('beforeend', R.Lesson.ways(app.playedBeforeControl, app.coachVoiceToggleHtml)); }
    const lookOf = (id, card) => { look?.remove(); const c = cards[id], a = K.at(c, level[id]); look = R.Screen.lookOf(c, level[id], a, card); layer.prepend(look); };
    /* one part of the screen after another: all of it at once was 20 programs in one picture, under the search's own rings */
    const parts = ['.rd-hud', '#m-energy', '.bt-rail', '#m-hand'].map(q); for (const part of parts) part.style.visibility = 'hidden';
    show();
    /* the match is over: the hand and the bar go while the last tent falls (screen.js, finish), then names, score and clock
       just before the result (end). A guided match is won in under a minute, so it meets these before the clock's red
       seconds; and a page that is left behind by Start has gone through what comes first */
    const over = [
      () => { if (lesson) { const strip = q('.rd-strip'); strip.innerHTML = '<div>' + R.Lesson.sentence('done') + '</div>'; strip.hidden = false; q('.rd-hud').setAttribute('data-line', ''); } box.setAttribute('data-over', ''); return 430; },
      () => { box.setAttribute('data-out', ''); return { ms: 240, after: () => { for (const name of ['data-over', 'data-out']) box.removeAttribute(name); q('.rd-hud').removeAttribute('data-line'); if (lesson) q('.rd-strip').hidden = true; } }; },
    ];
    const looks = [
      ...parts.map((part) => () => { part.style.visibility = ''; return 50; }),
      ...(lesson ? [
        /* the arena's painting over a board whose pictures are not up yet, and its going */
        () => { const cover = new Image(); cover.className = 'rd-cover'; cover.alt = ''; cover.src = PAINTING; box.append(cover); return { ms: 60, after: () => { cover.setAttribute('data-gone', ''); setTimeout(() => cover.remove(), 300); } }; },
        () => { const strip = q('.rd-strip'); strip.dataset.kind = 'lesson'; strip.innerHTML = '<div>' + R.Lesson.sentence('drag', q('#m-hand img')?.src) + '</div>'; strip.hidden = false; q('.rd-hud').setAttribute('data-line', ''); hand.light(first()); return 120; },
        () => { const c = cards[order[0]]; glove = R.Lesson.glove({ layer }); glove.show({ id: 'practice', tap: false, face: face(c, level[c.id]), size: 70, from: { x: 90, y: 620 }, to: { x: 200, y: 420 } }); return 700; },
        () => { glove.dispose(); glove = null; hand.light(0); q('.rd-strip').hidden = true; q('.rd-hud').removeAttribute('data-line'); return 30; },
      ] : []),
      /* the board's bars and numbers, on their sheet (R.BoardKit): painted by the page's painter as the board is mounted. It stands on the page
         for a moment, for a canvas nobody shows is never painted at all */
      () => { const room = layer.getBoundingClientRect(), kit = new R.BoardKit.Kit({ offscreen(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; } }, Math.min(2, globalThis.devicePixelRatio || 1), (room.width || 390) / 390);
        kit.canvas.style.cssText = 'position:absolute;left:0;top:0;width:100%'; layer.append(kit.canvas); return { ms: 40, after: () => kit.canvas.remove() }; },
      /* a card is taken up: it rises, and its box comes a moment later */
      () => { hand.choose(first()); show(); lookOf(own().hand[0], true); return 320; },
      /* ... is in the air, and its place is dimmed */
      () => { ghost.innerHTML = face(cards[own().hand[0]], level[own().hand[0]]); ghost.style.width = ghost.style.height = '4.4rem'; ghost.hidden = false; ghost.style.transform = 'translate(150px,260px)'; slot(0).classList.replace('is-up', 'is-out'); return 80; },
      () => { ghost.style.transform = 'translate(170.5px,190.5px)'; return 60; },
      /* ... waits for its Energy */
      () => { ghost.hidden = true; look?.remove(); look = null; slot(0).classList.remove('is-out'); hand.choose(first()); show(2.4, first()); return 200; },
      /* ... is played: its place is empty, the bar no longer reaches the others, and the next one comes in */
      () => { m.order(ME, own().hand[0], 0, 0); show(0.6); return 120; },
      () => { m.tick(m.t + 10); show(); return 280; },
      () => { show(4.3); return 120; },
      () => { show(K.RULES.cap); q('#m-energy').setAttribute('data-full', ''); return 300; },
      ...(lesson ? over : []),
      /* the clock's red seconds, the part of the show and how fast Energy comes */
      () => { const phase = q('#m-phase'), rate = q('#m-emult'); box.setAttribute('data-late', ''); phase.textContent = app.L('rivals.ui.match_phase_main_event'); rate.textContent = '\u00d7' + app.fmt(2); rate.dataset.n = 2; q('#m-timer').textContent = app.fmtClock(12); return 300; },
      /* a tapped fighter's box */
      () => { const id = order.find((c) => !cards[c].trick) || order[0]; lookOf(id, false); return 80; },
      () => { look?.remove(); look = null; box.removeAttribute('data-late'); return 30; },
      ...(lesson ? [] : over),
    ];
    return { looks, view: root, dispose() { try { glove?.dispose(); hand.dispose(); } catch (_) { /* it is gone already */ } look = null; } };
  }
  return { create };
})();

/* THE JOBS (Packs/rides.v2.json), each on one short page: a fighter that has it at work on a stage, what it does in one
   sentence, and what helps against it. The page comes by itself once, on Home, when an Arena has handed out the first
   fighter with that job (rivals.js, RidesJobs: one a match, never in the first two), and Training Grounds lists all of
   them to be read again. Whoever hits the first rival and the crowds have none: nothing about them has to be told.
   The scene and the sentence are the card's own (demo.js, meta.js), so a page can never say something else than the match. */
R.Jobs = (() => {
  'use strict';
  const { L, esc, fmt, svg, CARD_BY_ID, enrichCard, cardArtAttrs } = R.app;
  const JOBS = [ // in the order the Arenas hand them out
    { id: 'tent', name: () => L('rivals.rides.card.job_tent'), against: () => L('rivals.rides.job.against_tent') },
    { id: 'wall', name: () => L('rivals.rides.card.job_guard'), against: () => L('rivals.rides.job.against_guard') },
    { id: 'long', name: () => L('rivals.rides.card.job_long'), against: () => L('rivals.rides.job.against_long') },
    { id: 'help', name: () => L('rivals.rides.card.job_help'), against: () => L('rivals.rides.job.against_help') },
    { id: 'spray', name: () => L('rivals.rides.card.job_spray'), against: () => L('rivals.rides.job.against_spray') },
    { id: 'hunt', name: () => L('rivals.rides.card.job_hunt'), against: () => L('rivals.rides.job.against_hunt') },
    { id: 'cold', against: () => L('rivals.rides.job.against_cold') }, // (only one card has it: the page has that card's name)
    { id: 'charm', against: () => L('rivals.rides.job.against_charm') },
  ];
  const cards = (id) => R.cardsOf(2).filter((row) => row.job === id).map((row) => CARD_BY_ID[row.id]).filter(Boolean).sort((a, b) => a.d - b.d);
  /* who shows a job: the first fighter with it that the player has, or the first one there is. Asked one by one: every
     fighter with any job was worked out on each way back to Home, 29 of the 117 ms in which the page came (2 Jan 2027). */
  function who(id) {
    let first = null;
    for (const one of cards(id)) { const card = enrichCard(one); if (card.unlocked) return card; first ??= card; }
    return first;
  }
  const job = (id) => (R.version() === 2 && JOBS.find((one) => one.id === id)) || null;
  const title = (one, card) => (one.name ? one.name() : card.n);

  const owned = () => (R.version() === 2 ? JOBS.filter((one) => who(one.id)?.unlocked).map((one) => one.id) : []);
  const due = (seen) => (R.version() === 2 && JOBS.find((one) => !seen.includes(one.id) && who(one.id)?.unlocked)?.id) || '';

  function html(id) {
    const one = job(id), card = one && who(id); if (!card) return '';
    return '<div id="rides-job-title" class="rdj-title bal">' + esc(title(one, card)) + '</div>' + R.Demo.html(card.id)
      + '<p class="rdj-say">' + esc(R.Meta.text(card.id, card.ridesLevel)) + '</p><p class="rdj-against">' + esc(one.against()) + '</p>'
      + '<button type="button" class="btn btn-gold rdj-go" data-act="ridesjobok"><span class="shine"></span><span class="rdj-go-l">' + esc(L('rivals.ui.continue')) + '</span></button>';
  }
  function mount(slot, id) { const card = who(id); if (card) R.Demo.mount(slot, card.id, card.ridesLevel); }

  /* Training Grounds' list: a face, the job, its sentence; one an Arena is still to bring says which. */
  function rowsHtml() {
    if (R.version() !== 2) return '';
    return '<div class="training-heading rdj-heading">' + esc(L('rivals.rides.job.heading')) + '</div><div class="rdj-rows">' + JOBS.map((one) => {
      const card = who(one.id); if (!card) return '';
      const has = card.unlocked, say = has ? R.Meta.text(card.id, card.ridesLevel) : L('rivals.ui.arena_number', { number: fmt(card.d + 1) });
      return '<div class="rdj-row' + (has ? ' tap" role="button" tabindex="0" data-act="ridesjob:' + one.id + '"' : '" data-locked') + '><img ' + cardArtAttrs(card.id, '3.2rem') + ' alt="">'
        + '<div class="rdj-row-t"><b>' + esc(title(one, card)) + '</b><span>' + esc(say) + '</span></div>'
        + svg(has ? 'i-chev' : 'i-lock', '', 'flex:none;width:.9rem;height:.9rem;color:var(--ink-faint)') + '</div>';
    }).join('') + '</div>';
  }
  return { owned, due, html, mount, rowsHtml };
})();

/* The moment that decided a match, seen once more: "Watch the moment" on the result, after a win, a draw and a loss alike
   (owner, 31 Dec 2026: "Always the most determinative moments of the game"). Five seconds before it was decided, the match
   plays on by the same rules from the server's own words the phone still holds, on the real board, the last second in slow
   motion. A tap ends it. It never starts by itself. Which moment that is: see find().
     keep(id, record, arena)   what the match's model remembers (R.Model, record()), kept until the next match
     follow(record, t)         the same while the match still runs: the server's word of tick t has come, and every card before it
     has(id)                   whether there is such a moment: a match that plays out here exactly as it ended on the server.
                               Anything else has none, and no button. The first ask plays the whole match; keep asks ahead
     start(id)                 the moment as plain rules, for the suites and the film: { m, moment, tick(), over() }
     cast(round)               whose pictures it needs
     play({ id, root, note, done })   shows it over `root`; answers { stop() }, or null */
R.Replay = (() => {
  'use strict';
  const K = R.Core;
  const BEFORE = 50, LEAST = 20;  // ticks shown before it is decided, and how few still tell it (a match joined late)
  const SLOW = 10, PACE = 0.5;    // the last second runs at half the pace
  const AFTER = 14;               // ticks the board goes on for once it is decided
  const STEP = 40;                // ticks of the match in one step of the search
  let held = null;
  const trails = new WeakMap();   // the search that follows a match still running, by the first word its model keeps: it goes with the match

  /* THE SEARCH RUNS ALONG WITH THE MATCH (1 January 2027). It plays the whole match once more (5 to 8 ms at full speed, up to 45), and all of that fell into the
     second between the last blow and the result, what was left of it into the very picture that builds the result. Now the
     server's words take it along, one step at most with each word and only as far as every card is known: at the end a few
     seconds of the match are left to play. The steps are the same ones in the same order, and so is the answer. */
  function follow(record, t) {
    const first = record.snaps[0]; if (!first || record.gap) return;
    let h = trails.get(first); if (!h) trails.set(first, h = { record, known: 0, last: first.rides.t });
    h.record = record; h.known = Math.max(h.known, t);
    if (h.last + STEP < h.known && h.moment === undefined) { search(h); h.last += STEP; }
  }
  function keep(id, record, arena, popcornLevels) {
    const first = id && record && record.snaps[0], on = first && trails.get(first); if (on) trails.delete(first);
    const h = held = id && record ? Object.assign(on && on.moment === undefined ? on : {}, { id: String(id), record, arena, popcornLevels, over: true }) : null;
    api.live?.stop();
    /* looked for a little at a time while the last tent still falls, so that the result finds the answer ready and no picture is late for it */
    const look = () => { if (held !== h || h.moment !== undefined) return; const t0 = performance.now(); while (h.moment === undefined && performance.now() - t0 < 4) search(h); if (h.moment === undefined) setTimeout(look, 16); };
    if (h && typeof setTimeout === 'function') setTimeout(look, 200);
  }
  const from = (r, snap) => { const m = K.load(snap.rides, r.cards, { me: r.me, ...snap.own }, r.rules); m.log = []; return m; };
  /* on to tick `to`, every card at its own moment: what the model does with the server's words (R.Model, walk) */
  function walk(m, to, plays, seen) {
    while (plays.length || m.t < to) {
      if (seen) seen(m);
      while (plays.length && plays[0].t <= m.t) { const p = plays.shift(); m.order(p.side, p.card, p.stage, p.target, p.level); }
      if (m.t >= to || m.win !== null) break;
      m.tick(m.t + 1);
    }
    if (seen) seen(m);
    return m;
  }
  const TOLD = { close: 1, ride: 1, play: 1, in: 1 }; // what the search reads of a match's log
  const after = (r, snap) => r.plays.filter((p) => p.seq > snap.seq).sort((a, b) => a.seq - b.seq);
  /* THE MOMENT THAT DECIDED IT.
     A tent did, wherever one can have: the last one that fell in a match of two tents or of the first lead in overtime; the
     one that made the lead of a match the clock ended; the one that made a draw even again. Health did, when the time ran out
     with as many tents each: then it is the five seconds that moved the health of the stages still open furthest the winner's
     way (either way in a draw), up to the blow that ended them; of a match even in every blow, its last one. */
  function* find(h) {
    const first = h.record.snaps[0]; if (!first) return null;
    const m = from(h.record, first), ahead = [[], [], []], note = (at) => { for (let l = 0; l < 3; l++) ahead[l][at.t] = Math.max(0, at.hp[0][l]) - Math.max(0, at.hp[1][l]); };
    let heard = first, end = null;
    for (;;) {
      const r = h.record; if (h.over) { end = r.final && r.final.rides; if (!end || r.gap) return null; if (m.t >= end.t || m.win !== null) break; }
      const to = end ? Math.min(end.t, m.t + STEP) : m.t + STEP;
      if (end || to < h.known) {
        const plays = after(r, heard), all = plays.slice(); walk(m, to, plays, note);
        if (all.length > plays.length) heard = all[all.length - plays.length - 1];
        m.log = m.log.filter((e) => TOLD[e.k]);
      }
      yield;
    }
    /* the same match, to the last number, or nothing at all: a card this phone never heard of would show another story */
    if (m.t !== end.t || K.sum(m) !== end.sum || m.win === null) return null;
    const falls = m.log.filter((e) => e.k === 'close'), byTent = m.by === 'rides' || m.win < 0 && falls.length > 0 || m.why === 'two';
    const lead = byTent ? null : ahead[0].map((_, t) => end.open.reduce((n, open, l) => n + (open ? ahead[l][t] : 0), 0));
    const turn = byTent ? falls.filter((e) => m.win < 0 || e.w === m.win || e.w === 2).pop() : swing(lead, first.rides.t, m.win) || m.log.filter((e) => e.k === 'ride').pop();
    if (!turn) return null;
    const at = Math.max(first.rides.t, turn.t - BEFORE); if (turn.t - at < LEAST) return null;
    let snap = first; for (const s of h.record.snaps) if (s.rides.t <= at) snap = s;
    /* The verified match knows who actually appears, including helpers and fighters who change sides.
       Keep only their ids, through the last frame after the turn, with that moment. */
    const coming = [new Set(), new Set()];
    for (const e of m.log) if (e.t > at && e.t <= turn.t + AFTER && (e.k === 'play' || e.k === 'in')) coming[e.s].add(e.id);
    return { at, fell: turn.t, stage: turn.l, snap, coming };
  }
  /* The five seconds that brought `win` (-1: either side) the most health, up to its last gain in them, and the latest of several that
     brought as much. lead[t]: how far side 0 was ahead on the stages that stayed open, at tick t. */
  function swing(lead, t0, win) {
    const sides = win < 0 ? [1, -1] : [win ? -1 : 1]; let best = 0, turn = 0, way = 1;
    for (const k of sides) for (let t = t0 + LEAST; t < lead.length; t++) { const won = k * (lead[t] - lead[Math.max(t0, t - BEFORE)]); if (won > 0 && won >= best) { best = won; turn = t; way = k; } }
    while (turn > t0 && way * (lead[turn] - lead[turn - 1]) <= 0) turn--;
    return best > 0 ? { t: turn } : null;
  }
  /* a step of the search; h.moment is there when it is over */
  function search(h) {
    try { h.hunt = h.hunt || find(h); const got = h.hunt.next(); if (got.done) h.moment = got.value || null; } catch (_) { h.moment = null; }
    if (h.moment !== undefined) h.hunt = null;
  }
  function moment(id) {
    if (!held || held.id !== String(id)) return null;
    while (held.moment === undefined) search(held);
    return held.moment;
  }
  const has = (id) => !!moment(id);

  function start(id) {
    const w = moment(id); if (!w) return null;
    const r = held.record, plays = after(r, w.snap), m = walk(from(r, w.snap), w.at, plays);
    m.log.length = 0;
    return { m, me: r.me, moment: w, popcornLevels: held.popcornLevels, tick() { const to = m.t + 1; walk(m, to, plays); if (m.t < to) m.t = to; }, over: () => m.t >= w.fell + AFTER, slow: (t) => t >= w.fell - SLOW && t < w.fell };
  }
  /* whose pictures it needs: everybody who stands there and every card that is still to come */
  function cast(round) {
    const sides = round.moment.coming.map((ids) => new Set(ids));
    for (let s = 0; s < 2; s++) for (const a of round.m.army[s]) for (const u of a) sides[s].add(u.c.id);
    for (const q of round.m.pend) sides[q.s].add(q.c.id);
    for (const q of round.m.zones) sides[q.s].add(q.c.id);
    return { cards: [...sides[round.me]], more: [...sides[1 - round.me]] };
  }

  const api = { keep, follow, has, start, cast, PACE, AFTER, live: null, get held() { return held; }, get arena() { return held && held.arena || 'starter_park'; } };
  return api;
})();
/* The moment on the page, over the result (R.Rest). */
R.ReplayShow = (() => {
  'use strict';
  const { start, cast, PACE } = R.Replay, TICK = 100;
  const ART_MS = 4000, OUT_MS = 240;
  function play({ id, root, note = '', done }) {
    R.Replay.live?.stop();
    const round = root && R.Board ? start(id) : null; if (!round) return null;
    const { L, esc } = R.app, D = root.ownerDocument, W = D.defaultView, me = round.me, arena = R.Replay.arena;
    const box = D.createElement('div'); box.className = 'rdw'; box.tabIndex = 0; box.dataset.replayFor = String(id); // (a repaint of the result under it leaves it standing: rivals.js, swapResultMarkup)
    box.setAttribute('role', 'button'); box.setAttribute('aria-label', L('rivals.ui.close'));
    box.innerHTML = '<div class="rdw-board"></div><div class="rdw-shut" aria-hidden="true"></div>' + (note ? '<p class="rdw-note">' + esc(note) + '</p>' : '');
    const host = box.firstChild, back = D.activeElement;
    let art = null, board = null, fx = null, sound = null, raf = 0, last = 0, now = 0, sim = round.m.t, size = '', gone = false;
    let artTimer = 0;
    const source = R.Replay.held, own = R.Replay.live = { stop, box };
    function stop() {
      if (gone) return; gone = true; W.cancelAnimationFrame(raf); W.clearTimeout(late); W.clearTimeout(artTimer); W.removeEventListener('keydown', key, true);
      if (R.Replay.live === own) R.Replay.live = null;
      box.setAttribute('data-out', '');
      W.setTimeout(() => {
        for (const x of [fx, board, sound]) try { x && x.dispose(); } catch (_) { /* it is gone already */ }
        try { art && art.stop(); } catch (_) { /* nothing held */ }
        const focus = box.contains(D.activeElement); box.remove();
        /* (the button it came from can be another one by now, painted again with the result) */
        if (focus) (back?.isConnected && back !== D.body ? back : root.querySelector('[data-m="ridemoment"]') || root.querySelector('[data-result-headline]'))?.focus({ preventScroll: true });
      }, box.isConnected ? OUT_MS : 0);
      /* Only a visible replay of this result can start preparing its film. */
      try { if (R.Replay.held === source && box.isConnected && box.hasAttribute('data-on')) done?.(); } catch (_) { /* the page is elsewhere */ }
    }
    function key(e) {
      if (!box.isConnected) { stop(); return; }
      if (e.key !== 'Escape' && e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Tab') return;
      e.preventDefault(); e.stopPropagation();
      if (e.key === 'Tab') box.focus({ preventScroll: true }); // the overlay is the only control until it closes
      else if (!e.repeat) stop();
    }
    function lay() {
      const w = box.clientWidth, h = box.clientHeight, foot = box.querySelector('.rdw-note'), low = foot ? h - foot.offsetTop : 0, k = [w, h, low].join();
      if (!w || !h || k === size) return !!size;
      size = k;
      /* as wide for its height as a phone's board, in the middle of a wide window */
      const top = Math.round(h * 0.07), bottom = Math.max(low && low + 8, Math.round(h * 0.045)), side = Math.max(0, (w - (h - top - bottom) * 0.75) / 2); // (one's own health numbers stay clear of a phone's home bar, and of the note: on a small board their bars are taller than their place)
      board.layout({ w, h, top, bottom, left: side, right: side });
      return true;
    }
    function frame(at) {
      if (gone) return;
      if (!box.isConnected) { stop(); return; }
      raf = W.requestAnimationFrame(frame);
      if (D.visibilityState === 'hidden' || W.Telegram?.WebApp?.isActive === false) { last = at; return; }
      const m = round.m, dt = Math.min(100, Math.max(0, at - last)) * (round.slow(sim) ? PACE : 1); last = at; now += dt;
      try {
        if (!lay()) return;
        sim += dt / TICK;
        while (!round.over() && m.t + 1 <= sim) round.tick();
        const view = { m, part: Math.max(0, Math.min(0.999, sim - m.t)), log: m.log.splice(0), me };
        for (const e of view.log) { if (fx) fx.take(e, view); if (sound) sound.take(e, view); }
        board.frame(view, now); if (fx) fx.frame(now, view); if (board.present) board.present();
        box.setAttribute('data-on', '');
        if (round.over()) stop();
      } catch (_) { stop(); }
    }
    root.append(box); box.focus({ preventScroll: true });
    box.addEventListener('click', (e) => { e.stopPropagation(); stop(); });
    W.addEventListener('keydown', key, true);
    const late = W.setTimeout(() => { if (!board) stop(); }, ART_MS * 2);
    try { art = R.Art.need({ arena, ...cast(round), demo: true, falls: true }); } catch (_) { stop(); return null; }
    Promise.race([art.ready, new Promise((go) => { artTimer = W.setTimeout(go, ART_MS); })]).then(() => {
      W.clearTimeout(artTimer); W.clearTimeout(late);
      if (!box.isConnected) { stop(); return; }
      if (gone) return;
      board = R.Board.create({ host, model: null, arena, me, demo: true });
      if (R.Fx) try { fx = R.Fx.create({ board, me, popcornLevels: round.popcornLevels }); } catch (_) { fx = null; }
      if (R.Sound) try { sound = R.Sound.create({ audio: globalThis.HypeRivalsAudio, me, replay: true }); const c = cast(round); sound.load(c.cards, '', c.more); } catch (_) { sound = null; }
      last = W.performance.now(); raf = W.requestAnimationFrame(frame);
    }).catch(stop);
    return own;
  }
  return Object.assign(R.Replay, { play });
})();

/* A small MP4 file from encoded pictures and sound, made in the page (film.js; ISO/IEC 14496-12, 14 and 15). Everything is in
   memory, so the head stands before the data, and the two tracks lie beside each other half a second at a time.
     R.Mp4.file({ width, height, video, audio })   answers the parts of the file, for a Blob
       video   { avcC, colour, samples }           samples in the order the encoder gave them (decoding order): { data, at, key }
       audio   { asc, rate, channels, samples }    or null; every sample is `step` frames long
   `at` is a picture's time in microseconds. */
R.Mp4 = (() => {
  'use strict';
  const HZ = 90000, us = (t) => Math.round(t * HZ / 1e6); // the pictures' clock
  const text = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  const u8 = (...v) => Uint8Array.from(v), u16 = (...v) => { const b = new DataView(new ArrayBuffer(v.length * 2)); v.forEach((x, i) => b.setUint16(i * 2, x)); return new Uint8Array(b.buffer); };
  const u32 = (...v) => { const b = new DataView(new ArrayBuffer(v.length * 4)); v.forEach((x, i) => b.setUint32(i * 4, x >>> 0)); return new Uint8Array(b.buffer); };
  const join = (parts) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { out.set(p, at); at += p.length; } return out; };
  const box = (type, ...parts) => { const body = join(parts); return join([u32(body.length + 8), text(type), body]); };
  const full = (type, version, flags, ...parts) => box(type, u32(version << 24 | flags), ...parts);
  const MATRIX = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);
  /* [count, value] of neighbours that are alike */
  const runs = (list) => { const out = []; for (const v of list) { const last = out[out.length - 1]; if (last && last[1] === v) last[0]++; else out.push([1, v]); } return out; };
  const PRIMARIES = { bt709: 1, bt470bg: 5, smpte170m: 6, bt2020: 9 }, TRANSFER = { bt709: 1, smpte170m: 6, 'iec61966-2-1': 13 }, MATRICES = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6, 'bt2020-ncl': 9 };

  function stsdVideo({ avcC, colour }, w, h) {
    const c = colour || {}, known = c.primaries in PRIMARIES && c.matrix in MATRICES;
    const colr = known ? [box('colr', text('nclx'), u16(PRIMARIES[c.primaries], TRANSFER[c.transfer] || 1, MATRICES[c.matrix]), u8(c.fullRange ? 0x80 : 0))] : [];
    return full('stsd', 0, 0, u32(1), box('avc1', u8(0, 0, 0, 0, 0, 0), u16(1), new Uint8Array(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), new Uint8Array(32), u16(24, 0xffff), box('avcC', avcC), ...colr, box('pasp', u32(1, 1))));
  }
  const tag = (id, ...parts) => { const body = join(parts); return join([u8(id, 0x80 | body.length >> 21 & 127, 0x80 | body.length >> 14 & 127, 0x80 | body.length >> 7 & 127, body.length & 127), body]); };
  function stsdAudio({ asc, rate, channels }, bits) {
    const esds = full('esds', 0, 0, tag(3, u16(2), u8(0), tag(4, u8(0x40, 0x15, 0, 0, 0), u32(bits, bits), tag(5, asc)), tag(6, u8(2))));
    return full('stsd', 0, 0, u32(1), box('mp4a', u8(0, 0, 0, 0, 0, 0), u16(1), u32(0, 0), u16(channels, 16, 0, 0), u32(rate * 0x10000), esds));
  }
  /* t: { id, hz, length (in hz), kind, head (its media header), stsd, times, shifts, keys, sizes, w, h, skip }, chunks: [{ at, n }] */
  function trak(t, chunks, seconds) {
    const stsc = runs(chunks.map((c) => c.n)).reduce((out, [n, size]) => { out.rows.push(u32(out.at, size, 1)); out.at += n; return out; }, { at: 1, rows: [] }).rows;
    const tables = [
      t.stsd, full('stts', 0, 0, u32(runs(t.times).length), ...runs(t.times).map((r) => u32(...r))),
      ...(t.shifts && t.shifts.some((x) => x) ? [full('ctts', 0, 0, u32(runs(t.shifts).length), ...runs(t.shifts).map((r) => u32(...r)))] : []),
      ...(t.keys ? [full('stss', 0, 0, u32(t.keys.length, ...t.keys))] : []),
      full('stsc', 0, 0, u32(stsc.length), ...stsc), full('stsz', 0, 0, u32(0, t.sizes.length, ...t.sizes)), full('stco', 0, 0, u32(chunks.length, ...chunks.map((c) => c.at)))
    ];
    return box('trak',
      full('tkhd', 0, 3, u32(0, 0, t.id, 0, Math.round(seconds * 1000), 0, 0), u16(0, 0, t.w ? 0 : 0x100, 0), MATRIX, u32((t.w || 0) * 0x10000, (t.h || 0) * 0x10000)),
      ...(t.skip ? [box('edts', full('elst', 0, 0, u32(1, Math.round(seconds * 1000), t.skip, 0x10000)))] : []),
      box('mdia', full('mdhd', 0, 0, u32(0, 0, t.hz, t.length), u16(0x55c4, 0)), full('hdlr', 0, 0, u32(0), text(t.kind), u32(0, 0, 0), u8(0)),
        box('minf', t.head, box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1))), box('stbl', ...tables))));
  }

  function file({ width, height, video, audio, ends }) {
    const list = video.samples, n = list.length, times = list.map((s) => us(s.at)).sort((a, b) => a - b), end = us(ends);
    /* what is decoded when: at even steps, in the order it comes; shown later by what a reordering encoder needs (none of ours does so far) */
    const steps = times.map((t, i) => (i + 1 < n ? times[i + 1] : end) - t), lag = Math.max(0, ...list.map((s, i) => times[i] - us(s.at))), seconds = end / HZ;
    const tracks = [{ id: 1, hz: HZ, length: end, kind: 'vide', head: full('vmhd', 0, 1, u16(0, 0, 0, 0)), stsd: stsdVideo(video, width, height), times: steps, shifts: list.map((s, i) => us(s.at) - times[i] + lag), keys: list.map((s, i) => (s.key ? i + 1 : 0)).filter(Boolean), sizes: list.map((s) => s.data.length), w: width, h: height, skip: lag, data: list.map((s) => s.data), when: times.map((t) => t / HZ) }];
    if (audio && audio.samples.length) {
      const total = audio.samples.reduce((x, s) => x + s.length, 0);
      tracks.push({ id: 2, hz: audio.rate, length: audio.samples.length * audio.step, kind: 'soun', head: full('smhd', 0, 0, u32(0)), stsd: stsdAudio(audio, Math.round(total * 8 / seconds)), times: audio.samples.map(() => audio.step), sizes: audio.samples.map((s) => s.length), data: audio.samples, when: audio.samples.map((_, i) => i * audio.step / audio.rate) });
    }
    /* the chunks: half a second of pictures, then the sound to them */
    const order = []; for (let s = 0; s < seconds + 1; s += 0.5) for (const t of tracks) { const from = t.when.findIndex((w) => w >= s), a = from < 0 ? t.when.length : from, next = t.when.findIndex((w) => w >= s + 0.5), b = next < 0 ? t.when.length : next; if (b > a) order.push({ t, a, b }); }
    const head = (at) => { // (twice: how long it is does not depend on where the data begins)
      const places = new Map(tracks.map((t) => [t, []])); let place = at;
      for (const { t, a, b } of order) { places.get(t).push({ at: place, n: b - a }); for (let i = a; i < b; i++) place += t.sizes[i]; }
      return { end: place, bytes: box('moov', full('mvhd', 0, 0, u32(0, 0, 1000, Math.round(seconds * 1000), 0x10000), u16(0x100, 0), u32(0, 0), MATRIX, new Uint8Array(24), u32(tracks.length + 1)), ...tracks.map((t) => trak(t, places.get(t), t.length / t.hz))) };
    };
    const ftyp = box('ftyp', text('isom'), u32(0x200), text('isomiso2avc1mp41')), start = ftyp.length + head(0).bytes.length + 8, moov = head(start);
    return [ftyp, moov.bytes, u32(moov.end - start + 8), text('mdat'), ...order.flatMap(({ t, a, b }) => t.data.slice(a, b))];
  }
  return { file };
})();

/* The deciding moment as a video a player shares (owner, 31 Dec 2026: "the share button should supply video"). The same seconds as
   "Watch the moment" (replay.js, start), on the real board, with the two names, faces and the score over it and the name of the
   game under it, and then the picture of the result (rivals.js, resultSharePicture) for two seconds. 720 x 1280, 30 pictures a
   second, H.264, with the match's own sounds and music where the phone can write them (AAC; an iPhone before iOS 26 cannot, and
   its video is silent).
   It is not recorded, it is drawn: picture by picture on a clock of its own, so a slow phone makes the same video as a strong
   one, only later. A phone that needs too long for a picture leaves every other one out.
     NAME               the name of its file
     can()              whether this page can make one at all, asked before anything is promised
     make({ id, began, facts, art, tools, picture, live, told })   -> a File, or null when there is none to be had (the caller has the picture)
        facts, art, tools   as R.Result.sharePaint has them; picture  a canvas, an image or a bitmap for the end
        began               time the result started preparing the film, including its end picture
        live()              false as soon as nobody waits for it any more
        told(part)          how far it is, 0 to 1 */
R.Film = (() => {
  'use strict';
  const NAME = 'hype-rivals-moment.mp4', W = 720, H = 1280, SCALE = 2, FPS = 30, STEP = 1000 / FPS, TICK = 100;
  const CARD_MS = 2000, POP_MS = 300;                    // the picture of the result at the end, and how long it takes to come
  const LONGEST = 25000, SLOW = 70, WAIT = 4000;         // ms: what the whole of it may take, a picture that takes too long, the pictures and sounds it needs
  const CODECS = ['avc1.64001f', 'avc1.4d001f', 'avc1.42001f'], BITS = 3.4e6, AAC = 'mp4a.40.2', RATE = 48000, SOUND_BITS = 128000, MUSIC = 0.95;
  const TOP = 92, FOOT = 50;                             // CSS px over and under the board
  const NIGHT = '#190a33', INK = { you: '#8ae2ff', rival: '#ffa3ab' };
  const pause = (ms = 0) => new Promise((go) => setTimeout(go, ms));
  /* (`kept`: the film's own list. A canvas of the film's size holds 3.7 MB until the collector comes by, and there are five: make() gives them back by hand at its end) */
  const canvas = (w, h, kept) => { const c = document.createElement('canvas'); c.width = w; c.height = h; kept.push(c); return c; };

  const can = () => typeof VideoEncoder === 'function' && typeof VideoFrame === 'function' && typeof VideoEncoder.isConfigSupported === 'function' && !!R.Mp4 && !!R.Board;
  async function videoSetup() {
    for (const codec of CODECS) {
      const o = { codec, width: W, height: H, bitrate: BITS, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
      try { if ((await VideoEncoder.isConfigSupported(o)).supported) return o; } catch (_) { /* the next one */ }
    }
    return null;
  }
  async function soundSetup() {
    if (typeof AudioEncoder !== 'function' || typeof AudioData !== 'function' || typeof OfflineAudioContext !== 'function') return null;
    const o = { codec: AAC, sampleRate: RATE, numberOfChannels: 2, bitrate: SOUND_BITS };
    try { return (await AudioEncoder.isConfigSupported(o)).supported ? o : null; } catch (_) { return null; }
  }

  /* ---- the sound: the match's own (R.Sound), on a graph that is worked out instead of played. Its clock is the film's */
  function room(clock) {
    const real = globalThis.HypeRivalsAudio?.rideSound?.(() => {}); if (!real) return null;
    const c = new OfflineAudioContext(2, RATE * 16, RATE), out = c.createDynamicsCompressor(), sfx = c.createGain(), music = c.createGain(), on = [];
    out.threshold.value = -8; out.ratio.value = 6; sfx.gain.value = 0.85; music.gain.value = MUSIC; sfx.connect(out); music.connect(out); out.connect(c.destination);
    const context = { get currentTime() { return clock() / 1000; }, createBufferSource: () => c.createBufferSource(), createGain: () => c.createGain(), createStereoPanner: c.createStereoPanner ? () => c.createStereoPanner() : undefined, decodeAudioData: (b) => c.decodeAudioData(b) };
    const desk = {
      graph: () => ({ context, sfx, ui: sfx, music }), settings: () => ({ sound: true, music: false, voice: false }), role: real.role, locale: real.locale, haptic() {}, decibels: real.decibels, read: real.read, cue: real.cue, endMatch() {}, close() {},
      hold(voice) { on.push([voice, clock() + voice.source.buffer.duration / voice.source.playbackRate.value * 1000]); }, release() {}
    };
    /* the match's theme under it, from where it stood in the match, with the drums of the last minutes */
    async function theme(second, seconds) {
      const T = R.Sound.TAPE; if (!T) return;
      const ext = real.role(), nth = ext === 'mp3' ? 1 : 0, load = async (name, pair) => { const b = await real.read(`/audio/rivals/rides/music/${name}.${pair[nth]}.${ext}`); return b ? c.decodeAudioData(b) : null; };
      const first = Math.floor(second / T.piece), [a, b, drums] = await Promise.all([...[first, first + 1].map((n) => load(`theme_${String(n % T.pieces.length + 1).padStart(2, '0')}`, T.pieces[n % T.pieces.length])), load(T.layers[0][0], T.layers[0][2])]);
      const lay = (buffer, at, v) => { if (!buffer) return; const s = c.createBufferSource(), g = c.createGain(), late = buffer.duration - T.piece - 2 * T.margin > 0.015 ? 1105 / 48000 : 0; s.buffer = buffer; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + 0.02); g.gain.setValueAtTime(v, at + T.piece - 0.01); g.gain.linearRampToValueAtTime(0, at + T.piece + 0.01); s.connect(g); g.connect(music); s.start(at, T.margin + late); s.stop(at + T.piece + 0.05); };
      [a, b].forEach((x, i) => { lay(x, i * T.piece, 1); lay(drums, i * T.piece, T.layers[0][1]); });
      music.gain.setValueAtTime(MUSIC, Math.max(0, seconds - 1.1)); music.gain.linearRampToValueAtTime(0, seconds - 0.05);
    }
    return {
      desk, theme, close: () => real.close(),
      /* what has rung out makes room for others (R.Sound counts them) */
      tick() { const t = clock(); for (let i = on.length; i--;) if (on[i][1] < t) { on[i][0].ended = true; on.splice(i, 1); } },
      dip(at) { music.gain.setTargetAtTime(MUSIC * 0.32, at, 0.05); music.gain.setTargetAtTime(MUSIC, at + 0.9, 0.25); },
      render: () => c.startRendering()
    };
  }
  /* the graph's answer as AAC: { asc, rate, channels, step, samples } */
  async function aac(buffer, seconds, setup, within) {
    const samples = []; let asc = null, fault = null;
    const e = new AudioEncoder({ output(chunk, meta) { const d = new Uint8Array(chunk.byteLength); chunk.copyTo(d); samples.push(d); if (!asc && meta?.decoderConfig?.description) asc = bytes(meta.decoderConfig.description); }, error(x) { fault = x; } });
    try {
      e.configure(setup);
      const n = Math.min(buffer.length, Math.floor(seconds * RATE)), l = buffer.getChannelData(0), r = buffer.getChannelData(buffer.numberOfChannels > 1 ? 1 : 0), SIZE = 4800;
      for (let at = 0; at < n && !fault; at += SIZE) {
        const k = Math.min(SIZE, n - at), data = new Float32Array(k * 2); data.set(l.subarray(at, at + k), 0); data.set(r.subarray(at, at + k), k);
        const d = new AudioData({ format: 'f32-planar', sampleRate: RATE, numberOfFrames: k, numberOfChannels: 2, timestamp: Math.round(at / RATE * 1e6), data });
        try { e.encode(d); } finally { d.close(); }
      }
      await within(e.flush());
    } finally { try { e.close(); } catch (_) { /* closed by its fault */ } }
    return fault || !asc || !samples.length ? null : { asc, rate: RATE, channels: 2, step: 1024, samples };
  }
  const bytes = (b) => (ArrayBuffer.isView(b) ? new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) : new Uint8Array(b.slice(0)));

  /* ---- what stands over and under the board */
  function dress(facts, art, tools, kept) {
    const { HEAD, BODY, round, fit, centered, brand } = tools, left = facts.rtl ? 'rival' : 'you', sheet = canvas(W, H, kept), c = sheet.getContext('2d');
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const top = c.createLinearGradient(0, 0, 0, 200); top.addColorStop(0, 'rgba(25,10,51,.96)'); top.addColorStop(0.72, 'rgba(25,10,51,.8)'); top.addColorStop(1, 'rgba(25,10,51,0)'); c.fillStyle = top; c.fillRect(0, 0, W, 200);
    const foot = c.createLinearGradient(0, H - 116, 0, H); foot.addColorStop(0, 'rgba(25,10,51,0)'); foot.addColorStop(0.3, 'rgba(25,10,51,.86)'); foot.addColorStop(1, 'rgba(25,10,51,.96)'); c.fillStyle = foot; c.fillRect(0, H - 116, W, 116);
    for (const side of ['you', 'rival']) {
      const seat = facts[side], at = side === left ? 1 : -1, x = at > 0 ? 70 : W - 70, y = 66, r = 42, face = side === 'you' ? art.youFace : art.rivalFace;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = side === 'you' ? '#2fbf8c' : '#d8305f'; c.fill();
      if (face) { c.save(); c.clip(); const s = Math.max(2 * r / face.naturalWidth, 2 * r / face.naturalHeight), w = face.naturalWidth * s, h = face.naturalHeight * s; c.drawImage(face, x - w / 2, y - h / 2, w, h); c.restore(); }
      else { c.fillStyle = '#06121a'; c.font = '800 34px ' + HEAD; centered(c, seat.initials, x, y); }
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.lineWidth = 5; c.strokeStyle = INK[side]; c.stroke();
      c.save(); c.fillStyle = '#fff'; c.shadowColor = '#190a33'; c.shadowBlur = 6; c.shadowOffsetY = 2; c.direction = /^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(seat.name) ? 'rtl' : 'ltr'; // (a name reads its own way)
      c.fillText(fit(c, seat.name, 236, 800, 30, 20, HEAD), at > 0 ? 144 : W - 144, 150); c.restore(); // (both on one line, whatever letters they have)
    }
    c.save(); c.fillStyle = '#d9ccff'; c.direction = facts.rtl ? 'rtl' : 'ltr'; centered(c, fit(c, facts.ovationsLabel, 200, 800, 21, 14, BODY), W / 2, 122); c.restore();
    round(c, W / 2 - 104, 24, 208, 78, 39); c.fillStyle = '#241552'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#ffd67c'; c.stroke();
    c.save(); c.translate(W / 2 - 540 * 0.6, H - 80); c.scale(0.6, 0.6); brand(c, facts, art, 0); c.restore();
    /* the score: a number that has just changed stands out for a moment */
    function score(to, now, tents, at) {
      to.save(); to.textAlign = 'center'; to.textBaseline = 'alphabetic'; to.direction = 'ltr';
      ['you', 'rival'].forEach((side, i) => {
        const k = 1 + 0.55 * Math.max(0, 1 - (now - at[i]) / 420); to.save(); to.translate(W / 2 + (side === left ? -54 : 54), 63); to.scale(k, k); to.fillStyle = INK[side]; to.font = '800 58px ' + HEAD;
        to.shadowColor = '#0b0420'; to.shadowBlur = 8; centered(to, R.app.fmt(tents[i]), 0, 0); to.restore();
      });
      round(to, W / 2 - 14, 59, 28, 8, 4); to.fillStyle = '#d9ccff'; to.fill(); to.restore();
    }
    return { sheet, score };
  }
  /* the end: the picture of the result as it is shared, on a blur of itself */
  function ending(picture, round, kept) {
    const w = picture.width || picture.naturalWidth, h = picture.height || picture.naturalHeight, small = canvas(9, 16, kept), s = small.getContext('2d'), back = canvas(W, H, kept), c = back.getContext('2d'), wide = W - 44, high = Math.round(wide * h / w), card = canvas(wide, high, kept), k = card.getContext('2d');
    round(k, 0, 0, wide, high, 44); k.save(); k.clip(); k.imageSmoothingQuality = 'high'; k.drawImage(picture, 0, 0, wide, high); k.restore(); round(k, 2, 2, wide - 4, high - 4, 42); k.lineWidth = 4; k.strokeStyle = 'rgba(255,214,124,.8)'; k.stroke();
    s.imageSmoothingQuality = 'high'; const crop = h * 9 / 16; s.drawImage(picture, (w - crop) / 2, 0, crop, h, 0, 0, 9, 16);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(small, 0.5, 0.5, 8, 15, 0, 0, W, H); c.fillStyle = 'rgba(25,10,51,.34)'; c.fillRect(0, 0, W, H);
    return (to, ms) => {
      const p = Math.min(1, ms / POP_MS), k = 1 + 0.12 * Math.pow(1 - p, 3), a = Math.min(1, ms / 130);
      to.save(); to.globalAlpha = a; to.drawImage(back, 0, 0); to.translate(W / 2, H / 2); to.scale(k, k); to.drawImage(card, -wide / 2, -high / 2); to.restore();
    };
  }

  async function make({ id, began = performance.now(), facts, art, tools, picture, live = () => true, told = () => {} }) {
    const left = () => LONGEST - (performance.now() - began), late = () => left() <= 0 || !live();
    if (!can() || late()) return null;
    const round = R.Replay.start(id); if (!round) return null;
    /* Codec queries and flushes need not answer. Keep the same deadline while waiting for each
       one, and release the board, frames and encoders promptly if the player leaves. */
    async function within(work) {
      let timer;
      const expired = new Promise((_, reject) => {
        function check() {
          if (late()) reject(new Error('film cancelled'));
          else timer = setTimeout(check, Math.min(250, left()));
        }
        check();
      });
      try { return await Promise.race([work, expired]); } finally { clearTimeout(timer); }
    }
    const { m, me } = round, cast = R.Replay.cast(round), arena = R.Replay.arena, host = document.createElement('div'), kept = [];
    let held = null, board = null, fx = null, sound = null, hall = null, video = null, now = 0, fault = null;
    host.style.cssText = 'position:relative;width:360px;height:640px';
    try {
      const [setup, voice] = await within(Promise.all([videoSetup(), soundSetup()])); if (!setup || late()) return null;
      const from = m.t, first = from / 10, ends = (() => { let t = from, ms = 0; for (; t < round.moment.fell; t++) ms += TICK / (round.slow(t) ? R.Replay.PACE : 1); return ms + R.Replay.AFTER * TICK + CARD_MS; })();
      if (voice) try { hall = room(() => now); } catch (_) { hall = null; }
      const ids = [...new Set([...cast.cards, ...cast.more])];
      if (hall) { sound = R.Sound.create({ audio: { rideSound: () => hall.desk }, me, replay: 'film', clock: () => now }); sound.pace(6); sound.load(ids); }
      held = R.Art.need({ arena, ...cast, demo: true, falls: true });
      const ready = [held.ready, hall && hall.theme(first, ends / 1000).catch(() => {}), (async () => { while (sound && sound.state().waiting && !late()) await pause(40); })()];
      await within(Promise.race([Promise.all(ready), pause(WAIT)])); if (late()) return null;

      board = R.Board.create({ host, model: null, arena, me, demo: true, density: SCALE });
      fx = R.Fx ? R.Fx.create({ board, me, popcornLevels: round.popcornLevels }) : null;
      board.layout({ w: W / SCALE, h: H / SCALE, top: TOP, bottom: FOOT, left: 0, right: 0 });
      const boardsAt = performance.now();
      do { board.frame({ m, part: 0, log: [], me }, now); await pause(25); } while (!board.whole && performance.now() - boardsAt < WAIT && !late()); // (the park, the tents and everybody who stands there)

      if (!board.whole || late()) return null;
      const glass = canvas(W, H, kept), g = glass.getContext('2d', { alpha: false }), over = dress(facts, art, tools, kept), last = picture ? ending(picture, tools.round, kept) : null, samples = [];
      let avcC = null, colour = null;
      video = new VideoEncoder({
        output(chunk, meta) { const data = new Uint8Array(chunk.byteLength); chunk.copyTo(data); samples.push({ data, at: chunk.timestamp, key: chunk.type === 'key' }); const c = meta && meta.decoderConfig; if (c && c.description && !avcC) { avcC = bytes(c.description); colour = c.colorSpace && c.colorSpace.toJSON ? c.colorSpace.toJSON() : c.colorSpace; } },
        error(x) { fault = x; }
      });
      video.configure(setup);
      let n = 0, spent = 0, stride = 1;
      const send = async (step) => {
        const f = new VideoFrame(glass, { timestamp: Math.round(now * 1000), duration: Math.round(step * 1000) });
        try { video.encode(f, { keyFrame: n % 60 === 0 }); } finally { f.close(); }
        n++;
        do await pause(); while (video.encodeQueueSize > 4 && !fault && !late());
        if (!late()) told(Math.min(0.98, now / ends));
      };
      let sim = m.t, step = STEP, pop = 0; const tents = [m.score[me], m.score[1 - me]], since = [-1e9, -1e9];
      while (!round.over() && !fault) {
        if (late()) return null;
        const t0 = performance.now(); step = STEP * stride;
        sim += step * (round.slow(sim) ? R.Replay.PACE : 1) / TICK;
        while (!round.over() && m.t + 1 <= sim) round.tick();
        const view = { m, part: Math.max(0, Math.min(0.999, sim - m.t)), log: m.log.splice(0), me };
        for (const e of view.log) { if (fx) fx.take(e, view); if (sound) sound.take(e, view); if (hall && e.k === 'close') hall.dip(now / 1000); }
        board.frame(view, now); if (fx) fx.frame(now, view);
        [m.score[me], m.score[1 - me]].forEach((x, i) => { if (x !== tents[i]) { tents[i] = x; since[i] = now; } });
        g.fillStyle = NIGHT; g.fillRect(0, 0, W, H);
        for (const c of host.children) if (c.width && c.height) g.drawImage(c, 0, 0, W, H);
        g.drawImage(over.sheet, 0, 0); over.score(g, now, tents, since);
        if (hall) hall.tick();
        await send(step); now += step;
        if (++pop > 5) { spent = spent * 0.8 + (performance.now() - t0) * 0.2; if (pop > 12 && spent > SLOW) stride = 2; }
      }
      const still = canvas(W, H, kept), at = now; still.getContext('2d').drawImage(glass, 0, 0);
      if (sound) sound.end(facts.outcome === 'win' ? 'win' : facts.outcome === 'loss' ? 'lose' : 'tie');
      if (last) for (; now < at + CARD_MS - 1 && !fault; now += step) { if (late()) return null; step = STEP * (now - at > POP_MS ? 2 : 1); g.globalAlpha = 1; g.drawImage(still, 0, 0); last(g, now - at); await send(step); }
      await within(video.flush()); if (fault || !avcC || late()) return null;
      const seconds = now / 1000, track = hall ? await within(hall.render()).then((b) => late() ? null : aac(b, seconds, voice, within)).catch(() => null) : null;
      if (late()) return null;
      told(1);
      return new File(R.Mp4.file({ width: W, height: H, video: { avcC, colour, samples }, audio: track, ends: Math.round(now * 1000) }), NAME, { type: 'video/mp4' });
    } catch (_) { return null; } finally {
      try { if (video && video.state !== 'closed') video.close(); } catch (_) { /* its fault closed it */ }
      for (const x of [fx, board, sound]) try { x && x.dispose(); } catch (_) { /* it is gone already */ }
      try { hall && hall.close(); } catch (_) { /* the page's sound is gone */ }
      try { held && held.stop(); } catch (_) { /* nothing held */ }
      for (const c of kept) c.width = c.height = 0;
    }
  }
  return { can, make, NAME };
})();

/* The rules of the ride match in pictures, for How to play and for the card a player reads while a rival is searched for.
   Three are the board's own on a small stage: a tent at each end of every stage; a fighter paints whoever is in front, and the
   tent when nobody is; two stages won. The others are moments of the board itself (tools/match-renderer/rides/rules.mjs takes
   them, tools/art/ride_match_rules.py writes their files and ART): a fighter paints a rival, a Trick, a fighter before its tent. They say nothing by themselves: their words stand beside them
   (rulePictureHtml and SCREENS.howto in rivals.js).
     picture(what, size)   the html of picture 0, 1 or 2, or of 'drop', 'front', 'trick' or 'win';
                           size: 'panel' and 'card' (How to play) or 'tip' (the search card) */
R.Rules = (() => {
  'use strict';
  /* A stage from the rival's end to your own. tents: the health of the two, 0 to 1 (one alone: the picture ends before your
     own); a fighter and where its feet stand, in hundredths of the stage's height; hit: where your paint lands; won: yours */
  const TENTS = { tents: [1, 1] }, WON = { won: true };
  const PICTURES = [
    [TENTS, TENTS, TENTS],
    [{ tents: [1], foe: 60, own: 97, hit: 53 }, { tents: [0.4], own: 88, hit: 14 }],
    [WON, TENTS, WON],
  ];
  const ART = { drop: 'ae1f05f2a8122ef2', front: '05981a4d8980e02f', trick: '301a744ebfea5cdd' };
  /* a small picture of the park (R.PARK.stills) */
  const still = (name) => { const [v, w, h] = R.PARK.stills[name]; return { src: '/img/rivals/park/rides/stills/' + name + '.webp?v=' + v, w, h }; };
  const img = (name, cls, more) => { const s = still(name); return '<img class="' + cls + '"' + (more || '') + ' alt="" draggable="false" decoding="async" width="' + s.w + '" height="' + s.h + '" src="' + s.src + '">'; };
  const at = (y) => ' style="top:' + y + '%"';
  const tent = (health, i) => img(i ? 'tent-blue' : health < 0.7 ? 'tent-red-half' : 'tent-red', 'rdr-tent', ' data-side="' + (i ? 'you' : 'rival') + '"')
    + '<i class="rdr-bar" data-side="' + (i ? 'you' : 'rival') + '"><b style="inline-size:' + Math.round(health * 100) + '%"></b></i>';
  const stage = (s) => '<span class="rdr-st">' + img('stage', 'rdr-floor')
    + (s.won ? img('long-blue', 'rdr-long') : s.tents.map(tent).join('') + (s.foe ? img('who-rival', 'rdr-who', at(s.foe)) : '') + (s.own ? img('who-own', 'rdr-who', at(s.own)) : '') + (s.hit ? img('splat-blue', 'rdr-hit', at(s.hit)) : ''))
    + '</span>';
  function picture(what, size) {
    const stages = PICTURES[what === 'win' ? 2 : what];
    if (!stages && !ART[what]) return '';
    const open = '<span class="rp rdr rp-' + (size === 'panel' || size === 'card' ? size : 'tip') + '" dir="ltr" aria-hidden="true" data-rule-picture="' + what + '"';
    if (!stages) return open + ' data-painted><img alt="" draggable="false" decoding="async" width="480" height="360" src="/img/rivals/park/rides/rules/' + what + '.webp?v=' + ART[what] + '"></span>';
    return open + ' data-n="' + stages.length + '">' + stages.map(stage).join('') + '</span>';
  }
  return { picture, still, img };
})();

/* The story of the two painters in every language (story.js). Written by tools/build_rivals_rides_texts.mjs; edit
   RichDog/Rivals/Content/Definitions/LocalizationRides. */
R.StoryWords = Object.freeze({
  "en": {"blue":"Blue!","goal_1":"Paint two rival tents to win.","goal_2":"The winner picks the park's color!","know":"I know how to play","open_1":"The park opens tomorrow!","open_2":"Two circuses offered to paint it.","pick_1":"Bruno picked blue. Rocket picked red.","pick_2":"So they started a paint fight!","red":"Red!","title":"Paint the Park"},
  "ru": {"blue":"Синий!","goal_1":"Раскрасьте два шатра соперника и победите.","goal_2":"Победитель выберет цвет парка!","know":"Я знаю, как играть","open_1":"Парк открывается завтра!","open_2":"Раскрасить его вызвались два цирка.","pick_1":"Бруно выбрал синий. Кролик выбрал красный.","pick_2":"И начался бой красками!","red":"Красный!","title":"Раскрась парк"},
  "zh": {"blue":"蓝色！","goal_1":"涂满对手的两个帐篷就能赢。","goal_2":"赢家来选乐园的颜色！","know":"我知道怎么玩","open_1":"乐园明天就要开门了！","open_2":"两个马戏团都想来涂色。","pick_1":"布鲁诺选蓝色。火箭兔选红色。","pick_2":"于是颜料大战开始了！","red":"红色！","title":"彩绘乐园"},
  "ar": {"blue":"أزرق!","goal_1":"لوّن خيمتين لمنافسك لتفوز.","goal_2":"الفائز يختار لون المنتزه!","know":"أعرف كيف ألعب","open_1":"المنتزه يفتح أبوابه غدًا!","open_2":"سيركان يريدان تلوينه.","pick_1":"اختار برونو الأزرق. واختار الأرنب الأحمر.","pick_2":"وهكذا بدأت معركة الألوان!","red":"أحمر!","title":"لوّن المنتزه"},
  "de": {"blue":"Blau!","goal_1":"Bemale zwei Zelte des Rivalen und gewinne.","goal_2":"Der Sieger wählt die Farbe des Parks!","know":"Ich weiß, wie es geht","open_1":"Morgen öffnet der Park!","open_2":"Zwei Zirkusse wollen ihn bemalen.","pick_1":"Bruno will Blau. Der Hase will Rot.","pick_2":"Und schon fliegt die Farbe!","red":"Rot!","title":"Bemal den Park"},
  "fr": {"blue":"Bleu !","goal_1":"Peins deux tentes rivales pour gagner.","goal_2":"Le gagnant choisit la couleur du parc !","know":"Je sais jouer","open_1":"Le parc ouvre demain !","open_2":"Deux cirques veulent le peindre.","pick_1":"Bruno choisit le bleu. Le lapin, le rouge.","pick_2":"Et la bataille de peinture commence !","red":"Rouge !","title":"Peins le parc"},
  "es": {"blue":"¡Azul!","goal_1":"Pinta dos carpas rivales para ganar.","goal_2":"¡Quien gane elige el color del parque!","know":"Ya sé jugar","open_1":"¡El parque abre mañana!","open_2":"Dos circos se ofrecieron a pintarlo.","pick_1":"Bruno eligió azul. El conejo eligió rojo.","pick_2":"¡Y empezó la guerra de pintura!","red":"¡Rojo!","title":"Pinta el parque"},
  "it": {"blue":"Blu!","goal_1":"Dipingi due tendoni rivali per vincere.","goal_2":"Chi vince sceglie il colore del parco!","know":"So già giocare","open_1":"Il parco apre domani!","open_2":"Due circhi vogliono dipingerlo.","pick_1":"Bruno sceglie il blu. Il coniglio, il rosso.","pick_2":"E inizia la battaglia di vernice!","red":"Rosso!","title":"Dipingi il parco"},
  "tr": {"blue":"Mavi!","goal_1":"Kazanmak için iki rakip çadırı boya.","goal_2":"Parkın rengini kazanan seçer!","know":"Nasıl oynandığını biliyorum","open_1":"Park yarın açılıyor!","open_2":"İki sirk onu boyamak istiyor.","pick_1":"Bruno maviyi seçti. Tavşan kırmızıyı seçti.","pick_2":"Ve boya savaşı başladı!","red":"Kırmızı!","title":"Parkı Boya"},
  "pt": {"blue":"Azul!","goal_1":"Pinte duas tendas rivais para vencer.","goal_2":"Quem vencer escolhe a cor do parque!","know":"Já sei jogar","open_1":"O parque abre amanhã!","open_2":"Dois circos se ofereceram para pintá-lo.","pick_1":"Bruno escolheu azul. O coelho, vermelho.","pick_2":"E começou a guerra de tinta!","red":"Vermelho!","title":"Pinte o parque"},
  "vi": {"blue":"Xanh!","goal_1":"Sơn hai lều của đối thủ để thắng.","goal_2":"Người thắng chọn màu cho công viên!","know":"Tôi biết cách chơi","open_1":"Ngày mai công viên mở cửa!","open_2":"Hai rạp xiếc muốn sơn công viên.","pick_1":"Bruno chọn xanh. Thỏ chọn đỏ.","pick_2":"Thế là trận chiến sơn bắt đầu!","red":"Đỏ!","title":"Sơn Công Viên"},
  "id": {"blue":"Biru!","goal_1":"Cat dua tenda rival untuk menang.","goal_2":"Pemenang memilih warna taman!","know":"Saya sudah tahu caranya","open_1":"Taman dibuka besok!","open_2":"Dua sirkus ingin mengecatnya.","pick_1":"Bruno memilih biru. Kelinci memilih merah.","pick_2":"Lalu perang cat pun dimulai!","red":"Merah!","title":"Cat Tamannya"},
  "ms": {"blue":"Biru!","goal_1":"Cat dua khemah pesaing untuk menang.","goal_2":"Pemenang memilih warna taman!","know":"Saya tahu cara bermain","open_1":"Taman dibuka esok!","open_2":"Dua sarkas mahu mengecatnya.","pick_1":"Bruno memilih biru. Arnab memilih merah.","pick_2":"Lalu bermulalah perang cat!","red":"Merah!","title":"Cat Taman"},
  "tl": {"blue":"Asul!","goal_1":"Pinturahan ang dalawang tolda ng karibal para manalo.","goal_2":"Ang panalo ang pipili ng kulay ng parke!","know":"Alam ko na kung paano maglaro","open_1":"Bukas na ang bukas ng parke!","open_2":"Dalawang sirko ang gustong magpintura nito.","pick_1":"Asul ang pinili ni Bruno. Pula ang sa kuneho.","pick_2":"Kaya nagsimula ang labanan ng pintura!","red":"Pula!","title":"Pinturahan ang Parke"},
  "hi": {"blue":"नीला!","goal_1":"जीतने के लिए प्रतिद्वंद्वी के दो तंबू रंगो।","goal_2":"जो जीतेगा, वही पार्क का रंग चुनेगा!","know":"मुझे खेलना आता है","open_1":"पार्क कल खुलेगा!","open_2":"दो सर्कस उसे रंगना चाहते हैं।","pick_1":"ब्रूनो ने नीला चुना। खरगोश ने लाल चुना।","pick_2":"और रंगों की लड़ाई शुरू हो गई!","red":"लाल!","title":"पार्क रंगो"},
  "uk": {"blue":"Синій!","goal_1":"Розфарбуйте два намети суперника й переможіть.","goal_2":"Переможець обере колір парку!","know":"Я знаю, як грати","open_1":"Парк відкривається завтра!","open_2":"Розфарбувати його зголосилися два цирки.","pick_1":"Бруно обрав синій. Кролик обрав червоний.","pick_2":"І почався бій фарбами!","red":"Червоний!","title":"Розфарбуй парк"},
  "fa": {"blue":"آبی!","goal_1":"برای بردن، دو خیمه رقیب را رنگ کن.","goal_2":"برنده رنگ پارک را انتخاب می‌کند!","know":"بازی را بلدم","open_1":"پارک فردا باز می‌شود!","open_2":"دو سیرک می‌خواهند رنگش کنند.","pick_1":"برونو آبی را برداشت. خرگوش قرمز را برداشت.","pick_2":"و جنگ رنگ‌ها شروع شد!","red":"قرمز!","title":"پارک را رنگ کن"},
  "ko": {"blue":"파랑!","goal_1":"상대 텐트 두 개를 칠하면 이겨요.","goal_2":"이긴 쪽이 공원의 색을 골라요!","know":"할 줄 알아요","open_1":"내일 공원이 문을 열어요!","open_2":"서커스 두 팀이 칠하겠다고 나섰어요.","pick_1":"브루노는 파랑. 토끼는 빨강.","pick_2":"그래서 페인트 대결이 시작됐어요!","red":"빨강!","title":"공원을 칠해요"},
  "ja": {"blue":"青！","goal_1":"相手のテントをふたつ塗れば勝ち。","goal_2":"勝ったほうがパークの色を決める！","know":"遊び方は知ってる","open_1":"パークは明日オープン！","open_2":"塗りたいサーカスがふたつ。","pick_1":"ブルーノは青。ラビットは赤。","pick_2":"こうして塗り合いが始まった！","red":"赤！","title":"パークを塗ろう"},
  "pl": {"blue":"Niebieski!","goal_1":"Pomaluj dwa namioty rywala, aby wygrać.","goal_2":"Zwycięzca wybiera kolor parku!","know":"Wiem, jak grać","open_1":"Park otwiera się jutro!","open_2":"Dwa cyrki chcą go pomalować.","pick_1":"Bruno wybrał niebieski. Królik wybrał czerwony.","pick_2":"I tak zaczęła się bitwa na farby!","red":"Czerwony!","title":"Pomaluj park"},
  "nl": {"blue":"Blauw!","goal_1":"Verf twee tenten van je rivaal en win.","goal_2":"De winnaar kiest de kleur van het park!","know":"Ik weet hoe het werkt","open_1":"Het park gaat morgen open!","open_2":"Twee circussen willen het verven.","pick_1":"Bruno koos blauw. Het konijn koos rood.","pick_2":"En toen begon het verfgevecht!","red":"Rood!","title":"Verf het park"},
  "th": {"blue":"น้ำเงิน!","goal_1":"ทาสีเต็นท์คู่แข่งสองหลังเพื่อชนะ","goal_2":"ผู้ชนะได้เลือกสีของสวนสนุก!","know":"ฉันเล่นเป็นแล้ว","open_1":"พรุ่งนี้สวนสนุกจะเปิดแล้ว!","open_2":"ละครสัตว์สองคณะอยากทาสีให้","pick_1":"บรูโนเลือกสีน้ำเงิน กระต่ายเลือกสีแดง","pick_2":"ศึกสาดสีจึงเริ่มขึ้น!","red":"แดง!","title":"ทาสีสวนสนุก"},
  "zh-Hant": {"blue":"藍色！","goal_1":"塗滿對手的兩個帳篷就能贏。","goal_2":"贏家來選樂園的顏色！","know":"我知道怎麼玩","open_1":"樂園明天就要開門了！","open_2":"兩個馬戲團都想來塗色。","pick_1":"布魯諾選藍色。火箭兔選紅色。","pick_2":"於是顏料大戰開始了！","red":"紅色！","title":"彩繪樂園"},
  "sv": {"blue":"Blått!","goal_1":"Måla två av rivalens tält för att vinna.","goal_2":"Vinnaren väljer parkens färg!","know":"Jag kan redan spela","open_1":"Parken öppnar i morgon!","open_2":"Två cirkusar vill måla den.","pick_1":"Bruno valde blått. Kaninen valde rött.","pick_2":"Och så började färgkriget!","red":"Rött!","title":"Måla parken"},
  "nb": {"blue":"Blått!","goal_1":"Mal to av rivalens telt for å vinne.","goal_2":"Vinneren velger fargen på parken!","know":"Jeg kan spillet","open_1":"Parken åpner i morgen!","open_2":"To sirkus vil male den.","pick_1":"Bruno valgte blått. Kaninen valgte rødt.","pick_2":"Og så begynte malingskrigen!","red":"Rødt!","title":"Mal parken"},
  "da": {"blue":"Blå!","goal_1":"Mal to af rivalens telte for at vinde.","goal_2":"Vinderen vælger parkens farve!","know":"Jeg kan spillet","open_1":"Parken åbner i morgen!","open_2":"To cirkusser vil male den.","pick_1":"Bruno valgte blå. Kaninen valgte rød.","pick_2":"Og så begyndte malerkrigen!","red":"Rød!","title":"Mal parken"},
  "he": {"blue":"כחול!","goal_1":"צבעו שני אוהלים של היריב כדי לנצח.","goal_2":"המנצח בוחר את צבע הפארק!","know":"כבר יודעים איך משחקים","open_1":"הפארק נפתח מחר!","open_2":"שני קרקסים רוצים לצבוע אותו.","pick_1":"ברונו בחר בכחול. הארנב בחר באדום.","pick_2":"וכך התחיל קרב הצבעים!","red":"אדום!","title":"צובעים את הפארק"},
  "fi": {"blue":"Sininen!","goal_1":"Voita maalaamalla kaksi vastustajan telttaa.","goal_2":"Voittaja valitsee puiston värin!","know":"Osaan jo pelata","open_1":"Puisto avataan huomenna!","open_2":"Kaksi sirkusta haluaa maalata sen.","pick_1":"Bruno valitsi sinisen. Kani valitsi punaisen.","pick_2":"Ja niin alkoi maalisota!","red":"Punainen!","title":"Maalaa puisto"}
});

/* THE STORY OF THE TWO PAINTERS (the owner's handoff, 2026-12-27): the park opens tomorrow, Bruno picked blue, Rocket picked
   red, and whoever paints two rival tents wins. That goal, the tents and Start are there from its first frame on; round them
   nine seconds that go round, three to a sentence. Two pages are made of it, both by rivals.js:
     - the first page of a new player whose match this is ("the new welcome screen", the owner, 2026-12-27; openWelcomePage),
       with the language, Start and "I've played before" of today's: page({ head, name, foot }), their markup (the
       painting has the game's name in it; where only its middle shows, the name stands over it);
     - for everybody else once a device, right before their first tent match, while it loads behind (RidesStory): page(). Who
       knows the match that was there before is asked to learn this one, page(null, true): Start is the lesson, and
       "I know how to play" under it the match.
   This file has its pictures, its words in every language (there is no account to ask the server's texts with on a first page)
   and its page. Everything that moves is a style's own animation (rivals-rides.css, .rdm-story), so nothing of it runs in
   this script. */
R.Story = (() => {
  'use strict';
  const { L, esc, activeLocale } = R.app;
  const { still } = R.Rules;
  const PICTURES = ['story-park', 'story-bruno', 'story-rocket', 'story-tent-red', 'story-tent-blue'], LATE_MS = 2500, HELD_MS = 10000;
  let coming = null;
  const picture = name => { const im = new Image(); im.decoding = 'async'; im.src = still(name).src; return im.decode().then(() => im); };
  /* Its pictures, decoded before it is shown: about 220 KB. One that fails is asked for again by the next ask. The splash on a
     tent tells nothing by itself, so nobody waits for it.
     They are held here only until the page is there and its styles hold them: 6.6 MB decoded, and the story is told once a
     device, so held for good they lay beside every match. Asked for again, they come from the browser's cache. */
  function ready() {
    if (coming) return coming;
    const mine = coming = Promise.all(PICTURES.map(picture)).then(list => { ready.held = list; setTimeout(letGo, HELD_MS); return true; }, () => { coming = null; return false; });
    picture('splat-blue').then(im => { if (coming === mine) ready.splash = im; }, () => {});
    return coming;
  }
  function letGo() { coming = ready.held = ready.splash = null; }
  /* An engine without container units (Safari 15, Chromium before 105: rivals-engine-floor-css-gaps) reads the size of the page
     and of the room for its picture from here, in the same measures (rivals-rides.css, @supports not (width:1cqw)). */
  const units = (() => { try { return CSS.supports('width', '1cqw'); } catch (_) { return true; } })();
  function measured(node) {
    if (units || typeof ResizeObserver !== 'function') return;
    const art = node.querySelector('.rdm-st-art'), set = (name, px) => node.style.setProperty(name, px + 'px');
    const look = new ResizeObserver(() => {
      if (!node.isConnected) { look.disconnect(); return; }
      const w = node.clientWidth, h = node.clientHeight; if (!w || !h) return;
      set('--cw', w / 100); set('--ch', h / 100);
      node.classList.toggle('rdm-st-short', h <= 620); node.classList.toggle('rdm-st-broad', w / h >= 0.6);
      set('--pu', Math.min(art.clientWidth / 390, art.clientHeight / 380));
    });
    look.observe(node); look.observe(art);
  }
  const at = name => ' style="background-image:url(' + still(name).src + ')"';
  const words = key => { const own = R.StoryWords[activeLocale()]; return own ? own[key] : L('rivals.rides.story.' + key); };
  const say = (key, tag, more) => '<' + tag + (more || '') + ' data-say="' + key + '">' + esc(words(key)) + '</' + tag + '>';
  const tent = turns => '<span class="rdm-st-tent' + (turns ? ' rdm-st-' + turns : '') + '"><i' + at('story-tent-red') + '></i>' + (turns ? '<i class="rdm-st-new"' + at('story-tent-blue') + '></i><i class="rdm-st-splat"' + at('splat-blue') + '></i>' : '') + '</span>';
  /* The page: Start's own work and the wait behind it are rivals.js's (the welcome page's .wl-* pieces). `own`: the pieces of
     the first page of a new player, whose pictures may still be on their way: they come up as they are in. `teach`: the way
     past the lesson, under Start. */
  function page(own, teach) {
    const node = document.createElement('div');
    node.className = 'rdm-story' + (own ? ' rdm-st-own' : teach ? ' rdm-st-teach' : '');
    node.innerHTML = '<div class="rdm-st-page"' + (own ? '' : ' role="dialog" aria-label="' + esc(words('title')) + '"') + '><i class="rdm-st-park" aria-hidden="true"' + at('story-park') + '></i>'
      + (own ? '<div class="scr-head wl-head rdm-st-head">' + own.head + '</div>' + own.name : '')
      + '<div class="rdm-st-art" aria-hidden="true"><div class="rdm-st-set" dir="ltr">'
        + '<i class="rdm-st-cloud rdm-st-b"></i><i class="rdm-st-cloud rdm-st-r"></i>'
        + '<span class="rdm-st-who rdm-st-b"><i class="rdm-st-shade"></i><i class="rdm-st-fig"' + at('story-bruno') + '></i></span>'
        + '<span class="rdm-st-who rdm-st-r"><i class="rdm-st-shade"></i><i class="rdm-st-fig"' + at('story-rocket') + '></i></span>'
        + '<span class="rdm-st-tents">' + tent('one') + tent('two') + tent('') + '</span>'
        + '<i class="rdm-st-shot rdm-st-one"></i><i class="rdm-st-shot rdm-st-two"></i>'
        + say('blue', 'b', ' class="bal rdm-st-says rdm-st-b" dir="auto"') + say('red', 'b', ' class="bal rdm-st-says rdm-st-r" dir="auto"')
      + '</div></div>'
      + '<div class="rdm-st-low">' + say('title', own ? 'h1' : 'h2', ' class="bal rdm-st-title"') + say('goal_1', 'p', ' class="rdm-st-goal"')
        + '<div class="rdm-st-lines">' + [['open_1', 'open_2'], ['pick_1', 'pick_2'], ['goal_2']].map(two => '<p>' + say(two[0], 'b') + (two[1] ? ' ' + say(two[1], 'span') : '') + '</p>').join('')
          + (own ? '<p class="wl-text rdm-st-state" role="status" aria-atomic="true"></p>' : '') + '</div>'
        + '<div class="wl-foot rdm-st-foot"><button type="button" class="btn btn-green wl-start"' + (own ? ' data-act="welcomestart"' : '') + '>' + '<i class="rdm-st-play" aria-hidden="true"></i><span class="wl-start-say">' + esc(L('rivals.ui.onboarding_start')) + '</span></button>'
          + '<div class="wl-load" aria-hidden="true"><div class="wl-bar"><i></i></div><div class="bal wl-pct"></div></div></div>'
        + '<div class="rdm-st-dots" aria-hidden="true"><i></i><i></i><i></i></div>' + (own ? own.foot : teach ? '<button type="button" class="tap wl-played rdm-st-know">' + say('know', 'span') + '</button>' : '')
      + '</div></div>';
    /* (and one that hangs keeps none of the others away: after LATE_MS each comes up as it is in; until then the painting's
       small soft copy, which the styles carry, stands for it) */
    if (own && !ready.held) { node.classList.add('rdm-st-late', 'rdm-st-soft'); const up = () => node.classList.remove('rdm-st-late', 'rdm-st-soft'); ready().then(up, up); setTimeout(up, LATE_MS); }
    measured(node);
    return node;
  }
  /* The same page in the language chosen since: its words change where they stand (rivals.js, awaitLaunchWords). */
  function reword(node) { for (const n of node.querySelectorAll('[data-say]')) n.textContent = words(n.dataset.say); }
  return { ready, page, reword };
})();

return {Rides:R};};})();