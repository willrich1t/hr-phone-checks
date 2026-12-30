//# allFunctionsCalledOnLoad @preserve
/* HYPE RIVALS: the ride match's client, a module of rivals.js. Written by tools/build_rivals_rides_module.mjs from
   RichDog/client/rides/; edit the sources, never this file. */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.rides=function install(app){
const R={app};
/* ---- words.js ---- */
/* The ride match's English, including shared labels, when the player's own words did not come (rivals.js,
   ridesString). Written by tools/build_rivals_rides_texts.mjs; edit RichDog/Rivals/Content/Definitions/LocalizationRides. */
R.Words = Object.freeze({
  "rivals.rides.achievement.clean_sweep.description": "Win a match without losing a tent.",
  "rivals.rides.achievement.clean_sweep.earned": "You won a match without losing a tent.",
  "rivals.rides.card.aim_all": "Hits every rival here at once.",
  "rivals.rides.card.aim_last": "Throws over the others and hits the last rival in the row.",
  "rivals.rides.card.aim_strongest": "Hits the hardest hitter here, wherever it stands.",
  "rivals.rides.card.aim_tent": "Hits only the tent, even past rivals. Stands first in its row.",
  "rivals.rides.card.all_helper": "Sends a helper to every open stage, with {h} health that hits for {n}.",
  "rivals.rides.card.boost_stage": "Your side of one stage hits {n}% harder for {s} s.",
  "rivals.rides.card.bubble_friends": "Blows a soap bubble around every friend here. The first hit only pops the bubble.",
  "rivals.rides.card.bubble_self": "Comes in inside a soap bubble. The first hit only pops the bubble.",
  "rivals.rides.card.charm": "The first rival it knocks out joins your side with {n}% health.",
  "rivals.rides.card.cover": "Covers one of your tents against the next {h} damage. Hits every rival there for {n}.",
  "rivals.rides.card.every_heal": "Every {s} s, heals your team here by {n}.",
  "rivals.rides.card.every_helper": "Every {s} s, sends a helper with {h} health that hits for {n}.",
  "rivals.rides.card.every_hit": "Every {s} s, hits the front rival or the tent for {n}.",
  "rivals.rides.card.every_hit_stage": "Every {s} s, hits every rival here for {n}.",
  "rivals.rides.card.every_stronger": "Every {s} s, its hits grow by {n}.",
  "rivals.rides.card.every_stun": "Every {s} s, stuns the front rival for {t} s.",
  "rivals.rides.card.every_stun_stage": "Every {s} s, stuns every rival here for {t} s.",
  "rivals.rides.card.fighter": "Fighter",
  "rivals.rides.card.fighters_count": "{count} fighters",
  "rivals.rides.card.friends_boost": "Its friends on this stage hit {n}% harder.",
  "rivals.rides.card.guard": "Stands in front of its friends and takes the hits.",
  "rivals.rides.card.heal_stage": "Heals your team on one stage by {n}.",
  "rivals.rides.card.hit_all": "Hits every rival on all stages for {n}.",
  "rivals.rides.card.hit_all_freeze": "Hits every rival on all stages for {n} and freezes them for {s} s.",
  "rivals.rides.card.hit_one": "Hits one rival for {n}.",
  "rivals.rides.card.hit_one_freeze": "Hits one rival for {n} and freezes it for {s} s.",
  "rivals.rides.card.hit_one_push": "Hits one rival for {n} and shoves it to another stage.",
  "rivals.rides.card.hit_one_stun": "Hits one rival for {n} and stuns it for {s} s.",
  "rivals.rides.card.hit_stage": "Hits every rival on one stage for {n}.",
  "rivals.rides.card.hit_stage_seconds": "Hits every rival on one stage for {n} each second, for {s} s.",
  "rivals.rides.card.hit_stage_stun": "Hits every rival on one stage for {n} and stuns them for {s} s.",
  "rivals.rides.card.job_guard": "Protector",
  "rivals.rides.card.job_help": "Supporter",
  "rivals.rides.card.job_hunt": "Hunter",
  "rivals.rides.card.job_long": "Long thrower",
  "rivals.rides.card.job_spray": "Sprayer",
  "rivals.rides.card.job_tent": "Tent painter",
  "rivals.rides.card.land_freeze": "On landing, freezes the front rival for {s} s.",
  "rivals.rides.card.land_heal": "On landing, heals your team here by {n}.",
  "rivals.rides.card.land_helper": "Brings a helper with {h} health that hits for {n}.",
  "rivals.rides.card.land_hit": "On landing, hits the front rival or the tent for {n}.",
  "rivals.rides.card.land_hit_stage": "On landing, hits every rival here for {n}.",
  "rivals.rides.card.land_push": "On landing, shoves the front rival to another stage.",
  "rivals.rides.card.land_stun": "On landing, stuns the front rival for {s} s.",
  "rivals.rides.card.land_stun_stage": "On landing, stuns every rival here for {s} s.",
  "rivals.rides.card.name_phoenix_reborn": "Reborn Phoenix",
  "rivals.rides.card.note_aim_front": "Aim at one, or it takes the front one. Nobody there: the tent.",
  "rivals.rides.card.note_aim_strong": "Aim at one, or it takes the hardest hitter. Nobody there: the tent.",
  "rivals.rides.card.note_all": "Where nobody stands, it hits the tent.",
  "rivals.rides.card.note_boost_stage": "Only the biggest boost counts. Fighters that come later get it too.",
  "rivals.rides.card.note_cover": "A second one makes the cover whole again. They never stack.",
  "rivals.rides.card.note_crowd": "A tent's paint hits every one of them.",
  "rivals.rides.card.note_crowd_first": "A tent's paint hits only one of them at a time.",
  "rivals.rides.card.note_friends_boost": "Only the biggest boost counts. It does not boost itself.",
  "rivals.rides.card.note_guard": "A tent's paint hits its friends too.",
  "rivals.rides.card.note_guard_first": "It takes a tent's paint for its friends too.",
  "rivals.rides.card.note_heal": "Does not refill a shield.",
  "rivals.rides.card.note_pick": "Boosts don't count when it picks a rival.",
  "rivals.rides.card.note_pull": "With no rival elsewhere, it hits the hardest hitter here.",
  "rivals.rides.card.note_push": "It goes where it has fewer friends.",
  "rivals.rides.card.note_seconds": "Hits the tent while nobody stands there. Played there again, it starts from the beginning.",
  "rivals.rides.card.note_shield": "Healing does not refill the shield.",
  "rivals.rides.card.note_spray": "With 4 or more rivals, each one behind the first gets less.",
  "rivals.rides.card.note_stage": "If nobody stands there, it hits the tent.",
  "rivals.rides.card.note_turn": "Needs a rival there. Whoever hits only tents stays in front.",
  "rivals.rides.card.out_back": "When knocked out, comes back once with {h} health.",
  "rivals.rides.card.out_freeze_stage": "When knocked out, freezes every rival here for {s} s.",
  "rivals.rides.card.out_hit": "When knocked out, hits the front rival or the tent for {n}.",
  "rivals.rides.card.out_hit_stage": "When knocked out, hits every rival here for {n}.",
  "rivals.rides.card.out_push": "When knocked out, shoves the front rival to another stage.",
  "rivals.rides.card.out_stun_stage": "When knocked out, stuns every rival here for {s} s.",
  "rivals.rides.card.pull_hit": "Pulls the hardest hitter from another stage here and hits it for {n}.",
  "rivals.rides.card.role_beach_ball_crew": "Three in a row: one takes the hits, all hit back.",
  "rivals.rides.card.role_bruno_the_bear": "Good health, good hits. Works on any stage.",
  "rivals.rides.card.role_drumline_ducks": "Four in a row: hard to clear one by one.",
  "rivals.rides.card.role_ferret_duo": "Two fighters for a small price.",
  "rivals.rides.card.role_firefly_swarm": "Five small ones. A Trick on the whole stage hits them all.",
  "rivals.rides.card.role_piano_llama": "Hits hard. Put somebody big in front of it.",
  "rivals.rides.card.role_pretzel_pigeons": "Two cheap fighters that hold up a big rival.",
  "rivals.rides.card.role_rollercoaster_rex": "Tough and strong, for a high price.",
  "rivals.rides.card.role_sir_slothington": "Lots of health. Stands in front and takes the hits.",
  "rivals.rides.card.role_squeaky_mouse": "Small, cheap and quick to play.",
  "rivals.rides.card.shield": "Its shield takes the first {n} damage.",
  "rivals.rides.card.slow": "A rival it hits gets cold and misses every second hit.",
  "rivals.rides.card.stage_turn": "Stuns every rival on one stage for {s} s, hits each for {n} and turns their row around.",
  "rivals.rides.card.stat_back_health": "Health when back",
  "rivals.rides.card.stat_boost": "Harder hits",
  "rivals.rides.card.stat_extra_hit": "Extra hit",
  "rivals.rides.card.stat_grow": "Hits grow by",
  "rivals.rides.card.stat_heal": "Heal",
  "rivals.rides.card.stat_health": "Health",
  "rivals.rides.card.stat_helper_health": "Helper's health",
  "rivals.rides.card.stat_helper_hit": "Helper's hit",
  "rivals.rides.card.stat_hit": "Hit each second",
  "rivals.rides.card.stat_shield": "Shield",
  "rivals.rides.card.stat_trick_hit": "Hit",
  "rivals.rides.card.step_holds": "Withstands one more hit from {card} (Level {level}).",
  "rivals.rides.card.step_one": "Knocks out {card} (Level {level}) with one hit.",
  "rivals.rides.card.step_sooner": "Knocks out {card} (Level {level}) one hit sooner.",
  "rivals.rides.card.trick": "Trick",
  "rivals.rides.first.broke": "You painted it! Paint one more tent and you win.",
  "rivals.rides.first.done": "Two tents painted. You win!",
  "rivals.rides.first.drag": "Drag a fighter onto a stage!",
  "rivals.rides.first.fighter_now": "Play a fighter now!",
  "rivals.rides.first.more": "It paints their tent! Send one more.",
  "rivals.rides.first.put_left": "Put this card on the left stage!",
  "rivals.rides.first.put_middle": "Put this card on the middle stage!",
  "rivals.rides.first.put_right": "Put this card on the right stage!",
  "rivals.rides.first.ride": "Nobody in front? Then it paints the tent!",
  "rivals.rides.first.stop": "Your tent is hit! Put a fighter here.",
  "rivals.rides.first.tap": "Now tap a stage",
  "rivals.rides.first.tap_middle": "Now tap the middle stage",
  "rivals.rides.first.tent": "Your tent throws paint too!",
  "rivals.rides.first.tie": "One tent each. Paint this one and you win!",
  "rivals.rides.first.trick": "This is a Trick. Drop it on a rival!",
  "rivals.rides.first.trick_now": "Play the Trick now!",
  "rivals.rides.first.wait": "Wait a moment!",
  "rivals.rides.first.win": "Your team needs help here! Send a fighter.",
  "rivals.rides.friend.win_one": "Play cards and fill 1 stage with Hype first to win!",
  "rivals.rides.friend.win_two": "Play cards and fill 2 stages with Hype first to win!",
  "rivals.rides.hype.v2.arena.bumper_boulevard.description": "Heal your team or send in a line of drumming ducks.",
  "rivals.rides.hype.v2.arena.crownfire_coliseum.description": "Heal your fighters with every turn of the carousel.",
  "rivals.rides.hype.v2.arena.finale_fair.description": "Greet every rival on a stage with a blast of dragon fire.",
  "rivals.rides.hype.v2.arena.frostpeak_fair.description": "Play a giant, or land and shove a rival to another stage.",
  "rivals.rides.hype.v2.arena.frostpop_pier.description": "Freeze a rival or send a whole swarm of fireflies.",
  "rivals.rides.hype.v2.arena.galaxy_garage.description": "Protect your friends with a capybara or dazzle the stage with a peacock.",
  "rivals.rides.hype.v2.arena.jungle_parade.description": "Wear down a full stage with a cloud, or play a fighter that comes back once.",
  "rivals.rides.hype.v2.arena.kraken_harbor.description": "Send in a mammoth with a shield to take the hits.",
  "rivals.rides.hype.v2.arena.lantern_hollow.description": "Give your team a burst of stronger hits.",
  "rivals.rides.hype.v2.arena.mascot_workshop.description": "Finish with fireworks that hit every rival on the stage.",
  "rivals.rides.hype.v2.arena.mirror_manor.description": "Call helpers onto the stage, or make every friend there hit harder.",
  "rivals.rides.hype.v2.arena.ride_queue_junction.description": "Freeze a rival or shove it to another stage.",
  "rivals.rides.hype.v2.arena.robot_arcade.description": "Hit rivals on all stages at once, or pull one over from another stage.",
  "rivals.rides.hype.v2.arena.snack_street.description": "Cheap cards are quick to play, and a loud horn stuns a whole stage.",
  "rivals.rides.hype.v2.arena.snow_carnival.description": "Bring a parade float and a helper to the stage.",
  "rivals.rides.hype.v2.arena.splash_lagoon.description": "Raise a shield, make a big splash, and drum on every rival on a stage.",
  "rivals.rides.hype.v2.arena.starter_park.description": "Meet your first fighters and Tricks, and learn to paint tents.",
  "rivals.rides.hype.v2.arena.sugar_rush_square.description": "Bring a hard hitter, or send two small fighters at once.",
  "rivals.rides.hype.v2.card.big_splash.flavor": "The front row was warned. The rival was not.",
  "rivals.rides.hype.v2.card.blizzard.flavor": "Every rival gets the same very cold forecast.",
  "rivals.rides.hype.v2.card.encore_flowers.flavor": "Fresh petals can keep a tired friend blooming.",
  "rivals.rides.hype.v2.card.ghost_conductor.flavor": "Even the rivals know the tune.",
  "rivals.rides.hype.v2.card.hype_hamster.flavor": "The wheel gets faster when everybody cheers.",
  "rivals.rides.hype.v2.card.lifeguard_capybara.flavor": "Calm under pressure, generous with first aid.",
  "rivals.rides.hype.v2.card.ninja_lemur.flavor": "One fast strike and not one wasted shadow.",
  "rivals.rides.hype.v2.card.slippery_seal.flavor": "A little slide is part of the show.",
  "rivals.rides.hype.v2.card.snow_cone_yeti.flavor": "Cold outside, warm heart, very icy handshake.",
  "rivals.rides.hype.v2.card.stink_cloud.flavor": "The audience stays. The rivals reconsider.",
  "rivals.rides.hype.v2.ui.end_reason_final_tiebreak": "More tent health left",
  "rivals.rides.hype.v2.ui.end_reason_overtime_ovation": "More painted tents in overtime",
  "rivals.rides.hype.v2.ui.end_reason_regulation_ovations": "More painted tents when time ran out",
  "rivals.rides.hype.v2.ui.ovations": "Painted tents",
  "rivals.rides.hype.v2.ui.standing_ovation": "Tent painted",
  "rivals.rides.hype.v2.ui.total_open_stage_hype": "Tent health left",
  "rivals.rides.job.against_charm": "Against it: send a small fighter first. Only the first one it knocks out changes sides.",
  "rivals.rides.job.against_cold": "Against it: several fighters. It slows only one at a time.",
  "rivals.rides.job.against_guard": "Against it: a long thrower hits over it.",
  "rivals.rides.job.against_help": "Against it: aim a Trick at it. When it is gone, so is its help.",
  "rivals.rides.job.against_hunt": "Against it: many small fighters. It hits only one at a time.",
  "rivals.rides.job.against_long": "Against it: send a cheap fighter after your best one. The last in the row takes its hits.",
  "rivals.rides.job.against_spray": "Against it: one big fighter is better than many small ones.",
  "rivals.rides.job.against_tent": "Against it: send a fighter that hits the front rival. Tent painters never hit back.",
  "rivals.rides.job.heading": "Fighter jobs",
  "rivals.rides.result.bell_health": "Tent health at the bell",
  "rivals.rides.result.best_fighter": "Your best fighter",
  "rivals.rides.result.both_broke": "Both painted",
  "rivals.rides.result.damage": "{n} damage",
  "rivals.rides.result.knockouts": "{count} knockouts",
  "rivals.rides.result.knockouts_few": "{count} knockouts",
  "rivals.rides.result.knockouts_many": "{count} knockouts",
  "rivals.rides.result.knockouts_one": "{count} knockout",
  "rivals.rides.result.line_draw": "The park gets both colors!",
  "rivals.rides.result.line_lost": "Red gets the last splash!",
  "rivals.rides.result.line_lost_bell": "Red wins at the bell!",
  "rivals.rides.result.line_won": "The park opens in blue!",
  "rivals.rides.result.line_won_bell": "Blue wins at the bell!",
  "rivals.rides.result.rival_broke": "Your tent was painted",
  "rivals.rides.result.rival_one": "Your rival painted one tent.",
  "rivals.rides.result.rival_three": "Your rival painted all three tents.",
  "rivals.rides.result.rival_two": "Your rival painted two tents.",
  "rivals.rides.result.same_health": "Same score. Same tent health.",
  "rivals.rides.result.stage_health": "On stage {stage}, your rival\u2019s tent has {rival} health left and yours has {you}.",
  "rivals.rides.result.standing": "Still standing",
  "rivals.rides.result.watch": "Watch the moment",
  "rivals.rides.result.you_broke": "You painted it",
  "rivals.rides.result.you_one": "You painted one tent.",
  "rivals.rides.result.you_three": "You painted all three tents.",
  "rivals.rides.result.you_two": "You painted two tents.",
  "rivals.rides.screen.both_broke": "Both tents painted",
  "rivals.rides.screen.breaks_ride": "Paints the tent",
  "rivals.rides.screen.card_back": "Card put back",
  "rivals.rides.screen.card_chosen": "{card} is chosen. Choose a stage.",
  "rivals.rides.screen.card_cost": "{card}, {n} Energy",
  "rivals.rides.screen.deck_no_fighters": "No fighters in this deck. Add a few, they paint the tents.",
  "rivals.rides.screen.double_knockout": "Double knockout!",
  "rivals.rides.screen.energy_back": "{n} Energy back",
  "rivals.rides.screen.energy_full": "Full! Play a card",
  "rivals.rides.screen.every_second_for": "every second, {s} s",
  "rivals.rides.screen.freezes_for": "Freezes {s} s",
  "rivals.rides.screen.frozen_for": "Frozen {s} s",
  "rivals.rides.screen.goal": "Paint 2 of the 3 tents",
  "rivals.rides.screen.health": "{n} health",
  "rivals.rides.screen.hits_for": "Hits for {n}",
  "rivals.rides.screen.in_bubble": "In a soap bubble",
  "rivals.rides.screen.last_minute": "Last minute! More painted tents wins",
  "rivals.rides.screen.needs_energy": "{n} Energy needed",
  "rivals.rides.screen.no_fighter_here": "No fighter of yours here",
  "rivals.rides.screen.no_other_stage": "No other stage",
  "rivals.rides.screen.no_rival_here": "No rival here",
  "rivals.rides.screen.rival_broke": "Your tent is painted",
  "rivals.rides.screen.rival_fighter": "Rival {card}",
  "rivals.rides.screen.rival_ride_health": "The rival's tent has {n} of {m} health",
  "rivals.rides.screen.score_rival": "Your rival painted {n} of {m} tents",
  "rivals.rides.screen.score_you": "You painted {n} of {m} tents",
  "rivals.rides.screen.shield": "Shield {n}",
  "rivals.rides.screen.slowed_for": "Cold {s} s",
  "rivals.rides.screen.stage_closed": "Stage closed",
  "rivals.rides.screen.stunned_for": "Stunned {s} s",
  "rivals.rides.screen.stuns_for": "Stuns {s} s",
  "rivals.rides.screen.target_gone": "Target gone",
  "rivals.rides.screen.tent_covered": "The tent is covered",
  "rivals.rides.screen.triple_knockout": "Triple knockout!",
  "rivals.rides.screen.you_broke": "You painted a tent!",
  "rivals.rides.screen.you_fall_in": "You fall in {s} s",
  "rivals.rides.screen.you_hold": "You hold {s} s",
  "rivals.rides.screen.you_win_here": "You win here",
  "rivals.rides.screen.your_fighter": "Your {card}",
  "rivals.rides.screen.your_ride_health": "Your tent has {n} of {m} health",
  "rivals.rides.story.blue": "Blue!",
  "rivals.rides.story.goal_1": "Paint two rival tents to win.",
  "rivals.rides.story.goal_2": "The winner picks the park's color!",
  "rivals.rides.story.open_1": "The park opens tomorrow!",
  "rivals.rides.story.open_2": "Two circuses offered to paint it.",
  "rivals.rides.story.pick_1": "Bruno picked blue. Rocket picked red.",
  "rivals.rides.story.pick_2": "So they started a paint fight!",
  "rivals.rides.story.red": "Red!",
  "rivals.rides.story.title": "Paint the Park",
  "rivals.rides.tip.apart": "Drop your Tricks where a fighter of yours needs help.",
  "rivals.rides.tip.bare": "One of your tents was hit for {s} s with nobody in front. Put a fighter there sooner.",
  "rivals.rides.tip.dear": "Your deck costs a lot of Energy. A few cheaper cards help you answer in time.",
  "rivals.rides.tip.falls": "Some of your fighters fell at once. Put a strong one in front first.",
  "rivals.rides.tip.late": "Your first card came after {s} s. With nobody in front, an early fighter paints their tent.",
  "rivals.rides.tip.notrick": "You played no Trick. One Trick on many rivals can save a stage.",
  "rivals.rides.tip.onride": "{n} of your Tricks hit only a tent. They do more when you drop them on rivals.",
  "rivals.rides.tip.three": "You fought on all three stages. Two painted tents win, so let one stage go.",
  "rivals.rides.tip.waste": "{n} Energy went to waste because the bar was full. Play a card before it fills up.",
  "rivals.rides.tip.win_here": "Put a strong fighter in front and a hard hitter behind it.",
  "rivals.rides.ui.aim_at_rival_act": "Aim at a rival fighter",
  "rivals.rides.ui.card_type_attraction": "Fighter",
  "rivals.rides.ui.card_type_performer": "Fighter",
  "rivals.rides.ui.emotes_tab_help_signature": "level up the fighter",
  "rivals.rides.ui.first_show_tip_answer": "When a rival hits your tent, put a fighter in front of it.",
  "rivals.rides.ui.first_show_tip_build": "Drop your fighter where your team needs help.",
  "rivals.rides.ui.first_show_tip_second": "One tent painted. Two win the match, so paint another one next time.",
  "rivals.rides.ui.house_boss_bonus_missed_stage": "Paint a tent to earn the bonus star",
  "rivals.rides.ui.house_boss_bonus_rule": "Bring {needed} of these and paint a tent for one extra star, once a battle.",
  "rivals.rides.ui.house_boss_line_boss_stage": "{boss} painted a tent. Keep going!",
  "rivals.rides.ui.house_boss_line_you_stage": "You painted a tent! {boss} did not see that coming.",
  "rivals.rides.ui.house_boss_star_rule": "One star for every tent you paint",
  "rivals.rides.ui.house_chest_empty": "Paint a tent to start your chest.",
  "rivals.rides.ui.house_week_over_no_chest": "No Boss Chest this time. Paint a tent next week to earn one.",
  "rivals.rides.ui.how_to_play_danger_body": "Put a fighter in front of it, or drop a Trick on the rival.",
  "rivals.rides.ui.how_to_play_danger_title": "Your tent is hit",
  "rivals.rides.ui.how_to_play_energy_body": "Each card costs Energy. You start with 5 and can hold 10. It fills up by itself, twice as fast in the last minute.",
  "rivals.rides.ui.how_to_play_performers_body": "Drag a fighter onto a stage, or tap it, then the stage. Your fighter starts throwing on its own.",
  "rivals.rides.ui.how_to_play_performers_title": "Fighters",
  "rivals.rides.ui.how_to_play_pictures": "Paint 2 of 3 tents",
  "rivals.rides.ui.how_to_play_tricks_body": "Drag a Trick over a stage and let go. You can drop some Tricks right on a rival.",
  "rivals.rides.ui.how_to_play_winning_body": "After 3 minutes, more painted tents wins. A tie? The next painted tent wins. After 5 minutes, more tent health wins.",
  "rivals.rides.ui.loss_lesson_clock": "Time ran out with them one tent ahead. Paint one tent before you start on the next.",
  "rivals.rides.ui.loss_lesson_more_cards": "Only a few of your cards were played. Every fighter keeps hitting, so keep them coming.",
  "rivals.rides.ui.loss_lesson_outpaced": "They painted two tents first. Put a fighter in front of every rival that hits your tent.",
  "rivals.rides.ui.loss_lesson_overtime": "Overtime decided it: the next painted tent wins the match. Put your cards where a tent is almost painted.",
  "rivals.rides.ui.loss_lesson_sudden_death": "They painted a tent first, and in Sudden Death one tent wins. Put a fighter in front as soon as your tent is hit.",
  "rivals.rides.ui.loss_lesson_trick": "A rival hit your tent on stage {stage} while you held a Trick. Drop it on that rival next time.",
  "rivals.rides.ui.loss_lesson_two_stages": "Your cards were spread over all three stages. Two painted tents win, so let one stage go.",
  "rivals.rides.ui.matchmaking_finding_2": "Asking around the park...",
  "rivals.rides.ui.mode_sudden_death_sub": "Own deck. The first painted tent wins the match.",
  "rivals.rides.ui.offer.encore.card": "{card} hit hardest on Stage {stage}. Copies still needed for Level {level}: {n}.",
  "rivals.rides.ui.offer.encore.card_ready": "{card} hit hardest on Stage {stage}. Level {level} is ready.",
  "rivals.rides.ui.offer.encore.eyebrow": "Well played!",
  "rivals.rides.ui.offer.encore.lede": "It did {n} of your {crowd} damage on Stage {stage}. Copies still needed for Level {level}: {copies}.",
  "rivals.rides.ui.offer.encore.lede_ready": "It did {n} of your {crowd} damage on Stage {stage}. Level {level} is ready.",
  "rivals.rides.ui.offer.headliner.card": "{card} hit you hardest on Stage {stage}. You own its answer.",
  "rivals.rides.ui.offer.headliner.eyebrow": "Their best fighter",
  "rivals.rides.ui.offer.headliner.lede": "Their {card} did {n} of their {crowd} damage on Stage {stage}.",
  "rivals.rides.ui.offer.whatif.card": "{card} at Level {level} paints their tent on Stage {stage}.",
  "rivals.rides.ui.offer.whatif.lede": "Same plays, {card} at Level {level}: you paint their tent on Stage {stage} at {time}, {n} s before they paint yours.",
  "rivals.rides.ui.offer.whatif.status_theirs": "They painted your tent at {time}.",
  "rivals.rides.ui.offer.whatif.status_yours": "You paint theirs at {time} and win the match.",
  "rivals.rides.ui.onboarding_story": "Paint two tents to beat Coach Bravo.",
  "rivals.rides.ui.opening_win_one_stage": "Paint 1 tent",
  "rivals.rides.ui.opening_win_two_stages": "Paint 2 tents",
  "rivals.rides.ui.recap_tip_more_cards": "Play more cards. Every fighter keeps hitting.",
  "rivals.rides.ui.recap_tip_trick": "Save a Trick for the rival that hits your tent.",
  "rivals.rides.ui.recap_tip_two_stages": "Focus on two tents. You only need two.",
  "rivals.rides.ui.recap_tip_won": "Two painted tents, one win. That's the whole game!",
  "rivals.rides.ui.result_share_win_2": "Two tents painted in Hype Rivals! Your turn now. Come and play me:",
  "rivals.rides.ui.result_share_win_3": "Another win in Hype Rivals! Who's next? Challenge me:",
  "rivals.rides.ui.rules_fill_body": "Clear the rivals from a stage so your fighters can paint their tent.",
  "rivals.rides.ui.rules_fill_title": "Paint the rival's tent",
  "rivals.rides.ui.rules_stages_body": "Each of you has a tent on every stage.",
  "rivals.rides.ui.rules_tent_body": "A tent throws paint at every rival on its stage.",
  "rivals.rides.ui.rules_tent_first_body": "A tent throws paint at the front rival on its stage.",
  "rivals.rides.ui.rules_win_title": "Paint 2 tents",
  "rivals.rides.ui.trophy_why_level": "Equal on painted tents"
});

/* ---- cards.js ---- */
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

/* ---- core.js ---- */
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

/* ---- model.js ---- */
/* The match as this player sees it now: the server's last word, played on by the same rules to this very moment.

   The server sends a snapshot now and then and every CardPlayed as it takes one. Between them this file keeps the match
   running itself (R.Core). `base` is the server's last snapshot, `plays` are the cards the server has taken since,
   `mine` are this player's cards it has not answered yet, and `live` is all of that, played on to now.
   - A play that arrives late belongs to a moment that is already over: `live` is worked out again from `base` with the
     play in its place, and the log tells only what was not told before.
   - A card of one's own leaves the hand and is on its way at once, but it does nothing before the server has said yes:
     until then its moment moves on (hold). So no fighter ever lands that has to be taken away again, and a fighter's id
     is always the server's.
   - Every snapshot is compared with the match kept here (R.Core.sum). A difference takes the server's state; what
     changed place keeps its picture (renamed), and nothing is told twice.

   create({ me, cards, clock, ceiling, send, delay }) answers
     take(snapshot)               { rides, seq, heard, own: { energy, units, hand, queue, levels }, final }
     event(e)                     { seq, t (ms), side, card, stage, target, level }: a CardPlayed of the server
     play(card, stage, target)    { ok, why, n, wait }
     cancel(card)                 takes back a card that still waits for its Energy
     frame(now)                   { m, part, log, renamed, lostTargets, refused, waiting, me }
     forecast(card, stage, target)   what this drop would do now (R.Aim.look)
     record()                     what R.Replay needs of a match that is over: { cards, rules, me, snaps, plays, final }
     dispose()
   clock() is the match time in ms, ceiling() a pause or lesson's last allowed ms.
   send(card, stage, target, who) answers a promise of { accepted, error_key }, delay() is about how long a card takes to
   the server, in ms. Cards are named by their public numbers. who: the card of the fighter the player aimed at. A helper
   this file has let arrive by itself can have a number that the server gives to somebody else, when a card of the rival is
   still on its way here: then the server says no instead of hitting the wrong one. */
R.Model = (function () {
  'use strict';
  const K = R.Core, TICK = 100;
  const FRESH = 15;       // ticks: what happened longer ago is not told any more, the board just stands right
  const SAME = 30;        // ticks: a late card moves the end of a fighter or a ride by no more than this
  const ONCE = new Set(['in', 'out', 'close']);
  const JUMP = 1500;      // ms: a clock that ran this far ahead is set back, any less it waits
  const LEAD = [30, 900]; // ms: how long after the tap a card may be thought to reach the server
  const FAR = 1000;       // ms: every word of the server is this old when it comes: then this clock is wrong, not the link
  const KEPT = 80;        // ticks between two of the server's words that are kept for a replay
  const GIVE_UP = 30;     // ticks: a waiting card that still cannot be paid goes back

  function create({ me, cards, rules, clock, ceiling = () => Infinity, send, delay }) {
    const C = cards || K.compile(), card = (n) => K.numbered(C, n);
    let base = null, baseSeq = -1, live = null, raw = null, final = false, gone = false;
    let plays = [], mine = [], log = [], renamed = null, lostTargets = null, refused = [];
    const past = { snaps: [], plays: [], final: null };
    let shown = 0, last = null, lead = null, keys = 0, trim = 0, ages = [];
    const told = new Map(), names = new Map(), played = new WeakMap(), count = { drift: 0, gaps: 0, redone: 0, late: 0, snapshots: 0 };
    const view = { m: null, part: 0, log, renamed: null, refused, waiting: null, me };
    const find = (m, id) => { for (const side of m.army) for (const a of side) for (const u of a) if (u.id === id) return u; return null; };
    const each = (m, f) => { for (const side of m.army) for (const a of side) for (const u of a) f(u); };

    /* ---- what was told. An entry is known by what it says, not by the ids in it: a late play can give a fighter
       another id. A play is told by the hand that made it (say), so it is never told twice either. ---- */
    const identity = (s, id, t, i) => `${s}:${id}:${t}:${i || 0}`;
    const nameOf = (u) => identity(u.s, u.c.id, u.start, u.i);
    const who = (id) => (id ? names.get(id) || `#${id}` : '');
    function tell(m) {
      const list = m.log; if (!list || m.read === list.length) return;
      each(m, (u) => { if (!names.has(u.id)) names.set(u.id, nameOf(u)); });
      for (let i = m.read || 0; i < list.length; i++) {
        const e = list[i]; if (e.told) continue;
        e.told = true;
        if (e.k === 'in') names.set(e.u, identity(e.s, e.id, e.t, e.i)); // even if already gone by the end of this replay
        if (e.k === 'play') { const p = played.get(e); if (p) { p.said = true; played.delete(e); } }
        const once = ONCE.has(e.k); // happens once to a fighter or a ride: a moment sooner or later is still the same
        const k = [once ? '' : e.t, e.k, who(e.u), e.s, e.l, once ? '' : e.id, e.why, e.by, once ? '' : e.w, e.from].join('|');
        // Two helpers can have the same kind, owner, stage and arrival tick. Count both on every replay.
        const n = m.said.get(k) || 0; m.said.set(k, n + 1);
        const had = told.get(k); if (had && had.n > n && Math.abs(had.t - e.t) <= SAME) { had.t = e.t; continue; }
        told.set(k, { n: n + 1, t: e.t });
        if (e.t >= m.t - FRESH) log.push(e);
      }
      m.read = list.length;
    }
    /* the entry a play has just written: told once for the whole life of that play */
    function say(m, from, p) { if (!m.log) return; for (let i = from; i < m.log.length; i++) if (m.log[i].k === 'play') { if (p.said) m.log[i].told = true; else played.set(m.log[i], p); } }

    /* ---- one step. Everything of a tick is over before a card played at that tick is taken. ---- */
    function put(m, p) { const n = m.log ? m.log.length : 0; m.order(p.side, p.card, p.stage, p.target, p.level); say(m, n, p); }
    function lay(m, x) {
      const had = new Set(m.pend), n = m.log ? m.log.length : 0;
      if (!m.open[x.stage] || m.order(me, x.card, x.stage, x.target, x.level) === false) return;
      say(m, n, x);
      x.e = m.pend.find((e) => !had.has(e) && e.s === me) || null;
      hold(m, x);
    }
    /* nothing of an unanswered card happens: a Trick waits by a tick, a fighter by a beat */
    function hold(m, x) {
      const e = x.e; if (!e) return;
      const step = e.c.trick ? 1 : m.R.beat; let t = Math.max(e.t, x.due);
      while (t < m.t + 2) t += step;
      x.due = t;
      if (t !== e.t) { const i = m.pend.indexOf(e); if (i < 0) { x.e = null; return; } m.pend.splice(i, 1); e.t = t; m.book(e); }
    }
    function walk(m, to, list, own) {
      for (let i = 0; ;) {
        for (; i < list.length && list[i].t <= m.t; i++) if (!m.got.has(list[i].seq)) { m.got.add(list[i].seq); put(m, list[i]); }
        if (own) for (const x of mine) if (x.sent && x.on !== m) { if (x.at <= m.t) { x.on = m; x.e = null; lay(m, x); } }
        if (m.t >= to || m.win !== null) return m;
        if (own) for (const x of mine) if (x.on === m) hold(m, x);
        m.tick(m.t + 1);
      }
    }
    function fresh(m, tells) { m.log = tells ? [] : null; m.read = 0; m.said = new Map(); m.got = new Set(); return m; }
    /* Several late plays can arrive together. Rebuild from the last snapshot, but only publish
       the final replay when drawing or taking the next snapshot. */
    function redo(to, gap = false) {
      const old = live; live = fresh(base.copy(), true); count.redone++;
      names.clear(); each(live, (u) => names.set(u.id, nameOf(u))); // a replay may remove a fighter before its log is read
      walk(live, Math.max(to, base.t), plays, true);
      if (old) {
        const was = new Map(), map = new Map();
        each(old, (u) => {
          const k = nameOf(u);
          if (!was.has(k)) was.set(k, { before: [], after: [] });
          was.get(k).before.push(u.id);
        });
        each(live, (u) => was.get(nameOf(u))?.after.push(u.id));
        // Helpers of two identical attractions can arrive together. Pair them in creation order,
        // never by lane order. If one fell, do not rename it to the surviving helper.
        for (const { before, after } of was.values()) {
          if (before.length !== after.length) {
            // A replacement snapshot without its events cannot say which of two simultaneous
            // helpers was lost if their numbers also shifted. Never guess with the player's Energy.
            if (gap && after.length && old.uid !== live.uid) {
              for (const x of mine) if (!x.sent && before.includes(x.target)) x.targetLost = true;
              if (!lostTargets) lostTargets = new Set();
              if (view.m) each(view.m, (u) => {
                if (before.includes(renamed?.get(u.id) ?? u.id)) lostTargets.add(u.id);
              });
            }
            continue;
          }
          if (before.length > 1) { before.sort((a, b) => a - b); after.sort((a, b) => a - b); }
          for (let i = 0; i < before.length; i++) if (before[i] !== after[i]) map.set(before[i], after[i]);
        }
        if (map.size) {
          // A Trick waiting for Energy is still ours to aim. A command already on the wire keeps its original target.
          for (const x of mine) if (!x.sent && map.has(x.target)) x.target = map.get(x.target);
          /* twice before one picture: the picture knows only the first numbers. A number in between that somebody else has had
             on the last picture is left out, or that fighter would be taken for the other one. */
          const all = new Map(), were = renamed || all, between = new Set(were.values());
          for (const [a, b] of were) all.set(a, map.get(b) ?? b);
          for (const [a, b] of map) if (!were.has(a) && !between.has(a)) all.set(a, b);
          renamed = all;
        }
      }
    }

    /* ---- the server ---- */
    /* The clock is asked, and then held against what the server says. Something that has happened cannot lie in the
       future, so a clock behind it moves up at once; one that is ahead shows in everything coming late, and moves back. */
    const now = () => clock() + trim;
    function heard(t) {
      const age = now() - t, at = clock();
      if (age < 0) { trim -= age; ages = []; return; }
      ages.push([at, age]); if (ages.length > 12) ages.shift();
      if (ages.length < 5 || at - ages[0][0] < 3000) return;
      const least = Math.min(...ages.map((a) => a[1]));
      if (least > FAR) { trim -= least - 200; ages = []; }
    }
    const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
    function take(s) {
      if (gone || !s || !s.rides || s.rides === raw) return;
      if (base && (s.seq < baseSeq || s.seq === baseSeq && s.rides.t < base.t)) return;
      raw = s.rides; count.snapshots++;
      if (base && s.heard === false) past.gap = true; // a missed card can disappear from the checksum when its stage closes
      if (s.final) past.final = s; else if (!past.snaps.length || s.rides.t - past.snaps[past.snaps.length - 1].rides.t >= KEPT) past.snaps.push(s);
      if (!s.final) heard(Math.max(s.rides.t * TICK, s.at || 0));
      const T = s.rides.t, next = K.load(s.rides, C, { me, ...s.own }, rules);
      final = final || !!s.final;
      if (!live) { base = next; baseSeq = s.seq; plays = plays.filter((p) => p.seq > s.seq); shown = T * TICK; redo(T); tell(live); log.length = 0; return; }
      const here = walk(fresh(base.copy()), T, plays.filter((p) => p.seq <= s.seq));
      const agree = here.t === T && K.sum(here) === s.rides.sum;
      // Never display guessed blows on the way to a snapshot that already disproves them.
      if (agree) { if (live.t < T) walk(live, T, plays, true); tell(live); }
      if (!agree) {
        // A corrected snapshot may be the replay's starting point, even when the last checksum agrees.
        past.gap = true;
        if (s.heard === false) count.gaps++;
        else { count.drift++; differs(here, s); }
      }
      const a = here.p[me], b = next.p[me], left = mine.length;
      if (agree && a.q.length === b.q.length) b.q.forEach((k, i) => { if (k === null) b.q[i] = a.q[i]; }); // the server names only the next cards; the rest is known from the cards that were played
      const owned = agree && a.en === b.en && same(a.hand, b.hand) && same(a.q, b.q), hand = new Set(s.own.hand);
      if (s.heard === false) mine = mine.filter((x) => !x.sent || hand.has(x.card)); // it is in this snapshot, its event was lost
      if (final) mine = [];
      base = next; baseSeq = s.seq; plays = plays.filter((p) => p.seq > s.seq);
      for (const [k, v] of told) if (v.t < T - SAME) told.delete(k);
      shown = Math.max(shown, T * TICK);
      if (!owned || left !== mine.length) redo(live.t, !agree);
    }
    function differs(here, s) {
      if (count.drift > 3) return;
      try { console.warn('[rides] the match kept here differs from the server', JSON.stringify({ t: s.rides.t, seq: s.seq, sum: s.rides.sum, server: s.rides, here: K.save ? K.save(here) : null })); } catch (_) { /* nothing to tell */ }
    }
    function event(e) {
      if (gone || !e) return;
      if (!past.plays.some((p) => p.seq === e.seq)) past.plays.push({ seq: e.seq, t: Math.floor(e.t / TICK), side: e.side, card: e.card, stage: e.stage, target: e.target || 0, level: e.level });
      if (e.seq <= baseSeq || plays.some((p) => p.seq === e.seq)) return;
      const p = { seq: e.seq, t: Math.floor(e.t / TICK), side: e.side, card: e.card, stage: e.stage, target: e.target || 0, level: e.level, said: false };
      plays.push(p); plays.sort((a, b) => a.seq - b.seq); if (live) heard(e.t);
      let own = null;
      if (e.side === me) {
        own = mine.find((x) => x.sent && x.card === e.card) || null;
        if (own) { p.said = own.said; mine = mine.filter((x) => x !== own); learn(e.t - own.tap); }
      }
      if (!live) return;
      if (own && p.t > live.t) { shown = Math.max(shown, p.t * TICK); redo(p.t); } // the server is a little further than this clock thought
      else if (p.t <= live.t) { if (!own) count.late++; redo(live.t); }
    }
    function learn(ms) { const v = Math.min(LEAD[1], Math.max(LEAD[0], ms)); lead = lead === null ? v : lead + (v - lead) * (v > lead ? 0.6 : 0.25); }
    const leadMs = () => (lead !== null ? lead : Math.min(LEAD[1], Math.max(LEAD[0], (delay ? Number(delay()) || 0 : 0) + 20)));

    /* ---- this player ---- */
    function play(n, stage, target) {
      const c = card(n);
      if (!live || final || live.win !== null) return { ok: false, why: 'over' };
      if (!c || !live.p[me].hand.includes(c.id)) return { ok: false, why: 'away' };
      // A server correction can arrive between the last picture and pointerup. The finger
      // and the preview still name the fighter in that picture. Translate exactly once.
      if (target && c.aimed && view.m && view.m !== live) {
        if (lostTargets?.has(target)) return { ok: false, why: 'gone' };
        const seen = find(view.m, target);
        target = renamed?.get(target) ?? target;
        const now = find(live, target);
        if (!seen || !now || nameOf(seen) !== nameOf(now)) return { ok: false, why: 'gone' };
      }
      const no = R.Aim.refusal(live, me, c, stage, target);
      if (no) return { ok: false, why: no.why, n: no.n || 0 };
      mine = mine.filter((x) => x.sent); // one card at a time waits for its Energy
      const x = { key: ++keys, card: n, stage, target: c.aimed ? target || 0 : 0, level: live.p[me].lv[c.id] || 1, sent: false, said: false, since: live.t, at: 0, due: 0, tap: 0, e: null, on: null };
      if (x.target) x.targetName = nameOf(find(live, x.target));
      mine.push(x); push();
      return { ok: true, key: x.key, wait: x.sent ? 0 : R.Aim.wait(live, me, c) };
    }
    function push() {
      const x = mine.find((q) => !q.sent); if (!x || live.win !== null) return;
      const c = card(x.card);
      if (!live.p[me].hand.includes(c.id)) { back(x, { why: 'away', silent: true }); return; } // played meanwhile from this account's other screen
      const no = R.Aim.refusal(live, me, c, x.stage, x.target);
      if (no || live.t - x.since > GIVE_UP) { back(x, no || { why: 'late' }); return; } // (a phone that slept: the Energy is long there)
      if (x.target && (x.targetLost || x.targetName !== nameOf(find(live, x.target)))) { back(x, { why: 'gone' }); return; } // a different fighter now has that number
      if (R.Aim.wait(live, me, c) > 0) return;
      x.sent = true; x.tap = shown; x.at = live.t;
      const at = Math.floor((shown + leadMs()) / TICK), b = live.R.beat;
      x.due = c.trick ? at + live.R.trick : Math.ceil((at + live.R.settle - 2) / b) * b;
      walk(live, live.t, plays, true); tell(live);
      Promise.resolve(send(x.card, x.stage, x.target, x.target ? find(live, x.target)?.c.n ?? null : null)).then((a) => answer(x, a), () => answer(x, null));
    }
    function answer(x, a) {
      if (gone || !mine.includes(x) || a && a.accepted) return; // taken: its CardPlayed says when
      // Both direct transports already sound a refusal. A play retired by the last snapshot is silent.
      back(x, { why: 'server', key: a && a.error_key || '', sounded: a?.transport === 'signalr' || a?.transport === 'rest',
        silent: !a || !!a.voided || !!a.abandoned || !!a.final || !!a.match_ended });
    }
    function back(x, no) {
      mine = mine.filter((q) => q !== x);
      refused.push({ card: x.card, stage: x.stage, target: x.target, waited: !x.sent, ...no });
      if (x.on && x.on === live) redo(live.t);
    }
    function cancel(n) { const x = mine.find((q) => !q.sent && (!n || q.card === n)); if (!x) return false; mine = mine.filter((q) => q !== x); return true; }

    /* ---- the picture ---- */
    function frame(at) {
      if (gone || !live) return view;
      const end = Math.max(base.t * TICK, plays.length ? plays[plays.length - 1].t * TICK : 0, ceiling()), want = Math.min(end, now()), dt = last === null ? 0 : Math.max(0, Math.min(250, at - last)); last = at;
      if (want >= shown) shown = want;
      else if (shown > end || shown - want > JUMP) {
        shown = Math.max(want, base.t * TICK); const t = Math.floor(shown / TICK);
        for (const x of mine) if (x.sent) x.at = Math.min(x.at, t); // a card on its way stays on its way when time steps back behind it
        if (t < live.t) redo(t);
      }
      else shown = Math.min(end, shown + dt * 0.5, Math.max(shown, want + JUMP)); // catch up at half pace, never past a pause or a lesson's hold
      const to = Math.floor(shown / TICK);
      if (to > live.t) walk(live, to, plays, true);
      push(); tell(live);
      view.m = live; view.part = live.win !== null ? 0 : live.t < to ? 0.999 : Math.max(0, Math.min(0.999, shown / TICK - to));
      // (a page nobody looks at goes on taking the server's words: what is old by the next picture is not shown either)
      view.log = log.every((e) => e.t >= live.t - FRESH) ? log : log.filter((e) => e.t >= live.t - FRESH); log = []; view.renamed = renamed; renamed = null; view.refused = refused; refused = [];
      view.lostTargets = lostTargets; lostTargets = null;
      const w = mine.find((x) => !x.sent); view.waiting = w ? { card: w.card, stage: w.stage, target: w.target, wait: R.Aim.wait(live, me, card(w.card)) } : null;
      return view;
    }
    return {
      take, event, play, cancel, frame, me, cards: C, count,
      forecast: (n, stage, target) => (live && card(n) ? R.Aim.look(view.m || live, me, card(n), stage, target || 0) : null),
      /* the hand by public numbers (0: a card on its way that has no name yet) and the one that comes next */
      get hand() { return live ? live.p[me].hand.map((k) => (k ? C[k].n : 0)) : []; },
      get next() { const k = live && live.p[me].q[0]; return k ? C[k].n : 0; },
      get time() { return shown; },
      get match() { return live; }, get final() { return final; }, get lead() { return leadMs(); },
      /* Energy with the part of a point that has filled since the last tick */
      get energy() { if (!live) return 0; const part = live.win === null ? Math.max(0, Math.min(1, shown / TICK - live.t)) : 0; return Math.min(live.R.cap, (live.p[me].en + part * live.energyRate()) / live.E); },
      record: () => ({ cards: C, rules, me, ...past }),
      dispose() { gone = true; plays = []; mine = []; base = live = null; view.m = null; },
    };
  }
  return { create };
})();

/* ---- aim.js ---- */
/* What a drop will do, worked out before the finger lets go. Nothing here knows a rule: a copy of the match plays the
   card and the answer is read off what the engine wrote, so a player always sees what the engine does (rides-match-aim
   compares the two over thousands of drops). Only what stands on the stages or is on its way counts, so it tells
   nothing a player cannot see. Reads a match, never changes it, draws nothing. */
R.Aim = (function () {
  'use strict';
  const K = R.Core;
  const SOON = 10;    // ticks: a card dropped a blink too early is not refused; up to a second of Energy may be missing
  const SHORT = 5;    // seconds: a fighter that would stand no longer than this is said to fall
  const FAR = 300;    // ticks: how far a copy plays on to see who stands
  const shown = (n) => Math.max(n > 0 ? 1 : 0, Math.round(n / K.SHOW)); // whoever still stands shows at least 1
  const wait = (m, s, c) => m.ticksUntil(s, c.cost);
  const find = (m, id) => { for (const side of m.army) for (const a of side) for (const u of a) if (u.id === id) return u; return null; };

  /* why this card cannot be played here, or null: { why, n } */
  function refusal(m, s, c, l, target) {
    if (!m.open[l]) return { why: 'closed' };
    if (wait(m, s, c) > SOON) return { why: 'energy', n: c.cost };
    if (c.own && !m.army[s][l].length) return { why: 'friend' };
    if (c.crowd && !m.army[1 - s][l].length) return { why: 'nobody' };
    if (m.covered(s, c, l)) return { why: 'covered' };
    if (target && c.aimed) { const u = find(m, target); if (!u || u.l !== l || u.s === s) return { why: 'gone' }; }
    return null;
  }

  /* what the drop would do. Fighters are named by their ids, numbers are the engine's own (shown() makes them the player's) */
  function look(m, s, c, l, target) {
    const f = { c, s, l, ok: true, why: null, n: 0, wait: wait(m, s, c), due: 0, lock: 0, auto: false, hits: [], rides: [], mends: [], glows: [], cover: 0, calls: [], move: null, land: null, fate: null, over: false };
    const no = refusal(m, s, c, l, target);
    if (no) { f.ok = false; f.why = no.why; f.n = no.n || 0; return f; }
    const h = m.copy(), foe = 1 - s; h.log = null;
    if (f.wait) h.tick(m.t + f.wait);
    h.p[s].en = h.R.cap * h.E; // the copy only has to be allowed to play the card
    if (h.win !== null || !h.can(s, c.id, l)) return f;
    const had = new Set(h.pend);
    const aimed = target && c.aimed, chosen = aimed ? find(h, target) : null;
    /* A chosen fighter that disappears while Energy fills cannot become an automatic pick. */
    if ((aimed && !chosen) || h.play(s, c.id, l, chosen) === false) { f.ok = false; f.why = 'gone'; return f; }
    const e = h.pend.find((q) => !had.has(q) && q.s === s);
    if (!e) return f;
    f.due = e.t; f.lock = e.lock ? e.lock.id : 0; f.auto = !!f.lock && f.lock !== target;
    h.log = []; h.tick(e.t);
    const mine = (q) => q.by === c.id, ops = new Set(c.fx.map((x) => x.op)), at = (t) => h.log.filter((q) => q.t === t);
    const hit = (id) => { let q = f.hits.find((x) => x.id === id); if (!q) f.hits.push((q = { id, n: 0, out: false, stop: 0, every: 0, times: 1 })); return q; };
    const hurt = (list, every, times) => {
      for (const q of list) {
        if (every && q.l !== l) continue; // the same card's last cloud still hangs over another stage and hits in the same tick
        if (q.k === 'dmg' && q.s === foe && mine(q) && (q.why === 'trick' || q.why === 'entrance' || q.why === 'zone')) { const x = hit(q.u); x.n += q.n; x.every = every; x.times = times; }
        else if (q.s === foe && mine(q) && (q.k === 'ride' || q.k === 'cover' && q.n < 0) && (q.why === 'trick' || q.why === 'entrance' || q.why === 'zone')) {
          let x = f.rides.find((r) => r.l === q.l); if (!x) f.rides.push((x = { s: foe, l: q.l, n: 0, kept: 0, out: false, every, times }));
          if (q.k === 'cover') x.kept -= q.n; else x.n += q.n; // kept: what the popcorn on the tent took
        }
      }
      for (const q of list) if (q.k === 'pop' && q.s === foe) { const x = f.hits.find((y) => y.id === q.u); if (x && list.some((d) => d.k === 'dmg' && d.u === q.u && d.n === q.n && mine(d))) { x.n -= q.n; x.pop = true; } } // it only bursts a bubble
    };
    const zone = c.trick && c.cast.zone && c.cast.zone[0];
    if (zone && zone.op === 'amp') { f.glows = h.army[s][l].map((u) => u.id); return f; }
    if (zone) { h.tick(e.t + zone.step); hurt(at(e.t + zone.step), zone.step, Math.round(zone.len / zone.step)); return f; }
    const now = at(e.t);
    hurt(now, 0, 1);
    for (const q of now) {
      if (q.k === 'out' && q.s === foe) { const x = f.hits.find((y) => y.id === q.u); if (x) x.out = true; }
      else if ((q.k === 'freeze' || q.k === 'startle') && mine(q) && ops.has(q.k)) { const u = find(h, q.u); if (u && u.s === foe) { const x = hit(q.u); x.stop = c.fx.find((y) => y.op === q.k).len / 10; x.ice = q.k === 'freeze'; } }
      else if (q.k === 'heal' && (ops.has('heal') || ops.has('encore'))) { const u = find(h, q.u); if (u && u.s === s && u.l === l) f.mends.push({ id: q.u, n: q.n }); }
      else if ((q.k === 'move' || q.k === 'stuck') && mine(q) && (ops.has('push') || ops.has('pull'))) {
        const u = find(h, q.u);
        if (u && u.s === foe) f.move = { id: q.u, from: q.k === 'move' ? q.from : q.l, to: q.k === 'move' ? q.l : -1, stuck: q.k === 'stuck' };
      }
    }
    if (c.own) f.glows = h.army[s][l].map((u) => u.id);
    if (c.cover) f.cover = h.cover[s][l];
    if (c.trick) f.calls = h.pend.filter((q) => q.s === s && !q.draw && q.c.n === -c.n && q.t > e.t).map((q) => q.l); // where somebody comes because of it
    for (const x of f.rides) x.out = h.hp[foe][x.l] <= 0; // (a stage can close in that tick because this player's own tent is painted)
    f.over = h.win === s;
    if (c.trick) return f;
    /* the fighter itself: whom it hits first, how hard, and who stands in the end */
    const team = h.army[s][l].filter((u) => u.c === c && u.start === e.t), ids = team.map((u) => u.id);
    f.land = { due: e.t, first: e.t + h.R.warm, n: 0, count: c.count, ride: false, to: 0, also: [] };
    const empty = (k) => !h.army[k][l].length && !h.pend.some((q) => q.s === k && q.l === l && !q.c.trick);
    if (h.win !== null || !h.open[l]) return f; // the card, or that very tick, ended the stage or the match: nobody stands there any more
    if (!team.length && empty(s)) { f.fate = { k: 'falls', s: 1 }; return f; } // gone in the very tick it lands: a rival's hit was due then
    const stood = () => { const n = Math.max(1, Math.round((h.t - e.t) / 10)); return { k: n > SHORT ? 'holds' : 'falls', s: n }; };
    const rivals = h.army[foe][l].length > 0;
    let left = rivals ? FAR : h.R.warm, done = !rivals, seen = false;
    while (h.win === null && h.t < e.t + left) {
      h.log = seen ? null : [];
      h.tick(Math.min(h.next, e.t + left));
      if (!seen && h.t >= f.land.first) {
        seen = true;
        for (const q of h.log) if (q.k === 'swing' && q.t === f.land.first && ids.includes(q.u)) { f.land.n += q.ride ? q.eff : q.n; f.land.ride = !!q.ride; f.land.to = q.ride ? 0 : q.to; f.land.also = q.also || []; }
      }
      if (!done) {
        /* the stage ends while both sides still fight: the rival's tent is painted, or this player's, and then the fighter held no
           longer than that. Both at once, or the end of the whole match, is nobody's promise */
        if (!h.open[l]) { const mine = h.hp[s][l] > 0, theirs = h.hp[foe][l] > 0; if (mine !== theirs) f.fate = mine ? { k: 'wins', s: 0 } : stood(); return f; }
        if (h.win !== null) return f;
        if (empty(s)) { done = true; f.fate = stood(); }
        else if (empty(foe)) { done = true; f.fate = { k: 'wins', s: 0 }; }
        if (done) left = Math.min(left, h.R.warm);
      }
      if (done && seen) break;
    }
    if (!done && h.win === null) f.fate = { k: 'holds', s: FAR / 10 };
    return f;
  }

  /* how much a fighter loses at the next beat, and how many such hits it can still take */
  function danger(m, id) {
    const u = find(m, id); if (!u || !m.C.jobs && m.army[u.s][u.l][0] !== u) return null;
    const h = m.copy(); h.log = []; h.tick(m.t + 10);
    const n = h.log.reduce((a, q) => a + (q.k === 'dmg' && q.u === id && q.why === 'hit' ? q.n : 0), 0), pop = h.log.find((q) => q.k === 'pop' && q.u === id), all = u.hp + u.sh;
    if (pop) return n > pop.n ? { n: n - pop.n, hits: 1 + Math.max(0, Math.ceil((all - n + pop.n) / n)) } : null; // the first of them only bursts its bubble
    return n ? { n, hits: Math.ceil(all / n) } : null;
  }
  /* how hard a fighter hits now: its own strength and what a friend's boost or Amp Up on its stage adds, the largest one only
     (the sum the engine makes at a hit; rides-match-aim holds the two against each other) */
  function hit(m, u) {
    const full = m.R.ampLv * 4, all = full * 1e4; let more = 0;
    for (const v of m.army[u.s][u.l]) if (v !== u && v.c.aura && m.t >= v.st && m.t >= v.fz) more = Math.max(more, v.c.aura.share * full);
    for (const q of m.zones) if (q.e.op === 'amp' && q.s === u.s && q.l === u.l && m.t - q.t < q.e.len) more = Math.max(more, q.e.share * (q.z * 4));
    return u.atk + Math.floor((2 * more * u.atk + all) / (2 * all));
  }
  return { refusal, wait, look, find, hit, shown, danger, SOON, SHORT };
})();

/* ---- figures.js ---- */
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

/* ---- pictures.js ---- */
/* Everybody standing still, 78 px tall: written by tools/art/ride_match_board.py, never by hand. A row is
   [x, y, wide, high, left of the feet, above the feet]. */
R.PICTURES={small:{"v":"719430cc6087d969","h":78,"size":[1024,333],"at":{"balloon-vendor":[88,2,71,79,-23.5,-78.0],"bounce-house":[163,2,75,79,-37.7,-78.2],"bruno-the-bear":[242,2,72,79,-35.9,-78.0],"bulldozer-beetle":[318,2,117,79,-58.7,-78.2],"cannonball-coyote":[439,2,57,79,-27.1,-78.2],"carousel":[500,2,64,79,-32.1,-78.1],"confetti-kid":[568,2,40,79,-20.0,-78.1],"crew-beach-ball-crew-1":[612,2,79,79,-39.6,-78.3],"crew-beach-ball-crew-2":[695,2,80,79,-39.8,-78.5],"crew-beach-ball-crew-3":[779,2,80,79,-39.9,-78.4],"crew-drumline-ducks-1":[863,2,51,79,-25.7,-78.2],"crew-drumline-ducks-2":[918,2,51,79,-26.0,-78.2],"crew-drumline-ducks-3":[2,86,50,79,-25.1,-78.3],"crew-drumline-ducks-4":[56,86,50,79,-24.9,-78.1],"crew-ferret-duo-1":[110,86,54,79,-30.5,-78.3],"crew-ferret-duo-2":[168,86,56,79,-25.4,-78.1],"crew-firefly-swarm-1":[228,86,67,79,-32.9,-78.0],"crew-pretzel-pigeons-1":[299,86,55,79,-29.3,-78.5],"crew-pretzel-pigeons-2":[358,86,55,79,-25.0,-78.2],"disco-panda":[417,86,46,79,-23.0,-77.9],"drumroll-dog":[467,86,63,79,-31.5,-78.1],"fireworks-tower":[534,86,71,79,-35.3,-78.1],"ghost-conductor":[609,86,56,79,-25.9,-78.1],"hype-dragon":[669,86,81,79,-40.0,-78.6],"hype-hamster":[754,86,70,79,-34.6,-78.2],"hype-train":[129,252,71,65,-35.2,-63.3],"inferno-tortoise":[828,86,81,79,-39.9,-78.6],"kraken-tank":[913,86,63,79,-31.6,-78.6],"lifeguard-capybara":[2,169,56,79,-28.9,-78.1],"mailman-sprint":[62,169,47,79,-24.2,-78.2],"marching-mammoth":[113,169,73,79,-41.3,-78.2],"ninja-lemur":[190,169,50,79,-21.2,-78.3],"parade-float":[244,169,67,79,-32.9,-78.1],"peacock-prince":[315,169,35,79,-18.6,-78.4],"phoenix-chick":[354,169,69,79,-33.7,-78.2],"piano-llama":[427,169,74,79,-38.1,-78.1],"rocket-rabbit":[505,169,41,79,-17.0,-78.1],"rollercoaster-rex":[550,169,63,79,-31.6,-78.0],"shadow-raccoon":[617,169,56,79,-25.5,-78.1],"sir-slothington":[677,169,60,79,-30.1,-78.2],"slippery-seal":[741,169,63,79,-31.0,-78.0],"snack-cart":[808,169,64,79,-32.0,-78.3],"snow-cone-yeti":[876,169,75,79,-36.7,-78.1],"squeaky-mouse":[955,169,55,79,-27.4,-78.1],"strongman-otter":[2,2,82,80,-40.8,-78.6],"unit-bouncer":[2,252,69,79,-34.4,-78.2],"unit-marcher":[75,252,50,79,-25.2,-78.0]}}};

/* ---- paint.js ---- */
/* The paint fight's pictures: written by tools/art/paint_the_park_board.py, never by hand. `grounds`: every park's painting
   (780 x 1688) by its hash. `firsts`, `first`: the parks and the clean tents small and soft, until those are here. `cars`: what moves between its stages, [piece, x, from y, to y, seconds, where it begins, round and
   round (1) or there and back (0)] on the 390 x 844 screen. `paint` and `roofs`: what is on those two sheets, [x, y, wide,
   high, left of the foot, above the foot], at two px to a unit of that screen: a tent from clean (0) to painted all over (`steps` of them, side 0
   blue, 1 red), the puddle under it, the shots, the splats, the cloud; a won stage's long tent and its floor. `pages`: the
   list of their compressed pages. `small`: everybody from behind, 78 px tall. `stills`: small pictures for the pages
   around a match, [version, wide, high].
   R.BACKS: the fighters from behind, as R.FIGURES has them from the front: how each stands, then the nine of its throw, then
   hit and stopped, where they are drawn. `at`, `end`: when each of the nine is shown, from both sides, in ms from the start of a throw. */
R.PARK={grounds:{"bumper_boulevard":"bcf3359cb380eb91","crownfire_coliseum":"45a4d68f80cb581f","finale_fair":"e1e4d41bf3afd018","frostpeak_fair":"c2b799493ef7e85d","frostpop_pier":"172d189bc8e8101a","galaxy_garage":"5e482b121465b9f6","jungle_parade":"ee1d7ed38734ba8c","kraken_harbor":"3493a0d01ac3fb26","lantern_hollow":"823bb495820d7078","mascot_workshop":"95d94b646e9029bc","mirror_manor":"eb5c1ff730d58fa1","ride_queue_junction":"79a25ff4b80625c3","robot_arcade":"3c7b2c842a27d352","snack_street":"19921fa521bb97e5","snow_carnival":"e57e7db1c850890c","splash_lagoon":"2c0b03ba4e0f5435","starter_park":"711cf9d59db77b26","sugar_rush_square":"64e7f2ea97fffcd0"},
firsts:{"bumper_boulevard":"5a1c15e8036d5915","crownfire_coliseum":"564b233dd9721adb","finale_fair":"ab36c460bb120b32","frostpeak_fair":"be8c3c62f646a215","frostpop_pier":"43837de61366c784","galaxy_garage":"aa3464e0f577e4c6","jungle_parade":"792d28b3464df8ae","kraken_harbor":"fc154894860537c2","lantern_hollow":"78f66a87af1d0d3f","mascot_workshop":"61e98644a6704e8b","mirror_manor":"e24c8f3fc4e94173","ride_queue_junction":"19154014eb6a8d6e","robot_arcade":"6a73520c402420fc","snack_street":"b2073431b351dddc","snow_carnival":"1a90d51b7c348fcd","splash_lagoon":"e352c6c45041608d","starter_park":"ccc059746d85be17","sugar_rush_square":"fc87fac694ce2cf8"},
first:{"v":"97b0b153c3215f96","at":{"pool/0":[159,2,116,52,-116.0,-67.0],"pool/1":[279,2,116,54,-122.0,-69.0],"tent/0/0":[2,2,74,55,-73.0,-110.0],"tent/1/0":[80,2,75,56,-74.0,-111.0]},"size":[397,60]},
steps:16,
cars:{"bumper_boulevard":[["bumper-orange",125.5,115.0,145.0,14.5,0.04,0],["bumper-teal",125.5,287.9,318.1,11.5,0.29,0],["bumper-orange",125.5,461.1,491.2,14.5,0.54,0],["bumper-teal",125.5,634.2,664.1,11.5,0.79,0],["bumper-teal",264.6,145.0,175.1,9.5,0.2,0],["bumper-orange",264.6,318.1,348.0,12.5,0.45,0],["bumper-teal",264.6,491.2,521.1,9.5,0.7,0],["bumper-orange",264.6,664.1,694.2,12.5,0.95,0]],"crownfire_coliseum":[["chestnut-pony",125.5,126.3,133.9,14.5,0.04,0],["ivory-pony",125.5,299.2,306.8,11.5,0.29,0],["chestnut-pony",125.5,472.3,479.9,14.5,0.54,0],["ivory-pony",125.5,645.2,652.8,11.5,0.79,0],["ivory-pony",264.6,156.2,163.8,9.5,0.2,0],["chestnut-pony",264.6,329.3,336.9,12.5,0.45,0],["ivory-pony",264.6,502.2,509.8,9.5,0.7,0],["chestnut-pony",264.6,675.4,682.9,12.5,0.95,0]],"finale_fair":[["ivory-pony",125.5,126.3,133.9,9.5,0.04,0],["ferris-cabin",125.5,299.2,306.8,12.5,0.29,0],["ivory-pony",125.5,472.3,479.9,9.5,0.54,0],["ferris-cabin",125.5,645.2,652.8,12.5,0.79,0],["chestnut-pony",264.6,156.2,163.8,10.5,0.2,0],["ferris-cabin",264.6,329.3,336.9,13.5,0.45,0],["chestnut-pony",264.6,502.2,509.8,10.5,0.7,0],["ferris-cabin",264.6,675.4,682.9,13.5,0.95,0]],"frostpeak_fair":[["alpine-car",125.5,-106.0,950.1,57,0.04,1],["alpine-car",125.5,-106.0,950.1,57,0.373,1],["alpine-car",125.5,-106.0,950.1,57,0.707,1],["alpine-car",264.6,950.1,-106.0,60,0.2,1],["alpine-car",264.6,950.1,-106.0,60,0.533,1],["alpine-car",264.6,950.1,-106.0,60,0.867,1]],"frostpop_pier":[["penguin-sled",125.5,115.0,145.0,10.5,0.04,0],["penguin-sled",125.5,287.9,318.1,13.5,0.29,0],["penguin-sled",125.5,461.1,491.2,10.5,0.54,0],["penguin-sled",125.5,634.2,664.1,13.5,0.79,0],["penguin-sled",264.6,145.0,175.1,11.5,0.2,0],["penguin-sled",264.6,318.1,348.0,14.5,0.45,0],["penguin-sled",264.6,491.2,521.1,11.5,0.7,0],["penguin-sled",264.6,664.1,694.2,14.5,0.95,0]],"galaxy_garage":[["silver-rocket",125.5,123.5,136.5,10.5,0.04,0],["silver-rocket",125.5,296.6,309.6,13.5,0.29,0],["silver-rocket",125.5,469.5,482.5,10.5,0.54,0],["silver-rocket",125.5,642.6,655.6,13.5,0.79,0],["silver-rocket",264.6,153.6,166.6,11.5,0.2,0],["silver-rocket",264.6,326.5,339.5,14.5,0.45,0],["silver-rocket",264.6,499.6,512.6,11.5,0.7,0],["silver-rocket",264.6,672.5,685.5,14.5,0.95,0]],"jungle_parade":[["palm-cab",125.5,-106.0,950.1,57,0.04,1],["palm-cab",125.5,-106.0,950.1,57,0.373,1],["palm-cab",125.5,-106.0,950.1,57,0.707,1],["ivory-pony",264.6,153.6,166.6,14.5,0.2,0],["chestnut-pony",264.6,326.5,339.5,11.5,0.45,0],["ivory-pony",264.6,499.6,512.6,14.5,0.7,0],["chestnut-pony",264.6,672.5,685.5,11.5,0.95,0]],"kraken_harbor":[["pirate-boat",125.5,115.0,145.0,13.5,0.04,0],["pirate-boat",125.5,287.9,318.1,10.5,0.29,0],["pirate-boat",125.5,461.1,491.2,13.5,0.54,0],["pirate-boat",125.5,634.2,664.1,10.5,0.79,0],["pirate-boat",264.6,145.0,175.1,14.5,0.2,0],["pirate-boat",264.6,318.1,348.0,11.5,0.45,0],["pirate-boat",264.6,491.2,521.1,14.5,0.7,0],["pirate-boat",264.6,664.1,694.2,11.5,0.95,0]],"lantern_hollow":[["dragon-boat",125.5,115.0,145.0,11.5,0.04,0],["swan",125.5,287.9,318.1,14.5,0.29,0],["dragon-boat",125.5,461.1,491.2,11.5,0.54,0],["swan",125.5,634.2,664.1,14.5,0.79,0],["dragon-boat",264.6,145.0,175.1,12.5,0.2,0],["swan",264.6,318.1,348.0,9.5,0.45,0],["dragon-boat",264.6,491.2,521.1,12.5,0.7,0],["swan",264.6,664.1,694.2,9.5,0.95,0]],"mascot_workshop":[["forest-engine",125.5,-106.0,950.1,44,0.04,1],["coaster-plum",125.5,-133.0,923.2,44,0.04,1],["forest-engine",125.5,-106.0,950.1,44,0.373,1],["coaster-plum",125.5,-133.0,923.2,44,0.373,1],["forest-engine",125.5,-106.0,950.1,44,0.707,1],["coaster-plum",125.5,-133.0,923.2,44,0.707,1],["claw-game",264.6,156.2,163.8,9.5,0.2,0],["plush-stall",264.6,329.3,336.9,12.5,0.45,0],["claw-game",264.6,502.2,509.8,9.5,0.7,0],["plush-stall",264.6,675.4,682.9,12.5,0.95,0]],"mirror_manor":[["ferris-cabin",125.5,126.3,133.9,12.5,0.04,0],["ferris-cabin",125.5,299.2,306.8,9.5,0.29,0],["ferris-cabin",125.5,472.3,479.9,12.5,0.54,0],["ferris-cabin",125.5,645.2,652.8,9.5,0.79,0],["ferris-cabin",264.6,156.2,163.8,13.5,0.2,0],["ferris-cabin",264.6,329.3,336.9,10.5,0.45,0],["ferris-cabin",264.6,502.2,509.8,13.5,0.7,0],["ferris-cabin",264.6,675.4,682.9,10.5,0.95,0]],"ride_queue_junction":[["coaster-lime",125.5,-106.0,950.1,44,0.04,1],["coaster-plum",125.5,-133.0,923.2,44,0.04,1],["coaster-lime",125.5,-160.1,896.1,44,0.04,1],["coaster-lime",125.5,-106.0,950.1,44,0.373,1],["coaster-plum",125.5,-133.0,923.2,44,0.373,1],["coaster-lime",125.5,-160.1,896.1,44,0.373,1],["coaster-lime",125.5,-106.0,950.1,44,0.707,1],["coaster-plum",125.5,-133.0,923.2,44,0.707,1],["coaster-lime",125.5,-160.1,896.1,44,0.707,1],["coaster-plum",264.6,-106.0,950.1,47,0.2,1],["coaster-lime",264.6,-133.0,923.2,47,0.2,1],["coaster-plum",264.6,-160.1,896.1,47,0.2,1],["coaster-plum",264.6,-106.0,950.1,47,0.533,1],["coaster-lime",264.6,-133.0,923.2,47,0.533,1],["coaster-plum",264.6,-160.1,896.1,47,0.533,1],["coaster-plum",264.6,-106.0,950.1,47,0.867,1],["coaster-lime",264.6,-133.0,923.2,47,0.867,1],["coaster-plum",264.6,-160.1,896.1,47,0.867,1]],"robot_arcade":[["bumper-bot",125.5,123.5,136.5,9.5,0.04,0],["arcade-game",125.5,296.6,309.6,12.5,0.29,0],["bumper-bot",125.5,469.5,482.5,9.5,0.54,0],["arcade-game",125.5,642.6,655.6,12.5,0.79,0],["arcade-game",264.6,153.6,166.6,10.5,0.2,0],["bell-tower",264.6,326.5,339.5,13.5,0.45,0],["arcade-game",264.6,499.6,512.6,10.5,0.7,0],["bumper-bot",264.6,672.5,685.5,13.5,0.95,0]],"snack_street":[["swan",125.5,115.0,145.0,11.5,0.04,0],["duck",125.5,287.9,318.1,14.5,0.29,0],["ice-cream",125.5,461.1,491.2,11.5,0.54,0],["duck",125.5,634.2,664.1,14.5,0.79,0],["duck",264.6,145.0,175.1,12.5,0.2,0],["swan",264.6,318.1,348.0,9.5,0.45,0],["duck",264.6,491.2,521.1,12.5,0.7,0],["swan",264.6,664.1,694.2,9.5,0.95,0]],"snow_carnival":[["ivory-pony",125.5,126.3,133.9,11.5,0.04,0],["chestnut-pony",125.5,299.2,306.8,14.5,0.29,0],["ivory-pony",125.5,472.3,479.9,11.5,0.54,0],["chestnut-pony",125.5,645.2,652.8,14.5,0.79,0],["alpine-car",264.6,950.1,-106.0,60,0.2,1],["alpine-car",264.6,950.1,-106.0,60,0.533,1],["alpine-car",264.6,950.1,-106.0,60,0.867,1]],"splash_lagoon":[["log-flume",125.5,115.0,145.0,9.5,0.04,0],["duck",125.5,287.9,318.1,12.5,0.29,0],["log-flume",125.5,461.1,491.2,9.5,0.54,0],["duck",125.5,634.2,664.1,12.5,0.79,0],["swan",264.6,145.0,175.1,10.5,0.2,0],["log-flume",264.6,318.1,348.0,13.5,0.45,0],["swan",264.6,491.2,521.1,10.5,0.7,0],["log-flume",264.6,664.1,694.2,13.5,0.95,0]],"starter_park":[["sky-car",125.5,-106.0,950.1,57,0.04,1],["sky-car",125.5,-106.0,950.1,57,0.373,1],["sky-car",125.5,-106.0,950.1,57,0.707,1],["ivory-pony",264.6,153.6,166.6,11.5,0.2,0],["chestnut-pony",264.6,326.5,339.5,14.5,0.45,0],["ivory-pony",264.6,499.6,512.6,11.5,0.7,0],["chestnut-pony",264.6,672.5,685.5,14.5,0.95,0]],"sugar_rush_square":[["rose-cup",125.5,123.5,136.5,12.5,0.04,0],["mint-cup",125.5,296.6,309.6,9.5,0.29,0],["plush-stall",125.5,469.5,482.5,12.5,0.54,0],["mint-cup",125.5,642.6,655.6,9.5,0.79,0],["mint-cup",264.6,153.6,166.6,13.5,0.2,0],["rose-cup",264.6,326.5,339.5,10.5,0.45,0],["prize-booth",264.6,499.6,512.6,13.5,0.7,0],["rose-cup",264.6,672.5,685.5,10.5,0.95,0]]},
paint:{"v":"76f8de9beb669b23","at":{"ball/0":[916,905,76,75,-38.0,-37.5],"ball/1":[2,1014,76,75,-38.0,-37.5],"car/alpine-car":[620,1014,45,59,-22.5,-29.5],"car/arcade-game":[326,1014,45,64,-22.5,-32.0],"car/bell-tower":[603,905,45,85,-22.5,-42.5],"car/bumper-bot":[809,1014,45,53,-22.5,-26.5],"car/bumper-orange":[151,1093,45,48,-22.5,-24.0],"car/bumper-teal":[200,1093,45,46,-22.5,-23.0],"car/chestnut-pony":[249,1093,45,46,-22.5,-23.0],"car/claw-game":[228,1014,45,70,-22.5,-35.0],"car/coaster-lime":[52,1093,46,50,-23.0,-25.0],"car/coaster-plum":[2,1093,46,51,-23.0,-25.5],"car/dragon-boat":[277,1014,45,69,-22.5,-34.5],"car/duck":[298,1093,45,43,-22.5,-21.5],"car/ferris-cabin":[669,1014,45,58,-22.5,-29.0],"car/forest-engine":[82,1014,46,74,-23.0,-37.0],"car/ice-cream":[858,1014,45,53,-22.5,-26.5],"car/ivory-pony":[102,1093,45,49,-22.5,-24.5],"car/log-flume":[473,1014,45,62,-22.5,-31.0],"car/mint-cup":[347,1093,45,43,-22.5,-21.5],"car/palm-cab":[571,1014,45,60,-22.5,-30.0],"car/penguin-sled":[760,1014,45,54,-22.5,-27.0],"car/pirate-boat":[375,1014,45,63,-22.5,-31.5],"car/plush-stall":[956,1014,45,52,-22.5,-26.0],"car/prize-booth":[424,1014,45,63,-22.5,-31.5],"car/rose-cup":[396,1093,45,43,-22.5,-21.5],"car/silver-rocket":[718,1014,38,55,-19.0,-27.5],"car/sky-car":[522,1014,45,61,-22.5,-30.5],"car/swan":[907,1014,45,53,-22.5,-26.5],"cloud":[200,2,223,211,-123.5,-135.0],"heap/0":[132,1014,92,71,-46.0,-29.5],"heap/1":[652,905,72,85,-36.0,-46.0],"pool/0":[2,905,231,105,-116.0,-67.0],"pool/1":[767,791,233,107,-122.0,-69.0],"shot/0":[2,2,99,326,-29.0,-167.0],"shot/1":[105,2,91,321,-60.0,-179.0],"splat/0/0":[728,905,90,82,-46.0,-39.0],"splat/0/1":[237,905,94,89,-42.0,-38.0],"splat/0/2":[433,905,81,87,-44.0,-38.0],"splat/1/0":[822,905,90,82,-46.0,-39.0],"splat/1/1":[335,905,94,89,-42.0,-38.0],"splat/1/2":[518,905,81,87,-44.0,-38.0],"tent/0/0":[156,562,149,110,-73.0,-110.0],"tent/0/1":[309,562,149,110,-73.0,-110.0],"tent/0/10":[462,562,149,110,-73.0,-110.0],"tent/0/11":[615,562,149,110,-73.0,-110.0],"tent/0/12":[768,562,149,110,-73.0,-110.0],"tent/0/13":[2,677,149,110,-73.0,-110.0],"tent/0/14":[155,677,149,110,-73.0,-110.0],"tent/0/15":[308,677,149,110,-73.0,-110.0],"tent/0/2":[461,677,149,110,-73.0,-110.0],"tent/0/3":[614,677,149,110,-73.0,-110.0],"tent/0/4":[767,677,149,110,-73.0,-110.0],"tent/0/5":[2,791,149,110,-73.0,-110.0],"tent/0/6":[155,791,149,110,-73.0,-110.0],"tent/0/7":[308,791,149,110,-73.0,-110.0],"tent/0/8":[461,791,149,110,-73.0,-110.0],"tent/0/9":[614,791,149,110,-73.0,-110.0],"tent/1/0":[427,2,150,111,-74.0,-111.0],"tent/1/1":[581,2,150,111,-74.0,-111.0],"tent/1/10":[735,2,150,111,-74.0,-111.0],"tent/1/11":[2,332,150,111,-74.0,-111.0],"tent/1/12":[156,332,150,111,-74.0,-111.0],"tent/1/13":[310,332,150,111,-74.0,-111.0],"tent/1/14":[464,332,150,111,-74.0,-111.0],"tent/1/15":[618,332,150,111,-74.0,-111.0],"tent/1/2":[772,332,150,111,-74.0,-111.0],"tent/1/3":[2,447,150,111,-74.0,-111.0],"tent/1/4":[156,447,150,111,-74.0,-111.0],"tent/1/5":[310,447,150,111,-74.0,-111.0],"tent/1/6":[464,447,150,111,-74.0,-111.0],"tent/1/7":[618,447,150,111,-74.0,-111.0],"tent/1/8":[772,447,150,111,-74.0,-111.0],"tent/1/9":[2,562,150,111,-74.0,-111.0]},"size":[1003,1146]},
roofs:{"v":"58bb08551d469715","at":{"floor/0":[2,2,280,1360,-140.0,-0.0],"floor/1":[286,2,280,1360,-140.0,-0.0],"roof/0":[570,2,280,1360,-140.0,-0.0],"roof/1":[854,2,280,1360,-140.0,-0.0]},"size":[1136,1364]},
pages:"e6edb31146ffead1",
small:{"v":"c5c8c34569bea4e2","at":{"balloon-vendor":[76,2,76,79,-38.2,-79.0],"bounce-house":[156,2,77,79,-38.6,-79.0],"bruno-the-bear":[237,2,72,79,-35.9,-79.0],"bulldozer-beetle":[313,2,88,79,-44.0,-79.0],"cannonball-coyote":[405,2,59,79,-29.4,-79.0],"carousel":[468,2,64,79,-32.1,-79.0],"confetti-kid":[536,2,33,79,-16.5,-79.0],"crew-beach-ball-crew-1":[776,169,79,77,-39.5,-77.0],"crew-beach-ball-crew-2":[406,169,80,78,-40.1,-78.0],"crew-beach-ball-crew-3":[859,169,81,77,-40.5,-77.0],"crew-drumline-ducks-1":[573,2,51,79,-25.4,-79.0],"crew-drumline-ducks-2":[628,2,49,79,-24.5,-79.0],"crew-drumline-ducks-3":[681,2,47,79,-23.7,-79.0],"crew-drumline-ducks-4":[732,2,51,79,-25.8,-79.0],"crew-ferret-duo-1":[490,169,51,78,-25.4,-78.0],"crew-ferret-duo-2":[944,169,44,77,-21.8,-77.0],"crew-firefly-swarm-1":[2,2,70,80,-34.9,-80.0],"crew-pretzel-pigeons-1":[787,2,53,79,-26.4,-79.0],"crew-pretzel-pigeons-2":[844,2,51,79,-25.5,-79.0],"disco-panda":[899,2,46,79,-22.8,-79.0],"drumroll-dog":[949,2,60,79,-29.8,-79.0],"fireworks-tower":[2,86,73,79,-36.5,-79.0],"ghost-conductor":[79,86,56,79,-27.8,-79.0],"hype-dragon":[545,169,82,78,-40.8,-78.0],"hype-hamster":[139,86,64,79,-32.0,-79.0],"hype-train":[2,252,55,65,-27.2,-65.0],"inferno-tortoise":[631,169,76,78,-38.0,-78.0],"kraken-tank":[207,86,64,79,-32.3,-79.0],"lifeguard-capybara":[275,86,63,79,-31.5,-79.0],"mailman-sprint":[342,86,49,79,-24.6,-79.0],"marching-mammoth":[395,86,58,79,-29.1,-79.0],"ninja-lemur":[457,86,50,79,-24.9,-79.0],"parade-float":[511,86,57,79,-28.4,-79.0],"peacock-prince":[572,86,34,79,-17.3,-79.0],"phoenix-chick":[610,86,66,79,-32.7,-79.0],"piano-llama":[711,169,61,78,-30.5,-78.0],"rocket-rabbit":[680,86,42,79,-21.0,-79.0],"rollercoaster-rex":[726,86,55,79,-27.3,-79.0],"shadow-raccoon":[785,86,58,79,-28.8,-79.0],"sir-slothington":[847,86,58,79,-28.9,-79.0],"slippery-seal":[909,86,65,79,-32.4,-79.0],"snack-cart":[2,169,60,79,-30.3,-79.0],"snow-cone-yeti":[66,169,66,79,-33.1,-79.0],"squeaky-mouse":[136,169,56,79,-27.8,-79.0],"strongman-otter":[196,169,76,79,-38.2,-79.0],"unit-bouncer":[276,169,73,79,-36.3,-79.0],"unit-marcher":[353,169,49,79,-24.5,-79.0]},"size":[1011,319]},
stills:{"long-blue":["b8e11b91128a1170",140,432],"park-draw":["b0ba22b2935facaa",390,844],"park-lost":["b9e6fd3c7643756a",390,844],"park-won":["f138f48299917a79",390,844],"show-draw":["3b02d2613813a348",780,620],"show-lost":["e0cd47ec9d0b5207",780,620],"show-won":["da584d79f14383d9",780,620],"splat-blue":["6900138ef24b0c92",90,82],"stage":["f35968cf6a735a0c",140,850],"story-bruno":["7f44c5a2b0c30977",376,482],"story-park":["bfbd5361daab4ba7",780,1688],"story-rocket":["00cff8b03af8f6bd",350,482],"story-tent-blue":["c68fc57a913a2ed6",218,138],"story-tent-red":["9bc4e774e28dce33",218,138],"tent-blue":["f64c03c55f202f83",149,110],"tent-red":["e754d0d5aaac02fa",150,111],"tent-red-half":["fbbbd4923e6e1076",150,111],"who-own":["cba74384f903bc93",72,79],"who-rival":["cf22002797f81d2f",41,79],"won-blue":["61a44c0434b5538c",240,144],"won-both":["928592f2a83c983b",240,145],"won-red":["1e759866ddaae65b",240,145]}};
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

/* ---- art.js ---- */
/* The board's pictures: which files a match needs, read before it starts, and handed out to whatever the board draws on.
     need({ arena, cards, more, lead }) -> { ready, first, lit, up(), stop() }   read ahead, with the versus card
     need({ arena, cards, more, demo: true }) -> { ready, stop() }              for a replay on a card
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
      return s && s.settled && !s.fallen && s.renderer && s.rend !== 'canvas' ? g : null;
    } catch (_) { return null; }
  }
  const wanted = () => { try { return !!R.gpu || !R.app.matchRendererWanted || R.app.matchRendererWanted() !== false; } catch (_) { return false; } };

  /* After a fallback to Canvas, even a device with ASTC support needs ordinary WebPs.
     Check again on each read: the stage can restart. */
  function canvasOnly() {
    if (!wanted()) return true;
    try { const s = gpu()?.Stage?.page(); return s?.settled && (s.fallen || s.rend === 'canvas'); }
    catch (_) { return false; }
  }

  // ---- figures
  const crews = {};
  for (const k of Object.keys(F)) { const m = /^crew-(.+)-\d+$/.exec(k); if (m) (crews[m[1]] = crews[m[1]] || []).push(k); }
  const slug = (id) => String(id).replace(/_/g, '-');
  /* the picture of the i-th fighter of a card (or of a helper) */
  function key(id, i) {
    const s = LIKE[id] || slug(id), c = crews[s];
    if (c) return c[(i || 0) % c.length];
    return F[s] ? s : F['unit-' + s] ? 'unit-' + s : '';
  }
  function figures(id) {
    const c = crews[slug(id)], own = c ? c.slice() : [key(id, 0)];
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
  const rowsOf = {};
  function rows(k, back) {
    const at = (back ? 'b/' : '') + k;
    if (rowsOf[at]) return rowsOf[at];
    const f = table(k, back) && table(k, back).f;
    if (!f) return null;
    const out = [];
    for (const r of f) {
      const pivot = reflection(k, back, out.length);
      out.push(typeof r === 'number' ? out[r] : pivot ? [r[0], r[1], 2 * pivot - r[2] - r[0], r[3]] : r);
    }
    return (rowsOf[at] = out);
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
  function strike(k, t, back) {
    if (!(t >= 0 && t < OVER) || rows(k, back).length < 2) return -1;
    let i = 0; while (i + 1 < WHEN.length && WHEN[i + 1] <= t) i++;
    return CLIP.strike[0] + i;
  }
  /* what it throws, for a height of 1: { kind, arc: how high it flies, at: where the paint is in the 2nd, 3rd and 4th drawing
     [right of the feet, below them, wide, 1: in front of it] }; null: nobody has said it, the paint just comes out of its middle */
  const throwsOf = {};
  function throws(k, back) {
    const at = (back ? 'b/' : '') + k;
    if (throwsOf[at] === undefined) {
      const p = table(k, back)?.p;
      if (!p) return (throwsOf[at] = null);
      const grip = p.slice(2).map(([x, y, w, over], i) => [(turned(k, back, i + 2) ? OVER_X - x : x) / STAND, y / STAND, w / STAND, over || 0]);
      const poses = B._.poses[k + (back ? '/back' : '/front')];
      // Cache the full reach once. Even the widest wind-up stays in frame without moving the feet during the throw.
      let left = 0, right = 0;
      for (let i = 2; i <= 4; i++) {
        const [w, , x] = rows(k, back)[poses?.[i] ?? i], [a, , width] = grip[i - 2];
        left = Math.max(left, -x / STAND, width / 2 - a);
        right = Math.max(right, (x + w) / STAND, width / 2 + a);
      }
      throwsOf[at] = { kind: p[0], arc: p[1], at: grip, bend: (turned(k, back, 4) ? -1 : 1) * (p[4][4] || 0) / STAND, poses, left, right };
    }
    return throwsOf[at];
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
  const spans = {};
  function reach(k, back) {
    const at = (back ? 'b/' : '') + k;
    if (spans[at]) return spans[at];
    const q = rows(k, back) || rows(k, !back);
    if (!q) return [-0.36, 0.36, 1];
    const [w, h, x, y] = q[0];
    return (spans[at] = [x / STAND, (x + w) / STAND, Math.min(-y, h) / STAND]);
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
  /* the arena's painting, the park alone: 390 x 844 of the board's units at two px each */
  function ground(arena) {
    const id = G.grounds[arena] ? arena : 'starter_park';
    return { url: ROOT + 'ground/' + id + '.webp?v=' + G.grounds[id], o: { rects: [[0, 0, 780, 1688]], size: [780, 1688] } };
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
     reads are. `__PARK_STALL_SCALE__`: for tests */
  const SILENT_MS = 10000, silent = new Map();
  function picture(url, why, { first, fresh, priority, signal } = {}) {
    const o = { credentials: 'same-origin' }, own = why === 'restore' || why === 'whole', scale = Number(globalThis.__PARK_STALL_SCALE__);
    if (first || why === 'whole') o.priority = 'high'; else if (priority) o.priority = priority;
    if (fresh) o.cache = 'reload'; else if (own && url.includes('?v=')) o.cache = 'force-cache';
    return new Promise((yes, no) => {
      const cut = typeof AbortController === 'function' ? new AbortController() : null, most = SILENT_MS * Math.min(4, 1 + (silent.get(url) || 0)) * (scale > 0 && scale <= 1 ? scale : 1), step = Math.min(1000, most / 4);
      let quiet = 0, at = performance.now();
      const end = (f, x) => { clearInterval(timer); if (signal) signal.removeEventListener('abort', off); f(x); };
      const off = () => { end(no, Object.assign(new Error('picture_let_go'), { gone: true })); if (cut) cut.abort(); };
      // (a page put away, or one that stood still itself, heard nothing for that reason)
      const timer = setInterval(() => {
        const now = performance.now(), gap = now - at; at = now;
        if (typeof document !== 'undefined' && document.hidden || gap > step + 1000 || (quiet += gap) < most) return;
        silent.set(url, (silent.get(url) || 0) + 1); end(no, Object.assign(new Error('picture_silent'), { silent: true })); if (cut) cut.abort();
      }, step);
      if (signal) { if (signal.aborted) return off(); signal.addEventListener('abort', off); }
      fetch(url, cut ? { ...o, signal: cut.signal } : o).then((r) => {
        if (!r.ok) throw Object.assign(new Error('picture_http_' + r.status), { status: r.status });
        quiet = 0;
        const body = r.body && r.body.getReader ? r.body.getReader() : null, parts = [];
        if (!body) return r.blob();
        const next = () => body.read().then((x) => { quiet = 0; if (x.done) return new Blob(parts, { type: r.headers.get('content-type') || '' }); parts.push(x.value); return next(); });
        return next();
      }).then((b) => end(yes, b), (x) => end(no, x));
    });
  }
  const load = (url, why, o) => picture(url, why, o).catch((x) => x && (x.gone || x.status >= 400 && x.status < 500) ? Promise.reject(x) : new Promise((go) => setTimeout(go, x && x.silent ? 0 : 1500)).then(() => picture(url, why, o)));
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

  /* one file on one surface. at(i): where its i-th rectangle is now ({src, x, y, w, h}), or null while it is not here */
  class Shot {
    constructor(surface, file, tell) {
      this.file = file; this.s = surface; this.tell = tell; this.out = { src: null, x: 0, y: 0, w: 0, h: 0 }; this.h = null; this.e = null; this.tries = 0; this.again = 0; this.since = performance.now();
      if (surface && surface.kind === 'gpu') this.ask(); else { this.e = image(file.url); this.e.tell.add(tell); }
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
    drop() { if (this.h) { this.h.release(); this.h = null; } if (this.e) { drop(this.e, this.tell); this.e = null; } }
  }

  /* the pictures of one board on one surface */
  const PX = 2; // px of the sheets to a unit of the board
  /* the parts of a won stage's long tent that keep their shape (the far end with its flag, the gable with the star and the doorway),
     rows of its picture; the cloth between them gives way on a lower or a higher board */
  const FIRM = [[0, 152], [1186, 1360]];
  // The clip's key erased the purple balloon along with the thrown paint. Back the hole
  // with the same balloon from idle. Centres are in 150 px figure coordinates, slots 2\u20268.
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
  class Shelf {
    constructor(surface, { arena, tell, quiet, preload }) {
      this.s = surface; this.gen = 0; this.figs = new Map(); this.steps = G.steps; this.tell = () => { this.gen++; if (tell) tell(); };
      this.preload = surface && surface.kind === 'gpu' ? preload : null;
      this.releaseBase = preload?.releaseBase;
      const shot = (f) => new Shot(surface, f, this.tell);
      this.small = shot(small.file); this.smallBack = shot(smallBack.file); this.sheet = shot(sheet.file); this.ground = shot(ground(arena)); this.long = null; this.link = link();
      this.soft = quiet || this.dressed ? null : softly(arena).map((f) => new Shot(null, f, this.tell)); this.late = 0;
    }
    /* the ground and the tents are here in their own size */
    get dressed() { return !!(this.ground.at(0) && this.sheet.at(0)); }
    park() { return this.ground.at(0) || (this.soft && this.soft[0].at(0)); }
    /* asked once a picture. A sheet that failed is asked for again here: what it draws lies in a layer that is drawn once, and
       nobody would look at it again (a won stage stayed without its tent for the rest of the match, 28 Dec 2026). And the soft ones go a moment after the others came, when nothing drawn shows them any more */
    settle(now) {
      for (const s of [this.ground, this.sheet, this.long, this.small, this.smallBack]) if (s && s.h && s.h.failed) s.at(0);
      if ((!this.soft && !this.releaseBase) || !this.dressed) return;
      if (this.releaseBase) { this.releaseBase(); this.releaseBase = null; }
      if (!this.soft) return;
      if (!this.late) this.late = now + 1000;
      else if (now > this.late) { for (const s of this.soft) s.drop(); this.soft = null; }
    }
    /* fighter k asked for, h px high on the glass */
    figure(k, h, back) {
      const id = (back ? 'b/' : '') + k;
      let f = this.figs.get(id);
      if (!f) {
        /* A fighter enters at a fraction of its height. Its larger sheet may already be on this match's GPU. */
        const high = this.preload && this.preload.readyOnGpu && figureFile(k, 1, back);
        const large = high && this.preload.readyOnGpu(high.url) ? new Shot(this.s, high, this.tell) : null;
        this.figs.set(id, (f = { small: null, large }));
      }
      if (f.large && f.large.ready && !f.small) return f;
      const large = sizeFor(h) === 1 && this.link > 0 && this.s && this.s.kind === 'gpu', now = large && (this.link === 2 || WARMED.has(figureFile(k, 1, back).url));
      if ((!now || this.preload?.leads?.has(id) || f.large?.h?.failed) && !f.small) f.small = new Shot(this.s, figureFile(k, 0, back), this.tell);
      if (large && !f.large && (now || (f.small && f.small.ready))) f.large = new Shot(this.s, figureFile(k, 1, back), this.tell);
      if (f.small && f.large && f.large.ready) { this.preload?.releaseGpu?.(f.small.file.url); f.small.drop(); f.small = null; }
      return f;
    }
    /* fighter k's own drawings are here, in either size (until then a small stand-in of everybody is drawn) */
    has(k, back, px) {
      /* A reconnect can start on the release drawing. Look up a ready sheet before placing its first shot. */
      const f = this.figs.get((back ? 'b/' : '') + k) || (px > 0 && this.figure(k, px, back));
      return !!f && !!((f.large && f.large.ready) || (f.small && f.small.ready));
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
      const t = sheet.at[name], s = k / PX;
      let p = t && this.sheet.at(t[0]);
      if (t && !p && this.soft) { const q = soft.at[name] || soft.at[name.slice(0, 7) + '0']; p = q && this.soft[1].at(q[0]); } // (tent/1/7: a clean one stands for it)
      if (p) c.drawImage(p.src, p.x, p.y, p.w, p.h, x + t[1] * s * wide, y + t[2] * s * flat, t[3] * s * wide, t[4] * s * flat);
      return !!p;
    }
    /* somebody's own colour on the floor under it, w wide */
    puddle(c, v, x, y, w, alpha) { const t = sheet.at['pool/' + v], k = w / (t[3] / PX); c.globalAlpha = alpha; this.paint(c, 'pool/' + v, x, y + 1.5 * k, k, 1, 0.62); c.globalAlpha = 1; }
    /* paint in the air, its head at x, y, flying towards `a` (the picture flies up) */
    shot(c, v, x, y, a, k, wide, tall) { c.save(); c.translate(x, y); c.rotate(a + (v ? -Math.PI / 2 : Math.PI / 2)); this.paint(c, 'shot/' + v, 0, 0, k, wide, tall); c.restore(); }
    /* a piece of paint in a paw, on a scoop or in the air, w wide, its middle at x, y */
    lump(c, kind, v, x, y, w, turn = 0, wide = 1, tall = 1) {
      const t = sheet.at[kind + '/' + v], k = (w * PX) / t[3]; c.save(); c.translate(x, y); if (turn) c.rotate(turn); this.paint(c, kind + '/' + v, 0, 0, k, wide, tall); c.restore();
    }
    splat(c, v, n, x, y, k) { this.paint(c, 'splat/' + v + '/' + n, x, y, k); }
    /* a won stage's pictures are asked for as soon as a tent has lost a third of its health */
    ahead() { return this.long || (this.long = new Shot(this.s, roofs.file, this.tell)); }
    /* a strip over a whole stage, from y0 on `tall` px high, its share p from the top or from the bottom; x0 to x1: which part of its
       width (0 to 1). runs: it runs down with its own dripping end in front, else it is laid open where it lies, its edge a bow */
    roll(c, name, cx, y0, tall, k, p, top, x0, x1, runs) {
      const t = roofs.at[name], o = t && p > 0 && this.ahead().at(t[0]);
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
    drop() { for (const s of [this.small, this.smallBack, this.sheet, this.ground, this.long, ...(this.soft || [])]) if (s) s.drop(); this.soft = null; for (const f of this.figs.values()) { if (f.small) f.small.drop(); if (f.large) f.large.drop(); } this.figs.clear(); }
  }

  /* the width of a board in this window, and the size one of its fighters will be read in there (it stands about 80 of the board's
     units high while there are few). `sure`: the large one at once, else a link nobody knows gets the small one first (Shelf.figure) */
  const boardWide = () => Math.min(globalThis.innerWidth || 390, (globalThis.innerHeight || 844) * 0.62);
  const ratio = () => Math.min(3, globalThis.devicePixelRatio || 1);
  function sizeOf(q, sure) {
    const l = link();
    if (!l || canvasOnly() || !gpu() || !sizeFor(((80 * boardWide()) / 390) * ratio())) return 0;
    return sure || l === 2 || WARMED.has(figureFile(q.key, 1, q.back).url) ? 1 : 0;
  }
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
    const files = () => softly(arena).concat(common(arena), [...cast(mine, true), ...cast(more)].map((q) => figureFile(q.key, sizeOf(q, true), q.back)), roofs.file, effects(mine, true));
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
  const LOOK_MS = 3000, READ_MS = 20000;
  /* `more` left out (null): the rival is not known yet, as while a match is searched for. Everything else is read, the won stage's
     tent too, and `foes(ids)` says later who comes */
  function need({ arena, cards: mine = [], more = [], lead = [], demo = false }) {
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
      return { ready: plainFiles([...base, ...actors, ...effects([...mine, ...theirs], true)]), stop };
    }
    const firstLook = softly(arena);
    for (const f of firstLook) { const e = image(f.url), tell = () => {}; e.tell.add(tell); held.push({ url: f.url, release: () => drop(e, tell) }); }
    /* here: only the files, into the browser's cache; not up in the graphics yet */
    function read(files, here) {
      if (gone || !files.length) return Promise.resolve(false);
      const g = renderer();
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
       a search of two seconds was */
    function part(before, list, here) {
      let go; const next = new Promise((yes) => { go = yes; });
      const up = before.then(() => { const files = typeof list === 'function' ? list() : list, done = read(files, here); if (files.every((f) => WARMED.has(f.url))) go(); return done; });
      up.then(go, go);
      return { up, next };
    }
    /* the sheets with pages (the tents) wait a moment for that word, the others come at once. A match's board can stand on the small
       park and tents, but nothing stands in for a fighter: everybody's small pictures are first in the line then */
    const here = lead.length > 0, crowd = here ? [] : [small.file, smallBack.file], paged = base.filter((f) => f.o.pages), plain = base.filter((f) => !f.o.pages && !crowd.includes(f));
    const all = part(Promise.resolve(), crowd), seen = part(all.next, plain, here), stand = part(all.next.then(() => told() || look(LOOK_MS, () => gone)), paged, here), first = Promise.all([seen.up, stand.up]);
    let raw = here || !renderer(); // read into the browser's cache only: the renderer takes them when it can (up)
    /* `lead`: whom a board waits for before it opens; it waits for their files alone, the arena's painting covers it until
       they are up in the graphics (screen.js, cover). They come in the small size, so that a slow line is soon done with
       them (a quarter of a second, not four of them for the whole deck), then what their landing is made of, then
       everybody in the size to be drawn. Without them the player's own fighters come before the effects */
    const firstCast = cast(lead, true), leads = new Set(firstCast.map((q) => 'b/' + q.key));
    const front = firstCast.map((q) => figureFile(q.key, 0, true)), loose = R.FxDraw ? [R.FxDraw.file] : [];
    // Let the stage answer during the opening reads before choosing fighter sizes.
    let mates;
    const team = () => (mates = own.map(fileOf)), head = part(Promise.all([seen.next, stand.next]), front, here), lit = first.then(() => head.up);
    const third = part(head.next, front.length ? loose : team), fourth = part(third.next, front.length ? team : loose), ready = Promise.all([first, head.up, third.up, fourth.up]).then(() => fourth.up);
    /* the small pictures of whom the board opened with: the large ones have followed them (a board that still draws one holds it itself) */
    const lift = () => { const small = new Set(front.map((f) => f.url)); for (const f of mates) small.delete(f.url); for (let i = held.length; i--;) if (small.has(held[i].url)) held.splice(i, 1)[0].release(); };
    ready.then((ok) => { if (front.length && ok && !gone) setTimeout(lift, 2000); }, () => {});
    const rivals = () => cast(theirs).map(fileOf), tent = [roofs.file], hits = part(fourth.next, () => effects(mine)).next;
    part((open ? part(part(hits, tent).next.then(() => known), rivals) : part(part(hits, rivals).next, tent)).next, () => effects(theirs).filter((f) => !effects(mine).includes(f)));
    /* the pictures a board opens on, sent up to the renderer that has come meanwhile: its first frame has them all then,
       and is not a dark park with a hand in front of it */
    const up = () => { if (gone || !raw || !renderer()) return lit; raw = false; return Promise.all([seen.up.then(() => read(plain)), stand.up.then(() => read(paged)), lit.then(() => read(front))]); };
    if (here) seen.up.then(up, () => {});
    /* The board's own handle keeps a fighter on the GPU. A small sheet which it has outgrown can leave the
       preload as well. Leave lookups and releases scoped to this match, even while a result overlaps the next one. */
    const readyOnGpu = (url) => held.some((p) => p.url === url && p.gpu && p.gpu());
    const releaseGpu = (url) => { for (let i = held.length; i--;) if (held[i].url === url && held[i].gpu) held.splice(i, 1)[0].release(); };
    // The shelf now owns the park and crowd. Retaining the preload's Canvas copies keeps them alive even after promotion.
    const releaseBase = () => {
      const done = () => {
        const urls = new Set([...firstLook, ...base].map(f => f.url));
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
    return { first, lit, ready, up, foes, face: base[0].url, stop, leads, readyOnGpu, releaseGpu, releaseBase, rise };
  }
  const shelf = (surface, o) => new Shelf(surface, o);
  return { Shot, need, warm, strike, throws, face, figureFile, ground, softly, cars, sheets: () => [sheet.file, roofs.file], figures, key, rows, react, reach, fit, shelf, renderer, wanted, gpu, CLIP, STAND };
})();

/* ---- board-kit.js ---- */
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
       shield: the share of f that is a shield, the bar's golden end, spent before the health */
    unit(c, v, x, y, w, f, g, level, shield = 0) {
      const row = this.row(w, this.dimensions), D = row[0], bw = row[1], bh = row[2];
      const i = w > this.rows[1] ? 0 : w > this.rows[2] ? 1 : 2, bar = BAR[i], e = Math.max(D * 0.05, 0.6), x0 = x + D + e * 1.2, y0 = y + (D - bh) / 2;
      this.stamp(c, bar.bed, x0 - e * 2, y0 - e * 2, bw + e * 4, bh + e * 4);
      const least = f > 0 ? Math.max(f, 0.05) : 0;
      if (g > least) this.part(c, bar.lost, x0, y0, Math.min(1, g), bw, bh);
      if (shield > 0) this.part(c, bar.shield, x0, y0, Math.min(1, least), bw, bh);
      if (least > shield) this.part(c, bar.fill[v], x0, y0, Math.min(1, least - shield), bw, bh);
      this.stamp(c, bar.coin[v], x, y, D, D);
      const kind = i === 2 ? 'lv1' : 'lv0'; this.number(c, kind, level, x + D / 2, y + D / 2, (D * 0.8 * (level > 9 ? 0.84 : 1)) / this.num[kind].s);
    }
    /* f: what is left of the health, g: a moment ago; cover: what lies over the tent, the bar's golden end like a fighter's shield */
    tentBar(c, v, x, y, f, g, cover = 0) {
      const w = this.tent[0], h = this.tent[1], e = this.edge * 2, least = f > 0 ? Math.max(f, 0.04) : 0;
      this.stamp(c, 'tentbed', x, y);
      if (cover > 0) { const all = 1 + cover; f /= all; this.part(c, 'tentshield', x + e, y + e, Math.min(1, f + cover / all), w - e * 2, h - e * 2); this.part(c, TENT_FILL[v], x + e, y + e, f, w - e * 2, h - e * 2); return; }
      if (g > least) this.part(c, 'tentlost', x + e, y + e, Math.min(1, g), w - e * 2, h - e * 2);
      this.part(c, TENT_FILL[v], x + e, y + e, Math.min(1, least), w - e * 2, h - e * 2);
    }
    /* how many stand in one tile, at its left top */
    count(c, n, x, y, w) { const t = this.tag('×' + fmt(n), Math.max(w * 0.27, 11), '#fff3d2', 'count'); c.drawImage(t.img, x - 1, y - 1, t.w, t.h); }
    number(c, kind, n, x, y, k = 1) {
      // Keep the glyphs and their unscaled widths on this sheet. The same number moves and changes size each frame.
      const q = this.num[kind], lang = R.app.activeLocale?.() || document.documentElement.lang;
      if (q.lang !== lang) { q.lang = lang; q.runs.clear(); }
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

/* ---- board.js ---- */
/* The ride match's board: the park, three stages with a tent at each end, the fighters between them, their health, the paint they
   throw, and what a held card would do. It draws what R.Model says and changes nothing in the match.
     create({ host, model, arena, me, quality, surface, demo, stages })
       -> { layout(box), frame(view, now), present(period), stageAt, fighterAt, spot, marks, figure, layer, ... }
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

  /* what a phone can take: each step leaves something out or draws a little less sharp, never another picture. [effects
     step, share of the screen's sharpness] */
  const LADDER = [[2, 1], [1, 1], [1, 0.85], [0, 0.72], [0, 0.58]];
  class Ladder {
    constructor(at) { this.from = this.at = clamp(at | 0, 0, LADDER.length - 1); this.n = 0; this.sum = 0; this.last = 0; this.hold = 5000; this.since = 0; this.good = 0; this.rose = false; this.wait = 0; }
    /* another surface draws from here on: what the one before it could not take says nothing about this one, and its first
       pictures, with everything still on its way to the graphics chip, say nothing either */
    anew(now) { this.at = this.from; this.n = this.sum = 0; this.since = this.good = now; this.rose = false; this.hold = 5000; this.wait = now + 1500; }
    /* true when the step changed */
    tick(now) {
      const d = now - this.last;
      this.last = now;
      if (!(d > 0) || d > 400 || now < this.wait) { this.n = this.sum = 0; return false; }
      this.sum += d; this.n++;
      if (this.sum < 1200) return false;
      const ms = this.sum / this.n;
      this.n = this.sum = 0;
      if (ms > 34.8) { // under thirty pictures a second
        this.good = now;
        if (this.at >= LADDER.length - 1 || now - this.since < 1000) return false;
        if (this.rose && now - this.since < 8000) this.hold = Math.min(90000, this.hold * 2.5); // it had just gone up: longer before the next try
        this.at++; this.since = now; this.rose = false;
        return true;
      }
      if (ms > 24) this.good = now;
      if (this.at > 0 && now - this.good > this.hold && now - this.since > this.hold) { this.at--; this.since = this.good = now; this.rose = true; return true; }
      return false;
    }
  }

  function create(o) {
    const host = o.host, me = o.me ? 1 : 0, only = o.demo && o.stages && o.stages.length ? o.stages : [0, 1, 2];
    const ladder = new Ladder(typeof o.quality === 'number' ? 2 - o.quality : 0);
    const firsts = [null, null]; // each view side's first fighter: its card, since when it stands here and since when with its own pictures
    const U = new Map(), gone = new Map();   // fighters on the board; those who have just left it, for spot()
    const ghosts = [];                       // who is knocked out or taken back
    const blows = [], volleys = [], daubs = [], inked = [], pops = [], turned = [], came = new Map(), felled = []; // what the log has told since the last picture: throws that have landed, those of the tents, tents hit by anything else, fighters hit by a Trick, lines that turn round, who came, who fell as it came
    let coming = [];                         // who was on the way in the last picture
    const struck = [[0, 0, 0], [0, 0, 0]], shown = [[-1, -1, -1], [-1, -1, -1]], shutAt = [0, 0, 0];
    let surface = null, shelf = null, kit = null, layers = {}, looks = new Map(), g = null, box = null, m = null, T = 0, NOW = 0, was = 0, W = 0, H = 0, dens = 1;
    let list = null, listKey = '', room = [null, null, null], camera = { x: 0, y: 0, z: 1 }, camKey = '', groundKey = '', rideKey = '', marksGen = 0, heldUp = false, disposed = false, stage = null, unhook = null, own = null, asked = 0, fonts = 0, first = true, paper = null;

    // ---- what it draws on -----------------------------------------------------------------------------------------
    /* the match renderer's surface where the page has one now, a plain canvas otherwise */
    function gpuSurface() {
      if (o.demo || o.plain) return null;
      if (o.surface) return o.surface.kind === 'gpu' ? o.surface : null;
      const G = Art.gpu();
      if (!G || !Art.wanted()) return null;
      try {
        const got = G.surfaceNow({ root: host, host, server: R.app.matchRendererServer ? R.app.matchRendererServer() : undefined });
        stage = got && got.stage;
        return got && got.surface && got.surface.kind === 'gpu' ? got.surface : null;
      } catch (_) { return null; }
    }
    const PLAIN = {
      kind: 'canvas', context: (c, a) => c.getContext('2d', a), offscreen(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; },
      sheet: () => null, release() {}, dispose() {}, density: (s) => Math.min(o.demo ? 2.5 : 2, globalThis.devicePixelRatio || 1) * s,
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
      pending.settle(now);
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
      const c = surface.context(el, { layer: name, ...attrs });
      return { el, c, name, full: false };
    }
    function resize(l) { const w = Math.max(1, Math.round(W * dens)), h = Math.max(1, Math.round(H * dens)); if (l.el.width !== w) l.el.width = w; if (l.el.height !== h) l.el.height = h; l.el.style.width = W + 'px'; l.el.style.height = H + 'px'; l.full = true; }
    /* clears a layer and gives its context, scaled to the board's CSS px, zoomed and shaken with it */
    function begin(l) {
      const c = l.c, z = dens * camera.z;
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (l.full) c.clearRect(0, 0, l.el.width, l.el.height);
      c.setTransform(z, 0, 0, z, ((W / 2) * (1 - camera.z) + camera.x) * dens, ((H / 2) * (1 - camera.z) + camera.y) * dens);
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      l.full = true;
      return c;
    }
    function empty(l) { if (l.full) { begin(l); l.full = false; } }

    // ---- where everything is --------------------------------------------------------------------------------------
    let stood = '';
    function layout(b) {
      const share = LADDER[ladder.at][1];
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
      if (kit) kit.drop();
      kit = new Kit(surface, dens, u); fonts = document.fonts && document.fonts.check && !document.fonts.check('800 20px "Baloo 2"') ? 1 : 0;
      if (fonts === 1) document.fonts.load('800 20px "Baloo 2"').then(() => { fonts = 2; }, () => {});
      for (const l of Object.values(layers)) resize(l);
      for (const l of looks.values()) if (l) resize(l);
      groundKey = rideKey = idleBars = ''; heldUp = true;
      /* another size: everybody stands at once where it puts them. Another sharpness or surface moves nobody, walkers walk on */
      if (stood !== at) for (const r of U.values()) { r.x = undefined; r.fly = r.turn = null; r.up = 0; } // (a step or a turn begun in the old size would end in the old places)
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
    /* everybody of side s on stage l: who stands there, who is on the way, and `extra`, a card held over it */
    function lineup(s, l, extra) {
      // Arrivals change size each frame. Reuse only standing places, while the same units stand in the same order.
      const team = m.army[s][l], slot = 3 * s + l, keep = !extra && (!m.pend.length || !m.pend.some((e) => e.s === s && e.l === l && !e.c.trick));
      const saved = keep && settled[slot];
      if (saved && saved.g === g && saved.jobs === m.C.jobs && saved.list.length === team.length &&
        team.every((u, i) => { const q = saved.list[i], r = U.get(u.id); return u === q.u && u.c === q.c && r?.u === u && r.key === q.key; })) return saved.list;
      const list = team.map((u) => { const r = U.get(u.id); return { c: u.c, u, key: r && r.c === u.c && r.s === s ? r.key : Art.key(u.c.id, u.i) }; });
      const add = (c, n, more, first = 0) => { for (let i = first; i < first + n; i++) list.splice(R.Core.seat(list, c), 0, { c, nth: i, key: Art.key(c.id, i), ...more }); };
      for (const e of m.pend) if (e.s === s && e.l === l && !e.c.trick) add(e.c, e.draw ? e.c.count || 1 : 1, { e }, e.i || 0);
      if (extra) add(extra, extra.count || 1, { held: true });
      seats(vOf(s), l, list);
      if (keep) settled[slot] = { g, jobs: m.C.jobs, list };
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
        case 'move': if (r && r.x !== undefined) { r.fly = { at: NOW, x: r.x, y: r.y, mirror: r.mirror }; r.turn = null; } break;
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
        if (r.l !== q.l || taken.has(r)) continue;
        const u = r.u, when = won || rises(r.c, q.c) ? r.fell : u && (u.c.pulse ? u.pulse - u.c.pulse.step : u.start), d = when === undefined ? 1e9 : Math.abs(q.e.t - m.R.summon - when);
        if (d < far && d <= m.R.beat) { far = d; best = r; }
      }
      if (!best) return null;
      taken.add(best);
      const at = beside({ r: best, still: won || rises(best.c, q.c) }, q.l);
      taken.add(at); return at;
    }
    function beside(at, l) {
      const r = at.r, u = g.u, side = r.x < g.cx[l] ? 1 : -1;
      if (at.x !== undefined && (at.still || U.get(r.id) !== r || r.l !== l)) return at;
      return Object.assign(at, at.still ? { x: r.gx, y: r.gy, x0: r.gx, y0: r.gy, k: 1 } : { x: clamp(r.x + side * r.w * 0.55, g.X[l] + 14 * u, g.X[l] + g.lw - 14 * u), y: r.y + 2 * u, x0: r.px || r.x, y0: (r.py || r.y) - r.h * 0.3, k: 0.86 });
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
          if (!q.u) { Object.assign(q, { v, l, s, tile: q.h, before, atk: R.Core.scale(q.c.atkM, q.e.z) }); q.at = q.e.draw ? null : cradle(q, taken); arriving.push(q); continue; }
          before++;
          let r = U.get(q.u.id);
          if (r && (r.c !== q.u.c || r.s !== s)) { aside(r); r = null; } // somebody else had this number
          if (!r) {
            r = { id: q.u.id, sd: q.u.id, key: q.key, s, v, x: undefined, hurt: -1e9, nick: -1e9, hard: 0, stuck: -1e9, hp: -1, px: 0, py: 0, at: NOW, back: !v };
            if (!first && T - q.u.start < 6) { const p = landed(v, s, l, q.u.c, q.u.i || 0); r.x = p.x; r.y = p.y; r.h = q.h * p.k; r.w = q.w; }
            U.set(r.id, r);
          }
          r.u = q.u; r.c = q.c; r.l = l; r.v = v; r.s = s; r.seen = NOW; r.more = all || (!!helper && helper !== q.u); r.front = q.u === team[0]; r.n = q.n; r.tx = q.x; r.ty = q.y; r.tw = q.w; r.mirror = r.fly && NOW - r.fly.at < MOVE_MS / 2 ? r.fly.mirror : q.mirror; // (pushed to a stage where it faces the other way, it turns at the top of its way)
          if (r.x === undefined) { r.x = q.x; r.y = q.y; r.h = q.h; r.w = q.w; }
          else if (r.fly) {
            const t = clamp((NOW - r.fly.at) / MOVE_MS, 0, 1), e = inOut(t);
            r.x = lerp(r.fly.x, q.x, e); r.y = lerp(r.fly.y, q.y, e); r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k; r.up = Math.sin(Math.PI * t) * 54 * u;
            if (t >= 1) { r.fly = null; r.up = 0; }
          } else if (r.turn) {
            const t = clamp((NOW - r.turn.at) / TURN_MS, 0, 1), e = inOut(t), way = q.y - r.turn.y;
            // (the arc stays on the glass: whoever turns at the edge of a full stage goes round in what room there is)
            const x = lerp(r.turn.x, q.x, e), arc = clamp(way / (40 * u), -1, 1) * (r.w > 50 * u ? 45 : 30) * u, side = Math.max(r.w, q.w) / 2, spare = Math.max(0, arc > 0 ? W - side - Math.max(r.turn.x, q.x) : Math.min(r.turn.x, q.x) - side);
            r.x = x + Math.sin(Math.PI * e) * clamp(arc, -spare, spare); r.y = lerp(r.turn.y, q.y, e); r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k;
            r.up = Math.abs(Math.sin(Math.PI * 2 * t)) * (Math.abs(way) > 3 * u ? 5 : 9) * u;
            if (t >= 1) { r.turn = null; r.up = 0; }
          } else { const go = Math.min(k, (PACE * dt * u) / Math.max(1e-6, Math.hypot(q.x - r.x, q.y - r.y))); r.x += (q.x - r.x) * go; r.y += (q.y - r.y) * go; r.h += (q.h - r.h) * k; r.w += (q.w - r.w) * k; const far = Math.hypot(q.x - r.x, q.y - r.y) / u; r.up = far > 3 ? Math.abs(Math.sin(far / 13)) * Math.min(5, far / 5) * u : 0; } // it walks: a small step up and down
          order.push(r);
        }
      }
      // who is not there any more: knocked out, its stage closed, or never really there (a guess taken back)
      for (const r of U.values()) if (r.seen !== NOW) {
        U.delete(r.id);
        r.how = r.out ? 'ko' : !m.open[r.l] ? 'leave' : 'fade'; r.end = NOW; r.fell = T; r.gx = r.x; r.gy = r.y; r.front = false; r.from = r.hold = null;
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
        const r = { id: e.u, sd: e.u, key, s: e.s, v, l: e.l, c, x: p.x, y: p.y, px: p.x, py: p.y, gx: p.x, gy: p.y, sortY: p.y + (e.i || 0) * 0.01, h, w: p.w || h * 0.7, n: 1, i: Math.max(0, Art.react(key, 'hit', !v)), mirror, sx: mirror ? -1 : 1, sy: 1, rot: 0, back: !v, out: true, intercepted: true, how: 'ko', end: NOW, fell: T, front: false };
        ghosts.push(r); gone.set(r.id, r);
      }
      for (const r of gone.values()) if (NOW - r.end > KEEP_MS) gone.delete(r.id);
      came.clear(); felled.length = 0; coming = arriving;
      return { order: order.sort((a, b) => a.y - b.y), arriving };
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
      const own = Art.strike(r.key, d, r.back), how = shelf.has(r.key, r.back, r.n && r.h * dens) ? Art.throws(r.key, r.back) : null; // (while a small one stands in for it nobody sees its hands: the paint comes out of its middle)
      r.hold = how && t >= 0 && t < WIND ? { how, at: how.at[t < WIND / 2 ? 0 : 1], t } : null;
      if (own >= 0 && how) i = own; // its throw is drawn: nothing else moves it
      else if (d < 9 * FR) {
        if (own >= 0) i = own;
        const f = d < WIND ? -0.4 * (d / WIND) : d < WIND + 90 ? lerp(-0.4, 1, (d - WIND) / 90) : Math.max(0, 1 - (d - WIND - 90) / 260); // back, then forward with the throw
        y += dir * 4 * f * u * (r.h / (90 * u)); sy += 0.03 * f;
      }
      const hurt = NOW - r.hurt, halt = ice || stun ? Art.react(r.key, 'stopped', r.back) : -1;
      if (halt >= 0) i = halt;
      else if (hurt < HURT_MS && !(d >= 0 && d < BUSY)) { const n = Art.react(r.key, 'hit', r.back); if (n >= 0) i = n; } // its own throw goes first
      if (hurt < 240) { const f = 1 - hurt / 240; white = hurt < 110 ? (1 - hurt / 110) * (0.2 + 0.25 * r.hard) : 0; sx += 0.05 * f; sy -= 0.06 * f; }
      else if (NOW - r.nick < 180) { const f = 1 - (NOW - r.nick) / 180; sx += 0.03 * f; sy -= 0.04 * f; }
      if (NOW - r.stuck < 300) x += Math.sin((NOW - r.stuck) / 22) * 3 * u * (1 - (NOW - r.stuck) / 300);
      if (r.fly) rot = Math.sin(clamp((NOW - r.fly.at) / MOVE_MS, 0, 1) * Math.PI) * 0.22 * Math.sign(r.tx - r.fly.x || 1);
      // The strike slot still determines timing. The displayed cel and its face mask always travel together.
      r.air = null; r.px = x; r.py = y; r.i = i; r.cell = how ? (how.poses?.[i] ?? i) : 0; r.sx = r.mirror ? -sx : sx; r.sy = sy; r.rot = rot; r.white = white;
      if (!flies) r.from = null; else if (leaves) letGo(r, how);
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
      r.from = { more: r.more, l: r.l, t0: clamp(1 + r.p / FLY, 0, 0.9), x, y, height: r.h / g.u, mirror: r.mirror, how, w: how ? how.at[2][2] * r.h / g.u : HEAD * clamp(r.w / (62 * g.u), 0.5, 1) };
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
    /* what lies on the floor: the puddles under the tents, the light of a held card, a won stage */
    function drawRides() {
      let key = shelf.gen + '|' + marksGen + '|' + camKey + '|';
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
    function drawTent(c, l, v) {
      if (!v) drawToss(c, l, v, true); // its doorway looks away from the viewer: the paint comes up behind the roof
      const s = v ? 1 - me : me, f = loss(s, l), n = shelf.steps, t = NOW - struck[v][l], hit = t < 260 ? 1 - t / 260 : 0;
      if (f > 0.33) shelf.ahead(); // its long tent may be needed soon
      const i = f <= 0 ? 0 : f >= 1 ? n - 1 : 1 + Math.min(n - 3, Math.floor(f * (n - 2)));
      c.save(); c.translate(g.cx[l], Y(g.foot[v]));
      if (hit) { c.rotate(Math.sin(t / 30) * 0.018 * hit); c.scale(1 + 0.025 * hit, 1 - 0.04 * hit); }
      const puff = tosses[v][l].puff; if (puff) c.scale(1 - 0.03 * puff, 1 + 0.055 * puff);
      shelf.paint(c, 'tent/' + v + '/' + i, 0, 0, g.u); c.restore();
    }
    /* what a fighter had at first, a shield too, and the share of it that is gone: its bar and the paint on it say the same */
    // A shield bearer won over by the Conductor starts on its new side without a shield.
    const whole = (q) => q.max + (q.c.shieldM && !q.wo ? R.Core.scale(q.c.shieldM, q.z) : 0), lost = (q) => Math.max(0, 1 - (q.hp + q.sh) / whole(q));
    const aboveStain = (r) => r.v && r.n && r.hold && r.hold.at[3] && lost(r.u) > 0;
    function drawFighters(order, arriving) {
      const c = begin(layers['pk-fig']), u = g.u, all = [];
      drawCars(c);
      for (const r of order) { pose(r); if (r.n) all.push(r); }
      toss();
      for (const r of order) if (r.from) { r.aims = aimsAt(r); r.aim = r.aims[0]; r.far = passed(r); }
      for (const r of all) { // its own colour on the floor under it, and its shadow
        const w = r.w * 1.16;
        shelf.puddle(c, r.v, r.x, r.y, w, 0.85); kit.stamp(c, 'shadow', r.px - w * 0.36, r.y - w * 0.1, w * 0.72, w * 0.2);
      }
      for (const l of only) if (m.open[l]) for (const v of [0, 1]) all.push({ tent: true, l, v, y: Y(g.foot[v]) });
      for (let i = ghosts.length - 1; i >= 0; i--) {
        const r = ghosts[i], t = NOW - r.end, ko = r.how === 'ko';
        if (t > KO_MS || (r.intercepted && !m.open[r.l])) { ghosts.splice(i, 1); continue; }
        if (t > (r.intercepted ? HURT_MS : ko ? 110 : 180)) continue;
        r.alpha = ko ? 1 : 1 - t / 180;
        r.white = ko ? 0.4 * Math.max(0, 1 - t / 110) : 0;
        all.push(r);
      }
      for (const q of arriving) if (m.open[q.l]) { emerge(q); if (q.alpha > 0) all.push(q); }
      all.sort((a, b) => (a.sortY === undefined ? a.y : a.sortY) - (b.sortY === undefined ? b.y : b.sortY));
      for (const r of all) {
        if (r.tent) { drawTent(c, r.l, r.v); continue; }
        c.globalAlpha = r.alpha === undefined ? 1 : r.alpha;
        if (r.from && !r.far) fly(c, r, order.length > 16);
        // A grip over a stained body goes on the top layer once, after the stain pass.
        put(c, r, r.px, r.py, r.h, r.sx, r.sy, r.rot, r.white, aboveStain(r) ? null : r.hold); c.globalAlpha = 1;
      }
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
    const places = new Map();
    function place(key, i, back) {
      const at = back ? 'b' : key + '/' + i; let q = places.get(at); if (q) return q;
      const f = back ? null : Art.face(key, i);
      if (!f) q = [0, -0.24, 0.27];
      else {
        const [l, r, up] = Art.reach(key, false), chin = -f.y - f.r, room = [[0, -chin * 0.44, clamp(chin * 0.52, 0, 0.34) * 1.3, 1.3], [0, -(up + f.r - f.y) / 2, (up - f.r + f.y) / 2 * 0.92, 1], [(l + f.x - f.r) / 2, f.y, (f.x - f.r - l) / 2 * 0.92, 1], [(r + f.x + f.r) / 2, f.y, (r - f.x - f.r) / 2 * 0.92, 1]];
        q = room.reduce((a, b) => (b[2] > a[2] + 0.01 ? b : a)); q = [q[0], q[1], clamp(q[2] / q[3], 0.08, 0.32)];
      }
      places.set(at, q); return q;
    }
    /* the mark of the n-th throw of r: on `foe`, somebody of the other side as it stands in this picture, or on the tent */
    function mark(r, foe, n, lane = r.l) {
      const a = rnd(r.sd * 3 + n) - 0.5, b = rnd(r.sd * 7 + 5) - 0.5;
      if (!foe) return { x: g.cx[lane] + a * 44 * g.u, y: Y(g.foot[1 - r.v]) - (22 + 14 * b) * g.u, size: 1, id: 0 };
      const [x, y, w] = place(foe.key, foe.cell ?? foe.i ?? 0, foe.back);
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
    const track = (r, how, aim = r.aim) => { // its way: from the hand to the mark, in an arc
      const u = g.u, q = r.from, x0 = g.cx[q.l] + q.x * u, y0 = g.mid + q.y * u, X = aim.x - x0, Y1 = aim.y - y0, up = Math.max(how ? how.arc : 0, r.lob ? LOB : 0) * (Math.hypot(X, Y1) + 30 * u);
      const py = (f) => y0 + Y1 * f - 4 * up * f * (1 - f);
      const h = q.height * u, room = q.w * u * 0.56;
      // Wind-ups over the head need their turn later on short throws. On a diagonal let a side-arm
      // throw clear its own hand before it cuts across the lane. Both arcs end at the actual mark.
      const reach = clamp((how?.bend || 0) * h * (q.mirror ? -1 : 1), Math.min(0, room - x0), Math.max(0, W - room - x0));
      if (r.v && how) {
        const peak = clamp(0.55 * h / Math.max(0.1, Y1 - 2.5 * up), 0.14, 0.55);
        const d = reach * clamp(1.25 - Math.abs(how.at[2][0]) * 1.5, 0.15, 1);
        const px = (f) => {
          if (f < peak) { const a = f / peak; return x0 + d * a * (2 - a); }
          const b = (f - peak) / (1 - peak);
          return x0 + d + (X - d) * b * b * (2 - b);
        };
        // The streak points along the instantaneous velocity of its head.
        const vx = (f) => {
          if (f < peak) return 2 * d * (1 - f / peak) / peak;
          const b = (f - peak) / (1 - peak);
          return (X - d) * b * (4 - 3 * b) / (1 - peak);
        };
        return { px, py, vx, Y1, up };
      }
      const delay = reach * X < 0, bend = reach * (256 / 27);
      const px = (f) => x0 + X * (delay ? f * f : f) + bend * f * (1 - f) ** 3;
      const vx = (f) => X * (delay ? 2 * f : 1) + bend * (1 - f) ** 2 * (1 - 4 * f);
      return { px, py, vx, Y1, up };
    };
    function passed(r) { // an exposed release stays in front. A hidden one comes out beyond the silhouette.
      const k = way(r), q = r.from;
      return !!r.v || !!q.how?.at[2][3] || k > 0.75 || track(r, q.how).py(k) + q.w * g.u < r.py - r.h * 1.04;
    }
    function fly(c, r, many) { for (const aim of r.aims) lump(c, r, many || aim !== r.aim, aim, aim === r.aim ? 1 : 0.72); }
    function lump(c, r, many, aim, part) {
      const u = g.u, k = way(r), q0 = r.from, how = q0.how, { vx, Y1, up, px, py } = track(r, how, aim);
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
    const lump0 = () => ({ id: 0, c: null, nth: 0, t0: 0, x: 0, y: 0, size: 0, lost: false, turn: -1e9 }), NONE = [];
    const tosses = [0, 1].map(() => [0, 1, 2].map(() => ({ beat: -1, n: 0, k: 0, all: 0, puff: 0, size: 0, lane: 0, list: Array.from({ length: TOSS }, lump0) })));
    const dots = []; let dotAt = 0;
    const GAPE = [47, 14]; // where the paint leaves a tent, units above its foot: the top of a roof, a doorway
    /* where on a body a tent's paint lands: a little beside a performer's, and its face stays free too. Into q, in the board's units from the middle of stage l; `k`: how far it gets there from where q was */
    function bodyOf(q, l, sd, key, i, back, mirror, px, py, h, k = 1) {
      const [x, y, w] = place(key, i, back), side = (sd * 7) % 3 - 1;
      q.x = lerp(q.x, (px + ((mirror ? -x : x) + (side || 0.4) * 0.5 * w) * h - g.cx[l]) / g.u, k); q.y = lerp(q.y, (py + (y - 0.12 * w * side) * h - g.mid) / g.u, k); q.size = clamp((h * w) / (REACH * g.u), 0.42, 1.1);
    }
    const body = (q, l, r, k) => bodyOf(q, l, r.sd, r.key, r.cell ?? r.i ?? 0, r.back, r.mirror, r.px, r.py, r.h, k);
    const seen = (f) => f.e || U.get(f.id)?.n; // (`e`: it is still coming)
    /* somebody who lands in the very moment of the throw is hit as well */
    const lands = (p, l, s, beat) => p.l === l && p.s === s && p.n > 0 && p.e.t <= beat;
    /* the i-th of `all` has a lump, or a mark, of its own where there are only `most` */
    const chosen = (i, all, most) => all <= most || Math.floor((i * most) / all) !== Math.floor(((i - 1) * most) / all);
    /* how a tent ducks (-1) and jumps (1), ms since its paint has left it */
    const jump = (ms) => (ms < -PUFF || ms > 330 ? 0 : ms < 0 ? -outC(1 + ms / PUFF) : ms < 90 ? lerp(-1, 1, ms / 90) : Math.cos(((ms - 90) / 240) * Math.PI * 1.5) * (1 - (ms - 90) / 240));
    function toss() {
      const throws = m.R.tentM > 0 && m.win === null, beat = (Math.floor(T / 10 + 1e-6) + 1) * 10, k = 1 + (T - beat) * 100 / FLY, most = LADDER[ladder.at][0] ? TOSS : TOSS / 2;
      for (const l of only) for (let v = 0; v < 2; v++) {
        const q = tosses[v][l], s = v ? me : 1 - me, open = throws && m.open[l];
        if (q.beat !== beat || !open) { // the last one has landed: on the ground, where nobody stands any more
          const late = (T - q.beat) * 100, hit = open && q.n && late < SPLAT ? volleys.find((e) => e.t === q.beat && e.l === l && e.s !== s) : null;
          for (let i = 0; i < q.n && open && late < SPLAT; i++) { const b = q.list[i]; if (b.id && (b.lost || !hit || !hit.to.includes(b.id))) { const d = dot(v, l, b.id, late); d.foe = 0; d.x = b.x; d.y = b.y; d.size = b.size; } }
          q.beat = beat; q.n = 0;
        }
        let line = open ? m.army[s][l] : NONE; if (open) for (const p of coming) if (lands(p, l, s, beat)) { if (line === m.army[s][l]) line = line.slice(); line.splice(R.Core.seat(line, p.c), 0, p); }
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
          const b = q.list[q.n++]; b.id = f.e ? 0 : f.id; b.c = f.c; b.nth = f.nth; b.t0 = k; b.lost = false; b.turn = -1e9;
          if (f.e) { const at = born(f, f.nth, f.e.draw ? f.c.count || 1 : 1); bodyOf(b, l, f.nth + 1, f.key, 0, !f.v, f.mirror, at.x, at.y, f.tile * at.k); }
        }
        for (let i = 0; i < q.n; i++) {
          const b = q.list[i], r = b.id && U.get(b.id); if (!b.id) continue;
          b.lost = !r || r.l !== l; if (!b.lost && r.n) body(b, l, r, NOW - b.turn < TURN ? Math.max(0, NOW - was) / Math.max(1, b.turn + TURN - was) : 1); // (it turns evenly, and is there after TURN however that one walks)
        }
      }
    }
    /* a lump is on its way to this one already (who is still coming has no number yet) */
    function after(q, f) { for (let i = 0; i < q.n; i++) { const b = q.list[i]; if (f.e ? !b.id && b.c === f.c && b.nth === f.nth : b.id === f.id) return true; } return false; }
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
      const foe = f.id && U.get(f.id); splats.push({ at: NOW - late, v, n, size: f.size * k, x: f.x, y: f.y, foe: foe ? foe.id : 0, dx: foe ? f.x - foe.px : 0, dy: foe ? f.y - foe.py : 0 });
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
    function drawStains(order) {
      const some = order.filter((r) => r.v && r.n && lost(r.u) > 0);
      if (!some.length) return;
      const gpu = surface.kind === 'gpu', dabbed = gpu && surface.lookDrawn === false, c = gpu && !dabbed ? layerOf('fx-look-paint', PAINT) : layers['pk-fig'].c;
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
      const spots = [place(r.key, 0, r.back)]; for (let j = 1; j < 60; j++) spots.push([lerp(x0, x1, 0.27 + 0.46 * rnd(r.sd * 11 + j * 5)), -lerp(0.15, up * 0.8, rnd(r.sd * 5 + j * 3))]);
      for (const room of [0.11, 0.07, 0]) if (out.length < 3) for (const q of spots) if (out.length < 8 && !out.includes(q) && faces.every((f) => Math.hypot(q[0] - f.x, q[1] - f.y) >= f.r + room)) out.push(q);
      out.key = r.key; r.dabs = out; return out;
    }
    /* the same on a plain canvas: the figure once more, painted on a sheet of its own */
    function plainStain(c, r, a) {
      const k = dens, w = Math.ceil(r.h * 1.5 * k), h = Math.ceil(r.h * 1.4 * k);
      paper = paper || document.createElement('canvas');
      if (paper.width < w || paper.height < h) { paper.width = Math.max(w, paper.width); paper.height = Math.max(h, paper.height); }
      const q = paper.getContext('2d');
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
      c.save(); stance(c, r.px, r.py, r.h, r.sx, r.sy, r.rot); c.drawImage(paper, 0, 0, w, h, -w / 2 / k, (-h * 0.9) / k, w / k, h / k); c.restore();
    }

    // ---- health ---------------------------------------------------------------------------------------------------
    const show = (n) => Math.max(n > 0 ? 1 : 0, Math.round(n / R.Core.SHOW));
    const hits = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    const barAt = (v, l) => { const [w, h] = kit.tent; return [g.cx[l] - w / 2, Y(g.foot[v]) - 0.5 * g.u, w, h]; };
    const levelOf = (u) => Math.max(1, Math.round((u.z - R.Core.HP) / m.R.lvStep) + 1);
    let idleBars = '';
    function drawBars(order) {
      // Before anyone lands, the six untouched tents keep the same signs across frames.
      const key = !order.length && !camera.x && !camera.y && camera.z === 1 && only.every((l) => m.open[l] &&
        m.hp[0][l] === m.max[0] && m.hp[1][l] === m.max[1] && !m.cover[0][l] && !m.cover[1][l] &&
        shown[0][l] <= m.max[me] && shown[1][l] <= m.max[1 - me]) ? m.max[0] + '|' + m.max[1] : '';
      if (key && key === idleBars) return;
      idleBars = '';
      const c = begin(layers.bars), k = 1 - Math.exp(-clamp(NOW - was, 0, 100) / 150);
      for (const r of order) {
        const q = r.u, all = whole(q), left = q.hp + q.sh;
        r.hp = r.hp < left ? left : r.hp + (left - r.hp) * k;
        if (!r.n) { r.box = null; continue; }
        const x = r.x - r.w / 2, y = r.y - (r.up || 0);
        kit.unit(c, r.v, x, y, r.w, left / all, r.hp / all, levelOf(q), q.sh / all);
        if (r.n > 1) kit.count(c, r.n, x, y - r.h, r.w);
        r.box = [x, y, x + r.w, y + kit.coin(r.w)];
      }
      for (const l of only) {
        if (!m.open[l]) continue;
        for (let v = 0; v < 2; v++) {
          const s = v ? 1 - me : me, hp = m.hp[s][l], [x, y, w, h] = barAt(v, l);
          shown[v][l] = shown[v][l] < hp ? hp : shown[v][l] + (hp - shown[v][l]) * k;
          kit.tentBar(c, v, x, y, hp / m.max[s], shown[v][l] / m.max[s], m.cover[s][l] / m.max[s]);
          kit.number(c, 'ride', show(hp), x + w / 2, y + h / 2);
        }
      }
      idleBars = key;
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
    /* the place under somebody a card is for: an ellipse with a broken white edge, as under a fighter about to come */
    function spotUnder(c, x, y, w, fill, line, over) {
      const a = w * 0.52, b = w * 0.15, cy = y - b * 0.3, low = over === undefined ? Math.PI / 2 : Math.asin(clamp((over - cy) / b, -1, 1)); // `over`: it goes behind what stands from there down
      c.beginPath(); c.ellipse(x, cy, a, b, 0, Math.PI - low, 2 * Math.PI + low); if (fill) { c.fillStyle = fill; c.fill(); }
      c.setLineDash([5 * g.u, 3.4 * g.u]); c.lineDashOffset = -((NOW / 55) % 8.4) * g.u; c.lineWidth = 2 * g.u; c.strokeStyle = line || '#fff'; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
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
    function frame(view, now) {
      if (disposed || !g) return;
      if (fonts === 2) { fonts = 0; const b = box; box = null; layout(b); }
      if (surface === PLAIN && !o.demo && !o.plain && (!own || pending)) promote(now);
      if (ladder.tick(now) && !o.demo) { const b = box; box = null; layout(b); }
      NOW = now; m = view && view.m;
      const ck = camera.x.toFixed(2) + ',' + camera.y.toFixed(2) + ',' + camera.z.toFixed(4);
      if (ck !== camKey) { camKey = ck; groundKey = rideKey = ''; }
      shelf.settle(now);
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
    function spot(kind, a, b, c) {
      if (!g) return null;
      const u = g.u, on = (l) => only.includes(l);
      if (kind === 'fighter') {
        const r = U.get(a) || gone.get(a);
        if (!r || r.h === undefined) return null;
        const x = r.px || r.x, y = r.py || r.y, [l0, r0, up] = Art.reach(r.key, r.back);
        return { x: x + (r.mirror ? -r0 : l0) * r.h, y: y - up * r.h, w: (r0 - l0) * r.h, h: up * r.h, fx: x, fy: y, hx: x, hy: y - 0.5 * up * r.h, front: r.front, l: r.l, s: r.s, more: r.more, air: r.air };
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
    function present(period) { if (surface === own && stage && stage.present) return stage.present(period) === true; return false; }
    function dispose() {
      if (disposed) return;
      disposed = true;
      if (unhook) unhook();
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
      layout, frame, present, stageAt, fighterAt, spot, marks, figure, signs, dispose, layer: layerOf,
      cam(c) { camera = c ? { x: c.x || 0, y: c.y || 0, z: c.z || 1 } : { x: 0, y: 0, z: 1 }; },
      size: () => ({ w: W, h: H, dpr: dens }), get firsts() { return { you: firsts[0], rival: firsts[1] }; }, get dressed() { return !!(shelf && shelf.dressed); }, step: () => LADDER[ladder.at][0], get surface() { return surface && surface.kind === 'gpu' ? surface : null; },
      /* the lab's and the suites' own look inside */
      get state() { return { step: ladder.at, dens, unit: g && g.u, kind: surface && surface.kind, fighters: U.size, ghosts: ghosts.length, splats: splats.length, stuck: splats.map((p) => ({ v: p.v, foe: p.foe })), dots: dots.filter((p) => NOW >= p.at && NOW - p.at < DOT).map((p) => ({ v: p.v, l: p.l, foe: p.foe, size: p.size })), tosses: tosses.flatMap((side, v) => side.map((q, l) => ({ v, l, beat: q.beat, k: q.k, puff: q.puff, to: q.list.slice(0, q.n).map((b) => ({ id: b.id, t0: b.t0, lost: b.lost, x: b.x, y: b.y })) }))), gen: shelf && shelf.gen, g, ground: !!(shelf && shelf.ground.at(0)), said: kit && kit.said, glyphs: kit && kit.num.ride.adv, who: [...U.values()].map((r) => ({ id: r.id, s: r.s, l: r.l, front: r.front, x: r.x, y: r.y, h: r.h, w: r.w, n: r.n, box: r.box, i: r.i, back: r.back, sx: r.sx, p: r.p, lob: !!r.lob, aims: (r.aims || []).map((a) => a.id) })) }; },
    };
  }
  return { create, ladder: LADDER, grid: { layout: gridLayout, plan: planTiles, FLOOR } };
})();

/* ---- fx-atlas.js ---- */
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

/* ---- fx-draw.js ---- */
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
      this.soft = 1; this.drawn = 0; this.free = this.lim = null; // where nothing is in the way of an effect at x (fx.js, Scene.free)
      this.A = R.FxAtlas.f; this.missing = new Set();
    }
    /* on what the board draws on now, or on nothing any more */
    stand(surface, gone) { if (this.shot) this.shot.drop(); for (const k in this.clips) this.clips[k].drop(); this.clips = {}; this.on = surface; this.shot = gone ? null : new R.Art.Shot(surface, file, NONE); }
    use(c) { this.c = c; this.ox = this.oy = 0; this.z = 1; this.lim = null; this.drawn = 0; }
    /* from here on everything is drawn round (x, y), z times as large */
    at(x, y, z = 1) { this.ox = x; this.oy = y; this.z = z; this.lim = this.free ? this.free(x) : null; }
    n(k) { return Math.max(1, Math.round(k * this.share)); }
    /* one piece: its middle x, y, its width w, how much of it, turned by rot; o: {h height, flip mirrored} */
    S(k, x, y, w, al = 1, rot = 0, o) {
      const f = this.A[k], c = this.c;
      if (!f) { if (!this.missing.has(k)) this.missing.add(k); return; }
      if (!c || !(al > .01) || !(w > .5)) return; const q = this.shot && this.shot.at(nth[k]); if (!q) return;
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
    /* one picture of a clip, q from 0 to 1 along it, w how wide the clip's whole canvas is */
    C(name, q, x, y, w, al = 1, rot = 0, o) {
      let n = frames[name]; if (n === undefined) { n = 0; while (this.A[name + '.' + n]) n++; frames[name] = n; }
      const k = name + '.' + Math.max(0, Math.min(n - 1, Math.floor(q * n))), f = this.A[k]; if (!f) { this.missing.add(k); return; }
      const z = w / f[6], fl = o && o.flip ? -1 : 1, dx = f[4] * z * fl, dy = f[5] * z, c = Math.cos(rot), s = Math.sin(rot); this.S(k, x + dx * c - dy * s, y + dx * s + dy * c, f[2] * z, al, rot, o);
    }
    /* the same as light: it is added to what is there */
    L(k, x, y, w, al, rot, o) { if (!(al > .01) || !this.c) return; this.c.globalCompositeOperation = 'lighter'; this.S(k, x, y, w, al, rot, o); this.c.globalCompositeOperation = 'source-over'; }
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

/* ---- fx-tricks.js ---- */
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
  const WATER = [.62, .86, 1], ICE = [.78, .94, 1], GOLD = [1, .82, .4], VIOLET = [.72, .5, 1], CYAN = [.45, .9, 1], PINK = [1, .42, .85], WARM = [1, .93, .78], FIRE = [1, .5, .16], GREEN = [.45, 1, .6], WHITE = [1, 1, 1],
    SIDE = [[.35, .62, 1], [1, .34, .45]];
  class Light {
    constructor() { this.list = []; this.figs = []; this.soft = 1; this.on = false; this.step = 2; this.faint = .004; }
    begin(on, step) { this.list = []; this.figs = []; this.soft = 1; this.on = on; this.step = step; this.faint = [.035, .015, .004][step]; } // faint: light this weak is left out, sooner on a slow phone
    get rich() { return this.on && this.step === 2; }
    q(o) {
      if (!this.on) return; const c = o.c || [1, 1, 1, 1]; o.k = 'q';
      o.c = [c[0], c[1], c[2], (c[3] === undefined ? 1 : c[3]) * (o.b === 'add' || o.m === 'dim' || o.m === 'wash' ? this.soft : .45 + .55 * this.soft)]; this.list.push(o);
    }
    b(e, name, p, x, y, o, extra) {
      if (!this.on) return; if (this.soft < .5 && o && o.n) o = Object.assign({}, o, { n: [Math.ceil(o.n[0] * .4), Math.ceil(o.n[1] * .4)] }); // a paler effect also throws fewer pieces
      this.list.push(Object.assign({ k: 'b', id: e.key + '|' + name, p, x, y, o: o || null }, extra || null));
    }
    fig(look, id, a, extra) { if (look === 'flash') a *= this.soft; if (this.on && id && a > .01) this.figs.push(Object.assign({ look, id, a: Math.min(1, a) }, extra || null)); }
    glow(x, y, rx, ry, c, a, o) { if (a > this.faint) this.q(Object.assign({ x, y, w: rx, h: ry, m: 'glow', c: [c[0], c[1], c[2], a], b: 'add' }, o || null)); }
    ring(x, y, r, w, c, a, chroma, o) { if (!(a > this.faint) || !(r > 0)) return; const T = r + w * 3 + 2; this.q(Object.assign({ x, y, w: T, h: T, m: 'ring', p: [r / T, w / T, chroma ? 1 : 0, 0], c: [c[0], c[1], c[2], a], b: 'add' }, o || null)); }
    shock(x, y, r, w, a, o) { if (!(a > this.faint) || !(r > 0)) return; const T = r + w * 2 + 2; this.q(Object.assign({ x, y, w: T, h: T, m: 'shock', p: [r / T, w / T, a, 0], b: 'add' }, o || null)); }
    /* a field over a box; a half of a stage is round only at the stage's own ends (owner, 14 December) */
    box(b, m, p, c, o) { if (b && b.w > 0 && b.h > 0) this.q(Object.assign({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w / 2, h: b.h / 2, m, p, c, cl: b.ft === undefined ? null : [Math.max(0, b.y - b.ft), Math.max(0, b.fb - b.y - b.h)] }, o || null)); }
    beam(x0, y0, x1, y1, r, top, a, dust, c, o) { if (!(a > .004)) return; const dx = x1 - x0, dy = y1 - y0; this.q(Object.assign({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: r, h: (Math.hypot(dx, dy) || 1) / 2, rot: Math.atan2(-dx, dy), m: 'beam', p: [top, a, dust, 0], c: [c[0], c[1], c[2], 1], b: 'add' }, o || null)); }
    streak(x0, y0, x1, y1, h, c, a, o) { if (!(a > .004)) return; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); this.q(Object.assign({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: Math.max(4, L / 2 + h), h, rot: Math.atan2(dy, dx), m: 'streak', p: [2.4, 1.2 / Math.max(1, L / 40), 0, 0], c: [c[0], c[1], c[2], a], b: 'add' }, o || null)); }
    star(x, y, r, points, a, c, s = 0) { if (a > .01 && r > .5) this.q({ x, y, w: r, h: r, m: 'star', p: [points, a, 0, 0], c: [c[0], c[1], c[2], 1], s }); }
    neon(b, w, c, a, r) { if (a > .004) this.q({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w / 2 + 12, h: b.h / 2 + 12, q: [b.w / 2, b.h / 2, 0, 0], m: 'neon', p: [a, r === undefined ? b.r || 0 : r, w, 0], c: [c[0], c[1], c[2], 1], b: 'add', cl: b.ft === undefined ? null : [Math.max(0, b.y - b.ft), Math.max(0, b.fb - b.y - b.h)] }); }
    /* half a stage in the dark for a moment, under the fighters: on a bright floor light has no colour, on a dim one it burns */
    dark(b, a) { if (b && a > .01) this.box(b, 'wash', [a, b.r || 0, 9, 0], [.07, .02, .12, 1], { under: true }); }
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

/* ---- fx-acts.js ---- */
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
        // a cone of fire: a beam inside, three waves of embers and a floor that glows on
        g.dark(b, .5 * env(u, 0, .1, .55, 1.1)); g.beam(P.x, P.y, P.x, y1, (b ? b.w : 110) * .52, .16, .42 * a, .5, [1, .26, .05]); g.beam(P.x, P.y, P.x, y1, (b ? b.w : 110) * .26, .12, .32 * a, .2, [1, .62, .16]);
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
        if (b) { const lvl = .34 * out3(seg(u, .02, .3)) * (1 - io(seg(u, .8, 1.35))); if (lvl > .004) { g.box(b, 'water', [lvl, b.r, 6, .8], [.6, 1, .95, 1], { t: u, s: e.sd }); } }
        flood(g, e, X, (T, i) => { if (i > 2) return; g.b(e, 'spl' + T.id, 'drops', T.x, T.feet - 6, { n: [22, 28], speed: [110, 320], floor: T.feet + 2, walls: w }); g.q({ x: T.x, y: T.feet + 1, w: T.h * .7, h: T.h * .2, m: 'puddle', p: [env(u, .04, .2, .9, 1.4), 0, 0, 0], c: [.3, .85, .85, 1], t: u, s: e.sd + i * .2, under: true }); g.fig('wet', T.id, env(u, .05, .2, .9, 1.4)); });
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
      look(e, u, X, g) { const P = e.P, Z = X.Z, k = seg(u, 0, .8); g.beam(P.x, P.feet + 6 * Z, P.x, P.feet - 190 * Z, 34 * Z, .5, .55 * env(u, 0, .12, .25, .7), .8, FIRE); for (let n = 0; n < 4; n++) g.b(e, 'rise' + n, 'sparks', P.x, P.feet, { n: [14, 18], box: [34 * Z, 4], colors: [0xfff0b0, 0xffa53c, 0xff5a1f], angle: -PI / 2, spread: .35, speed: [120, 380], gravity: [-140, -40], life: [.6, 1.1] }, { delay: n * .14 }); g.ring(P.x, P.feet, 74 * Z * out3(k), 6 * (1 - k) + 1, GOLD, 1 - k); g.floor(P.x, P.feet, 70 * Z, 24 * Z, FIRE, .8 * (1 - seg(u, .4, 1.2))); },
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
        const st = X.st(e.l), T = e.T[0] || e.P, Z = X.Z, b = X.half(1 - e.s, e.l), hi = b ? b.y + (e.s ? b.h * .46 : b.h * .54) : T.y - 40 * Z, lo = b ? b.y + (e.s ? b.h * .2 : b.h * .8) : T.y; if (b) g.dark(b, .74 * env(u, 0, .12, .8, 1.5));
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

/* ---- fx.js ---- */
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
    LAMPS = [[1, .32, .78], [.5, .3, 1], [.1, .72, 1]], // the lights of a dance floor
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

  /* a list by fighters' numbers after the server has given some of them other ones (R.Model, renamed): all of them move at once */
  const renamed = (map, to) => { const all = new Map(); for (const [id, x] of map) if (to.has(id)) all.set(to.get(id), x); for (const [id, x] of map) if (!to.has(id) && !all.has(id)) all.set(id, x); return all; };

  /* ---- everything an effect may ask: where things are in this frame, seen by the viewer (side 0 below, 1 above) */
  class Scene {
    constructor(fx) { this.fx = fx; this.light = fx.light; this.bodies = new Map(); this.W = this.H = 0; this.Z = 1; this.soft = 1; }
    begin(m, now) {
      const s = this.fx.board.size(); this.W = s.w; this.H = s.h; this.m = m; this.now = now; this.bodies.clear(); this.stages = [null, null, null]; this.halves = [[], []]; this.rides = [[], []]; this.units = null;
      let a = null, b = null; for (let l = 0; l < 3 && !a; l++) { a = this.st(l); b = this.half(0, l); }
      if (a) this.Z = clamp(Math.min(a.w / 118, b && b.h ? b.h / 165 : 1), .75, 1.9);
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
    body(id) {
      let b = this.bodies.get(id); if (b !== undefined) return b;
      const q = this.fx.board.spot('fighter', id); b = null;
      if (q) { const h = q.h, x = q.fx === undefined ? q.x + q.w / 2 : q.fx, f = q.fy === undefined ? q.y + h : q.fy; b = { id, x, y: f - h * .48, head: f - h, feet: f, h, w: q.w, l: q.l, front: q.front, more: q.more, air: q.air, hx: q.hx === undefined ? x : q.hx, hy: q.hy === undefined ? f - h * .48 : q.hy }; }
      this.bodies.set(id, b); return b;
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
      this.on = undefined; // the picture is asked for with the first frame, which knows the surface: on none it would be the plain one, read beside the pages
    }
    take(entry, view) { if (this.dead) return; if (view) this.view = view; if (this.queue.length < 400) this.queue.push(entry); }
    /* one effect that runs by itself: d how long it lasts, in ms. The oldest leaves when there are too many */
    add(o) { if (this.items.length >= MOST) this.items.shift(); o.key = (o.key || o.k) + '#' + (++this.n); o.sd = (this.n * .381) % 1; if (o.t === undefined) o.t = this.now; if (o.soft === undefined) o.soft = 1;
      this.items.push(o); return o; }
    kick(a, wait = 0) { if (this.jolts.length > 8) this.jolts.shift(); this.jolts.push({ a, t: this.now + wait }); }

    /* ---- one picture. A fault in one effect must never stop the match: it is dropped, counted, and the board goes on */
    frame(now, view) {
      if (this.dead) return; view = view || this.view; if (!view || !view.m) return;
      this.view = view; this.now = now; if (view.renamed) this.rename(view.renamed); const m = view.m, X = this.X, p = this.pen, g = this.light, board = this.board;
      this.gt = m.t + (view.part || 0); X.begin(m, now); if (!X.W || !X.st(0) && !X.st(1) && !X.st(2)) { this.queue.length = 0; return; }
      if (board.surface !== this.on) { this.on = board.surface; this.picture(); } // other canvases now
      const step = clamp(board.step ? board.step() | 0 : 2, 0, 2); this.step = step; p.share = SHARE[step] * (this.items.length > 30 ? .7 : 1); p.soft = X.soft = 1;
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
    picture() { this.pen.stand(this.on, this.dead); }
    layer(name, attrs) { const c = this.board.layer(name, attrs); return c || null; }

    /* the list of what plays: place 0 under the fighters, 1 over them, 2 above everything */
    run(place) {
      const now = this.now, p = this.pen, X = this.X, g = this.light;
      for (const f of this.items) {
        const ms = now - f.t; if (ms < 0 || ms >= f.d || f.off || this.gone(f)) continue;
        const share = p.share, free = p.free; p.soft = X.soft = f.soft; if (OVER.has(f.k)) p.free = null;
        try { KINDS[f.k].call(this, f, ms / f.d, ms, place, p, X, g); } catch (e) { f.off = 1; this.fault(e); }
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
          this.seen.set(e.u, { pl: u ? u.pulse : 1e9, id: c.id });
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
    last(id) { const q = this.seen.get(id); return q && q.b || null; }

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
    won(l) { if (this.closed[l]) return; this.closed[l] = this.now; this.kick(6, 60); const s = this.X.st(l); if (s) this.add({ k: 'flecks', st: s, d: 1500, t: this.now + 260 }); }

    /* ---- what the match says without a word in the list: timed abilities, a stage that the server alone saw won, the end */
    watch(m) {
      const X = this.X, now = this.now, was = this.was;
      for (let l = 0; l < 3; l++) if (m.open[l]) this.closed[l] = 0; else if (!this.closed[l]) { if (was && was[l] && now - this.wasAt < 1500) this.won(l); else this.closed[l] = now; }
      this.was = m.open.slice(); this.wasAt = now; this.fighters = 0;
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) for (const u of m.army[s][l]) {
        this.fighters++;
        let q = this.seen.get(u.id); if (!q) this.seen.set(u.id, q = { pl: u.pulse, id: u.c.id });
        const pl = u.c.pulse;
        if (pl && q.pl <= m.t && u.pulse > m.t && pl.op !== 'crescendo' && A.ACTS[u.c.id] && m.open[l]) {
          // A shove moves the source after its pulse has landed on the original stage.
          const move = this.moves.get(u.id);
          this.pulse(m, u, s, move && move.t >= q.pl ? move.from : l, q.pl);
        }
        q.pl = u.pulse; const b = X.body(u.id); if (b) q.b = b;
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
       Cold (it throws half as often): frost under it, snow falls round it. Neither looks like a shield or a stop. */
    moods(m, place) {
      const X = this.X, p = this.pen, now = this.now, few = p.share < .5, all = this.fighters; // (a full park is bright enough with fewer pieces on each)
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) if (m.open[l]) { const us = m.army[s][l], many = us.length > 6 || all > 14; for (const u of us) {
        const cold = u.sl > this.gt && !(u.fz > this.gt || u.st > this.gt), slow = !!u.c.slow; if (!cold && !u.c.aura && !slow && us.length < 2 && !m.zones.length) continue;
        const b = X.body(u.id); if (!b) continue; const h = b.h, sd = u.id * .37 % 1, wide = Math.min(b.w, h * 1.1);
        if (b.more) {
          if (!place) {
            p.at(b.x, b.feet, 1); p.S('bulb.v', 0, -h * .04, h * 1.5, .42, 0, { h: h * .5 }); p.S('glow.v', 0, -h * .06, h * 1.7, 1, 0, { h: h * .72 }); if (!few && all <= 24) p.S('glow.v', 0, -h * .5, h * 1.35, .5 + .14 * Math.sin(now / 190 + sd * 9), 0, { h: h * 1.5 });
            for (let i = 0, n = few || many ? 1 : 2; i < n; i++) { const t = (now / 1150 + sd + i / 2) % 1; p.S('floorring.k', 0, -h * .72 * t, h * (1.1 - .16 * t), Math.min(1, t * 6) * (1 - t * t)); }
          } else for (let i = 0, n = few || many ? 2 : 4; i < n; i++) { // sparks at both sides, never over its face
            const t = (now / 900 + rnd(i * 7 + u.id)) % 1, d = i & 1 ? 1 : -1; p.at(b.x, b.feet, 1); p.S('spark-neon', d * (wide * .52 + h * .05 * Math.sin(t * 5 + i)), -h * (.1 + .85 * t), h * .34 * (1 - .3 * t), Math.min(1, t * 7) * fade(t, .6));
          }
        }
        if (cold) {
          p.at(b.x, b.feet, 1);
          if (!place) p.S('frost-floor', 0, 0, h * 1.35, 1);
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
      if (amp) {
        const B = .5, ph = u % B / B, beat = Math.exp(-ph * 6), nb = Math.floor(u / B), up = vs ? -1 : 1; if (place) return;
        if (!g.on || this.step < 2) { p.at(cx, box.y + box.h / 2, 1); p.L('pool.y', 0, 0, box.w * 1.05, (.42 + .3 * beat) * a, 0, { h: box.h * 1.1 }); }
        const N = p.share < .5 ? 3 : 5; if (p.has('amp-up')) { const w = 122, n = Math.floor(u / .0625) % 8, grow = (1 + .05 * beat) * (.6 + .4 * M.back(clamp(u / .3))); p.at(cx, up > 0 ? box.y + box.h * .33 : box.y + box.h * .58, Z); for (const d of [-1, 1]) p.K('amp-up', d < 0 ? n : n + 'r', d * box.w / Z * .13, 0, w * grow, a); } // both speakers hop on every beat
        for (let i = 0; i < N; i++) { const q = (now / 1500 + i / N) % 1, y = (up > 0 ? box.y + box.h : box.y) - up * q * box.h; p.at(cx, y, Z); p.S('floorring.' + 'ykb'[i % 3], 0, 0, 104 - 30 * q, .75 * a * (1 - q) * Math.min(1, q * 8)); p.S(i & 1 ? 'note-1' : 'note-2', (rnd(i + nb % 7) - .5) * 80, -8, 13, .85 * a * (1 - q) * Math.min(1, q * 8), .3 * Math.sin(now / 200 + i)); }
        if (!g.on) return;
        for (let i = 0; i < 4; i++) { const w = u * 1.3 + i * 1.7, c = LAMPS[(i + nb) % 3]; g.q({ x: cx + Math.sin(w) * box.w * .24, y: box.y + box.h * (.17 + .22 * i) + Math.cos(w * .8) * box.h * .05, w: box.w * .44, h: box.w * .24, m: 'glow', p: [1.6, 0, 0, 0], c: [c[0], c[1], c[2], (.42 + .3 * beat) * a], under: true }); } // round lamps wander over the stage and change their color with the beat
        const n = Math.floor(u / 1.5); for (const id of X.army(vs, z.l).slice(0, 3)) { const b = X.body(id); if (b) g.b({ key: f.key + n + '.' + id }, 'note', 'notes', b.x, b.head, { n: [1, 2], colors: [0xfff1c8, 0xffd46e, 0xffb3e6] }); }
        return;
      }
      const q = this.lies(z, vs); if (!q) return; const [y0, y1] = q, sp = y1 - y0, few = p.share < .5;
      if (z.c.id === 'popcorn_blast') { // popcorn all over the floor; with every hit the bucket hops and more of it pops up between the rivals
        const per = z.e.step / 10, k = Math.floor(u / per), b = u / per - k, hop = Math.sin(PI * clamp(b / .3)); p.at(cx, y0, Z);
        if (!place) { for (let i = 0, n = few ? 6 : 14; i < n; i++) p.S('popcorn-' + (1 + i % 3), (rnd(i + 3) - .5) * 100, 14 + sp / Z * ((i + .5) / n) - 3 * hop * rnd(i + 50), 15 + 5 * rnd(i + 9), a * .95, rnd(i) * 6); if (!p.K('popcorn-blast', 1 + b * per / .068, 0, sp / Z / 2 - 22, k ? 150 : 150 + 40 * (1 - out3(b)), a)) p.S('prop-popcorn-bucket', 0, sp / Z / 2 - 9 * hop, 48 + 5 * hop, a, .1 * Math.sin(now / 45) * hop); if (g.on) g.floor(cx, (y0 + y1) / 2, box.w * .5, box.h * .24, [1, .8, .35], .3 * a * (1 - b * .6)); return; }
        if (k >= 1) for (let i = 0, n = few ? 5 : 11; i < n; i++) { const r = j => rnd(i * 7 + k % 9 * 31 + j), t = (b * per - .12 * r(1)) / .62; if (t <= 0 || t >= 1) continue; p.S('popcorn-' + (1 + i % 3), (r(2) - .5) * 84 + (r(3) - .5) * 46 * t, 22 + (sp / Z - 14) * ((i + .5) / n) - (110 + 90 * r(4)) * t * (1 - t) * 1.6, 15 + 6 * r(5), a * fade(t, .8), (r(6) - .5) * 9 * t); }
        if (k >= 1) { const e = { key: f.key + '.' + k }; g.b(e, 'pop', 'kernels', cx, (y0 + y1) / 2, { n: [9, 12], speed: [180, 380], floor: Math.min(y1 + 4, box.fb - 4), walls: X.walls(z.l), life: [.7, 1.1], box: [box.w * .5, 6] }); if (b < .35) g.glow(cx, (y0 + y1) / 2, box.w * .45, box.w * .35, [1, .85, .45], .28 * (1 - b / .35)); }
        return;
      }
      if (!place) { // a green cloud
        p.at(cx, y0, Z); for (let i = 0, n = few ? 4 : 8; i < n; i++) { const w = (now / 3100) + rnd(i) * 7; p.S('stink-puff-' + (1 + i % 3), Math.sin(w + i * 2) * 30, sp / Z * (.08 + .84 * (i + .5) / n) + Math.cos(w * 1.3 + i) * 6, Math.max(64 + 16 * rnd(i + 20), sp / Z / n * 1.7), a * ((g.rich ? .4 : .54) + .08 * Math.sin(w * 2)), .12 * Math.sin(w), i & 1 ? { flip: true } : null); }
        { const n = u / .1, w = clamp(sp / Z / .66, 132, 176) * (.5 + .5 * M.back(clamp(u / .4))); p.K('stink-cloud', Math.floor(n) % 12, 5 * Math.sin(u * 1.1), sp / Z * .46 + (3 * Math.sin(u * 1.7)), w, a * .96); } // it sleeps where it lies, behind them
        return;
      }
      if (g.on) {
        g.box(box, 'fog', [a * (.28 + .3 * (1 - seg(u, .5, 1.4))), box.r, .05 + .95 * out3(seg(u, 0, 1.2)), 0], [.74, .96, .38, 1], { q: [.44, .7, .2, 0], t: u + sd * 10, s: sd }); if (a > .6) g.b(f, 'flies' + Math.floor(u / 1.3), 'flies', cx, box.y + box.h * .45, { n: [3, 4], life: [1, 1.5], box: [box.w * .6, box.h * .5], walls: X.walls(z.l) }); // short lives: none is left when the cloud has gone
        const k = Math.floor(u); g.b({ key: f.key + '.' + k }, 'puff', 'steam', box.x + box.w * (.25 + .5 * ((k * .37 + sd) % 1)), y1 - 8, { n: [3, 4], colors: [0x9be05a, 0xc8f27a], alpha: .4, size: [6, 11] }); if (this.step === 2) for (const id of X.army(vs, z.l)) g.fig('haze', id, .7 * a);
      }
    }

    /* ---- over the fighters: the front of a cloud, Tricks on their way, what is about to come out of the floor */
    over(m) {
      const p = this.pen;
      for (const z of m.zones) if (m.open[z.l]) this.zone(z, m, 1);
      if (m.win === null) this.flights(m, 1);
      if (m.win === null) { this.coming(m); this.moods(m, 1); }
      this.covers(m); this.bubbles(m);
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
        if (t >= 1) p.K('popcorn-cover', HEAP[n], 0, 0, w); else { if (less) p.K('popcorn-cover', HEAP[less], 0, 0, w); p.K('popcorn-cover', HEAP[more], 0, 0, w, q.is > q.was ? t : 1 - t); }
      }
    }
    /* a soap bubble round a fighter's whole drawing, for as long as it takes the next hit. Its picture is a circle of 960 on a canvas of 1024 */
    round(b) { return { x: b.x, y: b.feet - b.h * .5, w: b.h * 1.15 / .9375 }; }
    bubbles(m) {
      const X = this.X, p = this.pen, now = this.now, live = this.blown.size ? new Set() : null;
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) if (m.open[l]) for (const u of m.army[s][l]) if (u.bub) {
        const b = X.body(u.id); if (live) live.add(u.id); if (!b) continue; const at = this.blown.get(u.id) || 0, t = at ? (now - at) / 360 : 1; if (t <= 0) continue;
        const r = this.round(b), k = t < 1 ? .3 + .7 * M.back(t) : 1 + .014 * Math.sin(now / 520 + u.id * 2.4); p.at(r.x, r.y, 1);
        p.K('soap-bubble', 'whole', 0, 0, r.w * k, Math.min(1, 4 * t), .07 * Math.sin(now / 1100 + u.id));
      }
      if (live) for (const id of this.blown.keys()) if (!live.has(id)) this.blown.delete(id);
    }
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

  /* ---- the kinds of effects in the list: (effect, t 0..1, ms, place, pen, scene, light) */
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
    trail(f, t, ms, place, p, X, g) {
      const b = X.body(f.u); if (!b || place > 1) return; const L = b.x - f.x, k = clamp(ms / 500);
      if (place === 1 && k < 1 && Math.abs(L) > 8) { const q = io(seg(k, .35, 1)), x0 = lerp(f.x, b.x, q), y0 = lerp(f.y, b.y, q); p.at((x0 + b.x) / 2, (y0 + b.y) / 2, 1); p.L('trail.w', 0, 0, Math.hypot(b.x - x0, b.y - y0) + 24, .75 * (1 - k * .6), Math.atan2(b.y - y0, b.x - x0), { h: b.h * .5 }); }
      if (place === 0) { p.at(f.x, f.feet, X.Z); p.S('fx-dust-2', 0, -8, 46, .8 * (1 - clamp(ms / 420)), 0, { flip: L > 0 }); if (ms > 480) { p.at(b.x, b.feet, X.Z); const q = clamp((ms - 480) / 420); p.S('fx-dust-ring', 0, 0, 40 + 60 * out3(q), .9 * (1 - q)); } }
    },
    burst(f, t, ms, place, p, X) { if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = f.up ? b.head : b.y; } p.at(f.x, f.y, X.Z); p.B(f.names, f.n, 0, 0, t, f.o); },
    plus(f, t, ms, place, p, X, g) {
      if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = b.y; } p.at(f.x, f.y, X.Z); for (let i = 0; i < 3; i++) { const q = clamp(t * 1.3 - i * .14); if (q > 0 && q < 1) p.S('plus.g', (i - 1) * 21, -10 - 38 * q, 23 - i % 2 * 5, fade(q, .5)); } p.glow('g', 0, 10, 88, .4 * (1 - t));
    },
    charm(f, t, ms, place, p, X) { if (place !== 1) return; p.at(f.x, f.y, X.Z); p.L('glow.v', 0, 0, 96 * out3(clamp(t * 3)), .9 * (1 - t), 0, { h: 40 }); for (let i = 0; i < 5; i++) { const q = clamp(t * 1.5 - i * .12); if (q > 0 && q < 1) p.S(i & 1 ? 'note-1' : 'dizzy-star', (i - 2) * 13 + 6 * Math.sin(q * 7 + i), -14 - 62 * q, 15, Math.min(1, 4 * q) * (1 - q)); } },
    /* a bubble bursts: its skin flies off as a ring of drops */
    pop(f, t, ms, place, p, X) { if (place !== 1) return; p.at(f.x, f.y, 1); p.K('soap-bubble', 'pop', 0, 0, f.w * (1 + .15 * out(t)), fade(t, .3)); },
    grow(f, t, ms, place, p, X, g) { if (place !== 1) return; const b = X.body(f.u); if (b) { f.x = b.x; f.y = b.feet; } p.at(f.x, f.y, X.Z); for (let i = 0; i < 2; i++) p.S('floorring.o', 0, -62 * clamp(t * 1.2 - i * .2), 62 * (1 - .3 * t), 1 - t); if (g.on && b) { g.fig('gold', f.u, .7 * (1 - t), { c: [1, .55, .2] }); g.b(f, 'up', 'sparks', f.x, f.y, { n: [8, 11], box: [b.h * .4, 4], colors: [0xffd34d, 0xff8a2b], angle: -PI / 2, spread: .3, speed: [90, 240], gravity: [-120, -40] }); } },
    orb(f, t, ms, place, p, X) { if (place !== 2) return; for (let i = 0; i < f.n; i++) { const q = io(clamp(t * 1.4 - i * .07)); if (q <= 0 || q >= 1) continue; p.at(lerp(f.x, X.W / 2, q) + Math.sin(q * PI) * (i - f.n / 2) * 16, lerp(f.y, X.H + 20, q), X.Z); p.L('glow.v', 0, 0, 44, .9); p.S('bulb.' + 'v', 0, 0, 15, 1); } },
  };
  return { create: o => new Fx(o), PROP, KINDS, Guard };
})();

/* ---- sound.js ---- */
/* The sound of the ride match: what every moment sounds like, the score that keeps the match's beat, and Coach Bravo's
   first-match lines. The files and their table are made by tools/generate_hype_rivals_rides_audio.py from
   Rivals/Content/AudioGeneration/rides-audio.v1.json; graph, buses, switches and today's cues are the game's own
   (rivals-audio.js, THE RIDE MATCH'S SOUND). Sound is decoration: every call here may come at any time, with the sound
   off, no graph or no network, and answers nothing.

     const sound = R.Sound.create({ audio: window.HypeRivalsAudio, me: 0 });
     sound.load(ids, line)  both decks, once, after the pictures; the most needed sounds first. line: what Coach Bravo
                            says first, before them all: his sentence is on the screen as soon as the board is
     sound.take(entry, view)   one line of the engine's log, when its picture appears
     sound.frame(view)      once per drawn picture: the score, the parts of the show (2:00, the overtime, 4:00), the last
                            ten seconds before 3:00 and before the end, full Energy
     sound.ui(kind)         pick, drop, cancel, refuse, wait, back, draw
     sound.end(kind, snapshot, match)  win, lose or tie, when the match is over; snapshot is the server's last word on it
     sound.say(id, stands)  a line of Coach Bravo, behind a running one. It begins only while its sentence stands on the
                            screen (stands() is true); one that belongs to no sentence is forgotten after two seconds
     sound.quiet()          forgets the lines that wait
     sound.seat(me)         which side the viewer has, for a sound made before the match was found
     sound.pace(n)          how many files may be on their way at once: 3, none while the versus card comes in
     sound.dispose()

   Rules: at most five ordinary sounds a second, never two of one kind on top of each other; of all hits of one beat the
   strongest two are heard; what decides the match (a ride, a step, the end) always sounds. */
{
/* BEGIN TABLE (tools/generate_hype_rivals_rides_audio.py writes it; do not edit) */
  const FILES = {
    hit_paint_1: [0, 190, ['a005ca5ba41f', 'a08a7d74c728'], ['c65b7eef9f21', 'aecbc642f8c6'], ['fb01b1d5e7ab', '9ceca78ae072']],
    hit_paint_2: [0, 224, ['021691c1d6bf', 'bb2dd8b24050'], ['0008286cb501', '146c82cc34c4'], ['5a4a86997103', '41437ef271a5']],
    hit_paint_3: [0, 280, ['9cbe59ac0bbe', 'c9ff784fccb0'], ['e86a1618a6c1', '46e7c1a0bbcd'], ['122ac572d081', '7fc4560bc410']],
    hit_paint_4: [0, 336, ['fc0f68b9febc', '749a82d9d31d'], ['f0e91abb0966', 'b7f0a7ebaff9'], ['3027674ec79f', 'e1ac63a4fce2']],
    hit_paint_5: [0, 333, ['16b188ad4abc', 'b693ce434a83'], ['4eaa7c4b5ce7', '4db2933f754a'], ['043e96f957dc', 'c82c20ffcdab']],
    land_light: [0, 224, ['c4e8817ee8aa', '0c1ce921a967'], ['b0cce7e32d64', 'b7d2e00eb949']],
    land_medium: [0, 257, ['c00097636719', '1adf8fd68d64'], ['25586ca4e9a6', 'faffca4f5b43']],
    land_heavy: [0, 529, ['cae56e35c8ff', 'a767b5e9b1ad'], ['f524204868e4', '7a4e9ff62748']],
    ride_hit_light: [0, 274, ['9b2a84aa284b', 'f0e663d1c174'], ['c663ecfefba3', '666295be38e8'], ['7944f1f8bd96', '43352467fa84']],
    ride_hit_medium: [0, 312, ['9f691af2ecd4', 'c48192ddef63'], ['3bce50f9ff12', '88a2078a899b'], ['bd327e23bf5b', '5794798ad38b'], ['ef79d725e76e', '6e7d222c6a65'], ['7cdb3f019538', 'a65714d22734']],
    ride_hit_heavy: [0, 538, ['335d1c292f2b', 'ead515b3b528'], ['b017acef468d', 'e5e14da3ee38']],
    ride_crack_half: [0, 627, ['d001b642e1ff', '898ec5274f2b']],
    ride_crack_quarter: [0, 800, ['8d4d8419c3b3', '1f25360121e2']],
    ride_break_rival: [0, 1900, ['9e5fca52cf81', 'c9db61e342ab']],
    ride_break_own: [0, 1650, ['7a5799e4d96b', '7f0c34940f1d']],
    ko_light: [0, 426, ['fc69b89f77ad', '38ff231c5785'], ['50fbc5680c99', '8df8c87c2ac5']],
    ko_heavy: [0, 572, ['9518fc67fe2b', '7148d66af821']],
    ko_double: [0, 426, ['dab63cbc83c3', 'e67b668697f9']],
    ko_triple: [0, 851, ['3b0b19b0bfa5', '5ea86dc47b85']],
    refuse: [0, 186, ['67e75aa67a8e', '6a73a7bff449']],
    card_drop: [0, 168, ['d853044a57db', 'ffa28e636954']],
    wait: [0, 282, ['3ee1f412160c', '2980fb8f09f4']],
    energy_back: [0, 419, ['5130063cfcc9', 'b564a6cd4d9c']],
    step_2: [0, 1008, ['b4f29945c49b', '0cfe89bb3299']],
    step_4: [0, 1232, ['cb72e4eaf494', 'bdddabd2ab6e']],
    step_8: [0, 1680, ['fd09bdb331cf', '911045654aa7']],
    clock_tick: [0, 224, ['6179d90d21fe', 'ee566155f51b']],
    clock_tick_last: [0, 264, ['012352e27b61', '6a42d08b0026']],
    clock_end: [0, 998, ['c326a0eaf4aa', 'fec3dfb9e150']],
    win: [0, 2240, ['f4a653e94f7a', '84abf96aaf55']],
    lose: [0, 1680, ['0ee98d279e4b', '826af55f49af']],
    trick_spotlight_flick: [0, 810, ['2851c46f55f6', 'e6995412c335']],
    trick_grand_parade: [0, 1496, ['00196aced0d1', '060baf5e6e66']],
    trick_blizzard: [0, 1680, ['f1fc336fc160', '1f2bec2903c3']],
    cloud_popcorn: [0, 291, ['d960f2c790cf', '83d5ac43c710'], ['16c2c663f5b5', '0bf1fd5ac4da']],
    cloud_stink: [0, 336, ['88874f7fc2cf', '2b2c3963266e'], ['89b33b91b461', 'bb6bd0e98e80']],
    act_drumroll_dog: [0, 546, ['952347fcb81e', '0dc63a43b0ca']],
    act_inferno_tortoise: [0, 806, ['e1f3d1a29103', '1350d7a31c3c']],
    act_hype_train: [0, 1054, ['2058bd9dc4c3', 'f394e8db8eda']],
    heal: [0, 493, ['aa46e5404158', 'f55b05ef0e7e']],
  };
  const TAPE = { bar: 2, piece: 8, margin: 0.1, pieces: [
    ['c0f946559feb', '4b7d68144534'],
    ['f4eb56dbfc87', '95c3872878ce'],
    ['d7bcf3bfa90b', 'c9f38b4704f9'],
    ['402c3cffb0f4', 'c9947796525f'],
    ['34b1103e146e', '6a9e9cec157e'],
    ['41e11849904d', '68ff7a1baf0c'],
    ['2aaa6ab8fdf3', '813b5ef0b5ed'],
    ['baa2c84d4097', 'b7a423cb80bf'],
    ['56b5afa2bfc2', 'faa40041eb5d'],
    ['bd8337593a11', 'ed4ce210ada0'],
    ['daf40aea7a33', '233dcc2709a7'],
    ['b910a50a83c0', 'c81fda5002f5'],
    ['b3869f41e3a0', '48fef49ed53b'],
    ['d08d15cb66db', '3445d02c9d94'],
    ['e9555f6d7e84', 'd8c89c029e46'],
    ['9e2855fea92c', 'a5330323a2a8'],
  ], layers: [
    ['layer_2', 0.295, ['0d92b65f15f8', 'e9fc520b8eac']],
    ['layer_4', 0.525, ['b1d425da869f', '833cf9a4e80d']],
    ['layer_8', 0.363, ['fbf42a8907ef', '9dce2510839d']],
  ] };
  /* END TABLE */
/* BEGIN VOICE (tools/generate_hype_rivals_rides_voice.py writes it; do not edit) */
  const VOICE = {
    'en': '183fd1993b03', 'ru': 'b08533ebae76', 'zh': 'c8646af895b1', 'ar': '4cc0c1cbc60c', 'de': 'b341eebd57bf', 'fr': 'ec26f793baac',
    'es': 'deb6d247bd21', 'it': '7090473ed367', 'tr': '83448d69aee5', 'pt': '2d65552b1fcc', 'uk': '8201c3060290', 'ms': 'c6390885c85e',
    'id': '8383ed053bb8', 'vi': '84370221d251', 'hi': 'f4cc8c286b7c', 'tl': 'fdd1d9aabee2', 'fa': '12e7a6107c9d', 'ko': '939f5f037ac7',
    'ja': '8baed26167e0', 'pl': 'f05180ee9a92', 'nl': '351a1f1ec0ba', 'th': 'da27b73c71d6', 'zh-hant': '685baf25ee5f', 'sv': 'badcd6525d94',
    'nb': 'da087aaa2302', 'da': '8c1ab04033c7', 'he': '122c49656655', 'fi': 'bc7d3f0c3116'
  };
  /* END VOICE */
  const HOME = '/audio/rivals/rides/', EXT = { webm: 0, mp3: 1 };
  const HELPER = { bouncer: 'unit_bouncer', marcher: 'unit_marcher', phoenix_reborn: 'unit_phoenix_reborn' };
  // Tricks whose sound in today's match tells another story than what they do here
  const OWN_TRICK = { spotlight_flick: 'trick_spotlight_flick', grand_parade: 'trick_grand_parade', blizzard: 'trick_blizzard' };
  const CLOUD = { popcorn_blast: 'cloud_popcorn', stink_cloud: 'cloud_stink' };
  const ACT = { drumroll_dog: 'act_drumroll_dog', inferno_tortoise: 'act_inferno_tortoise', hype_train: 'act_hype_train' };
  const TODAY = ['effect_act_frozen', 'effect_act_startled', 'trait_shield_block', 'trait_shield_break', 'trait_finale_launch', 'trait_shove', 'trait_crescendo_step', 'match_card_drawn', 'match_energy_full', 'match_trick_fizzled', 'match_draw'];
  const RECENT = 1000, ORDINARY = 60, SMALL = 40, FAINT = 20, BEHIND = 8; // ms, priority from which a sound always plays, below which it leaves room for others, below which it only fills a silence, ticks after which an entry is old
  const kindOf = (c) => c.type || c.cat;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const now = () => performance.now();

  function create({ audio, me = 0, replay = false } = {}) {
    let desk = null, over = false, ended = '';
    // ---- the game's own audio, which may come later than the match, or never
    const open = () => {
      if (!desk && !over) try { desk = (audio || globalThis.HypeRivalsAudio)?.rideSound?.(hush) || null } catch { desk = null }
      return desk;
    };
    const graph = () => { try { return open()?.graph() || null } catch { return null } };
    const allowed = (what) => { try { return !!desk?.settings()[what] } catch { return false } };
    const buzz = (name) => { try { open()?.haptic(name) } catch { } };

    // ---- files: asked for once, a few at a time, kept decoded; asked again ten seconds after a failure
    const kept = new Map(), jobs = [], failed = new Map();
    let busy = 0, wide = 3;
    const numberOf = (id) => { const c = (R.CARDS || []).findIndex((x) => x.id === id); return String(c + 1).padStart(2, '0') };
    const read = async (path) => { const g = graph(), bytes = g && await desk.read(HOME + path); return bytes && !over ? g.context.decodeAudioData(bytes) : null };
    const named = (folder, id, pair) => { const ext = desk.role(); return `${folder}/${id}.${pair[EXT[ext]]}.${ext}` };
    async function fetchOne(key) {
      if (FILES[key.split('#')[0]]) {
        const [id, n] = key.split('#'), row = FILES[id], buffer = await read(named('sfx', `${id}_${+n + 1}`, row[2 + +n]));
        return buffer && { buffer, gain: 10 ** (row[0] / 20) };
      }
      return desk.cue(key);
    }
    function pump() {
      while (busy < wide && jobs.length && graph() && allowed('sound')) {
        const key = jobs.shift();
        busy++;
        Promise.resolve().then(() => fetchOne(key)).catch(() => null).then((got) => {
          busy--;
          if (got && !over) kept.set(key, got);
          else { kept.delete(key); failed.set(key, now()) }
          pump();
        });
      }
    }
    function want(id, first) {
      for (let n = 0, all = FILES[id] ? FILES[id].length - 2 : 1; n < all; n++) {
        const key = FILES[id] ? `${id}#${n}` : id;
        if (kept.has(key) || now() - (failed.get(key) ?? -1e9) < 1e4) continue;
        kept.set(key, null);
        if (first) jobs.unshift(key); else jobs.push(key);
      }
      pump();
    }

    // ---- one sound
    const live = [], began = [], lastOf = new Map(), turn = new Map();
    /* v loudness 0 to 1, lane 0 to 2 from left to right, rate pitch, wait seconds from now, p priority (ORDINARY and more
       always plays), gap ms before the same sound may start again (`as`: a use of it with a gap of its own), bus sfx or ui, duck
       how far the score steps back. What is FAINT is never in the way: it plays while next to nothing else does, and takes no other sound's place */
    function play(id, { v = 1, lane, rate = 1, wait = 0, p = 40, gap = 120, bus = 'sfx', duck = 0, as = id } = {}) {
      const g = graph(), t = now();
      if (!g || !allowed('sound')) return false;
      while (began.length && t - began[0] > RECENT) began.shift();
      for (let i = live.length; i--;) if (live[i].ended) live.splice(i, 1);
      if (t - (lastOf.get(as) ?? -1e9) < gap || p < ORDINARY && (began.length >= (p < FAINT ? 2 : p < SMALL ? 3 : 5) || live.length >= 8)) return false;
      const all = FILES[id] ? FILES[id].length - 2 : 1, n = turn.get(id) || 0;
      let got = null;
      for (let i = 0; i < all && !got; i++) got = kept.get(FILES[id] ? `${id}#${(n + i) % all}` : id);
      if (!got) { want(id, true); return false }
      turn.set(id, n + 1);
      lastOf.set(as, t);
      if (p >= FAINT) began.push(t);
      try {
        const c = g.context, source = c.createBufferSource(), gain = c.createGain(), at = c.currentTime + wait;
        source.buffer = got.buffer;
        source.playbackRate.value = rate;
        gain.gain.value = v * got.gain;
        source.connect(gain);
        let out = gain;
        if (lane !== undefined && c.createStereoPanner) { out = c.createStereoPanner(); out.pan.value = (lane - 1) * 0.4; gain.connect(out) }
        out.connect(g[bus]);
        const voice = { id: 'rides_' + id, group: 'rides', priority: p, startedAt: t, source, gain, ended: false, tag: 'rides' };
        source.onended = () => { voice.ended = true };
        source.start(at);
        live.push(voice);
        desk.hold(voice);
        if (duck) score.duck(duck, wait + got.buffer.duration / rate * 0.8);
      } catch { return false }
      return true;
    }

    // ---- hits and knockouts are collected for one moment, then the strongest are heard
    let pile = null, fallen = [], puff = null;
    const heap = (hit) => { if (!pile) { pile = []; Promise.resolve().then(flush) } if (hit) pile.push(hit) };
    let kos = 0, koAt = -1e9;
    function flush() {
      const hits = pile.sort((a, b) => b.v - a.v), down = fallen, soft = puff, tent = hits.findIndex((h) => h.ride);
      if (tent > 1) hits.splice(1, 0, ...hits.splice(tent, 1)); // two are heard: what a tent loses decides the match, so it is always one of them
      pile = null; fallen = []; puff = null;
      let mine = 0;
      const heard = new Set();
      for (const h of hits) {
        if (heard.size >= 2) break;
        if (heard.has(h.id) || h.ride && [...heard].some((id) => id.startsWith('ride'))) continue; // one blow on a ride, one on a fighter
        const n = turn.get(h.id) || 0;
        if (play(h.id, { v: h.v, lane: h.lane, p: h.p || 30, gap: 200, wait: heard.size * 0.012, rate: [1, 0.955, 1.04, 0.98, 1.02][(n + (h.u || 0)) % 5] })) heard.add(h.id);
      }
      /* the tents throw on the same beat on all stages, all through the match: one small plop for all of them, and none at all when a performer's blow is heard in that moment */
      if (soft && !heard.size && !down.length) play('hit_paint_1', { v: soft.own ? 0.17 : 0.13, lane: soft.l, p: 10, gap: 900, rate: 1.3 + 0.06 * (soft.l - 1), as: 'tent' });
      for (const d of down) if (d.s !== me) mine++;
      if (!down.length) return;
      const big = down.some((d) => d.big), rival = down.find((d) => d.s !== me);
      play(big ? 'ko_heavy' : 'ko_light', { v: rival ? 0.75 : 0.5, lane: (rival || down[0]).l, p: 55, gap: 150 });
      if (!mine) return;
      kos = now() - koAt < 1600 ? kos + mine : mine;
      koAt = now();
      buzz(kos > 1 ? 'match.stage_contested' : 'match.act_settled');
      if (kos > 1) play(kos > 2 ? 'ko_triple' : 'ko_double', { v: 0.7, p: 65, gap: 500, wait: 0.08 });
    }
    const WEIGHTS = [0.0033, 0.0062, 0.0095, 0.014]; // a blow against the health of a ride, so the same at every card level
    const strength = (part) => { const w = WEIGHTS.findIndex((x) => part < x); return w < 0 ? 5 : w + 1 };
    const giant = (c) => c.id === 'kraken_tank' || c.id === 'hype_dragon' || kindOf(c) === 'attraction' || c.cost >= 6;

    const shields = new Map(), thrown = [[], []]; // thrown: the last throw of every tent
    let moved = null;
    /* the server has given fighters other numbers (R.Model, renamed): what is remembered of them goes with them, all at once */
    function rename(to) {
      if (!to || to === moved) return;
      moved = to;
      for (const map of [shields, seen]) {
        const was = [...to].filter(([a]) => map.has(a)).map(([a, b]) => [a, b, map.get(a)]);
        for (const [a] of was) map.delete(a);
        for (const [, b, x] of was) map.set(b, x);
      }
    }
    /* A snapshot has no arrival or damage log: what is already there when the match is first seen is remembered silently, before its first line is heard */
    let here = false;
    function arrive(m) {
      if (here || !m) return;
      here = true;
      if (m.t > 0) for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) {
        cracked[s][l] = crackLevel(m.hp[s][l] / m.max[s]);
        for (const u of m.army[s][l]) { seen.set(u.id, u.c); if (u.sh) shields.set(u.id, u.sh); }
      }
    }
    function take(e, view) {
      if (!e || over) return;
      rename(view && view.renamed);
      const m = view && view.m, l = e.l, own = e.s === me;
      arrive(m);
      if (m && e.t !== undefined && m.t - e.t > BEHIND) return; // caught up after a gap: only what happens now sounds
      if (e.k === 'swing') {
        if (e.ride || !m) return; // a blow on a ride sounds with the ride
        const w = strength(e.n / m.max[me]);
        unit(m, e.u, e.s, l); // whose card it is, for its knockout
        heap({ id: 'hit_paint_' + w, v: (own ? 0.4 : 0.3) * (0.7 + 0.11 * w), lane: l, u: e.u });
      } else if (e.k === 'tent') { // no buzz either: they never stop
        thrown[e.s][l] = e;
        if (!puff || own && !puff.own || own === puff.own && e.to.length > puff.n) puff = { own, l, n: e.to.length };
        heap();
      } else if (e.k === 'dmg') {
        const u = m && unit(m, e.u, e.s, l), by = thrown[1 - e.s]?.[l], small = !!by && e.why === 'hit' && by.t === e.t && by.n === e.n; // small: it is a tent's paint
        if (shields.has(e.u)) {
          const was = shields.get(e.u) ?? 1, left = u ? u.sh : 0;
          if (was > left) play(left > 0 ? 'trait_shield_block' : 'trait_shield_break', small && left > 0 ? { v: 0.16, lane: l, p: 10, gap: 900 } : { v: 0.45, lane: l, p: 45, gap: 500 });
          shields.set(e.u, left);
        }
        ability(e, l);
      } else if (e.k === 'ride') {
        const part = m ? e.n / m.max[e.s] : 0.02, left = m ? m.hp[e.s][l] / m.max[e.s] : 1, w = part < 0.007 ? 'light' : part < 0.03 ? 'medium' : 'heavy';
        heap({ ride: true, id: 'ride_hit_' + w, v: (own ? 0.62 : 0.48) * (w === 'light' ? 0.7 : 1), lane: l, p: 45 });
        ability(e, l);
        crack(e.s, l, left);
      } else if (e.k === 'cover') { // what lies on a tent takes the hit as a fighter's shield does
        if (e.n < 0) play(e.left > 0 ? 'trait_shield_block' : 'trait_shield_break', { v: 0.45, lane: l, p: 45, gap: 500 });
      } else if (e.k === 'pop') play('trait_shield_break', { v: 0.42, lane: l, p: 46, gap: 180, rate: 1.4 }); // a bubble bursts: a small, high one
      else if (e.k === 'in') {
        const u = m && unit(m, e.u, e.s, l), c = u && u.c;
        if (!c) return;
        const v = own ? 0.62 : 0.42, first = gate(`in${e.s}${c.id}`, 250), cost = c.cost || 1;
        if (u.sh) shields.set(e.u, u.sh);
        if (!first) return;
        play(HELPER[c.id] || `card_deploy_${numberOf(c.id)}_${c.id}`, { v, lane: l, p: HELPER[c.id] ? 35 : 58, gap: 200 });
        play(giant(c) ? 'land_heavy' : cost >= 4 ? 'land_medium' : 'land_light', { v: v * (giant(c) ? 1 : 0.7), lane: l, p: 50, gap: 150 });
        if (own && !HELPER[c.id]) buzz(giant(c) ? 'match.stage_contested' : 'match.act_settled');
      } else if (e.k === 'cast' || e.k === 'zone') {
        play(OWN_TRICK[e.id] || `trick_hit_${numberOf(e.id)}_${e.id}`, { v: own ? 0.85 : 0.65, lane: /blizzard|grand_parade/.test(e.id) ? 1 : l, p: 70, duck: 0.5 });
        if (own) buzz('match.trick_resolved');
      } else if (e.k === 'heal') play('heal', { v: own ? 0.4 : 0.25, lane: l ?? where(m, e.u), p: 35, gap: 900 });
      else if (e.k === 'freeze') play('effect_act_frozen', { v: 0.5, lane: l ?? where(m, e.u), p: 52, gap: 250 });
      else if (e.k === 'startle') play('effect_act_startled', { v: 0.42, lane: l ?? where(m, e.u), p: 50, gap: 400 });
      else if (e.k === 'grow') play('trait_crescendo_step', { v: 0.16, lane: l ?? where(m, e.u), p: 20, gap: 1800 });
      else if (e.k === 'move') play('trait_shove', { v: 0.5, lane: l, p: 52, gap: 250 });
      else if (e.k === 'stuck') play('match_trick_fizzled', { v: 0.35, lane: l ?? where(m, e.u), p: 40, gap: 400 });
      else if (e.k === 'late') { if (own && e.back) ui('back') }
      else if (e.k === 'out') {
        shields.delete(e.u);
        if (!e.ko) return;
        const c = e.c || seen.get(e.u);
        fallen.push({ s: e.s, l, big: !!c && giant(c) });
        heap();
      } else if (e.k === 'close') {
        if (e.w === 2) { // both tents of a stage have fallen in one beat: a point for each, so both are heard, the same on both phones
          play('ride_break_rival', { v: 0.6, lane: l, p: 95 }); play('ride_break_own', { v: 0.6, lane: l, p: 95 });
        } else play(e.w === me ? 'ride_break_rival' : 'ride_break_own', { v: 1, lane: l, p: 95 });
        score.dip();
        buzz(e.w === 2 ? 'match.stage_contested' : e.w === me ? 'match.stage_won' : 'match.crowd_warning');
      }
    }
    // an ability that goes off by itself names its card in the damage it does; one sound for everybody it hits
    function ability(e, l) {
      if (e.why === 'zone') { if (CLOUD[e.by]) play(CLOUD[e.by], { v: 0.3, lane: l, p: 25, gap: 850 }) }
      else if (e.why === 'pulse') { if (ACT[e.by]) play(ACT[e.by], { v: 0.55, lane: l, p: 54, gap: 700 }) }
      else if (e.why === 'finale') play('trait_finale_launch', { v: 0.6, lane: l, p: 56, gap: 400 });
    }
    const cracked = [[0, 0, 0], [0, 0, 0]];
    const crackLevel = (left) => left <= 0 ? 0 : left < 0.25 ? 2 : left < 0.5 ? 1 : 0;
    function crack(s, l, left) {
      const level = crackLevel(left);
      if (level <= cracked[s][l]) return;
      cracked[s][l] = level;
      play(level > 1 ? 'ride_crack_quarter' : 'ride_crack_half', { v: s === me ? 0.85 : 0.7, lane: l, p: 75, gap: 300 });
      if (s === me) buzz('match.crowd_warning');
    }
    const gates = new Map(), seen = new Map();
    const gate = (key, ms) => { const t = now(); if (t - (gates.get(key) ?? -1e9) < ms) return false; gates.set(key, t); return true };
    function unit(m, id, s, l) {
      const u = (m.army[s]?.[l] || []).find((x) => x.id === id) || m.army.flat(2).find((x) => x.id === id) || null;
      if (u && !seen.has(id)) { if (seen.size > 200) seen.clear(); seen.set(id, u.c) }
      return u;
    }
    const where = (m, id) => { const u = m && unit(m, id); return u ? u.l : undefined };

    // ---- what the clock brings
    /* 0 the opening, 1 the main event (Energy x2), 2 the overtime, 3 its last minute (Energy x3): by the clock alone. The
       signal says that Energy comes faster now, or that the overtime begins: a friendly match with twice the Energy from
       its first second hears none at 2:00, as in the live match, but its score rises like every other */
    const [[MAIN], [LAST]] = R.Core.RULES.eSteps, extra = (m) => m.overtime || m.t > m.R.reg;
    const partOf = (m) => extra(m) ? m.t >= LAST ? 3 : 2 : m.t >= MAIN ? 1 : 0;
    let step = 0, rate = 1, second = -1, full = true, horn = false, clockAsked = false;
    function tick(m) {
      const part = partOf(m), at = Math.ceil(((extra(m) ? m.R.end : Math.min(m.R.reg, m.R.end)) - m.t) / 10);
      if (part > step) {
        const faster = m.energyRate() > rate;
        step = part; rate = m.energyRate();
        if (faster || part === 2) {
          play(['step_2', 'step_4', 'step_8'][part - 1], { v: 0.85, p: 90, duck: 0.35 });
          buzz(part === 2 ? 'match.overtime_started' : 'match.regulation_horn');
        }
      }
      // A return from the background or unmuting may skip the 40-second mark.
      if (!clockAsked && at <= 40 && at > 0 && allowed('sound') && graph()) {
        clockAsked = true;
        for (const id of ['clock_tick', 'clock_tick_last', 'clock_end']) want(id);
      }
      if (at <= 0 && second > 0) { horn = true; play('clock_end', { v: 0.8, p: 92 }) }
      if (at !== second) {
        if (second > 0 && at <= 10 && at > 0) play(at < 4 ? 'clock_tick_last' : 'clock_tick', { v: at < 4 ? 0.7 : 0.5, p: 80, gap: 300 });
        second = at;
      }
      const cap = m.energy(me) >= m.R.cap - 0.01;
      if (cap && !full && m.win === null && gate('full', 8000)) play('match_energy_full', { v: 0.35, p: 45 });
      full = cap;
    }

    /* ---- the score. Today's match theme, a beat of it half a second long, so that landings and hits fall on its beats.
       It lies on the match's clock: a piece of four bars is laid behind the one that plays, small differences are taken
       back by playing a touch faster or slower, and only a jump of the clock itself (a reconnect) sets it anew, softly.
       Three drum loops of the same length come in, on a bar, at 2:00, 3:00 and 4:00, or earlier when a ride is in danger. */
    const score = (() => {
      let ctx = null, bus = null, dipped = null, lanes = [], playing = [], tape = new Map(), level = 0, rate = 1, zero = 0, from = 0;
      let shift = 0, seen = -1, since = 0, stands = false; // how far the score is ahead of the clock, and whether the clock stands
      let graphStart = 0, behind = null;
      let holds = [], held = 1, stopped = false, setting = 0, gone = [0, 0];
      const has = typeof TAPE !== 'undefined';
      const key = (kind, n) => `${kind}${n}`;
      function need(kind, n) {
        const id = key(kind, n), t = now(), was = tape.get(id);
        if (was && (was.buffer || was.busy || t - was.at < 4000)) return was.buffer || null;
        const slot = { buffer: null, busy: true, at: t };
        tape.set(id, slot);
        const file = kind === 'p' ? named('music', `theme_${String(n + 1).padStart(2, '0')}`, TAPE.pieces[n]) : named('music', TAPE.layers[n][0], TAPE.layers[n][2]);
        read(file).catch(() => null).then((b) => { slot.busy = false; slot.buffer = b });
        return null;
      }
      const skew = (b) => (b.duration - TAPE.piece - 2 * TAPE.margin > 0.015 ? 1105 / 48000 : 0); // an MP3 decoded with its encoder's delay
      const lap = () => TAPE.pieces.length * TAPE.piece;
      const pos = (t) => from + (t - zero) * rate; // seconds of the score at a moment of the graph's clock
      function wire(g) {
        ctx = g.context; bus = g.music;
        dipped = ctx.createGain(); dipped.gain.value = held = 1; dipped.connect(bus);
        lanes = [1, 0, 0, 0].map((v) => { const n = ctx.createGain(); n.gain.value = v; n.connect(dipped); return n });
        TAPE.layers.forEach((x, i) => { lanes[i + 1].gain.value = level > i ? x[1] : 0 });
        playing = [];
      }
      // one buffer of a piece, from a second inside it, with a short rise and fall that adds up to one with its neighbour's
      function lay(buffer, lane, at, inside, rise) {
        const source = ctx.createBufferSource(), gain = ctx.createGain(), len = (TAPE.piece - inside) / rate, a = Math.max(at - 0.01, ctx.currentTime);
        source.buffer = buffer;
        source.playbackRate.value = rate;
        gain.gain.setValueAtTime(0, a);
        gain.gain.linearRampToValueAtTime(1, a + rise);
        gain.gain.setValueAtTime(1, Math.max(a + rise, at + len - 0.01));
        gain.gain.linearRampToValueAtTime(0, Math.max(a + rise, at + len - 0.01) + 0.02);
        source.connect(gain); gain.connect(lanes[lane]);
        source.start(a, Math.max(0, TAPE.margin + inside + (a - at) * rate + skew(buffer)));
        source.stop(at + len + 0.05);
        source.onended = () => { try { gain.disconnect() } catch { } };
        return { source, gain, lane };
      }
      // the piece that holds a second of the score, laid at its moment; layers that are wanted come with it
      function put(second, rise) {
        const n = Math.floor(second / TAPE.piece) % TAPE.pieces.length, start = Math.floor(second / TAPE.piece) * TAPE.piece, b = need('p', n);
        if (!b) return false;
        const at = zero + (second - from) / rate, inside = second - start, piece = { start, end: start + TAPE.piece, laid: [lay(b, 0, at, inside, rise)] };
        for (let i = 0; i < level; i++) { const x = need('l', i); if (x) piece.laid.push(lay(x, i + 1, at, inside, rise)) }
        playing.push(piece);
        return true;
      }
      function drop(fade) {
        if (!ctx) return;
        const t = ctx.currentTime;
        for (const p of playing) for (const x of p.laid) try {
          x.gain.gain.cancelScheduledValues(t); x.gain.gain.setTargetAtTime(0, t, fade / 3); x.source.stop(t + fade * 1.5);
        } catch { }
        playing = [];
      }
      function mood(m) {
        let low = 1, hurt = 0, closed = 0;
        for (let l = 0; l < 3; l++) {
          if (!m.open[l]) { closed++; continue }
          for (let s = 0; s < 2; s++) { const f = m.hp[s][l] / m.max[s]; low = Math.min(low, f); hurt += 1 - f }
        }
        return Math.max(partOf(m), closed && low < 0.35 ? 2 : closed || low < 0.5 || hurt > 1.2 ? 1 : 0);
      }
      function raise(next, clock) {
        const was = level, t = ctx.currentTime, bar = Math.ceil((pos(t) + 0.12) / TAPE.bar) * TAPE.bar, at = zero + (bar - from) / rate;
        for (let i = 0; i < TAPE.layers.length; i++) {
          const up = i < next, had = i < was, g = lanes[i + 1].gain;
          if (up === had) continue;
          if (up && !need('l', i)) return; // comes with the next look, once its loop is here
          g.cancelScheduledValues(t);
          if (up) {
            const p = playing.find((q) => bar >= q.start && bar < q.end), still = p && p.laid.some((x) => x.lane === i + 1);
            if (still) { g.setValueAtTime(g.value, at); g.linearRampToValueAtTime(TAPE.layers[i][1], at + 0.05) } // it was only turned down
            else g.setValueAtTime(TAPE.layers[i][1], t);
            if (p && !still) p.laid.push(lay(tape.get(key('l', i)).buffer, i + 1, at, bar - p.start, 0.02));
          } else { g.setValueAtTime(g.value, at); g.linearRampToValueAtTime(0, at + 0.6) }
          level = up ? i + 1 : Math.min(level, i);
        }
        setting = clock;
      }
      function frame(m, part) {
        if (!has || stopped) return;
        const g = graph(), clock = (m.t + (part || 0)) / 10;
        if (!g) return;
        if (!allowed('music')) { if (playing.length) drop(0.2); return }
        if (g.context !== ctx) wire(g);
        const t = ctx.currentTime;
        while (playing.length && zero + (playing[0].end - from) / rate < t) playing.shift();
        // A running audio device can miss a stretch of its clock. Only if both the match and wall
        // time stay ahead of it, crossfade into the same piece on the beat. A held lesson plays on.
        const late = playing.length && !stands && !shift && clock > seen && clock - pos(t) > 0.04 && now() / 1000 - t - graphStart > 0.04;
        if (!late) behind = null; else if (behind === null) behind = t;
        const catchUp = behind !== null && t - behind >= 0.08 && need('p', Math.floor(clock / TAPE.piece) % TAPE.pieces.length);
        if (catchUp) drop(0.12);
        if (!playing.length) {
          rate = 1; zero = t; from = clock; shift = 0; stands = false; graphStart = now() / 1000 - t; behind = null;
          if (!put(clock, catchUp ? 0.06 : 0.35)) return;
        }
        /* The clock can stand: the first match waits for the player. The score plays on then, and when the clock runs
           again it goes on from where it is, on the nearest beat. */
        if (clock !== seen) {
          if (stands) { shift = Math.round((pos(t) - clock) * 2) / 2; stands = false }
          seen = clock; since = t;
        } else if (t - since > 0.12) stands = true;
        const off = stands ? 0 : clock + shift - pos(t);
        if (Math.abs(off) > 0.3) { drop(0.12); return } // the clock itself jumped
        const last = playing[playing.length - 1], ahead = last.end - pos(t);
        if (ahead < 6) need('p', Math.floor(last.end / TAPE.piece) % TAPE.pieces.length);
        if (playing.length < 2 && ahead < 1.2 && ahead > 0.05) put(last.end, 0.02);
        // never while the next piece already lies ready: its place was worked out with this speed
        else if (playing.length < 2) {
          const most = shift ? 0.02 : 0.01, next = Math.abs(off) < 0.008 ? 1 : 1 + clamp(off * 0.25, -most, most);
          if (Math.abs(next - rate) > 0.0005) {
            from = pos(t); zero = t; rate = next;
            for (const p of playing) for (const x of p.laid) x.source.playbackRate.setValueAtTime(rate, t);
          }
        }
        const wish = mood(m);
        for (let i = 0; i < TAPE.layers.length; i++) if (i < wish + 1 || clock > 105 + 60 * i) need('l', i);
        // up at the next bar; down only after eight quiet seconds
        if (wish > level && playing.length < 2 || wish < level && clock - setting > 8 && playing.length < 2) raise(wish, clock);
        else if (wish >= level) setting = clock;
        for (const [id, x] of tape) if (id[0] === 'p' && x.buffer && !playing.some((p) => key('p', Math.floor(p.start / TAPE.piece) % TAPE.pieces.length) === id) && id !== key('p', Math.floor(last.end / TAPE.piece) % TAPE.pieces.length)) tape.delete(id);
        holds = holds.filter((h) => h.until > t);
        level_(holds.reduce((a, h) => Math.min(a, h.to), 1), t);
      }
      function level_(to, t) {
        if (to === held || !dipped) return;
        dipped.gain.cancelScheduledValues(t);
        dipped.gain.setTargetAtTime(to, t, to < held ? 0.03 : 0.16);
        held = to;
      }
      const hold = (to, sec, who) => { if (ctx && !stopped) { const t = ctx.currentTime; holds.push({ to, until: t + sec, who }); level_(holds.reduce((a, h) => h.until > t ? Math.min(a, h.to) : a, 1), t) } };
      return {
        frame, duck: hold, free: (who) => { holds = holds.filter((h) => h.who !== who) }, hush: () => { holds.length = 0; drop(0.02) },
        ready() { if (has && open() && graph() && allowed('music')) { need('p', 0); need('p', 1) } },
        // a ride has fallen: the score steps back and comes in again on a bar
        dip() { if (ctx && playing.length) { const p = pos(ctx.currentTime), bar = Math.ceil((p + 1.1) / TAPE.bar) * TAPE.bar; hold(0.22, (bar - p) / rate - 0.12) } },
        stop(fade) { stopped = true; drop(fade) },
        // for the tests and the bench: where the score is and what lies ready
        state: () => ({ playing: playing.length, level, rate, held, at: ctx ? pos(ctx.currentTime) - shift : null, stands, tape: [...tape].filter((x) => x[1].buffer).map((x) => x[0]) }),
      };
    })();

    // ---- Coach Bravo: one table of clips a language, read when the first match asks for it
    const voice = { locale: '', clips: null, asked: null, buffers: new Map(), queue: [], now: null };
    function lines() {
      const d = open(); if (!d) return Promise.resolve(null);
      const locale = d.locale();
      if (!VOICE[locale.toLowerCase()]) return Promise.resolve(null);
      if (voice.locale !== locale) { voice.locale = locale; voice.asked = null; voice.buffers.clear() }
      return voice.asked || (voice.asked = d.read(`${HOME}voice/${locale.toLowerCase()}/lines.${VOICE[locale.toLowerCase()]}.json`).then((b) => JSON.parse(new TextDecoder().decode(b)).clips).catch(() => { voice.asked = null; return null }));
    }
    async function clip(id) {
      const pending = lines(), locale = voice.locale, table = await pending, pair = table && table[id];
      if (!pair || over || !allowed('voice') || locale !== voice.locale) return null;
      // The loader and the first lesson can be waiting on the same table.
      if (voice.buffers.has(id)) return voice.buffers.get(id);
      const got = read(named(`voice/${voice.locale.toLowerCase()}`, id, pair)).catch(() => null);
      voice.buffers.set(id, got);
      got.then((b) => { if (!b && voice.buffers.get(id) === got) voice.buffers.delete(id) });
      return got;
    }
    /* he stops in the middle of a word: he has been switched off, or his sentence went with the match it was about */
    function cut() {
      const line = voice.now; voice.now = null; voice.queue = [];
      if (!line || !line.held || line.held.ended) return;
      score.free('coach'); // the music comes back with his silence, not at the end of the line he did not finish
      try {
        const t = line.held.gain.context.currentTime;
        line.held.gain.gain.setTargetAtTime(0, t, 0.02); line.held.source.stop(t + 0.12);
      } catch { try { line.held.source.stop() } catch { } }
    }
    function say(id, stands) {
      if (over || !id || (open() ? !allowed('voice') : !stands)) return;
      if (ended) cut();
      voice.queue.push({ id, at: now(), stands });
      void speak();
    }
    const old = (line) => line.stands ? !line.stands() : now() - line.at > 2000;
    async function speak() {
      if (voice.now || over) return;
      while (voice.queue.length && old(voice.queue[0])) voice.queue.shift();
      if (!voice.queue.length || !graph()) return; // (it waits for a graph the opening did not have yet: frame asks again)
      const line = voice.queue.shift();
      if (!line) return;
      const turnOf = voice.now = { id: line.id, stands: line.stands };
      const b = await clip(line.id).catch(() => null), g = graph();
      if (voice.now !== turnOf) return;
      if (!b || !g || over || !allowed('voice') || old(line)) { voice.now = null; return void speak() }
      try {
        const source = g.context.createBufferSource(), gain = g.context.createGain();
        source.buffer = b; gain.gain.value = 1; source.connect(gain); gain.connect(g.sfx);
        const held = { id: 'rides_voice', group: 'voice', priority: 99, startedAt: now(), source, gain, ended: false, tag: 'rides' };
        source.onended = () => { held.ended = true; if (voice.now === turnOf) { voice.now = null; void speak() } };
        source.start();
        desk.hold(held);
        turnOf.held = held;
        score.duck(0.4, b.duration, 'coach');
      } catch { voice.now = null }
    }
    const silence = () => { voice.queue = [] };

    // every sound stops at once (the page is hidden, the graph is lost): nothing of it comes back late
    function hush() { live.length = 0; voice.queue = []; voice.now = null; score.hush() }

    function ui(kind) {
      if (over) return;
      if (kind === 'pick') buzz('match.card_drawn');
      else if (kind === 'drop') { play('card_drop', { v: 0.7, p: 60, bus: 'ui', gap: 60 }); buzz('match.card_played') }
      else if (kind === 'refuse') { play('refuse', { v: 0.8, p: 62, bus: 'ui' }); buzz('match.energy_insufficient') }
      else if (kind === 'wait') { play('wait', { v: 0.7, p: 61, bus: 'ui' }); buzz('match.card_played') }
      else if (kind === 'back') { if (gate('back', 400)) play('energy_back', { v: 0.8, p: 62, bus: 'ui' }) }
      else if (kind === 'draw') play('match_card_drawn', { v: 0.35, p: 20, gap: 300 });
    }

    function load(ids = [], line = '') {
      if (over) return;
      loaded = [[...ids], line];
      if (!graph()) return; // the first frame with a graph asks again
      if (line && allowed('voice')) void clip(line).catch(() => null);
      if (!replay) score.ready();
      if (!allowed('sound')) return; // switched off: not one file is read before it is switched on (frame)
      const cards = R.cardsOf(R.version()).filter((c) => ids.includes(c.id));
      const list = ['card_drop', 'refuse', 'land_light', 'land_medium', 'ride_hit_light', 'ride_hit_medium'];
      for (const c of cards) {
        if (kindOf(c) === 'trick') list.push(OWN_TRICK[c.id] || `trick_hit_${numberOf(c.id)}_${c.id}`);
        else list.push(`card_deploy_${numberOf(c.id)}_${c.id}`);
        // A helper's first arrival may be its only one. Load its cue with its parent.
        for (const e of c.effects || []) if (e.helper && HELPER[e.helper.id]) list.push(HELPER[e.helper.id]);
        if (CLOUD[c.id]) list.push(CLOUD[c.id]);
        if (ACT[c.id]) list.push(ACT[c.id]);
      }
      for (let w = 1; w < 6; w++) list.push('hit_paint_' + w);
      list.push('land_heavy', 'ride_hit_heavy', 'ko_light', 'ko_heavy', 'ride_crack_half', 'ride_crack_quarter', 'ko_double', 'ko_triple', 'wait', 'energy_back',
        'heal', 'ride_break_own', 'ride_break_rival', 'step_2', 'step_4', 'step_8', 'win', 'lose', ...TODAY);
      // Replays take only the board's log. No hand, clock, score or end-of-match announcement.
      const liveOnly = replay && ['card_drop', 'refuse', 'wait', 'step_2', 'step_4', 'step_8', 'win', 'lose', 'match_card_drawn', 'match_energy_full', 'match_draw'];
      for (const id of list) if (!liveOnly || !liveOnly.includes(id)) want(id);
      loaded = null;
    }
    let loaded = null;

    return {
      take, load, ui, say, quiet: silence,
      seat(side) { me = side; },
      pace(n) { wide = n; if (!over && jobs.length) pump(); },
      frame(view) {
        if (over || !view || !view.m || !open()) return;
        if (voice.now && (!allowed('voice') || ended && !(voice.now.stands && voice.now.stands()))) cut(); // (the result can come before the picture that takes his sentence away)
        if (voice.queue.length && !voice.now) { if (!allowed('voice')) silence(); else void speak(); }
        if (ended) return;
        rename(view.renamed);
        if (loaded && allowed('sound') && graph()) load(...loaded);
        if (jobs.length && busy < wide) pump(); // resume a queue paused by mute or a hidden tab
        const m = view.m;
        if (second < 0) { step = partOf(m); rate = m.energyRate(); full = true; }
        arrive(m);
        tick(m);
        score.frame(m, view.part);
      },
      end(kind, snapshot, match) {
        if (over || ended) return;
        // (the last word of the server can come before the picture that would have rung the bell)
        if (second > 0 && match && (match.why === 'limit' || match.why === 'time')) tick(match);
        ended = kind;
        if (voice.now && !(voice.now.stands && voice.now.stands())) cut(); else silence();
        score.stop(0.9);
        // One ending, one buzz: the game's own handler (rivals-audio.js, handleMatchEnd) counts the match, buzzes, and plays today's
        // cue for a draw or where this one is not in yet. The result screen asks it too and is told that the ending has sounded.
        const ring = (result) => (result === 'win' || result === 'lose') && play(result, { v: 1, p: 99, wait: horn ? 0.7 : 0.05 });
        if (snapshot?.is_final && snapshot.match_id && open()?.endMatch) {
          desk.endMatch(snapshot, (semantic) => ring(semantic === 'match.ended.victory' ? 'win' : semantic === 'match.ended.defeat' ? 'lose' : ''));
        } else if (!snapshot) { // (a bench, with no game around it)
          ring(kind);
          buzz(kind === 'win' ? 'match.ended.victory' : kind === 'lose' ? 'match.ended.defeat' : 'match.ended.draw');
        }
      },
      dispose() {
        if (over) return;
        score.stop(0.2);
        silence();
        if (voice.now?.held) try { desk.release(voice.now.held) } catch { }
        // (a replay put away takes what it still sounds with it; a match's last sounds go on into its result)
        if (replay) for (const v of live) if (!v.ended) try { desk.release(v); } catch { }
        live.length = 0;
        over = true;
        kept.clear(); jobs.length = 0; voice.buffers.clear();
        try { desk?.close() } catch { }
        desk = null;
      },
      state: () => ({ live: live.filter((x) => !x.ended).map((x) => x.id), loaded: [...kept].filter((x) => x[1]).length, waiting: jobs.length + busy, score: score.state(), step, voice: voice.now?.held ? voice.now.id : '' }),
    };
  }
  R.Sound = { create, FILES, VOICE, TAPE: typeof TAPE === 'undefined' ? null : TAPE };
}

/* ---- hand.js ---- */
/* The four cards, the one that comes next, the Energy, and every way to play a card: a finger, a mouse, the keys and a
   screen reader. All of them end in put(), and all of them read the same forecast (model.forecast).

   The four places are fixed: a new card appears where the played one was, and the buttons stay, so a finger or the
   keyboard's focus never loses its card. A drag belongs to one finger; the others do nothing until it is over.

   create({ root, model, me, at, allow, tell }) answers
     frame(view)     the hand as it is now, once a picture
     held            { card, stage, target, how, x, y, gone, f } while a card is in the air or chosen, else null.
                     stage -1: over no stage. f: the forecast for that stage
     over(stage)     the forecast of the held card on another stage
     look            { id } or { ride, s, l }: what was tapped without a card, else null
     choose(card) drop(card, stage, target) clear() dispose()
   at: { stage(x, y), fighter(x, y, side), ride(x, y) } in CSS px of the window. allow(card, stage): a lesson may say no.
   tell: { refused(stage, why, card), played(card, stage, f, wait), ui(kind), say(text), changed() }. */
R.Hand = (function () {
  'use strict';
  const { app } = R, K = R.Core;
  const MOVED = 8;    // px a finger may tremble before a tap is a drag
  const REST = 14;    // px a finger goes on before it aims again, after its target went
  const SLIP = 350;   // ms: a Trick whose target has just gone does not take the next one unseen
  const ECHO = 700;   // ms: the click a press leaves behind belongs to that press
  const PLACES = 4;
  const made = (html) => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; };

  /* Small drawings beside a tapped fighter's hits and health. */
  const draw = (d, line) => '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="' + d + '"' + (line ? ' fill="none" stroke="currentColor" stroke-width="' + line + '" stroke-linecap="round" stroke-linejoin="round"' : ' fill="currentColor"') + '/></svg>';
  const GLYPH = {
    hit: draw('M6 0l1.5 3.4L11.6 2 9.4 5.4 12 7.6l-3.6.3L8 11.8 5.6 9 2.4 11l.7-3.7L0 5.7l3.5-1L3 1l2.4 1.8z'),
    health: draw('M6 11.2S.8 7.900.8 4.300A2.700 2.700 0 0 1 6 3a2.700 2.700 0 0 1 5.200 1.300C11.200 7.900 6 11.200 6 11.200z'),
  };
  /* A card in the hand is its picture and what it costs: no word and no crew's number on it (the owner, 28 Dec 2026).
     What it does and where it goes, the board shows as the card is held over a stage, and a screen reader hears it. */
  const faces = new Map();
  function face(c, level) {
    const key = c.n + ':' + c.cost + ':' + level + ':' + (app.activeLocale ? app.activeLocale() : '');
    if (faces.has(key)) return faces.get(key);
    const { CardKit, HandLight, cardArtAttrs, wireCard, fmt } = app, card = wireCard(c.n);
    const html = '<span class="ck rd-face"><img class="rd-art" draggable="false" decoding="sync" fetchpriority="high" ' + (HandLight.attrs(card.id, 'hand', false) || cardArtAttrs(card.id, '5.48rem')) + ' alt="">'
      + CardKit.frame(card.r) + '<i class="rd-short"></i><span class="energy-cost-badge match-card-energy-cost rd-cost">' + fmt(c.cost) + '</span></span>';
    faces.set(key, html); if (faces.size > 60) faces.delete(faces.keys().next().value);
    return html;
  }
  const nameOf = (n) => app.wireCard(n)?.n || '';

  function create({ root, model, me, at, allow, tell }) {
    const { esc, fmt, L } = app, W = root.ownerDocument.defaultView, D = root.ownerDocument;
    const box = root.querySelector('#m-hand'), pips = root.querySelector('#m-epips'), count = root.querySelector('#m-eval'), bar = root.querySelector('#m-energy'), well = root.querySelector('#m-nextcard'), room = root.querySelector('.rd-room');
    const by = (n) => K.numbered(model.cards, n), foe = 1 - me;
    let slots = [0, 0, 0, 0], first = true, sel = 0, drag = null, hov = -1, aim = 0, keys = null, look = null, lit = 0, live = null, off = false, pressed = -1e9, read = null;
    let mark = { u: 0, l: -1, stage: -1, card: 0 }, lost = { at: -1e9, stage: -1, x: 0, y: 0 }, held = null, nextShown = -1, energyAt = -1, wholeAt = -1, fullSince = 0, waiting = 0;
    const seen = new Map(); // the forecasts of this very moment, by card, stage and target

    box.innerHTML = '';
    for (let i = 0; i < PLACES; i++) box.appendChild(made('<button type="button" class="match-hand-slot rd-card" data-hand-slot="' + i + '" data-empty="true" disabled></button>'));
    const buttons = [...box.children], ghost = made('<div class="rd-ghost" aria-hidden="true" hidden></div>');
    root.querySelector('.rd-layer').appendChild(ghost);
    const level = (n) => live ? live.p[me].lv[by(n).id] || 1 : 1;

    /* ---- the forecasts: one copy of the match for each stage and moment, not for each picture ---- */
    function over(card, stage, target) {
      if (!card || stage < 0 || !live) return null;
      // A lesson hold cannot fill even a fraction of Energy. Keep the question open for a card we can pay for now.
      if (app.RideMatch?.clock?.held) {
        const c = by(card);
        if (R.Aim.wait(live, me, c) > 0) return { c, s: me, l: stage, ok: false, why: 'energy', n: c.cost, wait: 0 };
      }
      const k = card + ':' + stage + ':' + (target || 0), had = seen.get(k), p = live.p[me];
      if (had && had.m === live && had.t === live.t && had.en === p.en && had.pend === live.pend.length) return had.f;
      const f = model.forecast(card, stage, target);
      seen.set(k, { m: live, t: live.t, en: p.en, pend: live.pend.length, f }); if (seen.size > 24) seen.delete(seen.keys().next().value);
      return f;
    }

    /* ---- the places ---- */
    // The simulation edits the hand in place and can restore the same cards at new levels.
    // Compare the four entries before building a new list of slots or touching the DOM.
    const drawn = [], levels = [], flags = [], shades = [];
    function lay() {
      const { hand, lv } = live.p[me];
      let same = !first && drawn.length === hand.length && model.next === nextShown;
      for (let i = 0; i < hand.length; i++) {
        const id = hand[i], z = lv[id] || 1;
        if (drawn[i] !== id || levels[i] !== z) { drawn[i] = id; levels[i] = z; same = false; }
      }
      if (same) return;
      drawn.length = levels.length = hand.length;
      const now = model.hand.filter(Boolean), was = slots;
      slots = slots.map((n) => (now.includes(n) ? n : 0));
      for (const n of now) if (!slots.includes(n)) slots[slots.indexOf(0)] = n;
      let fresh = false;
      slots.forEach((n, i) => {
        const b = buttons[i], lv = n ? level(n) : 0, key = n + ':' + lv;
        if (b.dataset.face === key) return;
        b.dataset.face = key;
        flags[i] = -1; shades[i] = null;
        if (!n) { b.innerHTML = ''; b.disabled = true; b.dataset.empty = 'true'; delete b.dataset.cardId; b.removeAttribute('aria-pressed'); b.setAttribute('aria-label', L('rivals.hype.v2.ui.next_card')); return; }
        b.innerHTML = face(by(n), lv); b.disabled = false; delete b.dataset.empty; b.dataset.cardId = n;
        shades[i] = b.querySelector('.rd-short');
        b.setAttribute('aria-label', spoken(n));
        if (!first && !was.includes(n)) { fresh = true; if (b.firstChild.animate) b.firstChild.animate([{ transform: 'translateY(34%) scale(.82)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); }
      });
      if (fresh) tell.ui('draw');
      first = false;
      const next = model.next;
      if (next !== nextShown) { nextShown = next; const card = next && app.wireCard(next); well.innerHTML = card ? '<span class="ck rd-face"><img class="rd-art" draggable="false" decoding="sync" ' + (app.HandLight.attrs(card.id, 'next', false) || app.cardArtAttrs(card.id, '2.68rem')) + ' alt="' + esc(card.n) + '">' + app.CardKit.frame(card.r) + '</span>' : ''; }
      if (sel && !slots.includes(sel)) unchoose();
      return true;
    }
    function spoken(n) {
      const c = by(n), text = R.Meta && R.Meta.text ? R.Meta.text(c.id, level(n)) : '';
      return app.LF('rivals.rides.screen.card_cost', '{card}, {n} Energy', { card: nameOf(n), n: fmt(c.cost) }) + (text ? '. ' + text : '');
    }
    function energy(dealt) {
      const e = model.energy, whole = Math.floor(e + 1e-6), cap = live.R.cap;
      if (whole !== wholeAt) { wholeAt = whole; count.textContent = fmt(whole); }
      if (dealt || Math.abs(e - energyAt) > 0.02 || e < energyAt || whole >= cap && energyAt < cap) {
        const a = Math.floor(Math.max(0, energyAt) + 1e-6); energyAt = e;
        for (let i = Math.min(a, whole); i <= Math.max(a, whole) && i < pips.children.length; i++) { const f = pips.children[i].firstChild, v = Math.max(0, Math.min(1, e - i)); f.style.transform = v >= 1 ? 'none' : 'scaleX(' + v.toFixed(2) + ')'; }
        slots.forEach((n, i) => { if (!n) return; const c = by(n), short = Math.max(0, Math.min(1, (c.cost - e) / c.cost)), s = shades[i]; if (s) s.style.transform = 'scaleY(' + short.toFixed(3) + ')'; buttons[i].toggleAttribute('data-unaffordable', short > 0); });
      }
      if (whole < cap || live.win !== null) fullSince = 0; else if (!fullSince) fullSince = live.t || 1;
      bar.toggleAttribute('data-full', !!fullSince && live.t - fullSince > 15);
    }

    /* ---- what is held ---- */
    const unit = (id) => { const u = id && live ? R.Aim.find(live, id) : null; return u; };
    const gone = (id, stage) => { const u = unit(id); return !u || u.l !== stage; };
    /* The target went. The next one on that stage is not taken unseen: not for a third of a second, or until the finger
       has gone on and chosen somebody itself. Another stage is a new choice too. */
    const slipped = (stage) => stage === lost.stage && W.performance.now() - lost.at < SLIP;
    function slip(stage) { lost = { at: W.performance.now(), stage, x: drag ? drag.x : read ? read[0] : 0, y: drag ? drag.y : read ? read[1] : 0 }; }
    function chose(x, y) { if (aim && Math.hypot(x - lost.x, y - lost.y) >= REST) lost.at = -1e9; }
    function state() {
      if (drag && (drag.moved || drag.board)) return { card: drag.card, stage: drag.stage, target: aim, how: 'drag', x: drag.x, y: drag.y, gone: !!drag.gone };
      if (!sel) return null;
      if (keys) return { card: sel, stage: keys.stage, target: aim, how: 'keys', gone: false };
      return { card: sel, stage: hov, target: aim, how: hov >= 0 ? 'mouse' : 'tap', gone: false };
    }
    /* A Trick never jumps to somebody the player did not see. When the fighter it was aimed at is knocked out or moved,
       a chosen target ends the aim until the finger goes on, and a target the card took by itself holds the drop back
       for a third of a second. */
    function watch(lostAim) {
      held = state();
      if (!held || held.stage < 0 || !by(held.card).trick) {
        mark.u = 0; mark.stage = -1; mark.card = held ? held.card : 0;
        if (held && held.stage >= 0) held.f = over(held.card, held.stage, 0);
        return;
      }
      const c = by(held.card);
      if (aim && (lostAim || gone(aim, held.stage))) {
        /* The keyboard's choice has no finger that goes on: the next Enter would pay for a hit on somebody else. It is told,
           the card stays chosen, and the focus is back on it until a stage is chosen again */
        if (keys) {
          tell.refused(held.stage, { why: 'gone' }, held.card); slip(held.stage);
          if (room.contains(D.activeElement)) buttons[slots.indexOf(sel)]?.focus({ preventScroll: true });
          aim = 0; keys = null; mark = { u: 0, l: -1, stage: -1, card: held.card }; held = state(); return;
        }
        if (drag) { drag.gone = true; drag.gx = drag.x; drag.gy = drag.y; held.gone = true; }
        aim = held.target = 0; mark = { u: 0, l: -1, stage: held.stage, card: held.card }; slip(held.stage);
        held.f = held.gone ? { c, s: me, l: held.stage, ok: false, why: 'gone', n: 0, wait: 0, hits: [], rides: [], mends: [], glows: [], move: null, land: null, fate: null } : over(held.card, held.stage, 0); return;
      }
      if (held.gone) { held.f = { c, s: me, l: held.stage, ok: false, why: 'gone', n: 0, wait: 0, hits: [], rides: [], mends: [], glows: [], move: null, land: null, fate: null }; return; }
      held.f = over(held.card, held.stage, aim);
      const u = held.f && held.f.ok && (c.aimed || c.target === 'pull') ? held.f.lock : 0;
      if (mark.u && mark.card === held.card && mark.stage === held.stage && mark.u !== u && gone(mark.u, mark.l)) slip(held.stage);
      mark = { u, l: u ? unit(u)?.l ?? -1 : -1, stage: held.stage, card: held.card };
    }
    function paint() {
      const up = drag && !drag.board ? drag.card : 0, w = waiting;
      for (let i = 0; i < PLACES; i++) {
        const n = slots[i], b = buttons[i];
        const state = n ? (n === sel || n === up ? 1 : 0) | (n === sel && n !== up ? 2 : 0) |
          (drag?.moved && n === up ? 4 : 0) | (n === w ? 8 : 0) | (lit === n ? 16 : 0) : 0;
        if (flags[i] === state) continue;
        flags[i] = state;
        b.setAttribute('aria-pressed', String(!!(state & 1)));
        b.classList.toggle('is-up', !!(state & 2));
        b.classList.toggle('is-out', !!(state & 4));
        b.classList.toggle('is-going', !!(state & 8));
        if (state & 16) b.setAttribute('data-coach-suggested', 'card'); else b.removeAttribute('data-coach-suggested');
      }
      const show = drag && drag.moved && !drag.board && !(held && held.stage >= 0 && held.f && held.f.ok && allow(drag.card, held.stage));
      if (ghost.hidden !== !show) ghost.hidden = !show;
      if (show) {
        if (ghost.dataset.card !== String(drag.card)) { ghost.dataset.card = drag.card; const r = buttons[slots.indexOf(drag.card)]?.getBoundingClientRect(); ghost.innerHTML = face(by(drag.card), level(drag.card)); ghost.style.width = ghost.style.height = (r ? r.width : 72) + 'px'; }
        const r = root.getBoundingClientRect(), s = ghost.offsetWidth || 72;
        ghost.style.transform = 'translate(' + (drag.x - r.left - s / 2).toFixed(1) + 'px,' + (drag.y - r.top - s * 0.86).toFixed(1) + 'px)';
      }
    }

    /* ---- choosing and playing ---- */
    function unchoose() { sel = 0; aim = 0; hov = -1; keys = null; tell.changed(); }
    function takeBack(card) {
      // A new selection has no lost target from a previous drag, even when the next card is played immediately.
      mark = { u: 0, l: -1, stage: -1, card }; lost.at = -1e9;
      if (model.cancel(card)) { waiting = 0; tell.ui('back'); return true; }
      return false;
    }
    function choose(card) {
      if (card && !slots.includes(card)) return false;
      takeBack(card);
      sel = sel === card ? 0 : card; look = null; aim = 0; hov = -1; keys = null;
      if (sel) { tell.ui('pick'); tell.say(app.LF('rivals.rides.screen.card_chosen', '{card} is chosen. Choose a stage.', { card: nameOf(sel) })); } else tell.ui('cancel');
      tell.changed(); paint(); return !!sel;
    }
    /* Every way to play a card ends here. A refused card costs nothing and stays in the hand. */
    function put(card, stage, target) {
      if (off || !live || stage < 0) return false;
      if (!allow(card, stage)) { tell.refused(stage, { why: 'lesson' }, card); return false; }
      const c = by(card), f = over(card, stage, target);
      if (f && !f.ok && f.why === 'energy' && app.RideMatch?.clock?.held) { tell.refused(stage, f, card); return false; }
      /* The forecast of a card that still waits for a little Energy may name a rival who only lands by then. The match does not know
         them yet and would say that they are gone: such a card goes to the stage, and the rules pick when it is played. */
      const auto = c.aimed && f && f.ok && f.lock && (!f.wait || !gone(f.lock, stage)) ? f.lock : 0;
      const r = model.play(card, stage, target || auto);
      if (!r.ok) { tell.refused(stage, r, card); return false; }
      sel = 0; aim = 0; hov = -1; keys = null; look = null; lost.at = -1e9; waiting = r.wait ? card : 0;
      tell.ui(r.wait ? 'wait' : 'drop'); tell.played(card, stage, f, r.wait); tell.changed();
      return true;
    }

    /* ---- a finger, a mouse ---- */
    function aimAt(card, x, y, stage) { const c = by(card); if (!c.aimed || stage < 0) return 0; const id = at.fighter(x, y, foe), u = unit(id); return u && u.l === stage && u.s === foe ? id : 0; }
    const resting = (e) => !!read && read[0] === e.clientX && read[1] === e.clientY;
    function track(e) {
      drag.x = e.clientX; drag.y = e.clientY;
      if (drag.gone && Math.hypot(drag.x - drag.gx, drag.y - drag.gy) < REST) return;
      /* A new fighter can move the whole row under a resting finger. What lit up stays the target until the finger goes on:
         a chosen fighter for a tremble, the one the card took by itself as long as the finger is where it was read last. */
      if (drag.stage >= 0 && resting(e)) return;
      read = [e.clientX, e.clientY];
      const stage = at.stage(drag.x, drag.y);
      if (aim && stage === drag.stage && Math.hypot(drag.x - drag.ax, drag.y - drag.ay) <= MOVED) return;
      drag.gone = false; drag.stage = stage; aim = aimAt(drag.card, drag.x, drag.y, stage);
      if (aim) { drag.ax = drag.x; drag.ay = drag.y; chose(drag.x, drag.y); }
    }
    /* The page is not always told that a finger left the glass: an alert, a call or a gesture of the phone's own takes it.
       The card it held goes back to the hand, as if the browser had called the drag off. */
    function lose() { if (drag) up({ type: 'pointercancel', pointerId: drag.id }); }
    const away = () => { if (drag && (D.hidden || !D.hasFocus())) lose(); };
    function down(e) {
      if (off || e.button > 0) return;
      /* A finger that is not the first one plays all the same: a thumb that grips the phone at its edge is often the first.
         While a card is held, a second finger is nobody's. */
      if (e.isPrimary) lose(); // (a first finger comes down only when no other is on the glass)
      const b = e.target.closest('.rd-card');
      if (b) {
        const card = Number(b.dataset.cardId) || 0; pressed = W.performance.now();
        if (e.cancelable) e.preventDefault();
        if (!card || drag) return;
        look = null; read = null; takeBack(card);
        drag = { card, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, moved: false, stage: -1, id: e.pointerId, was: sel === card, board: false };
        if (sel !== card) tell.ui('pick');
        sel = card; aim = 0; hov = -1; keys = null; b.focus?.({ preventScroll: true });
        tell.changed(); paint(); return;
      }
      if (drag || !e.target.closest('.rd-room')) return;
      if (e.cancelable) e.preventDefault();
      if (sel) { drag = { card: sel, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, ax: read ? read[0] : 0, ay: read ? read[1] : 0, moved: true, stage: hov, id: e.pointerId, was: true, board: true }; track(e); return; } // (a mouse has shown its target before the press)
      const id = at.fighter(e.clientX, e.clientY), ride = id ? null : at.ride(e.clientX, e.clientY), q = id ? { id } : ride;
      look = q && look && q.id === look.id && q.s === look.s && q.l === look.l ? null : q; tell.changed();
    }
    function move(e) {
      if (!drag) { if (sel && e.pointerType === 'mouse' && !off) { const over = at.stage(e.clientX, e.clientY); if (over !== hov) tell.changed(); hov = over; read = [e.clientX, e.clientY]; aim = aimAt(sel, e.clientX, e.clientY, hov); chose(e.clientX, e.clientY); if (hov >= 0) keys = null; } return; }
      if (e.pointerId !== drag.id) return;
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) { lose(); return; } // let go outside the window
      if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > MOVED) drag.moved = true;
      if (drag.moved) track(e);
    }
    function up(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      if (d.moved && e.type === 'pointerup') {
        track(e);
        const target = aim, stage = d.stage, stop = d.gone || stage >= 0 && by(d.card).trick && slipped(stage);
        drag = null; ghost.hidden = true;
        if (!d.board) sel = 0;
        if (stage >= 0) { if (stop) tell.refused(stage, { why: 'gone' }, d.card); else put(d.card, stage, target); } else if (!d.board) tell.ui('cancel');
        aim = 0;
      } else {
        drag = null; ghost.hidden = true; aim = 0;
        if (e.type !== 'pointerup') { if (!d.board) unchoose(); } // (a card chosen before stays chosen when a press on a stage is taken away)
        else if (d.was) { sel = 0; tell.ui('cancel'); }
        else tell.say(app.LF('rivals.rides.screen.card_chosen', '{card} is chosen. Choose a stage.', { card: nameOf(d.card) }));
      }
      pressed = W.performance.now(); tell.changed(); paint();
    }
    /* the keyboard's Enter and a screen reader's double tap come as a click with no press before it */
    function click(e) {
      const b = e.target.closest('.rd-card'); if (!b || off || (e.detail || e.pointerType) && W.performance.now() - pressed < ECHO) return; // (a key's click has neither)
      const card = Number(b.dataset.cardId) || 0; if (card) choose(card);
    }

    /* ---- keys: 1 to 4 choose, A S D play on a stage at once; or the arrows choose the stage and the target, Enter plays, Escape lets go ---- */
    function points() { if (!keys || !live) return []; const c = sel && by(sel); if (c) return c.aimed ? live.army[foe][keys.stage] : []; return [...live.army[foe][keys.stage]].reverse().concat(live.army[me][keys.stage]); }
    function steer(dx, dy, from) {
      const open = [0, 1, 2].filter((l) => live.open[l]); if (!open.length) return;
      const here = from && from.closest('.rd-aim'); // the keyboard stands on a stage or a rival there: on from that one
      if (here && sel) point(Number(here.dataset.l), Number(here.dataset.u) || 0);
      if (!keys) keys = { stage: open.includes(1) ? 1 : open[0], i: -1 };
      else if (dx) keys = { stage: open[(Math.max(0, open.indexOf(keys.stage)) + dx + open.length) % open.length], i: -1 };
      const a = points(); if (dy) keys.i = ((keys.i + 1 + dy + a.length + 1) % (a.length + 1)) - 1;
      const u = a[keys.i] || null;
      /* Enter plays what the focused button stands for, so the focus goes with the choice: to the stage, to the rival's own
         button, and where it has none to the card, whose Enter plays on the marked one. */
      if (from && from.closest('button')) {
        const lane = here && room.querySelector('.rd-lane[data-stage="' + keys.stage + '"]'), to = lane && lane.querySelector(u && sel ? '.rd-who[data-u="' + u.id + '"]' : '.rd-aim:not(.rd-who)');
        (to || buttons[slots.indexOf(sel)])?.focus({ preventScroll: true });
      }
      if (sel) { hov = -1; aim = u ? u.id : 0; tell.said(sel, keys.stage, aim, over(sel, keys.stage, aim)); } else { look = u ? { id: u.id } : null; if (!u) tell.scene(keys.stage); }
      tell.changed();
    }
    /* a rival named by a screen reader or the Tab key is the one the chosen Trick is aimed at, and is lit as such; 0: the stage itself */
    function point(stage, id) { if (!sel || !live) return; keys = { stage, i: id ? live.army[foe][stage].findIndex((u) => u.id === id) : -1 }; hov = -1; aim = id; tell.changed(); }
    const busy = (t) => !!t && (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable);
    function key(e) {
      if (off || !live || live.win !== null || e.ctrlKey || e.metaKey || e.altKey || busy(e.target) || !root.isConnected || !mine(e.target)) return;
      const on = (what) => e.target.closest && e.target.closest(what), card = on('.rd-card');
      if (on('[role="menu"], [role="dialog"]')) return; // the taunts over the board have keys of their own
      /* the place of the key, whatever the keyboard writes with it (AZERTY, Cyrillic, Arabic) */
      const spot = /^(?:Digit|Numpad)([1-4])$|^Key([ASD])$/.exec(e.code || ''), k = spot ? spot[1] || spot[2].toLowerCase() : e.key; let used = true;
      if (k === 'Escape' && (drag || sel || waiting || look)) { if (drag) { drag = null; ghost.hidden = true; } if (sel || waiting) { tell.say(L('rivals.rides.screen.card_back')); tell.ui('back'); } model.cancel(); waiting = 0; look = null; unchoose(); paint(); }
      else if (/^[1-4]$/.test(k) && slots[k - 1]) { if (!e.repeat && !drag && choose(slots[k - 1]) && card) buttons[k - 1].focus({ preventScroll: true }); }
      else if (/^[asd]$/.test(k) && sel) { if (!e.repeat) put(sel, 'asd'.indexOf(k), 0); }
      else if (/^Arrow/.test(k)) steer(k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0, k === 'ArrowUp' ? 1 : k === 'ArrowDown' ? -1 : 0, e.target);
      /* Enter on a button is that button's: a stage, a rival, the taunts, another card. On the chosen card, or on nothing, it plays */
      else if ((k === 'Enter' || k === ' ') && sel && keys && (card ? Number(card.dataset.cardId) === sel : !on('button, a'))) { if (!e.repeat) { if (by(sel).trick && slipped(keys.stage)) tell.refused(keys.stage, { why: 'gone' }, sel); else put(sel, keys.stage, aim); } }
      else used = false;
      if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
    }
    /* a key belongs to the match unless something of the page stands over it */
    const mine = (t) => t === D.body || t === D.documentElement || root.contains(t);
    const stop = (e) => { if (e.cancelable && e.target.closest && e.target.closest('.rd-card, .rd-room')) e.preventDefault(); };
    root.addEventListener('pointerdown', down); root.addEventListener('click', click); root.addEventListener('touchmove', stop, { passive: false });
    W.addEventListener('pointermove', move); W.addEventListener('pointerup', up); W.addEventListener('pointercancel', up); D.addEventListener('keydown', key, true);
    W.addEventListener('blur', away); D.addEventListener('visibilitychange', away);

    return {
      frame(view) {
        live = view.m; if (!live) return;
        const lostAim = view.lostTargets?.has(aim);
        if (view.lostTargets?.has(mark.u)) slip(mark.stage);
        if (view.renamed) { const to = (id) => view.renamed.get(id) || id; aim = to(aim); mark.u = to(mark.u); if (look && look.id) look.id = to(look.id); }
        waiting = view.waiting ? view.waiting.card : 0;
        const dealt = lay(); energy(dealt); watch(lostAim); paint();
        if (look && (look.id ? !unit(look.id) : !live.open[look.l])) { look = null; tell.changed(); }
      },
      get held() { return held; }, get look() { return look; }, get chosen() { return sel; }, get down() { return !!drag; }, get waiting() { return waiting; }, get slots() { return slots.slice(); },
      over: (stage, target) => (held ? over(held.card, stage, target || 0) : null),
      point, choose,
      /* a stage's or a rival's own button. The one a Trick would take by itself has just gone: not the next one unseen */
      drop(card, stage, target) { if (!target && by(card).trick && slipped(stage)) { tell.refused(stage, { why: 'gone' }, card); return false; } return put(card, stage, target); },
      clear() { drag = null; ghost.hidden = true; look = null; if (sel) unchoose(); }, name: nameOf,
      light(card) { lit = Number(card) || 0; paint(); },
      /* the match is over, or stands still: nothing can be played */
      rest(yes) { off = !!yes; if (off) { this.clear(); held = null; } },
      dispose() { off = true; root.removeEventListener('pointerdown', down); root.removeEventListener('click', click); root.removeEventListener('touchmove', stop); W.removeEventListener('pointermove', move); W.removeEventListener('pointerup', up); W.removeEventListener('pointercancel', up); D.removeEventListener('keydown', key, true); W.removeEventListener('blur', away); D.removeEventListener('visibilitychange', away); ghost.remove(); },
    };
  }
  return { create, face, made, GLYPH };
})();

/* ---- screen.js ---- */
/* The match screen of a ride match: what stands on it, how large each part is, and the one loop that draws it.
   rivals.js mounts it where today's board, hand and Energy stand (RideMatch.paint) and keeps everything around a match.
   The board, the effects, the sound and the first lessons are pieces of their own (R.Board, R.Fx, R.Sound, R.Lesson):
   each is made here, asked once a picture, and a piece that is missing or that throws costs only itself.

   Everything stands in one box of its own (.rd) inside the match root, so the root stays the page's: the result takes
   it over as it does from every other match. The box wears data-board="park", whose rules give the names, the clock,
   the Energy and the rail beside the hand the look they have in every match (rivals.css, THE PARK MATCH BOARD).

   mount({ root, app, match }) answers what the lessons use too (docs/plans/2026-12-26-ride-match/CONTRACT.md, 9):
     strip(html, kind)  Coach Bravo's line above the stages; html null takes it away. kind: whose it is
     card(id) light(id) the box of a hand card, and the card that glows
     layer              an empty layer over everything, where a lesson draws its hand
     words              the texts of the stages in the player's language
   and what the page calls: update(mapped), end(), unmount(). */
R.Screen = (function () {
  'use strict';
  const { app } = R, K = R.Core;
  const TICK = 100, SECOND = 10;
  const NO_MS = 1400;       // how long a refusal stands on its stage
  const LATE = 20;          // the clock is red for its last seconds, as in the live match, and all through the overtime
  const END_MS = 3700;      // from the last tent's fall to the game's result
  const END_TIME_MS = 2200; // the same when the time ran out, at 3:00 or at 5:00: nothing falls
  const OUT_MS = 300;       // the name and the clock leave this long before it
  const KEEP_MS = 1700;     // the last picture stands behind the arriving result
  const COVER_MS = 4000;    // a first board without its pictures is covered for this long at most
  const FIRST_MS = 5000;    // the board waits no longer than this for its first pictures
  const CARD_MS = 700;      // the versus card is on its way in for this long: nothing more is asked for meanwhile
  const SICK = 3, RESTS = [0, 1000, 3000, 8000]; // a piece that throws in so many pictures in a row rests, longer each time, and begins anew
  const AWAY_MS = 1000;     // a match put aside in Telegram is drawn once in so long
  const STANDS_MS = 1500;   // a board that has stood this long has its first pictures behind it
  const SIDE_H = 520;       // px: in a window lower than this the hand stands beside the stages, not under them
  const S = 'rivals.rides.screen.';
  const T = (key, params) => app.L(S + key, params);
  let shown = null, early = null; // what was asked for before the board: { id, arena, cards, need, sound, side, at, open }

  /* ---- before the board: the arena, the rides and the figures of the own deck, while a match is searched for. The versus
     card then has the phone to itself (the owner's Galaxy A50, 29 Dec 2026: "a bit laggy on VS screen": the park, the own
     deck and about 70 sounds were read behind it). What only the match says, the rival's deck, comes when the card is in ---- */
  const nameOf = (arena) => String(arena && arena.id || arena || '');
  function admit({ summary, arena, cards }) {
    const id = String(summary && summary.match_id || '');
    if (early && early.id === id) return;
    const own = deckOf(summary && summary.your_deck), foes = deckOf(summary && summary.rival_deck), side = sideOf(summary && summary.player_side), was = early;
    /* taken over when it is this deck in this arena (a new player who skips the lesson has another deck than the lesson's) */
    if (was && !was.id && was.arena === nameOf(arena) && own.every((c) => was.cards.includes(c))) {
      was.id = id;
      if (!was.search) return;
      was.at = Date.now(); was.side = side;
      const { need, sound } = was; if (sound) { sound.seat(side); sound.pace(0); }
      setTimeout(() => { if (was.gone) return; if (need && need.foes) need.foes(foes); if (!sound) return; if (was.over) sound.load([...new Set([...was.cards, ...foes])]); sound.pace(1); }, CARD_MS);
      was.more = foes;
      return;
    }
    fetchFor({ id, arena, cards: own.length ? own : cards || [], more: foes, side });
  }
  /* A search has begun with this deck, in the arena the player stands in */
  function seek({ arena, cards }) {
    if (early && early.search && !early.id && early.arena === nameOf(arena) && cards.every((c) => early.cards.includes(c))) return;
    fetchFor({ id: '', search: true, arena, cards });
  }
  /* Without an id: no match has claimed it, and none will (the lesson is skipped; the search has ended). With one: that match is
     left before its board stood */
  function releaseAhead(id) {
    if (!early || (id === undefined ? early.id : !id || early.id !== id)) return;
    drop(early); early = null;
  }
  const unseek = () => { if (early && early.search) releaseAhead(); };
  /* The same before there is a match: a new player's first lesson, behind the launch screen. Answers once the arena,
     the rides and the fighter of the first card are here (the others come while that card is played); the match that
     comes takes them over. */
  function ahead({ arena, cards, more }) {
    const mine = fetchFor({ id: '', arena, cards, more, lead: cards.slice(0, 1) }), need = mine.need;
    /* the arena's painting as a plain picture too: what is seen until the graphics have taken the board's (cover) */
    const face = need && need.first ? need.first.then(() => { if (mine !== early) return; const e = new Image(); e.src = need.face; return e.decode().then(() => { mine.face = e; }); }).catch(() => {}) : null;
    return Promise.all([need && need.lit, face]).then(() => true, () => false);
  }
  /* ... and go up to the page's renderer as soon as that is there */
  const settle = () => Promise.resolve(early && early.need && early.need.up ? early.need.up() : null).catch(() => {});
  function fetchFor({ id, search, arena, cards, more, side, lead }) {
    const was = early, mine = early = { id, search: !!search, arena: nameOf(arena), cards, more: more || [], at: Date.now(), open: false, need: null, sound: null, side: sideOf(side) }, open = () => { mine.open = true; };
    try { mine.need = R.Art && R.Art.need ? R.Art.need({ arena: nameOf(arena), cards, more: search ? null : more, lead }) : null; } catch (error) { fault('art', error); }
    if (mine.need && mine.need.first) Promise.resolve(mine.need.first).then(open, open); else mine.open = true;
    /* The sounds share the line with the pictures the board waits for, so they come behind them. */
    const hear = () => { if (mine.over) return; mine.over = true; clearTimeout(late); if (sound && sound.load) try { sound.load([...new Set([...cards, ...mine.more])], lead ? 'drag' : ''); } catch (error) { fault('sound', error); } };
    let sound = null; const late = mine.late = setTimeout(hear, FIRST_MS);
    /* what the search has read and this match can use stays: its sounds, and every picture both want, which is asked for before the
       last holder lets go of it */
    if (was && was.sound && was.sound.seat && !lead) { sound = mine.sound = was.sound; was.sound = null; sound.seat(mine.side); }
    else if (R.Sound && R.Sound.create) try { sound = mine.sound = R.Sound.create({ audio: globalThis.HypeRivalsAudio, me: mine.side }); } catch (error) { fault('sound', error); }
    if (was && was.arena === mine.arena) mine.face = was.face;
    drop(was);
    /* a first lesson's sounds hurry, its Coach speaks at once; a search has time; behind a versus card they come one by one, once it is in */
    if (sound && sound.pace && !lead) { sound.pace(search ? 2 : 0); if (!search) setTimeout(() => { if (!mine.gone) sound.pace(1); }, CARD_MS); }
    Promise.resolve(mine.need && (lead ? mine.need.lit : mine.need.first)).then(hear, hear);
    return mine;
  }
  function drop(e) { if (!e) return; clearTimeout(e.late); e.over = e.gone = true; try { e.need && e.need.stop && e.need.stop(); } catch (_) { /* nothing was loading */ } try { e.sound && e.sound.dispose(); } catch (_) { /* silent already */ } }
  const ready = (id) => !early || early.id !== id || early.open || Date.now() - early.at > FIRST_MS;
  const sideOf = (seat) => (/^(1|red)$/i.test(String(seat)) ? 1 : 0);
  /* a deck of a match's summary: [{ card_id, level }] */
  const deckOf = (list) => (Array.isArray(list) ? list : []).map((x) => app.wireCard(Number(x && x.card_id) || 0)).filter(Boolean).map((c) => c.id);

  /* counted for one match at a time (`counts`): what failed in the last one is asked again in the next */
  const faults = new Map();
  function fault(name, error, counts = faults) { const n = (counts.get(name) || 0) + 1; counts.set(name, n); if (n === 1) { try { console.error('[rides] ' + name, error); } catch (_) { /* no console */ } try { app.ridesFault?.(name, error); } catch (_) { /* nobody to tell */ } } return n; }

  function mount({ root, match }) {
    const { esc, fmt, svg, L } = app, D = root.ownerDocument, W = D.defaultView;
    const me = sideOf(match.m.selfSeat), foe = 1 - me, summary = match._summary || {}, rival = match.rivalIdentity();
    const rules = { ...(String(summary.energy_profile || '') === 'double' ? K.MODES.double : null), ...(String(summary.win_rule || '') === 'sudden_death' ? K.MODES.sudden : null) };
    const cards = K.compile(R.cardsOf(Number(summary.ride_cards) || R.version())), need = rules.need || K.RULES.need;
    const pip = '<span class="rd-pip"><span class="pip-fill"></span></span>';
    root.innerHTML = '<div class="rd" data-board="park" data-way="under">' + match.status()
      + '<div id="m-board" class="rd-board"></div>'
      + '<div id="m-hud" class="rd-hud"><div id="m-rivalchip" class="rd-chip"><span class="rd-face-of">' + (app.bossFace && app.bossFace(match) || esc(app.monogramOne(rival.initial)) + app.avatarLayer(rival.av, { now: true })) + '</span><span class="bal m-rival-name" dir="auto">' + esc(rival.name) + '</span>' + app.rivalTrophyPill(app.rivalIsCoach(summary) ? null : rival.trophies) + '</div><div class="rd-gap"></div>'
      + '<div id="m-clock" class="rd-clock"><span id="m-clockpause" class="m-clock-pause" role="img" aria-label="' + esc(L('rivals.ui.clock_paused')) + '"><i></i><i></i></span><span id="m-phase"></span><span id="m-emult"></span><span id="m-timer" class="bal mono">' + app.fmtClock(K.RULES.reg / SECOND) + '</span></div></div>'
      + '<div id="m-banner" class="match-banner"></div><div class="rd-strip" data-kind="" hidden></div>'
      + '<div class="rd-room"><div class="rd-lanes" role="group">' + [0, 1, 2].map((l) => '<div id="st' + l + '-box" class="rd-lane" data-stage="' + l + '"><button type="button" class="rd-aim" data-l="' + l + '"></button></div>').join('') + '</div></div>'
      + '<div id="m-energy" class="rd-energy"><span id="m-emult2"></span><span class="rd-bolt">' + svg('i-bolt', '', 'width:.83rem;height:.83rem') + '</span><div id="m-epips">' + pip.repeat(K.RULES.cap) + '</div><span class="bal" dir="ltr"><span id="m-eval">' + fmt(0) + '</span><span>/' + fmt(K.RULES.cap) + '</span></span><span class="rd-full" aria-hidden="true">' + esc(T('energy_full')) + '</span></div>'
      + '<div class="rd-row"><div class="bt-rail"><div id="m-emote"></div><div class="bt-next"><span class="bt-next-tag">' + esc(L('rivals.hype.v2.ui.next_card')) + '</span><div id="m-nextcard"></div></div></div><div id="m-hand" class="rd-hand"></div></div>'
      + '<div class="rd-layer"></div><div id="m-taunts"></div></div>';
    const q = (s) => root.querySelector(s), box = q('.rd'), layer = q('.rd-layer'), room = q('.rd-room'), stripEl = q('.rd-strip'), lanes = [0, 1, 2].map((l) => q('#st' + l + '-box')), aims = lanes.map((b) => b.firstChild);
    root.setAttribute('data-rides', '');

    /* ---- the pieces ----
       One that throws is passed by for that picture. After SICK pictures in a row it rests and begins anew: a board, with its
       effects, on the match as it stands by then, the first time at once, then after longer and longer and on plain canvases
       (until 30 Dec 2026 three failures of a whole match, however far apart, stopped it for the rest of the match). The game's
       crash report hears of each piece's first failure of a match (fault). */
    const pieces = {}, ill = {}, counts = new Map();
    let drawn = 0; // the pictures begun
    const up = (name) => !!pieces[name] && !(ill[name] && ill[name].rests);
    function ask(name, run, or) { if (!up(name)) return or; try { return run(pieces[name]); } catch (error) { fault(name, error, counts); hurt(name); return or; } }
    function hurt(name, down) {
      const s = ill[name] || (ill[name] = { n: 0, at: -1, times: 0, rests: false, till: 0 }); if (s.at === drawn && !down) return;
      s.n = s.at === drawn - 1 ? s.n + 1 : 1; s.at = drawn;
      if (s.n >= SICK || down) { s.rests = true; s.till = W.performance.now() + RESTS[Math.min(s.times++, RESTS.length - 1)]; }
    }
    function heal(now) {
      for (const name in ill) {
        const s = ill[name]; if (!s.rests || now < s.till) continue;
        s.rests = false; s.n = 0;
        if (name === 'board') { letGo('fx'); letGo('board'); marked = ''; board(s.times > 1); layout(true); } else if (name === 'fx') { letGo('fx'); effects(); }
      }
    }
    /* what holds the graphics lets go of them, one that has failed too: `ask` would pass it by */
    function letGo(name) { const p = pieces[name]; pieces[name] = null; try { if (p && p.dispose) p.dispose(); } catch (error) { fault(name, error, counts); } }
    let stands = null; const opening = new Promise((yes) => { stands = yes; }); // until the board has its ground and its tents, or the match is left
    let raw = null, over = false, ended = false, gone = false, frameId = 0, endKind = '';
    const model = R.Model.create({
      me, cards, rules, clock: () => app.RideMatch.timeMs(), delay: () => { try { return globalThis.HypeRivalsMatch.viewState().pingRttMs; } catch (_) { return 0; } },
      ceiling: () => { const c = app.RideMatch.clock; return (c?.held ? c.ms : c?.end) ?? Infinity; },
      send: (n, stage, target, who) => { const sent = app.RideMatch.send(match, app.wireCard(n), stage, target || null, who); return sent.answer; },
    });
    const make = (name, run) => { try { pieces[name] = run() || null; } catch (error) { pieces[name] = null; fault(name, error, counts); if (name === 'board' || name === 'fx') hurt(name, true); } };
    const effects = () => { if (R.Fx && pieces.board) make('fx', () => { const fx = R.Fx.create({ board: pieces.board, me, popcornLevels }); fx.onfault = (error) => fault('fx', error, counts); return fx; }); };
    const board = (plain) => { if (!R.Board) return; if (plain) drew.fault = true; make('board', () => R.Board.create({ host: q('#m-board'), model, arena: arenaOf(), me, preload: art, plain })); effects(); };
    /* the pictures the versus card asked for, or asked for now: a match come back to has had no versus card */
    if (!early || early.id !== String(summary.match_id || '')) admit({ summary, arena: arenaOf() });
    const mine = early, art = early && early.need; if (early) early.need = null;
    // Both decks in the match summary carry the played levels. Keep only the two numbers the cover needs.
    const popcornLevels = [];
    if (cards.popcorn_blast?.cover) for (const side of [me, foe]) {
      const deck = side === me ? summary.your_deck : summary.rival_deck;
      if (Array.isArray(deck)) popcornLevels[side] = Number(deck.find(c => Number(c?.card_id) === cards.popcorn_blast.n)?.level) || 0;
    }
    board();
    if (early && early.sound && early.side === me) { const sound = pieces.sound = early.sound; early.sound = null; if (sound.pace) W.setTimeout(() => sound.pace(3), STANDS_MS); } else if (R.Sound) make('sound', () => R.Sound.create({ audio: globalThis.HypeRivalsAudio, me }));
    function arenaOf() { try { const a = app.matchArena ? app.matchArena(summary) : null; return a && a.id || a || 'starter_park'; } catch (_) { return 'starter_park'; } }

    /* ---- the one line above the stages is Coach Bravo's. The match itself writes nothing there: the board shows what
       happens, and a screen reader is told in words (say) ---- */
    let lineShown = '';
    function strip(html, kind) {
      const key = html ? (kind || 'lesson') + '|' + html : ''; if (key === lineShown) return;
      lineShown = key; stripEl.hidden = !html; stripEl.dataset.kind = html ? kind || 'lesson' : ''; box.toggleAttribute('data-line', !!html);
      stripEl.innerHTML = html ? '<div>' + html + '</div>' : ''; if (!html) return;
      hug(stripEl.firstChild);
      if (stripEl.animate) stripEl.firstChild.animate([{ transform: 'translateY(-30%) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' });
    }
    /* a sentence of two lines is as wide as its longer line, not as wide as the screen */
    function hug(el) { const text = el.lastElementChild, r = D.createRange(); if (!text) return; r.selectNodeContents(text); const spare = text.getBoundingClientRect().width - r.getBoundingClientRect().width; if (spare > 2) el.style.width = Math.ceil(el.getBoundingClientRect().width - spare + 1) + 'px'; }
    let saidN = 0;
    const say = (text) => { if (text) match.syncLiveAnnouncements([{ id: 'rides:' + String(summary.match_id || '') + ':' + ++saidN, text }]); };

    /* ---- how large everything is ---- */
    let boxes = null;
    const sameBox = (x, y) => Math.round(x.left) === Math.round(y.left) && Math.round(x.top) === Math.round(y.top)
      && Math.round(x.width) === Math.round(y.width) && Math.round(x.height) === Math.round(y.height);
    /* A low, wide window: the match takes the whole of it (the app keeps a narrow column there), stages on one side,
       the hand on the other. */
    function turn() { const wide = !gone && W.innerHeight < SIDE_H && W.innerWidth > W.innerHeight * 1.25; D.documentElement.toggleAttribute('data-rides-wide', wide); const way = wide ? 'side' : 'under'; if (box.dataset.way !== way) { box.dataset.way = way; boxes = null; } }
    function layout(force) {
      const r = box.getBoundingClientRect(); if (!r.width || !r.height) return;
      const a = room.getBoundingClientRect();
      if (!force && boxes && sameBox(r, boxes.r) && sameBox(a, boxes.a)) return;
      boxes = { r, a };
      ask('board', (b) => b.layout({ w: r.width, h: r.height, top: a.top - r.top, bottom: r.bottom - a.bottom, left: a.left - r.left, right: r.right - a.right }));
      for (let l = 0; l < 3; l++) {
        const s = spot('stage', l), at = lanes[l].style;
        at.left = (r.left + s.x - a.left).toFixed(1) + 'px'; at.top = (r.top + s.y - a.top).toFixed(1) + 'px'; at.width = s.w.toFixed(1) + 'px'; at.height = s.h.toFixed(1) + 'px';
      }
      ask('lesson', (x) => x.layout && x.layout());
    }
    /* where something stands, in px of the screen's own box; without a board the stages share the room */
    function spot(kind, x, y) {
      const s = ask('board', (b) => b.spot(kind, x, y), null); if (s || kind !== 'stage' || !boxes) return s;
      const { r, a } = boxes, w = a.width / 3; return { x: a.left - r.left + w * x, y: a.top - r.top, w, h: a.height };
    }
    const at = {
      stage: (x, y) => { const r = boxes && boxes.r; if (!r) return -1; const l = ask('board', (b) => b.stageAt(x - r.left, y - r.top)); if (l !== undefined) return l === null ? -1 : l; const s = [0, 1, 2].find((k) => { const p = spot('stage', k); return x - r.left >= p.x && x - r.left < p.x + p.w && y - r.top >= p.y && y - r.top <= p.y + p.h; }); return s === undefined ? -1 : s; },
      fighter: (x, y, side) => { const r = boxes && boxes.r; return r ? ask('board', (b) => b.fighterAt(x - r.left, y - r.top, side), 0) || 0 : 0; },
      ride: (x, y) => { const r = boxes && boxes.r; if (!r) return null; for (const s of [foe, me]) for (let l = 0; l < 3; l++) { const p = spot('ride', s, l); if (p && x - r.left >= p.x && x - r.left <= p.x + p.w && y - r.top >= p.y && y - r.top <= p.y + p.h) return { ride: true, s, l }; } return null; },
    };

    /* ---- what the stages say while a card is in the air ---- */
    /* a number and its unit stay on one line */
    const whole = (t) => String(t).replace(/(\p{Nd}) (?=\S)/gu, '$1\u00a0');
    const words = {
      win: T('you_win_here'), hold: (s) => whole(T('you_hold', { s: fmt(s) })), fall: (s) => whole(T('you_fall_in', { s: fmt(s) })),
    };
    function refusal(no, card) {
      const n = no && no.n, c = card && K.numbered(cards, card);
      switch (no && no.why) {
        case 'closed': return T('stage_closed');
        case 'energy': return T('needs_energy', { n: fmt(n || (c ? c.cost : 0)) });
        case 'friend': return T('no_fighter_here');
        case 'nobody': return T('no_rival_here');
        case 'covered': return T('tent_covered');
        case 'gone': return T('target_gone');
        case 'late': return T('card_back');
        case 'server': return /target/.test(no.key || '') ? T('target_gone') : T('card_back');
        default: return '';
      }
    }
    const fateWord = (fate) => (!fate ? '' : fate.k === 'wins' ? words.win : fate.k === 'holds' ? words.hold(fate.s) : words.fall(fate.s));
    /* a forecast in words, for whoever hears the match: who stands in the end, or what a Trick does beside its number.
       On the stages the numbers and the glow say it; only a refusal is written there */
    function wordOf(f) {
      if (!f || !f.ok) return '';
      if (f.rides.some((x) => x.out)) return T('breaks_ride');
      if (f.fate) return fateWord(f.fate);
      if (!f.c.trick) return '';
      if (!f.hits.length && f.rides.length && f.rides.every((x) => x.kept && !x.n)) return T('tent_covered');
      if (f.move && f.move.stuck) return T('no_other_stage');
      if (f.hits.length === 1 && f.hits[0].pop && !f.hits[0].n && !f.hits[0].stop && !f.move) return T('in_bubble'); // the hit only bursts the bubble
      const outs = f.hits.filter((x) => x.out).length;
      if (outs > 3) return R.Result.knockouts(outs);
      if (outs > 1) return T(outs === 3 ? 'triple_knockout' : 'double_knockout');
      const stop = f.hits.find((x) => x.stop && !x.out); if (stop) return T(stop.ice ? 'freezes_for' : 'stuns_for', { s: fmt(stop.stop) });
      const zone = f.c.cast.zone && f.c.cast.zone[0]; if (zone && zone.op === 'damage') return T('every_second_for', { s: fmt(zone.len / SECOND) });
      return '';
    }
    const no = { l: -1, until: 0, text: '', why: '' };
    const num = (n) => R.Aim.shown(n);
    function preview(list, f, focus) {
      if (!f || !f.ok) return;
      const soft = !focus;
      if (!f.c.trick) list.push({ k: 'place', l: f.l, id: f.c.id, n: f.c.count, soft });
      for (const x of f.hits) list.push({ k: 'hit', u: x.id, n: num(x.n), out: !!x.out, stop: x.stop || 0, each: x.every > 0, soft });
      for (const x of f.mends) list.push({ k: 'heal', u: x.id, n: num(x.n), soft });
      for (const u of f.glows) list.push({ k: 'glow', u, soft });
      for (const x of f.rides) list.push({ k: 'ride', s: x.s, l: x.l, n: num(x.n), out: !!x.out, each: x.every > 0, soft });
      if (f.cover) list.push({ k: 'ride', s: me, l: f.l, n: num(f.cover), own: true, soft });
      for (const l of f.calls) list.push({ k: 'place', l, id: f.c.id, helper: true, n: 1, soft });
      if (f.land && !f.land.ride && focus && cards.jobs) for (const u of [f.land.to, ...f.land.also]) if (u) list.push({ k: 'hit', u, soft }); // whom it will hit first
      if (f.land && f.land.ride && focus) list.push({ k: 'ride', s: foe, l: f.l, n: num(f.land.n), out: false, each: true, soft });
      if (f.move && !f.move.stuck) list.push({ k: 'arrow', u: f.move.id, to: f.move.to, soft });
    }
    let marked = '';
    function marks(view, now) {
      const m = view.m, h = hand.held, list = [], told = ['', '', ''], allowed = (l) => allow(h.card, l);
      if (h && !over) {
        const wide = h.stage < 0 && (() => { const c = K.numbered(cards, h.card); return c.wide || c.target === 'pull'; })(); let first = true;
        for (let l = 0; l < 3; l++) {
          if (!m.open[l]) continue;
          const focus = h.stage === l, f = focus ? h.f : hand.over(l), ok = !!f && f.ok && allowed(l);
          list.push({ k: 'stage', l, on: focus && ok ? 'here' : ok ? 'can' : 'no' });
          if (focus) {
            if (ok) preview(list, f, true);
            else if (f && allowed(l)) { const text = refusal(f, h.card); if (text) list.push({ k: 'word', l, tone: 'no', text }); told[l] = 'no'; }
          } else if (h.stage < 0 && ok && (!wide || first)) { preview(list, f, false); first = false; }
          if (ok && f.fate) told[l] = f.fate.k === 'wins' ? 'win' : f.fate.k === 'holds' ? 'hold' : 'fall';
        }
      } else if (view.waiting && !over) { const c = K.numbered(cards, view.waiting.card); list.push({ k: 'stage', l: view.waiting.stage, on: 'can' }); if (!c.trick) list.push({ k: 'place', l: view.waiting.stage, id: c.id, n: c.count, soft: true, wait: true }); else if (view.waiting.target) list.push({ k: 'glow', u: view.waiting.target, soft: true }); }
      else if (!over) for (const x of ask('lesson', (k) => k.marks && k.marks(), null) || []) list.push(x); // the stage a lesson is about
      if (no.until > now && m.open[no.l] !== undefined && !list.some((x) => x.k === 'word' && x.l === no.l)) { if (no.text) list.push({ k: 'word', l: no.l, tone: 'no', text: no.text }); told[no.l] = told[no.l] || 'no'; }
      const key = list.length ? JSON.stringify(list) : '';
      if (key !== marked) { marked = key; ask('board', (b) => b.marks(list.length ? list : null)); if (!up('board')) plain(list); }
      for (let l = 0; l < 3; l++) if (lanes[l].dataset.ridesSay !== told[l]) lanes[l].dataset.ridesSay = told[l];
      return list;
    }
    /* without a board the words still stand on their stages */
    function plain(list) { for (let l = 0; l < 3; l++) { const w = list.find((x) => x.k === 'word' && x.l === l); lanes[l].dataset.word = w ? w.text : ''; lanes[l].dataset.tone = w ? w.tone : ''; } }

    function refuse(l, why, card) {
      const text = refusal(why, card);
      Object.assign(no, { l, until: W.performance.now() + NO_MS, text, why: why && why.why || '' });
      box.dataset.ridesRefuse = no.why; if (!why?.sounded) sound('refuse'); say(text);
      if (no.why === 'lesson') ask('lesson', (x) => x.denied && x.denied(card, l)); // Coach Bravo says where it goes
    }
    const sound = (kind) => ask('sound', (s) => s.ui && s.ui(kind));

    /* ---- the hand ---- */
    const allow = (card, stage) => ask('lesson', (x) => (x.allows ? x.allows(card, stage) !== false : true), true);
    const taught = (card, stage) => (allow(card, stage) ? '' : ask('lesson', (x) => x.why && x.why(card, stage), '') || ' '); // why the first lesson does not take it there; '' where it does
    const hand = R.Hand.create({
      root, model, me, at, allow,
      tell: {
        refused: (l, why, card) => refuse(l, why, card),
        played: (card, l, f, wait) => { no.until = 0; say(hand.name(card) + ', ' + stageName(l) + spokenWord(f)); ask('lesson', (x) => x.played && x.played(card, l, wait, f)); },
        said: (card, l, target, f) => { const u = target && R.Aim.find(model.match, target); say(stageName(l) + (u ? ', ' + fighterWords(u) : '') + (taught(card, l) ? ', ' + taught(card, l) : f && f.ok ? spokenWord(f) : ', ' + refusal(f, card))); },
        scene: (l) => say(sceneOf(l)), ui: sound, say, changed: () => { lookDirty = true; },
      },
    });
    const stageName = (l) => l === 0 ? L('rivals.hype.v2.ui.stage_1') : l === 1 ? L('rivals.hype.v2.ui.stage_2') : L('rivals.hype.v2.ui.stage_3'); /* whole keys: the texts' census reads them */
    const spokenWord = (f) => { const w = wordOf(f), hit = f && (f.hits && f.hits[0] || f.land && f.land.ride && f.land || f.rides && f.rides.find((x) => x.n)); return (w ? ', ' + w : '') + (hit && hit.n ? ', ' + T('hits_for', { n: fmt(num(hit.n)) }) : ''); };
    const cardName = (c) => R.Meta.name(c); // a helper has a name of its own
    const shieldWords = (n) => n ? ', ' + T('shield', { n: fmt(num(n)) }) : '';
    const fighterWords = (u) => T(u.s === me ? 'your_fighter' : 'rival_fighter', { card: cardName(u.c) }) + ', ' + T('health', { n: fmt(num(u.hp)) }) + shieldWords(u.sh) + (u.bub ? ', ' + T('in_bubble') : '');
    const rideWords = (s, l) => T(s === me ? 'your_ride_health' : 'rival_ride_health', { n: fmt(num(model.match.hp[s][l])), m: fmt(num(model.match.max[s])) });
    function sceneOf(l) { const m = model.match; if (!m) return stageName(l); if (!m.open[l]) return stageName(l) + ', ' + T('stage_closed'); return [stageName(l), rideWords(foe, l) + shieldWords(m.cover[foe][l]), rideWords(me, l) + shieldWords(m.cover[me][l]), ...m.army[foe][l].map(fighterWords), ...m.army[me][l].map(fighterWords)].join('. '); }

    /* ---- the same stages as buttons, for a screen reader and the Tab key ---- */
    let lanesAt = 0;
    function readLanes(now, force) {
      if (!force && now - lanesAt < 700) return; lanesAt = now;
      const m = model.match, card = hand.chosen; if (!m) return;
      for (let l = 0; l < 3; l++) {
        const f = card ? hand.over(l) : null, no = card ? taught(card, l) : '', word = no ? no.trim() : f && f.ok ? spokenWord(f).replace(/^, /, '') : refusal(f, card), text = (card ? hand.name(card) + ', ' + (word || stageName(l)) + '. ' : '') + sceneOf(l), b = aims[l];
        if (b.getAttribute('aria-label') !== text) b.setAttribute('aria-label', text);
        if (b.disabled !== !m.open[l]) b.disabled = !m.open[l];
        const disabled = String(!m.open[l] || !!no);
        if (b.getAttribute('aria-disabled') !== disabled) b.setAttribute('aria-disabled', disabled);
        readRivals(l, card && !no && cards && K.numbered(cards, card), m);
      }
    }
    /* A Trick that hits one rival: the stage's button takes the one the card picks itself, and where several stand each of
       them is a button of its own below it, with its name, its health and what the card would do to it. */
    const rivals = [new Map(), new Map(), new Map()];
    function readRivals(l, c, m) {
      const list = c && c.aimed && m.open[l] && m.army[foe][l].length > 1 ? m.army[foe][l] : [], had = rivals[l];
      for (const [id, b] of had) if (!list.some((u) => u.id === id)) { const mine = D.activeElement === b; had.delete(id); b.remove(); if (mine) aims[l].focus({ preventScroll: true }); }
      list.forEach((u, i) => {
        let b = had.get(u.id); if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'rd-aim rd-who'; b.dataset.l = l; b.dataset.u = u.id; had.set(u.id, b); lanes[l].append(b); }
        b.style.setProperty('--i', i); b.style.setProperty('--of', list.length);
        const f = hand.over(l, u.id), no = f && !f.ok && refusal(f, hand.chosen), text = fighterWords(u) + (no ? ', ' + no : f && f.ok ? spokenWord(f) : '');
        if (b.getAttribute('aria-label') !== text) b.setAttribute('aria-label', text);
      });
    }
    /* The server has given fighters other numbers (R.Model, renamed): their buttons go with them, and keep the focus. */
    function renameRivals(to) {
      rivals.forEach((had, l) => {
        const all = new Map(), put = (id, b) => { if (all.has(id)) return b.remove(); b.dataset.u = id; all.set(id, b); };
        for (const [id, b] of had) if (to.has(id)) put(to.get(id), b);
        for (const [id, b] of had) if (!to.has(id)) put(id, b);
        rivals[l] = all;
      });
    }
    room.addEventListener('focusin', (e) => { const b = e.target.closest('.rd-aim'); if (b) hand.point(Number(b.dataset.l), Number(b.dataset.u) || 0); readLanes(W.performance.now(), true); });
    room.addEventListener('click', (e) => { const b = e.target.closest('.rd-aim'); if (!b) return; const l = Number(b.dataset.l); if (hand.chosen) { if (hand.drop(hand.chosen, l, Number(b.dataset.u) || 0)) q('#m-hand .rd-card[data-card-id]')?.focus({ preventScroll: true }); } else say(sceneOf(l)); });

    /* ---- what a tapped fighter or ride is ---- */
    let lookEl = null, lookKey = '', lookDirty = false, lookAt = 0;
    function readLook(now) {
      const k = !hand.held && !over ? hand.look : null, m = model.match;
      if (!k) { if (lookEl) { lookEl.remove(); lookEl = null; lookKey = ''; } lookDirty = false; return; }
      if (!lookDirty && now - lookAt < 250) return;
      lookAt = now; lookDirty = false;
      let html = '';
      if (k.ride) { html = '<p>' + esc(rideWords(k.s, k.l)) + '</p>' + (m.cover[k.s][k.l] ? '<p>' + esc(T('shield', { n: fmt(num(m.cover[k.s][k.l])) })) + '</p>' : ''); } else {
        const u = R.Aim.find(m, k.id); if (!u) return;
        const lv = Math.round(K.levelOf(u.z)), G = R.Hand.GLYPH, bit = (g, t) => '<b class="rd-n rd-n-' + g + '">' + G[g] + t + '</b>', left = (t) => fmt(Math.ceil(Math.max(0, t - m.t) / SECOND)), more = num(R.Aim.hit(m, u)) - num(u.atk);
        html = '<h3>' + esc(T(u.s === me ? 'your_fighter' : 'rival_fighter', { card: cardName(u.c) })) + '<small dir="ltr">' + esc(app.levelShort(lv)) + '</small></h3><div class="rd-look-n" dir="ltr">' + (u.atk ? bit('hit', fmt(num(u.atk) + Math.min(more, 0)) + (more > 0 ? '<i class="rd-more">+' + fmt(more) + '</i>' : '')) : '') + bit('health', fmt(num(u.hp)) + '<i>/' + fmt(num(u.max)) + '</i>') + '</div>'
          + (u.sh ? '<p>' + esc(T('shield', { n: fmt(num(u.sh)) })) + '</p>' : '') + (u.bub ? '<p>' + esc(T('in_bubble')) + '</p>' : '') + (u.fz > m.t ? '<p>' + esc(T('frozen_for', { s: left(u.fz) })) + '</p>' : u.st > m.t ? '<p>' + esc(T('stunned_for', { s: left(u.st) })) + '</p>' : u.sl > m.t ? '<p>' + esc(T('slowed_for', { s: left(u.sl) })) + '</p>' : '')
          + (u.c.n > 0 && R.Meta && R.Meta.text ? '<p>' + esc(R.Meta.text(u.c.id, lv)) + '</p>' : '');
      }
      const key = JSON.stringify([k.s, k.l, k.id, html]); if (key === lookKey) return; const fresh = !lookEl;
      lookKey = key; if (!lookEl) { lookEl = R.Hand.made('<div class="rd-look"></div>'); layer.appendChild(lookEl); }
      lookEl.innerHTML = html; if (fresh) say(lookEl.textContent);
    }

    /* ---- the clock: 3:00, then the 2:00 of the overtime. Beside it stands what the live match writes there and nothing
       more (D-209): the part of the show and, above 1, how fast Energy comes ---- */
    const timer = q('#m-timer'), phaseEl = q('#m-phase'), rateEl = q('#m-emult'), MAIN = K.RULES.eSteps[0][0], seen = { sec: -1, late: null, sign: '' };
    function hud(view) {
      const m = view.m, end = Math.min(m.R.reg, m.R.end), extra = m.overtime || m.t > end, sec = Math.max(0, Math.ceil(((extra ? m.R.end : end) - m.t - view.part) / SECOND)), late = over ? seen.late : extra || sec <= LATE;
      if (sec !== seen.sec) { seen.sec = sec; timer.textContent = app.fmtClock(sec); }
      if (late !== seen.late) { seen.late = late; box.toggleAttribute('data-late', late); }
      const rate = m.energyRate(), phase = extra ? 'rivals.ui.sudden_death_caps' : m.t >= MAIN ? 'rivals.ui.match_phase_main_event' : '', sign = phase + rate; if (sign === seen.sign) return;
      const first = !seen.sign; seen.sign = sign;
      phaseEl.textContent = phase && L(phase); phaseEl.toggleAttribute('data-sd', extra); rateEl.textContent = rate > 1 ? '\u00d7' + fmt(rate) : ''; rateEl.dataset.n = rate;
      if (phase && !first && !over) say([phaseEl.textContent + ' ' + rateEl.textContent, extra ? '' : T('last_minute')].filter(Boolean).join('. '));
    }

    /* ---- what the match tells ---- */
    function told(e, view) {
      if (e.k === 'close') {
        const w = e.w, key = w === 2 ? 'both_broke' : w === me ? 'you_broke' : 'rival_broke';
        say([T(key), stageName(e.l), ...[[me, 'score_you'], [foe, 'score_rival']].map(([s, k]) => T(k, { n: fmt(view.m.score[s]), m: fmt(need) }))].join(', '));
      } else if (e.k === 'late' && e.s === me && e.back) { Object.assign(no, { l: e.l, until: W.performance.now() + NO_MS, text: T('energy_back', { n: fmt(e.back) }), why: '' }); }
      else if (e.k === 'stuck' && e.s === foe) { Object.assign(no, { l: e.l, until: W.performance.now() + NO_MS, text: T('no_other_stage'), why: '' }); }
      else if (e.k === 'play' && e.s === foe) {
        const c = K.numbered(cards, 0) || cards[e.id], card = c && app.wireCard(c.n); if (!card) return;
        say(T('rival_fighter', { card: card.n }) + ', ' + stageName(e.l));
      }
    }

    /* ---- the loop ---- */
    let last = -1, gap = 16, skipped = false, put = -1e9, moves = true; // (whether the board drew the last picture: one that stands still for the player is no picture of the match's frame rate)
    function picture(now) {
      if (gone) return;
      frameId = W.requestAnimationFrame(picture);
      /* (Telegram's own word that the game is put aside: some phones go on asking for pictures nobody sees) */
      if (W.Telegram?.WebApp?.isActive === false && now - put < AWAY_MS) { moves = false; last = now; return; }
      put = now;
      const dt = last < 0 ? 16 : now - last; last = now; gap += (Math.min(50, dt) - gap) * 0.1;
      if (gap < 9.5 && !skipped) { skipped = true; return; } // a screen of 120 pictures a second and more is drawn every second one
      skipped = false;
      try { if (moves) match.noteFrameTime?.(now); if (now >= stillUntil) { moves = false; drawn++; draw(now); moves = !R.Board || up('board') && ill.board?.at !== drawn; if (moves) tally(now); } } catch (error) { fault('screen', error, counts); }
    }
    /* What drew the board, for the match's frame report: its pictures, those the match renderer drew, how long it stood
       before the first of these (ms), and the pictures a second it was given for most of them */
    const drew = { all: 0, gpu: 0, wait: -1, from: 0 }, paces = new Map();
    function tally(now) {
      if (!drew.all++) drew.from = now;
      if (ask('board', (b) => !!b.surface, false)) { drew.gpu++; if (drew.wait < 0) drew.wait = now - drew.from; }
      if (drew.all % 30 === 0) { const fps = Math.round(1000 / gap / (gap < 9.5 ? 2 : 1)); paces.set(fps, (paces.get(fps) || 0) + 1); }
    }
    /* The versus card opens over the board's third picture as it stands: the phone draws one of the two at a time (RideMatch.openVersus) */
    let stillUntil = 0;
    const still = (ms) => { stillUntil = ms > 0 ? performance.now() + ms : 0; };
    /* A new player's first board can stand before a slow phone's graphics have taken its pictures. Until it has its ground
       and its rides the arena's painting covers it: no names, no hand and no pointing finger over a dark park. */
    let cover = early && early.face || null, covered = 0;
    if (cover) { early.face = null; cover.className = 'rd-cover'; cover.alt = ''; box.append(cover); }
    function uncover(now) {
      const first = !covered; if (first) covered = now;
      if (!ask('board', (b) => b.dressed, true) && now - covered < COVER_MS) return;
      const e = cover; cover = null;
      if (first) e.remove(); else { e.setAttribute('data-gone', ''); W.setTimeout(() => e.remove(), 300); }
    }
    /* what stands beside the board never keeps it from its picture */
    const aside = (name, run, or) => { try { return run(); } catch (error) { fault(name, error, counts); return or; } };
    function draw(now) {
      const view = model.frame(now); if (!view.m) return;
      heal(now); layout();
      aside('hand', () => hand.frame(view));
      for (const x of view.refused) if (!x.silent) refuse(x.stage, x, x.card);
      for (const e of view.log) { ask('fx', (x) => x.take(e, view)); ask('sound', (x) => x.take && x.take(e, view)); ask('lesson', (x) => x.take && x.take(e, view)); told(e, view); }
      const h = hand.held; view.held = h ? { card: h.card, stage: h.stage, target: h.target, how: h.how, f: h.f, fates: h.f || h.stage < 0 ? [0, 1, 2].map((l) => { const f = l === h.stage ? h.f : hand.over(l); return f && f.ok ? f.fate : null; }) : [null, null, null] } : null;
      const list = aside('marks', () => marks(view, now), []); view.marks = list;
      ask('board', (b) => b.frame(view, now)); ask('fx', (x) => x.frame(now, view)); ask('board', (b) => b.present && b.present()); if (cover) uncover(now); if (stands && ask('board', (b) => b.dressed, false)) { stands(); stands = null; } ask('sound', (x) => x.frame && x.frame(view)); ask('lesson', (x) => x.frame && x.frame(now, view));
      aside('words', () => { hud(view); readLook(now); if (view.renamed) renameRivals(view.renamed); readLanes(now); });
      if (no.until <= now && box.dataset.ridesRefuse) delete box.dataset.ridesRefuse;
      if (view.m.win !== null) { if (!over) finish(view.m); } else if (over && !ended) reopen();
    }
    /* the win this phone has seen coming did not come: a card of the rival, played in time, has only now arrived. The match goes on */
    function reopen() { over = false; endKind = ''; hand.rest(false); box.removeAttribute('data-over'); lookDirty = true; seen.sec = -1; }
    function finish(m) { over = true; hand.rest(true); box.setAttribute('data-over', ''); endKind = m.win === me ? 'win' : m.win === foe ? 'lose' : 'tie'; ask('board', (b) => b.marks(null)); marked = ''; }

    /* ---- the server's words, from the page ---- */
    const heard = new Set(); let high = 0;
    const note = (seq) => { heard.add(seq); while (heard.has(high + 1)) heard.delete(++high); };
    function update(mapped) {
      const snap = mapped.raw; if (gone || !snap || !snap.rides) return;
      raw = snap;
      const own = snap.self || {}, origin = snap.energy_origin && snap.energy_origin.energy != null ? snap.energy_origin : null, seq = Number(snap.last_event_sequence) || 0;
      const events = (mapped.events || []).filter((e) => Number.isSafeInteger(e.sequence)).sort((a, b) => a.sequence - b.sequence);
      if (!model.match) high = Math.max(high, seq);
      for (const e of events) {
        if (e.sequence > high) note(e.sequence);
        if (String(e.type || e.kind).toLowerCase().replace(/_/g, '') === 'cardplayed' && e.card_id) model.event({ seq: e.sequence, t: Number(e.time_ms) || 0, side: sideOf(e.seat), card: e.card_id, stage: Number(e.stage_id) || 0, target: Number(e.instance_id) || 0, level: e.level || 1 });
      }
      const levels = {}; (snap.viewer_permutation || []).forEach((n, i) => { levels[n] = Number((snap.viewer_levels || [])[i]) || 1; });
      model.take({
        rides: snap.rides, seq, heard: high >= seq, final: !!snap.is_final, at: origin ? Number(origin.time_ms) || 0 : 0,
        own: { energy: origin ? origin.energy : own.energy || 0, units: (origin ? origin.units : own.energy_units_remainder) || 0, hand: own.hand || [], queue: [own.next_preview, own.next_after_preview].filter((n) => n != null), levels },
      });
      if (high < seq) { high = seq; for (const s of [...heard]) if (s <= seq) heard.delete(s); }
      box.toggleAttribute('data-held', !!mapped.coach && mapped.coach.held === true);
    }

    /* The last ride falls, then the game's own result comes over the board. */
    function end() {
      ended = true; const m = model.match, kind = m && m.win !== null ? (m.win === me ? 'win' : m.win === foe ? 'lose' : 'tie') : endKind || 'tie';
      if (m && m.win !== null && !over) finish(m);
      if (R.Replay) R.Replay.keep(summary.match_id, model.record(), arenaOf(), popcornLevels);
      ask('sound', (s) => s.end && s.end(kind, raw, m)); try { globalThis.HypeRivalsAudio?.preloadGroup?.('rewards'); } catch (_) { /* the result sounds when it can */ }
      const falls = m && (m.why !== 'limit' && m.why !== 'time' || !!m.log && m.log.some((e) => e.k === 'close' && (m.t - e.t) * TICK < END_MS - END_TIME_MS)); // (a tent that fell in the bell's own second falls to its end)
      /* names, score and clock go just before the result comes: it takes every id from the board it leaves standing
         (rivals.js, takeResultBoard), and they are dressed by theirs. A sideways board goes whole, its frame turns back. */
      const ms = falls ? END_MS : END_TIME_MS; W.setTimeout(() => box.setAttribute('data-out', ''), ms - OUT_MS);
      return new Promise((done) => W.setTimeout(done, ms));
    }
    function unmount(keep) {
      if (gone) return; gone = true; if (stands) stands(); W.cancelAnimationFrame(frameId); watcher && watcher.disconnect(); W.removeEventListener('resize', turn); D.documentElement.removeAttribute('data-rides-wide'); hand.dispose(); if (shown === screen) shown = null;
      root.removeAttribute('data-rides'); delete root.ridesView; delete root.ridesSpot;
      const rest = () => { for (const name of ['lesson', 'fx', 'board']) letGo(name); model.dispose(); try { art && art.stop && art.stop(); } catch (_) { /* nothing was loading */ } if (early && early === mine) { drop(early); early = null; } }; // (the next match may have asked for its own pictures by now)
      letGo('sound');
      if (keep) {
        // A busy frame can delay the fade past the result handoff. Finish it before the board loses its HUD ids.
        box.setAttribute('data-out', '');
        for (const node of [q('.rd-hud'), stripEl, layer]) node.style.transition = 'none';
        if (box.dataset.way === 'side') box.style.transition = 'none';
        W.setTimeout(rest, KEEP_MS);
      } else rest();
    }

    const screen = {
      root, me, layer, words, strip, hand, model, opening,
      /* each side's first fighter: when it stood on the board, and when with its own pictures (rivals.js, ClientJourney) */
      get firsts() { return ask('board', (b) => b.firsts, null); },
      /* a hand card's box in CSS px of the screen, by its public number */
      card(id) { const c = q('#m-hand [data-card-id="' + Number(id) + '"]'), r = box.getBoundingClientRect(), b = c && c.getBoundingClientRect(); return b ? { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height } : null; },
      drew: () => ({ ...drew, pace: [...paces].sort((a, b) => b[1] - a[1])[0]?.[0] || 0 }),
      light: (id) => hand.light(id), spot, say, still, update, end, unmount,
    };
    if (R.Lesson) make('lesson', () => R.Lesson.create({
      screen, sound: pieces.sound, model, me, coach: () => match.m && match.m.coach || null, ranked: match.rookieMatchNumber(),
      paused: () => !!(match.m && (match.m.serverPause || match.m.serverDown)), controls: { skip: app.playedBeforeControl, voice: app.coachVoiceToggleHtml },
    }));
    if (pieces.lesson) box.dataset.lesson = pieces.lesson.guided ? 'first' : 'hints'; // in the first match his line has a place of its own, so the board never moves under a sentence; a hint stands over the name and the clock
    const watcher = W.ResizeObserver ? new W.ResizeObserver(() => layout()) : null; if (watcher) { watcher.observe(box); watcher.observe(room); }
    root.ridesView = () => { const m = model.match; return m ? { tick: m.t, sum: K.sum(m), energy: model.energy, hand: model.hand, me, drift: model.count.drift, count: { ...model.count }, win: m.win, chosen: hand.chosen, aim: hand.held && hand.held.target || 0, lock: hand.held?.f?.lock || 0, waiting: hand.waiting, look: hand.look, slots: hand.slots } : null; };
    /* where something stands, in px of the window: 'stage', l | 'ride', side, l | 'fighter', id */
    root.ridesSpot = (kind, x, y) => { const p = spot(kind, x, y), r = boxes && boxes.r; return p && r ? { x: r.left + p.x, y: r.top + p.y, w: p.w, h: p.h } : null; };
    W.addEventListener('resize', turn); turn();
    shown = screen; layout(true);
    if (!pieces.lesson || !pieces.lesson.guided) say(need === 1 ? L('rivals.ui.opening_win_one_stage') : T('goal')); // (the first match says it a step at a time)
    frameId = W.requestAnimationFrame(picture);
    return screen;
  }
  return { mount, ready, admit, seek, unseek, ahead, releaseAhead, settle, view: () => (shown ? shown.root.ridesView() : null), get shown() { return shown; } };
})();

/* ---- lesson.js ---- */
/* The first minutes of a player: the lesson of the first match, and the few hints of the three matches after it.

   THE LESSON is played by the server (RivalsRidesFirstShow): its beats, its held moments, its rival and what the
   learner may play. This file says what the beat asks for in one short sentence of Coach Bravo, shows the move with a
   glove that carries the card, and lights the stage it is about. Every sentence stands only while it is true on the
   board: it goes the moment the card is dropped, not when the server has answered.

   THE HINTS are for somebody who does not do it yet: a ride that is hit with nobody in front, fighters dropped where
   they fall, a Trick never used, a hand that is not played. Whoever plays well never sees one. At most three in the
   first match, two in the second, one in the third; what was done once is not said again on this device.

   create({ screen, board, sound, model, me, coach, ranked }) answers, or null when there is nothing to teach:
     take(e, view)              what the match tells
     frame(now, view)           once a picture
     marks()                    the lights on the board while no card is held (R.Board.marks)
     allows(card, stage)        what the learner may play now; the server says the same
     why(card, stage)           a sentence for a card it does not take there: the stage it goes to, the kind of card that is
                                asked for, or to wait. '' where it does
     denied(card, stage)        such a card was dropped, tapped or sent there: Coach Bravo says why, each time
     played(card, stage, wait, f)   a card was dropped; f is its forecast
     speaks(e)                  true when this file has a better line for that event than the match's own
     layout() dispose()
   coach() is the server's word on the lesson as it is now (coach_overlay), or null. ranked: how many ranked matches are
   behind this player, 0 to 2, or -1 for everybody else.
   opening(cards) is the first moment of the lesson, drawn before the server has answered (Match.firstShowPreliveModel). */
R.Lesson = (function () {
  'use strict';
  const { app } = R, K = R.Core;
  const LEFT = 0, MIDDLE = 1, RIGHT = 2;
  const BROKE_MS = 3400;     // "You broke it!" stands this long
  const RIDE_MS = 3200;      // and "Nobody in front?" this long
  const SHOW_MS = 450;       // a sentence is seen before the glove moves
  const MORE_MS = 2600;      // "Send one more": the glove helps whoever has not done it by then
  const ANSWER_MS = 4000;    // a dropped card the server never answered: the beat asks again
  const WHY_MS = 2600;       // why a card can't go there stands this long, then what is asked for is back
  const TENT_MS = 2800;      // "Your tent throws paint too!" stands this long, unless something is asked for before
  const PUT = ['put_left', 'put_middle', 'put_right'];
  const T = (id, params) => app.L('rivals.rides.first.' + id, params);
  const UNSPOKEN = /^(tap|tent)/; // no recording has them: a screen reader is told, Coach Bravo's voice stays still

  /* A white glove. Its finger tip is at 22, 5. */
  const GLOVE = '<svg class="rd-show-hand" viewBox="0 0 64 78" aria-hidden="true" focusable="false"><path fill="#4d93ff" d="M20 65h31a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4z"/>'
    + '<path fill="#fff" d="M22 2a6.600 6.600 0 0 0-6.600 6.600V38l-3-4.200c-2-2.900-5.700-3.600-8.300-1.700-2.500 1.900-2.900 5.400-1 8.100l12 17.600C18.600 62.600 23.600 66 30 66h9c12.700 0 21-7.600 21-20.500V34.600a5.400 5.400 0 0 0-10.700-.8 5.600 5.600 0 0 0-10.900-2.500 5.800 5.800 0 0 0-9.800-1.300V8.600A6.600 6.600 0 0 0 22 2z"/>'
    + '<path fill="none" stroke="#c6d3ee" stroke-width="2.200" stroke-linecap="round" d="M28.600 30v11M38.900 32v9.500M49.400 34.500v8"/></svg>';

  /* ---- the glove that shows a drop: it takes the card out of the hand, carries it and lets go; with a card already
     chosen it taps the stage. Plain numbers in the keyframes, and only transform and opacity. ---- */
  function glove(screen) {
    const el = R.Hand.made('<div class="rd-show" aria-hidden="true" hidden><div class="rd-show-card"></div>' + GLOVE + '</div>'), card = el.firstChild, hand = el.lastChild;
    screen.layer.appendChild(el);
    let key = '', runs = [];
    const stop = () => { for (const run of runs) run.cancel(); runs = []; };
    const play = (node, frames, duration) => { if (node.animate) runs.push(node.animate(frames, { duration, iterations: Infinity })); };
    return {
      /* q: { id: what it is about, face: the card's html, size, from: { x, y }, to: { x, y }, tap } */
      show(q) {
        const next = [q.id, q.tap, q.size, q.from.x, q.from.y, q.to.x, q.to.y].map((x) => (typeof x === 'number' ? Math.round(x) : x)).join('|');
        if (next === key) return;
        key = next; stop(); el.hidden = false;
        if (card.dataset.id !== q.id) { card.dataset.id = q.id; card.innerHTML = q.face; }
        card.style.width = card.style.height = q.size + 'px'; card.hidden = !!q.tap;
        const at = (p) => 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)', there = at(q.to), here = at(q.from);
        el.style.transform = there;
        const up = 'scale(1.16)', down = 'scale(.93)', big = 'translate(-50%,-50%)', small = big + ' scale(.72)';
        if (q.tap) { play(hand, [{ transform: up, offset: 0 }, { transform: up, offset: 0.3 }, { transform: down, offset: 0.48 }, { transform: down, offset: 0.6 }, { transform: up, offset: 0.8 }, { transform: up, offset: 1 }], 1200); return; }
        const ms = 2300;
        play(el, [{ transform: here, opacity: 0, offset: 0 }, { transform: here, opacity: 1, offset: 0.08 }, { transform: here, opacity: 1, offset: 0.2, easing: 'cubic-bezier(.45,.05,.3,1)' }, { transform: there, opacity: 1, offset: 0.62 }, { transform: there, opacity: 1, offset: 0.86 }, { transform: there, opacity: 0, offset: 0.94 }, { transform: there, opacity: 0, offset: 1 }], ms);
        play(hand, [{ transform: up, offset: 0 }, { transform: up, offset: 0.09 }, { transform: down, offset: 0.17 }, { transform: down, offset: 0.68 }, { transform: up, offset: 0.78 }, { transform: up, offset: 1 }], ms);
        play(card, [{ transform: big, opacity: 0, offset: 0 }, { transform: big, opacity: 0, offset: 0.15 }, { transform: big, opacity: 0.96, offset: 0.2 }, { transform: big, opacity: 0.96, offset: 0.7 }, { transform: small, opacity: 0, offset: 0.8 }, { transform: small, opacity: 0, offset: 1 }], ms);
      },
      hide() { if (!key) return; key = ''; stop(); el.hidden = true; },
      dispose() { stop(); el.remove(); },
    };
  }

  /* ---- what both share: the line, the voice, the glove from a card to a stage ---- */
  function teacher({ screen, sound, model, me }) {
    const show = glove(screen), said = new Set(), foe = 1 - me;
    let line = '', drawn = 0, lit = 0;
    const by = (n) => K.numbered(model.cards, n);
    const write = (id) => { const next = id || ''; if (next === line) return false; line = next; screen.strip(id ? face() + '<span>' + app.esc(T(id)) + '</span>' : null, 'lesson'); return true; };
    /* his face beside the name is in already, so it stands with the sentence from its first picture */
    const src = app.coachFace ? app.coachFace() : '', face = () => (src ? '<span class="rd-coach"><img alt="" decoding="sync" src="' + src + '"></span>' : '');
    return {
      by, foe, get line() { return line; },
      /* the sentence: written once, spoken once a match, and told to a screen reader, with the stage the glove points at */
      say(id, l) {
        if (!write(id) || !id || said.has(id)) return;
        said.add(id); screen.say(T(id) + (l === undefined || /^tap/.test(id) ? '' : ' ' + T(PUT[l])));
        const next = line;
        if (!UNSPOKEN.test(id) && sound && sound.say) try { sound.say(id, () => line === next); } catch (_) { /* a voice is no reason to stop */ }
      },
      /* an answer to what was just tried: no recording has it, a screen reader is told each time (denied) */
      answer: (id) => write(id),
      light(n) { if (lit !== n) { lit = n; screen.light(n); } },
      /* the glove from hand card n to stage l; a Trick goes to the fighter it would hit */
      point(n, l) {
        const c = n && by(n), box = c && screen.card(n), m = model.match; if (!box || !m) { show.hide(); return; }
        const u = c.trick ? m.army[foe][l][0] : null, spot = (u && screen.spot('fighter', u.id)) || (c.trick ? screen.spot('half', foe, l) : screen.spot('place', me, l)) || screen.spot('stage', l);
        if (!spot) { show.hide(); return; }
        const tap = screen.hand.chosen === n;
        show.show({ id: n + ':' + l + ':' + drawn, tap, face: R.Hand.face(c, m.p[me].lv[c.id] || 1), size: box.w * 0.92, from: { x: box.x + box.w / 2, y: box.y + box.h / 2 }, to: { x: spot.x + spot.w / 2, y: spot.y + spot.h * (u ? 0.45 : 0.55) } });
      },
      hide: () => show.hide(), layout() { drawn++; },
      dispose() { show.dispose(); screen.strip(null); screen.light(0); if (sound && sound.quiet) try { sound.quiet(); } catch (_) { /* silent already */ } },
      /* the hand's fighters that can be paid now, the dearest first (whoever paints only the tent stops nobody) */
      payable() { const e = model.energy + 1e-6; return model.hand.filter((n) => n && !by(n).trick && !by(n).raid && by(n).cost <= e).sort((a, b) => by(b).cost - by(a).cost); },
    };
  }

  /* ---- THE LESSON ---- */
  function guided(o) {
    const { screen, model, me, coach } = o, t = teacher(o), foe = 1 - me;
    let word = null, beat = '', since = 0, done = '', doneAt = 0, hitAt = 0, brokeAt = 0, rideAt = 0, tieAt = 0, tentAt = 0, second = false, asks = null, dims = null;
    const played = () => done === beatKey();
    const beatKey = () => (word ? word.beat + ':' + (word.held === true) : '');
    const asked = () => !!word && (word.held === true || word.suggested_stage_id != null);
    function allows(n, l) {
      const c = coach() || word, m = model.match; if (!c || !c.beat || !m) return true;
      if (c.held === true && done === c.beat + ':true') return false; // one card answers a held moment
      const fighter = !t.by(n).trick, stops = fighter && !t.by(n).raid, hits = !fighter && !t.by(n).friends && !t.by(n).own, now = c.held === true || c.suggested_stage_id != null;
      switch (c.beat) {
        case 'm1': case 'm2': return fighter && l === MIDDLE;
        case 'm5': case 'm7': return !m.open[LEFT] || now && stops && l === LEFT;
        case 'm6': return !m.open[RIGHT] || (now ? hits && l === RIGHT : fighter && l === LEFT);
        default: return true;
      }
    }
    /* why card n can't go there now: read off allows() alone, so the two never disagree */
    let no = '', noAt = 0;
    function reason(n, l) {
      const m = model.match; if (!m || m.win !== null || allows(n, l)) return '';
      const b = (coach() || word).beat, takes = (x) => [LEFT, MIDDLE, RIGHT].find((k) => m.open[k] && allows(x, k)), at = takes(n);
      if (at !== undefined) return PUT[at];
      // A tent painter cannot defend, and Popcorn cannot answer the Trick lesson. Name the kind that can play.
      if (asked() || b === 'm1' || b === 'm2') {
        const legal = model.hand.find((x) => x && takes(x) !== undefined);
        if (legal) return t.by(legal).trick ? 'trick_now' : 'fighter_now';
      }
      return 'wait';
    }
    /* what this moment is about: { id, card, stage, wait } or null */
    function lesson(now, m) {
      if (m.win !== null) return m.win === me ? { id: 'done' } : null;
      const b = word.beat, held = word.held === true && !played(), named = Number(word.suggested_card_id) || 0, own = named && model.hand.includes(named) ? named : 0;
      // A first drop can still be on its way after the live lesson replaced the opening board.
      if (held && b === 'm1') return m.pend.some(p => p.s === me && p.draw) ? null : { id: 'drag', card: own || t.payable()[0] || 0, stage: MIDDLE };
      if (held && b === 'm5' && m.open[LEFT]) return { id: 'stop', card: own || t.payable()[0] || 0, stage: LEFT };
      if (held && b === 'm6' && m.open[RIGHT]) return { id: 'trick', card: own, stage: RIGHT };
      if (held && b === 'm7' && m.open[LEFT]) return { id: 'win', card: own || t.payable()[0] || 0, stage: LEFT };
      if (brokeAt && now - brokeAt < BROKE_MS) return { id: 'broke' };
      if (b === 'm2' && hitAt && !second && m.open[MIDDLE]) { const n = t.payable()[0]; return n ? { id: 'more', card: n, stage: MIDDLE, wait: MORE_MS } : null; }
      if (b === 'm8') {
        if (tieAt && m.score[me] === 1 && m.score[foe] === 1 && now - tieAt < 5200) return { id: 'tie' };
        if (rideAt && now - rideAt < RIDE_MS) return { id: 'ride' };
      }
      if (tentAt && now - tentAt < TENT_MS) return { id: 'tent' };
      return null;
    }
    let ways = o.controls && screen.root.querySelector('#m-rivalchip');
    if (ways) { ways.insertAdjacentHTML('beforeend', '<span class="rd-ways">' + o.controls.skip() + o.controls.voice() + '</span>'); screen.root.setAttribute('data-fs-skip', 'true'); }
    let voiceOn = null;
    return {
      guided: true, allows,
      why: (n, l) => { const id = reason(n, l); return id ? T(id) : ''; },
      denied(n, l) { no = reason(n, l); noAt = o.now(); if (no) screen.say(T(no)); },
      frame(now, view) {
        const live = coach(); if (live && live.beat) word = live;
        const m = view.m; if (!word || !m) return;
        if (ways && m.win !== null) { ways.querySelector('.rd-ways').remove(); ways = null; screen.root.removeAttribute('data-fs-skip'); } // won: nothing is left to skip
        if (word.beat !== beat) { beat = word.beat; since = now; }
        if (done && (beatKey() !== done || now - doneAt > ANSWER_MS && !word.prelive || view.refused.length)) done = '';
        const held = screen.hand.held, l = lesson(now, m), tap = l && (l.id === 'drag' || l.id === 'more') && screen.hand.chosen && !screen.hand.down && allows(screen.hand.chosen, l.stage); // (a finger that is still on the card may go on to drag it)
        asks = l && l.stage !== undefined ? l : null;
        if (asks && brokeAt) brokeAt = -BROKE_MS; // the next thing to do has been asked: a quick answer never brings the old sentence back
        dims = m.win === null && !asks && (beat === 'm1' || beat === 'm2') ? [{ k: 'stage', l: LEFT, on: 'no' }, { k: 'stage', l: RIGHT, on: 'no' }].filter((x) => m.open[x.l]) : null;
        if (no && (now - noAt > WHY_MS || m.win !== null || done)) no = '';
        const was = t.line; if (no) t.answer(no); else t.say(l ? (tap ? 'tap_middle' : l.id) : null, l ? l.stage : undefined); if (t.line !== was) since = now;
        const showing = asks && asks.card && !(held && held.how !== 'tap') && now - since > (l.wait || SHOW_MS);
        t.light(showing ? asks.card : 0);
        if (showing) t.point(screen.hand.chosen && allows(screen.hand.chosen, asks.stage) ? screen.hand.chosen : asks.card, asks.stage); else t.hide();
        if (ways) { const on = app.Store.get().settings.coachVoice !== false; if (on !== voiceOn) { voiceOn = on; ways.querySelector('.coach-voice-toggle')?.setAttribute('aria-pressed', String(on)); } }
      },
      marks() {
        if (!asks) return dims;
        const m = model.match;
        return [0, 1, 2].filter((l) => m.open[l]).map((l) => ({ k: 'stage', l, on: l === asks.stage ? 'here' : 'no' }));
      },
      take(e) {
        const now = o.now();
        if (e.k === 'swing' && e.s === me && e.ride) { if (!hitAt) hitAt = now; else if (word && word.beat === 'm8' && !rideAt) rideAt = now; }
        else if (e.k === 'close' && (e.w === me || e.w === 2) && !brokeAt) brokeAt = now;
        else if (e.k === 'close' && e.w === foe) tieAt = now;
        /* The learner has put a fighter in front of the first attacker and nothing is asked for: now the own tent's throw at it is seen, and told once. */
        else if (e.k === 'tent' && e.s === me && !tentAt && word && word.beat === 'm6' && !asked()) tentAt = now;
      },
      played() { if (word) { done = beatKey(); doneAt = o.now(); if (word.beat === 'm2') second = true; } },
      speaks: (e) => e.k === 'close' && (e.w === me || e.w === 2),
      layout: () => t.layout(),
      dispose() { t.dispose(); screen.root.removeAttribute('data-fs-skip'); },
    };
  }

  /* ---- THE HINTS ---- */
  const KEEP = 'rr_rides_learned', MOST = [3, 2, 1];
  const LOOK_MS = 400, REST_MS = 9000, WAIT_MS = 1100, AFTER_MS = 2000, STAY = { drag: 14000, stop: 9000, win: 9000, trick: 8000 };
  const read = () => { try { const list = JSON.parse(localStorage.getItem(KEEP) || '[]'); return new Set(Array.isArray(list) ? list : []); } catch (_) { return new Set(); } };
  const keep = (set) => { try { localStorage.setItem(KEEP, JSON.stringify([...set])); } catch (_) { /* a hint may come again */ } };
  function hints(o) {
    const { screen, model, me, ranked } = o, t = teacher(o), foe = 1 - me, learned = read(), had = new Set(), bare = [0, 0, 0];
    let on = null, past = null, left = MOST[ranked] || 1, rest = 0, looked = 0, due = '', dueAt = 0, lastPlay = 0, falls = 0, tricks = 0, light = null;
    const fate = (m, n, l) => { const f = R.Aim.look(m, me, t.by(n), l, 0); return f.ok ? f.fate : null; };
    const free = (m, l) => m.open[l] && !m.army[me][l].length && !m.booked[me][l];
    /* The tent does it alone: with nobody played, a copy of the match sees it knock out every rival there and lose no more than a tenth of a tent's health.
       (RivalsRidesMatchNotes, Alone, asks the same before its tip after the match.) */
    const alone = (m, l) => {
      const h = m.copy(), end = m.t + 300; h.log = null;
      while (h.win === null && h.open[l] && h.t < end) {
        h.tick(Math.min(Math.max(h.t + 1, h.next), end));
        if (!h.army[foe][l].length && !h.pend.some((q) => q.s === foe && q.l === l && !q.c.trick)) return (m.hp[me][l] - h.hp[me][l]) * 10 <= m.max[me];
      }
      return false;
    };
    /* The clock says that Energy comes faster, or that overtime has begun: Coach's box stands over it, so it makes room. */
    const turns = (m) => [...K.RULES.eSteps.map((step) => step[0]), K.RULES.reg].some((at) => m.t > at - 10 && m.t < at + 40);
    const FIND = {
      /* the ride is hit, nobody stands in front, the tent will not do it alone, and a fighter that would hold is in the hand. (Once said it stays said,
         although the tent goes on throwing: who is on the way there with a fighter does right.) */
      stop(m) {
        const l = [0, 1, 2].filter((k) => bare[k] >= 2 && free(m, k) && m.army[foe][k].some((u) => !u.c.raid) && (on && on.id === 'stop' && on.stage === k || !alone(m, k))).sort((a, b) => m.hp[me][a] - m.hp[me][b])[0]; if (l === undefined) return null;
        const foes = m.army[foe][l].length; // (an even fight is won or lost by the tick it begins on: once said, it stays said, until one more rival is there)
        if (on && on.id === 'stop' && on.stage === l && model.hand.includes(on.card) && foes <= on.foes) { on.foes = foes; return on; }
        const n = t.payable().find((x) => { const f = fate(m, x, l); return f && f.k !== 'falls'; }); return n ? { id: 'stop', card: n, stage: l, foes } : null;
      },
      /* two fighters fell where the stage had said so: the next one held is shown a stage where it wins */
      win(m) {
        const h = screen.hand.held; if (falls < 2 || !h || t.by(h.card).trick) return null;
        const l = [0, 1, 2].find((k) => { const f = m.open[k] && m.army[foe][k].length ? screen.hand.over(k) : null; return f && f.ok && f.fate && f.fate.k === 'wins'; });
        return l === undefined ? null : { id: 'win', stage: l };
      },
      /* half a minute without a Trick, and one in the hand would hit somebody where a friend is fighting */
      trick(m) {
        if (tricks || m.t < 300 || m.t - lastPlay < 20) return null;
        for (const n of model.hand) {
          const c = n && t.by(n); if (!c || !c.trick || c.own || c.friends || c.crowd || !c.target || c.target === 'pull' || c.cost > model.energy) continue;
          const l = [0, 1, 2].find((k) => m.open[k] && m.army[me][k].length && m.army[foe][k].length); if (l !== undefined) return { id: 'trick', card: n, stage: l };
        }
        return null;
      },
      /* Energy waits and nothing is played */
      drag(m) {
        const n = t.payable(); if (!n.length || model.energy < (lastPlay ? 8 : 5) || m.t - lastPlay < 70) return null;
        for (const l of [1, 0, 2]) if (m.open[l] && m.army[foe][l].length) { const x = n.find((k) => { const f = fate(m, k, l); return f && f.k === 'wins'; }); if (x) return { id: 'drag', card: x, stage: l }; }
        const l = [1, 0, 2].find((k) => m.open[k]); return l === undefined ? null : { id: 'drag', card: n[0], stage: l };
      },
    };
    function end(now, knows) { if (knows) { learned.add(on.id); keep(learned); past = null; } else past = { ...on, at: now }; on = null; rest = now + REST_MS; t.say(null); t.light(0); t.hide(); light = null; }
    function begin(now, h) { on = { ...h, at: now }; had.add(h.id); left--; }
    return {
      frame(now, view) {
        const m = view.m; if (!m) return;
        if (m.win !== null || o.paused()) { if (on) end(now); return; }
        if (turns(m)) { if (on) { had.delete(on.id); left++; end(now); rest = 0; } return; } // it was cut short: it may come again
        if (now - looked > LOOK_MS) {
          looked = now;
          if (on) { const h = FIND[on.id](m); if (now - on.at > STAY[on.id]) end(now); else if (h) { if (on.id === 'win' || !model.hand.includes(on.card) || !m.open[on.stage] || on.id === 'stop' && h !== on && h.stage === on.stage) Object.assign(on, h); } else if (now - on.at > 1800) end(now); }
          if (!on && left > 0 && now > rest) {
            const h = ['stop', 'win', 'trick', 'drag'].filter((id) => !learned.has(id) && !had.has(id)).reduce((found, id) => found || FIND[id](m), null), id = h ? h.id : '';
            if (!id || !due) dueAt = now; due = id; // (it counts from the first thing to say: in an even fight two of them take turns)
            if (h && (id === 'win' || now - dueAt >= WAIT_MS)) begin(now, h); // who is about to do it is not told to
          }
        }
        const held = screen.hand.held;
        if (past && held && held.card === past.card) past.at = now;
        if (!on) return;
        t.say(on.id === 'drag' && screen.hand.chosen && !screen.hand.down ? 'tap' : on.id, on.id === 'win' ? undefined : on.stage);
        light = held && on.id !== 'win' ? null : [{ k: 'stage', l: on.stage, on: 'here' }];
        t.light(held ? 0 : on.card || 0);
        if (on.card && !(held && held.how !== 'tap')) t.point(on.card, on.stage); else t.hide();
      },
      marks: () => light,
      take(e) {
        if (e.k === 'swing' && e.s === foe && e.ride) bare[e.l]++;
        else if (e.k === 'in' && e.s === me) bare[e.l] = 0;
      },
      played(n, l, wait, f) {
        const m = model.match, c = t.by(n), now = o.now(); lastPlay = m ? m.t : 0;
        if (c.trick) tricks++; else if (f && f.fate && f.fate.k === 'falls') falls++;
        const does = (h) => h.id === 'drag' && !c.trick || h.id === 'trick' && c.trick || h.id === 'stop' && !c.trick && l === h.stage || h.id === 'win' && f && f.fate && f.fate.k === 'wins';
        if (on) { if (does(on)) end(now, true); }
        /* the board had just made the hint wrong (a friend fell) while its card was on the way to the stage: whoever plays that card does what it said */
        else if (past && past.card === n && now - past.at < AFTER_MS && does(past)) { learned.add(past.id); keep(learned); past = null; }
      },
      layout: () => t.layout(), dispose: () => t.dispose(),
    };
  }

  function create(o) {
    const W = o.screen.root.ownerDocument.defaultView, all = { paused: () => false, ...o, now: () => W.performance.now() };
    if (o.coach && o.coach()) return guided(all);
    return o.ranked >= 0 && o.ranked < MOST.length ? hints(all) : null;
  }
  /* ---- the lesson's first moment, as the server deals it (RivalsRidesFirstShow: PlayerOrder, RivalOrder, RideHealth;
     rides-first-show holds the two together) ---- */
  const DEAL = ['bruno_the_bear', 'confetti_kid', 'beach_ball_crew', 'balloon_vendor', 'spotlight_flick', 'sir_slothington', 'rocket_rabbit', 'popcorn_blast'];
  const RIVAL_DEAL = ['rocket_rabbit', 'squeaky_mouse', 'ferret_duo', 'balloon_vendor', 'beach_ball_crew', 'bruno_the_bear', 'confetti_kid', 'sir_slothington'];
  /* with cards that have jobs the Rabbit paints the tent past everybody, so somebody comes who can be stopped (RivalsRidesFirstShow.Pigeons) */
  const rivalDeal = () => (R.version() === 2 ? RIVAL_DEAL.map((id) => (id === 'rocket_rabbit' ? 'pretzel_pigeons' : id)) : RIVAL_DEAL);
  const RIDE = 5600, HAND = 4;
  const numbers = (ids) => { const C = K.compile(R.cardsOf(R.version())); return ids.map((id) => C[id].n); };
  /* Shared cards need both sheets: the learner sees their backs, the rival shows their faces. */
  const cast = () => ({ cards: DEAL, more: rivalDeal() });
  function opening() {
    const deal = (order) => ({ order, deck: order, level: 1 }), m = new K.Match(K.compile(R.cardsOf(R.version())), K.RULES, deal(DEAL), deal(rivalDeal())), own = numbers(DEAL);
    m.max = [RIDE, RIDE]; m.hp = [[RIDE, RIDE, RIDE], [RIDE, RIDE, RIDE]];
    return {
      match_rules: 'rides', rides: K.save(m), crowd_milli_hype: RIDE, viewer_permutation: own, viewer_levels: own.map(() => 1),
      self: { seat: 'blue', energy: Math.floor(m.energy(0)), energy_units_remainder: 0, hand: own.slice(0, HAND), next_preview: own[HAND], next_after_preview: own[HAND + 1], ovations: 0, pending_draws: [] },
      coach_overlay: { staging: 'rides_first_show_v1', beat: 'm1', held: true, prelive: true, prompt_key: 'rivals.rides.first.drag', suggested_card_id: own[0], suggested_stage_id: MIDDLE },
    };
  }
  return { create, cast, opening };
})();

/* ---- meta.js ---- */
/* What a ride match player reads of a card outside the match: its health, its hits, what it does in one sentence, and
   what the next level adds. Every number is the resolver's own whole number for that level, divided by 7 and rounded
   as the board shows it (R.Core.SHOW), so a card never says something else than the match does; the suite rides-meta
   holds them against the engine at levels 1, 9 and 15 for all 52 cards.
   A sentence is one whole text with numbers in it, never two halves, so it can be said in every language. The names of
   the texts stand here as plain L() calls, which is what the localization census counts. */
R.Meta = (() => {
  'use strict';
  const { L, LR, esc, fmt, intlNumber, ltrNumbers, svg } = R.app;
  const SHOW = 7, MICRO = 1e6, MAX = 15;
  const packs = {};
  const rows = () => { const v = R.version(); return packs[v] || (packs[v] = Object.assign(Object.create(null), Object.fromEntries(R.cardsOf(v).map(row => [row.id, row])))); };

  const levelOf = level => Math.max(1, Math.min(MAX, Math.trunc(Number(level) || 1)));
  /* The strength of a level in quarters: 280 at level 1, 16 more each level (the rules' own step). */
  const quarters = level => 4 * (R.Core.HP + R.Core.RULES.lvStep * (levelOf(level) - 1));
  /* The engine's whole number of an authored value at a level, and that number as the board shows it. */
  const whole = (micro, level) => Math.round(Number(micro || 0) * quarters(level) / (4 * MICRO));
  const shown = value => Math.round(value / SHOW);
  /* Amp Up is the one boost that grows with its level: its share is true at level 9. */
  const boost = (share, level) => Math.round(share * quarters(level) / (4 * R.Core.RULES.ampLv)) / 100;
  const seconds = ms => fmtTenth(Math.round(Number(ms || 0) / 100) / 10);
  function fmtTenth(value) { return intlNumber('rides_tenth', { maximumFractionDigits: 1 }).format(value); }

  const row = id => rows()[String(id || '')] || null;
  const isTrick = card => card.type === 'trick';
  const effect = (card, op) => card.effects.find(e => e.op === op) || null;
  const EVERY = new Set(['all_enemies', 'all_enemies_all_open']);

  /* What a fighter does because of its job (the pack of version 2): whom it paints, where it stands, what its paint leaves behind. */
  function job(card) {
    if (!card.job || isTrick(card)) return null;
    if (card.aim && card.aim !== 'first') return ['aim_' + card.aim, {}];
    if (card.front) return ['guard', {}];
    if (card.slow_ms) return ['slow', {}];
    return card.turn_bp ? ['charm', { n: Math.round(card.turn_bp / 100) }] : null;
  }
  /* What a card says it does: the sentence's name and the numbers in it. One sentence a card; whoever has a job and an
     ability says the job first (text). */
  function deed(card, level) {
    const n = micro => shown(whole(micro, level)), damage = effect(card, 'damage');
    if (isTrick(card)) {
      const amp = effect(card, 'amp'), encore = effect(card, 'encore');
      const cover = effect(card, 'cover'), calls = effect(card, 'spawn');
      if (cover) return ['cover', { h: n(cover.amount_micro), n: n(damage.amount_micro) }];
      if (calls) return ['all_helper', { h: n(calls.helper.health_micro), n: n(calls.helper.attack_micro) }];
      if (amp) return ['boost_stage', { n: Math.round(boost(amp.share_bp, level)), s: seconds(amp.duration_ms) }];
      if (encore) return ['heal_stage', { n: n(encore.amount_micro) }];
      const hit = { n: n(damage.amount_micro) };
      if (damage.trigger === 'zone') return ['hit_stage_seconds', { ...hit, s: seconds(damage.duration_ms) }];
      if (effect(card, 'pull')) return ['pull_hit', hit];
      if (effect(card, 'turn_round')) return ['stage_turn', { ...hit, s: seconds(effect(card, 'startle').duration_ms) }];
      const wide = damage.target === 'all_enemies_all_open', stage = damage.target === 'all_enemies';
      const freeze = effect(card, 'freeze'), stun = effect(card, 'startle');
      if (freeze) return [wide ? 'hit_all_freeze' : 'hit_one_freeze', { ...hit, s: seconds(freeze.duration_ms) }];
      if (stun) return [stage ? 'hit_stage_stun' : 'hit_one_stun', { ...hit, s: seconds(stun.duration_ms) }];
      if (effect(card, 'push')) return ['hit_one_push', hit];
      return [wide ? 'hit_all' : stage ? 'hit_stage' : 'hit_one', hit];
    }
    const e = card.effects[0];
    if (!e) return job(card) || ['role_' + card.id, {}];
    const all = EVERY.has(e.target), helper = e.helper, body = helper ? { h: n(helper.health_micro), n: n(helper.attack_micro) } : {};
    if (e.op === 'shield') return ['shield', { n: n(e.amount_micro) }];
    if (e.op === 'bubble') return ['bubble_' + e.target, {}];
    if (e.trigger === 'aura') return ['friends_boost', { n: Math.round(e.share_bp / 100) }];
    const when = { entrance: 'land', finale: 'out', pulse: 'every' }[e.trigger];
    const what = { damage: all ? 'hit_stage' : 'hit', heal: 'heal', startle: all ? 'stun_stage' : 'stun', freeze: all ? 'freeze_stage' : 'freeze',
      push: 'push', spawn: 'helper', rebirth: 'back', crescendo: 'stronger' }[e.op];
    const params = { ...body };
    if (e.amount_micro != null) params.n = n(e.amount_micro);
    if (e.trigger === 'pulse') { params.s = seconds(e.period_ms); if (e.duration_ms) params.t = seconds(e.duration_ms); }
    else if (e.duration_ms) params.s = seconds(e.duration_ms);
    return [when + '_' + what, params];
  }

  const SAY = {
    hit_one: p => L('rivals.rides.card.hit_one', p),
    hit_one_freeze: p => L('rivals.rides.card.hit_one_freeze', p),
    hit_one_stun: p => L('rivals.rides.card.hit_one_stun', p),
    hit_one_push: p => L('rivals.rides.card.hit_one_push', p),
    hit_stage_stun: p => L('rivals.rides.card.hit_stage_stun', p),
    hit_stage_seconds: p => L('rivals.rides.card.hit_stage_seconds', p),
    pull_hit: p => L('rivals.rides.card.pull_hit', p),
    hit_all: p => L('rivals.rides.card.hit_all', p),
    hit_all_freeze: p => L('rivals.rides.card.hit_all_freeze', p),
    heal_stage: p => L('rivals.rides.card.heal_stage', p),
    boost_stage: p => L('rivals.rides.card.boost_stage', p),
    land_hit: p => L('rivals.rides.card.land_hit', p),
    land_hit_stage: p => L('rivals.rides.card.land_hit_stage', p),
    land_stun: p => L('rivals.rides.card.land_stun', p),
    land_stun_stage: p => L('rivals.rides.card.land_stun_stage', p),
    land_freeze: p => L('rivals.rides.card.land_freeze', p),
    land_heal: p => L('rivals.rides.card.land_heal', p),
    land_push: () => L('rivals.rides.card.land_push'),
    land_helper: p => L('rivals.rides.card.land_helper', p),
    out_hit: p => L('rivals.rides.card.out_hit', p),
    out_hit_stage: p => L('rivals.rides.card.out_hit_stage', p),
    out_stun_stage: p => L('rivals.rides.card.out_stun_stage', p),
    out_freeze_stage: p => L('rivals.rides.card.out_freeze_stage', p),
    out_push: () => L('rivals.rides.card.out_push'),
    out_back: p => L('rivals.rides.card.out_back', p),
    every_hit: p => L('rivals.rides.card.every_hit', p),
    every_hit_stage: p => L('rivals.rides.card.every_hit_stage', p),
    every_stun: p => L('rivals.rides.card.every_stun', p),
    every_stun_stage: p => L('rivals.rides.card.every_stun_stage', p),
    every_heal: p => L('rivals.rides.card.every_heal', p),
    every_helper: p => L('rivals.rides.card.every_helper', p),
    every_stronger: p => L('rivals.rides.card.every_stronger', p),
    friends_boost: p => L('rivals.rides.card.friends_boost', p),
    shield: p => L('rivals.rides.card.shield', p),
    bubble_self: () => L('rivals.rides.card.bubble_self'),
    bubble_friends: () => L('rivals.rides.card.bubble_friends'),
    hit_stage: p => L('rivals.rides.card.hit_stage', p),
    stage_turn: p => L('rivals.rides.card.stage_turn', p),
    cover: p => L('rivals.rides.card.cover', p),
    all_helper: p => L('rivals.rides.card.all_helper', p),
    aim_tent: () => L('rivals.rides.card.aim_tent'),
    aim_last: () => L('rivals.rides.card.aim_last'),
    aim_all: () => L('rivals.rides.card.aim_all'),
    aim_strongest: () => L('rivals.rides.card.aim_strongest'),
    guard: () => L('rivals.rides.card.guard'),
    slow: () => L('rivals.rides.card.slow'),
    charm: p => L('rivals.rides.card.charm', p),
    role_bruno_the_bear: () => L('rivals.rides.card.role_bruno_the_bear'),
    role_piano_llama: () => L('rivals.rides.card.role_piano_llama'),
    role_sir_slothington: () => L('rivals.rides.card.role_sir_slothington'),
    role_rollercoaster_rex: () => L('rivals.rides.card.role_rollercoaster_rex'),
    role_squeaky_mouse: () => L('rivals.rides.card.role_squeaky_mouse'),
    role_beach_ball_crew: () => L('rivals.rides.card.role_beach_ball_crew'),
    role_pretzel_pigeons: () => L('rivals.rides.card.role_pretzel_pigeons'),
    role_ferret_duo: () => L('rivals.rides.card.role_ferret_duo'),
    role_drumline_ducks: () => L('rivals.rides.card.role_drumline_ducks'),
    role_firefly_swarm: () => L('rivals.rides.card.role_firefly_swarm')
  };
  /* The small print: true, and a new player can live without it. Shown only on the card's own sheet. */
  const NOTE = {
    boost_stage: () => L('rivals.rides.card.note_boost_stage'),
    heal: () => L('rivals.rides.card.note_heal'),
    seconds: () => L('rivals.rides.card.note_seconds'),
    pull: () => L('rivals.rides.card.note_pull'),
    all: () => L('rivals.rides.card.note_all'),
    stage: () => L('rivals.rides.card.note_stage'),
    aim_front: () => L('rivals.rides.card.note_aim_front'),
    aim_strong: () => L('rivals.rides.card.note_aim_strong'),
    push: () => L('rivals.rides.card.note_push'),
    shield: () => L('rivals.rides.card.note_shield'),
    friends_boost: () => L('rivals.rides.card.note_friends_boost'),
    cover: () => L('rivals.rides.card.note_cover'),
    turn: () => L('rivals.rides.card.note_turn'),
    spray: () => L('rivals.rides.card.note_spray'),
    pick: () => L('rivals.rides.card.note_pick'),
    guard: () => L('rivals.rides.card.note_guard'),
    crowd: () => L('rivals.rides.card.note_crowd'),
    guard_first: () => L('rivals.rides.card.note_guard_first'),
    crowd_first: () => L('rivals.rides.card.note_crowd_first')
  };
  /* What the tents of this list do to a protector and to a crowd, by the pack's rules. They throw paint (`tent_hit_micro`) at everybody on the stage: nobody is safe behind a protector, and a
     crowd loses on every member. Or at the front one alone (`tent_first`): a protector keeps the others dry, and a crowd loses one after the other. Or they throw nothing. */
  function tentNote(card) {
    const rules = R.cardsOf(R.version()).rules, who = card.front ? 'guard' : card.count > 1 ? 'crowd' : '';
    return !who || !rules?.tent_hit_micro ? '' : rules.tent_first ? who + '_first' : who;
  }
  function noteKey(card) {
    const has = op => !!effect(card, op), damage = effect(card, 'damage');
    if (isTrick(card)) {
      if (has('amp')) return 'boost_stage';
      if (has('encore')) return 'heal';
      if (has('cover')) return 'cover';
      if (has('turn_round')) return 'turn';
      if (!damage) return '';
      if (damage.trigger === 'zone') return 'seconds';
      if (has('pull')) return 'pull';
      if (damage.target === 'all_enemies_all_open') return 'all';
      if (damage.target === 'all_enemies') return 'stage';
      if (has('push')) return 'push';
      return damage.target === 'strongest_act' ? 'aim_strong' : 'aim_front';
    }
    if (card.aim === 'all') return 'spray';
    if (has('push')) return 'push';
    if (has('shield')) return 'shield';
    if (card.effects.some(e => e.trigger === 'aura')) return 'friends_boost';
    return tentNote(card);
  }

  /* It looks for the hardest hitter by itself: by the hit on the card, whatever a boost adds to it just then. */
  const picks = card => card.aim === 'strongest' || card.effects.some(e => e.target === 'strongest_act' || e.op === 'pull');

  const words = params => { const out = {}; for (const k of Object.keys(params)) out[k] = typeof params[k] === 'number' ? fmt(params[k]) : params[k]; return out; };
  /* The sentence of a card at a level, and its small print. */
  function sentences(id, level) {
    const card = row(id); if (!card) return [];
    const own = card.effects.length && job(card);
    return [...(own ? [own] : []), deed(card, level)].map(([key, params]) => SAY[key](words(params)));
  }
  const line = list => list.reduce((all, one) => all + (!all || all.endsWith('\u3002') ? '' : ' ') + one, '');
  const text = (id, level) => line(sentences(id, level));
  function note(id) { const card = row(id); return card ? line([noteKey(card), picks(card) && 'pick'].filter(Boolean).map(key => NOTE[key]())) : ''; }

  /* A helper is not the card that called it, so it has a name of its own: on the stage, in the panel and to a screen reader.
     fighter: a card of R.Core, or the helper one of them calls. */
  const HELPER = {
    bouncer: () => L('rivals.ui.unit_bouncer'),
    marcher: () => L('rivals.ui.unit_marcher'),
    phoenix_reborn: () => L('rivals.rides.card.name_phoenix_reborn')
  };
  function name(fighter) { return HELPER[fighter.id] ? HELPER[fighter.id]() : R.app.wireCard(Math.abs(fighter.n))?.n || ''; }

  /* The numbers a level moves, in the order the sheet shows them: the engine's whole number each, how many fighters the
     card brings (health and hits are each one's), and whether it is a share. */
  function numbers(id, level) {
    const card = row(id), out = [];
    if (!card) return out;
    const add = (kind, value, more) => out.push({ kind, value, ...more });
    if (!isTrick(card)) {
      add('health', whole(card.health_micro, level), { count: card.count });
      add('hit', whole(card.attack_micro, level), { count: card.count });
    }
    for (const e of card.effects) {
      if (e.helper) {
        add(e.op === 'rebirth' ? 'back_health' : 'helper_health', whole(e.helper.health_micro, level));
        if (e.op !== 'rebirth') add('helper_hit', whole(e.helper.attack_micro, level));
      } else if (e.op === 'amp') { if (e.trigger === 'zone') add('boost', boost(e.share_bp, level), { share: true }); }
      else if (e.amount_micro != null) add({ damage: isTrick(card) ? (e.trigger === 'zone' ? 'hit' : 'trick_hit') : 'extra_hit', heal: 'heal', encore: 'heal', shield: 'shield', crescendo: 'grow', cover: 'shield' }[e.op], whole(e.amount_micro, level));
    }
    return out;
  }
  const LABEL = {
    health: () => L('rivals.rides.card.stat_health'),
    hit: () => L('rivals.rides.card.stat_hit'),
    trick_hit: () => L('rivals.rides.card.stat_trick_hit'),
    extra_hit: () => L('rivals.rides.card.stat_extra_hit'),
    heal: () => L('rivals.rides.card.stat_heal'),
    shield: () => L('rivals.rides.card.stat_shield'),
    grow: () => L('rivals.rides.card.stat_grow'),
    helper_health: () => L('rivals.rides.card.stat_helper_health'),
    helper_hit: () => L('rivals.rides.card.stat_helper_hit'),
    back_health: () => L('rivals.rides.card.stat_back_health'),
    boost: () => L('rivals.rides.card.stat_boost')
  };
  const percent = value => intlNumber('rides_percent', { style: 'percent', maximumFractionDigits: 1 }).format(value / 100);
  const valueText = n => n.share ? '+' + percent(Math.round(n.value)) : fmt(shown(n.value));
  /* What a level adds: whole numbers as the board shows them, or one decimal where the board's rounding hides it. */
  function gainText(now, next) {
    if (now.share) return '+' + percent(Math.round((next.value - now.value) * 10) / 10);
    const plus = shown(next.value) - shown(now.value);
    return '+' + (plus > 0 ? fmt(plus) : fmtTenth(Math.max(1, Math.round((next.value - now.value) * 10 / SHOW)) / 10));
  }
  const timesHtml = n => n.count > 1 ? '<small>' + esc(fmt(n.count)) + '\u00a0\u00d7\u00a0</small>' : '';
  /* The numbers of a card's sheet: what it has at the level the player owns and, in green, what the next level adds. */
  function numbersHtml(id, level, upgradable) {
    const now = numbers(id, level), next = upgradable ? numbers(id, level + 1) : [];
    if (!now.length) return '';
    return '<div class="rdm-nums" role="group">' + now.map((n, i) => {
      const gain = next[i] && next[i].value > n.value ? gainText(n, next[i]) : '';
      return '<div class="rdm-num" data-rd-num="' + n.kind + '"><span class="rdm-num-l">' + esc(LABEL[n.kind]()) + '</span>'
        + '<b dir="ltr">' + timesHtml(n) + esc(valueText(n)) + '</b>'
        + (gain ? '<i dir="ltr">' + esc(gain) + '</i>' : '') + '</div>';
    }).join('') + '</div>';
  }
  /* The same numbers as short lines, old to new: the confirmation of an upgrade and the moment after it. */
  function gainsHtml(id, from, to) {
    const a = numbers(id, from), b = numbers(id, to);
    return '<div class="rdm-gains">' + a.map((n, i) => '<div class="rdm-gain" data-rd-num="' + n.kind + '"><span>' + esc(LABEL[n.kind]()) + '</span>'
      + '<b dir="ltr">' + timesHtml(n) + esc(valueText(n)) + '</b>' + svg('i-up', '', 'flex:none;width:.95rem;height:.95rem;color:#35d68a')
      + '<b dir="ltr" class="rdm-gain-next">' + (shown(b[i].value) > shown(n.value) || b[i].share ? timesHtml(b[i]) + esc(valueText(b[i])) : esc(gainText(n, b[i]))) + '</b></div>').join('') + '</div>';
  }
  /* What the next level changes in a match, in one sentence: a rival it now knocks out one hit sooner, or one more hit it
     withstands. Rivals of the Arenas the player has reached, at the level the card comes from, one against one; exact by the
     engine's own numbers, so where no level step crosses a whole hit there is no sentence. A first knockout with one hit is always told; among the other
     changes, those at least half as big as the biggest take turns from level to level, so two levels in a row say something new.
     Where the tents throw paint, one against one means on a stage with its two tents: each fighter takes a throw on landing or half a second later, and then one
     with every hit. "With one hit" stays the card's own hit alone. */
  const STEP = {
    one: p => L('rivals.rides.card.step_one', p),
    sooner: p => L('rivals.rides.card.step_sooner', p),
    holds: p => L('rivals.rides.card.step_holds', p)
  };
  const LEAST = 1 / 20; // one hit of more than twenty is nothing to see
  /* Only quote a hit count when these numbers describe the fight. Helpers and a shove can change the
     target. A growing or extra attack and a repeating heal can move the knockout to a different hit.
     A crew's combined hit only works while nothing splits its volley. A Trick gets one actual cast. */
  const fixedLine = c => !c.fx.some(e => e.op === 'spawn' || e.trigger === 'entrance' && e.op === 'push');
  const fixedHit = c => c.trick || !c.raid && fixedLine(c) && !c.fx.some(e => e.op === 'crescendo' || e.op === 'damage' && e.trigger !== 'finale');
  const fixedLife = c => fixedLine(c) && !c.fx.some(e => e.trigger === 'pulse' && e.op === 'heal');
  const interrupts = c => c.slow || c.fx.some(e => e.op === 'freeze' || e.op === 'startle' || e.trigger === 'entrance' && e.op === 'damage');
  let compiled = null;
  /* What one throw of a tent does in a match at this level: the match's own number, 0 where tents throw nothing. */
  function throwAt(level) {
    const { C, v, throws } = compiled; if (throws[level] !== undefined) return throws[level];
    const deck = { order: R.cardsOf(v).slice(0, 8).map(c => c.id), level }, m = new R.Core.Match(C, R.Core.RULES, deck, deck);
    return throws[level] = m.tentHit ? m.tentHit() : 0;
  }
  function step(id, from, reached = 99) { // reached: the player's Arena, counted from 0 like a card's (rivals.js, CARDS)
    const v = R.version(); if (compiled?.v !== v) compiled = { v, C: R.Core.compile(R.cardsOf(v)), throws: [] };
    const { C } = compiled, card = C[String(id || '')], level = levelOf(from); if (!card || level >= MAX || card.cast.zone || card.friends || card.own) return null;
    const now = R.Core.at(card, level), next = R.Core.at(card, level + 1), life = q => q.hp + q.shield;
    const hit = q => card.trick ? q.fx.reduce((n, e) => n + (e.op === 'damage' ? e.amount : 0), 0) : card.raid ? 0 : q.atk * card.count; // a crew hits as one
    /* how many hits it takes: there is always one throw of the tent more than hits (a fighter's own bubble takes that one) */
    const T = throwAt(level), hits = (q, n, bubble) => Math.max(1, Math.ceil((life(q) - (bubble ? 0 : T)) / (n + T)));
    const calls = card.fx.some(e => e.op === 'spawn'), shoves = card.fx.some(e => e.trigger === 'entrance' && e.op === 'push'), heals = card.fx.some(e => e.trigger === 'pulse' && e.op === 'heal');
    // (a helper stands behind the card that called it: only a rival that aims at the last one leaves the card for it)
    const attacks = fixedHit(card) && hit(now) > 0, defends = !card.trick && card.count === 1 && !shoves && !heals;
    const { RULES, HP } = R.Core, minTent = Math.round(C.rules.ride * HP * HP / (HP + RULES.rideLv * (MAX - 1)));
    const told = [], say = (key, other, worth) => { if (worth >= LEAST) told.push({ key, id: other.id, level, worth: key === 'one' ? 1 : worth, cost: other.cost }); };
    for (const other of Object.values(C)) {
      if (other.trick || other.count > 1 || other.id === card.id || (R.app.CARD_BY_ID?.[other.id]?.d || 0) > reached) continue;
      const it = R.Core.at(other, level);
      if (attacks && fixedLife(other) && !other.fx.some(e => e.op === 'bubble' && e.target === 'self')) {
        const one = hit(next) >= life(it), a = card.trick || one ? Math.ceil(life(it) / hit(now)) : hits(it, hit(now)), b = one ? 1 : card.trick ? 2 : hits(it, hit(next));
        // A knockout needs an attacker still standing. Both sides throw on the last beat, so the fighter
        // (or every crew member) must survive the earlier hits. A tent painter can close the stage instead.
        const reaches = life(now) > a * T && (other.raid ? minTent > (a - 1) * it.atk : fixedHit(other) && !interrupts(other) && life(now) > (a - 1) * it.atk + a * T);
        if (b === a - 1 && (b > 1 || one) && (card.trick ? one : reaches)) say(one ? 'one' : 'sooner', other, 1 / a);
      }
      if (defends && !(T && interrupts(card)) && fixedHit(other) && /* (a rival that is held up takes more throws between two hits) */ !(calls && other.aim === 'last')) {
        const own = card.fx.some(e => e.op === 'bubble' && e.target === 'self'), a = hits(now, it.atk, own), b = hits(next, it.atk, own);
        if (b === a + 1 && !(card.raid && minTent <= b * next.atk)) say('holds', other, 1 / a); // (a painter that is done with the tent first is hit no more)
      }
    }
    told.sort((a, b) => b.worth - a.worth || b.cost - a.cost || (a.id < b.id ? -1 : 1));
    const top = told.filter(s => s.worth >= told[0].worth / 2); return top.length ? top[level % top.length] : null;
  }
  function stepHtml(id, from) {
    const s = step(id, from, R.app.currentArena()?.index); if (!s) return '';
    return '<p class="rdm-step">' + svg('i-up', '', 'flex:none;width:.95rem;height:.95rem;color:#35d68a') + '<span>' + esc(STEP[s.key](words({ card: R.app.CARD_BY_ID[s.id]?.n || '', level: s.level }))) + '</span></p>';
  }

  /* The one number a line has room for (Curtain Call's rows): a fighter's hit, a Trick's own number. */
  function headline(id, level) { const list = numbers(id, level); return list.find(n => n.kind === 'hit' || n.kind === 'trick_hit') || list[0] || null; }

  /* The same number as an offer's row says it: what the next level adds to it. */
  function rateHtml(id, from, to) {
    const now = headline(id, from), next = headline(id, to);
    if (!now || !next || !(next.value > now.value)) return '';
    return '<div class="cc-stat rdm-rate">' + esc(LABEL[now.kind]()) + ' <span dir="ltr">' + timesHtml(now) + esc(valueText(now)) + '</span><b class="cc-gain num" dir="ltr">' + esc(gainText(now, next)) + '</b></div>';
  }

  /* what a fighter is for, in one or two words */
  const JOB = {
    tent: () => L('rivals.rides.card.job_tent'),
    wall: () => L('rivals.rides.card.job_guard'),
    long: () => L('rivals.rides.card.job_long'),
    spray: () => L('rivals.rides.card.job_spray'),
    help: () => L('rivals.rides.card.job_help'),
    hunt: () => L('rivals.rides.card.job_hunt')
  };
  const typeWord = card => JOB[card.job] ? JOB[card.job]() : card.type === 'trick' ? L('rivals.rides.card.trick') : L('rivals.rides.card.fighter');
  /* The word under a card's name. How many fighters it brings goes with it, since that is what a player asks first. */
  function typeText(id) {
    const card = row(id);
    if (!card) return '';
    return card.count > 1 ? LR('rivals.rides.card.fighters_count', { count: fmt(card.count) }) : typeWord(card);
  }
  function effectHtml(id, level) {
    const small = note(id);
    return '<p class="cd-effect-text">' + ltrNumbers(esc(text(id, level))) + '</p>' + (small ? '<p class="rdm-note">' + ltrNumbers(esc(small)) + '</p>' : '');
  }

  /* The middle of the card's sheet (rivals.js, ridesSheetHtml): the show, the sentence, the numbers. */
  function sheetHtml(id, level, upgradable) {
    return (R.Demo ? R.Demo.html(id) : '') + '<div class="cd-effect" role="group" aria-label="' + esc(L('rivals.ui.card_tab_effect')) + '">' + effectHtml(id, level) + '</div>' + numbersHtml(id, level, upgradable);
  }
  function showCard(slot, id, level) { if (R.Demo) R.Demo.mount(slot, id, level); }

  return { sheetHtml, showCard, name, row, effect, whole, shown, quarters, deed, job, text, note, noteKey, numbers, numbersHtml, step, stepHtml, gainsHtml, gainText, valueText, headline, rateHtml, typeText, effectHtml, SAY, LABEL, NOTE };
})();

/* ---- demo.js ---- */
/* The short show on a card's sheet: the card is played on the match's own board, by the match's own rules, and does what
   its sentence says. Only the tents throw nothing here: their paint would burst a bubble before anybody sees it and take
   half of the knockouts from the card the show is about (How to play tells of the tents). Every card has one, made from what the card does (R.Meta.deed): who stands there before it comes,
   when it is played, and what has to happen before the show starts again. Nothing is filmed or fetched for it but the
   figures it shows.
     html(id)                 the place it takes on the sheet
     mount(slot, id, level)   puts it up and plays it for as long as the sheet is there; answers { stop() }
     start(id, level)         one round of the show as plain rules, for the suites: { m, tick(), over() } */
R.Demo = (() => {
  'use strict';
  const { L, esc } = R.app, K = R.Core, M = () => R.Meta;
  const HERE = 1, LEFT = 0, RIGHT = 2, ME = 0, FOE = 1;
  const LANDED = 6;         // ticks: everybody of the opening stands
  const DROP = 7, LOOK = 13; // ticks after that: the card is played; a Trick a little later, so its targets are seen first
  const TAIL = 18, LONGEST = 125; // ticks: what follows the last thing to see; the longest a round may take
  const CUT_MS = 260, ART_MS = 4000;

  /* ---- who is there ------------------------------------------------------------------------------------------------
     [card, stage, share of its health]; the plain fighters, so that nothing happens but what the card does. */
  const FIRM = 'bruno_the_bear', HARD = 'piano_llama', BIG = 'sir_slothington', THREE = 'beach_ball_crew', PAIR = 'ferret_duo';
  const other = (id, a, b) => (id === a ? b : a);
  /* mine, foe: who stands there; card: played at DROP on `stage` (aimed at foe number `aim`), or standing already with
     so little health that it falls after `falls` hits; then: a rival who comes once the card is there; seen: what the show waits for in the match's own log, `times` times */
  function scene(id) {
    const c = M().row(id), [deed] = M().deed(c, 9), trick = c.type === 'trick', firm = other(id, FIRM, HARD), big = other(id, BIG, 'rollercoaster_rex');
    const plain = { mine: [], foe: [[firm, HERE, 0.45]], stage: HERE, seen: (e) => e.k === 'swing' && e.s === ME, times: 5 };
    const crew = [[other(id, THREE, 'pretzel_pigeons'), HERE, 1]], why = (w) => (e) => (e.k === 'dmg' || e.k === 'ride') && e.why === w && e.s === FOE;
    const pulses = (c.effects.find((e) => e.trigger === 'pulse') || {}).period_ms <= 3000 ? 2 : 1;
    switch (deed) {
      case 'role_squeaky_mouse': return { ...plain, foe: [], times: 4 };
      case 'role_sir_slothington': case 'role_rollercoaster_rex': case 'shield': return { ...plain, foe: [[THREE, HERE, 1]], seen: (e) => e.k === 'dmg' && e.s === ME, times: 5 };
      case 'role_pretzel_pigeons': return { ...plain, foe: [[BIG, HERE, 1]], seen: (e) => e.k === 'dmg' && e.s === ME, times: 2, tail: 14 };
      case 'role_ferret_duo': return { ...plain, foe: [[FIRM, HERE, R.version() === 2 ? 0.2 : 0.45]] };
      case 'role_piano_llama': return { ...plain, mine: [[BIG, HERE, 1]], foe: [[FIRM, HERE, 0.8]] };
      case 'role_firefly_swarm': case 'role_beach_ball_crew': case 'role_drumline_ducks': return { ...plain, foe: [[FIRM, HERE, R.version() === 2 ? 0.35 : 0.6]] };
      case 'hit_one': return { mine: [[FIRM, HERE, 1]], foe: [[firm, HERE, 1]], stage: HERE, aim: 0, seen: why('trick'), times: 1, tail: 28 };
      case 'hit_one_stun': case 'hit_one_freeze': {
        const strong = c.effects.some((e) => e.target === 'strongest_act');
        return { mine: [[FIRM, HERE, 1]], foe: strong ? [[BIG, HERE, 0.7], [HARD, HERE, 1]] : [[FIRM, HERE, 1]], stage: HERE, aim: strong ? 1 : 0, seen: why('trick'), times: 1, tail: 28 };
      }
      case 'hit_one_push': return { mine: [[FIRM, HERE, 1]], foe: [[BIG, HERE, 1]], stage: HERE, aim: 0, seen: (e) => e.k === 'move', times: 1, tail: 30 };
      case 'pull_hit': return { mine: [[BIG, HERE, 1]], foe: [[M().row(HARD).health_micro > M().effect(c, 'damage').amount_micro ? HARD : 'rollercoaster_rex', RIGHT, 1]], /* (who is knocked out comes over nowhere) */ stage: HERE, seen: (e) => e.k === 'move', times: 1, tail: 30 };
      case 'hit_stage_stun': return { mine: [[FIRM, HERE, 1]], foe: crew, stage: HERE, seen: why('trick'), times: 1, tail: 28 };
      case 'hit_stage_seconds': return { mine: [[BIG, HERE, 1]], foe: crew, stage: HERE, seen: why('trick'), times: 5 };
      case 'hit_all': case 'hit_all_freeze': return { mine: [[FIRM, LEFT, 1], [FIRM, RIGHT, 1]], foe: [[BIG, LEFT, 1], [THREE, RIGHT, 1]], stage: HERE, seen: why('trick'), times: 1, tail: 26 };
      case 'heal_stage': return { mine: [[BIG, HERE, 0.35], [PAIR, HERE, 0.5]], foe: [[FIRM, HERE, 1]], stage: HERE, seen: (e) => e.k === 'heal', times: 1, tail: 30 };
      case 'boost_stage': return { mine: [[FIRM, HERE, 1], [PAIR, HERE, 1]], foe: [[BIG, HERE, 1]], stage: HERE, seen: (e) => e.k === 'zone', times: 1, tail: 48 };
      case 'land_hit': return { ...plain, foe: [[firm, HERE, 0.6]], seen: why('entrance'), times: 1, tail: 30 };
      case 'land_hit_stage': return { ...plain, foe: crew, seen: why('entrance'), times: 1, tail: 30 };
      case 'land_stun': case 'land_freeze': return { ...plain, seen: (e) => e.k === 'startle' || e.k === 'freeze', foe: [[firm, HERE, 0.8]], times: 1, tail: 34 };
      case 'land_stun_stage': return { ...plain, seen: (e) => e.k === 'startle', foe: crew, times: 1, tail: 30 };
      case 'land_heal': return { mine: [[BIG, HERE, 0.35]], foe: [[FIRM, HERE, 1]], stage: HERE, seen: (e) => e.k === 'heal', times: 1, tail: 30 };
      case 'land_push': return { ...plain, foe: [[FIRM, HERE, 1]], seen: (e) => e.k === 'move', times: 1, tail: 34 };
      case 'land_helper': return { ...plain, foe: [[FIRM, HERE, 1]], seen: (e) => e.k === 'in' && e.id !== id && e.t > LANDED, times: 1, tail: 36 };
      case 'out_hit': case 'out_hit_stage': return { falls: 2, mine: [], foe: deed === 'out_hit' ? [[HARD, HERE, 1]] : crew, stage: HERE, seen: why('finale'), times: 1, tail: 22 };
      case 'out_stun_stage': case 'out_freeze_stage': return { falls: 2, mine: [[FIRM, HERE, 1]], foe: crew, stage: HERE, seen: (e) => e.k === 'startle' || e.k === 'freeze', times: 1, tail: 28 };
      case 'out_push': return { falls: 2, mine: [], foe: [[HARD, HERE, 1]], stage: HERE, seen: (e) => e.k === 'move', times: 1, tail: 26 };
      case 'out_back': return { falls: 2, mine: [], foe: [[FIRM, HERE, 1]], stage: HERE, seen: (e) => e.k === 'in' && e.id !== id && e.t > LANDED, times: 1, tail: 34 };
      case 'every_hit': case 'every_hit_stage': return { ...plain, foe: deed === 'every_hit' ? [[big, HERE, 1]] : crew, seen: why('pulse'), times: pulses, tail: 16 };
      case 'every_stun': case 'every_stun_stage': return { ...plain, mine: deed === 'every_stun' ? [[FIRM, HERE, 1]] : [], foe: deed === 'every_stun' ? [[HARD, HERE, 1]] : crew, seen: (e) => e.k === 'startle', times: 1, tail: 22 };
      case 'every_heal': return { ...plain, mine: [[BIG, HERE, 0.4]], foe: [[FIRM, HERE, 1]], seen: (e) => e.k === 'heal', times: pulses, tail: 18 };
      case 'every_helper': return { ...plain, foe: [[BIG, HERE, 1]], seen: (e) => e.k === 'in' && e.id !== id && e.t > LANDED + DROP + 8, times: 1, tail: 34 };
      case 'every_stronger': return { ...plain, mine: [[BIG, HERE, 1]], foe: [[FIRM, HERE, 1]], seen: (e) => e.k === 'grow', times: 3 };
      case 'friends_boost': return { ...plain, mine: [[FIRM, HERE, 1]], foe: [[BIG, HERE, 1]], times: 8 }; // (one friend: the fewer stand there, the larger they are, and the light round it is seen)
      case 'bubble_self': return { ...plain, foe: [], then: FIRM, seen: (e) => e.k === 'pop', times: 1, tail: 24 }; // (the rival comes later, so the bubble is seen for a while)
      case 'bubble_friends': return { ...plain, mine: [[FIRM, HERE, 1], [HARD, HERE, 1]], foe: [], then: 'peacock_prince', seen: (e) => e.k === 'pop', times: 1, tail: 32 }; // (somebody who hits them all at once)
      /* cards with a job: whom it paints, where it stands, what its paint leaves behind */
      case 'aim_tent': return { ...plain, foe: [[BIG, HERE, 1]], seen: (e) => e.k === 'ride' && e.s === FOE, times: 4 };
      case 'aim_last': case 'aim_strongest': return { ...plain, mine: [[BIG, HERE, 1]], foe: [[BIG, HERE, 1], [HARD, HERE, 1]] };
      case 'aim_all': return { ...plain, mine: [[BIG, HERE, 1]], foe: crew };
      case 'guard': return { ...plain, mine: [[FIRM, HERE, 0.6]], foe: [[THREE, HERE, 1]], seen: (e) => e.k === 'dmg' && e.s === ME, times: 5 };
      case 'slow': return { ...plain, foe: [[FIRM, HERE, 1]], times: 6 };
      case 'charm': return { ...plain, foe: [[FIRM, HERE, 0.3], ['confetti_kid', HERE, 1]], seen: (e) => e.k === 'over', times: 1, tail: 46 };
      case 'cover': return { mine: [], foe: [[FIRM, HERE, 1]], stage: HERE, low: true, seen: (e) => e.k === 'cover', times: 5, tail: 8 };
      case 'stage_turn': return { mine: [[FIRM, HERE, 1]], foe: [[BIG, HERE, 1], [HARD, HERE, 1]], stage: HERE, seen: why('trick'), times: 1, tail: 40 };
      case 'all_helper': return { mine: [], foe: [[FIRM, HERE, 1]], stage: HERE, seen: (e) => e.k === 'in' && e.s === ME, times: 1, tail: 36 };
      case 'hit_stage': return { mine: [[FIRM, HERE, 1]], foe: crew, stage: HERE, seen: why('trick'), times: 1, tail: 28 };
      default: return trick ? { mine: [], foe: [[firm, HERE, 1]], stage: HERE, seen: why('trick'), times: 1 } : plain;
    }
  }
  /* what the box shows of the board, in the board's own units: the rival's tent and both teams, each half as low as it gets;
     one's own tent stands below the picture's edge, and only a scene about it (`low`) shows that end instead */
  const WIDE = 390, BOARD = 377, SHOWN = 308;
  /* whose pictures it needs: one's own team is seen from behind, the rival's from the front */
  const teams = (id) => { const s = scene(id); return { cards: [...new Set([id, ...s.mine.map((q) => q[0])])], more: [...new Set([...s.foe.map((q) => q[0]), ...(s.then ? [s.then] : [])])] }; };
  const castOf = (id) => { const t = teams(id); return [...new Set([...t.cards, ...t.more])]; };

  const packs = {}; let rounds = 0;
  /* One round: the opening has landed, the card is still to come (or stands there, about to fall). */
  function start(id, level) {
    const v = R.version(), C = packs[v] || (packs[v] = K.compile(R.cardsOf(v))), s = scene(id), lv = Math.max(1, Math.min(15, Math.trunc(level) || 1));
    const cast = castOf(id), rest = R.CARDS.map((c) => c.id).filter((q) => !cast.includes(q)), deck = [...cast, ...rest].slice(0, 8);
    const m = new K.Match(C, { ...K.RULES, tentM: 0 }, { order: deck, level: lv }, { order: deck, level: lv });
    m.uid = (rounds = (rounds + 1) % 900) * 100; m.log = []; // the board knows a fighter by its number: no two rounds share one
    if (s.falls) m.order(ME, id, HERE, 0, lv);
    for (const [q, l] of s.mine) m.order(ME, q, l, 0, lv);
    for (const [q, l] of s.foe) m.order(FOE, q, l, 0, lv);
    m.tick(LANDED);
    for (const [side, list] of [[ME, s.mine], [FOE, s.foe]]) for (const [q, l, share] of list) for (const u of m.army[side][l]) if (u.c.id === q) u.hp = Math.max(1, Math.round(u.max * share));
    let hero = null;
    if (s.falls) {
      hero = m.army[ME][HERE].find((u) => u.c.id === id);
      hero.hp = m.army[FOE][HERE].reduce((sum, u) => sum + u.atk, 0) * s.falls - 1; hero.sh = 0;
    }
    m.log.length = 0;
    let count = 0, at = 0, over = 0, played = !!s.falls, then = s.then;
    const stands = (side) => m.army[side].some((a) => a.length > 0) || m.pend.some((q) => q.s === side);
    return {
      m,
      /* one tick; what happened stays in m.log for whoever draws it */
      tick() {
        if (!played && m.t >= LANDED + (C[id].trick ? LOOK : DROP)) {
          played = true;
          const foe = m.army[FOE][s.stage], u = s.aim === undefined ? null : foe[Math.min(s.aim, foe.length - 1)];
          m.order(ME, id, s.stage, u && C[id].aimed ? u.id : 0, lv);
        }
        if (then && m.army[ME][HERE].some((u) => u.c.id === id)) { m.order(FOE, then, HERE, 0, lv); then = null; }
        const from = m.log.length;
        m.tick(m.t + 1);
        for (let i = from; i < m.log.length; i++) { const e = m.log[i]; if (e.t !== at && s.seen(e)) { at = e.t; count++; } }
        if (!over && count >= s.times) over = m.t + (s.tail || TAIL);
        /* one side has nobody left: there is no more of it to see, whatever today's numbers are */
        if (!over && count && (!stands(ME) || !stands(FOE) && s.foe.length)) { over = m.t + TAIL; count = s.times; }
      },
      seen: () => count >= s.times,
      over: () => m.win !== null || (over ? m.t >= over : m.t >= LONGEST)
    };
  }

  /* ---- on the sheet ------------------------------------------------------------------------------------------------ */
  let live = null;
  function html(id) {
    return M().row(id) ? '<div class="rdm-demo" data-rides-demo="' + esc(id) + '" role="img" aria-label="' + esc(L('rivals.ui.card_replay_label')) + '"><div class="rdm-demo-board"></div></div>' : '';
  }
  function mount(slot, id, level) {
    live?.stop();
    const box = slot && slot.querySelector('[data-rides-demo="' + id + '"]'), host = box && box.firstElementChild;
    if (!host || !R.Board) { if (box) box.hidden = true; return null; }
    const app = R.app, arena = String(app.currentArena()?.id || 'starter_park');
    let art = null, board = null, fx = null, round = null, raf = 0, last = 0, sim = 0, cut = 0, done = false, size = '';
    const own = { stop };
    live = own;
    function stop() {
      if (done) return;
      done = true; cancelAnimationFrame(raf);
      for (const x of [fx, board]) try { x && x.dispose(); } catch (_) { /* it is gone already */ }
      try { art && art.stop(); } catch (_) { /* nothing held */ }
      host.replaceChildren(); fx = board = art = null;
      if (live === own) live = null;
    }
    function lay() {
      const w = box.clientWidth, h = box.clientHeight, k = w + 'x' + h;
      if (!w || !h || k === size) return !!size;
      size = k;
      const u = Math.min(w / WIDE, h / SHOWN), side = (w - WIDE * u) / 2;
      const rest = h - BOARD * u, low = scene(id).low;
      board.layout({ w, h, top: low ? rest : 0, bottom: low ? 0 : rest, left: side, right: side });
      return true;
    }
    function next() {
      round = start(id, level); sim = round.m.t;
      if (fx) { fx.dispose(); fx = null; }
      if (R.Fx) try { fx = R.Fx.create({ board, me: ME }); } catch (_) { fx = null; }
    }
    function frame(now) {
      if (done) return;
      if (!host.isConnected) { stop(); return; }
      raf = requestAnimationFrame(frame);
      if (box.ownerDocument.visibilityState === 'hidden' || globalThis.Telegram?.WebApp?.isActive === false) { last = now; return; }
      const dt = Math.min(100, Math.max(0, now - last));
      last = now;
      try {
        if (!lay()) return;
        const m = round.m;
        if (cut) {
          if (now < cut) return;
          cut = 0; next(); box.classList.remove('is-cut');
          return;
        }
        sim += dt / K_TICK;
        while (!round.over() && m.t + 1 <= sim) round.tick();
        if (round.over()) { cut = now + CUT_MS; box.classList.add('is-cut'); }
        const view = { m, part: Math.max(0, Math.min(0.999, sim - m.t)), log: m.log.splice(0) };
        if (fx) for (const e of view.log) fx.take(e, view);
        board.frame(view, now);
        if (fx) fx.frame(now, view);
        if (!box.classList.contains('is-on')) box.classList.add('is-on');
      } catch (error) { stop(); box.hidden = true; }
    }
    const K_TICK = 100;
    const pictures = () => {
      art = R.Art.need({ arena, ...teams(id), demo: true });
      return Promise.race([art.ready, new Promise((go) => setTimeout(go, ART_MS))]);
    };
    /* after the sheet's first picture, never inside the tap that opened it */
    requestAnimationFrame(() => setTimeout(() => {
      if (done || !host.isConnected) { stop(); return; }
      Promise.resolve().then(pictures).then(() => {
        if (done || !host.isConnected) { stop(); return; }
        board = R.Board.create({ host, model: null, arena, me: ME, demo: true });
        next(); last = performance.now(); raf = requestAnimationFrame(frame);
      }).catch(() => { stop(); box.hidden = true; });
    }, 0));
    return own;
  }
  return { html, mount, start, scene, castOf };
})();

/* ---- jobs.js ---- */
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
  /* who shows a job: the first fighter with it that the player has, or the first one there is */
  function who(id) { const all = cards(id).map(enrichCard); return all.find((card) => card.unlocked) || all[0] || null; }
  const job = (id) => (R.version() === 2 && JOBS.find((one) => one.id === id)) || null;
  const title = (one, card) => (one.name ? one.name() : card.n);

  const owned = () => (R.version() === 2 ? JOBS.filter((one) => who(one.id)?.unlocked).map((one) => one.id) : []);
  const due = (seen) => owned().find((id) => !seen.includes(id)) || '';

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

/* ---- replay.js ---- */
/* The moment that decided a lost match, seen once more: "Watch the moment" on the result. Five seconds before the tent
   that lost it fell, the match plays on by the same rules from the server's own words the phone still holds, on the real
   board, the last second in slow motion. A tap ends it. It never starts by itself.
     keep(id, record, arena)   what the match's model remembers (R.Model, record()), kept until the next match
     has(id)                   whether there is such a moment: a loss that a painted tent decided, and a match that plays
                               out here exactly as it ended on the server. Anything else has none, and no button
     start(id)                 the moment as plain rules, for the suites: { m, moment, tick(), over() }
     play({ id, root, note, done })   shows it over `root`; answers { stop() }, or null */
R.Replay = (() => {
  'use strict';
  const K = R.Core, TICK = 100;
  const BEFORE = 50, LEAST = 20;  // ticks shown before the tent falls, and how few still tell it (a match joined late)
  const SLOW = 10, PACE = 0.5;    // the last second runs at half the pace
  const AFTER = 14;               // ticks the board goes on for once the tent has fallen
  const ART_MS = 4000, OUT_MS = 240;
  let held = null, live = null;

  function keep(id, record, arena, popcornLevels) { held = id && record ? { id: String(id), record, arena, popcornLevels } : null; }
  const from = (r, snap) => { const m = K.load(snap.rides, r.cards, { me: r.me, ...snap.own }, r.rules); m.log = []; return m; };
  /* on to tick `to`, every card at its own moment: what the model does with the server's words (R.Model, walk) */
  function walk(m, to, plays) {
    while (plays.length || m.t < to) {
      while (plays.length && plays[0].t <= m.t) { const p = plays.shift(); m.order(p.side, p.card, p.stage, p.target, p.level); }
      if (m.t >= to || m.win !== null) break;
      m.tick(m.t + 1);
    }
    return m;
  }
  const after = (r, snap) => r.plays.filter((p) => p.seq > snap.seq).sort((a, b) => a.seq - b.seq);
  function find(h) {
    const r = h.record, end = r.final && r.final.rides, first = r.snaps[0]; if (!end || !first || r.gap) return null;
    const m = walk(from(r, first), end.t, after(r, first));
    /* the same match, to the last number, or nothing at all: a card this phone never heard of would show another story */
    if (m.t !== end.t || K.sum(m) !== end.sum || m.win !== 1 - r.me || (m.why !== 'two' && m.why !== 'sudden')) return null;
    const fell = m.log.filter((e) => e.k === 'close' && e.w !== r.me).pop(); if (!fell) return null;
    const at = Math.max(first.rides.t, fell.t - BEFORE); if (fell.t - at < LEAST) return null;
    let snap = first; for (const s of r.snaps) if (s.rides.t <= at) snap = s;
    return { at, fell: fell.t, stage: fell.l, snap };
  }
  function moment(id) {
    if (!held || held.id !== String(id)) return null;
    if (held.moment === undefined) try { held.moment = find(held); } catch (_) { held.moment = null; }
    return held.moment;
  }
  const has = (id) => !!moment(id);

  function start(id) {
    const w = moment(id); if (!w) return null;
    const r = held.record, plays = after(r, w.snap), m = walk(from(r, w.snap), w.at, plays);
    m.log.length = 0;
    return { m, me: r.me, moment: w, popcornLevels: held.popcornLevels, tick() { const to = m.t + 1; walk(m, to, plays); if (m.t < to) m.t = to; }, over: () => m.t >= w.fell + AFTER };
  }
  /* whose pictures it needs: everybody who stands there and every card that is still to come */
  function cast(round) {
    const { cards, plays } = held.record, sides = [new Set(), new Set()], { at, fell } = round.moment;
    for (let s = 0; s < 2; s++) { for (const a of round.m.army[s]) for (const u of a) sides[s].add(u.c.id); for (const q of round.m.pend) if (q.s === s) sides[s].add(q.c.id); }
    for (const p of plays) if (p.t >= at && p.t <= fell) { const c = K.numbered(cards, p.card); if (c) sides[p.side].add(c.id); }
    return { cards: [...sides[round.me]], more: [...sides[1 - round.me]] };
  }

  function play({ id, root, note = '', done }) {
    live?.stop();
    const round = root && R.Board ? start(id) : null; if (!round) return null;
    const { L, esc } = R.app, D = root.ownerDocument, W = D.defaultView, me = round.me, { fell } = round.moment, arena = held.arena || 'starter_park';
    const box = D.createElement('div'); box.className = 'rdw'; box.tabIndex = 0; box.dataset.replayFor = String(id); // (a repaint of the result under it leaves it standing: rivals.js, swapResultMarkup)
    box.setAttribute('role', 'button'); box.setAttribute('aria-label', L('rivals.ui.close'));
    box.innerHTML = '<div class="rdw-board"></div><div class="rdw-shut" aria-hidden="true"></div>' + (note ? '<p class="rdw-note">' + esc(note) + '</p>' : '');
    const host = box.firstChild, back = D.activeElement;
    let art = null, board = null, fx = null, sound = null, raf = 0, last = 0, now = 0, sim = round.m.t, size = '', gone = false;
    const own = live = { stop, box };
    function stop() {
      if (gone) return; gone = true; W.cancelAnimationFrame(raf); W.clearTimeout(late); W.removeEventListener('keydown', key, true);
      if (live === own) live = null;
      box.setAttribute('data-out', '');
      W.setTimeout(() => {
        for (const x of [fx, board, sound]) try { x && x.dispose(); } catch (_) { /* it is gone already */ }
        try { art && art.stop(); } catch (_) { /* nothing held */ }
        const focus = box.contains(D.activeElement); box.remove();
        /* (the button it came from can be another one by now, painted again with the result) */
        if (focus) (back?.isConnected && back !== D.body ? back : root.querySelector('[data-m="ridemoment"]') || root.querySelector('[data-result-headline]'))?.focus({ preventScroll: true });
      }, box.isConnected ? OUT_MS : 0);
      try { done && done(); } catch (_) { /* the page is elsewhere */ }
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
      const top = Math.round(h * 0.07), bottom = Math.max(low, Math.round(h * 0.045)), side = Math.max(0, (w - (h - top - bottom) * 0.75) / 2); // (one's own health numbers stay clear of a phone's home bar)
      board.layout({ w, h, top, bottom, left: side, right: side });
      return true;
    }
    function frame(at) {
      if (gone) return;
      if (!box.isConnected) { stop(); return; }
      raf = W.requestAnimationFrame(frame);
      if (D.visibilityState === 'hidden' || W.Telegram?.WebApp?.isActive === false) { last = at; return; }
      const m = round.m, dt = Math.min(100, Math.max(0, at - last)) * (sim >= fell - SLOW && sim < fell ? PACE : 1); last = at; now += dt;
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
    art = R.Art.need({ arena, ...cast(round), demo: true });
    Promise.race([art.ready, new Promise((go) => W.setTimeout(go, ART_MS))]).then(() => {
      if (!box.isConnected) { stop(); return; }
      if (gone) return;
      board = R.Board.create({ host, model: null, arena, me, demo: true });
      if (R.Fx) try { fx = R.Fx.create({ board, me, popcornLevels: round.popcornLevels }); } catch (_) { fx = null; }
      if (R.Sound) try { sound = R.Sound.create({ audio: globalThis.HypeRivalsAudio, me, replay: true }); const c = cast(round); sound.load([...new Set([...c.cards, ...c.more])]); } catch (_) { sound = null; }
      last = W.performance.now(); raf = W.requestAnimationFrame(frame);
    }).catch(stop);
    return own;
  }
  return { keep, has, start, play, get live() { return live; } };
})();

/* ---- result.js ---- */
/* The result of a ride match (the owner's handoff, 2026-12-27): the winner's painter in a park of the winner's color, a card
   with the score, a tent for each of the three stages and one line that says why, and below it the player's best
   fighter, and one tip at most. The facts are the server's own (final_shares.rides and the seat's rides_tips, written by
   RivalsRidesMatchNotes when the match is settled), so a result opened again after a restart says the same thing. */
R.Result = (() => {
  'use strict';
  const { CARD_BY_SPEC, L, LR, cardArtTileUrl, enrichCard, esc, fmt, fmtClock, pluralKey } = R.app;
  const SHOW = 7;
  /* A tent's health as the board shows it: a tent that still stands never says 0. */
  const health = value => value > 0 ? Math.max(1, Math.round(value / SHOW)) : 0;
  /* the match's own clock, in the digits of the reader's language */
  const clock = ms => fmtClock(Math.round(Number(ms || 0) / 1000));
  const cardOf = number => { const row = CARD_BY_SPEC[Number(number)]; return row ? enrichCard(row) : null; };
  const face = card => '<img class="rdm-face" src="' + esc(cardArtTileUrl(card.id)) + '" alt="" draggable="false">';

  const WORD = {
    won: () => L('rivals.rides.result.you_broke'), lost: () => L('rivals.rides.result.rival_broke'),
    both: () => L('rivals.rides.result.both_broke'), open: () => L('rivals.rides.result.standing')
  };

  /* The three stages in the match's own order (the owner's handoff): the winner's tent, one tent in both colors where both
     fell in the same moment, a dash where both still stand. */
  const TENT = { won: 'won-blue', lost: 'won-red', both: 'won-both' };
  function boardHtml(rides, me) {
    if (!rides || !Array.isArray(rides.hp) || rides.hp.length !== 2) return '';
    return '<div class="rdm-rides" role="list">' + [0, 1, 2].map(stage => {
      const mine = Number(rides.hp[me][stage]) || 0, theirs = Number(rides.hp[1 - me][stage]) || 0;
      const state = mine <= 0 ? (theirs <= 0 ? 'both' : 'lost') : (theirs <= 0 ? 'won' : 'open');
      const said = L('rivals.rides.result.stage_health', { stage: fmt(stage + 1), rival: fmt(health(theirs)), you: fmt(health(mine)) });
      return '<div class="rdm-ride" role="listitem" data-state="' + state + '" data-stage="' + stage + '" aria-label="' + esc(WORD[state]() + '. ' + said) + '">'
        + (TENT[state] ? R.Rules.img(TENT[state], 'rdm-ride-art') : '<i class="rdm-ride-dash"></i>') + '</div>';
    }).join('') + '</div>';
  }

  /* The page of a match that has a winner or is a draw: the park behind it, the painter, the sentence under the title and
     the last line of the card. null where the page has to stay as it is (an ending that says nothing about the tents). */
  const LINE = {
    won: 'line_won', lost: 'line_lost', draw: 'line_draw', won_bell: 'line_won_bell', lost_bell: 'line_lost_bell'
  };
  /* so many tents, whole keys: the texts' census reads them */
  const COUNT = { won: ['', 'you_one', 'you_two', 'you_three'], lost: ['', 'rival_one', 'rival_two', 'rival_three'] };
  /* a match that ended by the clock says how: the number of tents alone would not tell why it was over */
  const AHEAD = { regulation_ovations: 'rivals.rides.hype.v2.ui.end_reason_regulation_ovations', overtime_ovation: 'rivals.rides.hype.v2.ui.end_reason_overtime_ovation' };
  const say = key => L('rivals.rides.result.' + key);
  const back = name => ' style="background-image:url(' + R.Rules.still(name).src + ')"';
  function painted(made) {
    const end = made.tie ? 'draw' : (made.win ? 'won' : 'lost'), at = made.reason;
    const natural = at === 'second_ovation' || at === 'overtime_ovation' || at === 'regulation_ovations' || at === 'final_tiebreak' || at === 'true_draw';
    /* Two tents each that fell in one moment end a match by health before the time is up: no bell has rung then. */
    const bell = !made.tie && !made.early && (at === 'regulation_ovations' || at === 'final_tiebreak') ? '_bell' : '';
    const tents = made.win ? made.tents : made.against;
    const why = made.tie ? (at === 'true_draw' ? esc(say('same_health')) : '')
      : made.left && at === 'final_tiebreak' ? '<span>' + esc(made.early ? L('rivals.rides.hype.v2.ui.total_open_stage_hype') : say('bell_health')) + '</span> <b class="num" dir="ltr">' + esc(made.left.selfText) + ' <i aria-hidden="true">' + (made.win ? '&gt;' : '&lt;') + '</i> ' + esc(made.left.rivalText) + '</b>'
        : AHEAD[at] ? esc(L(AHEAD[at])) : COUNT[end][tents] ? esc(say(COUNT[end][tents])) : '';
    return {
      end, line: natural ? say(LINE[end + bell]) : '',
      page: '<i class="rdm-page" aria-hidden="true"' + back('park-' + end) + '></i>',
      show: '<div class="rdm-show" aria-hidden="true"><i' + back('show-' + end) + '></i></div>',
      why: why ? '<div class="rdm-why">' + why + '</div>' : ''
    };
  }

  function knockouts(kos) {
    return L(pluralKey(kos, {
      one: 'rivals.rides.result.knockouts_one', few: 'rivals.rides.result.knockouts_few', many: 'rivals.rides.result.knockouts_many', other: 'rivals.rides.result.knockouts'
    }), { count: fmt(kos) });
  }

  /* The fighter that did most for the player: what it hit in all and whom it knocked out. */
  function bestHtml(rides, me) {
    const best = Array.isArray(rides?.best) ? rides.best[me] : null, card = best ? cardOf(best.card) : null;
    const damage = Math.round(Number(best?.damage || 0) / SHOW), kos = Math.max(0, Math.trunc(Number(best?.kos) || 0));
    if (!card || damage <= 0) return '';
    const knocked = kos ? knockouts(kos) : '';
    return '<div class="rdm-best" data-best-card="' + esc(card.id) + '" data-best="' + Number(best.card) + '">' + face(card)
      + '<span class="rdm-best-who"><span>' + esc(L('rivals.rides.result.best_fighter')) + '</span><b>' + esc(card.n) + '</b></span>'
      + '<span class="rdm-best-did"><span>' + esc(L('rivals.rides.result.damage', { n: fmt(damage) })) + '</span>' + (knocked ? '<span>' + esc(knocked) + '</span>' : '') + '</span></div>';
  }

  /* The tips the server can give, in whole sentences. What it does not name here is not said. */
  const TIP = {
    bare: t => L('rivals.rides.tip.bare', { s: fmt(t.n) }),
    waste: t => L('rivals.rides.tip.waste', { n: fmt(t.n) }),
    late: t => L('rivals.rides.tip.late', { s: fmt(t.n) }),
    onride: t => L('rivals.rides.tip.onride', { n: fmt(t.n) }),
    falls: () => L('rivals.rides.tip.falls'),
    apart: () => L('rivals.rides.tip.apart'),
    dear: () => L('rivals.rides.tip.dear'),
    notrick: () => L('rivals.rides.tip.notrick'),
    three: () => L('rivals.rides.tip.three'),
    win_here: () => L('rivals.rides.tip.win_here'),
    won: () => LR('rivals.ui.recap_tip_won')
  };
  function tipText(tip) {
    const say = tip && TIP[tip.kind], text = say ? say(tip) : '';
    return text && text.indexOf('rivals.') !== 0 ? text : '';
  }
  /* The server's list is the clearest first; the kind this player read last time gives way when there is another. */
  function tip(list, last) {
    const can = (Array.isArray(list) ? list : []).filter(row => tipText(row));
    return can.find(row => row.kind !== last) || can[0] || null;
  }
  return { boardHtml, painted, bestHtml, knockouts, tip, tipText, health, clock };
})();

/* ---- rules.js ---- */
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

/* ---- story-words.js ---- */
/* The story of the two painters in every language (story.js). Written by tools/build_rivals_rides_texts.mjs; edit
   RichDog/Rivals/Content/Definitions/LocalizationRides. */
R.StoryWords = Object.freeze({
  "en": {"blue":"Blue!","goal_1":"Paint two rival tents to win.","goal_2":"The winner picks the park's color!","open_1":"The park opens tomorrow!","open_2":"Two circuses offered to paint it.","pick_1":"Bruno picked blue. Rocket picked red.","pick_2":"So they started a paint fight!","red":"Red!","title":"Paint the Park"},
  "ru": {"blue":"\u0421\u0438\u043d\u0438\u0439!","goal_1":"\u0420\u0430\u0441\u043a\u0440\u0430\u0441\u044c\u0442\u0435 \u0434\u0432\u0430 \u0448\u0430\u0442\u0440\u0430 \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a\u0430 \u0438 \u043f\u043e\u0431\u0435\u0434\u0438\u0442\u0435.","goal_2":"\u041f\u043e\u0431\u0435\u0434\u0438\u0442\u0435\u043b\u044c \u0432\u044b\u0431\u0435\u0440\u0435\u0442 \u0446\u0432\u0435\u0442 \u043f\u0430\u0440\u043a\u0430!","open_1":"\u041f\u0430\u0440\u043a \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0437\u0430\u0432\u0442\u0440\u0430!","open_2":"\u0420\u0430\u0441\u043a\u0440\u0430\u0441\u0438\u0442\u044c \u0435\u0433\u043e \u0432\u044b\u0437\u0432\u0430\u043b\u0438\u0441\u044c \u0434\u0432\u0430 \u0446\u0438\u0440\u043a\u0430.","pick_1":"\u0411\u0440\u0443\u043d\u043e \u0432\u044b\u0431\u0440\u0430\u043b \u0441\u0438\u043d\u0438\u0439. \u041a\u0440\u043e\u043b\u0438\u043a \u0432\u044b\u0431\u0440\u0430\u043b \u043a\u0440\u0430\u0441\u043d\u044b\u0439.","pick_2":"\u0418 \u043d\u0430\u0447\u0430\u043b\u0441\u044f \u0431\u043e\u0439 \u043a\u0440\u0430\u0441\u043a\u0430\u043c\u0438!","red":"\u041a\u0440\u0430\u0441\u043d\u044b\u0439!","title":"\u0420\u0430\u0441\u043a\u0440\u0430\u0441\u044c \u043f\u0430\u0440\u043a"},
  "zh": {"blue":"\u84dd\u8272\uff01","goal_1":"\u6d82\u6ee1\u5bf9\u624b\u7684\u4e24\u4e2a\u5e10\u7bf7\u5c31\u80fd\u8d62\u3002","goal_2":"\u8d62\u5bb6\u6765\u9009\u4e50\u56ed\u7684\u989c\u8272\uff01","open_1":"\u4e50\u56ed\u660e\u5929\u5c31\u8981\u5f00\u95e8\u4e86\uff01","open_2":"\u4e24\u4e2a\u9a6c\u620f\u56e2\u90fd\u60f3\u6765\u6d82\u8272\u3002","pick_1":"\u5e03\u9c81\u8bfa\u9009\u84dd\u8272\u3002\u706b\u7bad\u5154\u9009\u7ea2\u8272\u3002","pick_2":"\u4e8e\u662f\u989c\u6599\u5927\u6218\u5f00\u59cb\u4e86\uff01","red":"\u7ea2\u8272\uff01","title":"\u5f69\u7ed8\u4e50\u56ed"},
  "ar": {"blue":"\u0623\u0632\u0631\u0642!","goal_1":"\u0644\u0648\u0651\u0646 \u062e\u064a\u0645\u062a\u064a\u0646 \u0644\u0645\u0646\u0627\u0641\u0633\u0643 \u0644\u062a\u0641\u0648\u0632.","goal_2":"\u0627\u0644\u0641\u0627\u0626\u0632 \u064a\u062e\u062a\u0627\u0631 \u0644\u0648\u0646 \u0627\u0644\u0645\u0646\u062a\u0632\u0647!","open_1":"\u0627\u0644\u0645\u0646\u062a\u0632\u0647 \u064a\u0641\u062a\u062d \u0623\u0628\u0648\u0627\u0628\u0647 \u063a\u062f\u064b\u0627!","open_2":"\u0633\u064a\u0631\u0643\u0627\u0646 \u064a\u0631\u064a\u062f\u0627\u0646 \u062a\u0644\u0648\u064a\u0646\u0647.","pick_1":"\u0627\u062e\u062a\u0627\u0631 \u0628\u0631\u0648\u0646\u0648 \u0627\u0644\u0623\u0632\u0631\u0642. \u0648\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0623\u0631\u0646\u0628 \u0627\u0644\u0623\u062d\u0645\u0631.","pick_2":"\u0648\u0647\u0643\u0630\u0627 \u0628\u062f\u0623\u062a \u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646!","red":"\u0623\u062d\u0645\u0631!","title":"\u0644\u0648\u0651\u0646 \u0627\u0644\u0645\u0646\u062a\u0632\u0647"},
  "de": {"blue":"Blau!","goal_1":"Bemale zwei Zelte des Rivalen und gewinne.","goal_2":"Der Sieger wählt die Farbe des Parks!","open_1":"Morgen öffnet der Park!","open_2":"Zwei Zirkusse wollen ihn bemalen.","pick_1":"Bruno will Blau. Der Hase will Rot.","pick_2":"Und schon fliegt die Farbe!","red":"Rot!","title":"Bemal den Park"},
  "fr": {"blue":"Bleu !","goal_1":"Peins deux tentes rivales pour gagner.","goal_2":"Le gagnant choisit la couleur du parc !","open_1":"Le parc ouvre demain !","open_2":"Deux cirques veulent le peindre.","pick_1":"Bruno choisit le bleu. Le lapin, le rouge.","pick_2":"Et la bataille de peinture commence !","red":"Rouge !","title":"Peins le parc"},
  "es": {"blue":"¡Azul!","goal_1":"Pinta dos carpas rivales para ganar.","goal_2":"¡Quien gane elige el color del parque!","open_1":"¡El parque abre mañana!","open_2":"Dos circos se ofrecieron a pintarlo.","pick_1":"Bruno eligió azul. El conejo eligió rojo.","pick_2":"¡Y empezó la guerra de pintura!","red":"¡Rojo!","title":"Pinta el parque"},
  "it": {"blue":"Blu!","goal_1":"Dipingi due tendoni rivali per vincere.","goal_2":"Chi vince sceglie il colore del parco!","open_1":"Il parco apre domani!","open_2":"Due circhi vogliono dipingerlo.","pick_1":"Bruno sceglie il blu. Il coniglio, il rosso.","pick_2":"E inizia la battaglia di vernice!","red":"Rosso!","title":"Dipingi il parco"},
  "tr": {"blue":"Mavi!","goal_1":"Kazanmak için iki rakip çad\u0131r\u0131 boya.","goal_2":"Park\u0131n rengini kazanan seçer!","open_1":"Park yar\u0131n aç\u0131l\u0131yor!","open_2":"\u0130ki sirk onu boyamak istiyor.","pick_1":"Bruno maviyi seçti. Tav\u015fan k\u0131rm\u0131z\u0131y\u0131 seçti.","pick_2":"Ve boya sava\u015f\u0131 ba\u015flad\u0131!","red":"K\u0131rm\u0131z\u0131!","title":"Park\u0131 Boya"},
  "pt": {"blue":"Azul!","goal_1":"Pinte duas tendas rivais para vencer.","goal_2":"Quem vencer escolhe a cor do parque!","open_1":"O parque abre amanhã!","open_2":"Dois circos se ofereceram para pintá-lo.","pick_1":"Bruno escolheu azul. O coelho, vermelho.","pick_2":"E começou a guerra de tinta!","red":"Vermelho!","title":"Pinte o parque"},
  "vi": {"blue":"Xanh!","goal_1":"S\u01a1n hai l\u1ec1u c\u1ee7a \u0111\u1ed1i th\u1ee7 \u0111\u1ec3 th\u1eafng.","goal_2":"Ng\u01b0\u1eddi th\u1eafng ch\u1ecdn màu cho công viên!","open_1":"Ngày mai công viên m\u1edf c\u1eeda!","open_2":"Hai r\u1ea1p xi\u1ebfc mu\u1ed1n s\u01a1n công viên.","pick_1":"Bruno ch\u1ecdn xanh. Th\u1ecf ch\u1ecdn \u0111\u1ecf.","pick_2":"Th\u1ebf là tr\u1eadn chi\u1ebfn s\u01a1n b\u1eaft \u0111\u1ea7u!","red":"\u0110\u1ecf!","title":"S\u01a1n Công Viên"},
  "id": {"blue":"Biru!","goal_1":"Cat dua tenda rival untuk menang.","goal_2":"Pemenang memilih warna taman!","open_1":"Taman dibuka besok!","open_2":"Dua sirkus ingin mengecatnya.","pick_1":"Bruno memilih biru. Kelinci memilih merah.","pick_2":"Lalu perang cat pun dimulai!","red":"Merah!","title":"Cat Tamannya"},
  "ms": {"blue":"Biru!","goal_1":"Cat dua khemah pesaing untuk menang.","goal_2":"Pemenang memilih warna taman!","open_1":"Taman dibuka esok!","open_2":"Dua sarkas mahu mengecatnya.","pick_1":"Bruno memilih biru. Arnab memilih merah.","pick_2":"Lalu bermulalah perang cat!","red":"Merah!","title":"Cat Taman"},
  "tl": {"blue":"Asul!","goal_1":"Pinturahan ang dalawang tolda ng karibal para manalo.","goal_2":"Ang panalo ang pipili ng kulay ng parke!","open_1":"Bukas na ang bukas ng parke!","open_2":"Dalawang sirko ang gustong magpintura nito.","pick_1":"Asul ang pinili ni Bruno. Pula ang sa kuneho.","pick_2":"Kaya nagsimula ang labanan ng pintura!","red":"Pula!","title":"Pinturahan ang Parke"},
  "hi": {"blue":"\u0928\u0940\u0932\u093e!","goal_1":"\u091c\u0940\u0924\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0924\u093f\u0926\u094d\u0935\u0902\u0926\u094d\u0935\u0940 \u0915\u0947 \u0926\u094b \u0924\u0902\u092c\u0942 \u0930\u0902\u0917\u094b\u0964","goal_2":"\u091c\u094b \u091c\u0940\u0924\u0947\u0917\u093e, \u0935\u0939\u0940 \u092a\u093e\u0930\u094d\u0915 \u0915\u093e \u0930\u0902\u0917 \u091a\u0941\u0928\u0947\u0917\u093e!","open_1":"\u092a\u093e\u0930\u094d\u0915 \u0915\u0932 \u0916\u0941\u0932\u0947\u0917\u093e!","open_2":"\u0926\u094b \u0938\u0930\u094d\u0915\u0938 \u0909\u0938\u0947 \u0930\u0902\u0917\u0928\u093e \u091a\u093e\u0939\u0924\u0947 \u0939\u0948\u0902\u0964","pick_1":"\u092c\u094d\u0930\u0942\u0928\u094b \u0928\u0947 \u0928\u0940\u0932\u093e \u091a\u0941\u0928\u093e\u0964 \u0916\u0930\u0917\u094b\u0936 \u0928\u0947 \u0932\u093e\u0932 \u091a\u0941\u0928\u093e\u0964","pick_2":"\u0914\u0930 \u0930\u0902\u0917\u094b\u0902 \u0915\u0940 \u0932\u0921\u093c\u093e\u0908 \u0936\u0941\u0930\u0942 \u0939\u094b \u0917\u0908!","red":"\u0932\u093e\u0932!","title":"\u092a\u093e\u0930\u094d\u0915 \u0930\u0902\u0917\u094b"},
  "uk": {"blue":"\u0421\u0438\u043d\u0456\u0439!","goal_1":"\u0420\u043e\u0437\u0444\u0430\u0440\u0431\u0443\u0439\u0442\u0435 \u0434\u0432\u0430 \u043d\u0430\u043c\u0435\u0442\u0438 \u0441\u0443\u043f\u0435\u0440\u043d\u0438\u043a\u0430 \u0439 \u043f\u0435\u0440\u0435\u043c\u043e\u0436\u0456\u0442\u044c.","goal_2":"\u041f\u0435\u0440\u0435\u043c\u043e\u0436\u0435\u0446\u044c \u043e\u0431\u0435\u0440\u0435 \u043a\u043e\u043b\u0456\u0440 \u043f\u0430\u0440\u043a\u0443!","open_1":"\u041f\u0430\u0440\u043a \u0432\u0456\u0434\u043a\u0440\u0438\u0432\u0430\u0454\u0442\u044c\u0441\u044f \u0437\u0430\u0432\u0442\u0440\u0430!","open_2":"\u0420\u043e\u0437\u0444\u0430\u0440\u0431\u0443\u0432\u0430\u0442\u0438 \u0439\u043e\u0433\u043e \u0437\u0433\u043e\u043b\u043e\u0441\u0438\u043b\u0438\u0441\u044f \u0434\u0432\u0430 \u0446\u0438\u0440\u043a\u0438.","pick_1":"\u0411\u0440\u0443\u043d\u043e \u043e\u0431\u0440\u0430\u0432 \u0441\u0438\u043d\u0456\u0439. \u041a\u0440\u043e\u043b\u0438\u043a \u043e\u0431\u0440\u0430\u0432 \u0447\u0435\u0440\u0432\u043e\u043d\u0438\u0439.","pick_2":"\u0406 \u043f\u043e\u0447\u0430\u0432\u0441\u044f \u0431\u0456\u0439 \u0444\u0430\u0440\u0431\u0430\u043c\u0438!","red":"\u0427\u0435\u0440\u0432\u043e\u043d\u0438\u0439!","title":"\u0420\u043e\u0437\u0444\u0430\u0440\u0431\u0443\u0439 \u043f\u0430\u0440\u043a"},
  "fa": {"blue":"\u0622\u0628\u06cc!","goal_1":"\u0628\u0631\u0627\u06cc \u0628\u0631\u062f\u0646\u060c \u062f\u0648 \u062e\u06cc\u0645\u0647 \u0631\u0642\u06cc\u0628 \u0631\u0627 \u0631\u0646\u06af \u06a9\u0646.","goal_2":"\u0628\u0631\u0646\u062f\u0647 \u0631\u0646\u06af \u067e\u0627\u0631\u06a9 \u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u06cc\u200c\u06a9\u0646\u062f!","open_1":"\u067e\u0627\u0631\u06a9 \u0641\u0631\u062f\u0627 \u0628\u0627\u0632 \u0645\u06cc\u200c\u0634\u0648\u062f!","open_2":"\u062f\u0648 \u0633\u06cc\u0631\u06a9 \u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u0646\u062f \u0631\u0646\u06af\u0634 \u06a9\u0646\u0646\u062f.","pick_1":"\u0628\u0631\u0648\u0646\u0648 \u0622\u0628\u06cc \u0631\u0627 \u0628\u0631\u062f\u0627\u0634\u062a. \u062e\u0631\u06af\u0648\u0634 \u0642\u0631\u0645\u0632 \u0631\u0627 \u0628\u0631\u062f\u0627\u0634\u062a.","pick_2":"\u0648 \u062c\u0646\u06af \u0631\u0646\u06af\u200c\u0647\u0627 \u0634\u0631\u0648\u0639 \u0634\u062f!","red":"\u0642\u0631\u0645\u0632!","title":"\u067e\u0627\u0631\u06a9 \u0631\u0627 \u0631\u0646\u06af \u06a9\u0646"},
  "ko": {"blue":"\ud30c\ub791!","goal_1":"\uc0c1\ub300 \ud150\ud2b8 \ub450 \uac1c\ub97c \uce60\ud558\uba74 \uc774\uaca8\uc694.","goal_2":"\uc774\uae34 \ucabd\uc774 \uacf5\uc6d0\uc758 \uc0c9\uc744 \uace8\ub77c\uc694!","open_1":"\ub0b4\uc77c \uacf5\uc6d0\uc774 \ubb38\uc744 \uc5f4\uc5b4\uc694!","open_2":"\uc11c\ucee4\uc2a4 \ub450 \ud300\uc774 \uce60\ud558\uaca0\ub2e4\uace0 \ub098\uc130\uc5b4\uc694.","pick_1":"\ube0c\ub8e8\ub178\ub294 \ud30c\ub791. \ud1a0\ub07c\ub294 \ube68\uac15.","pick_2":"\uadf8\ub798\uc11c \ud398\uc778\ud2b8 \ub300\uacb0\uc774 \uc2dc\uc791\ub410\uc5b4\uc694!","red":"\ube68\uac15!","title":"\uacf5\uc6d0\uc744 \uce60\ud574\uc694"},
  "ja": {"blue":"\u9752\uff01","goal_1":"\u76f8\u624b\u306e\u30c6\u30f3\u30c8\u3092\u3075\u305f\u3064\u5857\u308c\u3070\u52dd\u3061\u3002","goal_2":"\u52dd\u3063\u305f\u307b\u3046\u304c\u30d1\u30fc\u30af\u306e\u8272\u3092\u6c7a\u3081\u308b\uff01","open_1":"\u30d1\u30fc\u30af\u306f\u660e\u65e5\u30aa\u30fc\u30d7\u30f3\uff01","open_2":"\u5857\u308a\u305f\u3044\u30b5\u30fc\u30ab\u30b9\u304c\u3075\u305f\u3064\u3002","pick_1":"\u30d6\u30eb\u30fc\u30ce\u306f\u9752\u3002\u30e9\u30d3\u30c3\u30c8\u306f\u8d64\u3002","pick_2":"\u3053\u3046\u3057\u3066\u5857\u308a\u5408\u3044\u304c\u59cb\u307e\u3063\u305f\uff01","red":"\u8d64\uff01","title":"\u30d1\u30fc\u30af\u3092\u5857\u308d\u3046"},
  "pl": {"blue":"Niebieski!","goal_1":"Pomaluj dwa namioty rywala, aby wygra\u0107.","goal_2":"Zwyci\u0119zca wybiera kolor parku!","open_1":"Park otwiera si\u0119 jutro!","open_2":"Dwa cyrki chc\u0105 go pomalowa\u0107.","pick_1":"Bruno wybra\u0142 niebieski. Królik wybra\u0142 czerwony.","pick_2":"I tak zacz\u0119\u0142a si\u0119 bitwa na farby!","red":"Czerwony!","title":"Pomaluj park"},
  "nl": {"blue":"Blauw!","goal_1":"Verf twee tenten van je rivaal en win.","goal_2":"De winnaar kiest de kleur van het park!","open_1":"Het park gaat morgen open!","open_2":"Twee circussen willen het verven.","pick_1":"Bruno koos blauw. Het konijn koos rood.","pick_2":"En toen begon het verfgevecht!","red":"Rood!","title":"Verf het park"},
  "th": {"blue":"\u0e19\u0e49\u0e33\u0e40\u0e07\u0e34\u0e19!","goal_1":"\u0e17\u0e32\u0e2a\u0e35\u0e40\u0e15\u0e47\u0e19\u0e17\u0e4c\u0e04\u0e39\u0e48\u0e41\u0e02\u0e48\u0e07\u0e2a\u0e2d\u0e07\u0e2b\u0e25\u0e31\u0e07\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e0a\u0e19\u0e30","goal_2":"\u0e1c\u0e39\u0e49\u0e0a\u0e19\u0e30\u0e44\u0e14\u0e49\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e2a\u0e35\u0e02\u0e2d\u0e07\u0e2a\u0e27\u0e19\u0e2a\u0e19\u0e38\u0e01!","open_1":"\u0e1e\u0e23\u0e38\u0e48\u0e07\u0e19\u0e35\u0e49\u0e2a\u0e27\u0e19\u0e2a\u0e19\u0e38\u0e01\u0e08\u0e30\u0e40\u0e1b\u0e34\u0e14\u0e41\u0e25\u0e49\u0e27!","open_2":"\u0e25\u0e30\u0e04\u0e23\u0e2a\u0e31\u0e15\u0e27\u0e4c\u0e2a\u0e2d\u0e07\u0e04\u0e13\u0e30\u0e2d\u0e22\u0e32\u0e01\u0e17\u0e32\u0e2a\u0e35\u0e43\u0e2b\u0e49","pick_1":"\u0e1a\u0e23\u0e39\u0e42\u0e19\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e2a\u0e35\u0e19\u0e49\u0e33\u0e40\u0e07\u0e34\u0e19 \u0e01\u0e23\u0e30\u0e15\u0e48\u0e32\u0e22\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e2a\u0e35\u0e41\u0e14\u0e07","pick_2":"\u0e28\u0e36\u0e01\u0e2a\u0e32\u0e14\u0e2a\u0e35\u0e08\u0e36\u0e07\u0e40\u0e23\u0e34\u0e48\u0e21\u0e02\u0e36\u0e49\u0e19!","red":"\u0e41\u0e14\u0e07!","title":"\u0e17\u0e32\u0e2a\u0e35\u0e2a\u0e27\u0e19\u0e2a\u0e19\u0e38\u0e01"},
  "zh-Hant": {"blue":"\u85cd\u8272\uff01","goal_1":"\u5857\u6eff\u5c0d\u624b\u7684\u5169\u500b\u5e33\u7bf7\u5c31\u80fd\u8d0f\u3002","goal_2":"\u8d0f\u5bb6\u4f86\u9078\u6a02\u5712\u7684\u984f\u8272\uff01","open_1":"\u6a02\u5712\u660e\u5929\u5c31\u8981\u958b\u9580\u4e86\uff01","open_2":"\u5169\u500b\u99ac\u6232\u5718\u90fd\u60f3\u4f86\u5857\u8272\u3002","pick_1":"\u5e03\u9b6f\u8afe\u9078\u85cd\u8272\u3002\u706b\u7bad\u5154\u9078\u7d05\u8272\u3002","pick_2":"\u65bc\u662f\u984f\u6599\u5927\u6230\u958b\u59cb\u4e86\uff01","red":"\u7d05\u8272\uff01","title":"\u5f69\u7e6a\u6a02\u5712"},
  "sv": {"blue":"Blått!","goal_1":"Måla två av rivalens tält för att vinna.","goal_2":"Vinnaren väljer parkens färg!","open_1":"Parken öppnar i morgon!","open_2":"Två cirkusar vill måla den.","pick_1":"Bruno valde blått. Kaninen valde rött.","pick_2":"Och så började färgkriget!","red":"Rött!","title":"Måla parken"},
  "nb": {"blue":"Blått!","goal_1":"Mal to av rivalens telt for å vinne.","goal_2":"Vinneren velger fargen på parken!","open_1":"Parken åpner i morgen!","open_2":"To sirkus vil male den.","pick_1":"Bruno valgte blått. Kaninen valgte rødt.","pick_2":"Og så begynte malingskrigen!","red":"Rødt!","title":"Mal parken"},
  "da": {"blue":"Blå!","goal_1":"Mal to af rivalens telte for at vinde.","goal_2":"Vinderen vælger parkens farve!","open_1":"Parken åbner i morgen!","open_2":"To cirkusser vil male den.","pick_1":"Bruno valgte blå. Kaninen valgte rød.","pick_2":"Og så begyndte malerkrigen!","red":"Rød!","title":"Mal parken"},
  "he": {"blue":"\u05db\u05d7\u05d5\u05dc!","goal_1":"\u05e6\u05d1\u05e2\u05d5 \u05e9\u05e0\u05d9 \u05d0\u05d5\u05d4\u05dc\u05d9\u05dd \u05e9\u05dc \u05d4\u05d9\u05e8\u05d9\u05d1 \u05db\u05d3\u05d9 \u05dc\u05e0\u05e6\u05d7.","goal_2":"\u05d4\u05de\u05e0\u05e6\u05d7 \u05d1\u05d5\u05d7\u05e8 \u05d0\u05ea \u05e6\u05d1\u05e2 \u05d4\u05e4\u05d0\u05e8\u05e7!","open_1":"\u05d4\u05e4\u05d0\u05e8\u05e7 \u05e0\u05e4\u05ea\u05d7 \u05de\u05d7\u05e8!","open_2":"\u05e9\u05e0\u05d9 \u05e7\u05e8\u05e7\u05e1\u05d9\u05dd \u05e8\u05d5\u05e6\u05d9\u05dd \u05dc\u05e6\u05d1\u05d5\u05e2 \u05d0\u05d5\u05ea\u05d5.","pick_1":"\u05d1\u05e8\u05d5\u05e0\u05d5 \u05d1\u05d7\u05e8 \u05d1\u05db\u05d7\u05d5\u05dc. \u05d4\u05d0\u05e8\u05e0\u05d1 \u05d1\u05d7\u05e8 \u05d1\u05d0\u05d3\u05d5\u05dd.","pick_2":"\u05d5\u05db\u05da \u05d4\u05ea\u05d7\u05d9\u05dc \u05e7\u05e8\u05d1 \u05d4\u05e6\u05d1\u05e2\u05d9\u05dd!","red":"\u05d0\u05d3\u05d5\u05dd!","title":"\u05e6\u05d5\u05d1\u05e2\u05d9\u05dd \u05d0\u05ea \u05d4\u05e4\u05d0\u05e8\u05e7"},
  "fi": {"blue":"Sininen!","goal_1":"Voita maalaamalla kaksi vastustajan telttaa.","goal_2":"Voittaja valitsee puiston värin!","open_1":"Puisto avataan huomenna!","open_2":"Kaksi sirkusta haluaa maalata sen.","pick_1":"Bruno valitsi sinisen. Kani valitsi punaisen.","pick_2":"Ja niin alkoi maalisota!","red":"Punainen!","title":"Maalaa puisto"}
});

/* ---- story.js ---- */
/* THE STORY OF THE TWO PAINTERS (the owner's handoff, 2026-12-27): the park opens tomorrow, Bruno picked blue, Rocket picked
   red, and whoever paints two rival tents wins. That goal, the tents and Start are there from its first frame on; round them
   nine seconds that go round, three to a sentence. Two pages are made of it, both by rivals.js:
     - the first page of a new player whose match this is ("the new welcome screen", the owner, 2026-12-27; openWelcomePage),
       with the language, Start and "I've played before" of today's: page({ head, name, foot }), their markup (the
       painting has the game's name in it; where only its middle shows, the name stands over it);
     - for everybody else once a device, right before their first tent match, while it loads behind (RidesStory): page().
   This file has its pictures, its words in every language (there is no account to ask the server's texts with on a first page)
   and its page. Everything that moves is a style's own animation (rivals-rides.css, .rdm-story), so nothing of it runs in
   this script. */
R.Story = (() => {
  'use strict';
  const { L, esc, activeLocale } = R.app;
  const { still } = R.Rules;
  const PICTURES = ['story-park', 'story-bruno', 'story-rocket', 'story-tent-red', 'story-tent-blue'], LATE_MS = 2500;
  let coming = null;
  const picture = name => { const im = new Image(); im.decoding = 'async'; im.src = still(name).src; return im.decode().then(() => im); };
  /* Its pictures, decoded before it is shown: about 220 KB. One that fails is asked for again by the next ask. The splash on a
     tent tells nothing by itself, so nobody waits for it. */
  function ready() {
    if (coming) return coming;
    picture('splat-blue').then(im => { ready.splash = im; }, () => {});
    coming = Promise.all(PICTURES.map(picture)).then(list => { ready.held = list; return true; }, () => { coming = null; return false; });
    return coming;
  }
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
     the first page of a new player, whose pictures may still be on their way: they come up as they are in. */
  function page(own) {
    const node = document.createElement('div');
    node.className = 'rdm-story' + (own ? ' rdm-st-own' : '');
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
        + '<div class="rdm-st-dots" aria-hidden="true"><i></i><i></i><i></i></div>' + (own ? own.foot : '')
      + '</div></div>';
    /* (and one that hangs keeps none of the others away: after LATE_MS each comes up as it is in) */
    if (own && !ready.held) { node.classList.add('rdm-st-late'); const up = () => node.classList.remove('rdm-st-late'); ready().then(up, up); setTimeout(up, LATE_MS); }
    measured(node);
    return node;
  }
  /* The same page in the language chosen since: its words change where they stand (rivals.js, awaitLaunchWords). */
  function reword(node) { for (const n of node.querySelectorAll('[data-say]')) n.textContent = words(n.dataset.say); }
  return { ready, page, reword };
})();

/* ---- install.js ---- */
/* What the module answers its page (rivals.js, ridesModuleAdopt): every piece hangs on R. */
R.engines = { Rides: R };

return R.engines||{Rides:R};
};
globalThis.__HYPE_RIVALS_ROUTE_RIDES__ = "RIVALS_ROUTE_RIDES_V8";
})();
/* RIVALS_ROUTE_RIDES_V8 */
