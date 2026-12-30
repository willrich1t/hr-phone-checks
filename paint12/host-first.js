(() => { "use strict"; const boot = () => { const R = {}; /* The 52 cards as the ride match plays them. Written by tools/build_rivals_rides_cards.mjs from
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
R.CARDS.rules = {"ride_health":1200};
/* What the same cards do when every card has a job (Packs/rides.v2.json): only what differs. R.cardsOf(2) puts both together. */
R.JOBS = {
rocket_rabbit: {"health_micro":34270000,"attack_micro":3740000,"job":"tent","aim":"tent","effects":[]},
bruno_the_bear: {"health_micro":30830000,"attack_micro":6660000,"job":"first"},
beach_ball_crew: {"health_micro":9300000,"attack_micro":2800000,"job":"crowd"},
piano_llama: {"health_micro":25770000,"attack_micro":7320000,"job":"spray","aim":"all"},
sir_slothington: {"health_micro":88440000,"attack_micro":5630000,"job":"wall","front":1},
balloon_vendor: {"health_micro":38050000,"attack_micro":1910000,"job":"help","effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2000000,"share_bp":6800}]},
water_balloon: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":10810000}]},
popcorn_blast: {"job":"trick","effects":[{"trigger":"trick","op":"cover","target":"own_tent","amount_micro":75000000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":5000000}]},
squeaky_mouse: {"health_micro":6180000,"attack_micro":3310000,"job":"first"},
startle_horn: {"cost":2,"job":"trick","effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":5780000},{"trigger":"trick","op":"turn_round","target":"all_enemies"}]},
pretzel_pigeons: {"health_micro":6030000,"attack_micro":1120000,"job":"crowd"},
ferret_duo: {"health_micro":7160000,"attack_micro":3470000,"job":"crowd"},
confetti_kid: {"health_micro":34700000,"attack_micro":5500000,"job":"long","aim":"last","effects":[]},
spotlight_flick: {"job":"trick","effects":[{"trigger":"trick","op":"startle","target":"front_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":7590000}]},
mailman_sprint: {"health_micro":75610000,"attack_micro":3890000,"job":"tent","aim":"tent","effects":[]},
shove: {"cost":3,"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":9220000},{"trigger":"trick","op":"push","target":"front_act"}]},
snowball_toss: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":3850000}]},
drumline_ducks: {"health_micro":13250000,"attack_micro":2400000,"job":"crowd"},
encore_flowers: {"job":"trick","effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":13300000}]},
cannonball_coyote: {"health_micro":18810000,"attack_micro":8400000,"job":"long","aim":"last","effects":[]},
strongman_otter: {"health_micro":42160000,"attack_micro":6620000,"job":"wall","front":1,"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":11540000}]},
big_splash: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":9310000}]},
drumroll_dog: {"health_micro":33580000,"attack_micro":3340000,"job":"spray","aim":"all","effects":[]},
freeze_pop: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":16970000}]},
hype_hamster: {"health_micro":36150000,"attack_micro":3410000,"job":"first","effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":710000,"cap_micro":89030000,"period_ms":2000}]},
firefly_swarm: {"health_micro":6370000,"attack_micro":1630000,"job":"crowd"},
amp_up: {"job":"trick","effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":7300,"duration_ms":10000}]},
shadow_raccoon: {"health_micro":24660000,"attack_micro":7560000,"job":"hunt","aim":"strongest","effects":[]},
slippery_seal: {"health_micro":44070000,"attack_micro":4160000,"job":"first","effects":[{"trigger":"entrance","op":"bubble","target":"self"}]},
lifeguard_capybara: {"health_micro":48510000,"attack_micro":5630000,"job":"wall","front":1,"effects":[{"trigger":"entrance","op":"bubble","target":"friends"}]},
bounce_house: {"health_micro":49420000,"attack_micro":5290000,"job":"crowd","effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":5760000,"attack_micro":1480000}}]},
stink_cloud: {"job":"trick","effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1220000,"period_ms":1000,"duration_ms":15000}]},
peacock_prince: {"health_micro":30060000,"attack_micro":6740000,"job":"spray","aim":"all","effects":[]},
snack_cart: {"health_micro":43420000,"attack_micro":7750000,"job":"long","aim":"last","effects":[]},
bulldozer_beetle: {"health_micro":63300000,"attack_micro":6210000,"job":"first"},
snow_cone_yeti: {"health_micro":103530000,"attack_micro":4000000,"job":"cold","slow_ms":1500,"effects":[]},
magnet_beam: {"job":"trick","effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":32050000},{"trigger":"trick","op":"pull","target":"pull"}]},
disco_panda: {"health_micro":65670000,"attack_micro":5760000,"job":"help","effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":3000000,"share_bp":10700}]},
phoenix_chick: {"health_micro":57740000,"attack_micro":7390000,"job":"first","effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":29150000,"attack_micro":6270000}}]},
ninja_lemur: {"health_micro":46990000,"attack_micro":7720000,"job":"hunt","aim":"strongest","effects":[]},
parade_float: {"health_micro":48810000,"attack_micro":4480000,"job":"crowd","effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":17650000,"attack_micro":2350000}}]},
rollercoaster_rex: {"health_micro":118040000,"attack_micro":7360000,"job":"first"},
fireworks_tower: {"health_micro":56090000,"attack_micro":8210000,"job":"long","aim":"last","effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":16570000}]},
inferno_tortoise: {"health_micro":114760000,"attack_micro":4250000,"job":"spray","aim":"all","effects":[]},
blizzard: {"job":"trick","effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":39950000}]},
marching_mammoth: {"health_micro":131010000,"attack_micro":4910000,"job":"wall","front":1,"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":27570000}]},
ghost_conductor: {"health_micro":89830000,"attack_micro":5080000,"job":"charm","turn_bp":5000,"effects":[]},
carousel: {"health_micro":108870000,"attack_micro":3420000,"job":"help","effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":7930000,"period_ms":3000}]},
hype_train: {"health_micro":176530000,"attack_micro":23250000,"job":"tent","aim":"tent","effects":[]},
hype_dragon: {"health_micro":94950000,"attack_micro":9200000,"job":"first","effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":23170000}]},
grand_parade: {"job":"trick","effects":[{"trigger":"trick","op":"spawn","target":"own_all_open","helper":{"id":"marcher","health_micro":36910000,"attack_micro":4750000}}]},
kraken_tank: {"health_micro":113550000,"attack_micro":6130000,"job":"spray","aim":"all","effects":[]},
};
R.cardsOf = (() => { const LISTS = {"a":{"cards":[{"spec":1,"id":"rocket_rabbit","type":"performer","cost":2,"count":1,"health_micro":32710000,"attack_micro":4043000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":2,"id":"bruno_the_bear","type":"performer","cost":3,"count":1,"health_micro":16030000,"attack_micro":17060000,"job":"first","traits":[],"effects":[]},{"spec":3,"id":"beach_ball_crew","type":"performer","cost":3,"count":3,"health_micro":13750000,"attack_micro":3602000,"job":"crowd","traits":[],"effects":[]},{"spec":4,"id":"piano_llama","type":"performer","cost":4,"count":1,"health_micro":26150000,"attack_micro":10700000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":5,"id":"sir_slothington","type":"performer","cost":5,"count":1,"health_micro":51110000,"attack_micro":8211000,"job":"wall","front":1,"traits":[],"effects":[]},{"spec":6,"id":"balloon_vendor","type":"performer","cost":3,"count":1,"health_micro":37460000,"attack_micro":3094000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2000000,"share_bp":6052}]},{"spec":7,"id":"water_balloon","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":10110000}]},{"spec":8,"id":"popcorn_blast","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"cover","target":"own_tent","amount_micro":23960000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":1597000}]},{"spec":9,"id":"squeaky_mouse","type":"performer","cost":1,"count":1,"health_micro":14180000,"attack_micro":3464000,"job":"first","traits":[],"effects":[]},{"spec":10,"id":"startle_horn","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":7456000},{"trigger":"trick","op":"turn_round","target":"all_enemies"}]},{"spec":11,"id":"pretzel_pigeons","type":"performer","cost":1,"count":2,"health_micro":11120000,"attack_micro":1567000,"job":"crowd","traits":[],"effects":[]},{"spec":12,"id":"ferret_duo","type":"performer","cost":2,"count":2,"health_micro":13230000,"attack_micro":3899000,"job":"crowd","traits":[],"effects":[]},{"spec":13,"id":"confetti_kid","type":"performer","cost":3,"count":1,"health_micro":24460000,"attack_micro":8730000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":14,"id":"spotlight_flick","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"front_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":6909000}]},{"spec":15,"id":"mailman_sprint","type":"performer","cost":3,"count":1,"health_micro":62220000,"attack_micro":3067000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":16,"id":"shove","type":"trick","cost":3,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":33110000},{"trigger":"trick","op":"push","target":"front_act"}]},{"spec":17,"id":"snowball_toss","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":4046000}]},{"spec":18,"id":"drumline_ducks","type":"performer","cost":4,"count":4,"health_micro":15700000,"attack_micro":3229000,"job":"crowd","traits":[],"effects":[]},{"spec":19,"id":"encore_flowers","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":8319000}]},{"spec":20,"id":"cannonball_coyote","type":"performer","cost":3,"count":1,"health_micro":25430000,"attack_micro":8453000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":21,"id":"strongman_otter","type":"performer","cost":4,"count":1,"health_micro":44230000,"attack_micro":5428000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":9784000}]},{"spec":22,"id":"big_splash","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":11730000}]},{"spec":23,"id":"drumroll_dog","type":"performer","cost":3,"count":1,"health_micro":37040000,"attack_micro":4194000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":24,"id":"freeze_pop","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":15710000}]},{"spec":25,"id":"hype_hamster","type":"performer","cost":3,"count":1,"health_micro":37390000,"attack_micro":3931000,"job":"first","traits":[],"effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":619200,"cap_micro":77650000,"period_ms":2000}]},{"spec":26,"id":"firefly_swarm","type":"performer","cost":3,"count":5,"health_micro":12390000,"attack_micro":1863000,"job":"crowd","traits":[],"effects":[]},{"spec":27,"id":"amp_up","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":9346,"duration_ms":10000}]},{"spec":28,"id":"shadow_raccoon","type":"performer","cost":3,"count":1,"health_micro":30830000,"attack_micro":6685000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":29,"id":"slippery_seal","type":"performer","cost":3,"count":1,"health_micro":43580000,"attack_micro":4089000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"self"}]},{"spec":30,"id":"lifeguard_capybara","type":"performer","cost":4,"count":1,"health_micro":49840000,"attack_micro":5406000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"friends"}]},{"spec":31,"id":"bounce_house","type":"attraction","cost":4,"count":1,"health_micro":53630000,"attack_micro":5182000,"job":"crowd","traits":[],"effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":5492000,"attack_micro":1411000}}]},{"spec":32,"id":"stink_cloud","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1484000,"period_ms":1000,"duration_ms":15000}]},{"spec":33,"id":"peacock_prince","type":"performer","cost":4,"count":1,"health_micro":38230000,"attack_micro":6810000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":34,"id":"snack_cart","type":"attraction","cost":4,"count":1,"health_micro":44390000,"attack_micro":7028000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":35,"id":"bulldozer_beetle","type":"performer","cost":5,"count":1,"health_micro":63960000,"attack_micro":5147000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"push","target":"front_act"}]},{"spec":36,"id":"snow_cone_yeti","type":"performer","cost":5,"count":1,"health_micro":78330000,"attack_micro":3373000,"job":"cold","slow_ms":1500,"traits":[],"effects":[]},{"spec":37,"id":"magnet_beam","type":"trick","cost":4,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":57530000},{"trigger":"trick","op":"pull","target":"pull"}]},{"spec":38,"id":"disco_panda","type":"performer","cost":5,"count":1,"health_micro":58970000,"attack_micro":5398000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":3000000,"share_bp":8519}]},{"spec":39,"id":"phoenix_chick","type":"performer","cost":5,"count":1,"health_micro":55420000,"attack_micro":5588000,"job":"first","traits":[],"effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":18610000,"attack_micro":4004000}}]},{"spec":40,"id":"ninja_lemur","type":"performer","cost":4,"count":1,"health_micro":46930000,"attack_micro":6359000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":41,"id":"parade_float","type":"attraction","cost":4,"count":1,"health_micro":53920000,"attack_micro":4322000,"job":"crowd","traits":[],"effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":14030000,"attack_micro":1869000}}]},{"spec":42,"id":"rollercoaster_rex","type":"performer","cost":6,"count":1,"health_micro":89740000,"attack_micro":5378000,"job":"first","traits":[],"effects":[]},{"spec":43,"id":"fireworks_tower","type":"attraction","cost":5,"count":1,"health_micro":54070000,"attack_micro":6724000,"job":"long","aim":"last","traits":[],"effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":14710000}]},{"spec":44,"id":"inferno_tortoise","type":"performer","cost":6,"count":1,"health_micro":93730000,"attack_micro":3721000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":45,"id":"blizzard","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":47460000}]},{"spec":46,"id":"marching_mammoth","type":"performer","cost":6,"count":1,"health_micro":121400000,"attack_micro":2722000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":23450000}]},{"spec":47,"id":"ghost_conductor","type":"performer","cost":5,"count":1,"health_micro":70690000,"attack_micro":3969000,"job":"charm","turn_bp":5000,"traits":[],"effects":[]},{"spec":48,"id":"carousel","type":"attraction","cost":5,"count":1,"health_micro":64800000,"attack_micro":3649000,"job":"help","traits":[],"effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":3481000,"period_ms":3000}]},{"spec":49,"id":"hype_train","type":"attraction","cost":6,"count":1,"health_micro":74790000,"attack_micro":9951000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":50,"id":"hype_dragon","type":"performer","cost":8,"count":1,"health_micro":81110000,"attack_micro":7755000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":14950000}]},{"spec":51,"id":"grand_parade","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"spawn","target":"own_all_open","helper":{"id":"marcher","health_micro":37690000,"attack_micro":4850000}}]},{"spec":52,"id":"kraken_tank","type":"attraction","cost":7,"count":1,"health_micro":100800000,"attack_micro":4500000,"job":"spray","aim":"all","traits":[],"effects":[]}],"rules":{"ride_health":396,"tent_hit_micro":2200000}},"c":{"cards":[{"spec":1,"id":"rocket_rabbit","type":"performer","cost":2,"count":1,"health_micro":23620000,"attack_micro":4331000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":2,"id":"bruno_the_bear","type":"performer","cost":3,"count":1,"health_micro":31190000,"attack_micro":7766000,"job":"first","traits":[],"effects":[]},{"spec":3,"id":"beach_ball_crew","type":"performer","cost":3,"count":3,"health_micro":10930000,"attack_micro":2725000,"job":"crowd","traits":[],"effects":[]},{"spec":4,"id":"piano_llama","type":"performer","cost":4,"count":1,"health_micro":34580000,"attack_micro":9205000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":5,"id":"sir_slothington","type":"performer","cost":5,"count":1,"health_micro":50150000,"attack_micro":10960000,"job":"wall","front":1,"traits":[],"effects":[]},{"spec":6,"id":"balloon_vendor","type":"performer","cost":3,"count":1,"health_micro":38240000,"attack_micro":2769000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2000000,"share_bp":7401}]},{"spec":7,"id":"water_balloon","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":11500000}]},{"spec":8,"id":"popcorn_blast","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"cover","target":"own_tent","amount_micro":24270000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":1618000}]},{"spec":9,"id":"squeaky_mouse","type":"performer","cost":1,"count":1,"health_micro":14670000,"attack_micro":2236000,"job":"first","traits":[],"effects":[]},{"spec":10,"id":"startle_horn","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":6936000},{"trigger":"trick","op":"turn_round","target":"all_enemies"}]},{"spec":11,"id":"pretzel_pigeons","type":"performer","cost":1,"count":2,"health_micro":9738000,"attack_micro":710500,"job":"crowd","traits":[],"effects":[]},{"spec":12,"id":"ferret_duo","type":"performer","cost":2,"count":2,"health_micro":12530000,"attack_micro":2574000,"job":"crowd","traits":[],"effects":[]},{"spec":13,"id":"confetti_kid","type":"performer","cost":3,"count":1,"health_micro":34940000,"attack_micro":6736000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":14,"id":"spotlight_flick","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"front_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":9065000}]},{"spec":15,"id":"mailman_sprint","type":"performer","cost":3,"count":1,"health_micro":41470000,"attack_micro":4140000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":16,"id":"shove","type":"trick","cost":3,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":22240000},{"trigger":"trick","op":"push","target":"front_act"}]},{"spec":17,"id":"snowball_toss","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":6831000}]},{"spec":18,"id":"drumline_ducks","type":"performer","cost":4,"count":4,"health_micro":9238000,"attack_micro":3332000,"job":"crowd","traits":[],"effects":[]},{"spec":19,"id":"encore_flowers","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":13010000}]},{"spec":20,"id":"cannonball_coyote","type":"performer","cost":3,"count":1,"health_micro":32570000,"attack_micro":7217000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":21,"id":"strongman_otter","type":"performer","cost":4,"count":1,"health_micro":38070000,"attack_micro":7116000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":9798000}]},{"spec":22,"id":"big_splash","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":9494000}]},{"spec":23,"id":"drumroll_dog","type":"performer","cost":3,"count":1,"health_micro":36040000,"attack_micro":4809000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":24,"id":"freeze_pop","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":17550000}]},{"spec":25,"id":"hype_hamster","type":"performer","cost":3,"count":1,"health_micro":42440000,"attack_micro":3652000,"job":"first","traits":[],"effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":674300,"cap_micro":84550000,"period_ms":2000}]},{"spec":26,"id":"firefly_swarm","type":"performer","cost":3,"count":5,"health_micro":8255000,"attack_micro":1449000,"job":"crowd","traits":[],"effects":[]},{"spec":27,"id":"amp_up","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":11490,"duration_ms":10000}]},{"spec":28,"id":"shadow_raccoon","type":"performer","cost":3,"count":1,"health_micro":37760000,"attack_micro":5963000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":29,"id":"slippery_seal","type":"performer","cost":3,"count":1,"health_micro":38650000,"attack_micro":4859000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"self"}]},{"spec":30,"id":"lifeguard_capybara","type":"performer","cost":4,"count":1,"health_micro":42120000,"attack_micro":7208000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"friends"}]},{"spec":31,"id":"bounce_house","type":"attraction","cost":4,"count":1,"health_micro":55330000,"attack_micro":4895000,"job":"crowd","traits":[],"effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":4756000,"attack_micro":1222000}}]},{"spec":32,"id":"stink_cloud","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1191000,"period_ms":1000,"duration_ms":15000}]},{"spec":33,"id":"peacock_prince","type":"performer","cost":4,"count":1,"health_micro":40360000,"attack_micro":7826000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":34,"id":"snack_cart","type":"attraction","cost":4,"count":1,"health_micro":47180000,"attack_micro":8223000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":35,"id":"bulldozer_beetle","type":"performer","cost":5,"count":1,"health_micro":73020000,"attack_micro":5957000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"push","target":"front_act"}]},{"spec":36,"id":"snow_cone_yeti","type":"performer","cost":5,"count":1,"health_micro":75790000,"attack_micro":4541000,"job":"cold","slow_ms":1500,"traits":[],"effects":[]},{"spec":37,"id":"magnet_beam","type":"trick","cost":4,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":40180000},{"trigger":"trick","op":"pull","target":"pull"}]},{"spec":38,"id":"disco_panda","type":"performer","cost":5,"count":1,"health_micro":63780000,"attack_micro":6331000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":3000000,"share_bp":8492}]},{"spec":39,"id":"phoenix_chick","type":"performer","cost":5,"count":1,"health_micro":56440000,"attack_micro":6063000,"job":"first","traits":[],"effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":19840000,"attack_micro":4267000}}]},{"spec":40,"id":"ninja_lemur","type":"performer","cost":4,"count":1,"health_micro":51980000,"attack_micro":7066000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":41,"id":"parade_float","type":"attraction","cost":4,"count":1,"health_micro":48220000,"attack_micro":4624000,"job":"crowd","traits":[],"effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":13500000,"attack_micro":1798000}}]},{"spec":42,"id":"rollercoaster_rex","type":"performer","cost":6,"count":1,"health_micro":98870000,"attack_micro":5820000,"job":"first","traits":[],"effects":[]},{"spec":43,"id":"fireworks_tower","type":"attraction","cost":5,"count":1,"health_micro":58340000,"attack_micro":7363000,"job":"long","aim":"last","traits":[],"effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":13440000}]},{"spec":44,"id":"inferno_tortoise","type":"performer","cost":6,"count":1,"health_micro":91830000,"attack_micro":4647000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":45,"id":"blizzard","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":33000000}]},{"spec":46,"id":"marching_mammoth","type":"performer","cost":6,"count":1,"health_micro":97320000,"attack_micro":3946000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":20910000}]},{"spec":47,"id":"ghost_conductor","type":"performer","cost":5,"count":1,"health_micro":65220000,"attack_micro":5256000,"job":"charm","turn_bp":5000,"traits":[],"effects":[]},{"spec":48,"id":"carousel","type":"attraction","cost":5,"count":1,"health_micro":74520000,"attack_micro":3507000,"job":"help","traits":[],"effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":5348000,"period_ms":3000}]},{"spec":49,"id":"hype_train","type":"attraction","cost":6,"count":1,"health_micro":89430000,"attack_micro":9963000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":50,"id":"hype_dragon","type":"performer","cost":8,"count":1,"health_micro":87330000,"attack_micro":8027000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":17460000}]},{"spec":51,"id":"grand_parade","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"spawn","target":"own_all_open","helper":{"id":"marcher","health_micro":50200000,"attack_micro":6460000}}]},{"spec":52,"id":"kraken_tank","type":"attraction","cost":7,"count":1,"health_micro":106300000,"attack_micro":5337000,"job":"spray","aim":"all","traits":[],"effects":[]}],"rules":{"ride_health":372,"tent_hit_micro":4500000,"tent_first":true}},"now":{"cards":[{"spec":1,"id":"rocket_rabbit","type":"performer","cost":2,"count":1,"health_micro":34270000,"attack_micro":3740000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":2,"id":"bruno_the_bear","type":"performer","cost":3,"count":1,"health_micro":30830000,"attack_micro":6660000,"job":"first","traits":[],"effects":[]},{"spec":3,"id":"beach_ball_crew","type":"performer","cost":3,"count":3,"health_micro":9300000,"attack_micro":2800000,"job":"crowd","traits":[],"effects":[]},{"spec":4,"id":"piano_llama","type":"performer","cost":4,"count":1,"health_micro":25770000,"attack_micro":7320000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":5,"id":"sir_slothington","type":"performer","cost":5,"count":1,"health_micro":88440000,"attack_micro":5630000,"job":"wall","front":1,"traits":[],"effects":[]},{"spec":6,"id":"balloon_vendor","type":"performer","cost":3,"count":1,"health_micro":38050000,"attack_micro":1910000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":2000000,"share_bp":6800}]},{"spec":7,"id":"water_balloon","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":10810000}]},{"spec":8,"id":"popcorn_blast","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"cover","target":"own_tent","amount_micro":75000000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":5000000}]},{"spec":9,"id":"squeaky_mouse","type":"performer","cost":1,"count":1,"health_micro":6180000,"attack_micro":3310000,"job":"first","traits":[],"effects":[]},{"spec":10,"id":"startle_horn","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"all_enemies","duration_ms":1000},{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":5780000},{"trigger":"trick","op":"turn_round","target":"all_enemies"}]},{"spec":11,"id":"pretzel_pigeons","type":"performer","cost":1,"count":2,"health_micro":6030000,"attack_micro":1120000,"job":"crowd","traits":[],"effects":[]},{"spec":12,"id":"ferret_duo","type":"performer","cost":2,"count":2,"health_micro":7160000,"attack_micro":3470000,"job":"crowd","traits":[],"effects":[]},{"spec":13,"id":"confetti_kid","type":"performer","cost":3,"count":1,"health_micro":34700000,"attack_micro":5500000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":14,"id":"spotlight_flick","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"startle","target":"front_act","duration_ms":1000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":7590000}]},{"spec":15,"id":"mailman_sprint","type":"performer","cost":3,"count":1,"health_micro":75610000,"attack_micro":3890000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":16,"id":"shove","type":"trick","cost":3,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"front_act","amount_micro":9220000},{"trigger":"trick","op":"push","target":"front_act"}]},{"spec":17,"id":"snowball_toss","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":3850000}]},{"spec":18,"id":"drumline_ducks","type":"performer","cost":4,"count":4,"health_micro":13250000,"attack_micro":2400000,"job":"crowd","traits":[],"effects":[]},{"spec":19,"id":"encore_flowers","type":"trick","cost":1,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"encore","target":"own_stage","amount_micro":13300000}]},{"spec":20,"id":"cannonball_coyote","type":"performer","cost":3,"count":1,"health_micro":18810000,"attack_micro":8400000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":21,"id":"strongman_otter","type":"performer","cost":4,"count":1,"health_micro":42160000,"attack_micro":6620000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":11540000}]},{"spec":22,"id":"big_splash","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"all_enemies","amount_micro":9310000}]},{"spec":23,"id":"drumroll_dog","type":"performer","cost":3,"count":1,"health_micro":33580000,"attack_micro":3340000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":24,"id":"freeze_pop","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"front_act","duration_ms":2000},{"trigger":"trick","op":"damage","target":"front_act","amount_micro":16970000}]},{"spec":25,"id":"hype_hamster","type":"performer","cost":3,"count":1,"health_micro":36150000,"attack_micro":3410000,"job":"first","traits":[],"effects":[{"trigger":"pulse","op":"crescendo","target":"self","amount_micro":710000,"cap_micro":89030000,"period_ms":2000}]},{"spec":26,"id":"firefly_swarm","type":"performer","cost":3,"count":5,"health_micro":6370000,"attack_micro":1630000,"job":"crowd","traits":[],"effects":[]},{"spec":27,"id":"amp_up","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"amp","target":"friends","share_bp":7300,"duration_ms":10000}]},{"spec":28,"id":"shadow_raccoon","type":"performer","cost":3,"count":1,"health_micro":24660000,"attack_micro":7560000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":29,"id":"slippery_seal","type":"performer","cost":3,"count":1,"health_micro":44070000,"attack_micro":4160000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"self"}]},{"spec":30,"id":"lifeguard_capybara","type":"performer","cost":4,"count":1,"health_micro":48510000,"attack_micro":5630000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"entrance","op":"bubble","target":"friends"}]},{"spec":31,"id":"bounce_house","type":"attraction","cost":4,"count":1,"health_micro":49420000,"attack_micro":5290000,"job":"crowd","traits":[],"effects":[{"trigger":"pulse","op":"spawn","target":"own_stage","period_ms":5000,"helper":{"id":"bouncer","health_micro":5760000,"attack_micro":1480000}}]},{"spec":32,"id":"stink_cloud","type":"trick","cost":2,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"zone","op":"damage","target":"all_enemies","amount_micro":1220000,"period_ms":1000,"duration_ms":15000}]},{"spec":33,"id":"peacock_prince","type":"performer","cost":4,"count":1,"health_micro":30060000,"attack_micro":6740000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":34,"id":"snack_cart","type":"attraction","cost":4,"count":1,"health_micro":43420000,"attack_micro":7750000,"job":"long","aim":"last","traits":[],"effects":[]},{"spec":35,"id":"bulldozer_beetle","type":"performer","cost":5,"count":1,"health_micro":63300000,"attack_micro":6210000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"push","target":"front_act"}]},{"spec":36,"id":"snow_cone_yeti","type":"performer","cost":5,"count":1,"health_micro":103530000,"attack_micro":4000000,"job":"cold","slow_ms":1500,"traits":[],"effects":[]},{"spec":37,"id":"magnet_beam","type":"trick","cost":4,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"damage","target":"pull","amount_micro":32050000},{"trigger":"trick","op":"pull","target":"pull"}]},{"spec":38,"id":"disco_panda","type":"performer","cost":5,"count":1,"health_micro":65670000,"attack_micro":5760000,"job":"help","traits":[],"effects":[{"trigger":"aura","op":"amp","target":"friends","amount_micro":3000000,"share_bp":10700}]},{"spec":39,"id":"phoenix_chick","type":"performer","cost":5,"count":1,"health_micro":57740000,"attack_micro":7390000,"job":"first","traits":[],"effects":[{"trigger":"finale","op":"rebirth","target":"own_stage","helper":{"id":"phoenix_reborn","health_micro":29150000,"attack_micro":6270000}}]},{"spec":40,"id":"ninja_lemur","type":"performer","cost":4,"count":1,"health_micro":46990000,"attack_micro":7720000,"job":"hunt","aim":"strongest","traits":[],"effects":[]},{"spec":41,"id":"parade_float","type":"attraction","cost":4,"count":1,"health_micro":48810000,"attack_micro":4480000,"job":"crowd","traits":[],"effects":[{"trigger":"entrance","op":"spawn","target":"own_stage","helper":{"id":"marcher","health_micro":17650000,"attack_micro":2350000}}]},{"spec":42,"id":"rollercoaster_rex","type":"performer","cost":6,"count":1,"health_micro":118040000,"attack_micro":7360000,"job":"first","traits":[],"effects":[]},{"spec":43,"id":"fireworks_tower","type":"attraction","cost":5,"count":1,"health_micro":56090000,"attack_micro":8210000,"job":"long","aim":"last","traits":[],"effects":[{"trigger":"finale","op":"damage","target":"all_enemies","amount_micro":16570000}]},{"spec":44,"id":"inferno_tortoise","type":"performer","cost":6,"count":1,"health_micro":114760000,"attack_micro":4250000,"job":"spray","aim":"all","traits":[],"effects":[]},{"spec":45,"id":"blizzard","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"freeze","target":"all_enemies_all_open","duration_ms":2000},{"trigger":"trick","op":"damage","target":"all_enemies_all_open","amount_micro":39950000}]},{"spec":46,"id":"marching_mammoth","type":"performer","cost":6,"count":1,"health_micro":131010000,"attack_micro":4910000,"job":"wall","front":1,"traits":[],"effects":[{"trigger":"static","op":"shield","target":"self","amount_micro":27570000}]},{"spec":47,"id":"ghost_conductor","type":"performer","cost":5,"count":1,"health_micro":89830000,"attack_micro":5080000,"job":"charm","turn_bp":5000,"traits":[],"effects":[]},{"spec":48,"id":"carousel","type":"attraction","cost":5,"count":1,"health_micro":108870000,"attack_micro":3420000,"job":"help","traits":[],"effects":[{"trigger":"pulse","op":"heal","target":"friends","amount_micro":7930000,"period_ms":3000}]},{"spec":49,"id":"hype_train","type":"attraction","cost":6,"count":1,"health_micro":176530000,"attack_micro":23250000,"job":"tent","aim":"tent","traits":[],"effects":[]},{"spec":50,"id":"hype_dragon","type":"performer","cost":8,"count":1,"health_micro":94950000,"attack_micro":9200000,"job":"first","traits":[],"effects":[{"trigger":"entrance","op":"damage","target":"all_enemies","amount_micro":23170000}]},{"spec":51,"id":"grand_parade","type":"trick","cost":6,"count":0,"health_micro":0,"attack_micro":0,"job":"trick","traits":[],"effects":[{"trigger":"trick","op":"spawn","target":"own_all_open","helper":{"id":"marcher","health_micro":36910000,"attack_micro":4750000}}]},{"spec":52,"id":"kraken_tank","type":"attraction","cost":7,"count":1,"health_micro":113550000,"attack_micro":6130000,"job":"spray","aim":"all","traits":[],"effects":[]}],"rules":{"ride_health":1200}}}, own = LISTS[new URLSearchParams(location.search).get('tents')] || LISTS.a; return (version) => version === 2 ? Object.assign(own.cards.map((card) => ({ ...card })), { rules: own.rules }) : R.CARDS; })();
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
   tent. In a list with `tent_first` it throws at one rival only, the first in the line: the one whom a fighter without an aim of its own hits (tentFoes). It is one more hit
   of the moment (step 2): a bubble and a shield take it like any other, and stun or cold does not stop a tent. Nothing about it is stored: it follows from the clock and from
   who stands there.

   Each LIST OF CARDS brings the rules that are its own (how much health a tent has, how hard it throws): compile() keeps them with the cards, and a match takes them from there. */
