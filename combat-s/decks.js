/* The ready decks. The first eight are the sample decks (bench/decks.json, preset); the computer rival takes one of them. tag = for whom a deck is, measured:
   Big ones wins 60 to 80% in a beginner's hands, Quick feet and Main tent 16 to 34%, and all three about half in Strong's. pick = strong decks to try to break the game with. */
window.DECK_LIST = [
  { key: 'starter', name: 'Starter', idea: 'The first cards a player owns.', ids: ['rocket_rabbit', 'bruno_the_bear', 'beach_ball_crew', 'confetti_kid', 'sir_slothington', 'balloon_vendor', 'spotlight_flick', 'popcorn_blast'] },
  { key: 'rush', name: 'Quick feet', tag: 'For experts', idea: 'Cheap and fast.', ids: ['rocket_rabbit', 'mailman_sprint', 'ninja_lemur', 'cannonball_coyote', 'snack_cart', 'squeaky_mouse', 'big_splash', 'startle_horn'] },
  { key: 'heavy', name: 'Big ones', tag: 'Easy to play', idea: 'A lot of health.', ids: ['sir_slothington', 'rollercoaster_rex', 'firefly_swarm', 'inferno_tortoise', 'slippery_seal', 'freeze_pop', 'popcorn_blast', 'hype_train'] },
  { key: 'control', name: 'Cool heads', idea: 'Wait, then answer with a Trick.', ids: ['grand_parade', 'strongman_otter', 'shadow_raccoon', 'mailman_sprint', 'big_splash', 'ghost_conductor', 'snowball_toss', 'amp_up'] },
  { key: 'swarm', name: 'Many feet', idea: 'Many small ones behind a big one.', ids: ['beach_ball_crew', 'parade_float', 'snowball_toss', 'firefly_swarm', 'pretzel_pigeons', 'bounce_house', 'inferno_tortoise', 'amp_up'] },
  { key: 'support', name: 'Good friends', idea: 'Fighters that help each other.', ids: ['disco_panda', 'hype_hamster', 'lifeguard_capybara', 'snack_cart', 'bruno_the_bear', 'balloon_vendor', 'encore_flowers', 'spotlight_flick'] },
  { key: 'finale', name: 'Last acts', idea: 'Fighters that hit back when they fall.', ids: ['confetti_kid', 'phoenix_chick', 'ghost_conductor', 'fireworks_tower', 'cannonball_coyote', 'bruno_the_bear', 'startle_horn', 'snowball_toss'] },
  { key: 'circus', name: 'Main tent', tag: 'For experts', idea: 'Push and pull rivals.', ids: ['shove', 'magnet_beam', 'bulldozer_beetle', 'balloon_vendor', 'slippery_seal', 'pretzel_pigeons', 'squeaky_mouse', 'snack_cart'] },
  { key: 'break1', pick: 1, name: 'Frozen party', idea: 'Freeze them. Your hamster grows.', ids: ['slippery_seal', 'snowball_toss', 'bounce_house', 'hype_train', 'blizzard', 'shove', 'big_splash', 'hype_hamster'] },
  { key: 'break2', pick: 1, name: 'Big picnic', idea: 'Heal your team. Then a big parade.', ids: ['shove', 'freeze_pop', 'snack_cart', 'shadow_raccoon', 'firefly_swarm', 'carousel', 'grand_parade', 'fireworks_tower'] },
  { key: 'break3', pick: 1, name: 'Mouse and mammoth', idea: 'Big ones in front.', ids: ['rocket_rabbit', 'squeaky_mouse', 'shove', 'marching_mammoth', 'sir_slothington', 'stink_cloud', 'shadow_raccoon', 'bulldozer_beetle'] },
  { key: 'break4', pick: 1, name: 'Last train', idea: 'Small ones first, then the big train.', ids: ['magnet_beam', 'phoenix_chick', 'drumroll_dog', 'snowball_toss', 'hype_hamster', 'ferret_duo', 'pretzel_pigeons', 'hype_train'] },
];