(function (root) {
  'use strict';
  const HP = 70, SEC = 10, SHOW = 7, INF = 1e9, AREA = { all_enemies: 1, all_enemies_all_open: 1 };
  const MICRO = 1e6, SHARE = 1e4, HAND = 4, DECK = 8;
  const div = (a, b) => Math.floor((2 * a + b) / (2 * b));        // a / b, rounded half up; a and b whole
  const MORE = 2;                                                 // a hit on everybody is one whole hit on the first and at most this many on all the others together
  // what the i-th of n gets of such a hit: up to three rivals get it whole; when there are more, what does not go up without a rest goes to those in front
  const share = (h, n, i) => { if (!i || n - 1 <= MORE) return h; const k = n - 1, q = Math.floor(MORE * h / k); return q + (i <= MORE * h - q * k ? 1 : 0) };
  const scale = (m, z) => div(m * (z * 4), 4 * MICRO);            // m millionths of a base unit at strength z (z is always a whole number of quarters)
  const levelOf = z => (z - HP) / RULES.lvStep + 1;
  /* What both lists of cards share. What is a list's own is not in here: `ride` (a tent's health at level 15, before the level scale) and `tentM` (what one throw of a tent does,
     in millionths like a card's hit; 0: tents throw nothing) and `tentFirst` (it throws at the first in the line only) come with the cards (ownRules), so no caller can play a list by another's numbers without saying so. */
  const RULES = {
    rideLv: 4,          // ride health grows with the average level of both decks
    lvStep: 4,          // one card level = +4 on a base of 70: level 15 is 1.8 times level 1 (the Hype match: 1.6 times the Hype)
    start: 5, cap: 10, eMs: 2800, eSteps: [[1200, 2], [2400, 3]], // Energy: one every 2.8 s, twice as fast from 2:00, three times from 4:00 ([[tick, times], ...])
    settle: 5,          // a fighter lands about half a second after the card, on the beat
    beat: 5, summon: 10,
    trick: 3,           // a Trick works three tenths of a second after the card: long enough that a slow phone knows of it in time
    warm: 10,           // first hit one second after landing, then one hit a second
    need: 2, reg: 1800, end: 3000, // break 2 rides, or be ahead in rides at 3:00; if nobody is, the next lead wins, and 5:00 is the end
    back: 1,            // the Energy comes back when the stage closes before the fighter has landed
    ampLv: 102,         // Amp Up grows with its level: its number is true at level 9 (70 + 4 x 8)
  };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  function hash(...a) { let h = 2166136261; for (const c of a.join('|')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 }
  // a list's own rules, from the pack's `rules`
  function ownRules(rules) { if (!rules || !(rules.ride_health > 0)) throw new Error('a list of cards without its rules'); return Object.freeze({ ride: rules.ride_health, tentM: rules.tent_hit_micro || 0, tentFirst: !!rules.tent_first }) }
  /* The cards as the rules read them, by key. `from` is a pack, or a list of its rows that carries the pack's `rules` as R.cardsOf() gives it (a copy made with filter or map has lost
     them, and is refused). The rows are the pack's own (Packs/rides.v1.json; cards.js carries them as R.CARDS); anything else a row carries stays on the card.
     Whole numbers end in M (millionths) or are shares in ten-thousandths; hp, atk, amount, cap and pct are the same numbers as fractions, for the eyes and for rough guesses only. */
  function compile(from = root && root.CARDS) {
    const out = {}, list = from.cards || from, rules = ownRules(from.rules);
    const one = c => {
      const k = { ...c, n: c.spec, aim: c.aim || 'first', raid: c.aim === 'tent', guard: !!c.front, slow: (c.slow_ms || 0) / 100, turn: c.turn_bp || 0, cat: c.type, trick: c.type === 'trick', perf: c.type === 'performer', hpM: c.health_micro, atkM: c.attack_micro, hp: c.health_micro / MICRO, atk: c.attack_micro / MICRO, cast: {} };
      k.fx = c.effects.map(e => {
        const f = { ...e, amountM: e.amount_micro || 0, amount: (e.amount_micro || 0) / MICRO };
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
    const z = HP + RULES.lvStep * (lv - 1), n = m => scale(m || 0, z);
    return { hp: n(c.hpM), atk: n(c.atkM), shield: n(c.shieldM), fx: c.fx.map(e => ({ trigger: e.trigger, op: e.op, target: e.target, amount: n(e.amountM), cap: n(e.capM), share: e.share ? e.trigger === 'zone' ? div(e.share * (z * 4), RULES.ampLv * 4) : e.share : 0, step: e.step || 0, len: e.len || 0, helper: e.unit ? at(e.unit, lv) : null })) };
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
      const f = rules.rideLv ? div(rules.ride * HP * (4 * HP * n + 4 * rules.rideLv * (sum - n)), (4 * HP + 4 * rules.rideLv * 14) * n) : rules.ride * HP;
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
    /* whom side s's tent throws at on stage l, first to last: everybody there, or the first of them. The board asks as well, before the throw: `line` may then hold somebody who is about to stand there */
    tentFoes(s, l, line = this.army[1 - s][l]) { return this.R.tentFirst ? line.slice(0, 1) : line }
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
    const deep = m.C.jobs, w = { v: deep ? 2 : 1, t: m.t, uid: m.uid, max: m.max[0], hp: (deep ? [...m.hp, ...m.cover] : m.hp).map(a => a.slice()), open: m.open.map(n01), broken: m.score.slice(), army: [], pend: [], zones: [] };
    for (const a of m.army) for (const b of a) for (const u of b) { const q = [u.id, u.c.n, u.s, u.l, levelOf(u.z), u.hp, u.max, u.atk, u.sh, u.start, u.pulse < INF ? u.pulse : -1, u.st, u.fz, u.g, u.i]; if (deep) q.push(u.sl, n01(u.wo), n01(u.bub)); w.army.push(q) }
    for (const e of m.pend) { const q = [e.t, e.s, e.c.n, e.l, levelOf(e.z), e.lock && e.lock.live ? e.lock.id : 0, n01(e.draw)]; if (deep) q.push(e.share || 0, e.i || 0); w.pend.push(q) }
    for (const q of m.zones) w.zones.push([q.s, q.l, q.c.n, q.t, levelOf(q.z)]);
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
  const API = { HP, SEC, SHOW, INF, RULES, MODES, rng, hash, scale, share, seat, levelOf, compile, at, numbered, pickTarget, Match, AREA, load, save, sum, check };
  if (root) root.Core = API; else module.exports = API;
})(typeof R !== 'undefined' ? R : null);

(function hostInPage() {
    /* (the cards that have jobs, or with `&ride_cards=1` those from before, as the page's boot payload says) */
    const params = new URLSearchParams(location.search), cards = params.get("match_cards") || params.get("ride_cards");
    const K = R.Core, C = K.compile(R.cardsOf(cards === "1" ? 1 : 2)), ids = Object.keys(C), harness = window.__harness, SEATS = ["Blue", "Red"];
    const DECK = ["rocket_rabbit", "bruno_the_bear", "beach_ball_crew", "piano_llama", "balloon_vendor", "popcorn_blast", "water_balloon", "encore_flowers"];
    let match = null, o = null, startedAt = 0, ahead = 0, timer = 0, lastSnapshot = 0, next = 0, rnd = Math.random, phase = 0, alarm = null, sent = 0, over = false;
    const events = [], receipts = new Map(), line = { lag: 0, jitter: 0, lost: 0, cut: false, free: [0, 0], queue: [[], []] };
    const host = window.rideHost = { K, C, teach: null, heldAt: null, frames: 0, dropped: 0, plays: [], sums: [], line, get match() { return match; }, get events() { return events; } };
    const hub = () => harness.connections.filter(c => String(c.url || "").includes("/api/ws/rivals-match")).at(-1);
    const ms = () => over ? match.t * 100 : host.heldAt !== null ? host.heldAt : Math.max(0, Date.now() - startedAt + ahead);
    const numberOf = id => C[id].n;
    /* one ordered wire each way, as a socket is */
    const carry = (way, run, sure) => {
        if (line.cut || !sure && rnd() < line.lost) { host.dropped += 1; return; }
        const at = Math.max(line.free[way], performance.now() + line.lag + rnd() * line.jitter); line.free[way] = at;
        const wait = at - performance.now(), queue = line.queue[way]; queue.push(run); // (two timers of nearly one moment may fire the wrong way round: each takes whatever is first in the line)
        if (wait < 1 && queue.length === 1) queue.shift()(); else setTimeout(() => queue.shift()?.(), Math.max(0, wait));
    };
    const say = (name, payload, sure) => {
        const connection = hub(); if (!connection) return; let body = payload; if (alarm) { body = alarm(name, payload); if (body === null) return; }
        carry(1, () => { if (hub() === connection && connection.state === "Connected") { host.frames += 1; void connection.emit(name, body); } }, sure);
    };
    /* numbered as RivalsRidesEngine.EventViewHighWater does: a viewer's own sequence has no holes where a command of the
       other seat was left out, and a rival's draw is told without its card */
    const PRIVATE = ["CommandAccepted", "CommandRejected", "EnergyChanged"]; let high = 0;
    const emit = (kind, more = {}) => {
        const e = { Sequence: 0, TimeMs: match ? match.t * 100 : 0, Kind: kind, Seat: null, StageId: null, InstanceId: null, CardId: null, ActKey: null, Amount: 0, Detail: null, CommandId: null, Level: 0, ...more }, other = e.Seat === SEATS[1 - o.me];
        e.Sequence = other && PRIVATE.includes(kind) ? high : ++high; if (other) { e.CommandId = null; if (kind === "CardDrawn") e.CardId = null; } events.push(e);
    };
    /* what the viewer may see of the ledger: a rival's commands are not in it */
    const seen = () => events.filter(e => !(e.Seat === SEATS[1 - o.me] && PRIVATE.includes(e.Kind)));
    const overtime = () => match.overtime || match.t > match.R.reg; // as the server's: it stays true when the match ends in it
    host.snapshot = () => {
        const p = match.p[o.me], units = p.en % match.E * 100, half = side => side === o.me ? {
            Seat: SEATS[side], ExactEnergy: Math.floor(p.en / match.E), EnergyUnitsRemainder: match.win === null && p.en < match.R.cap * match.E ? units : 0, Hand: p.hand.map(numberOf),
            NextPreview: p.q.length ? numberOf(p.q[0]) : null, Ovations: match.score[side], PendingDraws: match.pend.filter(e => e.draw && e.s === side).map((e, i) => ({ DueAtMs: e.t * 100, PlaySequence: i + 1, BlockedNotified: false })), NextAfterPreview: p.q.length > 1 ? numberOf(p.q[1]) : null,
        } : { Seat: SEATS[side], ExactEnergy: null, EnergyUnitsRemainder: null, Hand: null, NextPreview: null, Ovations: match.score[side], PendingDraws: null, NextAfterPreview: null };
        const winner = match.win === null ? "None" : match.win < 0 ? "Draw" : SEATS[match.win], reason = match.win === null ? "None" : match.by === "rides" ? overtime() ? "OvertimeOvation" : match.why === "two" ? "SecondOvation" : "RegulationOvations" : match.by === "health" ? "FinalTiebreak" : "TrueDraw";
        const intents = []; for (const id of p.hand) for (let l = 0; l < 3; l++) if (match.can(o.me, id, l)) intents.push({ CardId: numberOf(id), StageId: l, TargetInstanceId: null });
        const at = ms(), now = Date.now(), order = [...p.hand, ...p.q];
        return {
            Match: {
                MatchId: o.id, TimeMs: at, LastEventSequence: high, Overtime: overtime(), Ended: match.win !== null, Winner: winner, EndReason: reason, Blue: half(0), Red: half(1),
                Stages: [0, 1, 2].map(l => ({ StageId: l, IsOpen: match.open[l], Winner: null, ContestedAtCrowd: false, BlueHypeMilli: match.max[1] - match.hp[1][l], RedHypeMilli: match.max[0] - match.hp[0][l], BlueHypeRemainder: 0, RedHypeRemainder: 0, BlueContestDeltaMilli: 0, RedContestDeltaMilli: 0, BlueContestRemainder: 0, RedContestRemainder: 0, BlueOverflowMilli: 0, RedOverflowMilli: 0 })),
                Acts: [], Zones: [], PendingTricks: [],
            },
            ServerUnixMs: now, MatchCommitment: "sha256:rides", ViewerPermutation: o.order[o.me].map(numberOf), ViewerLevels: o.order[o.me].map(id => match.p[o.me].lv[id]), IsFinal: match.win !== null, Winner: winner, EndReason: match.win === null ? "none" : reason,
            SelfLifecycle: { Connected: true, LastActivityAtMs: at, AfkDeadlineAtMs: null, DisconnectedAtMs: null, DisconnectGraceEndsAtMs: null }, CrowdMilliHype: match.max[0], EnergyCap: 10, RegulationMs: 180000, OvertimeEndMs: 300000, EnergyUnitDenominator: 2800, EnergyPhaseMultipliers: [0, 1200, 2400].map(t => match.energyRate(t)),
            ReleaseIdentity: null, LegalIntents: intents, TargetableIntents: intents, CoachOverlay: host.teach ? host.teach.coach() : o.coach || null, Paused: null, MatchTimeAtUnixMs: now, MatchRules: "rides", Rides: { ...K.save(match) }, _order: undefined && order,
        };
    };
    const window_ = after => ({ AfterSequence: after, ThroughSequence: high });
    const tell = () => {
        const from = sent, fresh = seen().filter(e => e.Sequence > from); sent = high; if (fresh.length) say("Events", fresh);
        lastSnapshot = performance.now(); say("Snapshot", host.snapshot()); host.sums.push([match.t, K.sum(match)]);
    };
    const settle = () => {                                   // the ledger's own entries of the ticks that have just been resolved
        let told = false;
        for (const e of match.log.splice(0)) {
            if (e.k === "close") { for (const s of e.w === 2 ? [0, 1] : [e.w]) emit("StageWon", { TimeMs: e.t * 100, Seat: SEATS[s], StageId: e.l }); told = true; }
        }
        for (const [at, name] of [[1200, "main_event"], [1800, ""], [2400, "grand_finale"]]) if (match.t >= at && phase < at) {
            phase = at; if (!name && !overtime()) continue;
            emit(name ? "PhaseChanged" : "OvertimeStarted", { TimeMs: at * 100, ...name ? { Amount: match.energyRate(at), Detail: name } : {} }); told = true;
        }
        if (match.win !== null && !over) { over = true; emit("MatchEnded", { Detail: `winner=${match.win};reason=${match.why}` }); told = true; }
        return told;
    };
    const run = () => {
        if (over) return false; const to = Math.min(match.R.end, Math.floor(ms() / 100)); let told = false;
        const drawn = match.pend.filter(e => e.draw && e.t <= to).map(e => [e.t, e.s]), hands = match.p.map(p => p.hand.slice());
        match.tick(to);
        for (const [t, s] of drawn) { const id = match.p[s].hand.find(x => !hands[s].includes(x)); if (id) { hands[s].push(id); emit("CardDrawn", { TimeMs: t * 100, Seat: SEATS[s], CardId: numberOf(id) }); told = true; } }
        told = settle() || told;
        return !over && host.teach && host.teach.step() || told;
    };
    /* who: the card of the fighter the phone aimed at. The number is somebody else's here: refused (RivalsV2PlayCardRuntimeRequest.TargetCard) */
    host.play = (side, card, stage, target, commandId = `host-${host.plays.length}`, who = null) => {
        if (receipts.has(side + commandId)) return receipts.get(side + commandId);
        /* (an end that this very play finds is told like every other: nothing after it would, and the phone's match stood for ever) */
        const live = !over; run(); if (live && over) tell();
        const c = K.numbered(C, Number(card)), aim = target ? match.find(Number(target)) : undefined; let detail = null, status = "Accepted";
        if (match.win !== null) status = "MatchEnded"; else if (!c || !match.p[side].hand.includes(c.id)) status = "CardNotInHand"; else if (c.cost * match.E > match.p[side].en) status = "InsufficientEnergy";
        else if (!(stage >= 0 && stage < 3)) status = "InvalidStage"; else if (!match.can(side, c.id, stage)) { status = "InvalidStage"; detail = match.open[stage] ? "nobody_to_help" : "stage_closed"; }
        else if (target && c.aimed && (!aim || aim.s === side || aim.l !== stage || who != null && aim.c.n !== who)) { status = "InvalidTarget"; detail = "target_gone"; }
        if (status === "Accepted" && host.teach && side === o.me && !host.teach.guard(c, stage)) { status = "IllegalPlay"; detail = "lesson"; }
        host.plays.push({ t: match.t, side, card: Number(card), stage, target: target || null, status, detail, commandId });
        const receipt = { Status: status, CommandId: commandId, Sequence: host.plays.length, Detail: detail }; receipts.set(side + commandId, receipt);
        if (status !== "Accepted") return receipt;
        /* the server reads its clock once for a whole command (State.TimeMs): a second reading, on a busy machine already in the next tick, would tell a play a tick later than it was made */
        const at = Math.min(ms(), match.t * 100 + 99), lock = aim || match.targets(side, c, stage)[0]; emit("CommandAccepted", { TimeMs: at, Seat: SEATS[side], StageId: stage, CardId: c.n, CommandId: commandId });
        match.play(side, c.id, stage, c.aimed && aim || undefined); match.log.length = 0;
        emit("CardPlayed", { TimeMs: at, Seat: SEATS[side], StageId: stage, InstanceId: (c.aimed || c.target === "pull") && lock ? lock.id : null, CardId: c.n, Amount: c.cost, CommandId: commandId, Level: match.p[side].lv[c.id] });
        host.teach?.played(side, c, stage); tell();
        return receipt;
    };
    // A rival played on the phone sends its choice over the same line as PlayCard.
    host.sendRivalPlay = (card, stage, target) => {
        const game = match;
        carry(0, () => { if (game && match === game && !over) host.play(1 - o.me, card, stage, target); });
    };
    const rival = () => {
        const side = 1 - o.me, now = performance.now(); if (over || o.rival === "none" || now < next) return; next = now + 1200 + rnd() * 2600;
        const can = []; for (const id of match.p[side].hand) for (let l = 0; l < 3; l++) if (match.can(side, id, l)) can.push([id, l]);
        if (can.length && (o.rival === "eager" || match.energy(side) > 5 || rnd() < 0.4)) { const [id, l] = can[Math.floor(rnd() * can.length)]; host.play(side, C[id].n, l, 0); }
    };
    host.hold = yes => { if (yes === (host.heldAt !== null)) return; if (yes) host.heldAt = match.t * 100; else { startedAt = Date.now() + ahead - host.heldAt; host.heldAt = null; } };
    host.link = more => Object.assign(line, more);
    host.mangle = fn => { alarm = fn; };
    host.advance = ticks => { ahead += ticks * 100; if (run()) tell(); else say("Snapshot", host.snapshot()); return match.t; };
    host.state = () => ({ t: match.t, sum: K.sum(match), energy: match.energy(o.me), hand: match.p[o.me].hand.map(numberOf), win: match.win, score: match.score.slice(), hp: match.hp.map(a => a.slice()), army: match.army.map(a => a.map(b => b.map(u => ({ id: u.id, card: u.c.n, hp: u.hp, max: u.max })))) });
    host.sturdy = side => { for (const u of match.army[side].flat()) if (!u.sturdy) { u.sturdy = true; u.max *= 50; u.hp = u.max; u.sh *= 50; } };
    host.stop = () => { clearInterval(timer); match = null; }; // (a next match's join is answered by its own state only)
    host.start = options => {
        /* a second match on the same page is a match of its own: its events count from one, its clock from its start */
        clearInterval(timer); events.length = 0; receipts.clear(); host.plays.length = host.sums.length = 0; high = sent = phase = 0; over = false; host.heldAt = null; line.free = [0, 0];
        o = { me: 0, id: "", levels: 9, seed: 1, rival: "random", beat: 2500, ...options }; rnd = K.rng(K.hash("ride-host", o.seed)); o.id ||= String(window.HypeRivalsMatch?.viewState?.()?.matchId || RR.Match._summary?.match_id || "");
        const deal = () => { for (; ;) { const list = ids.slice(); for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } const d = list.slice(0, 8); if (d.filter(id => !C[id].trick).length >= 3) return d; } };
        const deck = d => d === "deal" ? deal() : (d || DECK).map(x => K.at ? (typeof x === "number" ? K.numbered(C, x).id : x) : x), levels = Array.isArray(o.levels) ? o.levels : [o.levels, o.levels];
        o.order = [deck(o.decks?.[0]), deck(o.decks?.[1])];
        match = new K.Match(C, { ...K.RULES, ...(o.rules || {}) }, { order: o.order[0], deck: o.order[0], level: levels[0] }, { order: o.order[1], deck: o.order[1], level: levels[1] }); match.log = [];
        if (o.ride) { match.max = [o.ride, o.ride]; match.hp = [[o.ride, o.ride, o.ride], [o.ride, o.ride, o.ride]]; }
        o.order = match.p.map(p => [...p.hand, ...p.q]); startedAt = Date.now(); ahead = (o.from || 0) * 100; Object.assign(line, { lag: o.lag || 0, jitter: o.jitter || 0, lost: 0, cut: false });
        if (o.prepare) o.prepare(match); // a match somebody comes back to
        for (const [s, l] of o.painted || []) { match.open[l] = false; match.score[s]++; match.hp[1 - s][l] = 0; } // stages a side has won before
        emit("PhaseChanged", { Amount: 1, Detail: "opening_act" }); run(); sent = high;
        say("Resume", { Snapshot: host.snapshot(), Events: seen(), EventWindow: window_(0) }, true); line.lost = o.lost || 0;
        next = performance.now() + (o.rivalWaits ?? 1500);
        timer = setInterval(() => { if (run()) tell(); else if (performance.now() - lastSnapshot > o.beat && !over) { lastSnapshot = performance.now(); say("Snapshot", host.snapshot()); host.sums.push([match.t, K.sum(match)]); } rival(); }, 50);
        return host.state();
    };
    /* the hub's own answers: a join is answered with the whole state, a play with its receipt */
    const build = window.signalR.HubConnectionBuilder.prototype.build;
    window.signalR.HubConnectionBuilder.prototype.build = function () {
        const connection = build.call(this), invoke = connection.invoke.bind(connection); if (!String(connection.url || "").includes("/api/ws/rivals-match")) return connection;
        connection.invoke = async (method, ...args) => {
            if (!match) return invoke(method, ...args);
            if (method === "PlayCard") {
                connection.invocations.push({ ordinal: connection.invocations.length + 1, method, args: structuredClone(args), atUnixMs: Date.now(), atMonotonicMs: performance.now() });
                const c = args[1] || {}, read = name => c[name] ?? c[name[0].toLowerCase() + name.slice(1)];
                carry(0, () => { const receipt = host.play(o.me, read("CardId"), Number(read("StageId")), read("TargetInstanceId"), String(read("CommandId")), read("TargetCardId")); if (receipt.Status === "Accepted") say("CommandAccepted", receipt); else say("CommandRejected", { MatchId: o.id, Code: "rivals.match.command_rejected", CommandId: receipt.CommandId, Status: receipt.Status, Detail: receipt.Detail }); });
                return null;
            }
            const answer = await invoke(method, ...args);
            if (method === "JoinMatch") { const after = Number(args[1]) || 0, live = !over; run(); if (live && over) tell(); sent = high; say("Resume", { Snapshot: host.snapshot(), Events: seen().filter(e => e.Sequence > after), EventWindow: window_(after) }, true); }
            return answer;
        };
        return connection;
    };
})(); }; if (window.signalR) boot(); else addEventListener("DOMContentLoaded", boot, { once: true }); })();
(() => { const boot = function lessonInPage() {
    const host = rideHost, { C, K } = host, LEFT = 0, MIDDLE = 1, RIGHT = 2;
    const DEAL = ["bruno_the_bear", "confetti_kid", "beach_ball_crew", "balloon_vendor", "spotlight_flick", "sir_slothington", "rocket_rabbit", "popcorn_blast"];
    /* with cards that have jobs the Rabbit paints the tent past everybody: the Pigeons come in its place (RivalsRidesFirstShow.JobsRivalOrder) */
    const RIVAL = [C.jobs ? "pretzel_pigeons" : "rocket_rabbit", "squeaky_mouse", "ferret_duo", "balloon_vendor", "beach_ball_crew", "bruno_the_bear", "confetti_kid", "sir_slothington"];
    const stops = c => !c.trick && !c.raid, hits = c => c.trick && !c.friends && !c.own; // Stops and Hits there; without jobs every fighter and every Trick but a song
    const LAST = { rocket_rabbit: LEFT, pretzel_pigeons: LEFT, squeaky_mouse: RIGHT, ferret_duo: LEFT, balloon_vendor: RIGHT };
    let red = [], blue = [], held = false, brokeAt = null, playing = false;
    const land = t => Math.ceil((t + 3) / 5) * 5, m = () => host.match, fighters = () => m().p[0].hand.map(id => C[id]).filter(c => !c.trick);
    const best = () => fighters().filter(c => stops(c) && c.cost <= m().energy(0) + 1e-6).sort((a, b) => b.cost - a.cost)[0];
    const read = () => {
        if (!blue.length) return "m1"; if (m().open[MIDDLE]) return "m2"; brokeAt ??= m().t;
        const stop = red[0] && blue.find(p => p.l === LEFT && stops(p.c) && p.t >= red[0].t); if (!stop) return "m5";
        const trick = red[1] && blue.find(p => p.l === RIGHT && hits(p.c) && p.t >= red[1].t); if (!trick) return "m6";
        const win = red[3] && blue.find(p => p.l === LEFT && stops(p.c) && p.t >= red[3].t); return win ? "m8" : "m7";
    };
    const askAt = beat => beat === "m1" ? 0 : beat === "m5" && red[0] ? land(red[0].t) + 11 : beat === "m6" && red[1] ? land(red[1].t) + 11 : beat === "m7" && red[3] ? Math.max(land(red[2].t), land(red[3].t)) + 2 : null;
    const asked = beat => { const at = askAt(beat); return at !== null && m().t >= at; };
    const closed = beat => (beat === "m5" || beat === "m7") && !m().open[LEFT] || beat === "m6" && !m().open[RIGHT];
    const allows = (c, l, beat = read()) => beat === "m1" || beat === "m2" ? !c.trick && l === MIDDLE : beat === "m8" || closed(beat) ? true
        : beat === "m6" ? (asked(beat) ? hits(c) && l === RIGHT : !c.trick && l === LEFT) : asked(beat) && stops(c) && l === LEFT;
    const payable = beat => m().p[0].hand.some(id => [0, 1, 2].some(l => m().can(0, id, l) && allows(C[id], l, beat)));
    const answered = (l, trick, from) => blue.find(p => p.l === l && (trick ? hits : stops)(p.c) && p.t >= from).t;
    const plan = beat => beat === "m5" && red.length === 0 ? { t: brokeAt + 15, id: RIVAL[0] } : beat === "m6" && red.length === 1 ? { t: answered(LEFT, false, red[0].t) + 25, id: RIVAL[1] }
        : beat === "m7" && red.length === 2 ? { t: Math.max(answered(RIGHT, true, red[1].t) + 10, best() ? 0 : m().t + 1), id: RIVAL[2] } : beat === "m7" && red.length === 3 ? { t: red[2].t, id: RIVAL[3] } : null;
    /* the earliest moment a hold can begin, in ms: the client's clock never runs past it (hold_horizon_ms) */
    const horizon = beat => {
        const at = askAt(beat); if (at !== null && at > m().t) return at * 100; if (at !== null || beat === "m8") return null;
        if (beat === "m2") { const c = m().copy(); while (c.open[MIDDLE] && c.t < m().t + 600) c.tick(c.t + 1); return c.open[MIDDLE] ? null : (land(c.t + 15) + 11) * 100; }
        const next = plan(beat); return next ? (land(Math.max(m().t, next.t)) + (beat === "m7" ? 2 : 11)) * 100 : null;
    };
    host.teach = {
        guard: (c, l) => allows(c, l),
        played(side, c, l) { (side ? red : blue).push({ t: m().t, c, l }); if (!side && held) { held = false; host.hold(false); } },
        step() {
            if (playing) return false; const beat = read(), next = plan(beat);
            if (!held && next && m().t >= next.t && m().can(1, next.id, LAST[next.id])) { playing = true; host.play(1, C[next.id].n, LAST[next.id], 0); playing = false; return host.teach.step() || true; }
            if (!held && !closed(beat) && asked(beat) && payable(beat)) { held = true; host.hold(true); return true; }
            return false;
        },
        coach() {
            const beat = read(), now = asked(beat) && !closed(beat), flick = m().p[0].hand.includes("spotlight_flick") ? C.spotlight_flick : m().p[0].hand.map(id => C[id]).find(hits);
            const card = beat === "m1" || beat === "m2" || now && beat !== "m6" && beat !== "m8" ? best() : now && beat === "m6" ? flick : null;
            return {
                TutorialId: "first_show", StepId: "tutorial_first_show", Lesson: 1, TitleKey: "", BodyKey: "", PromptKey: { m1: "rivals.rides.first.drag", m2: "rivals.rides.first.more", m5: "rivals.rides.first." + (now ? "stop" : "broke"), m6: now ? "rivals.rides.first.trick" : "", m7: now ? "rivals.rides.first.win" : "" }[beat] || "",
                SuggestedCardId: card ? card.n : null, SuggestedStageId: card ? { m1: MIDDLE, m2: MIDDLE, m5: LEFT, m6: RIGHT, m7: LEFT }[beat] : null, SuggestedTargetInstanceId: null, AvoidStageId: null, CompletionType: "match_win", Completed: m().win === 0, ActiveCueId: "",
                Beat: beat, Held: held, ClockRunning: !held, ClockZeroMs: 0, EnergyRunning: !held, LockedStageId: null, Staging: "rides_first_show_v1", HoldHorizonMs: held ? null : horizon(beat),
            };
        },
    };
    host.lesson = () => ({ beat: read(), held, t: m().t, win: m().win, score: m().score.slice(), energy: m().energy(0), hand: m().p[0].hand.map(id => C[id].n), blue: blue.map(p => [p.t, p.c.id, p.l]), red: red.map(p => [p.t, p.c.id, p.l]), refused: host.plays.filter(p => p.status !== "Accepted").length });
    /* the lesson as it stands, for a page that is loaded again: startLesson({ kept }) goes on from there */
    host.keep = () => JSON.stringify({ t: m().t, held, brokeAt, plays: [...blue.map(p => [p.t, 0, p.c.id, p.l]), ...red.map(p => [p.t, 1, p.c.id, p.l])].sort((a, b) => a[0] - b[0]) });
    host.startLesson = ({ kept, ...given } = {}) => {
        const was = kept ? JSON.parse(kept) : null;
        return host.start({ decks: [DEAL, RIVAL], levels: 1, me: 0, rival: "none", ride: 5600, ...given, ...(was ? { from: was.t, prepare(match) {
            for (const [t, side, id, l] of was.plays) { match.tick(t); match.play(side, id, l); (side ? red : blue).push({ t, c: C[id], l }); }
            match.tick(was.t); match.log.length = 0; brokeAt = was.brokeAt; held = was.held; if (held) host.heldAt = was.t * 100;
        } } : {}) });
    };
}; if (window.rideHost) boot(); else addEventListener("DOMContentLoaded", boot, { once: true }); })();