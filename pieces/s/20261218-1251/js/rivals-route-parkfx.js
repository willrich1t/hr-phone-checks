if(window.piecesBench.arm){
/* ============================================================================
   HYPE RIVALS: the park match effects, a module of rivals.js (owner ruling D-208, 2026-11-20).
   Every event of docs/specs/2026-11-19-park-match-art-handoff/effects-plan.md, as the park match canvas plays it
   (fx.js in docs/claude-artifacts/Je5vighNLxgcZfYeGvT2Kv/), played on the park match board from the server's events
   and never ahead of them: presentation only, pointer-transparent, never changing a timing, a target or what a player
   is told, and under Reduce Motion the result at once, in stills that fade (THE STILL RESULT). It plays only on a surface where the park
   match board is switched on (D-206) and only beside the park board's own module (rivals-route-park.js), whose
   pictures it resolves (ParkBoard.art). On the park board it takes the place of the game's own Trick and spawn effects
   (rivals-route-fx.js), which rivals.js stands down there.
   rivals.js asks for this file only on such a surface (parkModuleAsk), through the preloader (ensureRouteModule), at
   the content address the core-script manifest names under `modules` and under its SRI digest. It defines one install
   function and its generation, and nothing else; install answers the engine, which rivals.js holds from then on
   (parkFxModuleAdopt). Edit it as part of rivals.js: any edit of this file moves its marker, RIVALS_ROUTE_PARKFX_Vn,
   here and in ROUTE_MODULES, so a copy of one deploy never runs beside rivals.js from another.

   HOW IT PLAYS. One canvas (.pfx-c), laid in #m-board above the tiles and reaching over the whole match screen, so a
   prop can leave the hand and gold stars can reach the HUD; it takes no pointer, its resolution is capped at 2 device
   pixels per CSS pixel, and it is hidden while nothing plays. Every picture comes from two sprite sheets: the effects
   atlas of round 8 (fx/fx-0.webp, FRAMES) and the round-6 particle sheet (live/fx.webp, SHEET6). No DOM per particle.
   rivals.js calls frame(S) on the clock's frame with the match projection (S.m), the board measured when the cards
   were seated (S.G), the match clock and Reduce Motion. Each pass's projection is new, so this view keeps its own
   state, keyed by the ids of the server's events and the uids of the bodies: an event plays once, on first sight, and
   a board redraw changes nothing. The events it plays from, and nothing else:
     - a Trick cast: the projection's pending_tricks (the server's cast). Its prop may fly between the cast and its due
       instant because the cast is the server's event; the hit, the chain and the payoff wait for the resolution
       events (trick_resolved, act_cut, act_frozen, act_startled, act_moved, act_encored, crowd_pop_resolved) and a
       fizzle for trick_fizzled. A prop that arrives first hovers on its target until they come.
     - an Entrance: a body first seen entering (the server's snapshot), its burst at act_settled + burst_resolved;
     - an attraction's pulse, a spawn and a Finale: pulse_resolved, spawn_resolved, finale_resolved;
     - an exit: act_died with the projection's departure (natural, cut, ko, toll, a Finale, frozen);
     - the statuses a body holds (frozen, startled, shield, sneak, slip, crescendo, amp, low Show Time): its own state
       on the wire, drawn while it holds, a still frame under Reduce Motion;
     - a Zone: the projection's zones; the Ovation: its stage_won (announces); a side at 80% of the Crowd: the stage's
       meters; the phase banners and the last ten seconds: the match clock and the HUD's own phase words.
   The numbers and words stay the document's (the cut chips, FIZZLED, the phase beside the clock): this view prints
   none of its own; a new phase swells the HUD's own phase label (D-209: no banner across the board). The one text it
   draws is each act's per-second +N on its way to the rail (D-210, the Hype flow), in the very words rivals.js hands
   it for the classic board's bubble.
   Budget (client_performance_gates, the plan's principle 7): at most 60 particles per effect, 160 on screen with the
   statuses counted in, cosmetic sparkles skipped above 140, at most 6 decals a stage (the oldest fading first).
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.parkfx=function install(app){
const pieces=window.piecesBench;pieces.mode=1;
/* ---------- the pictures ---------- */
/* The 104 painted pieces of round 8 on one atlas page, as build/fx_assets.py packed them: [page, x, y, w, h, ox, oy,
   W, H] (the trimmed rectangle on the page, its offset in its untrimmed W x H box). */
const FRAMES={"aim-ring-blue":[0,0,1009,238,102,25,21,288,144],"aim-ring-red":[0,240,1009,238,102,25,21,288,144],"applause-star-blue":[0,198,1113,64,63,4,4,72,72],"applause-star-gold":[0,264,1113,64,63,4,4,72,72],"applause-star-red":[0,330,1113,64,63,4,4,72,72],"badge-amp":[0,1677,1009,64,64,4,4,72,72],"badge-anchor":[0,1743,1009,64,64,4,4,72,72],"badge-crescendo":[0,1809,1009,64,64,4,4,72,72],"badge-frozen":[0,1875,1009,64,64,4,4,72,72],"badge-shield":[0,1941,1009,64,64,4,4,72,72],"badge-slip":[0,0,1113,64,64,4,4,72,72],"badge-sneak":[0,66,1113,64,64,4,4,72,72],"badge-startled":[0,132,1113,64,64,4,4,72,72],"balloon-scraps":[0,1752,1113,58,43,3,10,64,64],"confetti-cannon":[0,830,874,109,111,9,8,128,128],"crack-floor":[0,720,1009,234,99,27,22,288,144],"crate":[0,1154,514,140,164,26,14,192,192],"crate-board-1":[0,1624,1179,88,24,4,12,96,48],"crate-board-2":[0,1714,1179,87,20,5,14,96,48],"crate-board-3":[0,516,1113,88,60,4,18,96,96],"crowd-pop-plaque":[0,1320,874,109,103,9,12,128,128],"dizzy-star":[0,830,1179,36,36,0,0,36,36],"drape-panel-blue":[0,303,0,150,490,21,43,192,576],"drape-panel-red":[0,455,0,150,490,21,43,192,576],"flame-swirl":[0,877,0,124,276,18,22,160,320],"frost-burst":[0,407,514,194,181,15,22,224,224],"frost-floor":[0,956,1009,234,98,27,23,288,144],"fx-dust-1":[0,416,874,132,120,14,20,160,160],"fx-dust-2":[0,550,874,138,116,11,22,160,160],"fx-dust-ring":[0,1431,874,242,102,23,21,288,144],"fx-flare":[0,0,514,221,196,17,30,256,256],"fx-floor-pool":[0,1675,874,242,102,23,21,288,144],"fx-glow":[0,1828,0,216,216,20,20,256,256],"fx-gold-dust":[0,606,1113,80,59,8,18,96,96],"fx-ground-ring":[0,941,874,244,104,22,20,288,144],"fx-ray":[0,1812,1113,221,40,16,12,256,64],"fx-ring":[0,1606,0,220,220,18,18,256,256],"fx-smoke-1":[0,1187,874,131,104,14,28,160,160],"fx-smoke-2":[0,302,874,112,130,24,15,160,160],"fx-smoke-3":[0,655,1179,141,38,9,61,160,160],"fx-sparkle-gold":[0,1093,1113,40,54,12,5,64,64],"fx-spotlight":[0,743,0,132,276,14,22,160,320],"fx-starburst":[0,223,514,182,187,21,18,224,224],"fx-streak":[0,1034,1179,214,31,21,17,256,64],"fx-trail":[0,1327,1113,232,48,13,8,256,64],"ice-block-back":[0,168,712,128,160,13,16,154,192],"ice-block-front":[0,298,712,127,160,13,16,154,192],"ice-shard-1":[0,1135,1113,46,52,5,2,56,56],"ice-shard-2":[0,1561,1113,47,48,5,4,56,56],"ice-shard-3":[0,474,1179,42,40,6,8,56,56],"lift-ring":[0,480,1009,238,101,25,22,288,144],"lock-reticle":[0,0,874,134,133,13,14,160,160],"magnet-beam":[0,607,0,134,282,13,19,160,320],"note-1":[0,1229,1113,42,52,7,2,56,56],"note-2":[0,1273,1113,52,49,2,3,56,56],"phase-banner":[0,757,712,494,140,73,10,640,160],"phase-banner-red":[0,1253,712,494,140,73,10,640,160],"popcorn-1":[0,906,1179,36,34,0,1,36,36],"popcorn-2":[0,868,1179,36,36,0,0,36,36],"popcorn-3":[0,944,1179,36,34,0,1,36,36],"prop-air-horn":[0,1192,1009,164,98,14,47,192,192],"prop-bouquet":[0,1296,514,134,164,29,14,192,192],"prop-glove":[0,136,874,164,130,14,31,192,192],"prop-ice-pop":[0,769,514,124,166,35,13,192,192],"prop-life-ring":[0,0,712,166,160,13,16,192,192],"prop-magnet":[0,603,514,164,166,14,13,192,192],"prop-parade-drum":[0,427,712,166,152,13,20,192,192],"prop-popcorn-bucket":[0,1432,514,134,164,29,14,192,192],"prop-snowball":[0,1698,514,164,163,14,14,192,192],"prop-speaker":[0,895,514,100,166,46,13,192,192],"prop-spotlight":[0,1568,514,128,164,32,14,192,192],"prop-spring":[0,1654,1113,96,44,0,2,96,48],"prop-water-balloon":[0,997,514,155,164,18,14,192,192],"puddle":[0,1358,1009,159,69,16,13,192,96],"ribbon-left":[0,171,1179,163,40,15,4,192,48],"ribbon-right":[0,0,1179,169,40,11,4,192,48],"rose":[0,688,1113,70,56,6,12,80,80],"scorch":[0,1519,1009,156,66,18,15,192,96],"shield-dome":[0,1864,514,132,163,11,14,154,192],"shield-shard-1":[0,1183,1113,44,52,5,2,56,56],"shield-shard-2":[0,982,1179,50,32,2,11,56,56],"sneak-wisp-1":[0,336,1179,136,40,11,26,160,80],"sneak-wisp-2":[0,518,1179,135,39,12,26,160,80],"snow-chunk-1":[0,1610,1113,42,46,3,1,48,48],"snow-chunk-2":[0,1250,1179,42,31,3,8,48,48],"snow-vortex":[0,1359,0,245,239,21,24,288,288],"splash-crown":[0,595,712,160,146,16,22,192,192],"stink-puff-1":[0,690,874,138,116,11,22,160,160],"stink-puff-2":[0,1869,712,139,138,10,11,160,160],"stink-puff-3":[0,1749,712,118,139,22,10,160,160],"streamer-blue":[0,1294,1179,98,30,7,13,112,56],"streamer-gold":[0,1394,1179,98,30,7,13,112,56],"streamer-red":[0,1494,1179,98,30,7,13,112,56],"the-hook":[0,1003,0,105,259,7,31,120,320],"ticket-blue":[0,760,1113,109,54,10,5,128,64],"ticket-gold":[0,871,1113,109,54,10,5,128,64],"ticket-red":[0,982,1113,109,54,10,5,128,64],"ticket-stub-blue":[0,396,1113,58,63,7,5,72,72],"ticket-stub-red":[0,456,1113,58,63,7,5,72,72],"water-drop-1":[0,798,1179,30,38,5,1,40,40],"water-drop-2":[0,1594,1179,28,30,6,5,40,40],"wave-crest":[0,1110,0,247,251,20,18,288,288],"zone-amp":[0,167,0,134,512,18,0,171,512],"zone-stink":[0,0,0,165,512,3,0,171,512]};
const ATLAS_PAGE='fx/fx-0.webp';
/* The round-6 particle sheet the live scenes share (SCENES.fx on the canvas). */
const SHEET6=Object.freeze({src:'live/fx.webp',names:['bubble','confetti-a','confetti-b','confetti-c','ember','firefly-glow','leaf-autumn','leaf-green','petal-pink','sky-lantern','snowflake','spark-neon','steam-puff'],size:64,pitch:66});
/* (the crown medallion the match end stood over the result went on 2026-12-10, endShow: the effects draw no medallion,
   so they ask for none; the park board still draws it on each stage's crown) */
const PICS=Object.freeze([ATLAS_PAGE,SHEET6.src]);
const BUDGET=Object.freeze({perEffect:60,onScreen:160,cosmeticAbove:140,decalsPerStage:6,dpr:2});
const DEFAULT_ART=path=>'/img/rivals/park/'+String(path||'');
/* One image per URL for the page (two views of one match share it), decoded once. */
const IMAGES=new Map();
/* ---- THE TINTED COPIES, ONCE A PAGE (2026-12-03, the owner's iPhone 13 videos of the card dialog: "the frame rate is
   also awful ... Both in-match and card info dialog") ----
   Each view made its own tinted copies of the atlas's glows and trails (48 small canvases, each handed to the GPU as a
   bitmap) and its own sheet of the Amp's beads, in one task 400 ms after it went up: 70 to 90 ms of the page at a weak
   phone's pace, measured in the cloud. A card dialog's replay puts a view up for every case it plays and every card it
   steps to, so the dialog paid it again every few seconds. They are made from the atlas page alone, one picture a page
   (picture()), so the views share them: kept for the picture they were made from (TINTS_OF), and made again when it is
   decoded again (PICTURES LOST) or the beads are asked at another resolution. Every copy is the same pixels. */
const TINTS=new Map();
let TINTS_OF=null,BEADS=null;
/* ---- THE EFFECTS ON THE GPU SURFACE (the match renderer wave, 2026-12-12; plan
   docs/specs/2026-12-11-match-renderer, D2, D3, D4) ----
   A view may be given the board's Surface (opts.surface, rivals.js: the same one the park view draws on). With none,
   and on a board that draws no canvas of this view's in its scene, every canvas here is the document's own and this
   module runs as it did before the port. With the GPU Surface a canvas of the effects' is a named layer of the
   page's one WebGL scene where the park view says its place in today's stacking is in the scene (fxOnScene: the rule
   stands in the park module alone): the canvas keeps its place, size, stacking and visibility in the page, which the
   scene reads, and its context is the Surface's Painter, which records the same 2D calls. First the canvas under the
   figures, pfx-u, with the board's pk-floor (the park module's SCENE_FX_UNDER, off: a board keeps today's canvases
   until the switch is turned on); the effects canvas itself, pfx-c, follows with pk-fig and pk-air.
   The Painter takes an off-screen canvas only as one the Surface made (its canvases carry a version, so a picture is
   uploaded again only when it was painted again). So from the first view of the page that draws a canvas of its own
   in the scene (makeView: fxOnScene) the copies kept for the page (TINTS, BEADS) are made through the Surface, as
   the park module's sprites are (its GPU_CANVAS), and the Trick engine is handed the same maker (TrickFx.canvases).
   To a 2D context they are the same canvases, asked for the same way, so a later board on today's canvases shows the
   same pixels; a page that never has such a view makes none of them. */
let GPU_CANVAS=null,GPU_PARTS=null;
const canvasOf=doc=>GPU_CANVAS?GPU_CANVAS(1,1):doc.createElement('canvas');
function gpuAdopt(surface){
  if(GPU_CANVAS||!surface||typeof surface.offscreen!=='function')return;
  GPU_CANVAS=(w,h)=>surface.offscreen(w,h);
  /* (THE ATLAS BY ITS FRAMES, below: said of the atlas the page holds now and of each one decoded later) */
  if(typeof surface.byParts==='function'){GPU_PARTS=img=>surface.byParts(img);for(const e of IMAGES.values())byParts(e);}
  /* (the copies made before it are made again through it) */
  TINTS.clear();TINTS_OF=null;BEADS=null;
}
/* THE ATLAS BY ITS FRAMES (the match renderer wave, 2026-12-13). Once an effects canvas is a layer of the scene the
   scene's picture store held the atlas page whole, 9.5 MB as the GPU holds it, for the few frames of it a match draws
   (a busy minute at 3x: 9 of them, 4% of the page). The Surface is told that the atlas is one (surface.byParts) and
   holds the frames drawn instead, each with the texels round it that a draw can reach, so every draw shows what it
   showed. Said of the picture a view asked for as one (picture(url, true)), when it is decoded and when it is decoded
   again (PICTURES LOST). Today's canvases have no store and are told nothing. */
function byParts(e){if(GPU_PARTS&&e.parts&&e.img)try{GPU_PARTS(e.img);}catch(_){}}
/* A sheet is fetched as a file and decoded off the main thread into an ImageBitmap the page holds (a phone does not
   keep large decoded images in its cache: memory park-board-phone-speed); an image element where that cannot be had. */
/* The native shell serves the page locally and pictures from the API origin. Without a CORS
   request the card paints, but the resulting canvas cannot be uploaded to WebGL. Set the mode
   before src, including when a bitmap failed to decode and the picture takes the element path. */
function pictureSource(img,url){
  try{if(new URL(url,document.baseURI).origin!==location.origin)img.crossOrigin='anonymous';}catch(_){}
  img.src=url;
}
function picture(url,parts){
  let e=IMAGES.get(url);
  if(e){if(parts===true&&!e.parts){e.parts=true;byParts(e);}return e;}
  e={img:null,url,ok:false,failed:false,ready:null,parts:parts===true};IMAGES.set(url,e);
  const element=()=>new Promise(resolve=>{
    const img=new Image();try{img.decoding='async';}catch(_){}
    img.onload=()=>{const done=()=>{if(img.naturalWidth){e.img=img;e.ok=true;byParts(e);}else e.failed=true;resolve(e.ok);};if(typeof img.decode==='function')img.decode().then(done,done);else done();};
    img.onerror=()=>{e.failed=true;resolve(false);};
    pictureSource(img,url);
  });
  const bitmap=()=>fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;e.ok=true;byParts(e);return true;});
  e.ready=typeof createImageBitmap==='function'&&typeof fetch==='function'?bitmap().catch(element):element();
  return e;
}
const usable=e=>!!e&&e.ok&&!!e.img;
/* PICTURES LOST (the park board's, 2026-12-03): when iOS ends WebKit's GPU process every ImageBitmap it held draws
   nothing from then on. The board tells (the 'rivals-pictures-lost' event): each picture is decoded again from its file,
   the old one kept until the new one lands (once a turn: two views of one match share them). */
function pictureAgain(e){
  if(!e||!e.ok||!e.img||typeof e.img.close!=='function')return Promise.resolve(false);
  if(e.again)return e.again;
  const old=e.img;
  e.again=fetch(e.url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;byParts(e);try{old.close();}catch(_){}return true;})
    .catch(()=>false).then(ok=>{e.again=null;return ok;});
  return e.again;
}
try{globalThis.addEventListener('rivals-pictures-lost',()=>{for(const e of IMAGES.values())pictureAgain(e);});}catch(_){}
/* ---------- small things ---------- */
const PI=Math.PI,TAU=PI*2;
const R=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.floor(Math.random()*l.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* THE CAP's clock, as the board keeps it (rivals-route-park.js, paceStep): the effects ask the board's own (park.paced)
   and keep this one only without a board, and for the end show: 60 draws a second on whole display frames of a faster
   screen, every frame of one up to about 68 Hz, never twice within 4 ms; and THE DISPLAY'S OWN PACE as the board keeps
   it (2026-12-14): with a frame period T handed by the frame writer, a whole number of the screen's, the display frame
   nearest each T, counted from the frame drawn */
const PACE_MS=1000/60;
const paceClock=()=>({now:-1,ok:false,at:-1e9,due:0});
function paceStep(P,now,vs,T){
  if(now===P.now)return P.ok;
  let ok=!(now-P.at<4);
  if(ok&&T>0&&vs>0){
    if(T>vs*1.5){
      const early=.45*vs;
      if(now<P.due-early)ok=false;
      else P.due=(now-P.due<=early?P.due+(now-P.due)*.25:now)+T;
    }
  }else if(ok&&!(vs>=PACE_MS-2)){
    if(now<P.due-(vs>0?.45*vs:4))ok=false;
    else P.due=P.due+PACE_MS>now?P.due+PACE_MS:now+PACE_MS;
  }
  P.now=now;P.ok=ok;if(ok)P.at=now;return ok;
}
const EZ={
  lin:k=>k,out:k=>1-(1-k)**2,out3:k=>1-(1-k)**3,in:k=>k*k,in3:k=>k*k*k,
  io:k=>(k<.5?2*k*k:1-2*(1-k)**2),
  back:k=>{const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2;},
  elastic:k=>(k<=0?0:k>=1?1:2**(-9*k)*Math.sin((k*10-.75)*2.1)+1)
};
/* Keyframes: a number, or [[u, value, ease], ...] sampled at u (0..1 of the particle's life). */
function kf(K,u,d){
  if(K===undefined||K===null)return d===undefined?1:d;
  if(typeof K==='number')return K;
  if(u<=K[0][0])return K[0][1];
  for(let i=1;i<K.length;i++)if(u<=K[i][0]){const u0=K[i-1][0],v0=K[i-1][1],u1=K[i][0],v1=K[i][1],e=K[i][2],k=(u-u0)/((u1-u0)||1);return v0+(v1-v0)*(EZ[e]||EZ.lin)(k);}
  return K[K.length-1][1];
}
const COL=Object.freeze({rival:[242,51,79],you:[60,134,255],gold:[255,200,80],white:[255,255,255],warm:[255,236,190],cyan:[110,225,255],
  ice:[190,240,255],green:[150,225,80],violet:[175,110,255],orange:[255,150,60],pink:[255,120,190],grey:[150,140,165],yellow:[255,230,80]});
const colOf=c=>Array.isArray(c)?c:(COL[c]||COL.white);
const rgb=c=>colOf(c).join(',');
const other=side=>side==='you'?'rival':'you';
const presentationNow=()=>{try{const c=globalThis.HypeRivalsPresentationClock;if(c&&typeof c.now==='function'){const v=Number(c.now());if(Number.isFinite(v))return v;}}catch(_){}return Date.now();};
/* The Tricks this view knows by their card (cards.hype.v2.json). */
const TRICKS=new Set(['spotlight_flick','water_balloon','startle_horn','shove','snowball_toss','popcorn_blast','encore_flowers','amp_up','stink_cloud','magnet_beam','big_splash','freeze_pop','blizzard','grand_parade']);
/* The prop each thrown Trick flies, and its size against the target. */
const PROPS=Object.freeze({water_balloon:['prop-water-balloon',28,'cyan',true],snowball_toss:['prop-snowball',26,'ice',false],freeze_pop:['prop-ice-pop',28,'ice',false],
  encore_flowers:['prop-bouquet',30,'pink',false],popcorn_blast:['prop-popcorn-bucket',34,'warm',false]});
/* Events older than this when first seen are not moments any more (a reconnect's catch-up): marked seen, not played. */
const STALE_MS=1500;
/* how long a moved body's row waits for its move to be played before it comes back anyway (s) */
const MOVE_ROWS_S=1.2;
/* how long an act a Stink Cloud gulps keeps its spot (s): until the gulp has swallowed it and begun to settle (THE CLOUD
   GULP) */
const GULP_SPOT_S=1.2;
/* The match clock's ends (match_rules.hype.v2.json regulation_ms and the snapshot's overtime end). */
const REGULATION_MS=180000,OVERTIME_END_MS=300000;

/* ---------- the Kraken Tank's water tentacle (round 16, the art agent's painting; the canvas's fx.js the same) ----------
   One small sheet (the canvas's build/kraken_arm.py): the coil the arm rises from, a run that tiles end to end, and the
   curled tip, each on one 18 px shaft, at half their painted size, which is what the effect draws on a 390 px phone at
   two device px a CSS px (the tank stands 38 px wide there). Each piece is [x, y, w, h, the shaft's centre x, its first
   row, its rows] on the sheet; two rows of the next piece's water stand round a join, so a slice cut at a join samples
   the water it meets. It is fetched only when a Kraken Tank is in the match, never with the effects' own pictures. */
const ARM=Object.freeze({src:'fx/kraken-arm.webp',coil:Object.freeze([0,0,92,95,46,2,93]),seg:Object.freeze([94,0,22,148,11,2,144]),tip:Object.freeze([0,97,48,71,14,0,69])});
/* The arm's line: a cubic from the coil's top P, which it leaves upright, to its end E, arched as the stroked arm was
   (the control point half-way, 30 px aside and 50 px over the higher end; less while the arm is short), read by
   length: at(s) is the point s px along it and the way it runs there. */
function armCurve(P,E){
  const d=Math.hypot(E.x-P.x,E.y-P.y),f=clamp(d/150,0,1),mx=(P.x+E.x)/2+30*f,my=Math.min(P.y,E.y)-50*f;
  const h=Math.hypot(mx-P.x,my-P.y)*2/3,ax=P.x,ay=P.y-h,bx=E.x+(mx-E.x)*2/3,by=E.y+(my-E.y)*2/3;
  const pt=t=>{const s=1-t;return [s*s*s*P.x+3*s*s*t*ax+3*s*t*t*bx+t*t*t*E.x,s*s*s*P.y+3*s*s*t*ay+3*s*t*t*by+t*t*t*E.y];};
  const way=t=>{const s=1-t,x=3*s*s*(ax-P.x)+6*s*t*(bx-ax)+3*t*t*(E.x-bx),y=3*s*s*(ay-P.y)+6*s*t*(by-ay)+3*t*t*(E.y-by),l=Math.hypot(x,y);return l>1e-9?[x/l,y/l]:[0,-1];};
  const N=48,L=[0];let q=pt(0);
  for(let i=1;i<=N;i++){const r=pt(i/N);L.push(L[i-1]+Math.hypot(r[0]-q[0],r[1]-q[1]));q=r;}
  const len=L[N],tOf=s=>{if(s<=0)return 0;if(s>=len)return 1;let lo=0,hi=N;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<s)lo=m;else hi=m;}return (lo+(s-L[lo])/((L[hi]-L[lo])||1))/N;};
  return {len,at(s){const t=tOf(s),p=pt(t),v=way(t);return {x:p[0],y:p[1],tx:v[0],ty:v[1]};}};
}
/* The arm on c (its transform the board's CSS px): the tip and the run as slices (3 px of the tip, 6 px of the run,
   whose line bends gently: about 100 draws for an arm across the board), each turned to the line where it lies (no gap
   at a join, and it bends as smoothly as the line), then the coil upright over the run's
   foot. R: where the coil stands; E: the arm's end; o.u: CSS px a sheet px; o.st: the run's stretch along its length
   (fixed for an effect); o.flip: the tip's hook mirrored; o.coil, o.alpha: the coil's scale and alpha. The run's
   pattern is laid from the tip back, so as the arm grows and shrinks its segments come out of the coil and go back
   into it, never at the tip. Answers what it drew. */
function drawArm(c,img,R,E,o){
  const u=o.u,cs=o.coil,coilH=ARM.coil[6]*u*cs,P={x:R.x,y:R.y-coilH},K=armCurve(P,E),S=K.len;
  const tp=ARM.tip,sg=ARM.seg,tipL=tp[6]*u,rowL=u*o.st,segL=sg[6]*rowL,runL=Math.max(0,S-tipL);
  const m=c.getTransform(),D=m.a,ox=m.e,oy=m.f,OV=.3;let n=0;
  /* one slice: the arc from s0 to s1 (s1 nearer the tip), the piece's rows r0 (at s1) to r1 (at s0), each widened by OV */
  const slice=(pc,s0,s1,r0,r1,mirror)=>{
    const p=K.at((s0+s1)/2),cosA=-p.ty,sinA=p.tx,k=mirror?-1:1,h=s1-s0+2*OV;
    c.setTransform(D*cosA*k,D*sinA*k,-D*sinA,D*cosA,D*p.x+ox,D*p.y+oy);
    const a=Math.max(pc[5]-2,pc[5]+r0),b=Math.min(pc[5]+pc[6]+2,pc[5]+r1);if(b-a<=0)return;
    c.drawImage(img,pc[0],pc[1]+a,pc[2],b-a,-pc[4]*u,-h/2,pc[2]*u,h);n++;
  };
  const TIP=3,RUN=6;
  for(let s1=S;s1>runL+1e-6;s1-=TIP){const s0=Math.max(runL,s1-TIP);if(s1<=0)break;slice(tp,Math.max(0,s0),s1,(S-s1-OV)/u,(S-Math.max(0,s0)+OV)/u,o.flip);}
  for(let d0=0;d0<runL-1e-6;){const j=Math.floor(d0/segL+1e-9),d1=Math.min(d0+RUN,(j+1)*segL,runL);
    slice(sg,runL-d1,runL-d0,(d0-j*segL-OV)/rowL,(d1-j*segL+OV)/rowL,false);d0=d1;}
  c.setTransform(m);
  if(cs>0&&o.alpha>0){const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,o.alpha);const w=ARM.coil[2]*u*cs;
    c.drawImage(img,ARM.coil[0],ARM.coil[1]+ARM.coil[5],ARM.coil[2],ARM.coil[6],R.x-ARM.coil[4]*u*cs,P.y,w,coilH);c.globalAlpha=a;n++;}
  return {n,len:S,run:runL,segs:segL>0?Math.ceil(runL/segL-1e-9):0,top:P,line:K};
}

/* ============================== one view per playing board ============================== */
function makeView(opts){
  const o=opts||{},board=o.board,root=o.root&&o.root.contains&&o.root.contains(board)?o.root:board,park=o.park||null;
  const art=typeof o.art==='function'?o.art:DEFAULT_ART;
  const doc=board.ownerDocument||document,win=doc.defaultView||globalThis;
  const missing=new Set();
  /* The park board's view, guarded: a call it does not offer is skipped and remembered for the suites. */
  const pv=(name,...args)=>{const f=park&&park[name];if(typeof f!=='function'){missing.add(name);return undefined;}try{return f.apply(park,args);}catch(_){return undefined;}};
  /* the board's GPU Surface, where it has one (THE EFFECTS ON THE GPU SURFACE): null is today's canvases; and whether
     a canvas of this view's is a layer of its scene, by the park view's word ('under': pfx-u) */
  const surf=o.surface&&o.surface.kind==='gpu'&&typeof o.surface.context==='function'?o.surface:null;
  const onScene=which=>!!surf&&!!park&&typeof park.fxOnScene==='function'&&pv('fxOnScene',which)===true;
  if(onScene('under')||onScene('over'))gpuAdopt(surf);
  const pics={};
  for(const p of PICS)pics[p]=picture(art(p),p===ATLAS_PAGE);
  const page=pics[ATLAS_PAGE],sheet=pics[SHEET6.src];
  /* the Kraken Tank's tentacle: asked for the first time a Kraken Tank stands in the match (or its pulse plays); until
     it is decoded the pulse draws the stroked arm that stood in for it */
  let armPic=null;const wantArm=()=>armPic||(armPic=picture(art(ARM.src)));
  const cv=doc.createElement('canvas');
  cv.className='pfx-c';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-parkfx-canvas','');
  /* z-index 7: over the tiles (2), the park board's figures (1) and its figures out of their tiles (7, laid before this
     one), under the document's own words and chips (the board's ribbon 8, the stages' Hype meters 8 since 2026-12-14:
     the owner's "always display on top of stage effects", the Cut and Crowd Pop chips 9 and 10). */
  cv.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:7;visibility:hidden;contain:strict;';
  board.appendChild(cv);
  /* (THE EFFECTS ON THE GPU SURFACE: a layer of the scene where the park view says so, 'over', shown over the page by
     the Surface's upper deck with the board's air; else its own 2D context, as before) */
  const cScene=onScene('over');
  /* One visual owner per resolved ability. The park owns the bodies, chips, links and clocks. Only the GPU Surface
     accepts this small list. In particular a card being present is never evidence that a conditional bonus fired. */
  const abilities=[],abilityList=[],discos=new Map(),abilityCounts=Object.create(null);
  const abilityLife={fan:1.56,mail:1.83,fire:1.94,slip:1.63,push:1.48,stars:1.94,pull:2.5,club:1.76};
  let abilityShown=false,gripping=false;
  const abilityOn=()=>!rm&&cScene&&surf?.abilityReady?.()===true;
  function abilityPose(out,g,unit){
    out.cx=g.cx/unit;out.cy=(g.feet-g.h*.48)/unit;out.foot=g.feet/unit;
    out.u=clamp(Math.max(g.w,g.h)/(72*unit),.38,1);
    return out;
  }
  function abilityCue(kind,g,target){
    if(!g||!abilityOn()||shut[g.i]||abilities.length>=8)return null;
    const st=stageBox(g.i);if(!st||!(st.w>0))return null;
    const unit=st.w/121,mid=st.mid/unit,sign=g.side==='you'?1:-1;
    const source=abilityPose({},g,unit),victim=target?abilityPose({},target,unit):null;
    const c={kind,uid:g.uid,stage:g.i,side:g.side,at:T,life:abilityLife[kind],unit,mid,sign,
      center:(st.x+st.w/2)/unit,meter:mid+sign*25,by:{source,target:victim},progress:0,fit:victim?victim.u:1,
      dir:target&&target.i!==g.i?Math.sign(target.i-g.i):g.i===2?-1:1,targets:[],alpha:1};
    if(target){
      c.startX=victim.cx;c.startY=victim.foot;c.rise=victim.foot-victim.cy;
      c.toX=c.startX;c.toY=c.startY;
    }
    if(kind==='mail'||kind==='club'||kind==='stars'){
      const h=halfOf(g.i,kind==='stars'?other(g.side):g.side);
      c.top=h.y/unit+(h.y>=st.mid-1?24:14);c.bottom=(h.y+h.h)/unit-(h.y>=st.mid-1?14:24);
      c.busy=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    }
    abilities.push(c);abilityCounts[kind]=(abilityCounts[kind]||0)+1;
    return c;
  }
  // One activation per side and stage. The native links already identify the beneficiaries. Freeze, the last
  // recipient leaving, or the last Panda leaving disarms it. A second source never restarts a live floor.
  function syncDisco(first){
    if(!abilityOn())return;
    for(const d of discos.values())d.live=false;
    for(const r of acts.values()){
      if(r.cardId!=='disco_panda'||!r.ampSource||r.entering||r.frozenUntil>lastClock||r.startledUntil>lastClock||shut[r.stageIdx])continue;
      const key=r.side+r.stageIdx;
      if(discos.get(key)?.live||!ampTargets(r).length)continue;
      let d=discos.get(key);
      if(!d){
        const q=first?null:abilityCue('club',geoOf(r.uid));if(!first&&!q)continue;
        d={q,live:true};discos.set(key,d);
      }
      d.live=true;if(d.q)d.q.uid=r.uid;
    }
    for(const [key,d] of discos)if(!d.live){if(d.q)d.q.stop=T;discos.delete(key);}
  }
  /* Find a strip above or below the intervening cast, allowing room for their Show Time rows and the meter.
     Test the live layout once per revision. The same path and scale drive the body, its wake and its grip. */
  function passage(c,g){
    const i=(g.i+c.dest)/2,h=halfOf(i,g.side),u=c.unit;
    let lo=h.y/u+(g.side==='you'?21:6),hi=(h.y+h.h)/u-(g.side==='you'?6:21);
    const rows=[];
    const occupied=a=>{
      if(!a||a.i!==i||a.side!==g.side)return;
      const b=a._at;
      rows.push([Math.max(lo,Math.min(a.feet-a.h,b.y)/u),Math.min(hi,Math.max(a.feet,b.y+b.h)/u)]);
    };
    for(const q of acts.values())if(q.stageIdx===i&&q.side===g.side)occupied(geoOf(q.uid));
    for(const l of landings.values())if(!l.done)occupied(l.from);
    rows.sort((a,b)=>a[0]-b[0]);
    let best=-1,center=(lo+hi)*.5;
    for(const row of rows.concat([[hi,hi]])){
      const gap=row[0]-lo;
      if(gap>best){best=gap;center=lo+gap/2;}
      lo=Math.max(lo,row[1]+3);
    }
    c.clearY=center;c.clearScale=clamp((best-8)/Math.max(1,g.h/u),.36,.90);
    c.crest=center;c.rev=gVer;
  }
  function abilityRoute(c,g,dest){
    c.dest=dest;c.cross=Math.abs(g.i-dest)===2;
    c.flyer=c.kind==='slip'?c.by.source:c.by.target;
    if(c.kind==='push')c.dir=Math.sign(dest-g.i)||c.dir;
    if(c.cross)passage(c,g);
    const unit=c.unit,sx=c.startX,sy=c.startY-c.rise;
    const limit=(g.side==='you'?stageBox(g.i).mid+21*unit:stageBox(g.i).y)/unit+c.rise+4;
    const crowded=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    const smooth=u=>u*u*(3-2*u);
    const turn=p=>smooth(clamp(p/.26,0,1))*smooth(clamp((1-p)/.26,0,1));
    c.size=p=>c.flyer.u*(c.cross?1+(c.clearScale-1)*turn(p):1);
    c.flight=p=>{
      const x=sx+(c.toX-sx)*(c.cross?.46*p+.54*smooth(p):p);
      const ey=c.toY-c.rise;
      let y=sy+(ey-sy)*p;
      if(c.cross)y+=(c.clearY-y)*turn(p);
      else if(crowded)y=sy+(ey-sy)*smooth(clamp((p-.40)/.60,0,1));
      else y-=Math.sin(PI*p)*Math.min(42,Math.max(0,Math.min(ey,sy)-limit));
      return [x,y];
    };
    c.fly=(p,u,to)=>{
      if(c.cross&&c.rev!==gVer&&u<.15)passage(c,g);
      c.toX=to.x/unit;c.toY=to.y/unit;c.progress=u;
      const f=c.flyer,b=c.flight(u);
      c.fit=c.size(u);f.cx=b[0];f.cy=b[1];f.foot=b[1]+c.rise*c.fit/f.u;
      p.x=f.cx*unit;p.y=f.foot*unit;
    };
    return c;
  }
  function abilityFrame(){
    if(!abilities.length&&!abilityShown&&!gripping)return;
    const on=abilityOn();
    abilityList.length=0;
    let pull=false;
    for(let i=0;i<abilities.length;){
      const c=abilities[i],t=c.age=T-c.at;
      const st=stageBox(c.stage);
      if(c.stop!=null)c.alpha=1-clamp((T-c.stop)/.14,0,1);
      if(!on||!st||Math.abs(st.w-121*c.unit)>.5||t>=c.life||c.alpha<=0||shut[c.stage]||(c.dest!=null&&shut[c.dest])){
        if(c.kind==='club'){const d=discos.get(c.side+c.stage);if(d?.q===c)d.q=null;}
        abilities.splice(i,1);continue;
      }
      i++;
      if(t<0)continue;
      if(c.kind==='pull')pull=true;
      if(c.kind!=='slip'&&c.kind!=='stars'){
        const g=geoOf(c.uid);
        if(g&&g.i===c.stage)abilityPose(c.by.source,g,c.unit);
      }
      if(c.flyer&&c.carried&&!landings.has(c.carried)){
        const g=geoOf(c.carried);
        if(g&&g.i===c.dest){abilityPose(c.flyer,g,c.unit);c.fit=c.flyer.u;}
      }
      if(c.kind==='stars')for(const v of c.targets){
        const g=geoOf(v.uid);
        if(g&&g.i===c.stage)abilityPose(v,g,c.unit);
      }
      abilityList.push(c);
    }
    if(!on)discos.clear();
    if(abilityShown||abilityList.length){
      const told=surf.abilityFrame(abilityList,tlStep());
      abilityShown=told&&abilityList.length>0;
      if(!told){abilityList.length=0;abilities.length=0;discos.clear();pull=false;}
    }
    if(pull!==gripping){gripping=pull;pv('abilityMeters',pull);}
  }
  function starFigures(){
    for(const c of abilityList)if(c.kind==='stars')for(const [i,v] of c.targets.entries()){
      const age=c.age-.475-.20*i/Math.max(1,c.targets.length-1);
      const actor=acts.get(v.uid);
      if(!actor||actor.stageIdx!==c.stage||landings.has(v.uid)||actor.frozenUntil>lastClock)continue;
      const a=clamp((age+.065)/.185,0,1)*clamp((1.06-age)/.38,0,1);
      tf('portrait',v.uid,a,{age});
    }
  }


  /* (both of this view's canvases layers of the scene: THE EFFECTS AT THE STAGE'S DENSITY, place) */
  let bothOn;const sceneBoth=()=>bothOn===undefined?(bothOn=cScene&&onScene('under')):bothOn;
  const ctx=cScene?surf.context(cv,{layer:'pfx-c',keep:true}):cv.getContext('2d');
  /* The document's pictures this view replaces are taken down (rivals.css, the park match effects) only once the atlas
     can draw what stands in for them, so a sheet that never comes leaves today's pictures where they were. */
  const lends=!!park&&typeof park.drawFigure==='function'&&typeof park.hideFigure==='function';
  page.ready.then(ok=>{if(ok&&!dead)try{board.setAttribute('data-parkfx',lends?'ready figures':'ready');}catch(_){}
    /* the park board draws the Slip Away puddle and the Sneak's wisps under its figures from this page (the owner's park
       marks of 2026-11-25, items 5 and 9): lent once decoded, never fetched twice */
    if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});
    /* (and from here the board leaves your Attraction on its way in to its gift box: THE GIFT BOX FROM THE DROP) */
    if(ok&&!dead&&lends&&typeof park.giftBoxes==='function')pv('giftBoxes',true);
    /* The tinted copies the hits use most, made once while nothing plays, so a big hit does not make them on its own
       frame (each is one small canvas, kept for the page). */
    if(ok&&!dead)setTimeout(pieces.turn(()=>{
      if(dead)return;
      /* Only the mixes our stars, exits, HUD and thrown props can call for. Other colours still
         use tinted on their first draw. Keep the same atlas, bitmap and bead caches. */
      const scene=sceneBoth(),jobs=[];
      const add=(key,col,mix)=>{if(scene)jobs.push([key,col,mix]);else tinted(key,col,mix);};
      for(const c of [COL.rival,COL.you,COL.gold,COL.warm,COL.cyan,COL.ice,COL.violet,COL.orange]){
        const col=rgb(c),side=c===COL.rival||c===COL.you||c===COL.gold;
        add('fx-glow',col,.9);
        if(!scene||side||c===COL.ice||c===COL.violet)add('fx-glow',col,.85);
        if(!scene||side||c===COL.violet)add('fx-glow',col,.8);
        if(!scene||side||c===COL.warm)add('fx-glow',col,.7);
        if(!scene||side)add('fx-trail',col,.85);
        if(!scene||c===COL.warm||c===COL.cyan||c===COL.ice)add('fx-trail',col,.8);
      }
      if(!scene){if(G)beadStrip();return;}
      /* On the new board this timer still painted 27 copies and the 528 beads in one turn.
         Make one missing colour or three columns of beads at a time. A draw that needs either
         can always finish it immediately. Never wait for this work to play a cue. */
      const img=page.img;
      const next=()=>{
        if(dead||page.img!==img)return;
        while(jobs.length){
          const n=TINTS_OF===img?TINTS.size:0;
          tinted(...jobs.shift());
          if(TINTS.size!==n){if(jobs.length||G)later();return;}
        }
        if(G&&beadStrip(3)===false)later();
      };
      const later=()=>{
        try{if(typeof win.requestIdleCallback==='function'){win.requestIdleCallback(pieces.turn(next),{timeout:50});return;}}catch(_){}
        try{if(typeof win.requestAnimationFrame==='function'){win.requestAnimationFrame(pieces.turn(next));return;}}catch(_){}
        setTimeout(pieces.turn(next),16);
      };
      next();
    }),400);});

  /* (PICTURES LOST: the tinted copies and the beads are made again, and the atlas lent to the board again once it is
     decoded again) */
  const picturesLost=()=>{if(dead)return;TINTS.clear();TINTS_OF=null;BEADS=null;beadWork=null;uSig='';mSig='';
    pictureAgain(page).then(ok=>{if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});});};
  try{win.addEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
  /* ---------- state ---------- */
  let dead=false,T=0,lastNow=0,hold=0,rm=!!o.rm,lit=false,marksAt=-1e9;const ownPace=paceClock();
  /* THE SHOW LIGHTS (rivals-route-gpu.js): what the Surface was last told (showTold: Reduce Motion, then each stage's
     newest card's place, size, floor and floor's width and whether it is won, as numbers; showUid: each stage's newest
     card), null before the first tell; showHid, the stages a lesson held back at the last tell (a bit a stage) */
  let showTold=null,showHid=0;const showUid=['','',''],showBox=[null,null,null],showNew=[null,null,null];
  let parts=[],pending=null,timers=[],live=0,liveUnder=0;
  let W=1,H=1,OX=0,OY=0,DPR=1,G=null,gVer=-1,lastM=null,lastUnseen=null,primed=false;
  let prevBox=null,fullClear=true,anchors={},statusDraws=0;
  /* the effects canvas's whole grid (device px, FW x FH, its corner FL, FT in board px) and where in it the canvas
     stands this frame (BX, BY: THE EFFECTS' OWN BOX) */
  let FW=1,FH=1,FL=0,FT=0,BX=0,BY=0,bOver=0;
  const decals=[[],[],[]];
  /* the acts whose exit plays (exit, ITS EXIT TAKES ITS FIGURE): uid -> {c: the exit's effect, until: on the clock T} */
  const leaving=new Map();
  const seen=new Set(),casts=new Map(),acts=new Map(),lastGeo=new Map(),zones=new Map(),meter=new Map();
  /* the rival's cards the board held back while they spawned (S.unseen): each makes its entrance the pass it is first
     drawn, even when the snapshot that reveals it already holds it settled */
  const held=new Set();
  /* a moved act's row (its level circle and Show Time bar, rivals.css THE PARK BOARD'S ACTS) waits at its new tile
     until it has landed: the effects' time (T) its hold ends, by act (rowsOff). Entrances hold no row any more (owner,
     2026-12-01: "After your new takes, you can revert this change and have the level and showtime progress always
     show"; the drawn entrances land on the rest's feet line, never below the performance box). */
  const rowsUntil=new Map();
  const spawns=[],reborn=[];
  let phaseText=null,overtime=null,lastTen=-1,fxSeq=0,CUR=null,pumpAt=0;
  const stats={played:Object.create(null),log:[],celebrated:[],stormed:[],peak:0,peakEffect:0,refused:0,frames:0,drawn:0,shakes:0,sounds:[],calm:0,curtained:0,wiped:0,floorKept:0,halved:0};
  /* (the frame THE CALM'S SECOND STEP leaves to the next: frame) */
  let halfOdd=false;
  /* where the traced pieces were born (the suites read it: a plaque's spot, a gold ticket's start, a rose's throw, a
     star joining its rail), nothing more */
  const born=[];
  const effectCounts=new Map();
  const note=(kind,id)=>{stats.played[kind]=(stats.played[kind]||0)+1;stats.log.push({kind,id:String(id||''),t:+T.toFixed(3),clockMs:lastClock,at:Math.round(performance.now())});if(stats.log.length>400)stats.log.splice(0,200);};
  let lastClock=0;
  const markSeen=id=>{seen.add(id);if(seen.size>2048){const keep=[...seen].slice(-1024);seen.clear();for(const k of keep)seen.add(k);}};
  /* An effect that throws is caught where it plays (an effect, a timer, the reading of a pass, the steady things), so one
     bad effect never stops the others or the frame; each is kept for the suites and handed to rivals.js (opts.fault,
     Match.parkFault), which reports it to the game's crash reports once a match (2026-11-23: until then it was kept here
     and seen by nobody). */
  const fault=typeof o.fault==='function'?o.fault:null;
  /* what threw, as "Name: message" and then where: WebKit's stack holds only the frames (its first line is not the
     error's own, as Chromium's is), so the stack alone lost what went wrong there */
  function report(error){
    const said=error&&typeof error==='object'&&error.message!=null?String(error.name||'Error')+': '+String(error.message):String(error),stack=error&&error.stack?String(error.stack):'';
    stats.error=stack.startsWith(said)?stack:said+(stack?'\n'+stack:'');if(fault)try{fault(error);}catch(_){}
  }

  /* ---------- sprites ---------- */
  function tinted(key,col,mix){
    if(!usable(page))return null;
    /* (THE TINTED COPIES, ONCE A PAGE: the store holds the copies of the picture it was made from) */
    if(TINTS_OF!==page.img){TINTS.clear();TINTS_OF=page.img;BEADS=null;}
    const id=key+'|'+col+'|'+mix;let c=TINTS.get(id);if(c)return c;
    const tNew=pieces.working?0:performance.now();
    /* (a picture of the small sheet, r6:<name>, from its own cell of that sheet: THE CLOUD GULP's green bubbles) */
    let f=FRAMES[key],src=page.img;
    if(!f&&key.startsWith('r6:')){const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return null;f=[0,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size];src=sheet.img;}
    if(!f)return null;
    /* painted by the CPU and drawn from an ImageBitmap of itself once one is made, as the park board's sprites are: a
       canvas of the GPU's drawn on every frame cost a phone a snapshot of it each time (the Galaxy A50, 2026-11-26) */
    c=canvasOf(doc);c.width=f[3];c.height=f[4];const x=c.getContext('2d',{willReadFrequently:true});
    x.drawImage(src,f[1],f[2],f[3],f[4],0,0,f[3],f[4]);
    x.globalCompositeOperation='source-atop';x.fillStyle='rgba('+col+','+mix+')';x.fillRect(0,0,f[3],f[4]);
    if(TINTS.size>160)TINTS.clear();
    TINTS.set(id,c);
    if(typeof createImageBitmap==='function'){const c0=c;try{createImageBitmap(c0).then(b=>{if(TINTS.get(id)===c0)TINTS.set(id,b);},()=>{});}catch(_){}}
    if(pieces.working)pieces.colours++;
    else {const elapsed=performance.now()-tNew;pieces.cold++;pieces.coldMs+=elapsed;pieces.coldMax=Math.max(pieces.coldMax,elapsed);}
    return c;
  }
  function sprite(c,key,w,ax,ay,tint,mix){
    if(ax===undefined)ax=.5;if(ay===undefined)ay=.5;
    if(key.charCodeAt(0)===114&&key.startsWith('r6:')){
      const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return;
      if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t){c.drawImage(t,0,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;}}
      c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;
    }
    const f=FRAMES[key];if(!f)return;
    const x=f[1],y=f[2],fw=f[3],fh=f[4],ox=f[5],oy=f[6],FW=f[7],FH=f[8],k=w/FW;
    if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t)c.drawImage(t,0,0,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);return;}
    if(!usable(page))return;
    c.drawImage(page.img,x,y,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);
  }

  /* ---------- the canvas over the match screen ---------- */
  /* A box in the board's own CSS px: through the creator's measure where it hands one (o.rect: rivals.js hands
     Match.boardRect, the screen's box on a match and the box mapped back from the camera's scale where the board plays
     scaled inside a card's dialog, CardReplay), else the screen's. A box read off the screen alone put this canvas and
     the anchors off by the camera's scale there. */
  const measure=typeof o.rect==='function'?el=>o.rect(el):el=>el.getBoundingClientRect();
  function rectIn(el){if(!el||!el.getBoundingClientRect)return null;const r=measure(el),b=measure(board);return r.width||r.height?{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}:null;}
  /* Read only when the board was measured (S.G is new): the cards were seated or the board resized. */
  /* the park board's density (THE PHONE THAT STALLS, DRAWN AT 1X: 1 on a page that switched), which this canvas draws
     at no more than; none where the board has none to give */
  function parkSharp(){try{const s=park&&typeof park.sharpness==='function'?Number(park.sharpness()):NaN;return s>0?s:Infinity;}catch(_){return Infinity;}}
  /* the density this canvas draws at (place): the screen's, no more than the board's, and where this view's canvases
     are not both layers of the scene no more than the budget's */
  function fxDensity(){return Math.min(sceneBoth()?Infinity:BUDGET.dpr,Number(win.devicePixelRatio)||1,parkSharp());}
  function place(g){
    let left=0,top=0,w=g&&g.w||board.clientWidth||1,h=g&&g.h||board.clientHeight||1;
    try{
      const b=measure(board),r=measure(root);
      if(root!==board&&r.width>0&&r.height>0){left=Math.min(0,r.left-b.left);top=Math.min(0,r.top-b.top);w=Math.max(w,r.right-b.left)-left;h=Math.max(h,r.bottom-b.top)-top;}
      const q=sel=>root.querySelector?root.querySelector(sel):null;
      anchors={clock:rectIn(q('#m-timer')||q('#m-clock')),phase:rectIn(q('#m-phase'))||rectIn(q('#m-clock')),hand:rectIn(q('#m-hand')),energy:rectIn(q('#m-epips')||q('#m-energy'))};
    }catch(_){}
    OX=-left;OY=-top;
    /* THE EFFECTS AT THE STAGE'S DENSITY (plan D15: "effects drawn natively in the scene are drawn at the stage's full
       density"). The cap (BUDGET.dpr) is today's canvases': so many pixels to fill and for the page to lay over the
       board. A layer of the scene holds no pixels of its own, and one shown larger than it was drawn costs the scene
       MORE, not less: its small shapes are summed in the fragment program, and a fragment of a layer off the screen's
       grid sums four of the layer's pixels (12 Dec 2026, a 3x screen, the cloud's software GL: a landed Big
       Splash's puddle and rings under the figures, drawn at 2x and shown 1.5 times larger, took 367 to 397 ms of
       graphics work a frame against 270 at rest; one to one 293 to 295). So where both of this view's canvases are
       layers of the scene the density is the screen's, held by the board's own (park.sharpness). While one of them
       is the page's (the lab's arm with the under step alone) both keep the cap: they share one grid. */
    const dpr=fxDensity();
    const pw=Math.max(1,Math.round(w*dpr)),ph=Math.max(1,Math.round(h*dpr));
    W=w;H=h;DPR=dpr;FW=pw;FH=ph;FL=left;FT=top;
    /* measured again, the canvas is the whole grid until the next frame drawn fits it to its drawing (fit) */
    BX=0;BY=0;bOver=0;
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;fullClear=false;prevBox=null;}
    layFx();
  }
  /* the canvas laid where it stands in the grid (BX, BY) at its own size, at the grid's scale */
  function layFx(){
    const kx=W/FW,ky=H/FH,l=(FL+BX*kx).toFixed(2),t=(FT+BY*ky).toFixed(2),w=(cv.width*kx).toFixed(2),h=(cv.height*ky).toFixed(2),css=l+','+t+','+w+','+h;
    if(cv._pfxBox!==css){cv._pfxBox=css;cv.style.left=l+'px';cv.style.top=t+'px';cv.style.width=w+'px';cv.style.height=h+'px';}
  }
  function show(on){if(on!==lit){lit=on;cv.style.visibility=on?'visible':'hidden';}}

  /* ---------- the board's geometry ---------- */
  const stageBox=i=>G&&G.st&&G.st[i]||null;
  function geoOf(uid){
    uid=String(uid);
    const e=G&&G.by&&G.by[uid];
    if(!e)return lastGeo.get(uid)||null;
    /* (read again once the board has placed it: a body read before its first frame had only its tile) */
    const was=lastGeo.get(uid);if(was&&was._ver===gVer&&was._box===e&&!pv('sliding',uid)&&(was.fx!=null||!pv('figureBox',uid)))return was;
    /* (its tile where the board draws it this frame, held or on its way to its new one: THE AIM RIDES THE PERFORMER) */
    const tn=pv('tileNow',uid),at=tn&&tn.stage===e.stage&&tn.w>0&&tn.h>0?tn:e;
    let x=at.x,y=at.y,w=at.w,h=at.h;
    const fb=pv('figureBox',uid),sp=pv('spotOf',uid);
    /* its rest frame's box where the board gives it (fb.rest: the box without its act's travel, so a body read mid-bounce
       is read where it stands), and its feet (fx, fy) and its act's reach (up, side), which a carried figure is drawn
       from (figDraw) and boxed by (react) */
    const rb=fb&&fb.rest&&fb.rest.w>0&&fb.rest.h>0?fb.rest:fb;
    if(rb&&rb.w>0&&rb.h>0){x=rb.x;y=rb.y;w=rb.w;h=rb.h;}
    const s=Math.max(8,Math.min(w,h)),feet=y+h-2;
    /* a figure on its way to its new tile (the board's relayout) is read afresh each frame, and once more after */
    const g={uid,tile:e.uid,i:e.stage,side:e.side,x:x+(w-s)/2,y:feet-s,s,e:Math.max(s,42),cx:x+w/2,cy:feet-s*.44,feet,head:feet-s*.8,w,h,
      fx:fb&&fb.fx!=null?fb.fx:null,fy:fb&&fb.fy!=null?fb.fy:null,reachUp:fb&&fb.up>0?fb.up:0,reachSide:fb&&fb.side>0?fb.side:0,card:e.cardId||'',_ver:pv('sliding',uid)?-1:gVer,_box:e,_at:at,_seen:was?was._seen:T,
      /* (the scale the board draws its figure at there, spotOf's k: a moved body is drawn at the size it stood at, THE
         BODY STAYS WHERE IT STOOD) */
      k:sp&&sp.k>0?sp.k:null};
    lastGeo.set(uid,g);return g;
  }
  /* The rail of a stage, as the park board lights it (D-204): each side's two halves, from its sign at its own end of
     the stage, round both corners and along both rails to the Crowd line; sampled every pixel. */
  const railCache=new Map();
  function rail(i,side){
    const st=stageBox(i);if(!st)return null;
    const key=i+side+'|'+st.x+','+st.y+','+st.w+','+st.h+','+st.mid;
    let r=railCache.get(key);if(r)return r;
    /* the board's own paths where it offers them (railOf), so what runs along the rail runs on its bulbs */
    const own=pv('railOf',i,side);
    if(own&&own.paths&&own.paths.length===2){
      r=own.paths.map(P=>{const pts=[];for(let s=0;s<=P.L;s+=1)pts.push(P.at(s));return {pts,L:pts.length};});
      railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
    }
    const MD=6,MR=Math.max(6,Math.min(30,st.w*.25)),c=st.x+st.w/2,mid=st.mid||(st.y+st.h/2);
    const sg=side==='rival'?1:-1,ey=side==='rival'?st.y+MD:st.y+st.h-MD,end=side==='rival'?mid-7:mid+7;
    const paths=[-1,1].map(dir=>{
      const pts=[],edge=dir<0?st.x+MD:st.x+st.w-MD,x1=edge-dir*MR,run=Math.max(0,Math.abs(x1-c));
      for(let s=0;s<=run;s+=1)pts.push([c+dir*s,ey]);
      const ccx=x1,ccy=ey+sg*MR,a0=sg>0?-PI/2:PI/2,a1=dir>0?0:PI;
      let da=a1-a0;while(da>PI)da-=TAU;while(da<-PI)da+=TAU;
      const L=Math.abs(da)*MR;
      for(let s=1;s<=L;s+=1){const a=a0+da*s/L;pts.push([ccx+Math.cos(a)*MR,ccy+Math.sin(a)*MR]);}
      for(let y=ccy;sg>0?y<=end:y>=end;y+=sg)pts.push([edge,y]);
      return {pts,L:pts.length};
    });
    r=paths;railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
  }
  const railAt=(P,s)=>P.pts[clamp(Math.round(s),0,P.L-1)];
  const crowdAt=i=>{const st=stageBox(i);return st?{x:st.x+st.w/2,y:st.mid||st.y+st.h/2}:{x:W/2,y:H/2};};
  function halfOf(i,side){
    const st=stageBox(i);if(!st)return {x:0,y:0,w:W,h:H,cx:W/2,cy:H/2};
    const h=st.half&&st.half[side]||{x:st.x,y:side==='rival'?st.y:st.y+st.h/2,w:st.w,h:st.h/2};
    return {x:h.x,y:h.y,w:h.w,h:h.h,cx:h.x+h.w/2,cy:h.y+h.h/2};
  }
  /* THE STAGE'S FLOOR, EDGE TO EDGE (owner, 2026-12-09, of a Blizzard on the live board: "Make sure stage effects such as
     freeze, cover the whole stage edge to edge (their side) with proper corner radius (there's space around it in the
     screenshot)"). What an effect lays over a whole stage or a half of one -- a Blizzard's cold, frost, flakes and drift,
     an Amp Up's field, a Zone's floor, a Startle Horn's blast -- covers the stage's floor up to the rail, round its
     corners, and stops there: the park view's stageClip (10 px in from the stage's box, its corners 22 px round, at the
     stage's scale), the very box a half's Liquid Tide fills and the won curtain covers, a half's cut at the Crowd line.
     From 2026-11-25 (the rounded corners for Blizzard and Amp Up) to this day they were clipped 4 px further in, and a
     band of the floor in its tide's colour showed between them and the rail all the way round. floorOf: the floor of a
     stage (side null) or of a side's half, in board px; floorPath: the whole floor's path (D: board px to the drawing's
     units), false where the park view has not laid the stage. */
  function floorOf(i,side){
    const k=pv('stageClip',i);if(!k||!(k.w>0&&k.h>0))return null;
    if(!side)return k;
    const h=halfOf(i,side),y0=Math.max(k.y,h.y),y1=Math.min(k.y+k.h,h.y+h.h);
    return y1>y0?{x:k.x,y:y0,w:k.w,h:y1-y0,r:k.r}:null;
  }
  function floorPath(c,i,D){
    const k=floorOf(i);if(!k)return false;const u=typeof D==='function'?D:(v=>v);
    roundBox(c,u(k.x),u(k.y),u(k.w),u(k.h),u(Math.max(0,Math.min(k.r,k.w/2,k.h/2))));return true;
  }
  /* Where a side's Liquid Tide stands this frame (D-213, 2026-11-25: the park board's Hype meter is the classic tides,
     inside the stage's border): its surface's place in the side's half at the share of the Crowd the board draws
     (railOf's frac, the tide's own curve), from the half's own end; x kept inside the border. A tide at nothing stands
     just inside the border at its own end. */
  function tideAt(i,side,x){
    const st=stageBox(i);if(!st)return {x:W/2,y:H/2,frac:0,inset:0,half:halfOf(i,side)};
    const h=halfOf(i,side),R0=pv('railOf',i,side),frac=R0&&Number.isFinite(R0.frac)?clamp(R0.frac,0,1):0,inset=10*(st.w||120)/120;
    const depth=clamp(frac*h.h,inset+2,h.h),y=side==='rival'?h.y+depth:h.y+h.h-depth;
    return {x:clamp(x==null?h.cx:x,st.x+inset+4,st.x+st.w-inset-4),y,frac,inset,half:h};
  }
  /* Where a side's cards come from: yours from the hand under the stage, the rival's from above it. */
  function handOf(i,side){
    const st=stageBox(i),cx=st?st.x+st.w/2:W/2;
    if(side==='you'){const h=anchors.hand;return {x:cx,y:h?h.y+Math.min(30,h.h*.4):(st?st.y+st.h+30:H-40)};}
    return {x:cx,y:st?st.y-14:10};
  }
  const actsOn=(i,side,filter)=>{const out=[];for(const r of acts.values())if(r.stageIdx===i&&(!side||r.side===side)&&(!filter||filter(r))){const g=geoOf(r.uid);if(g)out.push(g);}return out;};
  const performers=(i,side)=>actsOn(i,side,r=>r.type!=='attraction');
  const strongest=list=>list.slice().sort((a,b)=>b.s-a.s||a.y-b.y)[0];
  const openStages=()=>{const m=lastM,out=[];for(let i=0;i<3;i++)if(!(m&&m.stages&&m.stages[i]&&m.stages[i].closed))out.push(i);return out;};

  /* ---------- the clock of the effects and their timers ---------- */
  /* snap (THE STILL RESULT): under Reduce Motion a Trick's result plays at its resolution, every beat it would have
     spaced over its first SNAP_S seconds at once (resolveTrick); a timer keeps it for what it then sets off */
  let snap=false;const SNAP_S=1.25;
  /* CLOCK_EPS: a timer falls due, and a piece ends, a microsecond early. The clock (T) and a piece's age are two sums of
     the same frame times from different starts, so at a whole number of frames (the suites' stepped frames, a
     display's even ones) they rounded to either side of the same moment: the bow's last drawing ended a frame before
     the timer that hands it to its fade (a frame with no act: park-effects 4g, Tests, 12 Dec 2026), or the fade came
     a frame early beside it. With one tolerance on both they fall on one frame; the sums differ by far less (about
     1e-11 s, hours into a page). */
  const CLOCK_EPS=1e-6;
  const at=(d,fn)=>{if(snap&&rm&&(d||0)<=SNAP_S)d=0;timers.push({at:T+Math.max(0,d||0),fn,ctx:CUR,snap});};
  /* fn on the next frame, whatever the clock does meanwhile (a hit-stop holds it): a timer of no time set this frame falls
     due in this frame's own timers, after the events that set it (frames counts the frames drawn) */
  let frames=0;
  const atNext=fn=>{timers.push({at:T,fn,ctx:CUR,snap,frame:frames});};
  /* a moved act keeps its row hidden until it has landed; with motion off nothing is carried, and the rows stand as the
     match state they are (D-162) */
  function holdRows(list,d){
    if(rm||!(d>0))return;const u=T+d;
    for(const r of list){const k=String(r.uid);if(!(rowsUntil.get(k)>=u))rowsUntil.set(k,u);}
  }
  function effect(kind,id,fn){
    const c={id:++fxSeq,kind,ev:String(id==null?'':id),n:0,peak:0},prev=CUR;CUR=c;
    let d=0;try{d=fn()||0;}catch(error){report(error);}finally{CUR=prev;}
    effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);
    note(kind,id);return d;
  }

  /* ---------- particles ----------
     {k: sprite | draw(c, p, u), x, y, w, vx, vy, ax, ay, drag, rot, vr, life, delay, a / s / sx / sy keyframes, blend,
      tint, mix, z, path(u) | tick(p, dt, u), floor (bounce line), sway, cos (cosmetic), must, hold (a status: kept whole
      under Reduce Motion), big (draws across the screen), ext (the reach of its drawing about x, y, for the next frame's
      clear) or kept ([x0, y0, x1, y1]: a fixed box its drawing never leaves, cleared in place of that square)} */
  function rmStill(p){
    /* Reduce Motion: the impact frame, still, for 0.5 s (a status for its whole life; rmLife: a mark of THE STILL RESULT,
       its own), faded in and out (rmEnv); rmA: a still that plays its own fade (its a over its life, never its scale). */
    if(p.path){try{const q=p.path(.999,p);p.x=q[0];p.y=q[1];}catch(_){}}
    p.vx=p.vy=p.ax=p.ay=p.vr=0;p.path=null;p.sway=0;
    if(p.tick&&!p.rmTick)p.tick=null;
    if(!p.hold)p.life=p.rmLife||Math.min(p.life||.5,.5);
    if(p.rmA)return;
    let best=0,bu=0;for(let u=0;u<=1.0001;u+=.125){const a=kf(p.a,u);if(a>best+1e-3){best=a;bu=u;}}
    p.uFix=bu;
  }
  /* A still comes in over 0.08 s and goes over the last 0.3 s of its life (at most 40% of it): it had stood at its
     brightest for its half second and gone in one frame, which read as the game sticking (owner, 2026-11-29). */
  function rmEnv(p){const L=p.life||0;if(!(L>0))return 1;const t=Math.max(0,p.age);return clamp(Math.min(t/.08,(L-t)/Math.min(.3,L*.4)),0,1);}
  /* The stages a lesson holds back (S.lesson.hide: the First Show on the park board shows its side stages at M5, as
     today's board does, rivals-route-park.js THE LESSON'S REVEAL): nothing born on one of them plays, a particle or a
     status, and no Hype flows from it. A flight from elsewhere that only crosses one still flies. */
  let lessonHide=[];
  function onHidden(x,y){
    if(!lessonHide.length||!G||!G.st)return false;
    for(const i of lessonHide){const g=G.st[i];if(g&&x>=g.x-8&&x<=g.x+g.w+8&&y>=g.y-14&&y<=g.y+g.h+14)return true;}
    return false;
  }
  /* ---------- THE CURTAIN OVER ITS STAGE ----------
     (owner, 2026-11-29, on the live board: "Satin curtains are nice but they need to appear over characters/tricks not
     under them. The speaker is showing on top of it at the top right stage") A won stage's curtain is drawn on the park
     board's pk-air, and this canvas is laid over it (z 7, after it): an Amp Up's speaker and its field's light, a
     Crescendo's notes, a Sneak's wisps, a Freeze's ice, a stink cloud's puffs, anything played on the stage or spilling
     onto it, stood on the closed curtain. The park view says how far each stage's curtain covers it (curtainOf: 0
     open, the two halves' k while its Ovation closes them, 1 shut; covers, read each frame) and where (stageClip, the
     stage's floor; shut, its Crowd line's band across the rails too, where the crown and the line's clamps stand over
     the curtain). Then:
     - a stage shut plays nothing of its own: what was born on it goes (shutStage), nothing more is born on it (add),
       its acts' and fields' marks are not drawn (statusList), its steady notes, wisps and puffs stop (steady), and a
       Trick of the engine's on it alone ends (ctLive), so the canvas can go still over a won stage;
     - everything else this canvas draws where a curtain stands -- a stage's own while its halves close, the light of a
       neighbour's act, a Trick's reach -- is wiped off the curtain's place after it is drawn (wipe: the shapes the
       curtain covers, inside the boxes of what reached them, cleared on this canvas alone: no new canvas, no picture,
       no full-screen pass);
     - what plays OVER the curtain stays over it: the Ovation's crown slamming onto the closed curtain and its gold
       glow (over; no stars rise from it to the HUD since 2026-12-16), and a flight from another stage only crossing it
       (a Move's arc, a star on its way): those are drawn after the wipe. The crown, its clamps and the HUD stand over
       this canvas or in the park's own picture of the won stage, which is never touched. */
  let covers=[],shut=[false,false,false],OVER=false;
  /* the stage whose box holds a point (-1: none) */
  function homeOf(x,y){
    if(!G||!G.st)return -1;
    for(let i=0;i<3;i++){const g=G.st[i];if(g&&x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h)return i;}
    return -1;
  }
  /* the curtains as the park view draws them this frame */
  function readCovers(now){
    const was=shut;covers=[];shut=[false,false,false];
    if(!G||!G.st)return;
    for(let i=0;i<3;i++){
      const g=G.st[i],k=Math.min(1,Number(pv('curtainOf',i,now))||0);if(!g||!(k>0))continue;
      const L=pv('stageClip',i);if(!L||!(L.w>0&&L.h>0))continue;
      const s=(L.r/22)||1,cy=Number.isFinite(g.mid)?g.mid:g.y+g.h/2,band=k>=1?[cy-7*s,cy+7*s]:null;
      covers.push({i,k,L,band,x0:k>=1?g.x:L.x,x1:k>=1?g.x+g.w:L.x+L.w,y0:band?Math.min(L.y,band[0]):L.y,y1:band?Math.max(L.y+L.h,band[1]):L.y+L.h});
      if(k>=1)shut[i]=true;
    }
    for(let i=0;i<3;i++)if(shut[i]&&!was[i])shutStage(i);
  }
  function shutStage(i){
    for(const p of parts)if(!p.dead&&!p.over&&p.home===i){kill(p);stats.curtained++;}
    decals[i]=[];
  }
  /* what the Ovation plays over its own closed curtain (the crown's slam and its glow) */
  function overCurtain(fn){const was=OVER;OVER=true;try{fn();}finally{OVER=was;}}
  /* a Trick of the engine's that touches only shut stages (its stage, the body it moved and where to): nothing of it shows */
  function ctShut(inst){
    if(!shut[inst.stage]||inst.id==='grand_parade'||inst.id==='spotlight_flick')return false;
    if(inst.toStage!=null&&!shut[inst.toStage])return false;
    const a=inst.aimUid&&acts.get(String(inst.aimUid));if(a&&!shut[a.stageIdx])return false;
    const f=inst.from;if(f&&f.i!=null&&!shut[f.i])return false;
    return true;
  }
  const meetsCover=(b,c)=>!b||(b[0]<c.x1&&c.x0<b[2]&&b[1]<c.y1&&c.y0<b[3]);
  /* the shapes a curtain covers, as one path: shut, its rounded floor and the band of its Crowd line on either rail;
     closing, its two halves, each rounded where the floor is */
  function coverPath(c,v){
    const L=v.L,r=Math.max(0,Math.min(L.r,L.w/2,L.h/2));
    const side=(x,w,left)=>{const q=Math.max(0,Math.min(r,w,L.h/2)),y=L.y,h=L.h;
      if(left){c.moveTo(x+w,y);c.lineTo(x+q,y);c.arcTo(x,y,x,y+q,q);c.lineTo(x,y+h-q);c.arcTo(x,y+h,x+q,y+h,q);c.lineTo(x+w,y+h);}
      else{c.moveTo(x,y);c.lineTo(x+w-q,y);c.arcTo(x+w,y,x+w,y+q,q);c.lineTo(x+w,y+h-q);c.arcTo(x+w,y+h,x+w-q,y+h,q);c.lineTo(x,y+h);}
      c.closePath();};
    if(v.k>=1){
      c.moveTo(L.x+r,L.y);c.arcTo(L.x+L.w,L.y,L.x+L.w,L.y+L.h,r);c.arcTo(L.x+L.w,L.y+L.h,L.x,L.y+L.h,r);c.arcTo(L.x,L.y+L.h,L.x,L.y,r);c.arcTo(L.x,L.y,L.x+L.w,L.y,r);c.closePath();
      if(v.band){const h=v.band[1]-v.band[0];c.rect(v.x0,v.band[0],L.x-v.x0,h);c.rect(L.x+L.w,v.band[0],v.x1-L.x-L.w,h);}
      return;
    }
    const hw=L.w/2*v.k;if(!(hw>0))return;
    side(L.x,hw,true);side(L.x+L.w-hw,hw,false);
  }
  /* wipe what was drawn where each curtain stands, inside the box of what reached it this frame (null: anywhere) */
  function wipeCovers(reach){
    for(let n=0;n<covers.length;n++){
      const b=reach[n];if(b===undefined)continue;const v=covers[n];
      const x0=Math.max(v.x0,b?b[0]:-1e9)-1,y0=Math.max(v.y0,b?b[1]:-1e9)-1,x1=Math.min(v.x1,b?b[2]:1e9)+1,y1=Math.min(v.y1,b?b[3]:1e9)+1;
      if(!(x1>x0&&y1>y0))continue;
      ctx.save();base(ctx);ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';
      ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();
      ctx.beginPath();coverPath(ctx,v);ctx.fill();
      ctx.restore();stats.wiped++;
    }
  }
  function add(p){
    const c=CUR;
    if(lessonHide.length&&onHidden(Number(p.x)||0,Number(p.y)||0))return null;
    /* a shut stage plays nothing of its own (THE CURTAIN OVER ITS STAGE); what plays over its curtain still does */
    if(OVER)p.over=true;
    p.home=homeOf(Number(p.x)||0,Number(p.y)||0);
    if(!p.over&&p.home>=0&&shut[p.home]){stats.curtained++;return null;}
    /* Reduce Motion: no cosmetic sparkle, nothing flying, no figure carried (it stands in its rest pose, D-207). */
    if(rm&&(p.cos||p.flying||(p.draw&&p.draw._fig&&!p.rmFig)))return null;
    if(rm&&snap&&p.delay>0&&p.delay<=SNAP_S)p.delay=0;
    /* a carried figure is never refused: the board's own figure is hidden for it (carry), so refusing it left the act
       unseen (a crew's third and fourth members' entrances, a sweep of 2026-11-26); past its effect's budget it is
       drawn uncounted, and at the screen's it takes a cosmetic's place where one is live */
    const fig=!!(p.draw&&p.draw._fig),over=!!c&&c.n>=BUDGET.perEffect;
    /* a figure of an act whose exit plays is that exit's alone (ITS EXIT TAKES ITS FIGURE) */
    if(fig&&leaving.size){const q=leaving.get(p.draw._uid);if(q&&q.c!==c&&T<q.until)return null;}
    if(over&&!fig){stats.refused++;return null;}
    const n=live+statusDraws;
    if(p.cos&&n>BUDGET.cosmeticAbove){stats.refused++;return null;}
    if(n>=BUDGET.onScreen){
      if(!p.must&&!fig){stats.refused++;return null;}
      let k=-1;for(let j=0;j<parts.length;j++)if(parts[j].cos&&!parts[j].dead){k=j;break;}
      if(k>=0)kill(parts[k]);else if(!fig){stats.refused++;return null;}
    }
    if(c&&!over){c.n++;if(c.n>c.peak)c.peak=c.n;p.fx=c;}
    /* (an exit's pieces ride with the spot its act keeps, an entrance's with its act's tile: follow; never another act's
       figure, which an effect may move as well (a Huge landing hops its neighbours), nor a piece that clears a fixed box
       of its own, kept, which a ride would leave behind) */
    if(p.fol===undefined&&c&&c.fol&&!p.kept&&!(p.draw&&p.draw._uid&&p.draw._uid!==c.fol.uid))p.fol=c.fol;
    p.age=-(p.delay||0);p.born=T;p.vx=p.vx||0;p.vy=p.vy||0;p.rot=p.rot||0;
    if(rm)rmStill(p);
    if(p.trace){born.push({t:p.trace,x:+(+p.x||0).toFixed(1),y:+(+p.y||0).toFixed(1),h:p.traceH===undefined?null:+(+p.traceH).toFixed(1),T:+(T+(p.delay||0)).toFixed(3)});if(born.length>300)born.splice(0,100);}
    live++;if(p.under)liveUnder++;(pending||parts).push(p);
    return p;
  }
  function kill(p){if(p&&!p.dead){p.dead=true;live--;if(p.under)liveUnder--;if(p.fx)p.fx.n--;}}
  /* THE PICTURES' CLOCK (the owner's video from the Android app, 2026-12-03: "The animation of some performers still
     sometimes has a jump when they exit the stage"): a piece is as old as the effects' clock has run since it was made, the clock its timers keep.
     One made this frame (an effect started from the frame's events, or by a timer that fell due) is not aged by the
     frame it was made in: its first frame is its start. It had been, so each piece ran a frame ahead of the timers set
     beside it, and every picture an effect hands on to the next at a timer (a bow's last drawing to its fade, the Hook's
     wait to its yank, the ice block to its shards) was gone a frame before the next came: a frame of nothing, as long as
     the frame its effect started in (up to a tenth of a second, and held by a hit-stop meanwhile). Now a piece whose life
     is the time to a timer ends on the very frame that timer adds what follows it. */
  function step(DT){
    pending=[];
    const keep=[];
    for(const p of parts){
      if(p.dead)continue;
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      const dt=p.born===T?0:DT;
      p.age+=dt;
      if(p.age<0){keep.push(p);continue;}
      if(!p.started){p.started=true;if(p.onStart)try{p.onStart(p);}catch(_){}}
      const u=p.life?Math.min(1,p.age/p.life):0;
      try{
        if(p.tick)p.tick(p,dt,u);
        else if(p.path){const q=p.path(p.pe?EZ[p.pe](u):u,p);p.x=q[0];p.y=q[1];}
        else if(!rm){
          p.vx+=(p.ax||0)*dt;p.vy+=(p.ay||0)*dt;
          if(p.drag){const f=Math.exp(-p.drag*dt);p.vx*=f;p.vy*=f;}
          p.x+=p.vx*dt+(p.sway?Math.sin(p.age*(p.swf||7)+(p.ph||0))*p.sway*dt:0);p.y+=p.vy*dt;
          if(p.floor!==undefined&&p.y>p.floor){p.y=p.floor;p.vy=-Math.abs(p.vy)*(p.bounce||0);p.vx*=.55;p.vr=(p.vr||0)*.45;}
        }
      }catch(_){p.kill=true;}
      if(!rm)p.rot+=(p.vr||0)*dt;
      if(p.life&&p.age>=p.life-CLOCK_EPS){kill(p);if(p.onEnd)try{p.onEnd(p);}catch(_){}continue;}
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      keep.push(p);
    }
    parts=keep.concat(pending.filter(p=>!p.dead));pending=null;
  }
  /* ---------- drawing ---------- */
  /* Each picture drawn leaves its box (CSS px); the next frame clears those boxes, joined where they meet, and not the
     whole canvas: a phone's GPU pays for every pixel a frame touches, and a few stars over three stages would
     otherwise clear the screen between them. */
  let box=null;
  const grow=(x,y,r)=>{(box||(box=[])).push([x-r,y-r,x+r,y+r]);};
  const meets=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
  function joined(list){
    const out=[];
    for(const r of list){let q=r;for(let k=out.length-1;k>=0;k--)if(meets(out[k],q)){const o=out.splice(k,1)[0];q=[Math.min(o[0],q[0]),Math.min(o[1],q[1]),Math.max(o[2],q[2]),Math.max(o[3],q[3])];k=out.length;}out.push(q);}
    return out;
  }
  function base(c){c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);}
  /* Everything drawn last frame lay in its boxes (prevBox) unless fullClear says otherwise, so once anything was drawn
     the canvas is cleared whole: the same pixels. A canvas cleared only in part keeps its last frame, and Chrome on
     Android copies a canvas changed in part before it draws on it again (the Galaxy A50, 2026-11-26, the board's speed
     check round 15: the normal board 18 to 29 frames a second as cleared in part, 38 cleared whole; the busiest moment
     19 against 24). A canvas cleared whole starts its frame afresh. Nothing drawn and nothing to clear: left as it is. */
  function clear(){
    ctx.setTransform(1,0,0,1,0,0);
    if(fullClear||prevBox){ctx.clearRect(0,0,cv.width,cv.height);fullClear=false;}
  }
  /* THE EFFECTS' OWN BOX (2026-11-29, the Galaxy A50's slow second: round 37 read 46 ms of script a frame and gaps of
     half a second with Startle Horn, Magnet Beam, Amp Up and Big Splash playing together, the phone's graphics behind).
     This canvas reached over the whole match screen and was cleared and laid over the board on every frame anything
     played, which on a performing board is every frame (the +N on its way to the rail); what it drew covered about 15%
     of it on a normal board and 20 to 60% with Tricks (the board's speed check, the cloud's census). On the Mali each
     canvas changed in a frame costs by its size (round 36: the canvas under the figures sized to what it holds took
     Big Splash from 33 to 43.5 frames a second). Now, before each frame is drawn, the box everything it draws stays
     inside is read from what draws it: each status's own box (its rect, or its reach about its place), each particle's
     square (the one each draw has always left for the next frame's clear: its reach at its size), a carried figure's
     square from the box its figure covered last frame at its size now, with room to move. The canvas stands on just
     that box, at the grid's own pixels (a corner a whole device pixel of the grid), and draws as before, its origin
     moved by the corner: the same pictures in the same places. A big particle, a status with no box, or a carried
     figure not drawn yet lays the canvas whole. While it shows it keeps its size and moves (sized again it is a new
     canvas for the phone's GPU), unless it holds four times the pixels the box needs, or over 1.6 times them for 30
     frames running (the canvas under the figures: 1.25; this one is sized again with room to grow, below). */
  const FX_PAD=6,FIG_ROOM=24;
  const pcLink=()=>{const o=globalThis.__PARK_PC_SHEETS__;if(o===true||o===false)return o;try{return document.documentElement.hasAttribute('data-rr-pc');}catch(_){return false;}};
  function fitBox(st,list){
    let r=null,whole=false;
    const add=(x0,y0,x1,y1)=>{if(r){if(x0<r[0])r[0]=x0;if(y0<r[1])r[1]=y0;if(x1>r[2])r[2]=x1;if(y1>r[3])r[3]=y1;}else r=[x0,y0,x1,y1];};
    for(const s of st){if(s.rect)add(s.rect[0],s.rect[1],s.rect[2],s.rect[3]);else if(s.r)add(s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r);else{whole=true;break;}}
    if(!whole)for(const p of list){
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      if(kf(p.a,u)*(p.alpha===undefined?1:p.alpha)<=.004)continue;
      if(p.big){whole=true;break;}
      if(p.kept){add(p.kept[0],p.kept[1],p.kept[2],p.kept[3]);continue;}
      /* (a particle riding a spot, follow, is boxed where draw() places it this frame, at the spot's size) */
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const k=Math.abs(kf(p.s,u)*Math.max(kf(p.sx,u),kf(p.sy,u))),e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,k)*Math.max(1,fk)+FX_PAD;
      add(px-e,py-e,px+e,py+e);
      if(p.draw&&p.draw._fig){if(p._fbR==null){whole=true;break;}const q=p._fbR*Math.max(1,k/(p._fbK||1))+FIG_ROOM;add(px-q,py-q,px+q,py+q);}
    }
    if(whole)return [0,0,FW,FH];
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)-2),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)-2),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)+2),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR)+2);
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  function fit(st,list){
    const B=fitBox(st,list);if(!B)return;
    let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
    /* (THE PC'S GRAPHICS LINK, rivals-route-park.js: on Google Play Games on PC a canvas sized again is a new texture made
       across the virtual machine's link to Windows, a round trip the GPU thread waits on, so there the canvas keeps the
       size it has whenever the box fits in it and only grows, with room, as above: about three new canvases a second in
       a busy match became none once it had grown. Phones keep the fitted box.) */
    const pc=pcLink()&&cv.width>1&&cv.height>1,was=!!prevBox||pc,big=cv.width*cv.height;
    bOver=was&&big>1.6*w*h?bOver+1:0;
    if(was&&cv.width>=w&&cv.height>=h&&(pc||big<=4*w*h&&bOver<30)){w=cv.width;h=cv.height;x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
    /* (outgrown while it shows, it is sized again with room to grow: a tenth more each way, never less than it was, so
       the pools and +N of a normal board coming and going do not make a new canvas about twice a second) */
    if((cv.width!==w||cv.height!==h)&&was&&(w>cv.width||h>cv.height)){const w2=Math.min(FW,Math.max(cv.width,Math.ceil(w*1.1))),h2=Math.min(FH,Math.max(cv.height,Math.ceil(h*1.1)));
      x0=Math.max(0,Math.min(x0-((w2-w)>>1),FW-w2));y0=Math.max(0,Math.min(y0-((h2-h)>>1),FH-h2));w=w2;h=h2;}
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;bOver=0;prevBox=null;fullClear=false;}
    else if(x0!==BX||y0!==BY)fullClear=true;
    /* THE SHOWN BOX FOLLOWS THE PICTURE (2026-12-03, a player's Samsung video: the rival's hopping crew drawn about 1.9
       times their size, half a lane to the right, over the won stage beside them, for a quarter second at a time). The
       canvas is laid again on every frame it is fitted: layFx writes the style only when the box it computes differs
       from the one written. It had been laid only when its corner or its size differed from the last fit's, which a
       measure (place) does not record: a measure lays it whole, and a fit back to the very box it held before at the
       grid's corner (the spotlights from above the frame and the glows past stage 0's left edge keep it there) resized
       the picture and left it shown in the whole grid's box, stretched by the grid's size over the box's about the
       screen's top left (a box half the screen wide: 1.9 times across) until the box next moved. */
    BX=x0;BY=y0;layFx();
  }
  function draw(){
    const st=statusList();
    /* The statuses carry the state of the match and are always drawn: when they grow, the oldest particles give way
       (cosmetic first, then the rest) so the screen never holds more than the budget. */
    let over=live+st.length-BUDGET.onScreen;
    for(const pass of [p=>p.cos,p=>!p.must,()=>true]){if(over<=0)break;for(const p of parts){if(over<=0)break;if(!p.dead&&pass(p)){kill(p);over--;}}}
    keepHidden(parts,frameNow());
    /* (what lies on the floor is drawn on the canvas under the figures: THE FLOOR UNDER THE FIGURES, ctUnder) */
    const list=parts.filter(p=>p.age>=0&&!p.dead&&!p.under).sort((a,b)=>(a.z||0)-(b.z||0));
    fit(st,list);
    clear();box=null;let n=0;
    /* drawn with the grid's origin moved by the canvas's corner (OX, OY are the board's place in the grid) */
    const ox=OX,oy=OY;OX=ox-BX/DPR;OY=oy-BY/DPR;
    try{
    /* THE CURTAIN OVER ITS STAGE: what reached each curtain this frame (undefined: nothing; null: anywhere; else its
       box), wiped off it once all is drawn, and what plays over a curtain, drawn after that */
    const reach=covers.length?[]:null,late=reach?[]:null;
    /* (a mark of one stage's own, st, is drawn inside that stage: it reaches no other stage's curtain) */
    const reached=(b,st)=>{for(let j=0;j<covers.length;j++){if((st!=null&&covers[j].i!==st)||!meetsCover(b,covers[j]))continue;const r=reach[j];if(r===null)continue;
      reach[j]=!b?null:r===undefined?[b[0],b[1],b[2],b[3]]:[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])];}};
    /* where a particle's drawing reaches (board px; null: anywhere): what it says (kept, ext), a carried figure's own
       drawing, else its width each way about its place at its size; tighter than the square its clear takes, which
       keeps room for the next frame, so the light of an act beside a curtain is not wiped off the curtain for nothing */
    const reachOf=(p,k)=>{
      if(p.big)return null;if(p.kept)return p.kept;if(p.draw&&p.draw._fig&&!p._fb)return null;
      /* (a particle riding a spot, follow, reaches about where draw() places it this frame, at the spot's size) */
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const e=(p.ext||(p.w||30))*Math.max(1,Math.abs(k))*Math.max(1,fk),b=[px-e,py-e,px+e,py+e];
      return p._fb?[Math.min(b[0],p._fb[0]),Math.min(b[1],p._fb[1]),Math.max(b[2],p._fb[2]),Math.max(b[3],p._fb[3])]:b;
    };
    /* a flight from another stage, or the Ovation's own over its curtain, where it meets a curtain */
    const overCover=(p,k)=>{
      if(!p.over&&!p.flying)return false;
      const b=reachOf(p,k);
      for(const c of covers)if(meetsCover(b,c)&&(p.over||p.home!==c.i))return true;
      return false;
    };
    let si=0;
    const drawStatus=upto=>{while(si<st.length&&(st[si].z||0)<=upto){const s=st[si++];try{ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';base(ctx);s.draw(ctx);ctx.restore();}catch(_){try{ctx.restore();}catch(_){}}if(s.rect)(box||(box=[])).push(s.rect);else if(s.r)grow(s.x,s.y,s.r);else fullClear=true;n++;
      if(reach)reached(s.rect||(s.r?[s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r]:null),s.st);}};
    /* one particle drawn */
    const paint=(p,u,a,s,sx,sy)=>{
      ctx.globalAlpha=Math.min(1,a);ctx.globalCompositeOperation=p.blend||'source-over';
      /* riding a spot (follow): placed and sized with it about its feet; a carried figure takes its size from the board */
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;p._X=X;p._Y=Y;}
      const ks=fk!==1&&!(p.draw&&p.draw._fig)?fk:1;
      ctx.setTransform(DPR,0,0,DPR,(X+OX)*DPR,(Y+OY)*DPR);
      if(p.rot)ctx.rotate(p.rot);
      if(s*ks!==1||sx!==1||sy!==1)ctx.scale(s*sx*ks,s*sy*ks);
      p._fb=null;
      try{if(p.draw)p.draw(ctx,p,u);else sprite(ctx,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(_){}
      /* (a carried figure's own box joins the square about its particle, which still holds what its draw adds: a badge) */
      const e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,Math.abs(s*Math.max(sx,sy)));
      if(p.big)fullClear=true;else if(p.kept)(box||(box=[])).push(p.kept);
      else{if(p._fb)(box||(box=[])).push(p._fb);grow(X,Y,e*Math.max(1,fk));}
      n++;
    };
    for(const p of list){
      drawStatus(p.z||0);
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1);if(a<=.004)continue;
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u);p._k=s*Math.max(sx,sy);p._a=Math.min(1,a);
      if(reach&&overCover(p,p._k)){late.push([p,u,a,s,sx,sy]);continue;}
      paint(p,u,a,s,sx,sy);
      if(reach)reached(reachOf(p,p._k));
    }
    drawStatus(Infinity);
    if(reach){wipeCovers(reach);for(const q of late)paint(q[0],q[1],q[2],q[3],q[4],q[5]);}
    }finally{OX=ox;OY=oy;}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.setTransform(1,0,0,1,0,0);
    prevBox=box?joined(box):null;stats.drawn=n;if(n>stats.peak)stats.peak=n;
    return n;
  }

  /* ---------- carrying a figure ---------- */
  /* The park board's figure of a body, drawn on this canvas (its feet at the particle), while the board's own is
     hidden: so a figure can fly a Move, rise out of the lift ring, spin off on the Hook or dissolve. clip: a box in
     board pixels the drawing stays inside (its tile, its stage).
     The board's figure is hidden while this canvas draws it and shows again from the frame the drawing here ends: a
     frame of both shows nothing (the two stand in one pose at either end), a frame of neither is a blink (owner,
     2026-11-26: "You are responsible to make sure all is perfect"; a hop's end, a Move's take-off and landing and a
     code entrance's end each left 2 to 5 frames of no figure). carry() hides it where the hiding starts before the
     drawing (a figure on its way in, a crate it opens out of) and ends with that effect's drawing, less HAND_MS (the
     board paints a frame's figures before this canvas steps, so its clock reaches the end first; both on the frame's own
     time, frameNow); and each frame a
     figure is drawn here keeps its board figure hidden at least until that drawing ends, on this canvas's own clock (a
     hit-stop holds it: keepHidden). hideTo keeps what was asked, for keepHidden to extend. */
  const HAND_MS=20,hidUntil=new Map();
  function hideTo(uid,until){uid=String(uid);hidUntil.set(uid,until);pv('hideFigure',uid,until);}
  function carry(g,ms){if(g&&!rm)hideTo(g.uid,frameNow()+Math.max(0,ms));}
  /* the frame's own time (S.now), the clock the board reads its hidden figures by: the moment this canvas is drawn is
     later in the frame by however long the frame's work took, and a hide timed from it ended a frame after its drawing
     here (a code entrance's end, a crew member's) */
  function frameNow(){return lastNow||performance.now();}
  /* THE GIFT BOX FROM THE DROP (owner, 2026-12-14, of his recordings of the park board on the new renderer: the Snack
     Cart he played stood on its tile as its cart, vanished when the server answered, and came back out of the set-up's
     gift box; asked which he wanted, he chose "Gift box from the drop"). Your Attraction on its way in stands as the
     set-up's gift box from the frame its card is dropped: the box comes out of its puff and lands with its thud there
     and then (what the set-up opened with at the answer), breathes with its tile while the server has not answered (the
     pulse of your card on its way in, S.spawnAlpha, as its figure would), and the set-up goes on from it when the act
     comes (attractionSetup: on the clock the box has kept since the drop, so the cart unfolds 0.9 s after the drop where
     the answer has come by then, and with the box's stretch as soon as it comes where it has not). The board leaves
     the figure undrawn for it (rivals-route-park.js, syncFigures: boxed), BOX_HOLD_MS at a time, said again on each
     frame the box is up; a box withdrawn (a play the server refused) goes with its tile. A rival's Attraction, which is
     never seen on its way in, sets up as it did, and under Reduce Motion nothing here plays and the cart stands as it
     did (D-162).
     boxes: each waiting box by its tile's element, which the act that answers it takes over (rivals.js claimPendingActs). */
  const BOX_LIFE=.9,BOX_OPEN=.78,BOX_SOLID=.12,BOX_HOLD_MS=250,BOX_A=[[0,0],[.12,1]],BOX_S=[[0,.2],[.22,1.12,'out'],[.33,.94],[.42,1]];
  const boxes=new Map();
  let spawnAlpha=null;
  const boxPulse=()=>{if(typeof spawnAlpha!=='function')return 1;try{const v=Number(spawnAlpha(frameNow(),false));return v>0&&v<=1?v:1;}catch(_){return 1;}};
  function boxScan(){
    if(rm||!G||!usable(page)||!park||typeof park.giftBox!=='function')return;
    for(const t of G.tiles||[]){
      const el=t.tile,d=el&&el.dataset;
      if(!d||d.pending!=='1'||d.pendingKind!=='attraction'||boxes.has(el))continue;
      /* (only where the board holds its figure back for the box: a figure it draws keeps its tile) */
      if(pv('giftBox',t.uid)!==true)continue;
      effect('setup-box',t.uid,()=>boxWaits(t));
    }
  }
  function boxWaits(t){
    const uid=String(t.uid),node=t.tile,g=geoOf(uid);if(!g)return 0;
    /* (the set-up's opening, here: the crate appears where the attraction will stand, out of a puff) */
    glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
    smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});
    const box=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,z:36,ext:g.e*2,must:true,box:uid,alpha:0,
      tick(p){
        /* withdrawn (the server refused the play), or its act came with no set-up to open it (a board read afresh) */
        const e=G&&G.by&&G.by[uid],d=node.dataset;
        if(!e||e.tile!==node||!d||d.pending!=='1'){p.kill=true;return;}
        /* (where its figure would stand this frame: a half laid out again while it waits moves it) */
        const q=geoOf(uid);if(q){p.x=q.cx;p.y=q.feet;p.w=q.e*.85;p.ext=q.e*2;}
        hideTo(uid,frameNow()+BOX_HOLD_MS);
        p.alpha=kf(BOX_A,Math.min(1,p.age/BOX_LIFE))*boxPulse();
      },
      draw(c,p){const k=kf(BOX_S,Math.min(1,p.age/BOX_LIFE));c.scale(k,k);sprite(c,'crate',p.w,.5,.92);},
      onKill(p){if(boxes.get(node)===p)boxes.delete(node);}});
    if(!box)return 0;
    boxes.set(node,box);hideTo(uid,frameNow()+BOX_HOLD_MS);
    /* its thud, as it lands (opened: the act whose set-up took the box over meanwhile) */
    at(.25,()=>{if(box.dead&&!box.opened)return;const q=geoOf(box.opened||uid)||g;cue('crate');impact(q.cx,q.feet-4,{size:.7,fy:q.feet,shake:2});});
    return BOX_LIFE;
  }
  /* a particle that carries a figure to its end, as an onStart: the hide is set again from the particle's own life once
     it starts, so it ends HAND_MS before the drawing does (a carry timed from its effect's start ran up to a frame past
     the drawing, a frame of no figure at a code entrance's end) */
  const handBack=g=>p=>carry(g,Math.max(0,p.life-Math.max(0,p.age))*1000-HAND_MS);
  function keepHidden(list,now){
    if(rm)return;
    let ends=null;
    for(const p of list){const u=p.draw&&p.draw._uid;if(!u||p.dead||!p.life||p.age<0)continue;const e=now+(p.life-p.age)*1000-HAND_MS;(ends||(ends=new Map())).set(u,Math.max(ends.get(u)||0,e));}
    if(ends)for(const [u,e] of ends)if(e>(hidUntil.get(u)||0))hideTo(u,e);
  }
  /* What a carried figure covered this frame (the board's drawFigure gives its box in canvas pixels), in board pixels
     on the particle: the next frame clears that box (draw), not a square of the figure's narrower side about its feet,
     which a tall figure overtops (a frame of its top was left on this canvas, a smear while it moved and a picture
     after it ended, shown again with the next effect); dk, the scale of the tile it was drawn at (o.scale aside), for the
     suites (stats().figures[].dk, as the board's own probe().frames.k) */
  function drewAt(p,b,dk){if(p&&b.length===4){const q=p._fb=[b[0]/DPR-OX,b[1]/DPR-OY,b[2]/DPR-OX,b[3]/DPR-OY];p._dk=dk>0?dk:null;
    /* (its reach from where it was drawn, its particle or the spot it rides, at its size, for the next frame's box: fit) */
    const cx=p.fol&&p._X!=null?p._X:p.x,cy=p.fol&&p._Y!=null?p._Y:p.y;
    p._fbR=Math.max(Math.abs(q[0]-cx),Math.abs(q[2]-cx),Math.abs(q[1]-cy),Math.abs(q[3]-cy));p._fbK=Math.max(1e-3,Math.abs(p._k||1));}}
  /* THE SPOT A LEAVING ACT KEEPS (rivals-route-park.js; owner, 2026-11-29: "when a performer is doing their exit
     reaction, they should still take space"): the board keeps a leaving act's spot while its exit plays there, and when
     its half is laid out again meanwhile (a card played there) it slides that spot with the others. Everything the exit
     draws rides with it (an effect's follow: add gives it to each particle the effect makes, at once or later): drawn
     where the spot's feet stand this frame, scaled with it about them. Read once a frame; where the board no longer
     keeps the spot (its exit has played) the pieces stay where it last stood and fade out in FOL_FADE_MS (its fourth
     number, a factor of their alpha): the half closes up over that place then, and a rose still lying there for its
     1.6 s was drawn over the performer that slid in (owner's park QA, 2026-11-30: a rival's roses on the Balloon
     Vendor's head). Null where the board has no figure there.
     An entrance rides its act's tile the same way (THE ENTRANCE RIDES ITS TILE, entrance): a half laid out again
     while it plays (a leaving act's spot let go, another card played there) moved the newcomer, and its spotlight,
     burst ring, glow and dust stayed in the cell it had left, under whichever act slid in.
     AN EXIT NEVER GROWS WITH ITS SPOT (owner, 2026-12-01: "the rival had the 3 crew balls on the left stage, when they
     died, the bye animation was big and in the middle of the screen almost"): a leaving act's figure is drawn at the size
     it stood at (the board draws it no more, so nothing makes it bigger), and its exit's pieces rode a spot that grew
     when its half was laid out with fewer acts, its spotlight, roses and dust up to about five times their size over a
     figure that had not grown. The board no longer moves a leaving act's spot for a half that only lost acts (relayout:
     a crewmate's spot let go first, a neighbour moved off), and an exit's follow (grow false) takes a spot that shrinks
     or slides (a card played into the half) but never one that grows (that card played as the others' spots are let
     go). An entrance still grows with its tile: its figure is the board's, drawn at its tile's size. */
  const FOL_FADE_MS=200;
  /* the effect being made rides g's spot (its act's tile, or the spot a leaving act keeps): each piece it adds from here,
     at once or later (its timers keep the effect), unless the piece says otherwise. Not under Reduce Motion, where
     nothing moves (D-162). */
  function ride(g){const fol=rm?null:follow(g);if(CUR&&fol)CUR.fol=fol;return fol;}
  function follow(g,grow){
    const b0=g?pv('spotOf',g.uid):null;if(!b0||!(b0.k>0))return null;
    let at=-1,last=[0,0,1,1],lost=0;
    const f=()=>{const now=frameNow();if(at!==now){at=now;const b=pv('spotOf',g.uid);
      if(b&&b.k>0){lost=0;last=[b.fx-b0.fx,b.fy-b0.fy,grow===false?Math.min(1,b.k/b0.k):b.k/b0.k,1];}
      else{if(!lost)lost=now;last=[last[0],last[1],last[2],Math.max(0,1-(now-lost)/FOL_FADE_MS)];}}return last;};
    f.ax=b0.fx;f.ay=b0.fy;f.uid=String(g.uid);return f;
  }
  function figDraw(g,o){
    o=o||{};
    /* a particle stands at the figure's (cx, feet), the middle of its rest box; its feet are drawn where the board's own
       stand (fx, fy), so the two pictures meet exactly at either end of a carry. THE CODE ENTRANCE'S FEET (2026-12-03): a
       figure read before the board had placed it (an act just come on, its first drawing still being cut) has no feet
       yet, and its code entrance stood them on its tile's bottom edge, 14 px below the board's own floor line, where the
       board then took it over (every rival card, whose drawn entrance is not on the device): they are read again each
       frame until the board has placed it */
    let dx=0,dy=0,got=false;
    const feet=()=>{if(got||!g)return;const q=g.fx!=null?g:geoOf(g.uid);if(q&&q.fx!=null&&q.fy!=null){dx=q.fx-g.cx;dy=q.fy-g.feet;got=true;}};
    feet();
    const f=(c,p)=>{
      if(!g)return;
      feet();
      const k=o.clip,b=[];
      if(k){
        const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(k.x,k.y,k.w,k.h);c.clip();c.setTransform(m0);
        const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
        pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,true);
        c.restore();drewAt(p,b,O.drawnK);return;
      }
      const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
      // The bitmap deck is above the entire scene. Give an actor inside a bubble or a grip to a scene layer
      // between the back and front of the effect, using exactly this transform. It must never be drawn twice.
      const transit=p?.transit;
      if(transit&&abilityOn()&&abilities.includes(transit)&&tlLayer('flight')?.c){
        tlCarried(c,g.uid,O,false);
        const cr=TL_CARRY.get(g.uid);if(cr){cr.body=p;transit.frame=frames;return;}
      }
      pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,false);if(o.ice)icy(c,b);else if(o.green)sickly(c,b,typeof o.green==='function'?o.green(p):o.green);drewAt(p,b,O.drawnK);
    };
    f._fig=true;f._uid=g?String(g.uid):null;return f;
  }
  /* the cool of the ice over a figure just drawn here, in the box it was drawn in (canvas px): the board's own frozen
     figure's, rgb(150, 215, 255) at 0.42 over it (rivals-route-park.js paintFrames), for a frozen act carried out of its
     ice (exit) */
  function icy(c,b){if(b.length!==4)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=.42;c.fillStyle='rgb(150,215,255)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  /* the stink's green over a figure just drawn here, as icy's cool, a at its strongest: an act a Stink Cloud takes turns
     the fog's green as it goes (THE CLOUD GULP) */
  function sickly(c,b,a){if(b.length!==4||!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=Math.min(1,a);c.fillStyle='rgb(132,206,52)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  /* Drawn inside a stage's floor (the canvas's inStage: its box less 7 px, rounded), whatever the particle's place. */
  function inStage(i,draw){
    const st0=stageBox(i);
    const w=(c,p,u)=>{const st=stageBox(i)||st0;if(!st){draw(c,p,u);return;}const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();
      if(c.roundRect)c.roundRect(st.x+7,st.y+7,st.w-14,st.h-14,20);else c.rect(st.x+7,st.y+7,st.w-14,st.h-14);c.clip();c.setTransform(m0);draw(c,p,u);c.restore();};
    w._fig=!!draw._fig;w._clip=draw._clip;w._uid=draw._uid;return w;
  }
  /* An Amp's link (the canvas since v63): from just above the Amp act's head to just above the amped act's, bowed over
     the heads between; each head where its figure stands this frame (owner's review: a link left hanging in the air
     when the figure moved). */
  let ampBeads=[];
  /* (each locked Trick's reticle where it was drawn this frame, for the suites: THE AIM RIDES THE PERFORMER) */
  let reticles=[];
  /* The beads of every link, made once (2026-11-24, the owner's "battle screen laggy and choppy"): a link's beads were
     ~170 draws a frame on the dense board, each the 216 px gold glow scaled down to 10-17 device px. A bead's look
     depends only on its wave (its size 6 + 4 wave CSS px, its alpha .35 + .55 wave) and on where its centre falls
     inside a device pixel (the glow is sampled 16 to 1 there, so that fraction shapes its edge), so the sheet holds it
     at BEAD_Q waves (a step of 0.1 device px in size, under 1% in alpha) and at each quarter of a device pixel across
     and down, each drawn once from the same tinted glow with the same smoothing at its exact device size and with its
     alpha in its pixels; a frame copies each bead's cell 1:1 at a whole device pixel, which adds the same light under
     'lighter'. About 1 MB, made on the first frame an Amp links, and again when the resolution changes. */
  /* The gold that rises through the acts' rows at half strength: a lit Crescendo's notes and an Amp's beads and the notes
     that run along them. They cross the Show Time bar of the act above, and at full strength the gold hid the bar's fill
     (owner, 2026-11-25, of the bar's icons: lighter, "so it's not disturbing the progress bar that much. We need the same
     for amp as well") */
  const GOLD_SOFT=.5;
  const BEAD_Q=33,BEAD_P=4;
  /* Keep an unfinished sheet private to the warming view. Publish only a complete one.
     The first actual Amp link always takes all columns still due. */
  let beadWork=null;
  function beadStrip(columns=BEAD_Q){
    /* (THE TINTED COPIES, ONCE A PAGE: one sheet a resolution, from the glow's tinted copy of the page's atlas) */
    const t=tinted('fx-glow',rgb(COL.gold),.9),f=FRAMES['fx-glow'];if(!t||!f)return null;
    if(BEADS&&BEADS.dpr===DPR&&BEADS.of===TINTS_OF){beadWork=null;return BEADS;}
    const startBead=pieces.working?0:performance.now();
    const resumed=typeof beadWork!=="undefined"&&beadWork&&beadWork.dpr===DPR&&beadWork.of===TINTS_OF&&beadWork.j>0;
    const big=f[3]/f[7]*10*DPR,cell=2*Math.ceil(big/2+2),half=cell/2;
    if(!beadWork||beadWork.dpr!==DPR||beadWork.of!==TINTS_OF){
      const cv=canvasOf(doc);cv.width=cell*BEAD_Q;cv.height=cell*BEAD_P*BEAD_P;
      beadWork={cv,dpr:DPR,of:TINTS_OF,src:t,j:0};
    }
    const cv2=beadWork.cv,x=cv2.getContext('2d',{willReadFrequently:true});if(!x){beadWork=null;return null;}
    const end=Math.min(BEAD_Q,beadWork.j+columns);
    for(let j=beadWork.j;j<end;j++){const wave=j/(BEAD_Q-1),d=f[3]/f[7]*(6+4*wave)*DPR;x.globalAlpha=.35+.55*wave;
      for(let fy=0;fy<BEAD_P;fy++)for(let fx=0;fx<BEAD_P;fx++)x.drawImage(beadWork.src,0,0,f[3],f[4],j*cell+half+fx/BEAD_P-d/2,(fy*BEAD_P+fx)*cell+half+fy/BEAD_P-d/2,d,d);}
    if(end<BEAD_Q){beadWork.j=end;return false;}
    beadWork=null;
    const beads=BEADS={cv:cv2,cell,half,dpr:DPR,of:TINTS_OF};
    /* handed to the GPU as a bitmap as soon as the browser has made one (round 8 of the speed check: a busy board copies
       some 280 beads a frame from it), as the sprites are */
    const bb=beads;if(typeof createImageBitmap==='function')try{createImageBitmap(cv2).then(b=>{if(BEADS===bb)bb.cv=b;},()=>{});}catch(_){}
    if(pieces.working)pieces.sheets++;
    else {const elapsed=performance.now()-startBead;pieces.live++;pieces.liveMs+=elapsed;pieces.liveMax=Math.max(pieces.liveMax,elapsed);if(resumed)pieces.resumed++;}
    return beads;
  }
  function headOf(g){const b=pv('figureBox',g.uid);return b&&b.w>0&&b.h>0?[b.x+b.w/2,b.y]:[g.cx,g.head];}
  function ampTargets(r){const out=[];for(const q of acts.values())if(q!==r&&q.side===r.side&&q.stageIdx===r.stageIdx&&q.type!=='attraction'&&!q.entering)out.push(q);return out;}
  function ampLink(r,q){
    const a=geoOf(r.uid),b=geoOf(q.uid);if(!a||!b)return null;
    const A=headOf(a),B=headOf(b),y0=A[1]-4,y1=B[1]-4,dx=B[0]-A[0],cy=Math.min(y0,y1)-18-Math.abs(dx)*.18,len=Math.hypot(dx,y1-y0);
    return {n:Math.max(8,Math.round(len/7)),at:u=>[A[0]+dx*u,(1-u)**2*y0+2*(1-u)*u*cy+u*u*y1],mx:(A[0]+B[0])/2,my:(cy+Math.max(y0,y1))/2,r:Math.max(Math.abs(dx),Math.max(y0,y1)-cy)/2+30};
  }
  /* The document's own Amp links stand down on the park board while the effects can draw the beads (the canvas has only
     these); they come back with the board's teardown. Their flowing dashes stop too (2026-11-28): hidden, they had gone
     on running, two dozen endless animations a link set, on a phone already hot (rivals.js playAmpFlow starts none in a
     hidden layer, and stopParkBoard draws the links again, flowing, once the board is gone). */
  const ampLayers=new Set();let ampLayersVer=-1;
  function standDownAmpLinks(){
    if(ampLayersVer===gVer||!usable(page))return;ampLayersVer=gVer;
    for(let i=0;i<3;i++)for(const id of ['-amp','-ampf']){const el=board.querySelector('#st'+i+id);if(el&&!ampLayers.has(el)){ampLayers.add(el);el.style.visibility='hidden';
      try{if(typeof el.getAnimations==='function')for(const a of el.getAnimations({subtree:true}))a.cancel();}catch(_){}}}
    for(const el of ampLayers)if(!el.isConnected)ampLayers.delete(el);
  }
  /* Above its own floor line (an Entrance rising out of the lift ring, a rebirth out of the flames). */
  /* A figure's own reaction (a flinch, a hop, a jump): drawn on this canvas inside its own box, and never past its
     stage's floor (a figure box read mid-layout can reach past the stage's edge), its board figure hidden meanwhile
     (D-205: nothing leaves its tile but a trick's peak).
     Its box is the figure's own, wide AND tall (owner, 2026-11-26: "The mouse gets cut off at the top as if it's going
     out of a invisible bounds", and "it always happens for Rocket Rabbit's spawn / entrance reaction"): it had been a
     square of the figure's narrower side (g.s), made for a square tile, so since the figure box (figureBox) stood in
     for the tile a performer taller than wide lost its top on every hop and flinch, the Entrance's Hype hop included
     (Rocket Rabbit 35 of its 75 px, Squeaky Mouse 17), in a match and in the card dialog's preview alike. The box keeps
     its old shape about the feet (0.65 of the figure each side, 1.35 of it above the feet, 0.02 below) and a few pixels
     of room for a small figure's 8 px hop. Nothing it draws leaves that box, so the box is what the next frame clears
     (kept: the particle's own box, in place of the square about its feet that ext gives; a tall figure's square would
     clear about twice the pixels, and a phone's GPU pays for each, 30 fps on any device).
     The board's figure is hidden from the frame this one starts for its life, no longer: it had been hidden 40 ms before
     and 60 ms after, so the figure was nowhere for about three frames as each hop ended (measured on the harness board,
     2026-11-26). At either end the two are the same picture (the keyframes are 1 there, the hop on the floor), so a
     frame of both shows nothing, where a frame of neither is a blink. */
  function react(g,keys,ms,delay){
    if(!g||rm)return;
    const life=ms/1000,d=delay||0,bw=Math.max(g.s,g.w||0),bh=Math.max(g.s,(g.h||0)-2);
    /* (and round the highest and widest any drawing of its act reaches about its feet, with the hop's 8 px and 9%: a
       hop taken at the top of its act's own bounce kept its head; a sweep of 2026-11-26) */
    const fx=g.fx!=null?g.fx:g.cx,fy=g.fy!=null?g.fy:g.feet,up=(g.reachUp||0)*1.09+8,sd=(g.reachSide||0)*1.05;
    const x0=Math.min(g.cx-bw*.65,fx-sd)-4,x1=Math.max(g.cx+bw*.65,fx+sd)+4,y0=Math.min(g.feet-bh*1.35,fy-up)-4,y1=Math.max(g.feet,fy)+bh*.02+2;
    const k={x:x0,y:y0,w:x1-x0,h:y1-y0},k0={x:k.x,y:k.y,w:k.w,h:k.h},kept=[k.x,k.y,k.x+k.w,k.y+k.h];
    /* THE CARRIED FIGURE RIDES ITS TILE (owner, 2026-12-16, of his Rocket Rabbit: "the show time progress goes up first,
       then the rabbit goes with delay. They should go together always"): a reaction rides its own act's tile as the
       board draws it each frame (follow; the board's spotOf, read afresh while the effects carry the figure), its box
       and the box the next frame clears with it, scaled about the feet as the tile grows or shrinks. It stood where it
       began: a card played into its half (the Rocket Rabbit's own Hype hop as the Beach Ball Crew came in under it, a
       Huge landing's hop of its neighbours, a flinch at a Trick) laid the half out again, and the act's tile, its level
       circle and its Show Time bar slid to their new place while the figure hopped on in the old one and jumped to the
       new one as the board took it back, up to a fifth of a second later. (A piece that clears a box of its own, kept,
       takes no effect's ride, add: this one moves its box itself.) */
    const fol=follow(g),rideK=fol?()=>{const q=fol(),fk=q[2],ax=fol.ax,ay=fol.ay;
      k.x=ax+q[0]+(k0.x-ax)*fk;k.y=ay+q[1]+(k0.y-ay)*fk;k.w=k0.w*fk;k.h=k0.h*fk;kept[0]=k.x;kept[1]=k.y;kept[2]=k.x+k.w;kept[3]=k.y+k.h;}:null;
    add({x:g.cx,y:g.feet,life,delay:d+.02,z:30,sx:keys.sx,sy:keys.sy,fol:fol||null,
      tick:rideK||keys.tick?((p,dt,u)=>{if(rideK)rideK();if(keys.tick)keys.tick(p,u,g);}):null,
      onStart:handBack(g),
      draw:inStage(g.i,figDraw(g,{clip:k})),kept});
  }
  const flinch=(g,o)=>{o=o||{};const dd=o.dir||1;if(!g||rm)return;
    const run=()=>{if(drawn(g,'flinch')!=='code')return;react(g,{sx:[[0,1],[.2,1.12],[.55,.93],[1,1]],sy:[[0,1],[.2,.8],[.55,1.07],[1,1]],tick:(p,u)=>{p.x=g.cx+(u<.2?3*dd*u/.2:u<.55?3*dd-5*dd*(u-.2)/.35:-2*dd*(1-(u-.55)/.45));}},o.ms||420,0);};
    if(o.delay>0)at(o.delay,run);else run();};
  const hop=(g,h,delay,ms)=>react(g,{sx:[[0,1],[.15,1.08],[.45,.93],[.8,1.06],[1,1]],sy:[[0,1],[.15,.88],[.45,1.09],[.8,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u>.15&&u<.8?Math.sin((u-.15)/.65*PI)*(h||6):0);}},ms||420,delay);
  /* ---------- the figures' drawn reactions (docs/specs/2026-11-18-park-match-board/reactions-design-2026-11-23.md) ----------
     At each moment of the design's table the effects ask the park board for the figure's drawn reaction (its react, as
     the canvas's fx.js asks frames.js playReaction): 'clip' when it plays (on its tile, or drawn here through
     drawFigure while the effects carry the figure), 'code' when the code motion of today plays for that moment (its
     clips not approved, or not every frame cut yet), 'none' when nothing does (Reduce Motion, Frozen, a higher reaction
     playing, the same one under 40% in, a cheer within 3 s). A board without react answers 'code'. */
  function drawn(g,clip,o){if(!g||rm)return 'none';const r=pv('react',g.uid,clip,o||{});return r==='clip'||r==='none'?r:'code';}
  const clipInfo=(g,clip)=>g?pv('clipInfo',g.uid,clip)||null:null;
  /* a clip's frames drawn while the effects carry the figure (its feet at the particle; centre: the clip's middle where
     the body's middle stands, for a tumble through a flight; t: seconds into the clip at the particle's start) */
  function clipFig(g,clip,o){o=o||{};const dx=g&&g.fx!=null&&!o.centre?g.fx-g.cx:0,dy=g&&g.fy!=null&&!o.centre?g.fy-g.feet:0;
    const f=(c,p)=>{if(!g)return;const b=[],O={x:dx,y:dy,scale:1,rot:0,alpha:c.globalAlpha,clip,t:Math.max(0,p?p.age:0)+(o.t||0),centre:!!o.centre,bounds:b,k:kAt(o,p)};pv('drawFigure',c,g.uid,O);drewAt(p,b,O.drawnK);};f._fig=true;f._clip=clip;f._uid=g?String(g.uid):null;return f;}
  /* the scale a carried figure is drawn at (o.k: a number, or one read from its particle each frame), where it is not
     its tile's own: a moved body's (THE BODY STAYS WHERE IT STOOD) */
  function kAt(o,p){const k=typeof o.k==='function'?o.k(p):o.k;return k>0?k:undefined;}

  /* ---------- the building blocks ---------- */
  const glow=(x,y,w,col,o)=>{o=o||{};return add({k:'fx-glow',x,y,w,life:o.life===undefined?.4:o.life,delay:o.delay,z:o.z===undefined?24:o.z,blend:'lighter',tint:col==='white'?null:colOf(col),mix:o.mix===undefined?.9:o.mix,
    a:o.a||[[0,o.peak===undefined?.9:o.peak],[1,0]],s:o.s||[[0,.5],[1,1.15,'out']],cos:o.cos,must:o.must,trace:o.trace});};
  function sparkles(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread===undefined?PI:o.spread),o.spread===undefined?PI:o.spread),v=R(o.v0===undefined?40:o.v0,o.v1===undefined?120:o.v1);
      add({k:o.key||'fx-sparkle-gold',x:x+R(-3,3),y:y+R(-3,3),w:R(o.w0||6,o.w1||11),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:o.g===undefined?90:o.g,drag:o.drag===undefined?2.4:o.drag,
        life:R(o.l0||.45,o.l1||.9),delay:(o.delay||0)+R(0,o.jit||0),z:o.z===undefined?27:o.z,vr:R(-5,5),blend:o.blend||'lighter',tint:o.tint,
        s:[[0,.3],[.15,1.1],[1,.4]],a:[[0,1],[.6,1],[1,0]],cos:true});
    }
  }
  /* Applause stars: burst, arc up and fly into their side's Liquid Tide where its surface stands (D-213, 2026-11-25:
     the park board's Hype is the classic tides again, and no bulb lights on a stage), which glows as each lands; the
     side's number in the Hype box bounces (pulseSign). About one star per 2 Hype, never fewer than 3, at most 14. The
     number is the document's and has already moved: the stars only show where it went. Under Reduce Motion no star
     flies: the tide's surface glows. */
  function stars(i,side,x,y,gain,o){
    o=o||{};
    if(!(gain>0))return 0;
    const m=lastM,stg=m&&m.stages&&m.stages[i];if(stg&&stg.closed&&!o.closed)return 0;
    const n=o.n||Math.max(3,Math.min(14,Math.round(gain/2))),gold=!!o.gold,col=gold?COL.gold:colOf(side);
    if(rm){at(o.delay||0,()=>{pv('pulseSign',i,side);cue('stars');const q=tideAt(i,side,null);add({k:'fx-glow',x:q.x,y:q.y,w:40,life:.5,z:40,blend:'lighter',tint:col,mix:.8,hold:false});});return .5;}
    const key=gold?'applause-star-gold':side==='rival'?'applause-star-red':'applause-star-blue';
    /* the burst's one sound: its first star reaching the tide (the plan's payoff beat) */
    let longest=0,chimed=false;const burst=CUR;
    for(let k=0;k<n;k++){
      const ang=(o.dir===undefined?-PI/2:o.dir)+R(-1.25,1.25),sp=R(70,150),ta=R(.26,.4);
      const st={phase:0,bx:0,by:0,ex:0,ey:0,tb:.3,dx:0,dy:0,t0:0};
      longest=Math.max(longest,(o.delay||0)+k*(o.gap||.05)+1.2);
      add({k:key,w:o.w||14,x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,delay:(o.delay||0)+k*(o.gap||.05),life:6,z:40,rot:R(-.4,.4),vr:R(-5,5),must:true,flying:true,ext:40,
        s:[[0,.2],[.02,1.15,'out'],[.05,1]],
        tick(p,dt){
          if(st.phase===0){
            p.vy+=300*dt;const f=Math.exp(-2*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
            if(p.age>=ta){
              /* into the tide: the point of its surface under the star (inside the border), as it stands */
              const q=tideAt(i,side,p.x);
              born.push({t:'tide',i,side,x:+q.x.toFixed(1),y:+q.y.toFixed(1),lit:q.frac,T:+T.toFixed(3)});if(born.length>300)born.splice(0,100);
              st.ex=q.x;st.ey=q.y;st.bx=p.x;st.by=p.y;st.t0=p.age;
              st.tb=clamp(Math.hypot(st.ex-p.x,st.ey-p.y)/360,.16,.45);st.phase=1;
            }
          }else{
            /* the surface may rise while the star flies: it lands where the surface stands as it lands */
            st.ey=tideAt(i,side,st.ex).y;
            const u=Math.min(1,(p.age-st.t0)/st.tb),e=EZ.io(u),cx=(st.bx+st.ex)/2,cy=Math.min(st.by,st.ey)-26;
            const nx=(1-e)**2*st.bx+2*(1-e)*e*cx+e*e*st.ex,ny=(1-e)**2*st.by+2*(1-e)*e*cy+e*e*st.ey;
            st.dx=nx-p.x;st.dy=ny-p.y;p.x=nx;p.y=ny;
            if(u>=1){
              p.kill=true;pv('pulseSign',i,side);if(!chimed){chimed=true;cue('stars',burst);}
              glow(nx,ny,34,gold?'gold':side,{life:.3,peak:.7,cos:true});sparkles(nx,ny,2,{v0:30,v1:70,l1:.5});
            }
          }
        },
        draw(c,p){
          if(st.phase>0&&(st.dx||st.dy)){c.save();c.rotate(-p.rot+Math.atan2(st.dy,st.dx));c.globalCompositeOperation='lighter';sprite(c,'fx-trail',30,.96,.5,col,.85);c.restore();}
          c.save();c.globalCompositeOperation='lighter';sprite(c,'fx-glow',30,.5,.5,col,.7);c.restore();
          sprite(c,key,o.w||14);
        }});
    }
    return longest;
  }
  /* The ticket of a Cut (the plan's principle 4): the chip itself is the document's ("-6s"), so this draws what tears
     off it -- the stub that flutters away -- and the flash behind it. */
  /* At most three tickets tear in a stage within about a second (the canvas since v63 held half a second, and since the
     effects review of 2026-11-21 a second: a Popcorn Blast or the Fireworks Tower still covered a half in red); every
     act still flinches and the document's chips still say it all. */
  const TIX=[];
  function stub(x,y,side,o){
    o=o||{};
    const when=T+(o.delay||0);let at_=-1;
    if(G&&G.st)G.st.forEach((st,k)=>{if(st&&x>=st.x&&x<st.x+st.w)at_=k;});
    while(TIX.length&&TIX[0].t<when-2)TIX.shift();
    if(!o.must&&TIX.filter(q=>q.i===at_&&Math.abs(q.t-when)<.9).length>=3)return;
    TIX.push({t:when,i:at_});
    /* Reduce Motion: the stub stands torn off beside the head, still, for the second the document's chip reads */
    if(rm){add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:o.delay,life:.9,rmLife:.9,z:44,rot:.35,must:true,trace:'rm-stub'});return;}
    add({k:'fx-glow',x,y,w:o.big?44:32,life:.3,delay:o.delay,z:44,blend:'lighter',tint:colOf(side),mix:.7,a:[[0,.7],[1,0]],cos:true});
    add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:(o.delay||0)+.16,life:o.big?1.6:1.25,z:44,vx:R(14,34),vy:-30,ay:150,drag:.9,vr:R(5,9),sway:26,swf:8,a:[[0,1],[.75,1],[1,0]],flying:true});
  }
  /* The ticket an Encore clips on (gold, no number: the chip is the document's). */
  function goldTicket(g,o){
    o=o||{};const d=o.delay||0;
    /* the canvas's effects review fix (2026-11-21): the ticket appears on the act itself, small, out of a sparkle, and
       drops into its own bar (it had appeared at full size in mid-air over the act above or the crown coin) */
    const y0=g.y+g.s*.3,y1=g.y+g.s+6;
    sparkles(g.cx,y0,6,{delay:d,v0:20,v1:50,l0:.3,l1:.5});
    add({x:g.cx,y:y0,life:.62,delay:d,z:45,path:u=>[g.cx,y0+(y1-y0)*EZ.in(clamp((u-.32)/.68,0,1))],rot:.12,vr:-.25,flying:true,trace:'gold',traceH:g.head,a:[[0,0],[.14,1]],s:[[0,.2],[.24,1.12,'out'],[.34,1]],draw(c){sprite(c,'ticket-gold',28);},
      onEnd:()=>{glow(g.cx,g.y+g.s+6,30,'gold',{life:.35});sparkles(g.cx,g.y+g.s+6,4,{v0:20,v1:60});}});
  }
  /* The Crowd Pop: the gold plaque at the stage (its "+N" is the document's chip), applause stars to the sign, and for
     your own Crowd Pop of +10 or more (o.front: an Entrance's from +8) the front's confetti on that stage. The rival's
     is told, not celebrated, as its Ovation is (D-204): its stars fly to its own sign and nothing puffs at your end (a
     player, 2026-11-25: "Opponent does a heavy damage and I get a confetti at the bottom of my 3 stages? Well done
     getting f'ed?"; it had puffed for either side, out of every open stage). */
  function crowdPop(i,side,x,y,n,o){
    o=o||{};
    /* The plaque stands behind the document's own chip (its "+N", in the middle of the caster's half), so the game's
       number sits in the plaque's star. A burst with no chip of its own (an Entrance's, a pulse's, a Finale's) has its
       stars and its glow and no empty plaque. */
    /* Where it stands follows the one placement rule (clearSpot): the document's chip is moved there with it, so the
       chip still sits in the plaque's star; the room it needs above is the chip's own rise (rivals.css cutchip), inside
       the half that clips it. A chip not painted yet keeps the half's middle, and the plaque with it. */
    if(o.plaque!==false){const h=halfOf(i,side),w=o.w||48,pc=popChip(i,side);let at0={x:h.cx,y:h.cy};
      if(pc){at0=clearSpot(i,h.cx,h.cy,w*.86,w*.8,{rect:h,rise:26,delay:o.delay,life:1.1});pc.layer.setAttribute('data-pfx-at','');pc.chip.style.left=(at0.x-pc.o[0]).toFixed(1)+'px';pc.chip.style.top=(at0.y-pc.o[1]).toFixed(1)+'px';
        born.push({t:'chip',x:+(pc.o[0]+parseFloat(pc.chip.style.left)).toFixed(1),y:+(pc.o[1]+parseFloat(pc.chip.style.top)).toFixed(1),T:+T.toFixed(3)});}
      add({k:'crowd-pop-plaque',x:at0.x,y:at0.y,w,delay:o.delay,life:1.06,rmLife:1.06,z:43,vy:-16,drag:1.2,trace:'plaque',s:rm?1:[[0,.1],[.14,1.25,'back'],[.25,1]],a:[[0,1],[.72,1],[1,0]]});}
    /* a Trick's burst starts on the act it hit: the rival's flashes in its own red there, never your gold (a gold flash on
       your act read as a bonus while the rival took Hype off it; 2026-11-25) */
    glow(x,y,46,side==='rival'?'rival':'gold',{delay:o.delay,life:.35,peak:.6});
    const d=stars(i,side,x,y,n,{delay:(o.delay||0)+.12,closed:o.closed});
    if(side==='you'&&n>=(o.front||10))at((o.delay||0)+.1,()=>frontConfetti(16,i));
    return d;
  }
  /* the front's confetti, puffed from the near corners of the stage you scored on, inside it (the canvas's effects
     review fix: it had erupted out of the cards in the hand); a stage already won puffs none (2026-11-25: it puffed
     out of every open stage, so a gain on one stage threw confetti on the two it had nothing to do with) */
  function frontConfetti(n,i){
    const st=stageBox(i),m=lastM;if(!st||(m&&m.stages&&m.stages[i]&&m.stages[i].closed))return;
    for(let k=0;k<n;k++){const left=k%2===0,x=left?st.x+st.w*.12:st.x+st.w*.88,y=st.y+st.h-st.w*.3,a=-PI/2+(left?R(.15,.55):-R(.15,.55)),v=R(170,260);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(9,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:260,drag:1.4,vr:R(-8,8),sway:30,swf:R(5,9),ph:R(0,6),
        life:R(1.3,1.8),delay:R(0,.1),z:52,a:[[0,0],[.06,1],[.8,1],[1,0]],s:[[0,.4],[.1,1]],cos:true,trace:'front'});}
  }
  function confetti(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread||.7),o.spread||.7),v=R(o.v0||140,o.v1||280);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:240,drag:1.8,vr:R(-9,9),
        sway:26,swf:R(5,9),ph:R(0,6),life:R(1.2,1.9),delay:(o.delay||0)+R(0,.08),z:50,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  function streamers(x,y,n,cols,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-.8,.8),v=R(120,220);
      add({k:'streamer-'+cols[k%cols.length],x,y,w:R(20,28),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:200,drag:2,rot:R(0,6),vr:R(-6,6),sway:20,ph:R(0,6),
        life:R(1.3,1.8),delay:(o.delay||0)+R(0,.1),z:49,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  /* A board shake for the big hits (2-6 px): the pictures shake -- this canvas and the park board's -- and never a
     tile, a number or a hit area. */
  /* Sound and haptics (the plan's principle 9, 2026-11-23). The board's sounds, and the light haptic on a Trick's hit, an
     Entrance and a won stage, are the event stream's: the audio module plays them at the server's events on both boards
     (rivals-audio.js handleMatchEvents), and this view never sounds a moment the stream already sounds. What the stream
     cannot give is a hit the park board times itself, after its event: a Huge act's touchdown, an Ovation's crown slamming
     down, a Finale's blast, a crate landing. Each hit that shakes the board asks for the light haptic of a hit (o.haptic:
     rivals.js hands the audio module's own, which the player's Haptics setting, a hidden page and its 60 ms coalescing
     govern), so a hit the stream buzzed for at the same instant is felt once, and one it did not is felt at all. Under
     Reduce Motion the hit is its still frame and is felt the same.
     The park board's own four sounds (2026-11-24), each once at its moment and only here (the classic board has none of
     these moments): a burst of applause stars reaching its score sign ('stars', the payoff), the Ovation's crown slamming
     onto its line ('slam'), an attraction whose Show Time ran out powering down ('power-down'; one a Cut takes off keeps
     the exit layer's cut-out and nothing more) and a set-up crate thudding onto the stage ('crate'). o.sound(kind, key)
     is rivals.js's (the audio module's trigger, under the player's sound setting and every rule of that module; none in
     a card's replay); the key names the moment by the server event its effect plays from, so the module's own memory of
     the moments it sounded refuses a second. Under Reduce Motion each sounds at its still frame. */
  const haptic=typeof o.haptic==='function'?o.haptic:null,sound=typeof o.sound==='function'?o.sound:null;
  function cue(kind,ctx){
    const c=ctx||CUR,key=kind+':'+(c?c.ev+':'+(c.cues=(c.cues||0)+1):'free:'+(++fxSeq));
    stats.sounds.push({kind,key,t:+T.toFixed(3),at:Math.round(performance.now())});if(stats.sounds.length>200)stats.sounds.splice(0,100);
    if(sound)try{sound(kind,key);}catch(error){report(error);}
  }
  function shake(px,dur){
    if(px&&haptic)try{haptic();}catch(_){}
    if(rm||!px)return;
    dur=dur||.32;
    const keys=[];for(let k=0;k<=8;k++){const d=px*(1-k/8);keys.push({translate:R(-d,d).toFixed(1)+'px '+R(-d,d).toFixed(1)+'px'});}
    keys[8]={translate:'0px 0px'};
    stats.shakes++;
    for(const c of board.querySelectorAll('canvas'))if(c.animate&&(c===cv||getComputedStyle(c).pointerEvents==='none'))try{c.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
    /* on the GPU Surface the board is one canvas, the stage's: it takes the same keyframes (a layer's own canvas shows
       nothing there, so its animation alone moves nothing) */
    if(o.surface&&typeof o.surface.animate==='function')try{o.surface.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
  }
  const hitStop=ms=>{if(!rm)hold=Math.max(hold,ms/1000);};
  function impact(x,y,o){
    o=o||{};const z=o.size||1;
    add({k:'fx-starburst',x,y,w:56*z,life:rm?.5:.3,z:30,blend:'lighter',rot:R(0,6.28),tint:o.tint?colOf(o.tint):null,mix:.55,
      s:rm?1:[[0,.35],[.35,1.1,'out'],[1,1.25]],a:rm?1:[[0,1],[.4,.9],[1,0]],must:true});
    glow(x,y,84*z,o.tint||'white',{life:.34,z:29});
    if(o.ring!==false)add({k:'fx-ground-ring',x,y:o.fy===undefined?y:o.fy,w:62*z,life:.45,z:4,s:[[0,.3],[1,1.3,'out']],a:[[0,.8],[1,0]],cos:true});
    for(let k=0;k<(o.dust===undefined?3:o.dust);k++)add({k:pick(['fx-dust-1','fx-dust-2']),x:x+R(-6,6),y:(o.fy===undefined?y:o.fy)-2,w:R(16,24)*z,vx:R(-45,45),vy:R(-26,-6),drag:3,
      life:R(.5,.8),z:22,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});
    if(o.shake)shake(o.shake);
    if(o.stop)hitStop(o.stop);
  }
  /* A mark on a stage's floor (the Cannonball Coyote's scorch, a Huge landing's cracked floor, a puddle): it lies under
     the figures, on the canvas under them (THE FLOOR UNDER THE FIGURES, ctUnder), at the size of its picture (each a
     picture twice as wide as it is high, about its middle) */
  function decal(i,key,x,y,w,life,o){
    o=o||{};life=life||4.5;
    const list=decals[i]=(decals[i]||[]).filter(q=>!q.dead&&q.age<q.life);
    while(list.length>=BUDGET.decalsPerStage){const old=list.shift();old.age=Math.max(old.age,old.life*.9);}
    const top=o.alpha===undefined?.85:o.alpha;
    const p=add({k:key,x,y,w,life,delay:o.delay,z:-5,a:[[0,0],[.05,top],[.7,top],[1,0]],s:o.s||[[0,.55],[.07,1,'out']],tint:o.tint,mix:o.mix,must:true,decal:true,
      under:true,ext:w*.56,extY:w*.3});
    if(p)list.push(p);return p;
  }
  function shadowUnder(from,to,w,dur,o){
    o=o||{};
    add({x:from.x,y:from.y,life:dur,delay:o.delay,z:4,path:u=>[from.x+(to.x-from.x)*u,from.y+(to.y-from.y)*u],a:[[0,0],[.15,.38],[1,.45]],flying:true,
      draw(c,p,u){c.fillStyle='#0c0618';c.beginPath();c.ellipse(0,0,w*(.3+.2*Math.sin(u*PI)),w*.12,0,0,7);c.fill();}});
  }
  /* A thrown prop: an arc with a soft trail and its shadow on the floor, spinning a little. Its flight starts at the
     server's cast and lands at the cast's due instant; it hovers there, wobbling, until the resolution comes. One thrown
     at a performer (o.track: where it stands each frame) flies to it and hovers over it wherever its tile is drawn: held
     beside a neighbour's bow, then sliding to its new tile (THE AIM RIDES THE PERFORMER, owner, 2026-12-08). */
  function throwProp(key,from,to,o){
    o=o||{};
    const dur=o.dur||clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),arc=o.arc===undefined?70:o.arc,w=o.w||26;
    if(rm){const p=add({k:key,x:to.x,y:to.y,w,life:.5,delay:o.delay,z:31});if(o.onHit)at((o.delay||0)+.5,o.onHit);return p;}
    const cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-arc;
    const B2=(a,b,c2,u)=>(1-u)**2*a+2*(1-u)*u*b+u*u*c2;
    if(o.shadow!==false)shadowUnder({x:from.x,y:from.y+8},{x:to.x,y:o.floorY===undefined?to.y+10:o.floorY},w,dur,{delay:o.delay});
    const p=add({x:from.x,y:from.y,w,life:dur+(o.hover||0),delay:o.delay,z:33,vr:o.spin===undefined?5:o.spin,rot:o.rot0===undefined?-.4:o.rot0,must:true,ext:w*3,a:o.a,trace:o.trace,
      tick(q,dt){const u=Math.min(1,q.age/dur),d=o.track&&o.track()||to;if(u<1){q.x=B2(from.x,cx,d.x,u);q.y=B2(from.y,cy,d.y,u);}else{q.x=d.x+Math.sin(q.age*14)*1.5;q.y=d.y+Math.cos(q.age*9)*1.5;q.vr=1.5;}},
      s:o.s||[[0,.5],[.5*dur/(dur+(o.hover||0)),1.2],[dur/(dur+(o.hover||0)),1]],
      sx:o.wobble?[[0,1],[.25,1.12],[.5,.9],[.75,1.1],[1,.95]]:1,sy:o.wobble?[[0,1],[.25,.9],[.5,1.1],[.75,.9],[1,1.05]]:1,
      onEnd:()=>{if(o.onHit)o.onHit();},
      draw(c,q){
        const u=Math.min(1,q.age/dur);
        if(u<1){const dx=2*(1-u)*(cx-from.x)+2*u*(to.x-cx),dy=2*(1-u)*(cy-from.y)+2*u*(to.y-cy);
          c.save();c.rotate(-q.rot+Math.atan2(dy,dx));c.globalCompositeOperation='lighter';c.globalAlpha*=.7;sprite(c,'fx-trail',w*2.2,.9,.5,colOf(o.trail||'warm'),.8);c.restore();}
        sprite(c,key,w);
      }});
    return p;
  }
  /* The release: the card flips into its prop with a flash and gold dust, at the hand of the side that cast it (the
     server's cast; for the rival, above the stage). */
  function release(i,side){
    const f=handOf(i,side);
    glow(f.x,f.y,76,'gold',{life:.35,peak:.8});glow(f.x,f.y,40,'white',{life:.25});
    add({k:'fx-gold-dust',x:f.x,y:f.y,w:46,life:.8,z:34,vy:side==='you'?-40:40,drag:2,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],cos:true});
    sparkles(f.x,f.y,8,{v0:60,v1:140,g:140});
    return f;
  }
  /* The timer ring round the act's base (the canvas's effects review fix, 2026-11-21): its side's painted ring, dim, fills
     round as the time runs and flashes once in a pool of its side's light when it is full (it had been a thin stroked
     ellipse ending in a flat expanding circle). */
  /* The moment a body is in: its side's floor glow and a few sparkles at its feet when dur has run. The spawning before it
     is the figure's pulse alone (owner, 2026-11-25: "No more marching ants around the performer needed. Just pulsing
     (lower/higher transparency) similar to Clash Royale"); it drew a ring filling round its feet over the entrance. */
  function settleGlow(g,side,dur,o){
    o=o||{};const c0=colOf(side),d=o.delay||0;
    if(!rm)at(d+dur,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.35,life:.45,z:2,blend:'lighter',tint:c0,mix:.55,trace:'settle',a:[[0,.8],[1,0]]});sparkles(g.cx,g.feet-4,5,{v0:25,v1:60,g:40,l0:.3,l1:.5});});
  }
  function smoke(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++)add({k:pick(['fx-smoke-1','fx-smoke-2','fx-smoke-3']),x:x+R(-8,8),y:y+R(-3,3),w:R(o.w0||18,o.w1||28),vx:R(-1,1)*(o.spread===undefined?40:o.spread),vy:R(o.vy0===undefined?-30:o.vy0,o.vy1===undefined?-8:o.vy1),
      drag:2.2,life:R(o.l0||.7,o.l1||1.1),delay:(o.delay||0)+R(0,o.jit===undefined?.08:o.jit),z:o.z===undefined?23:o.z,tint:o.tint?colOf(o.tint):null,mix:o.mix===undefined?.35:o.mix,rot:R(0,6),
      s:[[0,.45],[1,1.5,'out']],a:[[0,0],[.15,o.peak===undefined?.75:o.peak],[1,0]],cos:!o.must,must:!!o.must});
  }
  function dizzy(g,dur,o){
    o=o||{};
    for(let k=0;k<3;k++)add({k:'dizzy-star',x:g.cx,y:g.head,w:8,life:dur,delay:o.delay,z:46,flying:true,a:[[0,0],[.08,1],[.85,1],[1,0]],
      path:(u,p)=>{const a=p.age*7+k*2.09;return [g.cx+Math.cos(a)*g.s*.3,g.head-4+Math.sin(a)*g.s*.09];}});
  }
  /* Fireworks over a stage, into the sky above it: a ring of sparks with a flash, in the palette given. */
  function fireworks(x,o){
    o=o||{};const st=stageBox(o.i===undefined?0:o.i),y=o.y===undefined?Math.max(-OY+18,(st?st.y:20)-R(4,40)):o.y;
    const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]];
    glow(x,y,60,pal[0],{life:.5,delay:o.delay,peak:.8,z:51,trace:o.trace});
    const n=o.n||16;
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.08,.08),v=R(70,120);add({k:'fx-sparkle-gold',x,y,w:R(6,9),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:60,drag:1.6,life:R(.8,1.2),delay:o.delay,z:51,blend:'lighter',tint:pal[k%2],mix:.6,
      s:[[0,.4],[.2,1.1],[1,.4]],a:[[0,1],[.7,.9],[1,0]],cos:true});}
  }
  function rocket(x0,y0,x1,y1,o){
    o=o||{};const dur=o.dur||.55,k=o.big?1.7:1;
    add({x:x0,y:y0,life:dur,delay:o.delay,z:51,flying:true,onEnd:()=>(o.big?bigBurst(x1,y1,{pal:o.pal,trace:o.trace}):fireworks(x1,{y:y1,pal:o.pal,i:o.i,n:o.n,trace:o.trace})),
      tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y0+(y1-y0)*EZ.out(u);if(Math.random()<.45)smoke(p.x,p.y+4,1,{w0:6*k,w1:10*k,vy0:4,vy1:14,l0:.4,l1:.7,spread:6,z:50,tint:'grey'});
        if(o.big&&Math.random()<.6)add({k:'fx-sparkle-gold',x:p.x+R(-2,2),y:p.y+4,w:R(5,8),vx:R(-20,20),vy:R(20,60),ay:120,life:R(.3,.5),z:50,blend:'lighter',a:[[0,1],[1,0]],cos:true});},
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',14*k,.5,.5,COL.warm,.9);if(o.big)sprite(c,'fx-glow',8);c.rotate(Math.atan2(y1-y0,x1-x0));sprite(c,'fx-streak',22*k,.95,.5,COL.warm,.6);}});
  }
  /* A big burst: a flash, a ring of sparks in its palette that spreads and falls as glitter (the canvas's bigBurst, the
     effects review of 2026-11-21: the Fireworks Tower's bursts had been a few small rings). */
  function bigBurst(x,y,o){
    o=o||{};const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]],n=o.n||20,d=o.delay||0;
    glow(x,y,80,pal[0],{life:.45,delay:d,peak:.85,z:51,mix:.8});add({k:'fx-flare',x,y,w:44,life:.3,delay:d,z:52,blend:'lighter',a:[[0,1],[1,0]],s:[[0,.3],[.3,1.1,'out'],[1,.8]],trace:o.trace});
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.1,.1),v=R(90,150);add({k:'fx-sparkle-gold',x,y,w:R(8,12),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:70,drag:1.7,life:R(.9,1.3),delay:d,z:51,blend:'lighter',tint:pal[k%2],mix:.55,
      s:[[0,.4],[.15,1.15],[1,.4]],a:[[0,1],[.65,.9],[1,0]],cos:true});}
  }
  /* A Move: launch streaks, a spin, an arc over the board with its shadow sliding below, a landing with dust and dizzy
     stars. Where it lands is read from the board as it is re-measured (the body's new tile, the grid having laid its
     half out again), so it lands on its own seat; it lands into its own figure there, a short squash drawn on that
     tile wherever the tile stands, and nothing is drawn where the body has no tile yet (owner, 2026-11-21: "Push and
     pull are putting the performer on top of others!"). A body the move ended (its landing, below) never gets a tile
     there: it flies to a free spot on its side of that stage and leaves the stage from it. */
  function move(g,toIdx,side,o){
    o=o||{};if(!g)return 0;
    /* ended: read each time, as a body whose Show Time runs out while it is in the air is ended from then on (A LANDING
       OUTLIVES ITS ACT, boundary) */
    const L=landings.get(String(g.uid)),mine=L&&!L.done&&L.toIdx===toIdx?L:null,ended=()=>!!(mine&&mine.ended);
    if(mine)mine.claimed=true;
    /* it flies from where it stood, at the size it stood at, out of its stand-in there (THE BODY STAYS WHERE IT STOOD):
       a body read after the board had seated it on its new tile is read where it stood, and a Trick's aim read at its
       cast (an engine-drawn Shove's) flies from where it stands now */
    const was=mine&&mine.from;if(was&&g.i===toIdx&&was.i!==toIdx)g=was;
    const src=was&&was.i===g.i?was:g,stand=mine&&mine.stand;
    const dur=o.dur||.45,from={x:src.cx,y:src.feet},d=o.delay||0;
    /* its size on the way: the one it stood at, to its new tile's (the board's spotOf, its new tile's once it is seated
       there), as the flight goes; with neither known, its tile's */
    const k0=src.k,kTo=()=>{const q=pv('spotOf',g.uid);return q&&q.k>0?q.k:k0;};
    const kFly=k0>0?p=>{const u=p&&p.life?clamp(p.age/p.life,0,1):0;const k=k0+(kTo()-k0)*EZ.io(u);return o.ability?k*o.ability.size(EZ.io(u))/o.ability.flyer.u:k;}:undefined;
    /* its seat: where the board stands its feet in its new tile (spotOf), less the offset figDraw draws a figure at from
       its particle; its tile's bottom edge had stood it 14 px below the board's floor line there, and the board then
       took it over 14 px higher, a hop up at the end of every landing (A MOVED BODY FLIES ALONE, 2026-12-06) */
    const ox=g.fx!=null?g.fx-g.cx:0,oy=g.fy!=null?g.fy-g.feet:0;
    const seatIn=n=>{const q=pv('spotOf',g.uid);return q&&q.fx!=null&&q.fy!=null?{x:q.fx-ox,y:q.fy-oy}:{x:n.x+n.w/2,y:n.y+n.h-2};};
    /* (the seat it was flying to stays where it lands once its act has gone from the board mid-flight: A LANDING
       OUTLIVES ITS ACT; the board keeps that spot for its exit, THE SPOT A LEAVING ACT KEEPS) */
    let seatWas=null;
    const dest=()=>{const n=G&&G.by&&G.by[g.uid];if(n&&n.stage===toIdx)return seatWas=seatIn(n);if(seatWas)return seatWas;if(ended())return mine.spot||(mine.spot=freeFeet(toIdx,side,g));const h=halfOf(toIdx,side);return {x:h.cx,y:h.cy+g.s*.4};};
    /* where it came down: its own seat once the board has one for it, else the spot it flew to */
    const landed=t=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx&&!ended()?geoOf(g.uid)||geoAt(g,t.x,t.y,toIdx):geoAt(g,t.x,t.y,toIdx);};
    if(rm){at(d,()=>{const t=dest();add({k:'fx-dust-ring',x:t.x,y:t.y,w:g.e*1.3,life:.5,z:22});if(mine)runLanding(mine,landed(t));});return d+.5;}
    if(!o.ability)for(let k=0;k<3;k++)add({k:'fx-streak',x:src.cx+R(-6,6),y:src.cy+R(-8,8),w:26,life:.3,delay:d,z:30,blend:'lighter',rot:PI,a:[[0,.8],[1,0]],cos:true});
    const SQUASH=.35;
    at(d+.02,()=>carry(g,(dur+SQUASH)*1000+40));
    /* its row (level circle and Show Time bar) waits at its new tile until it has landed, as after an entrance */
    holdRows([g],d+dur+SQUASH+.1);
    /* the half it leaves closes up once it has launched (the streaks where it stood) */
    pv('holdHalf',g.i,g.side,(d+.3)*1000);
    let to=dest();
    const transit=o.ability&&o.ability.kind!=='push'?o.ability:null;
    if(transit){transit.carried=g.uid;if(stand)stand.transit=transit;}
    if(o.ability){o.ability.toX=to.x/o.ability.unit;o.ability.toY=to.y/o.ability.unit;}
    else shadowUnder({x:from.x,y:from.y},to,g.s,dur,{delay:d});
    /* its drawn tumble, looped through the flight and no spin of the code's (the clip turns it head over heels); a Slip
       Away slides on its streak */
    const tumble=o.slide?'code':drawn(g,'tumble',{until:(d+dur+.02)*1000});
    const fig=tumble==='clip'?clipFig(g,'tumble',{centre:true,k:kFly}):figDraw(g,{k:kFly}),draw=o.badge?(()=>{const f=(c,p,u)=>{fig(c,p,u);c.save();c.translate(g.s/2-6,-g.s+6);sprite(c,o.badge,13);c.restore();};f._fig=true;f._uid=fig._uid;return f;})():fig;
    /* (its stand-in goes on the very frame the flight is first drawn; with no flight to draw, when it would have been) */
    const fly=add({transit,x:from.x,y:from.y,life:dur,delay:d+.02,z:36,vr:tumble==='clip'?0:o.spin===undefined?11:o.spin,ext:g.s*2,flying:true,
      onStart:()=>{if(stand){kill(stand);mine.stand=null;}},
      tick(p,dt,u){to=dest();if(o.ability){o.ability.fly(p,EZ.io(u),to);return;}const e=EZ.io(u),cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-(o.arc===undefined?90:o.arc);p.x=(1-e)**2*from.x+2*(1-e)*e*cx+e*e*to.x;p.y=(1-e)**2*from.y+2*(1-e)*e*cy+e*e*to.y;if(o.onTick)o.onTick(p);},
      draw,s:o.ability?1:[[0,1],[.5,1.15],[1,1]],
      onEnd:()=>{
        if(!o.ability)add({k:'fx-dust-ring',x:to.x,y:to.y,w:g.e*1.3,life:.5,z:22,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});
        const land=Object.assign({},g,{cx:to.x,feet:to.y,head:to.y-g.s*.78,x:to.x-g.s/2,y:to.y-g.s});
        const seat=()=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx?seatIn(n):null;};
        /* landed on its seat: the board's figure is shown again from the squash's end (the long hide is for a body
           with no tile yet) */
        if(seat()){add({transit,x:to.x,y:to.y,life:SQUASH,z:35,draw:figDraw(g),tick(p){const q=seat();if(!q){p.kill=true;return;}p.x=q.x;p.y=q.y;},
          sx:[[0,1.25],[.34,.9],[.7,1.04],[1,1]],sy:[[0,.75],[.34,1.1],[.7,.97],[1,1]],ext:g.s*1.5});carry(g,SQUASH*1000-HAND_MS);}
        /* (a body the move ended takes no dizzy stars: it leaves the stage from here, its landing's exit) */
        if(!ended()&&!o.ability)dizzy(land,.6);
        stub(to.x,to.y-g.s*.95,side);
        if(o.badge)add({k:o.badge,x:to.x+g.s/2-6,y:to.y-g.s+6,w:13,life:.5,z:47,s:[[0,1],[.5,1],[1,0,'in']]});
        if(o.onLand)o.onLand(land);
        if(mine)runLanding(mine,landed(to));
      }});
    if(!fly&&stand)at(d+.02,()=>{kill(stand);if(mine.stand===stand)mine.stand=null;});
    return d+dur;
  }
  /* ---------- what a moved body meets where it lands ----------
     The engine moves a body first and then charges its 2 s transit Cut on the stage it was moved to, and that stage is
     authoritative for a death the move causes (match rules, movement.semantics): the toll's Shield hit and the exit of a
     body the toll (or anything later in that moment) ended play where its flight lands, never where it stood (owner,
     2026-11-29: "You see the animation of it being thrown to the other stage but it's die animation is played on the
     same old stage! Should be played in the destination stage"). The toll's own Cut is the ticket the landing tears
     (move). Each moved body of a moment is registered before that moment's effects play (boundary), the Move that flies
     it claims it, and its landing runs what was left for it there; a Move that never comes (a body the board could not
     place) lets it run on that stage after a second, and nothing waits past three. */
  const landings=new Map();
  /* THE BODY STAYS WHERE IT STOOD (A MOVED BODY FLIES ALONE, rivals-route-park.js; owner, 2026-12-06: "a clone of it got
     pushed there and played its exit reaction, then the original performer travelled there and did the same (in bigger
     size though)"). A body a moment moves to another stage is the effects' from the moment its move is read: the board
     seats it on its new tile with the snapshot that follows the move's events (in the same frame, as a phone mostly
     reads them, before this canvas steps) and holds it unseen there, and here it stands where it stood (stoodAt; from
     the frame before when the board had seated it already: movedFrom), drawn at the size it stood at and playing its
     act, until the flight that moves it takes it on the frame that flight is first drawn (move). Its old half waits for
     it meanwhile (holdHalf), so the acts beside it never slide in under it. With no flight (a Trick that found no
     figure to fly), its landing hands it to the board on its new tile (runLanding). The flight goes from there, at that
     size, growing or shrinking to its new tile's as it goes (move), and lands on its seat as before. Until 2026-12-06
     the board showed the body on its new tile, playing the flight's tumble, for 4 to 7 frames before the flight began
     at the old stage and flew a second copy, up to 1.15 times as big at the top of its arc, onto it. Not under Reduce
     Motion, where nothing flies and the board seats it at once. */
  const STAND_S=1.6,movedFrom=new Map();
  /* where a body stands for this moment's effects: where it stood, while the move a moment registered has not landed */
  function stoodAt(uid){const L=landings.get(String(uid));return L&&!L.done&&L.from?L.from:geoOf(uid);}
  function fromOf(uid,toIdx){const g=geoOf(uid);if(g&&g.i!==toIdx)return g;const w=movedFrom.get(String(uid));return w&&w.g.i!==toIdx&&T-w.t<1?w.g:null;}
  function standIn(g){
    if(rm||!g)return null;
    const p=add({x:g.cx,y:g.feet,life:STAND_S,z:35,must:true,stood:true,ext:g.s*1.5,draw:figDraw(g,{k:g.k,act:true}),tick(){pv('holdHalf',g.i,g.side,320);}});
    if(p)hideTo(g.uid,frameNow()+STAND_S*1000-HAND_MS);
    return p;
  }
  /* a geometry g carried to stand at (x, feet) on stage i: its figure's feet, its head and its tile's box moved with it */
  function geoAt(g,x,feet,i){
    const dx=x-g.cx,dy=feet-g.feet,b=g._box;
    return Object.assign({},g,{i,cx:x,feet,cy:g.cy+dy,head:g.head+dy,x:g.x+dx,y:g.y+dy,fx:g.fx!=null?g.fx+dx:null,fy:g.fy!=null?g.fy+dy:null,
      _box:b?Object.assign({},b,{x:b.x+dx,y:b.y+dy,stage:i}):b,_ver:-1});
  }
  /* the feet of a free spot for g on one side of a stage, clear of the cards standing there (spotIn) */
  function freeFeet(i,side,g){const q=spotIn(i,side,g.s*.9,g.s,null);return {x:q.x,y:q.y+g.s/2};}
  /* ---------- which way a punch drives a body ----------
     Where the engine sends a body a push moves: its owner's coldest other open stage, on the exact meters, the lower
     stage on a tie (match rules movement.shove_destination); null with no other open stage, where the push fails. */
  function shoveTo(here,side){
    const key=side==='you'?'exactYou':'exactRiv',m=lastM||{};
    const to=(m.stages||[]).filter(s=>!s.closed&&s.idx!==here).sort((a,b)=>(Number(a[key])||0)-(Number(b[key])||0)||a.idx-b.idx)[0];
    return to?to.idx:null;
  }
  /* The way a punch drives a body (a unit vector): towards the stage it goes to, or was to go to before the punch's own
     Cut knocked it out, from the side away from that stage (owner 2026-11-09: "If the card is being pushed to the right
     stage, it should come from the left"); a body with nowhere to go is punched across its stage from the other half, a
     rival's card from below (up) and your own from above (down), as the old theme's glove (TrickFx FX.shove) and the
     classic board's knockout (Match.exitKoWay) do. */
  function punchWay(g,to){
    if(g&&to!=null&&to!==g.i){const a=stageBox(to),b=stageBox(g.i),s=a&&b?Math.sign(a.x+a.w/2-(b.x+b.w/2)):Math.sign(to-g.i);if(s)return {x:s,y:0};}
    return {x:0,y:g&&g.side==='you'?1:-1};
  }
  /* the way the Shove that knocked a body out punched it (uid -> {w, t}), kept for its exit (koWay) */
  const koWays=new Map();
  /* The way a knocked-out body (r, its departure dep) is launched: the way its Shove punched it (knockedOut), else, for
     the Shove Trick's own Cut on a body that can be moved (dep.exit.shove, Match's exitOf), towards where the engine
     would have sent it; a Huge body, and a trait push that stays (the Beetle's entrance, the Otter's Finale, whose Cut
     lands only when the push could not move the body), are punched across their stage (punchWay with nowhere to go),
     as the trait glove and the classic board's knockout (Match.exitKoWay) are. */
  function koWay(g,r,dep){
    const k=koWays.get(String(g.uid));if(k&&T-k.t<4)return k.w;
    return punchWay(g,dep&&dep.exit&&dep.exit.shove&&!(r&&r.huge)?shoveTo(g.i,g.side):null);
  }
  /* A Shove whose own Cut ended its body (it never moves: the engine moves no dying body): the stage it was punching it
     towards, the one the old theme's aim last pointed at (inst.sendTo) while that stage is still open, else where the
     engine would have sent it; its punch's way is kept for the knockout (exit). */
  function knockedOut(g,inst){
    const was=inst&&inst.sendTo,to=was!=null&&was!==g.i&&openStages().includes(was)?was:shoveTo(g.i,g.side),w=punchWay(g,to);
    koWays.set(String(g.uid),{w,t:T});if(koWays.size>24)koWays.delete(koWays.keys().next().value);
    return {to,w};
  }
  function armLanding(L){
    if(L.armed)return;L.armed=true;
    at(1,()=>{if(!L.claimed)runLanding(L,null);});
    at(3,()=>{if(!L.done)runLanding(L,null);});
  }
  function runLanding(L,land){
    if(!L||L.done)return;L.done=true;
    if(landings.get(L.uid)===L)landings.delete(L.uid);
    /* (a stand-in no flight took: the board shows the body on its new tile now) */
    if(L.stand){const st=L.stand;L.stand=null;if(!st.dead){kill(st);hideTo(L.uid,0);}}
    if(!L.fns.length)return;
    if(!land){
      const g=lastGeo.get(L.uid)||geoOf(L.uid);
      if(g){const f=freeFeet(L.toIdx,L.side,g);land=geoAt(g,f.x,f.y,L.toIdx);}
      else{const h=halfOf(L.toIdx,L.side),s=Math.max(24,Math.min(h.w,h.h)*.4);land={uid:L.uid,i:L.toIdx,side:L.side,x:h.cx-s/2,y:h.cy-s/2,s,e:Math.max(s,42),cx:h.cx,cy:h.cy,feet:h.cy+s/2,head:h.cy-s*.3,w:s,h:s,fx:null,fy:null,reachUp:0,reachSide:0,card:'',_ver:-1,_box:null};}
    }
    for(const fn of L.fns){try{fn(land);}catch(error){report(error);}}
  }

  /* ---------- statuses: what a body holds, drawn while it holds ---------- */
  function iceGrow(r){return rm||r.iceAt===undefined?1:clamp((T-r.iceAt)/.3,0,1);}
  /* THE MARKS (the owner's park marks of 2026-11-25, item 8: "The ice block only, the same size as the dome"): a painted
     piece (the ice block, the Shield's dome picture of a hit) laid in the box of the Shield's dome, whose base stands on
     the floor light or a Huge act's podium rim and whose top is the performer's (the park board's markGeo, in px of the
     act's tile): its picture as wide as the dome and stretched to its height. Answers where sprite() draws it from its
     anchor (x, y: the middle of the box's foot; w, ax, ay; sy the stretch), or null where the board does not say. */
  function domeBox(r,g,key){
    const e=g&&(g._at||g._box),f=FRAMES[key];if(!e||!f||!(e.w>0))return null;
    const M=pv('markGeo',e.w,!!(r&&r.huge),e.h),D=M&&M.dome;if(!D)return null;
    const bw=2*D.R,bh=D.cy+D.ry-D.top,w=bw*f[7]/f[3];
    return {x:e.x+D.cx,y:e.y+D.cy+D.ry,w,sy:bh/(f[4]*w/f[7]),ax:(f[5]+f[3]/2)/f[7],ay:(f[6]+f[4])/f[8],bw,bh};
  }
  function statusList(){
    const out=[];statusDraws=0;ampBeads=[];reticles=[];
    if(!G)return out;
    const clock=lastClock;
    for(const r of acts.values()){
      /* (an act under its stage's shut curtain shows no mark here: THE CURTAIN OVER ITS STAGE) */
      if(shut[r.stageIdx])continue;
      const g=geoOf(r.uid);if(!g)continue;
      if(r.frozenUntil>clock&&T>=(r.iceAt===undefined?-1:r.iceAt)){
        const k=iceGrow(r);
        const B=domeBox(r,g,'ice-block-front');
        if(B)out.push({z:39,st:r.stageIdx,x:B.x,y:B.y-B.bh/2,r:Math.max(B.bw,B.bh),draw(c){c.translate(B.x,B.y);c.globalAlpha=.92;c.scale(1,EZ.out(k)*B.sy);sprite(c,'ice-block-front',B.w,B.ax,B.ay);}});
        else out.push({z:39,st:r.stageIdx,x:g.cx,y:g.feet-g.s*.4,r:g.s*1.2,draw(c){c.translate(g.cx,g.feet+1);c.globalAlpha=.92;c.scale(1,EZ.out(k));sprite(c,'ice-block-front',g.s*1.1,.5,.92);}});
      }
      /* The document and the board keep their own marks of a status (the Shield's dome, the Sneak's wisps, the Slip Away
         puddle, the Crescendo's bulbs, the Amp's links); a Startle is the performer's own startled reaction for as long
         as it lasts and nothing else (the owner's park marks of 2026-11-25, item 7: no dizzy stars). */
      /* Low Show Time: the board pales the act's pool (the canvas since v63: never the figure, and no ring here) */
      /* an Amp: beads of light arcing from its head to the head of each act it amps, over the acts between (the canvas
         since v63, where they had been flat strokes through them), each end on the figure's head as it performs */
      if(r.ampSource&&!r.entering)for(const q of ampTargets(r)){
        const L=ampLink(r,q);if(!L)continue;const n=L.n,pts=[];for(let k=1;k<n;k++)pts.push(L.at(k/n));ampBeads.push({from:r.uid,to:q.uid,a:L.at(0),b:L.at(1),pts});
        out.push({z:30,st:r.stageIdx,x:L.mx,y:L.my,r:L.r,draw(c){c.globalCompositeOperation='lighter';const base=c.globalAlpha,B=beadStrip();if(!B)return;c.globalAlpha=base*GOLD_SOFT;
          /* each bead its strip cell (its wave, its place's quarter of a device pixel), copied 1:1 at a whole pixel */
          c.setTransform(1,0,0,1,0,0);
          for(let k=1;k<n;k++){const u=k/n,q2=pts[k-1],wave=rm?.5:.5+.5*Math.sin(T*7-u*9),j=Math.round(wave*(BEAD_Q-1));
            const X=(q2[0]+OX)*DPR*BEAD_P,Y=(q2[1]+OY)*DPR*BEAD_P,xq=Math.round(X),yq=Math.round(Y),fx=((xq%BEAD_P)+BEAD_P)%BEAD_P,fy=((yq%BEAD_P)+BEAD_P)%BEAD_P;
            c.drawImage(B.cv,j*B.cell,(fy*BEAD_P+fx)*B.cell,B.cell,B.cell,(xq-fx)/BEAD_P-B.half,(yq-fy)/BEAD_P-B.half,B.cell,B.cell);}
          c.globalAlpha=base;}});
      }
    }
    /* The old theme's Tricks (the engine's), over the bodies; under Reduce Motion a cast's card, still. */
    ctFrame=ctLive();
    for(const inst of ctFrame){const r=inst.rect,b=stageBox(inst.stage);out.push({z:43.5,x:b?b.x+b.w/2:W/2,y:b?b.y+b.h/2:H/2,rect:r,draw(c){ctPaint(c,inst,'over');}});}
    ctStills(out);
    /* A locked Trick's reticle on its target, turning until it lands (the rival's in red); the engine's own dial aims
       a Trick it draws. */
    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow||!c0.aimUid||c0.classic)continue;const g=geoOf(c0.aimUid);if(!g||shut[g.i])continue;
      const red=c0.owner==='rival',spin=rm?0:T*2.2,br=rm?rmBreath(c0):1,A=aimOn(g);
      reticles.push({uid:String(c0.aimUid),x:+A.x.toFixed(1),y:+A.y.toFixed(1),s:+A.s.toFixed(1)});
      out.push({z:44,st:g.i,x:A.x,y:A.y,r:A.s,draw(c){c.globalAlpha*=br;c.translate(A.x,A.y);c.rotate(spin);if(red)sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.rival,.55);else sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.you,.45);}});
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s,draw(c){c.translate(A.x,g.feet-1);sprite(c,red?'aim-ring-red':'aim-ring-blue',A.ring);}});
    }
    /* A Zone: its floor over its half for its life, inside the stage's rounded floor: the half's box ran Amp Up's string
       lights down into the rail where it turns at the stage's corners (owner, 2026-11-25: "Amp up is getting out of the
       stage (bottom border corner radius)"). The clip is the stage's floor itself, up to the rail and round its corners
       (THE STAGE'S FLOOR, EDGE TO EDGE, 2026-12-09: 4 px further in until then, a band of bare floor round it). */
    for(const z of zones.values()){
      if(!(z.until>clock)||shut[z.stageIdx])continue;
      /* the engine's own field (Amp Up's, the Stink Cloud's) stands in for the park's floor */
      if(CT.size&&ctFrame.some(q=>q.hitT!=null&&q.stage===z.stageIdx&&q.caster===z.owner&&(q.id==='amp_up'?z.kind==='amp':q.id==='stink_cloud'&&z.kind==='cut')))continue;
      const h=halfOf(z.stageIdx,z.kind==='amp'?z.owner:other(z.owner));
      const fade=rm?.7:Math.min(1,(T-z.t0)/.5)*Math.min(1,(z.until-clock)/600)*.75;
      out.push({z:-4,st:z.stageIdx,x:h.cx,y:h.cy,r:Math.max(h.w,h.h),draw(c){if(floorPath(c,z.stageIdx))c.clip();c.globalAlpha=fade;c.translate(h.cx,h.cy);c.scale(h.w/100,h.h/(z.kind==='amp'?512*100/171:512*100/171));sprite(c,z.kind==='amp'?'zone-amp':'zone-stink',100);}});
    }
    /* A drag aimed at a body (hud 'aim'): the gilded ring under it while the aim holds, laid down from a little larger. */
    aimRing=null;
    if(aim&&aim.uid){const g=geoOf(aim.uid);if(g){const u=rm?1:clamp((T-aim.t0)/.15,0,1),k=1.3-.3*EZ.out(u),A=aimOn(g);
      /* aimRing: where the ring was drawn, for the suites (set as it is drawn, never before) */
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s*1.4,draw(c){c.globalAlpha*=u;c.translate(A.x,g.feet-1);c.scale(k,k);sprite(c,'aim-ring-blue',A.ring);aimRing={x:A.x,y:g.feet-1,w:A.ring};}});}}
    const shown=lessonHide.length?out.filter(s=>!onHidden(Number(s.x)||0,Number(s.y)||0)):out;
    shown.sort((a,b)=>(a.z||0)-(b.z||0));
    statusDraws=shown.length;
    return shown;
  }

  /* ---------- the events ---------- */
  /* An Entrance (1 s), from the first snapshot that holds the body entering. */
  function entrance(r,o){
    o=o||{};const g=geoOf(r.uid);if(!g)return 0;
    /* THE ENTRANCE RIDES ITS TILE (park QA, 2026-11-30): everything it draws goes where the act's tile is drawn each
       frame (follow), so a half laid out again while it plays (a leaving act's spot let go beside it, another card
       played there) takes the burst, the glow, the dust and the figure it carries in along with the act, never leaving
       them in the cell it had */
    ride(g);
    const d=o.delay||0,side=r.side,left=Math.max(.3,(r.settleAt-lastClock)/1000);
    const from=o.from||handOf(g.i,side);
    /* NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT (owner, 2026-12-03: "what's the spotlight shining from above the performer
       when they enter or exit? ... That's old design", then "we don't need spotlight for every entrance/exit. That's
       excess noise"): a cone from straight above the act and its pool on the floor came with every card played and every
       bow; the drawn entrances and bows carry the moment now, and the park's lights come from off the frame (the arena's
       own, park-spotlights-off-screen) */
    /* Its drawn entrance where approved and cut (reactions-design-2026-11-23.md), decided as it comes in: it pops up out
       of its own painted burst where it stands, or a Huge figure appears high out of one and drops onto its stage
       (fixes-2026-11-21 section 0: nothing comes from under the floor or past the frame, so the board clips nothing),
       with the board's sparkle, floor glow and dust on top and the stage shake and cracked floor at its touchdown. The
       Huge drop's puff and shadow and the figure's squash are the code entrance's. */
    let clipIn=false,decided=false;
    /* What it waits for before it comes in (PERFORMERS COME AT ONCE, below). Your card on its way in, which the board
       stands on its tile meanwhile (pulsing from the drop: unshown false), waits for its drawn entrance's frames, cut
       the moment it is first seen when its sheet is on the device ('wait'), to 0.5 s, and then plays the code entrance.
       A figure the board holds unseen for its entrance (a rival's card, a crew's later members) waits for nothing but
       a picture to come in with (the view's drawable: its act's frame cut, or its drawn entrance ready), to 0.9 s, just
       inside the board's hold (ENTRY_HOLD_MS); a crew's members for all of theirs (o.ready, crewEntrance), so they come
       in on one frame. Its row waits with it (A BAR NEVER SHOWS BEFORE ITS PERFORMER, rivals.js). It had waited 0.15 s
       for the hand's light whatever it showed, then a code grow had played round a picture still being cut, drawing
       nothing, and the board showed it when its frames came, with no entrance. Your card on its way in, up on its tile
       with its row from the drop, still lets the hand's light fly to it first (lead, 0.15 s; a crew holding one such
       member, its whole crew: crewEntrance). A card dialog's replay plays its card as your own card comes in (replay):
       the light first and then the card, on the effects' clock alone, never on a picture's being cut, which the GPU
       stage does some frames after today's canvases (4 at 60 frames a second), so its replay draws the same frame on
       both (card-replay-park, the camera rule). */
    const replay=pv('replaying')===true;
    const ready=o.ready||(()=>entersDrawn(g.uid)),waits=o.waiting||(()=>pv('canReact',g.uid,'entrance')==='wait');
    const lead=o.lead!=null?o.lead:replay||pv('unshown',g.uid)===false?.15:0;
    if(lead>0&&!o.noLight)light(d);
    const decide=()=>{
      if(decided)return;
      const seen=replay||pv('unshown',g.uid)===false;
      if(seen?waits()&&T<t0+d+.5:!ready()&&T<t0+d+.9){
        /* (the board's hold keeps it unseen meanwhile: its clock runs faster than ours on a phone below ten frames a
           second, view.holdEntry) */
        if(!seen)pv('holdEntry',g.uid,frameNow()+250);
        at(.016,decide);return;}
      decided=true;clipIn=drawn(g,'entrance')==='clip';
      go();
      /* (read again once the board has placed it: its feet on the board's floor line, THE CODE ENTRANCE'S FEET in figDraw;
         what is drawn from here on stands on them) */
      if(g.fx==null){const q=geoOf(r.uid);if(q&&q!==g&&q.fx!=null)Object.assign(g,q);}
      /* (the board held it unseen from its first frame, up to its ENTRY_HOLD_MS: its drawn entrance shows it now) */
      if(clipIn)hideTo(g.uid,0);
      if(clipIn){if(r.huge){const land=(clipInfo(g,'entrance')||{land:.55}).land;at(land,()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
        add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
        actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));});}return;}
      /* NO LIFT UNDER IT (owner, 2026-12-03, of a rival's cards coming in: "The rival's cards have something appear under
         them when they enter the stage? Why? It's not needed"). The code entrance had opened a stage lift under the act, a
         dark ring with a gold rim and violet smoke for a second; the rival's cards take this entrance (their drawn
         entrances are not fetched: warmHand's bareKeys), so every rival card had it. The act grows where it stands out of
         the sparkle burst and the dust ring, as the drawn entrances appear. A Huge act drops from above, onto its own
         shadow (the canvas's effects review fix). */
      if(!r.huge){
        const grow=add({x:g.cx,y:g.feet,life:.4,z:35,ext:g.s*1.5,trace:'grow',draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.18,1]],
          sy:[[0,.2],[.4,1.2,'out'],[.65,.87],[.85,1.04],[1,1]],sx:[[0,.35],[.4,.9],[.65,1.1],[.85,.98],[1,1]]});
        /* hidden from just before the grow; once the grow has started, its own end rules (handBack): the grow had aged in
           the frame it was added, so on frames slower than 50 fps it started before this timer, and the hide timed from
           here ran a frame past it (a frame of no figure at each code entrance's end at 30 fps; a sweep at 4x CPU,
           2026-11-26; since THE PICTURES' CLOCK, step, it starts on this timer's frame or after) */
        at(.08,()=>{if(grow&&!grow.started&&!grow.dead)carry(g,420-HAND_MS);});
        return;}
      const e=-.15;
      /* the canvas since v63: the Huge act drops from inside its own half, out of a puff, its shadow under it */
      const h=halfOf(g.i,side),drop=clamp(g.feet-g.s-(h.y+6),24,150),y0=g.feet-drop;
      at(e+.18,()=>carry(g,790-HAND_MS));
      glow(g.cx,y0-g.s*.5,g.e*1.4,'gold',{delay:e+.16,life:.35,peak:.7});
      sparkles(g.cx,y0-g.s*.5,10,{delay:e+.16,v0:40,v1:100,g:40,l0:.4,l1:.7});
      smoke(g.cx,y0-g.s*.45,3,{delay:e+.16,tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-10,vy1:6,z:36});
      shadowUnder({x:g.cx,y:g.feet},{x:g.cx,y:g.feet},g.s*1.2,.55,{delay:e+.2});
      add({x:g.cx,y:g.feet,life:.55,delay:e+.2,z:35,flying:true,draw:figDraw(g),path:u=>[g.cx,g.feet-drop*(1-EZ.in(u))],a:[[0,0],[.16,1]],sy:[[0,1.2],[.98,1.2],[1,.8]],sx:[[0,.9],[.98,.9],[1,1.15]],ext:g.s*2,
        onEnd:()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
          add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
          actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));}});
      add({x:g.cx,y:g.feet,life:.22,delay:e+.75,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,1.12],[1,1]],sy:[[0,.88],[1,1]],ext:g.s*1.5});
    };
    /* PERFORMERS COME AT ONCE (owner, 2026-12-16, of a rival's Drumline Ducks: "The performers still come with delay.
       First the progress for all of them renders, then the drum ducks appear one by one. Needs to be instant"): the act
       comes in on the very frame its entrance starts, the frame its tile and its row came, once it has a picture to
       come in with (decide, above), and the hand's light, the burst, the dust and the floor's glow with it. It had
       waited 0.15 s for the light to fly over (and the code grow a tenth more), a quarter of a second of its level
       circle and Show Time bar on an empty tile, and a crew's members after that one by one (crewEntrance). */
    function light(dl){add({x:from.x,y:from.y,life:.22,delay:dl,z:40,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-10-from.y)*u-Math.sin(u*PI)*30],pe:'in',
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',22,.5,.5,COL.gold,.9);sprite(c,'fx-glow',10);}});}
    const go=()=>{
      if(!(lead>0)&&!o.noLight)light(0);
      if(!r.huge){
        /* the canvas since v63: the act appears where it stands out of a sparkle burst, growing with a squash (it no
           longer rose through a clip at its floor line) */
        glow(g.cx,g.feet-g.s*.3,g.e*1.1,'gold',{life:.3,peak:.75});
        sparkles(g.cx,g.feet-g.s*.25,9,{v0:40,v1:95,g:50,l0:.35,l1:.6});
        at(.2,()=>{add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.35,life:.5,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});sparkles(g.cx,g.feet-g.s*.4,7,{v0:50,v1:110,g:70});});
      }
      settleGlow(g,side,Math.max(.15,Math.min(1.2,left)-Math.max(0,T-t0-d)));
    };
    const t0=T;if(d+lead>0)at(d+lead,decide);else decide();
    return d+lead+1.15;
  }
  /* whether a figure has a picture to come in with (PERFORMERS COME AT ONCE): its act's frame cut for the board, or its
     drawn entrance ready to play; a board that cannot say holds nothing back */
  function entersDrawn(uid){return pv('drawable',uid)!==false||pv('canReact',uid,'entrance')==='clip';}
  /* The Hype of an Entrance (its burst at act_settled): the gag, and applause stars to the sign. */
  function entranceHype(r,amount){
    const g=geoOf(r.uid);if(!g)return 0;
    if(amount>0&&(r.cardId==='peacock_prince'||r.cardId==='mailman_sprint')){
      const c=abilityCue(r.cardId==='peacock_prince'?'fan':'mail',g);
      if(c){hop(g,8);return c.life;}
    }
    hop(g,8);add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.1,life:.35,z:44,blend:'lighter',s:[[0,0],[.4,1],[1,.6]],a:[[0,1],[1,0]]});
    /* the front's confetti from +8, once, and for your own only (it had puffed here and again in the Crowd Pop from +10,
       for either side) */
    return crowdPop(g.i,r.side,g.cx,g.head-8,amount,{plaque:false,front:8});
  }
  function crewEntrance(list){
    const first=list[0],g0=geoOf(first.uid),from=g0?handOf(g0.i,first.side):null;
    /* (each member comes in once every member has a picture to come in with: PERFORMERS COME AT ONCE) */
    const ready=()=>list.every(q=>entersDrawn(q.uid)),waiting=()=>list.some(q=>pv('canReact',q.uid,'entrance')==='wait');
    /* (your crew, one member up on its tile from the drop, or a card dialog's replay: the hand's light flies to the crew
       first, lead) */
    const lead=pv('replaying')===true||list.some(q=>pv('unshown',q.uid)===false)?.15:0;
    /* each member its own particle budget (BUDGET.perEffect), as each act's own entrance has: one budget for the whole
       crew ran out by its third member, whose entrance then drew nothing (a sweep of 2026-11-26) */
    list.forEach((r,k)=>{const c={id:++fxSeq,kind:'entrance-crew',ev:String(r.uid),n:0,peak:0},prev=CUR;CUR=c;
      /* (all at once, on the frame the crew came: PERFORMERS COME AT ONCE; its members had come in one after another,
         0.2 s and then every 0.09 s, the fourth Drumline Duck three quarters of a second after its Show Time bar) */
      try{entrance(r,{noLight:k>0,from,ready,waiting,lead});}finally{CUR=prev;effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);}});
    return 1.4+lead;
  }
  function attractionSetup(r){
    const g=geoOf(r.uid);if(!g)return 0;
    /* THE GIFT BOX FROM THE DROP: your own Attraction's box has stood on its tile since its card was dropped (boxWaits),
       and the set-up goes on from it, el seconds in: its puff, its pop and its thud are the box's own, played at the
       drop; this crate takes the box's place on the frame the box goes, at its size and at the opacity it breathed at
       (solid BOX_SOLID s later), and all that follows keeps the clock the box has kept, to BOX_OPEN at most (a late
       answer still opens it with its stretch). No box (a rival's, a board whose effects came late): the set-up whole. */
    const e0=G&&G.by&&G.by[String(r.uid)],w0=e0&&e0.tile?boxes.get(e0.tile):null,box=w0&&!w0.dead?w0:null;
    const el=box?clamp(T-box.born,0,BOX_OPEN):0,dim=box?boxPulse():1;
    if(box){boxes.delete(e0.tile);box.opened=String(r.uid);kill(box);}
    ride(g);
    at(0,()=>carry(g,1400-el*1000-HAND_MS));
    /* the canvas since v63: the crate appears where the attraction stands, out of a puff (it no longer drops in from
       above the stage) */
    if(!box){glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
      smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});}
    const crate=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,ax0:.5,ay0:.92,life:BOX_LIFE,z:36,ext:g.e*2,a:BOX_A,s:BOX_S,
      /* (it stands in the Attraction's place: its row shows with it, A BAR NEVER SHOWS BEFORE ITS PERFORMER) */
      tick(p){const t=p.age;p.sy=t>BOX_OPEN?1+(t-BOX_OPEN)*2:1;if(box)p.alpha=dim+(1-dim)*clamp((t-el)/BOX_SOLID,0,1);pv('standFor',g.uid);},
      draw(c,p){c.scale(1,p.sy||1);sprite(c,'crate',g.e*.85,.5,.92);}});
    if(box&&crate){crate.age=el;crate.alpha=dim;}
    if(!box)at(.25,()=>{cue('crate');impact(g.cx,g.feet-4,{size:.7,fy:g.feet,shake:2});});
    at(.9-el,()=>{glow(g.cx,g.cy,g.e*1.6,'warm',{life:.3});
      for(let k=0;k<7;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-6,6),y:g.cy,w:R(14,20),vx:R(-130,130),vy:R(-200,-80),ay:440,vr:R(-12,12),floor:g.feet+R(-2,6),bounce:.3,life:1.2,z:37,a:[[0,1],[.8,1],[1,0]]});
      /* it unfolds out of the burst crate: its drawn set-up (its entrance clip) where approved and cut, shown on its tile
         from here; else the code grow */
      if(drawn(g,'entrance')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,.1],[.6,1.15,'out'],[1,1]],sy:[[0,.1],[.6,1.15,'out'],[1,1]],ext:g.s*1.5});});
    /* the grand-opening ribbon: its two painted halves stretch out from the middle right across the attraction, sagging a
       little, a knot of light where they meet; it snaps there and each half springs back and falls curling (the canvas's
       effects review fix: a strip a quarter the act wide had read as a thin dark line) */
    const ry=g.y+g.s*.6,st=stageBox(g.i),rw=st?Math.max(8,Math.min(g.e*.78,st.x+st.w-6-g.cx,g.cx-st.x-6)):g.e*.78,sag=.13;
    for(const sd of [-1,1])add({k:sd<0?'ribbon-left':'ribbon-right',x:g.cx,y:ry,w:rw,ax0:sd<0?1:0,ay0:.5,life:1,delay:1.3-el,z:38,rot:-sd*sag,sy:1.45,sx:[[0,.15],[.14,1,'out']],trace:'ribbon',
      tick(p){if(p.age>.5){const t=p.age-.5;p.x=g.cx+sd*70*t;p.y=ry+140*t*t;p.rot=-sd*sag+sd*t*4.5;}},a:[[0,0],[.08,1],[.8,1],[1,0]]});
    add({k:'fx-glow',x:g.cx,y:ry,w:16,life:.55,delay:1.3-el,z:39,blend:'lighter',tint:COL.gold,mix:.8,a:[[0,0],[.3,.9],[.85,1],[1,0]]});
    at(1.8-el,()=>{add({k:'fx-flare',x:g.cx,y:ry,w:34,life:.3,z:39,blend:'lighter',a:[[0,1],[1,0]]});sparkles(g.cx,ry,10,{v0:60,v1:140});confetti(g.cx,ry,16,{spread:1,v0:100,v1:200});settleGlow(g,r.side,1.6);});
    return 3.6-el;
  }
  /* THE ATTRACTION OVER ITS LAST UNIT (owner, 2026-12-16, a phone recording of the new board after batch 1107: "At the
     top of the left stage, when the attraction is leaving, it goes behind its just-spawned unit for a second"). A rival's
     unit is not drawn until it settles, a second after its spawn (rivalUnseen), and a Bounce House's last Bouncer, spawned
     at 24 s, settles in the very moment the house's 25 s of Show Time run out: its leap out of the house starts in the
     frame the house's power-down does, every time a rival's house plays out its Show Time. The leap (z 36) was drawn over
     the power-down's figure (z 35) while it came down past the house, and from its landing the Bouncer was the board's,
     under this canvas, so the house, behind its Bouncer for the half second of the leap, came back in front of it for
     the rest of its power-down (it holds its last drawing about 2.5 s). A leap out of an attraction whose exit plays is
     drawn under that exit's figure, from its first frame or from the frame the exit starts (exit): the leaving
     attraction stays over its unit from the spawn to the end of its exit, as the board drew it over the unit before
     (the higher feet drawn last, THE ACT AND ITS MARKS TOGETHER), and the Bouncer comes out from behind it. */
  const LEAP_UNDER_EXIT_Z=34.5;
  /* the leaps out of an attraction (outOf, its uid) go under its exit's figure (z 35) */
  function leapsUnder(uid){for(const p of pending?parts.concat(pending):parts)if(!p.dead&&p.outOf===uid)p.z=LEAP_UNDER_EXIT_Z;}
  function spawned(r,home){
    const g=geoOf(r.uid);if(!g)return 0;
    const from=home?{x:home.cx,y:home.cy}:{x:g.cx,y:g.feet-40};
    const out=home?String(home.uid):null,lv=out?leaving.get(out):null;
    if(home)hop(home,5);
    smoke(from.x,from.y,2,{w0:10,w1:14,l0:.4,l1:.6});sparkles(from.x,from.y,6,{v0:30,v1:70,l0:.3,l1:.5});
    /* (its leap and its landing ride its tile; the puff it leaves its attraction in stays there) */
    ride(g);
    at(0,()=>carry(g,520-HAND_MS));
    /* the canvas since v63: it pops out of its attraction small and grows as it lands (it had leapt out full size) */
    add({x:from.x,y:from.y,life:.5,delay:.02,z:lv&&T<lv.until?LEAP_UNDER_EXIT_Z:36,outOf:out,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-from.y)*u-Math.sin(u*PI)*(60+Math.abs(g.cx-from.x)*.3)],pe:'io',draw:figDraw(g),onStart:handBack(g),ext:g.s*1.5,
      a:[[0,0],[.12,1]],s:[[0,.3],[.75,.9],[.9,1.08],[1,1]],
      onEnd:()=>{smoke(g.cx,g.feet-2,3,{w0:10,w1:15,l0:.4,l1:.6,spread:30});
        /* the leap ends in its drawn entrance from its touchdown (the clip's landing squash, on its tile), else the code hop */
        if(drawn(g,'entrance',{from:'land'})==='clip')hideTo(g.uid,0);else hop(g,4);
        settleGlow(g,r.side,1.2);}});
    return 2;
  }
  /* noFig: the flame swirl where the Phoenix left, without a figure (its reborn chick rises at its own tile). */
  function rebirth(g,d,noFig,wings){
    d=d||0;if(!g)return 0;
    /* (the reborn chick, its flames and its grow ride its tile, as an entrance does: THE ENTRANCE RIDES ITS TILE, THE
       CARRIED FIGURE RIDES ITS TILE; the swirl the Phoenix leaves where it fell stays there) */
    if(!noFig)ride(g);
    if(!noFig)at(d,()=>carry(g,1050-HAND_MS));
    /* the flame column stands about an act and a third tall and below the crown coin and the Crowd sign (the canvas's
       effects review fix: it had been two and a half acts tall, over the goal) */
    const st=stageBox(g.i),top=st?(g.side==='you'?(st.mid||st.y+st.h/2)+st.w*.13:st.y+6):g.feet-g.s*1.35,H=Math.max(g.s*.8,Math.min(g.s*1.35,g.feet-top)),fk=H/(g.e*1.05*2*1.1*.93);
    if(!wings)add({k:'flame-swirl',x:g.cx,y:g.feet+2,w:g.e*1.05,ax0:.5,ay0:.93,life:1.6,delay:d,z:34,blend:'lighter',trace:'flame',traceH:H,sy:[[0,0],[.25,1.1*fk,'out'],[.8,fk],[1,.4*fk]],a:[[0,0],[.1,1],[.8,.9],[1,0]]});
    if(!wings)for(let k=0;k<16;k++)add({k:'r6:ember',x:g.cx,y:g.feet,w:R(5,8),life:1.3,delay:d+.1+k*.05,z:36,blend:'lighter',cos:true,
      path:u=>{const a=u*8+k;return [g.cx+Math.cos(a)*g.s*.42*(1-u*.4),g.feet-u*H*.95+Math.sin(a)*4];},a:[[0,0],[.1,1],[1,0]]});
    /* the chick grows out of its flames where it stands (the canvas since v63: no hard clip at its feet) */
    /* its drawn rebirth (an ember swells into the chick) where approved and cut, shown on its tile from here; else the
       code grow */
    if(!noFig)at(d+.55,()=>{if(drawn(g,'rebirth')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.3,1]],sy:[[0,.2],[.5,1.15,'out'],[.8,.95],[1,1]],sx:[[0,.3],[.5,.95],[.8,1.05],[1,1]],ext:g.s*1.5});});
    if(wings)return d+1.8;
    add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.8,life:.5,delay:d+1,z:44,blend:'lighter',tint:COL.orange,mix:.4,s:[[0,0],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*2.2,'orange',{delay:d+1,life:.5,peak:.8});
    return d+1.8;
  }
  /* Leaving the stage, by how the body left (the projection's departure, D-208 and the card exits of 2026-11-09).
     landed: a body its move ended, leaving from where its flight came down (runLanding), which no half closes up
     round: it never had a tile there, and the half it left closed up once it launched (move). */
  function exit(r,dep,g,landed){
    if(!g)return 0;
    const cause=dep&&dep.exit?dep.exit.cause:'natural',frozen=r.frozenUntil>(dep&&dep.exit&&dep.exit.moment!=null?dep.exit.moment:lastClock-1)&&!(dep&&dep.exit&&dep.exit.finale);
    if(rm)return rmExit(r,dep,g,cause,frozen,landed);
    /* ITS EXIT TAKES ITS FIGURE (the owner's video, 2026-12-03): from its first frame the exit alone draws the act. A
       flinch its killing Cut set off, or any other effect still carrying it, had drawn a second picture of it beside the
       exit's own (the Hook's waiting act and a flinch beside it, 3 px aside and 11% bigger, through the whole wait); they
       end here, and one starting later is refused (add). A flight that carries it on to a landing is left to land. */
    const uid=String(g.uid);
    for(const q of pending?parts.concat(pending):parts)if(!q.dead&&!q.flying&&q.draw&&q.draw._uid===uid)kill(q);
    leaving.set(uid,{c:CUR,until:T+8});if(leaving.size>40)for(const [u,q] of leaving)if(q.until<=T)leaving.delete(u);
    /* THE FIRST FRAME OF A DRAWN EXIT (the same video): rivals.js paints the board and then this canvas, so where the board
       still stood the act this frame (still on the board, hidden for no effect), a drawn bow's or power-down's first
       drawing here showed over it, the act's pose and the bow's one over the other for a frame. There the board's figure
       is hidden from the next frame and the drawn clip starts on it (lead). */
    const lead=!landed&&acts.has(uid)&&!((hidUntil.get(uid)||0)>frameNow());
    const opens=fn=>{if(lead){carry(g,1000);atNext(fn);}else fn();};
    /* the canvas since v63: the half the act leaves closes up only once it is gone from its tile (its bow and dust, the
       Hook's yank, the shatter, the attraction's sink) */
    /* its drawn power-down or bow where approved and cut, its last frame held (THE REACTIONS of the park board) */
    const held=r.type==='attraction'?'power-down':!r.unit&&!frozen&&cause!=='cut'&&cause!=='ko'?'bow':null;
    const heldClip=!!held&&drawn(g,held)==='clip',HL=heldClip?(clipInfo(g,held)||{len:0}).len:0;
    /* how long it stays on its spot: the board keeps the spot that long (holdSpot: a card played into its half meanwhile
       takes another place) and holds the half as for any effect; its pieces ride the spot (follow) */
    /* (a Stink Cloud's field ended it: the cloud gulps it on its spot, which it keeps until the gulp is done, THE CLOUD GULP) */
    const stink=cause==='cut'&&!!(dep&&dep.exit&&dep.exit.stink);
    const onSpot=1000*(r.type==='attraction'?Math.max(1.1,HL+.35):r.unit&&cause==='natural'?.5:frozen?.8:stink?GULP_SPOT_S:cause==='cut'||cause==='ko'?.75:Math.max(1.2,HL+.6));
    if(!rm&&!landed&&pv('holdSpot',g.uid,g.i,g.side,onSpot)!==true)pv('holdHalf',g.i,g.side,onSpot);
    const fol=rm||landed?null:follow(g,false);if(CUR&&fol)CUR.fol=fol;
    if(r.type==='attraction'){
      /* the canvas's effects review fix: its bulbs switch off one by one round it, it sinks solid, and the dust puff rises
         round it before it is gone (it had faded see-through and gone before the puff came) */
      if(cause==='natural')cue('power-down');
      const nb=9;
      if(!rm)for(let k=0;k<nb;k++){const a=-PI/2+k/nb*TAU,bx=g.cx+Math.cos(a)*g.s*.4,by=g.y+g.s*.5+Math.sin(a)*g.s*.42,off=.08+k*.07,L=off+.16;
        add({k:'fx-glow',x:bx,y:by,w:10,life:L,z:36,blend:'lighter',tint:COL.warm,mix:.7,a:[[0,0],[.04/L,.95],[off/L,.95],[(off+.05)/L,1],[1,0]],trace:'bulb'});}
      /* the drawn power-down plays and holds its last frame while the boards and dust tumble out, then it is gone; else it
         sinks solid (the code's) */
      const P=heldClip?HL+.35:1.12,B=heldClip?HL:.86;
      if(heldClip)opens(()=>add({x:g.cx,y:g.feet,life:P,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'power-down',a:[[0,1],[(P-.04)/P,1],[1,0]]}));
      else add({x:g.cx,y:g.feet,life:1.12,z:35,draw:figDraw(g),ext:g.s*1.5,a:[[0,1],[.97,1],[1,0]],sx:[[0,1],[.64,1],[1,1.06]],sy:[[0,1],[.64,1],[1,.55,'in']]});
      /* (a unit's leap out of it already flying goes under it: THE ATTRACTION OVER ITS LAST UNIT) */
      leapsUnder(uid);
      at(B,()=>{smoke(g.cx,g.feet-g.s*.25,7,{w0:g.s*.45,w1:g.s*.7,spread:46,vy0:-26,vy1:-6,l0:.8,l1:1.1,peak:.9,tint:'grey',mix:.2,jit:.06,must:true,z:36});
        impact(g.cx,g.feet-6,{size:1.2,fy:g.feet,dust:5,shake:2});
        for(let k=0;k<6;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-8,8),y:g.cy,w:R(14,20),vx:R(-110,110),vy:R(-170,-90),ay:420,vr:R(-10,10),floor:g.feet+R(-3,4),bounce:.3,life:1.3,z:37,a:[[0,1],[.8,1],[1,0]]});});
      return B+1.54;
    }
    /* a unit's puff covers it before it goes, and the figure shrinks away inside it (the canvas's effects review fix: it
       had vanished in one frame beside a small pale puff) */
    if(r.unit&&cause==='natural'){smoke(g.cx,g.cy,7,{w0:g.s*.5,w1:g.s*.78,l0:.5,l1:.75,spread:36,vy0:-14,vy1:-2,tint:'violet',mix:.3,peak:.9,jit:.04,must:true,z:36});
      glow(g.cx,g.cy,g.s*1.2,'violet',{life:.3,peak:.5});sparkles(g.cx,g.cy,6,{v0:40,v1:90,g:40,l0:.3,l1:.5});
      /* (it stands whole while the puff comes up over it, then shrinks away: it had waited 0.06 s undrawn, its board figure
         already dropped, 2 to 4 frames of an empty puff where it had stood; the owner's video, 2026-12-03) */
      const D=.06,U=.32,L=D+U;
      add({x:g.cx,y:g.feet,life:L,z:35,draw:figDraw(g),ext:g.s*1.5,trace:'unit-out',s:[[0,1],[D/L,1],[(D+.3*U)/L,1.08],[1,.2,'in']],a:[[0,1],[(D+.7*U)/L,1],[1,0]]});return .8;}
    if(frozen){
      /* the canvas's effects review fix: cracks race out across the block, splitting its own picture into wedges that
         part along them, and the wedges fly off as its shards (the cracks had been white strokes drawn like an asterisk) */
      const B=domeBox(r,g,'ice-block-front');
      /* the act stays frozen inside the block, cool with the ice as the board drew it, and fades as the wedges part, gone
         as they fly (it had vanished from inside the block on the exit's first frame, the empty block then cracking for
         0.75 s; the owner's video, 2026-12-03) */
      add({x:g.cx,y:g.feet,life:.75,z:35,draw:figDraw(g,{ice:true}),ext:g.s*1.5,trace:'frozen-out',a:[[0,1],[.55,1],[1,0]]});
      crackPiece('ice-block-front',B?B.x:g.cx,B?B.y:g.feet+1,B?B.w:g.s*1.08,B?B.ax:.5,B?B.ay:.92,{dur:.75,z:39,floor:g.feet+3,n:6,sy:B?B.sy:1,
        onBreak:()=>{shards(g,'ice',8);smoke(g.cx,g.feet-6,4,{tint:'ice',mix:.55,peak:.55,l0:.5,l1:.7,spread:40,z:40});}});
      return 1.6;
    }
    /* A knockout: a punch's own Cut took the last of its Show Time (a Shove's, or a push with nowhere to send it). It
       never moved, and the glove has just struck it, so it is launched the way the glove punched it (koWay: towards the
       stage the Shove was sending it to, or, with nowhere to send it, across its stage, a rival's card up and your own
       down), tumbling out of its stage into the wings on that side; no Hook comes for it (owner, 2026-11-30: "it died but
       got kicked to the wrong side (right side, out of the screen, instead of the middle stage)": the Hook had yanked it
       to the nearer end of its own stage, whichever way it had been punched). The classic board's knockout flies the
       same way (Match.exitKoWay). */
    if(cause==='ko'){
      const st=stageBox(g.i),w=koWay(g,r,dep),vx=w.x,vy=w.y,D0=.06,L=.42;
      const dist=(st?vx>0?st.x+st.w-g.cx:vx<0?g.cx-st.x:vy>0?st.y+st.h-g.feet:g.feet-st.y:120)+g.s*1.15;
      /* your glove's knockout decided: the GPU Surface makes the knockout's target now, frames before the strike */
      if(g.side==='rival')celebrateSoon('ko');
      /* (it stands until the very frame its flight starts, THE PICTURES' CLOCK, step: it had been given 0.02 s more to
         cover the frame the clock lost, which drew its pose and its first tumble drawing together, or neither after a slow
         frame) */
      add({x:g.cx,y:g.feet,life:D0,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(D0,()=>{
        /* at the strike, where your glove knocked out a rival's act, the GPU Surface's knockout (THE CELEBRATIONS) */
        if(g.side==='rival')celebrate('ko',g.cx,g.cy);
        /* its drawn tumble as it flies (no spin of the code's: the clip turns it), where approved and cut */
        const tum=drawn(g,'tumble',{until:L*1000})==='clip';
        add({x:g.cx,y:g.feet,life:L,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:(vx||vy)*13,flying:true,ext:g.s*2,trace:'ko',
          tick(p,dt,u){const e=EZ.out(u);p.x=g.cx+vx*dist*e;p.y=g.feet+vy*dist*e-(vx?Math.sin(PI*Math.min(1,u*1.4))*g.s*.3:0);}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+(vx?R(-8,8):0),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:Math.atan2(vy,vx)+PI,vx:vx*300,vy:vy*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});
      });
      /* the stars and the puff where it leaves its stage */
      at(D0+L*.5,()=>{const x=st&&vx?(vx>0?st.x+st.w-8:st.x+8):g.cx,y=st&&!vx?(vy>0?st.y+st.h-10:st.y+10):g.cy;
        sparkles(x,y,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,y,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    if(stink)return gulp(g);
    if(cause==='cut'){
      const st=stageBox(g.i),left=st?g.cx<st.x+st.w/2:true,edge=st?(left?st.x-4:st.x+st.w+4):g.cx-60,dir=left?-1:1,hy=g.cy;
      const hookAt=u=>edge+(g.cx+dir*g.s*.18-edge)*u;
      /* the canvas since v63: the hook and the act it yanks are clipped to the stage, so the act leaves into the wings */
      add({k:'the-hook',x:edge,y:hy,w:30,ax0:.3,ay0:.16,life:1.05,z:37,rot:-dir*PI/2,sx:dir,flying:true,ext:120,draw:inStage(g.i,c=>sprite(c,'the-hook',30,.3,.16)),
        tick(p){const t=p.age;p.x=t<.3?hookAt(EZ.out(t/.3)):t<.45?hookAt(1):hookAt(1)+dir*EZ.in3(Math.min(1,(t-.45)/.3))*170;p.rot=-dir*PI/2+(t<.3?dir*.3*(1-EZ.out(t/.3)):t<.45?0:-dir*.15);}});
      /* the act waits for the hook in its own pose, inside the stage too (a wide moment of its act reached past the
         stage's edge on a slow frame) */
      add({x:g.cx,y:g.feet,life:.45,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(.45,()=>{
        /* its drawn tumble while the hook yanks it off (no spin of the code's: the clip turns it), where approved and cut */
        const tum=drawn(g,'tumble',{until:320})==='clip';
        add({x:g.cx,y:g.feet,life:.3,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:dir*14,flying:true,ext:g.s*2,tick(p,dt,u){p.x=g.cx+dir*EZ.in3(u)*170;p.y=g.feet-u*10;}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+R(-8,8),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:dir>0?PI:0,vx:dir*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});});
      at(.72,()=>{const x=st?(left?st.x+8:st.x+st.w-8):g.cx;sparkles(x,hy,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,hy,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    /* Show Time ran out (or a toll or a Finale ended it): the bow, and the gold dust rising from where it stood (no
       spotlight and no roses: NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT, entrance; the owner, 2026-12-03: "What's the
       roses for? That's old design") */
    /* the drawn bow plays and holds its last frame, the deepest bow, while the gold dust rises from it; else the code bow */
    /* (a drawn bow from the frame after the board's own last picture of the act: THE FIRST FRAME OF A DRAWN EXIT; and its
       held last drawing goes on into its fade on the very frame the first piece ends, THE PICTURES' CLOCK, step: a frame
       of nothing there had been every bow's blink as it ended, on both pigeons, the Piano Llama and the sloth of the
       owner's video) */
    const B=heldClip?HL:.6;
    const bow=()=>{
      if(heldClip)add({x:g.cx,y:g.feet,life:B,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'bow'});
      else add({x:g.cx,y:g.feet,life:.6,z:35,draw:figDraw(g),rot:0,tick(p,dt,u){p.rot=rm?0:Math.sin(Math.min(1,u/.5)*PI*.5)*.2*(u<.6?1:1-(u-.6)/.4);},sy:[[0,1],[.45,.92],[.6,.92],[1,1]],ext:g.s*1.5});
      at(B,()=>{add({x:g.cx,y:g.feet,life:.6,z:35,draw:heldClip?clipFig(g,held,{t:B}):figDraw(g),a:[[0,1],[1,0]],s:[[0,1],[1,.92]],ext:g.s*1.5});
        for(let k=0;k<3;k++)add({k:'fx-gold-dust',x:g.cx+R(-8,8),y:g.cy+R(-6,6),w:g.e*R(.7,1),vy:-28,drag:1,life:1,delay:k*.08,z:36,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],trace:k?undefined:'exit'});
        sparkles(g.cx,g.cy,10,{v0:20,v1:60,g:-40,l0:.7,l1:1.1});});
    };
    if(heldClip)opens(bow);else bow();
    return B+1.8;
  }
  /* THE CLOUD GULP (owner, 2026-12-16, of the Hook yanking off an act a Stink Cloud had ended: "Doesn't have anything to
     do with it. Let's change and come up a different concept altogether. Put on canvas for me to choose from"; of the
     canvas's six he chose C, "Go with C, Cloud gulp": docs/claude-artifacts/C3D2Gthuvqmjz1rz23LZQ1/). An act a Stink
     Cloud's field ended is taken by the cloud itself, where it stands: the stink closes in round it and swirls, the act
     flinches and turns the fog's green, is spun round and down into the swirl, and the cloud gulps it (one big puff,
     squashed and stretched) and burps (bubbles rising and popping, two wisps; flies scatter). The Hook still comes for
     every other Cut. On the Trick looks' simpler steps (tlStep under 2: the board's ladder, THE TRICK LOOKS' STEPS) it is
     the same gulp with fewer layers: four puffs in the swirl, a plain gulp and one bubble, no spiral, glow, cloud round
     the gulp or flies. Its sizes are the canvas's, in an act's height (76 there: its rest box's, the board's own act
     taller than its width); everything stays inside the act's stage. The act keeps its spot until the gulp is done
     (GULP_SPOT_S); the burp floats free of it (fol: null). The gas is a darker green than the Stink Cloud's fog it plays
     in, so it reads there (the lab's first take: the fog's own green swallowed it). */
  function gulp(g){
    const A=Math.max(g.s,Math.min(g.h||0,g.s*1.6)),K=A/76,cx=g.cx,cy=g.feet-A*.44,full=tlStep()>=2,n=full?8:4,lift=g.feet-cy;
    const ramp=(t,a,b)=>clamp((t-a)/(b-a),0,1),GAS=[66,128,22];
    /* (how far the swirl may reach across and up or down: never past its stage's floor) */
    const st=stageBox(g.i),room=st?Math.max(A*.4,Math.min(cx-st.x,st.x+st.w-cx)-12):A*.92,roomY=st?Math.max(A*.3,Math.min(cy-st.y,st.y+st.h-cy)-12):A*.7;
    /* (each piece set up for its first frame, which may be drawn before the next step) */
    const primed=p=>{if(p&&p.tick){const a=p.age;p.age=Math.max(0,a);p.tick(p,0,0);p.age=a;}return p;};
    drawn(g,'flinch');
    /* the act: its flinch, then spun round and down into the swirl, shrinking, its feet drawn up to the swirl's middle */
    const fig=figDraw(g,{green:p=>p.green||0});
    const body=(c,p,u)=>{if(p.off)c.translate(0,p.off);fig(c,p,u);};body._fig=true;body._uid=fig._uid;
    primed(add({x:cx,y:cy,life:.9,z:35,draw:inStage(g.i,body),ext:A*1.6,trace:'stink-gulp',a:[[0,1],[.92,1],[1,0]],
      tick(p){const sp=ramp(p.age,.3,.88);p.s=Math.max(.03,1-sp*sp);p.rot=sp*sp*sp*PI*2.6;p.off=lift*(1-sp);p.green=.25*ramp(p.age,0,.3)+.35*sp;}}));
    /* a green glow and a two-armed spiral under the puffs */
    if(full){
      add({k:'fx-glow',x:cx,y:cy,w:70*K,life:.8,delay:.25,z:34,blend:'lighter',tint:[150,240,60],mix:1,s:[[0,1],[1,.6]],a:[[0,0],[.5,.55],[1,0]],cos:true});
      const r0=Math.min(38*K,room);
      add({x:cx,y:cy,w:2*r0,life:.8,delay:.25,z:36,ext:r0+6,cos:true,
        draw(c,p,u){c.globalAlpha*=Math.sin(u*PI)*.75;c.strokeStyle='rgba(70,140,25,.95)';c.lineWidth=3*K;c.lineCap='round';c.lineJoin='round';
          const t=.25+p.age;for(let arm=0;arm<2;arm++){c.beginPath();for(let s=0;s<=1.0001;s+=.04){const r=r0*(1-u*.6)*(1-s*.85),ang=t*9+arm*PI+s*5.2,x=Math.cos(ang)*r,y=Math.sin(ang)*r*.75;if(s)c.lineTo(x,y);else c.moveTo(x,y);}c.stroke();}}});
    }
    /* the puffs close in, swirl round it and merge into it */
    for(let k=0;k<n;k++){const a0=k/n*TAU,puff=k%2===0;
      const swirl=(p,t)=>{const u0=EZ.out3(ramp(t,0,.3)),r=(70+(34-70)*u0)*K*(1-.85*ramp(t,.3,.92)**2),ang=a0+ramp(t,.25,.95)**2*PI*3.2+t*.6;
        p.x=cx+Math.cos(ang)*Math.min(r,room);p.y=cy+Math.sin(ang)*Math.min(r*.75,roomY);p.alpha=.9*ramp(t,0,.18);return [ang,(28+10*u0)*K*(1-.35*ramp(t,.6,.95))];};
      primed(add({k:k%4<2?'fx-smoke-1':'fx-smoke-2',x:cx,y:cy,w:28*K,life:.95,z:37,tint:GAS,mix:.9,a:[[0,1],[.9,1],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=q[0];p.w=q[1];}}));
      if(puff)primed(add({k:k%4?'stink-puff-2':'stink-puff-1',x:cx,y:cy,w:17*K,life:.95,z:37,a:[[0,.82],[.9,.82],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=-q[0];p.w=q[1]*.6;}}));
    }
    /* the gulp: one big puff, squashed and stretched as it swallows, wobbling as it settles, rising and fading */
    const gulpAt=(p,t,dx,dy)=>{const u=ramp(t,.85,1.05),v=ramp(t,1.05,1.45),e=EZ.out3(u),w=Math.sin(v*PI*3)*(1-v),b=1-EZ.out(ramp(v,0,.35));
      p.sx=u<1?.55+.65*e:1+.2*b+.12*w;p.sy=u<1?.55+.45*e:1-.1*w;p.x=cx+(dx||0)*p.sx;p.y=cy-v*12*K+(dy||0)*p.sy;p.alpha=.95*(1-v*v);};
    add({k:'fx-smoke-1',x:cx,y:cy,w:84*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,tick(p){gulpAt(p,.85+p.age);}});
    /* (every layer: the gulp's cloud round it, four more puffs swelling with it) */
    if(full)for(const [dx,dy,w,k] of [[-30,4,40,'fx-smoke-2'],[30,2,42,'fx-smoke-1'],[-14,-22,36,'fx-smoke-1'],[16,-20,34,'fx-smoke-2']])
      add({k,x:cx+dx*K,y:cy+dy*K,w:w*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,rot:dx*.05,tick(p){gulpAt(p,.85+p.age,dx*K,dy*K);p.alpha*=.9;}});
    add({k:'stink-puff-1',x:cx,y:cy,w:46*K,life:.6,delay:.85,z:38,tick(p){gulpAt(p,.85+p.age);p.alpha*=.95;}});
    /* the burp: bubbles rising out of it and popping, two wisps, and (every layer) the flies it held scattering */
    const nb=full?3:1;
    for(let k=0;k<nb;k++){const j=full?k-1:0,x0=cx+j*14*K,w0=(15+3*k)*K;
      add({k:'r6:bubble',x:x0,y:cy-18*K,w:w0,life:.42,delay:1.02+k*.08,z:39,tint:[150,225,60],mix:.55,fol:null,cos:true,a:[[0,.95],[.8,.95],[1,0]],
        tick(p,dt,w){p.x=x0+Math.sin(w*7+k)*3*K;p.y=cy-(18+42*w)*K;p.s=w<.8?1:1+(w-.8)*4;}});
    }
    for(let k=0;k<2;k++){const x0=cx+(k?10:-10)*K;
      add({k:'stink-puff-3',x:x0,y:cy-28*K,w:16*K,life:.52-k*.1,delay:1.08+k*.1,z:39,rot:k?.3:-.3,fol:null,a:[[0,0],[.5,1],[1,0]],
        tick(p,dt,w){p.y=cy-28*K-w*24*K;}});
    }
    if(full)for(let k=0;k<3;k++){const a=-PI/2+(k-1)*.9;
      add({x:cx,y:cy-10*K,w:6*K,life:.45,delay:1.05,z:40,fol:null,cos:true,ext:8*K,a:[[0,1],[1,0]],
        tick(p,dt,w){p.x=cx+Math.cos(a)*w*40*K;p.y=cy-10*K+Math.sin(a)*w*34*K+Math.sin(w*20+k)*3*K;},
        draw(c,p){const f=Math.abs(Math.sin(p.age*38)),q=1.8*K;c.scale(q,q);c.fillStyle='rgba(225,245,215,.55)';
          for(const s of [-1,1]){c.beginPath();c.ellipse(1.3*s,-1.4,1.6,.7+f*1.1,.5*s,0,TAU);c.fill();}
          c.fillStyle='#20280f';c.beginPath();c.ellipse(0,0,1.5,1.1,0,0,TAU);c.fill();}});
    }
    return 1.8;
  }
  /* Shards fly out of a soft burst of the piece's own light and stay near the act they came from (the canvas's effects
     review fix: a thin white outline circle round the act read flat, and they scattered over the neighbours). */
  function shards(g,kind,n,o){
    o=o||{};const keys=kind==='ice'?['ice-shard-1','ice-shard-2','ice-shard-3']:['shield-shard-1','shield-shard-2'];
    if(kind==='ice')add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.15,life:.4,z:41,blend:'lighter',s:[[0,.5],[1,1.15,'out']],a:[[0,.8],[1,0]]});
    else glow(g.cx,g.cy,g.e*1.5,'cyan',{life:.35,peak:.6,z:41});
    for(let k=0;k<n;k++){const a=R(-PI,0),v=R(80,170)*(o.v||.8);
      add({k:pick(keys),x:g.cx+R(-g.s*.3,g.s*.3),y:g.cy+R(-g.s*.25,g.s*.2),w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,ay:420,drag:.6,vr:R(-12,12),floor:g.feet+R(-2,4),bounce:.35,life:R(.9,1.3),z:42,a:[[0,1],[.75,1],[1,0]]});}
    smoke(g.cx,g.cy,3,{tint:kind==='ice'?'ice':'cyan',mix:.5,peak:.5,l0:.4,l1:.6,z:40});
  }
  /* A Cut on one body: it flinches, the stub tears off its ticket. */
  function cut(g,amountMs,o){
    o=o||{};if(!g)return;
    if(rm){rmHit(g,amountMs,o);return;}
    flinch(g,{delay:o.delay||0});
    if(amountMs>=500)at(o.delay||0,()=>stub(g.cx,g.head-6,g.side,{big:o.big}));
  }
  /* ---------- THE STILL RESULT ----------
     Under Reduce Motion (owner, 2026-11-29: "When reduce motion is on it's so unclear that opponent's trick worked or
     not, the animation gets stuck and my bar raised significantly before my characters gets eliminated by the trick
     (their health bars were hit by the trick already). Make sure the gameplay is clear even on reduce motion"; D-162:
     the setting takes decoration, never what the game says). Nothing moves, and the result is not left to the meters:
     a Trick lands whole at its resolution (snap: its prop, its hits, its stubs and its payoff, which full motion spaces
     over a second, are stills there together, with the document's chips, rivals.css REDUCE MOTION KEEPS THE CUT READ);
     each body a Cut takes flashes in the caster's colour where it stands (rmHit); a body that leaves stands in its rest
     pose under a flash of what ended it and fades out there (rmExit), where the board had dropped it in the frame the
     snapshot did; and every still fades in and out (rmEnv) rather than standing at its brightest and vanishing. A cast
     card breathes while its Trick is on its way and fades once it lands (ctStills). Opacity only, and no more drawing
     than a still frame: a flash, a stub and a figure a body.
     THE STILL BOW (a player's video with Reduce Motion on, 2026-12-01: "Reduce motion is still confusing sometimes"). A
     performer whose Show Time ran out had left under a gold flash, the same flash-and-fade a Trick's knockout gets in its
     caster's colour: a rival's Spotlight Flick cut 3 s from the Peacock Prince, the Peacock finished its last 2.6 s and
     flashed out, which read as the Trick taking it late, and a whole crew whose time ran out together, 13 Hype short of
     the Crowd, flashed out in one second as if wiped. Full motion says it with the bow, the roses and the spotlight's
     iris; the still says it with the same pieces standing: the spotlight over it, its pool at its feet and three roses
     lying there, and no flash over the figure, which stands a little longer (RM_BOW_S) and fades. A flash in a side's
     colour on a leaving body now always means a Trick ended it; a unit whose time ran out goes in a violet puff, as its
     smoke does with motion, and a frozen body in ice. */
  const RM_BOW_S=1;
  function rmHit(g,amountMs,o){
    const d=o.delay||0;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*1.5,life:.6,rmLife:.6,rmA:true,delay:d,z:36,blend:'lighter',tint:colOf(other(g.side)),mix:.8,a:[[0,0],[.12,.85],[1,0]],must:true,trace:'rm-hit'});
    if(amountMs>=500)stub(g.cx,g.head-6,g.side,{big:o.big,delay:d});
  }
  /* landed: a body leaving from where a move flew it, which had no tile there to keep (exit) */
  function rmExit(r,dep,g,cause,frozen,landed){
    const hit=cause==='cut'||cause==='ko'||cause==='toll',bow=!hit&&!frozen&&!r.unit&&r.type!=='attraction';
    const L=bow?RM_BOW_S:.8,col=frozen?'ice':hit?other(g.side):r.unit?'violet':'gold';
    if(r.type==='attraction'&&cause==='natural')cue('power-down');
    /* its half keeps its place while it fades there (the park board's rmRelayout), and the board's own figure is hidden
       while this one is drawn (the board drops it with the snapshot in any case) */
    if(!landed)pv('holdHalf',g.i,g.side,L*1000);
    hideTo(g.uid,frameNow()+L*1000-HAND_MS);
    add({x:g.cx,y:g.feet,life:L,rmLife:L,rmA:true,rmFig:true,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5,trace:'rm-exit',a:hit?[[0,1],[.4,1],[1,0]]:bow?[[0,1],[.45,1],[1,0]]:[[0,1],[.25,1],[1,0]]});
    /* (the still bow is the figure fading where it stood: no spotlight, pool or roses, as the bow with motion has none,
       NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT) */
    if(bow)return L;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*(hit?1.7:1.4),life:hit?.6:.5,rmLife:hit?.6:.5,rmA:true,z:36,blend:'lighter',tint:colOf(col),mix:.85,a:[[0,0],[.12,hit?.9:.6],[1,0]],must:true,trace:'rm-exit-glow'});
    return L;
  }
  function encore(g,o){
    o=o||{};if(!g)return 0;const d=o.delay||0;
    at(d+.15,()=>drawn(g,'cheer'));   // it cheers as the gold spiral rises (its drawn cheer; no code motion)
    for(let k=0;k<14;k++)add({k:'fx-sparkle-gold',x:g.cx,y:g.feet,w:R(6,10),life:.9,delay:d+k*.035,z:37,blend:'lighter',cos:true,
      path:u=>{const a=u*9+k*.9;return [g.cx+Math.cos(a)*g.s*.38*(1-u*.3),g.feet-u*g.s*1.05+Math.sin(a)*g.s*.08];},a:[[0,0],[.1,1],[.8,1],[1,0]]});
    /* the gold light pools on the floor at the act's feet (the canvas's effects review fix: a glow 1.6 times the act over
       the figures bleached the acts a Ghost Conductor's Encores landed on) */
    add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.45,life:.8,delay:d+.1,z:-1,blend:'lighter',tint:COL.gold,mix:.55,a:[[0,0],[.2,.7],[1,0]]});
    goldTicket(g,{delay:d+.3});
    return d+.9;
  }
  function freezeOnset(r,delay){
    const d=delay||0,big=r.cold?1.25:1;
    r.iceAt=T+d;
    const g=geoOf(r.uid);if(!g)return;
    add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.5*big,life:.45,delay:d,z:38,blend:'lighter',s:[[0,.3],[1,1.25,'out']],a:[[0,1],[1,0]]});
    for(let k=0;k<5;k++)add({k:'r6:snowflake',x:g.cx,y:g.cy,w:R(5,8),life:1.2,delay:d+k*.06,z:40,cos:true,
      path:u=>{const a=u*7+k*.8;return [g.cx+Math.cos(a)*g.s*(.6-u*.25),g.cy-u*14+Math.sin(a)*g.s*.18];},a:[[0,0],[.15,1],[1,0]]});
  }
  function thaw(r){
    const g=geoOf(r.uid);if(!g)return;
    shards(g,'ice',6,{v:.65});
    for(let k=0;k<6;k++)add({k:pick(['water-drop-1','water-drop-2']),x:g.cx+R(-g.s*.35,g.s*.35),y:g.y+R(g.s*.3,g.s*.7),w:R(4,6),vy:R(10,40),ay:300,life:.6,delay:R(0,.4),z:40,floor:g.feet,cos:true,a:[[0,1],[.8,1],[1,0]]});
  }
  function startleOnset(r,delay){
    const g=geoOf(r.uid);if(!g)return;const d=delay||0;
    add({k:'fx-starburst',x:g.cx,y:g.head-2,w:g.e*.9,life:.3,delay:d,z:44,blend:'lighter',tint:COL.yellow,mix:.7,rot:R(0,6),s:[[0,.3],[.4,1.1,'out'],[1,1.2]],a:[[0,1],[1,0]]});
    /* its drawn startled reaction where approved and cut, playing round for as long as the Startle lasts (the board ends
       it when the act is no longer startled), else the code jump */
    at(d,()=>{if(drawn(g,'startled',{loop:true,until:Math.max(0,r.startledUntil-lastClock)+120})!=='code')return;react(g,{sx:[[0,1],[.3,.88],[.7,1.08],[1,1]],sy:[[0,1],[.3,1.18],[.7,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u<.3?9*u/.3:u<.7?9*(1-(u-.3)/.4):0);}},420,0);});
    if(r.steps>0)for(let k=0;k<4;k++)add({k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:10,vy:R(20,50),ay:200,life:.7,delay:d+k*.05,z:43,a:[[0,1],[1,0]],cos:true});
  }
  function shieldHit(g,broke){
    if(!g)return;
    const B=domeBox(acts.get(String(g.uid)),g,'shield-dome');
    if(B){
      /* on the park board the Shield is a glass dome (the owner's park marks of 2026-11-25, item 3): its picture rings in
         the dome's own box */
      add({k:'shield-dome',x:B.x,y:B.y,w:B.w,ax0:B.ax,ay0:B.ay,sy:B.sy,s:[[0,.6],[.1,1,'back']],life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]]});
      add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
      glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
      if(broke)crackPiece('shield-dome',B.x,B.y,B.w,B.ax,B.ay,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,sy:B.sy,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
      return;
    }
    /* a Shield used up rings once, then cracks and bursts into its own pieces (the canvas's effects review fix: the dome
       had held and vanished in one frame) */
    add({k:'shield-dome',x:g.cx,y:g.feet+2,w:g.s*1.15,ax0:.5,ay0:.93,life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]],s:[[0,.6],[.1,1,'back']]});
    add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
    if(broke)crackPiece('shield-dome',g.cx,g.feet+2,g.s*1.15,.5,.93,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
  }
  /* A painted piece (the ice block, the shield dome) cracking (the canvas's crackPiece, the effects review of 2026-11-21):
     jagged cracks race out from a point on it, splitting the piece's own picture into wedges that part a little along
     them, a cold glint in each crack; at the end the wedges fly off as shards of the piece itself. (x, y) is the piece's
     anchor, drawn at (ax, ay) of its frame. Under Reduce Motion the piece stands still and then is gone. */
  function crackPiece(key,x,y,w,ax,ay,o){
    o=o||{};const f=FRAMES[key],h=f?w*f[8]/f[7]:w,n=o.n||6,oy=-h*(ay-(o.at===undefined?.45:o.at)),R0=Math.hypot(w,h)*1.6,a0=R(0,TAU),cracks=[],big=Math.max(w,h);
    for(let k=0;k<n;k++){const a=a0+k*TAU/n+R(-.22,.22),pts=[[0,oy]];let r=0;
      while(r<R0){r+=R(.08,.16)*big;const j=r>R0*.9?0:R(-.2,.2),rr=Math.min(r,R0);pts.push([Math.cos(a+j)*rr,oy+Math.sin(a+j)*rr]);}
      let len=0;for(let m=1;m<pts.length;m++)len+=Math.hypot(pts[m][0]-pts[m-1][0],pts[m][1]-pts[m-1][1]);cracks.push({a,pts,len});}
    const W=[];for(let k=0;k<n;k++){const A=cracks[k],B=cracks[(k+1)%n],mid=(A.a+B.a+(k===n-1?TAU:0))/2,poly=A.pts.concat(B.pts.slice().reverse());
      let cx=0,cy=0,m=0;for(const q of poly)if(Math.hypot(q[0],q[1]-oy)<big*.6){cx+=q[0];cy+=q[1];m++;}
      W.push({poly,mid,c:m?[cx/m,cy/m]:[Math.cos(mid)*w*.25,oy+Math.sin(mid)*h*.25]});}
    const dur=o.dur||.7,part=o.part||1.6,d=o.delay||0;
    const path=(c,poly)=>{c.beginPath();for(let m=0;m<poly.length;m++){if(m)c.lineTo(poly[m][0],poly[m][1]);else c.moveTo(poly[m][0],poly[m][1]);}c.closePath();};
    add({x,y,life:dur,delay:d,z:o.z||39,must:true,ext:big*1.3,a:o.a===undefined?1:o.a,trace:'crack',
      draw(c,p,u){
        if(o.sy&&o.sy!==1)c.scale(1,o.sy);
        if(rm){sprite(c,key,w,ax,ay);return;}
        const k=Math.min(1,u/.75),open=EZ.in(clamp((u-.35)/.65,0,1))*part,b=c.globalAlpha;
        for(const q of W){c.save();c.translate(Math.cos(q.mid)*open,Math.sin(q.mid)*open);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}
        c.save();path(c,[[-w*ax,-h*ay],[w*(1-ax),-h*ay],[w*(1-ax),h*(1-ay)],[-w*ax,h*(1-ay)]]);c.clip();c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
        for(const A of cracks){let left=big*.75*EZ.out(k);c.beginPath();c.moveTo(A.pts[0][0],A.pts[0][1]);
          for(let m=1;m<A.pts.length&&left>0;m++){const x0=A.pts[m-1][0],y0=A.pts[m-1][1],x1=A.pts[m][0],y1=A.pts[m][1],L=Math.hypot(x1-x0,y1-y0),ff=Math.min(1,left/L);c.lineTo(x0+(x1-x0)*ff,y0+(y1-y0)*ff);left-=L;}
          c.globalAlpha=b*.45;c.strokeStyle=o.glint||'rgb(150,220,255)';c.lineWidth=2.6;c.stroke();c.globalAlpha=b*.95;c.strokeStyle='rgb(240,252,255)';c.lineWidth=.9;c.stroke();}
        c.restore();
        if(k>.05){c.globalCompositeOperation='lighter';c.globalAlpha=b*(1-u)*.9;c.translate(0,oy);sprite(c,'fx-flare',w*.5);}
      }});
    at(d+dur,()=>{
      if(!rm)for(const q of W){const v=R(70,140)*(o.v||1);
        add({x:x+q.c[0],y:y+q.c[1]*(o.sy||1),vx:Math.cos(q.mid)*v,vy:Math.sin(q.mid)*v-70,ay:520,drag:.5,vr:R(-7,7),floor:o.floor,bounce:.3,life:R(.55,.8),z:(o.z||39)+2,ext:big,trace:'wedge',
          a:[[0,1],[.6,1],[1,0]],s:[[0,1],[1,.75]],draw(c){c.save();if(o.sy&&o.sy!==1)c.scale(1,o.sy);c.translate(-q.c[0],-q.c[1]);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}});}
      if(o.onBreak)o.onBreak();
    });
    return d+dur;
  }
  function fizzle(x,y,key,w,o){
    o=o||{};
    if(o.splash)add({k:'splash-crown',x,y:y+8,w:26,ax0:.5,ay0:.9,life:.35,z:34,sy:[[0,.3],[1,1,'out']],a:[[0,1],[1,0]]});
    add({k:key,x,y,w,life:.6,z:33,sx:[[0,1],[.3,1.15],[1,1.3]],sy:[[0,1],[.3,.8],[1,.25]],rot:.4,a:[[0,1],[.5,.9],[1,0]],must:true});
    smoke(x,y+4,3,{tint:'grey',mix:.55,w0:12,w1:18,l0:.5,l1:.8,must:true});
    for(let k=0;k<4;k++)add({k:'fx-sparkle-gold',x:x+R(-6,6),y,w:6,vx:R(-20,20),vy:R(-30,0),ay:200,life:.7,delay:R(0,.2),z:34,tint:COL.grey,mix:.7,a:[[0,1],[1,0]],cos:true});
  }
  /* A side's Liquid Tide glowing as one particle (a flash, a pulse, or a light running up it toward the Crowd): D-213,
     2026-11-25, the park board's Hype is the classic tides and no bulb lights on a stage, so what lit a rail's bulbs
     lights the tide. Only the tide as it stands this frame (the owner, 2026-11-25, of the bulbs: they "always match that
     stage's hype. Not higher and not lower"): its body inside the border and a brighter surface; nothing past it. */
  function tideGlow(i,side,col,o){
    o=o||{};const st0=stageBox(i);if(!st0)return null;
    const life=o.life||.6,c0=colOf(col),fill='rgb('+c0[0]+','+c0[1]+','+c0[2]+')';
    return add({x:0,y:0,life,delay:o.delay,z:39,blend:'lighter',a:o.a||[[0,0],[.15,1],[.6,1],[1,0]],big:true,
      draw(c,p){
        const b=c.globalAlpha,st=stageBox(i)||st0,q=tideAt(i,side,null);if(!(q.frac>0))return;
        base(c);
        let a=1;
        if(o.pulse&&!rm)a*=.35+.65*Math.max(0,Math.sin(p.age*o.pulse*TAU));
        if(a<=.03)return;
        const h=q.half,inset=q.inset,r=22*inset/10,x0=st.x+inset,w=st.w-2*inset,end=side==='rival'?h.y+inset:h.y+h.h-inset,surf=q.y;
        const top=Math.min(end,surf),ht=Math.abs(surf-end);if(!(ht>.5))return;
        c.save();c.beginPath();
        if(c.roundRect)c.roundRect(x0,top,w,ht,side==='rival'?[r,r,0,0]:[0,0,r,r]);else c.rect(x0,top,w,ht);c.clip();
        c.fillStyle=fill;
        if(o.chase&&!rm){
          /* a band of light running from the tide's own end up to its surface (the canvas's chase, along the lit run) */
          const head=(p.age/life)*1.3-.15,band=Math.max(10,ht*.18),y=side==='rival'?end+head*ht:end-head*ht;
          c.globalAlpha=b*a*.55;c.fillRect(x0,side==='rival'?y-band:y,w,band);
        }else{c.globalAlpha=b*a*.24;c.fillRect(x0,top,w,ht);}
        c.restore();
        /* the surface, brighter */
        c.globalAlpha=b*a*.85;c.fillStyle=fill;c.fillRect(x0,surf-1.5,w,3);
      }});
  }
  function tidesFlash(col,dur,chase){for(const i of openStages())for(const side of ['rival','you'])tideGlow(i,side,col,{life:chase?dur*1.6:dur,chase});}

  /* ---------- the Tricks: the prop between the cast and its due instant (the park's own pictures: under Reduce Motion,
     and until the game's Trick engine is here, THE OLD THEME'S TRICKS below) ---------- */
  function parkCastTrick(c0){
    const i=c0.stageIdx,side=c0.owner,card=c0.cardId,left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.castT=T;
    return effect('cast:'+card,c0.key,()=>{
      const from=release(i,side);
      const prop=PROPS[card];
      if(prop){
        const to=castTarget(c0);
        const dur=clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),fly=Math.min(dur,Math.max(.2,left)),wait=Math.max(0,left-fly);
        c0.prop=throwProp(prop[0],from,to,{w:prop[1],trail:prop[2],wobble:prop[3],dur:fly,delay:wait,hover:1.6,spin:card==='freeze_pop'?14:card==='popcorn_blast'?1:5,
          track:c0.aimUid?()=>{const g=geoOf(c0.aimUid);return g?{x:g.cx,y:g.cy}:null;}:null});
        if(c0.prop)c0.prop.a=[[0,1],[.85,1],[1,0]];
      }else if(card==='spotlight_flick'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const st=stageBox(g.i),lft=st?g.cx>st.x+st.w/2:true,fx=st?(lft?st.x+4:st.x+st.w-4):g.cx,fy=g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx);
          c0.fix={fx,fy,ang,g};const aim=ang-(lft?-.6:-2.54);
          c0.prop=add({k:'prop-spotlight',x:fx,y:fy,w:24,life:Math.min(left,.3)+1.4,delay:Math.max(0,left-.3),z:38,sx:lft?1:-1,must:true,tick(p){const k=EZ.back(Math.min(1,p.age/.22));p.rot=aim+(lft?-1:1)*1.1*(1-k);},a:[[0,0],[.05,1],[.9,1],[1,0]]});}
      }else if(card==='startle_horn'){
        /* in the clearest spot of the caster's near end (the canvas's effects review fix: it had stood on an act and its
           level circle) */
        const h=halfOf(i,side),q=spotIn(i,side,34,26,{x:h.cx,y:side==='you'?h.y+h.h-24:h.y+24}),hx=q.x,hy=q.y;c0.fix={hx,hy};
        c0.prop=add({k:'prop-air-horn',x:hx,y:hy,w:30,life:Math.min(left,.5)+1.6,delay:Math.max(0,left-.5),z:40,rot:side==='you'?-PI/2+.2:PI/2-.2,must:true,s:[[0,0],[.08,1.15,'back'],[.14,1]],a:[[0,1],[.9,1],[1,0]]});
      }else if(card==='magnet_beam'){
        /* over the caster's side near the Crowd line, in its clearest spot, appearing out of a sparkle and dropping a
           little into place (the canvas's effects review fix: nothing drops in from outside its frame) */
        const h=halfOf(i,side),q=spotIn(i,side,30,30,{x:h.cx,y:side==='you'?h.y+34:h.y+h.h-34}),mx=q.x,my=q.y,dl=Math.max(0,left-.45);c0.fix={mx,my};
        glow(mx,my,40,'warm',{life:.3,peak:.6,delay:dl});sparkles(mx,my,6,{v0:30,v1:70,l0:.3,l1:.5,delay:dl});
        c0.prop=add({k:'prop-magnet',x:mx,y:my,w:28,life:Math.min(left,.45)+2,delay:dl,z:40,rot:PI,must:true,s:[[0,.25],[.08,1.12,'out'],[.13,1]],tick(p){p.y=my-14*(1-EZ.out(Math.min(1,p.age/.3)));},a:[[0,0],[.05,1],[.92,1],[1,0]]});
      }else if(card==='big_splash'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const ww=g.s*1.9;c0.fix={g,ww};
          /* the wave, its life ring and its splash stay inside the stage (the canvas's effects review fix: the wave had spilled
             over the marquee rail and the ring had ridden over the rival's score sign) */
          const st=stageBox(g.i),wx=st?clamp(g.cx,st.x+ww*.42+4,st.x+st.w-ww*.42-4):g.cx,ry=st?Math.max(st.y+14,g.feet-ww*.8):g.feet-ww*.8;
          c0.prop=add({k:'wave-crest',x:wx,y:g.feet+4,w:ww,ax0:.5,ay0:.92,delay:Math.max(0,left-.75),life:Math.min(left,.75)+1.6,z:38,must:true,
            tick(p){const k=Math.min(1,p.age/.75);p.sy=.05+.95*EZ.out(k);p.sx=.8+.2*k;},draw:inStage(g.i,(c,p)=>{c.scale(p.sx||1,p.sy||1);sprite(c,'wave-crest',ww,.5,.92);}),a:[[0,.9],[.3,1],[1,1]]});
          add({k:'prop-life-ring',x:g.cx+6,y:ry,w:16,life:.75,delay:Math.max(0,left-.75),z:39,draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16)),tick(p){const k=EZ.out(Math.min(1,p.age/.55));p.y=g.feet-(g.feet-ry)*k+Math.sin(p.age*12)*2;p.rot=Math.sin(p.age*8)*.3;},a:[[0,0],[.2,1]]});}
      }else if(card==='blizzard'){
        const h=halfOf(i,other(side)),vx=h.cx,vy=h.cy;c0.fix={vx,vy};
        c0.prop=add({k:'snow-vortex',x:vx,y:vy,w:90,life:Math.min(left,.6)+2.4,delay:Math.max(0,left-.6),z:36,blend:'lighter',vr:-7,must:true,tick(p){p.y=vy-160*(1-EZ.out(Math.min(1,p.age/.5)));},s:[[0,.3],[.2,1,'out'],[.85,1.1],[1,.6]],a:[[0,0],[.08,.95],[.8,.9],[1,0]]});
      }else if(card==='grand_parade'){
        /* inside the board from a puff to a puff (nothing enters through the board's edge: the canvas since v63) */
        const y=(G?G.h:H)-6,x0=26,x1=(G?G.w:W)-26;c0.fix={y};
        smoke(x0,y-8,4,{w0:14,w1:22,l0:.4,l1:.6});at(left+3-.05,()=>smoke(x1,y-8,4,{w0:14,w1:22,l0:.4,l1:.6}));
        c0.prop=add({k:'prop-parade-drum',x:x0,y,w:40,life:left+3,z:53,must:true,ext:60,big:true,tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y-Math.abs(Math.sin(p.age*9))*6;p.rot=Math.sin(p.age*9)*.08;}});
        for(let t=.2;t<left+3;t+=.3)at(t,()=>{if(!c0.prop||c0.prop.dead)return;add({k:'fx-ring',x:c0.prop.x,y:y-6,w:30,life:.3,z:52,blend:'lighter',tint:COL.gold,mix:.6,sy:.5,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});});
      }else if(card==='amp_up'){
        const q=spotIn(i,side,40,35);c0.fix={sx:q.x,sy:q.y+35*.4};
      }
      /* under Reduce Motion the prop stands where it lands until the Trick does (THE STILL RESULT; retire) */
      if(rm&&c0.prop&&!c0.prop.dead&&!c0.prop.hold)c0.prop.life=Math.max(c0.prop.life||.5,left+Math.min(0,c0.prop.age)+1.6);
      return left+.6;
    });
  }
  /* ---------- THE OLD THEME'S TRICKS ----------
     The owner, 2026-11-25 (a player: "I can't see the tricks at all"; canvas 61ofHekAMMi5Mg8aysuGYs): "For tricks, go
     with the old theme. A real spotlight on the stages, etc. Our tricks were nice in the old theme ... Just use the new
     reactions and states (frozen, startled, etc)", and "Let's go with 'A. The card pops out' for tricks everywhere and
     show its level on the card as well"; then (15:44 UTC) Amp Up's speaker at the stage's end, Blizzard inside the
     stage's rounded floor and the target ring at the performer's rest middle; built at 16:03 UTC.
     Each Trick is drawn by the game's own Trick engine (rivals-route-fx.js TrickFx, today's board's: o.trickFx hands it
     over once the effects module is here), over the park's geometry in the engine's units (a stage 118 wide): its aim,
     its impact and its after-pictures, and its card popping out with its level. The park keeps its reactions and
     states: the flinch and the cut stub, the ice block, the startled clip, the Encore, the moves and the Crowd Pop's
     number (with no star plaque behind it, as on the old theme). The engine draws no card tile of its own here (S.park).
     What the engine lays under the bodies (Amp Up's field and bars, the Water Balloon's and the Big Splash's puddles,
     the Encore's glow, the Magnet's trail) is drawn on a canvas of its own under the park's figures (pfx-u, laid just
     under pk-fig); what it draws over them is a status of this canvas (z 43.5). Each draws only inside the box of the
     stages its Trick touches and clears only that box the next frame (the Spotlight's dimming and the Grand Parade, which
     reach the whole board, clear it whole); the engine's picture of a Trick is built again only when what it reads
     moves (the board measured, a new pass, a hold or a field learnt), never on every frame; its lights are pictures made
     once (TrickFx glow). The engine decides at the cast: a Trick cast while the engine is missing or under Reduce Motion
     plays the park's own pictures to its end (parkCastTrick, parkResolveTrick), and under Reduce Motion the card stands
     still at the caster's end of the stage until the Trick lands. */
  const trickOf=typeof o.trickFx==='function'?o.trickFx:null,cardArtOf=typeof o.cardArt==='function'?o.cardArt:null,levelTextOf=typeof o.levelText==='function'?o.levelText:null;
  /* the Tricks whose engine draws under the bodies (rivals-route-fx.js: their draw answers 'under') */
  const CT=new Map(),CT_UNDER=new Set(['water_balloon','big_splash','shove','encore_flowers','amp_up','magnet_beam']),CARDIMG=new Map();
  /* how far past the stages it touches a Trick may draw, in the engine's units (its dial, its prop's flight, its sparks;
     the splashes' droplets and the snowball's chunks bounce furthest: measured on the harness's board at most 135, 135
     and 115 units past their stage, 2026-11-25) */
  const CT_MARGIN=48,CT_REACH=Object.freeze({water_balloon:150,big_splash:150,snowball_toss:130});
  let CTE=null,cteAskT=-1e9,mSeq=0,ctFrame=[];
  function ctEngine(){
    if(CTE)return CTE;if(!trickOf||T-cteAskT<1)return null;cteAskT=T;
    let e=null;try{e=trickOf();}catch(_){e=null;}
    if(e&&typeof e.build==='function'&&typeof e.has==='function'&&e.TI>e.TA){CTE=e;
      /* (THE EFFECTS ON THE GPU SURFACE: the engine's pictures are made through the Surface from here on) */
      if(GPU_CANVAS&&typeof e.canvases==='function')try{e.canvases(GPU_CANVAS);}catch(_){}
      for(const k of TRICKS)ctCard(k);}
    return CTE;
  }
  const classicOn=()=>!rm&&!!ctEngine();
  /* each Trick card's picture, fetched as soon as the engine is here (the card pops out with it) */
  function ctCard(card){
    if(CARDIMG.has(card))return CARDIMG.get(card);let im=null;
    try{const url=cardArtOf&&cardArtOf(card),Img=win.Image||globalThis.Image;if(url&&typeof Img==='function'){im=new Img();im.decoding='async';pictureSource(im,url);}}catch(_){im=null;}
    CARDIMG.set(card,im);return im;
  }
  const ctSc=()=>{const b=stageBox(0)||stageBox(1)||stageBox(2);return b&&b.w>0?b.w/118:1;};
  /* Where a Trick aims at a performer: its middle at rest in its own tile (the park view's restOf), never the box of the
     frame it is dancing (owner, 15:44 UTC: "Aim target should not move with the performance! Always show the target
     circle in the middle of the performer"); a tile that draws no figure, its middle. A place taken before a move keeps
     the rest it had then (ctGeo).
     It rides the performer (THE AIM RIDES THE PERFORMER, rivals-route-park.js restOf; owner, 2026-12-08: "aim targets
     need to move and resize with the performer in real time"): its rest where the board draws it this frame, held small
     where it stood while a neighbour bows, then sliding and growing to its new tile, never that tile before it gets
     there. A body read where it stood after the board has seated it on another stage (stoodAt: the snapshot of its move
     came first) is given the last rest read of it on that stage, within the last two seconds (restSeen), so the glove
     still strikes the middle of the performer and not of its picture's box. */
  const restSeen=new Map();
  function ctRest(g){
    if(!g)return null;if(g.rest)return g.rest;
    const uid=String(g.uid),q=pv('restOf',uid);
    if(q&&q.s>0&&(q.stage==null||q.stage===g.i)){const r={cx:q.cx,cy:q.cy,s:q.s};restSeen.delete(uid);restSeen.set(uid,{i:g.i,r,t:T});if(restSeen.size>96)restSeen.delete(restSeen.keys().next().value);return r;}
    const w=restSeen.get(uid);if(w&&w.i===g.i&&T-w.t<2)return w.r;
    const e=pv('tileNow',uid)||G&&G.by&&G.by[uid];if(e&&e.stage===g.i)return {cx:e.x+e.w/2,cy:e.y+e.h/2,s:Math.min(e.w,e.h)*.8};
    return {cx:g.cx,cy:g.cy,s:g.s};
  }
  const ctGeo=g=>g?Object.assign({},g,{rest:ctRest(g)}):null;
  /* Where a target's rings stand (2026-12-03; owner, of a rival Trick's reticle on the Balloon Vendor: "Wrong target
     positioning"): on the performer itself, where the Trick's own dial stands (ctRest: its feet's line and the middle of
     its rig's height), never the middle of its picture's box, which a prop held out to one side widens (the vendor's
     balloons carried his reticle half his width to the right, over the stage's rail). Sized by the performer too (the
     smaller of its box and its rig's height), and the ring under its feet kept inside its stage. */
  function aimOn(g){
    const q=ctRest(g),s=Math.max(8,Math.min(g.s,q&&q.s>0?q.s:g.s)),st=stageBox(g.i);
    let x=q?q.cx:g.cx,ring=s*1.25;
    if(st){ring=Math.min(ring,Math.max(8,st.w-16));x=clamp(x,st.x+8+ring/2,st.x+st.w-8-ring/2);}
    return {x,y:q?q.cy:g.cy,s,ring};
  }
  /* how long a Freeze or a Startle the Trick dealt holds, and how long its field stands, once the board says (as the
     engine's scene on today's board reads them) */
  function ctHold(inst){
    if(inst.hold>0||inst.hitT==null)return;
    const f=inst.id==='startle_horn'?'startledUntil':(inst.id==='snowball_toss'||inst.id==='freeze_pop'||inst.id==='blizzard')?'frozenUntil':'';if(!f)return;
    let h=0;for(const u of (inst.aimUid?[inst.aimUid]:[...(inst.victims||[])])){const r=acts.get(String(u));if(r&&r[f]>lastClock)h=Math.max(h,(r[f]-lastClock)/1000);}
    if(h>0)inst.hold=h+(T-inst.hitT);
  }
  /* A Freeze holds a body, and the body can leave while it is held: the Show Time clock keeps running under a Freeze
     (the spec's Freeze row), so a body with less Show Time left than the hold bows out frozen, and the engine takes it
     off the board and never thaws it. The picture must not go on holding the place it stood (owner, 2026-11-03: "After 3
     sec the card disappears but the freeze animation continues. Then the ice explodes when there's no card in the
     lane"): the moment the last body the Trick took is off the board is kept (on the effects' clock), and the scene
     hands it to the effect as seconds after the impact (bodiesGone), which ends its hold there (TrickFx). A body already
     gone at the impact still has the impact drawn where it stood, and nothing after it. (Today's board kept this in
     Match.trickFxBodiesGone until D-217 retired it; the park board had handed the effect none.) */
  function ctBodiesGone(inst){
    if(inst.bodiesGoneT!=null||inst.hitT==null)return;
    const bodies=inst.aimUid?[String(inst.aimUid)]:[...(inst.victims||[])].map(String);
    if(!bodies.length||bodies.some(u=>acts.has(u)))return;
    inst.bodiesGoneT=Math.max(T,inst.hitT);
  }
  function ctZone(inst){
    if(inst.id!=='amp_up'&&inst.id!=='stink_cloud')return;if(inst.zone>0||inst.hitT==null)return;
    const z=(lastM&&lastM.zones||[]).find(z=>z.stageIdx===inst.stage&&z.owner===inst.caster&&z.cardId===inst.id);
    if(z){inst.zone=Math.max(.5,(Number(z.until)-lastClock)/1000+(T-inst.hitT));if(z.ampRate>0)inst.rateText='+'+(Math.round(z.ampRate*10)/10)+'/s';if(z.cutRate>0)inst.tickText='\u2212'+(z.cutRate/1000)+'s';}
  }
  /* A stage's Hype box on the Crowd line and, in a rookie's first games, the who-is-ahead chip under it (rivals.css
     .pk-hype and .st-chip; the chip's room counts whether it shows or not, as the board keeps it), in board px: {top,
     foot}. The props a Trick stands by the line (the popcorn bucket, the horn, the magnet) keep clear of it (the
     engine's byLine): on 2026-11-30's live matches the bucket and its dial stood on the meter's numbers. Measured once a
     board measure, and again when a chip comes or goes (a box not made yet is looked for again). */
  const ctHubs=new Map();
  function ctHub(i){
    const box=root.querySelector?root.querySelector('#st'+i+'-box'):null;if(!box)return null;
    const chip=box.querySelector(':scope > .st-chip'),key=gVer+'|'+!!chip,was=ctHubs.get(i);
    if(was&&was.key===key)return was.r;
    let r=null;const hb=rectIn(box.querySelector('.pk-hype'));
    if(hb){r={top:hb.y,foot:hb.y+hb.h};const c=chip&&rectIn(chip);if(c){r.top=Math.min(r.top,c.y);r.foot=Math.max(r.foot,c.y+c.h);}}
    if(r)ctHubs.set(i,{key,r});return r;
  }
  /* What the engine sees of the park board (TrickFx's scene), in its units. A stage's corner (r) is the stage's own, its
     floor's 22 px and the 10 px the floor stands in from its box at the stage's scale, as the park view clips a whole
     stage (clipStage): the Grand Parade's gold ring round each open stage had corners of 22 on the stage's box and stood
     out past its rim at every corner (THE STAGE'S FLOOR, EDGE TO EDGE, 2026-12-09). */
  function ctScene(inst){
    const sc=ctSc(),D=v=>v/sc,open=new Set(openStages());
    const st=[0,1,2].map(i=>{const b=stageBox(i);if(!b)return null;const hr=halfOf(i,'rival'),hy=halfOf(i,'you'),Hh=h=>({x:D(h.x),y:D(h.y),w:D(h.w),h:D(h.h)}),hub=ctHub(i),fl=floorOf(i);
      return {x:D(b.x),y:D(b.y),w:D(b.w),h:D(b.h),mid:D(hr.y+hr.h),r:D(fl?fl.r+Math.max(0,fl.x-b.x):22),open:open.has(i),half:{rival:Hh(hr),you:Hh(hy)},hub:hub?{top:D(hub.top),foot:D(hub.foot)}:null,
        pill:{you:{x:D(b.x+b.w/2)-8,y:D(hy.y),w:16,h:14},rival:{x:D(b.x+b.w/2)-8,y:D(hr.y+hr.h)-14,w:16,h:14}}};});
    const tileOf=g=>{if(!g)return null;const q=ctRest(g);return {uid:String(g.uid),uids:[String(g.uid)],side:g.side,stage:g.i,cx:D(q.cx),cy:D(q.cy),size:D(Math.min(q.s*.9,46)),tile:null,url:''};};
    const tiles=[];for(const r of acts.values()){const e=tileOf(geoOf(r.uid));if(e)tiles.push(e);}
    const by={};for(const e of tiles)by[e.uid]=e;
    const cas=inst.caster,vic=inst.id==='encore_flowers'||inst.id==='amp_up'?cas:other(cas),set=inst.victims;
    const lv=inst.level||0;let lt='';if(lv>0){try{lt=levelTextOf?String(levelTextOf(lv)||''):'';}catch(_){lt='';}}
    const S={park:true,caster:cas,victims:vic,dir:vic==='rival'?-1:1,col:cas==='you'?'#7CC8FF':'#FF9DB8',stage:inst.stage,st,W:D(W),H:D(H),
      hold:inst.hold||0,zone:inst.zone||0,rateText:inst.rateText||'',tickText:inst.tickText||'',aim:null,from:null,dest:null,bodiesGone:inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):null,
      level:lv,levelText:lt,cardImg:ctCard(inst.id)};
    /* (the engine's 'mid' pass, where this board has the canvas for it: THE SPEAKER UNDER THE MARKS, ctMid) */
    if(inst.id==='amp_up'&&midCtx())S.midLayer=true;
    S.victimActs=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s)&&(!set||a.uids.some(u=>set.has(u))));
    S.liveVictims=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s));
    S.casterActs=s=>tiles.filter(a=>a.side===cas&&(s==null||a.stage===s));
    S.halfRect=(i,side)=>{const s=st[i];return s?s.half[side]:{x:0,y:0,w:0,h:0};};
    /* a half the engine paints (Blizzard's whiteout, Amp Up's field) stays inside the stage's rounded floor (owner,
       15:44 UTC: "Fix border corner radius for Blizzard") and fills it up to the rail (THE STAGE'S FLOOR, EDGE TO EDGE,
       2026-12-09): it is clipped to the floor of its half and laid over that floor (floorRect, the half's floor, where
       the engine's halfRect is the half's whole box, the rail's band included), Blizzard's drift on that floor's foot;
       what plays over a whole stage (clipBox: a Startle Horn's blast) is clipped to the stage's whole floor */
    const floorClip=(c,i)=>{if(floorPath(c,i,D))c.clip();};
    S.floorFoot=i=>{const k=floorOf(i),s0=st[i];if(!k)return s0?s0.y+s0.h:0;return D(k.y+k.h);};
    S.floorRect=(i,side)=>{const f=floorOf(i,side);return f?{x:D(f.x),y:D(f.y),w:D(f.w),h:D(f.h)}:S.halfRect(i,side);};
    S.clipHalf=(c,i,side)=>{floorClip(c,i);const h=S.halfRect(i,side);c.beginPath();c.rect(h.x,h.y,h.w,h.h);c.clip();};
    S.clipBox=(c,i)=>{const s=st[i];if(!s)return;if(floorPath(c,i,D)){c.clip();return;}CTE.rr(c,s.x,s.y,s.w,s.h,s.r);c.clip();};
    S.launch=(i,o)=>{const s=st[i]||st.find(Boolean);return s?[s.x+s.w/2+(o||0),cas==='you'?s.y+s.h-40:s.y+40]:[0,0];};
    S.art=()=>null;
    const spot=(i,size)=>{const s=st[i];if(!s)return null;const h=s.half[vic];return {uid:'',uids:[],side:vic,stage:i,cx:h.x+h.w/2,cy:h.y+h.h/2,size:size||30,tile:null};};
    const m=lastM||{};
    /* Shove and Magnet Beam point where the engine will send the body, read as today's board reads them
       (Match.trickFxScene), and fly it from where it stood at the cast or the aim */
    if(inst.id==='shove'){
      if(inst.hitT!=null){S.from=tileOf(inst.from)||by[inst.aimUid]||null;S.aim=inst.toStage!=null?spot(inst.toStage,S.from&&S.from.size):(by[inst.aimUid]||S.from);S.dest=S.aim;
        /* a body its own Cut knocked out is still punched towards the stage the aim pointed at, and flies nowhere (S.ko):
           its exit launches it that way (knockedOut, exit; the glove had swung round to punch across its stage) */
        if(inst.toStage==null&&inst.koTo!=null&&S.aim&&inst.koTo!==S.aim.stage){S.dest=spot(inst.koTo,S.aim.size)||S.aim;S.ko=true;}}
      else{S.aim=by[inst.aimUid]||inst.lastAim||null;
        /* a Huge body is never moved: the glove aims across its stage, as it will punch (Match.trickFxScene) */
        if(S.aim){const act=(m.acts||[]).find(a=>String(a.uid)===String(inst.aimUid)),here=act?act.stageIdx:S.aim.stage;if(act)inst.huge=!!act.huge;
          const to=inst.huge?null:shoveTo(here,act?act.owner:vic);
          S.dest=to!=null?spot(to,S.aim.size)||S.aim:S.aim;inst.sendTo=to;}}
    }else if(inst.id==='magnet_beam'){
      if(inst.hitT!=null){S.from=tileOf(inst.from);S.aim=S.from;S.dest=spot(inst.stage,S.from&&S.from.size);}
      else{const num=u=>Number(u)||0;
        const pick=(m.acts||[]).filter(a=>a.owner===vic&&a.stageIdx!==inst.stage&&open.has(a.stageIdx)&&!a.huge&&!a.dying&&a.type==='performer')
          .sort((a,b)=>(Number(b.rankRate)||0)-(Number(a.rankRate)||0)||(Number(b.showMs)||0)-(Number(a.showMs)||0)||num(a.uid)-num(b.uid))[0];
        S.aim=pick?by[String(pick.uid)]||null:null;if(S.aim)S.dest=spot(inst.stage,S.aim.size)||S.aim;
        if(pick){const g=geoOf(pick.uid);if(g&&g.i!==inst.stage)inst.aimGeo=ctGeo(g);}}
    }else if(inst.aimUid)S.aim=by[inst.aimUid]||inst.lastAim||null;
    if(S.aim&&inst.aimUid&&by[inst.aimUid])inst.lastAim=by[inst.aimUid];
    return S;
  }
  /* the box (board px) a Trick draws in: the stages it touches and its reach round them; null for the whole board */
  function ctRect(inst,S){
    if(inst.id==='spotlight_flick'||inst.id==='grand_parade')return null;
    const set=new Set([inst.stage]);for(const q of [S&&S.aim,S&&S.from,S&&S.dest])if(q&&q.stage!=null)set.add(q.stage);if(inst.toStage!=null)set.add(inst.toStage);
    let r=null;for(const i of set){const b=stageBox(i);if(!b)continue;r=r?[Math.min(r[0],b.x),Math.min(r[1],b.y),Math.max(r[2],b.x+b.w),Math.max(r[3],b.y+b.h)]:[b.x,b.y,b.x+b.w,b.y+b.h];}
    const m=(CT_REACH[inst.id]||CT_MARGIN)*ctSc();
    return r?[r[0]-m,r[1]-m,r[2]+m,r[3]+m]:null;
  }
  /* Where the bodies on their way to new tiles stand this frame (THE AIM RIDES THE PERFORMER): each one's rest
     (ctRest) to the pixel, read once a frame and only while a Trick plays; empty while none slides. A body waiting for
     its slide under a hold reads the same rest every frame, so only a slide itself builds a Trick's picture again, a
     frame at a time (its 0.42 s), and once more where it lands. */
  let ctSlideFrame=-1,ctSlideSig='';
  function ctSlides(){
    if(ctSlideFrame===frames)return ctSlideSig;ctSlideFrame=frames;
    let s='';
    for(const r of acts.values()){const uid=String(r.uid);if(!pv('sliding',uid))continue;const g=geoOf(uid),q=g&&ctRest(g);if(q)s+=uid+':'+Math.round(q.cx)+','+Math.round(q.cy)+','+Math.round(q.s)+';';}
    return ctSlideSig=s;
  }
  /* the engine's picture of a Trick, built again only when what it reads has moved: the board measured, a new pass, a
     hold or a field learnt, and a body sliding to its new tile (ctSlides: the aim, the dial and the glove ride it) */
  function ctBuild(inst){
    ctHold(inst);ctZone(inst);ctBodiesGone(inst);
    const sig=(inst.hitT==null?'a':'h')+'|'+gVer+'|'+mSeq+'|'+(inst.hold||0)+'|'+(inst.zone||0)+'|'+(inst.toStage==null?'':inst.toStage)+'|'+(inst.bodiesGoneT==null?'':'g')+'|'+ctSlides();
    if(inst.sig===sig)return inst.F;
    inst.sig=sig;let F=null,S=null;
    try{S=ctScene(inst);F=CTE.build(inst.id,S);}catch(error){report(error);F=null;}
    /* (where its dial and its glove stand, in board px, for the suites: the body it strikes, else the one it aims at) */
    {const q=S&&(S.from||S.aim),sc=ctSc();inst.aimAt=q?{uid:q.uid||null,x:q.cx*sc,y:q.cy*sc,s:q.size*sc}:null;}
    /* (which way the glove punches, for the suites: 1 rightwards, -1 leftwards, 0 across its stage) */
    if(inst.id==='shove'&&S&&S.dest){const o=S.from||S.aim;inst.punch=o?(Math.hypot(S.dest.cx-o.cx,S.dest.cy-o.cy)>4?Math.sign(S.dest.cx-o.cx)||1:0):null;inst.ko=!!S.ko;}
    inst.F=F||null;inst.rect=F?ctRect(inst,S):null;inst.urect=F?ctUnderRect(inst):null;
    return inst.F;
  }
  /* the box of what a Trick lays under the bodies: Amp Up's field is its caster's half of the stage (the engine clips it
     there, S.clipHalf) and is painted on every frame of the zone's life, so only that half is cleared and drawn
     (2026-11-25, the speed check on the test Xiaomi: the stage and its reach, about 1.1 million device pixels, had been
     cleared and painted on every frame); any other Trick its whole box */
  function ctUnderRect(inst){
    if(inst.id==='amp_up'){const h=halfOf(inst.stage,inst.caster);if(h&&h.w>0&&h.h>0)return [h.x-1,h.y-1,h.x+h.w+1,h.y+h.h+1];}
    return inst.rect;
  }
  /* the Tricks the engine draws this frame, each at its time t (TA the card arriving, TI the landing) */
  function ctLive(){
    if(!CT.size)return [];
    if(!CTE||rm){CT.clear();return [];}
    const out=[];
    for(const inst of [...CT.values()]){
      const c0=inst.c0;
      if(inst.hitT==null&&c0&&!c0.pendingNow&&c0.goneT!==undefined&&T-c0.goneT>.7){CT.delete(inst.key);continue;}
      /* (a Trick that touches only shut stages ends there: THE CURTAIN OVER ITS STAGE) */
      if(ctShut(inst)){CT.delete(inst.key);stats.curtained++;continue;}
      const t=inst.hitT==null?Math.min(CTE.TI-1e-4,Math.max(CTE.TA,CTE.TI-Math.max(0,inst.landT-T))):CTE.TI+(T-inst.hitT);
      const F=ctBuild(inst);
      if(!F){if(inst.hitT!=null&&T-inst.hitT>4)CT.delete(inst.key);continue;}
      if(t>F.dur){CT.delete(inst.key);continue;}
      /* (its park look from the landing on, where the board has them: THE TRICK LOOKS) */
      if(inst.look===undefined)inst.look=tlOn()&&!!TLK[inst.id];
      inst.t=t;out.push(inst);
    }
    return out;
  }
  function ctPaint(c,inst,layer){
    const F=inst.F;if(!F||!F.draw)return;
    /* (past its landing a Trick with a park look draws nothing here: THE TRICK LOOKS. Its numbers are the document's
       chips; Amp Up's floating rate is not drawn, as on the park board no side shows a Hype per second (D-212) and the
       effects print no text (D-209, D-213)) */
    if(inst.look&&inst.t>=CTE.TI)return;
    c.save();
    const r=layer==='under'&&inst.urect!==undefined?inst.urect:inst.rect;if(r){c.beginPath();c.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);c.clip();}
    const sc=ctSc();c.scale(sc,sc);
    try{F.draw(c,inst.t,layer);}catch(error){report(error);}
    c.restore();
  }
  /* the cast: the engine's aim and the card from the moment it is seen to its due instant */
  function ctCast(c0){
    const left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.classic=true;c0.castT=T;c0.landT=T+left;
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)c0.fromGeo=ctGeo(g);}
    CT.set(c0.key,{key:c0.key,id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,landT:c0.landT,hitT:null,c0});
    return effect('cast:'+c0.cardId,c0.key,()=>left+.6);
  }
  function castTrick(c0){return classicOn()?ctCast(c0):parkCastTrick(c0);}
  function resolveTrick(card,side,i,G0,c0){
    if(rm){const was=snap;snap=true;try{return parkResolveTrick(card,side,i,G0,c0);}finally{snap=was;}}
    return (c0?c0.classic&&!rm&&!!CTE:classicOn())?ctResolve(card,side,i,G0,c0):parkResolveTrick(card,side,i,G0,c0);
  }
  /* a cast's prop at its resolution: gone (the hit takes its place), or under Reduce Motion faded out over a quarter of
     a second (THE STILL RESULT) */
  function retire(p){if(!p||p.dead)return;if(rm&&p.age>=0&&p.uFix!==undefined)p.life=Math.min(p.life,p.age+.25);else kill(p);}
  /* A Trick's body where it stands as the Trick lands (stoodAt), its rest with it (ctGeo); the place read earlier (was:
     at its cast, or the Magnet's aim) where the body is not read on the stage it stood on then, or not at all */
  function standsAt(uid,was){
    const g=uid==null?null:stoodAt(uid);
    return g&&(!was||g.i===was.i)?ctGeo(g):was||ctGeo(g);
  }
  /* the landing: the engine's impact and after-picture from now (its victims, its moved body, its field) */
  function ctLand(card,side,i,c0,cutsOf,moved,encored){
    let inst=c0?CT.get(c0.key):null;
    if(!inst){inst={key:'r:'+card+':'+side+':'+T.toFixed(3),id:card,caster:side,stage:i,aimUid:c0&&c0.aimUid||null,level:c0&&c0.level||0,landT:T,c0:null};CT.set(inst.key,inst);}
    inst.hitT=T;inst.sig='';
    const vic=card==='encore_flowers'||card==='amp_up'?side:other(side);
    inst.victims=new Set(cutsOf.map(e=>String(e.uid)).concat(encored.map(e=>String(e.uid))));
    const unit=['spotlight_flick','water_balloon','shove','snowball_toss','freeze_pop','encore_flowers','big_splash'].includes(card);
    if(unit&&!inst.aimUid&&inst.victims.size)inst.aimUid=[...inst.victims][0];
    if(!unit&&card!=='magnet_beam'&&!inst.victims.size){const parade=card==='grand_parade';for(const r of acts.values())if(r.side===vic&&(parade||r.stageIdx===i))inst.victims.add(String(r.uid));}
    /* where the glove strikes and the beam takes: the body where it stands as it lands (stoodAt: where the board draws it,
       held small beside a neighbour's bow or on its way to its new tile; THE AIM RIDES THE PERFORMER, owner, 2026-12-08:
       the glove had struck where it stood at the cast, in the tile its half would give it, and punched empty space); the
       place read at the cast or the aim only where the body is no longer read on that stage */
    if(card==='shove'){const mv=moved.find(e=>String(e.uid)===String(inst.aimUid));inst.from=standsAt(inst.aimUid,c0&&c0.fromGeo);if(mv)inst.toStage=Number(mv.stageIdx);}
    if(card==='magnet_beam'){const mv=moved[0];if(mv){inst.aimUid=String(mv.uid);inst.from=standsAt(mv.uid,inst.aimGeo&&String(inst.aimGeo.uid)===String(mv.uid)?inst.aimGeo:null);inst.toStage=Number(mv.stageIdx);}}
    /* a field cast again on its stage replaces the one standing there */
    if(card==='amp_up'||card==='stink_cloud')for(const [k,q] of CT)if(q!==inst&&q.id===card&&q.stage===i&&q.caster===side&&q.hitT!=null)CT.delete(k);
    return inst;
  }
  /* The park's reactions and states for a Trick the engine draws: the flinch and the cut stub, the freeze and the startle
     (the match's own states, timed to the engine's picture), the Encore, the moves, and the Crowd Pop's number alone */
  function ctResolve(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const ci=ctLand(card,side,i,c0,cutsOf,moved,encored);
    if(c0)c0.done=true;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0,plaque:false});};
    const hx=halfOf(i,vSide),st=stageBox(i),sc=ctSc();
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{delay:.04}));payoff(g.cx,g.cy+22,.3);return 2.4;}
      case 'water_balloon':{const g=target;if(!g)break;
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.2);return 2.6;}
      case 'startle_horn':{
        const mid=st?(st.mid||st.y+st.h/2):H/2,mx=st?st.x+st.w/2:W/2,my=mid+(vSide==='rival'?18:-18)*sc;
        const dl=g=>Math.max(0,(Math.hypot(g.cx-mx,g.cy-my)-12*sc)/(480*sc));
        for(const e of G0.filter(e=>e.type==='act_startled')){const r=acts.get(String(e.uid)),g=r&&geoOf(r.uid);if(g)r.startleDelay=dl(g);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:dl(v.g)+.05}));payoff(hx.cx,hx.cy,.2);return 2.8;}
      case 'shove':{const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid)),huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        /* (it flies from where it stands as the glove strikes, as the glove strikes it there: ctLand's from) */
        const fg=ci.from&&String(ci.from.uid)===String(g.uid)?ci.from:g;
        /* its own Cut knocked it out: punched towards the stage the aim pointed at, and launched that way (knockedOut) */
        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge;
        if(ko){const k=knockedOut(g,ci);ci.koTo=k.to;ci.way=k.w;}else ci.way=punchWay(g,mv?Number(mv.stageIdx):null);
        /* the body it moves tears its Cut's ticket where the glove strikes it and flinches nowhere: its figure is the one
           the Move flies (a flinch drew a second figure where it stood, and its ticket, read off where it stood, tore
           there 0.66 s later, over the act that had slid into its place); so does a body it knocks out, whose figure its
           exit launches (a flinch stood a second figure there as it flew), a Huge one punched across its stage included */
        victims.forEach(v=>{if((mv||died)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(fg.cx,fg.head-6,fg.side,{delay:.04});}else cut(v.g,v.amount,{delay:.04});});
        if(mv)move(fg,mv.stageIdx,g.side,{delay:.04,dur:.58});
        else if(huge&&!died)at(.04,()=>{drawn(g,'flinch');add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});});
        payoff(g.cx,g.cy+26,.3);return 2.6;}
      case 'snowball_toss':case 'freeze_pop':{const g=target;if(!g)break;flagFreeze(card==='freeze_pop');victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.3);return 2.4;}
      case 'popcorn_blast':{const up=vSide==='rival';victims.forEach((v,n)=>cut(v.g,v.amount,{delay:(up?.3:.55)+n*.03}));payoff(hx.cx,hx.cy,.35);return 3.2;}
      case 'encore_flowers':{const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;hop(g,4);encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});payoff(g.cx,g.head-8,.3);return 2.4;}
      case 'amp_up':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp'),life=z?Math.max(1,(z.until-lastClock)/1000):6;
        const yours=performers(i,side);for(let t=.5;t<Math.min(life,24);t+=1)at(t,()=>{if(!zones.size)return;yours.forEach(q=>hop(q,2,0,260));});
        const h=halfOf(i,side);payoff(h.cx,h.cy,.2);return life+.8;}
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);return Math.min(life,16)+.4;}
      case 'magnet_beam':{
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(g){const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});if(mv){const fg=ci&&ci.from&&String(ci.from.uid)===String(mv.uid)?ci.from:g;move(fg,mv.stageIdx,g.side,{arc:20,dur:.42,spin:0});}}
        const h=halfOf(i,side);payoff(h.cx,h.cy,.5);return 3.2;}
      case 'big_splash':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{big:true,delay:.2}));payoff(g.cx,g.cy+30,.3);return 2.6;}
      case 'blizzard':{
        const delays={};for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=.25+Math.max(0,g.cx-hx.x)/(400*sc);}
        flagFreeze(false,delays);victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||.25)+.05}));payoff(hx.cx,hx.cy+40,.4);return 3.6;}
      case 'grand_parade':{
        /* each stage's stubs and stars are a moment of their own, each with the whole per-effect budget, so the last
           stage gets its full share (one budget for the three left the third stage short) */
        const order=openStages().slice().sort((a,b)=>a-b);
        order.forEach((k,n)=>at(.2+n*.25,()=>effect('trick:grand_parade:'+k,'parade:'+k+':'+T.toFixed(3),()=>{
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q)cut(q,e.amount,{delay:m*.05});});
          const n2=popAt(k),s=stageBox(k);if(n2>0&&s)stars(k,side,s.x+s.w/2,(s.mid||s.y+s.h/2)+(side==='you'?40:-40),n2,{delay:.1});return 2;})));
        return order.length*.25+2.4;}
    }
    const g=target||(victims[0]&&victims[0].g);
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }
  /* ---- THE TRICK LOOKS (owner, 14 Dec 2026 07:55 UTC, thread "Redesign trick effects for the park": "Our tricks' visual
     cues and effects were designed when we had the old theme (card board instead of park theme and using canvas rendering
     engine). Let's rethink them all now that we have the park theme and the new rendering engine ... Our graphics should
     be exceptional and eye catching. Something that players are not used to seeing in games and captivates them ...").
     On a board whose GPU Surface has them on (GpuSurface.trickOn: the build's TRICK_LOOKS, the lab's and the suites'
     __PARK_TRICK_LOOKS__; never under Reduce Motion, which keeps today's still result, D-162), a Trick plays today's
     engine up to its landing (its card popping out with its level, its aim and its prop on the way: the cues players
     know) and its park look from the landing on, drawn by the stage itself (rivals-route-gpu.js, THE TRICK LOOKS): each
     frame this module tells the Surface a list, in the board's CSS px, of fields (light, rings, water, fog, frost, beams,
     arcs, a dance floor ...: a formula at the pixel, no picture) and of bursts of particles (each written once, moved by
     the GPU: drops, kernels that bounce on the floor and the glass, petals, confetti, fireworks ...), and draws the
     performers it acts on again (the park view's drawFigure) on look canvases (pfx-l-<look>, laid just over pk-fig; the
     reflection's just under it), which the stage draws through the look's own program: ice, snow, water, gold light,
     a camera flash, a stink's shimmer, a crackle, a reflection, each on the performer's own outline and pose. The park's
     reactions (the flinch, the cut ticket, the freeze, the startle, the Encore, the moves), the numbers and the Crowd Pop
     stay as they are. Today's engine draws every Trick where the looks are off, on today's canvases and under Reduce
     Motion. Times: u, seconds since the landing (negative before it); end, the same Trick's end on today's engine. */
  let tlOk=null,tlLast=false,TLQ=[],TLF=[],tlCarryAt=-1;
  /* THE LOOK RIDES A CARRIED BODY: a body the effects carry this frame (figDraw: a hop, a flinch, a flight) is drawn by
     them and not by the board, so its look is drawn where they draw it (their drawing's transform, moved from the
     effects canvas's own box to the whole grid), never at its tile; a body they carry through a clip of its own
     (clipped) has none */
  const TL_CARRY=new Map();
  function tlCarried(c,uid,O,clipped){
    if(!tlOk&&!abilities.length)return;
    if(tlCarryAt!==frames){TL_CARRY.clear();tlCarryAt=frames;}
    let m=null;try{m=c.getTransform();}catch(_){m=null;}
    TL_CARRY.set(String(uid),clipped||!m?null:{m:[m.a,m.b,m.c,m.d,m.e+BX,m.f+BY],O:{x:O.x,y:O.y,scale:O.scale,rot:0,alpha:O.alpha,k:O.k,act:O.act}});
  }
  const TLL=new Map();
  const tlOn=()=>{if(tlOk===null)tlOk=!!surf&&surf.trickOn===true&&typeof surf.trickLooks==='function'&&onScene('under');return tlOk&&!rm;};
  /* (the look canvases' own colour: the gold's light, the ice's cracks in its first number, written at each frame) */
  const TL_TINT=Object.freeze({gold:[1,.8,.38],ghost:[.6,.8,1],ice:[0,1,0],frost:[0,1,0]});
  const rampU=(u,a,b)=>clamp((u-a)/((b-a)||1e-6),0,1);
  const envU=(u,a,b,c,d)=>rampU(u,a,b)*(1-rampU(u,c,d));
  const c01=c=>colOf(c).map(v=>v/255);
  const WATER=[.62,.86,1],ICE=[.78,.94,1],GOLD=[1,.82,.4],VIOLET=[.72,.5,1],CYAN=[.45,.9,1],PINK=[1,.42,.85],WARM=[1,.93,.78];
  function tlSeed(inst){if(inst.tlSeed==null){let h=0;const s=String(inst.key);for(let k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))|0;inst.tlSeed=((h>>>0)%997)/997;}return inst.tlSeed;}
  /* the list's pieces: a field ({k:'q'}), a burst of particles ({k:'b'}, started once by its id), a performer drawn again
     on a look canvas */
  const tq=o=>{o.k='q';TLQ.push(o);};
  const tb=(inst,name,p,x,y,o,extra)=>{TLQ.push(Object.assign({k:'b',id:inst.key+'|'+name,p,x,y,o:o||null},extra||null));};
  const tf=(look,uid,a,extra)=>{if(uid!=null&&a>.004)TLF.push(Object.assign({look,uid:String(uid),a:Math.min(1,a)},extra||null));};
  const tGlow=(x,y,rx,ry,c,a,o)=>{if(a>.003)tq(Object.assign({x,y,w:rx,h:ry,m:'glow',c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tRing=(x,y,r,w,c,a,chroma,o)=>{if(!(a>.003))return;const R=r+w*3+2;tq(Object.assign({x,y,w:R,h:R,m:'ring',p:[r/R,w/R,chroma?1:0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tShock=(x,y,r,w,a,o)=>{if(!(a>.003))return;const R=r+w*2+2;tq(Object.assign({x,y,w:R,h:R,m:'shock',p:[r/R,w/R,a,0],c:[1,1,1,1],b:'add'},o||null));};
  /* a field laid over a box {x, y, w, h, r} (board px); a box that is part of a stage's floor (ft, fb: the floor's top and
     bottom) is round only at the floor's own ends, its cut at the Crowd line square (owner, 14 Dec 2026 10:50 UTC: "in
     the middle of the stage, it should have no corner radius, only top and bottom") */
  const tClip=b=>b&&b.ft!=null?[Math.max(0,b.y-b.ft),Math.max(0,b.fb-(b.y+b.h))]:null;
  const tBox=(b,m,p,c,o)=>{if(b&&b.w>0&&b.h>0)tq(Object.assign({x:b.x+b.w/2,y:b.y+b.h/2,w:b.w/2,h:b.h/2,m,p,c,cl:tClip(b)},o||null));};
  /* a beam from (x0, y0) (its narrow end) to (x1, y1), r wide there */
  const tBeam=(x0,y0,x1,y1,r,top,a,dust,c,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:r,h:L/2,rot:Math.atan2(-dx,dy),m:'beam',p:[top,a,dust,0],c:[c[0],c[1],c[2],1],b:'add'},o||null));};
  /* a streak along (x0, y0) -> (x1, y1) */
  const tStreak=(x0,y0,x1,y1,h,c,a,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(4,L/2+h),h,rot:Math.atan2(dy,dx),m:'streak',p:[2.4,1.2/Math.max(1,L/40),0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tWalls=i=>{const f=floorOf(i)||stageBox(i);return f?[f.x+3,f.x+f.w-3]:null;};
  const tHalf=(i,side)=>{const f=floorOf(i,side),k=floorOf(i);if(f&&k)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(k.r||0,k.w/2,k.h/2)),ft:k.y,fb:k.y+k.h};
    const h=halfOf(i,side),st=stageBox(i);return st?{x:h.x,y:h.y,w:h.w,h:h.h,r:12,ft:st.y,fb:st.y+st.h}:{x:h.x,y:h.y,w:h.w,h:h.h,r:12};};
  const tStage=i=>{const f=floorOf(i);if(f)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(f.r||0,f.w/2,f.h/2))};const s=stageBox(i);return s?{x:s.x,y:s.y,w:s.w,h:s.h,r:16}:null;};
  /* the body a Trick strikes, where it stands */
  const tTarget=inst=>{const g=inst.aimUid!=null?geoOf(inst.aimUid):null;return g||inst.from||null;};
  const tFeetX=g=>g.fx!=null?g.fx:g.cx;
  /* the victims a Trick took that stand on stage i (all of its stage's on the victims' side where it named none) */
  function tVictims(inst,i,side){
    const out=[];
    for(const r of acts.values()){if(r.stageIdx!==i||r.side!==side||r.type==='attraction')continue;if(inst.victims&&inst.victims.size&&!inst.victims.has(String(r.uid)))continue;const g=geoOf(r.uid);if(g)out.push(g);}
    return out;
  }
  /* the body a move carries this frame (move: its flying particle), where it is drawn */
  function tFlying(uid){
    for(const p of parts)if(!p.dead&&p.flying&&p.draw&&p.draw._uid===String(uid)&&p.age>=0)return p;
    return null;
  }
  const TLK={
    /* WATER BALLOON: it bursts on the head in a crown of drops that fall and bounce on the stage's floor, the body
       soaked (water running down it, its sheen), dripping, and standing in a rippling puddle that mirrors it */
    water_balloon(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),feet=g.feet,hx=g.cx,hy=g.head+g.s*.12,s=g.s,sd=tlSeed(inst);
      tb(inst,'crown','drops',hx,hy,{floor:feet+2,walls,rest:[.25,.35]});
      tb(inst,'spray','drops',hx,hy,{n:[18,24],speed:[60,170],size:[1.1,2],floor:feet+2,walls});
      tb(inst,'mist','mist',hx,hy,{n:[4,6],radius:s*.2,size:[5,9],alpha:.22});
      for(let n=0;n<4;n++)tb(inst,'drip'+n,'drops',hx+(n%2?-1:1)*s*(.16+.05*n),g.cy+s*.1,{n:[3,4],angle:PI/2,spread:.3,speed:[10,40],gravity:[520,620],size:[1.2,1.9],life:[.35,.5],floor:feet+2,walls},{delay:.55+n*.45});
      const k=rampU(u,0,.45);
      tRing(hx,hy,s*.18+s*1.05*EZ.out(k),3.2*(1-k)+.8,WATER,.85*(1-rampU(u,.12,.45)),true);
      tGlow(hx,hy,s*.9,s*.9,WATER,.24*(1-rampU(u,0,.3)));
      const pd=envU(u,.06,.3,end-1.2,end-.2);
      tq({x:tFeetX(g),y:feet+1,w:s*.78,h:s*.2,m:'puddle',p:[pd,0,0,0],c:[.42,.72,1,1],t:u,s:sd,under:true});
      tf('wet',g.uid,envU(u,0,.12,end-1.1,end-.2));
      tf('reflect',g.uid,.6*pd,{flip:feet,reach:s*.32,wide:s*.66});
    },
    /* BIG SPLASH: a wave floods the struck half of the tube, light from its water dancing on the floor, bubbles rising,
       the bodies in it soaked; it drains away */
    big_splash(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const i=g.i,hf=tHalf(i,g.side),walls=tWalls(i),s=g.s,sd=tlSeed(inst),hx=g.cx,hy=g.head+s*.1;
      tb(inst,'crown','drops',hx,hy,{n:[64,76],speed:[140,380],size:[1.8,3.4],floor:g.feet+2,walls,rest:[.22,.32]});
      tb(inst,'crown2','drops',hx,hy,{n:[30,40],speed:[60,170],spread:Math.PI,floor:g.feet+2,walls},{delay:.06});
      tb(inst,'mist','mist',hx,hy,{n:[8,10],radius:s*.35,size:[8,14],alpha:.3});
      const k=rampU(u,0,.5);
      tRing(hx,hy,s*.25+s*1.6*EZ.out(k),4*(1-k)+1,WATER,.9*(1-rampU(u,.15,.5)),true);
      tGlow(hx,hy,s*1.4,s*1.4,WATER,.32*(1-rampU(u,0,.35)));
      const lvl=.66*EZ.out(rampU(u,.05,.45))*(1-EZ.io(rampU(u,end-1.25,end-.25)));
      if(lvl>.004){
        tBox(hf,'water',[lvl,hf.r,6.5*(1-rampU(u,0,1.7))+1.4,.95],[1,1,1,1],{t:u,s:sd});
        const wh=hf.h*lvl;tBox(Object.assign({},hf,{y:hf.y+hf.h-wh,h:wh}),'caustic',[.6,hf.r,42,0],[.7,.95,1,1],{b:'add',under:true,t:u,s:sd});
        for(let n=0;n<5;n++)tb(inst,'bub'+n,'bubbles',hf.x+hf.w*(.2+.15*n),hf.y+hf.h-6,{box:[hf.w*.12,4],n:[4,6]},{delay:.35+n*.3});
      }
      for(const v of tVictims(inst,i,g.side))tf('wet',v.uid,(String(v.uid)===String(g.uid)?1:.7)*envU(u,.05,.25,end-.9,end-.15));
    },
    /* SNOWBALL TOSS: it bursts in a puff of snow, the body frosted over from where it struck and the floor frosted round
       its feet; at the thaw the snow flakes off */
    snowball_toss(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,th=inst.hold>0?inst.hold:Math.max(.6,end-.9),hx=g.cx,hy=g.cy-s*.18,sd=tlSeed(inst);
      tb(inst,'burst','snow',hx,hy,{floor:g.feet+2,walls,rest:[.18,.28]});
      tb(inst,'powder','powder',hx,hy,{radius:s*.18,alpha:.4});
      tb(inst,'sparkle','sparkles',hx,hy,{n:[10,14],colors:[0xffffff,0xd8f0ff]});
      const k=rampU(u,0,.4);
      tRing(hx,hy,s*.2+s*.9*EZ.out(k),3*(1-k)+.8,ICE,.8*(1-rampU(u,.1,.4)),false);
      tGlow(hx,hy,s*.8,s*.8,ICE,.28*(1-rampU(u,0,.3)));
      tq({x:tFeetX(g),y:g.feet+1,w:s*.72,h:s*.2,m:'frostfloor',p:[EZ.out(rampU(u,0,.45)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tf('snow',g.uid,EZ.out(rampU(u,0,.3))*(1-rampU(u,th,th+.35)));
      if(u>=th){tb(inst,'flakeoff','snow',g.cx,g.cy-s*.1,{n:[16,20],speed:[30,110],spread:1.3,size:[1.6,2.8],floor:g.feet+2,walls,box:[s*.5,s*.6]});
        tb(inst,'thawpuff','powder',g.cx,g.cy,{n:[6,8],radius:s*.2,alpha:.4});}
    },
    /* FREEZE POP: frost races out across the floor from its feet, the body sealed in clear ice (frost climbing it, a
       glint sweeping across, a cold block round it breathing vapour); before the thaw it cracks, then it shatters */
    freeze_pop(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,sd=tlSeed(inst),gone=inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):Infinity;
      const th=Math.min(gone,inst.hold>0?inst.hold:Math.max(.6,end-.9)),cx=g.cx,cy=g.feet-s*.5;
      tq({x:tFeetX(g),y:g.feet+1,w:s*1.3,h:s*.38,m:'frostfloor',p:[EZ.out(rampU(u,0,.35)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tb(inst,'powder','powder',cx,g.feet-s*.15,{n:[8,10],radius:s*.3,alpha:.35});
      tb(inst,'glints','sparkles',cx,cy,{n:[12,16],radius:s*.4,colors:[0xffffff,0xcff1ff]});
      tb(inst,'strike','shards',cx,cy,{n:[12,16],speed:[180,380],floor:g.feet+2,walls,rest:[.15,.25]});
      tRing(cx,cy,s*.3+s*1.1*EZ.out(rampU(u,0,.4)),5*(1-rampU(u,0,.4))+1.2,ICE,(1-rampU(u,.15,.45)),true);
      tRing(cx,cy,s*.2+s*.7*EZ.out(rampU(u,.06,.4)),3*(1-rampU(u,.06,.4))+.8,[1,1,1],.8*(1-rampU(u,.15,.4)),false);
      tGlow(cx,cy,s*1.1,s*1.1,[.85,.95,1],.55*(1-rampU(u,0,.3)));
      const on=EZ.out(rampU(u,0,.45))*(1-rampU(u,th,th+.12)),blk=rampU(u,.12,.5)*(1-rampU(u,th,th+.08));
      tf('ice',g.uid,on,{crack:rampU(u,th-.75,th-.05)});
      if(blk>.004){
        const bw=s*.44,bh=s*.58;
        tq({x:cx,y:cy,w:bw,h:bh,m:'frostglass',p:[.34,8,1-blk,0],c:[1,1,1,1],s:sd});
        tq({x:cx,y:cy,w:bw+9,h:bh+9,q:[bw,bh,0,0],m:'neon',p:[.5*blk*(.85+.15*Math.sin(u*3)),8,3.5,0],c:[ICE[0],ICE[1],ICE[2],1],b:'add'});
      }
      {const n=Math.floor((u-.5)/1.4);if(n>=0&&.5+n*1.4<th-.4)tb(inst,'vapour'+n,'steam',cx+(n%2?-1:1)*s*.18,cy-s*.5,{n:[4,6],colors:[0xeaf8ff],alpha:.28});}
      if(u>=th&&gone>=th){
        tb(inst,'shatter','shards',cx,cy,{box:[s*.7,s*.95],floor:g.feet+2,walls,rest:[.2,.3]});
        tb(inst,'shatter2','sparkles',cx,cy,{n:[16,20],radius:s*.4,speed:[60,200]});
        tb(inst,'thawpuff','powder',cx,cy,{n:[8,10],radius:s*.3,alpha:.45});
        const k=rampU(u,th,th+.4);tRing(cx,cy,s*.35+s*1.2*EZ.out(k),3*(1-k)+.8,[1,1,1],.9*(1-k),true);tGlow(cx,cy,s*1.1,s*1.1,ICE,.5*(1-k));
      }
    },
    /* BLIZZARD: the stage's glass frosts over from its edges, a storm fills the struck half (driven snow, a white
       squall that thins to a haze), each body there frosting over as the storm reaches it, frost round its feet */
    blizzard(inst,u,end){
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),fl=tStage(i),walls=tWalls(i),sd=tlSeed(inst),sc=ctSc();
      if(!fl||u<-.3)return;
      const th=inst.hold>0?inst.hold:Math.max(1,end-.9);
      tBox(fl,'frostglass',[.42*EZ.out(rampU(u,-.3,.9)),fl.r,rampU(u,th,th+.8),0],[1,1,1,1],{s:sd});
      if(u<0)return;
      const storm=.72*envU(u,0,.3,1.7,3.2)+.2*envU(u,.3,1,th-.3,th+.6);
      tBox(hf,'fog',[storm,hf.r,EZ.out(rampU(u,0,.5)),0],[.96,.99,1,1],{q:[.6,.72,.88,0],t:u*1.6+sd*10,s:sd});
      {const n=Math.floor(u/.3);if(n<9)tb(inst,'snow'+n,'flakes',hf.x+hf.w/2,hf.y+8,{n:[14,18],box:[hf.w,10],angle:PI/2-.55,spread:.3,speed:[70,170],life:[.9,1.4],walls});}
      tGlow(hf.x+hf.w/2,hf.y+hf.h/2,hf.w*.8,hf.h*.6,ICE,.3*(1-rampU(u,0,.5)));
      for(const v of tVictims(inst,i,vs)){
        const d=.25+Math.max(0,v.cx-hf.x)/(400*sc);
        tf('snow',v.uid,EZ.out(rampU(u,d,d+.4))*(1-rampU(u,th,th+.4)));
        tq({x:tFeetX(v),y:v.feet+1,w:v.s*.7,h:v.s*.2,m:'frostfloor',p:[EZ.out(rampU(u,d,d+.4)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd+v.cx*.01,under:true});
      }
    },
    /* SPOTLIGHT FLICK: the board dims while a spotlight from off frame swings onto the body (its pool on the floor),
       then a camera flash whites it out, a lens streak across the stage, sparks */
    spotlight_flick(inst,u,end){
      const g=tTarget(inst);if(!g)return;
      const st=stageBox(g.i),s=g.s;if(!st)return;
      const pre=EZ.io(rampU(inst.t,CTE.TA+.15,CTE.TI-.05)),dim=.5*pre*(1-rampU(u,.25,1));
      if(dim>.004)tq({x:FL+W/2,y:FT+H/2,w:W/2,h:H/2,m:'dim',p:[g.cx-(FL+W/2),g.cy-(FT+H/2),s*.62,s*.55],c:[0,0,.03,dim]});
      const lx=st.x+st.w*.5+(g.i-1)*st.w*.6,ly=FT-60,ba=pre*(1-rampU(u,.7,1.5));
      tBeam(lx,ly,g.cx,g.feet+s*.12,s*.7,.1,.5*ba,.4,WARM);
      tGlow(tFeetX(g),g.feet+1,s*.62,s*.16,WARM,.55*ba,{under:true});
      if(u<0)return;
      tf('flash',g.uid,1-EZ.out(rampU(u,0,.5)));
      const k=1-rampU(u,0,.5);
      tq({x:g.cx,y:g.cy,w:Math.max(90,st.w*1.5),h:10,m:'streak',p:[3,2,0,0],c:[.86,.95,1,1.1*k],b:'add'});
      tq({x:g.cx,y:g.cy,w:s*.9,h:6,rot:PI/2,m:'streak',p:[3,2.4,0,0],c:[.86,.95,1,.8*k],b:'add'});
      tGlow(g.cx,g.cy,s*2.2,s*2.2,[1,1,1],.85*(1-rampU(u,0,.28)));
      tGlow(FL+W/2,FT+H/2,W/2,H/2,[1,1,1],.22*(1-rampU(u,0,.16)),{p:[.4,0,0,0]});
      tb(inst,'burst','burst',g.cx,g.cy,{n:[34,42]});
      tb(inst,'sparkles','sparkles',g.cx,g.cy,{n:[14,18],radius:s*.4,colors:[0xffffff,0xfff1c4]},{delay:.12});
    },
    /* STARTLE HORN: shockwaves with a split of colour at their edge ring out across the stage, speed lines, the glass
       shivers in its frame, a star pops over each startled head, notes fly */
    startle_horn(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),st=stageBox(i),fl=tStage(i),sc=ctSc();if(!st||!fl)return;
      const mx=st.x+st.w/2,my=(st.mid||st.y+st.h/2)+(vs==='rival'?18:-18)*sc,sd=tlSeed(inst);
      for(let n=0;n<3;n++){const uu=u-n*.13;if(uu<0||uu>.8)continue;const k=uu/.8;tShock(mx,my,st.w*1.35*EZ.out(k),11*(1-k)+2,1-k);}
      tq({x:mx,y:my,w:st.w*.95,h:st.w*.95,m:'speed',p:[.22,.85*(1-rampU(u,0,.4)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tGlow(mx,my,st.w*.7,st.w*.7,[1,.85,.55],.5*(1-rampU(u,0,.4)));
      const sh=Math.abs(Math.sin(u*48))*(1-rampU(u,0,.9));
      if(sh>.01)tq({x:fl.x+fl.w/2+Math.sin(u*71)*1.6*(1-rampU(u,0,.9)),y:fl.y+fl.h/2,w:fl.w/2+10,h:fl.h/2+10,q:[fl.w/2,fl.h/2,0,0],m:'neon',p:[.9*sh,fl.r,5,0],c:[1,.92,.7,1],b:'add'});
      tb(inst,'notes','notes',mx,my,{n:[8,10],spread:1.2,speed:[60,120]});
      for(const v of tVictims(inst,i,vs)){
        const d=Math.max(0,(Math.hypot(v.cx-mx,v.cy-my)-12*sc)/(480*sc)),pop=envU(u-d,0,.08,.32,.55);
        if(pop>.01)tq({x:v.cx+v.s*.18,y:v.head-v.s*.1,w:v.s*.26*EZ.back(rampU(u-d,0,.12)),h:v.s*.26*EZ.back(rampU(u-d,0,.12)),m:'star',p:[4,pop,0,0],c:[1,.95,.55,1],b:'add',s:.3});
      }
    },
    /* SHOVE: a comic impact (a burst star, speed lines, dust), then a streak of speed behind the body all the way to the
       next stage, and a shockwave and dust where it lands */
    shove(inst,u,end){
      if(u<0)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const s=g0.s,sd=tlSeed(inst),pop=EZ.back(rampU(u,0,.12)),fa=1-rampU(u,.22,.4),col=c01(inst.caster==='you'?'you':'rival');
      if(fa>.01){
        tq({x:g0.cx,y:g0.cy,w:s*.78*pop,h:s*.78*pop,m:'star',p:[9,fa,0,0],c:[1,.86,.3,1],s:sd});
        tq({x:g0.cx,y:g0.cy,w:s*.48*pop,h:s*.48*pop,m:'star',p:[9,fa,0,0],c:[1,1,.92,1],s:sd});
      }
      tq({x:g0.cx,y:g0.cy,w:s*1.3,h:s*1.3,m:'speed',p:[.3,.9*(1-rampU(u,0,.35)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tb(inst,'sparks','sparks',g0.cx,g0.cy,{n:[22,28],colors:[0xfff1b0,0xffffff,0xffd34d]});
      tb(inst,'dust','dust',g0.cx,g0.feet,{n:[10,12]});
      /* the flight: where the move draws the body, frame by frame */
      const p=tFlying(inst.aimUid);
      const H0=inst.tlHist||(inst.tlHist=[]);
      if(p){H0.push([p.x,p.y-s*.45,u]);if(H0.length>40)H0.shift();inst.tlFly=true;}
      else if(inst.tlFly&&inst.tlLand==null&&H0.length){inst.tlLand=u;}
      if(H0.length>1&&(p||u-(H0[H0.length-1][2])<.2)){
        const fade=p?1:1-rampU(u-H0[H0.length-1][2],0,.2);
        for(let n=H0.length-1;n>0&&H0[H0.length-1][2]-H0[n-1][2]<.16;n--){const a=H0[n],b=H0[n-1],k=(H0[H0.length-1][2]-b[2])/.16;tStreak(b[0],b[1],a[0],a[1],s*.22*(1-k*.6),col,.7*(1-k)*fade);tStreak(b[0],b[1],a[0],a[1],s*.08,[1,1,1],.6*(1-k)*fade);}
      }
      if(inst.tlLand!=null&&H0.length){const L=H0[H0.length-1],k=rampU(u-inst.tlLand,0,.5);tShock(L[0],L[1]+s*.45,s*.2+s*1.1*EZ.out(k),6*(1-k)+1,.8*(1-k));
        tb(inst,'land','dust',L[0],L[1]+s*.45,{n:[12,14],spread:1.4});}
    },
    /* ENCORE FLOWERS: petals spiral up round the performer and shower down, tumbling in the light, while a shaft of gold
       light falls on it, its body lit gold and pooled in light at its feet */
    encore_flowers(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const s=g.s,a=EZ.out(rampU(u,0,.25))*(1-rampU(u,end-.9,end-.15));
      tf('gold',g.uid,a);
      tBeam(g.cx,g.head-s*.75,g.cx,g.feet+s*.06,s*.6,.32,.55*a,.55,GOLD);
      tGlow(tFeetX(g),g.feet+1,s*.6,s*.16,GOLD,.6*a,{under:true});
      for(let n=0;n<7;n++){const th=n*1.15,y=g.feet-s*.1-n*s*.12;tb(inst,'spiral'+n,'petals',g.cx+Math.cos(th)*s*.45,y,{n:[5,7],angle:-PI/2+Math.cos(th)*.6,spread:.5,speed:[50,120],life:[1.2,1.8]},{delay:n*.1});}
      tb(inst,'shower','petals',g.cx,g.head-s*.4,{n:[26,32],spread:Math.PI,speed:[40,140],gravity:[70,120]},{delay:.6});
      tb(inst,'gold','sparkles',g.cx,g.cy,{n:[16,20],radius:s*.45,colors:[0xffe9a8,0xffd34d,0xffffff]},{delay:.1});
      tRing(g.cx,g.cy,s*.3+s*.9*EZ.out(rampU(u,0,.5)),2.5*(1-rampU(u,0,.5))+.6,GOLD,.7*(1-rampU(u,.1,.5)),false);
    },
    /* POPCORN BLAST: kernels burst out in pops of butter light and steam, fly up the half and rain down, bouncing on the
       floor and off the glass, and settle there before they go */
    popcorn_blast(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i);
      const x0=hf.x+hf.w/2,y0=hf.y+hf.h-10,floor=hf.y+hf.h-4;
      for(let n=0;n<3;n++){const d=n*.13;if(u<d)continue;
        tb(inst,'pop'+n,'kernels',x0+(n-1)*hf.w*.18,y0,{n:[16,20],speed:[380,640],spread:.9,life:[2,2.6],floor,walls,box:[hf.w*.3,6]});
        tb(inst,'steam'+n,'steam',x0+(n-1)*hf.w*.18,y0,{n:[4,5]});
        const k=rampU(u-d,0,.35);tGlow(x0+(n-1)*hf.w*.18,y0-8,hf.w*.45,hf.w*.4,[1,.85,.45],.55*(1-k));
        tRing(x0+(n-1)*hf.w*.18,y0-8,6+hf.w*.4*EZ.out(k),2.5*(1-k)+.6,[1,.9,.55],.7*(1-k),false);}
      tb(inst,'butter','sparks',x0,y0,{n:[18,22],colors:[0xfff0a0,0xffd34d,0xffffff],angle:-PI/2,spread:.9});
    },
    /* AMP UP: the caster's half turns into a dance floor lit to the beat, its glass edge pulsing neon in turn colours,
       an equaliser at its end, notes rising from its acts; its rate shown once over them as today */
    amp_up(inst,u,end){
      if(u<0)return;
      const i=inst.stage,cs=inst.caster,hf=tHalf(i,cs),st=stageBox(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.6),sd=tlSeed(inst);
      const live=rampU(u,0,.35)*(1-rampU(u,Z,Z+.6));if(live<=.003||!st)return;
      const BEAT=.5,ph=(u%BEAT)/BEAT,beat=Math.exp(-ph*6),nb=Math.floor(u/BEAT),col=nb%2?PINK:CYAN;
      tBox(hf,'tiles',[ph,.62*live,Math.max(8,hf.w/8),hf.r],[.4,.75,1,1],{q:[1/BEAT,cs==='you'?1:0,0,0],b:'add',under:true,t:u,s:sd});
      tq({x:hf.x+hf.w/2,y:hf.y+hf.h/2,w:hf.w/2+10,h:hf.h/2+10,q:[hf.w/2,hf.h/2,0,0],m:'neon',p:[(.3+.7*beat)*live,hf.r,4.5,0],c:[col[0],col[1],col[2],1],b:'add',cl:tClip(hf)});
      const ey=cs==='you'?hf.y+hf.h-12:hf.y+12;
      tq({x:hf.x+hf.w/2,y:ey,w:hf.w/2-8,h:10,rot:cs==='you'?0:PI,m:'bars',p:[8,(.35+.65*beat)*live,.85*live,2],c:[1,.35,.8,1],q:[1,.85,.35,0],t:u,s:sd,b:'add'});
      const k=rampU(u,0,.6);tRing(st.x+st.w/2,ey,10+hf.w*1.2*EZ.out(k),8*(1-k)+1,[1,.83,.45],1-k,true);
      const nn=Math.floor((u-.15)/(BEAT*2));
      if(nn>=0&&u<Z)for(const a of performers(i,cs))tb(inst,'note'+a.uid+':'+nn,'notes',a.cx,a.head,{n:[1,2],colors:[0xfff1c8,0xffd46e,0xffb3e6]});
      for(const a of performers(i,cs))tGlow(a.cx,a.feet,a.s*.5,a.s*.13,col,.45*beat*live,{under:true});
    },
    /* STINK CLOUD: a churning green fog rises to fill the struck half, the bodies in it shimmering green, flies
       circling, puffs of stink welling up */
    stink_cloud(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.1),sd=tlSeed(inst);
      const live=rampU(u,0,.6)*(1-rampU(u,Z-.5,Z+.1));if(live<=.003)return;
      /* (thick as it rises, then thinning to a haze the bodies read through for the rest of the zone) */
      tBox(hf,'fog',[live*(.34+.42*(1-rampU(u,1.4,2.8))),hf.r,.05+.95*EZ.out(rampU(u,0,1.3)),0],[.74,.96,.38,1],{q:[.44,.7,.2,0],t:u+sd*10,s:sd});
      /* (the landing: a burst of stink clouds out of the struck half's middle, a green flash) */
      tb(inst,'blast','steam',hf.x+hf.w/2,hf.y+hf.h*.55,{n:[12,16],colors:[0x9be05a,0xc8f27a,0x7cc443],alpha:.55,size:[16,30],speed:[50,150],spread:1.6,box:[hf.w*.3,hf.h*.2],walls});
      tGlow(hf.x+hf.w/2,hf.y+hf.h*.55,hf.w*.75,hf.h*.5,[.62,.95,.3],.5*(1-rampU(u,0,.55)));
      tb(inst,'flies','flies',hf.x+hf.w/2,hf.y+hf.h*.45,{box:[hf.w*.6,hf.h*.5],walls});
      {const n=Math.floor(u-.4);if(n>=0&&u<Z-.5)tb(inst,'puff'+n,'steam',hf.x+hf.w*(.25+.5*((n*.37+sd)%1)),hf.y+hf.h-14,{n:[3,4],colors:[0x9be05a,0xc8f27a],alpha:.4,size:[6,11]});}
      for(const v of tVictims(inst,i,vs))tf('haze',v.uid,.75*live);
    },
    /* MAGNET BEAM: lightning bridges the two stages and lights both, the body dragged along it crackling, field lines
       round the magnet's end, sparks at both */
    magnet_beam(inst,u,end){
      if(u<-.25)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const side=g0.side,hb=halfOf(inst.stage,side),A={x:g0.cx,y:g0.cy},B={x:hb.cx,y:hb.cy},sd=tlSeed(inst);
      const p=u>=0?tFlying(inst.aimUid):null;if(p)A.x=p.x,A.y=p.y-g0.s*.45;
      const a=envU(u,-.25,0,.5,.9),fl=.75+.25*Math.sin(u*90)*Math.sin(u*37);
      if(a>.004){
        const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,rot=Math.atan2(dy,dx);
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:30,rot,m:'arc',p:[13,1.6,22,a*fl],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u,s:sd});
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:24,rot,m:'arc',p:[8,1,31,.8*a*fl],c:[CYAN[0],CYAN[1],CYAN[2],1],b:'add',t:u,s:sd+.5});
        tGlow(A.x,A.y,34,34,VIOLET,.7*a*fl);tGlow(B.x,B.y,40,40,CYAN,.6*a*fl);
        for(const k of new Set([g0.i,inst.stage])){const b=tStage(k);if(b)tGlow(b.x+b.w/2,b.y+b.h/2,b.w*.9,b.h*.45,VIOLET,.16*a*fl,{p:[1.6,0,0,0]});}
        const hs=stageBox(inst.stage);if(hs)tq({x:B.x,y:B.y,w:hs.w*.5,h:hs.w*.5,m:'fieldlines',p:[.75*a,0,0,0],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u});
      }
      if(u>=0){tb(inst,'sparksA','sparks',g0.cx,g0.cy,{n:[20,26],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});}
      if(u>=.46){tb(inst,'sparksB','sparks',B.x,B.y,{n:[18,22],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});const k=rampU(u,.46,.9);tShock(B.x,B.y,g0.s*.2+g0.s*1.2*EZ.out(k),5*(1-k)+1,.7*(1-k));}
      if(u>=.5)tf('jolt',inst.aimUid,.85*(1-rampU(u,.6,1.4)));
    },
    /* GRAND PARADE: a rocket climbs over each open stage in turn and bursts into a firework that lights the stage and the
       bodies under it; confetti blasts up the struck half and tumbles down */
    grand_parade(inst,u,end){
      const vs=other(inst.caster),order=openStages().slice().sort((a,b)=>a-b),cols=[[1,.84,.4],[1,.45,.8],[.45,.85,1]],fws=[0xffd34d,0xff6fb5,0x6fd6ff];
      order.forEach((k,n)=>{
        const st=stageBox(k);if(!st)return;
        const hv=tHalf(k,vs),d=.2+n*.25,P={x:hv.x+hv.w/2,y:hv.y+hv.h*(vs==='rival'?.36:.42)},c=cols[n%3];
        if(u>=d-.58)tb(inst,'rocket'+k,'rockets',P.x,P.y+224,{speed:[560,560],gravity:[400,400],drag:[.45,.45],life:[.58,.58],spread:0});
        if(u<d)return;
        const uu=u-d,kk=rampU(uu,0,.7);
        tb(inst,'fw'+k,'firework',P.x,P.y,{colors:[fws[n%3],0xffffff]});
        tb(inst,'fw2'+k,'sparkles',P.x,P.y,{n:[10,14],radius:st.w*.3,colors:[fws[n%3],0xffffff]},{delay:.25});
        tGlow(P.x,P.y,st.w*1.5,st.w*1.5,c,.55*(1-rampU(uu,0,.6)));
        tRing(P.x,P.y,10+st.w*.75*EZ.out(kk),3*(1-kk)+.8,c,.8*(1-kk),true);
        tb(inst,'confetti'+k,'confetti',hv.x+hv.w/2,hv.y+hv.h-6,{n:[34,42],box:[hv.w*.6,6],walls:tWalls(k)},{delay:.05});
        for(const v of tVictims(inst,k,vs))tf('flash',v.uid,.55*(1-rampU(uu,0,.4)));
      });
    }
  };
  /* Amp Up's rate over its acts, once, as today's engine shows it (the numbers stay) */
  /* a look canvas (pfx-l-<look>): the board's whole grid, a layer of the scene the stage draws through the look */
  function tlLayer(look){
    let L=TLL.get(look);if(L)return L;
    const el=doc.createElement('canvas');el.className='pfx-l pfx-l-'+look;el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
    const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
    if(fig&&fig.parentNode===board)board.insertBefore(el,look==='reflect'?fig:fig.nextSibling);else board.appendChild(el);
    const attrs={layer:'pfx-l-'+look,keep:true,look,lookColor:(TL_TINT[look]||[0,0,0]).slice()};
    if(look==='flight')attrs.look=null;
    let c=null;try{c=surf.context(el,attrs);}catch(_){c=null;}
    L={el,c,attrs,lit:false,box:''};TLL.set(look,L);return L;
  }
  function tlFigures(){
    const by=new Map();
    /* (a frozen body, as the board draws it: its act held, the cool of the ice over it (the look 'frost' for snow)) */
    for(const f of TLF){const r=acts.get(String(f.uid));f.frozen=!!r&&r.frozenUntil>lastClock;const k=f.look==='snow'&&f.frozen?'frost':f.look;
      let l=by.get(k);if(!l)by.set(k,l=[]);l.push(f);}
    for(const [look,L] of TLL)if(!by.has(look)&&L.lit){try{L.c.setTransform(1,0,0,1,0,0);L.c.clearRect(0,0,L.el.width,L.el.height);}catch(_){}L.lit=false;L.el.style.visibility='hidden';}
    for(const [look,list] of by){
      const L=tlLayer(look),c=L&&L.c;if(!c)continue;
      if(L.el.width!==FW||L.el.height!==FH){L.el.width=FW;L.el.height=FH;}
      const css=FL+','+FT+','+W+','+H;if(L.box!==css){L.box=css;L.el.style.left=FL+'px';L.el.style.top=FT+'px';L.el.style.width=W+'px';L.el.style.height=H+'px';}
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,FW,FH);
      if(look==='portrait')L.attrs.lookColor[0]=list[0].age;
      if(look==='ice')L.attrs.lookColor[0]=list.reduce((m,f)=>Math.max(m,f.crack||0),0);
      let drew=false;
      for(const f of list){
        const g=geoOf(f.uid);if(!g)continue;
        const x=g.fx!=null?g.fx:g.cx,y=g.fy!=null?g.fy:g.feet;
        if(tlCarryAt===frames&&TL_CARRY.has(f.uid)){
          const cr=TL_CARRY.get(f.uid);if(!cr||f.flip!=null)continue;
          c.save();c.setTransform(cr.m[0],cr.m[1],cr.m[2],cr.m[3],cr.m[4],cr.m[5]);
          const O=Object.assign({},cr.O,{alpha:clamp(f.a*(cr.O.alpha==null?1:cr.O.alpha),0,1)});
          if(look==='flight')O.bounds=[];
          let ok=false;try{ok=pv('drawFigure',c,f.uid,O)===true;}catch(error){report(error);}
          if(ok&&O.bounds)drewAt(cr.body,O.bounds,O.drawnK);
          c.restore();drew=ok||drew;stats.tlCarried=(stats.tlCarried||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;continue;
        }
        c.save();
        if(f.flip!=null){
          const ft=f.flip,sq=.55;c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(x-f.wide,ft,f.wide*2,f.reach);c.clip();
          c.setTransform(DPR,0,0,-sq*DPR,OX*DPR,(OY+ft*(1+sq))*DPR);
        }else c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);
        let ok=false;try{ok=pv('drawFigure',c,f.uid,f.frozen?{x,y,alpha:clamp(f.a,0,1),act:true}:{x,y,alpha:clamp(f.a,0,1)})===true;}catch(error){report(error);}
        c.restore();drew=ok||drew;stats.tlFigs=(stats.tlFigs||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;
      }
      const on=drew;if(on!==L.lit){L.lit=on;L.el.style.visibility=on?'visible':'hidden';}
    }
  }
  /* THE TRICK LOOKS' STEPS (rivals-route-park.js, THE ADAPTIVE STEPS' 'tk1' and 'tk2'): the step the board's ladder
     holds the looks at (2 every layer, 1 simpler, 0 simplest), told to the stage with each frame's list */
  const tlStep=()=>{try{const s=park&&typeof park.trickStep==='function'?park.trickStep():2;return s===0||s===1?s:2;}catch(_){return 2;}};
  /* this frame's looks: each Trick past its landing that has one, its list told to the Surface (an empty list once, when
     the last ends), its performers drawn again */
  function tlFrame(){
    tlOn();if(!tlOk&&!abilityShown&&!TLL.get('portrait')?.lit&&!TLL.get('flight')?.lit)return;
    TLQ=[];TLF=[];
    if(tlOk&&!rm&&CTE)for(const inst of ctFrame){
      if(!inst.look)continue;const f=TLK[inst.id];if(!f||inst.t==null)continue;
      const end=(inst.F&&inst.F.dur>CTE.TI?inst.F.dur:CTE.TI+2)-CTE.TI;
      try{f(inst,inst.t-CTE.TI,end);}catch(error){report(error);}
    }
    if(TLQ.length||tlLast){
      let ok=false;try{ok=surf.trickLooks(TLQ,tlStep())===true;}catch(_){ok=false;}
      tlLast=TLQ.length>0;stats.tlTold=(stats.tlTold||0)+1;
      /* (a stage that draws none, its device having refused their programs, has them off for this board: each Trick
         playing goes on on today's engine from this frame) */
      if(!ok&&TLQ.length){stats.tlRefused=(stats.tlRefused||0)+1;tlOk=false;tlLast=false;for(const q of CT.values())q.look=false;TLF=[];}
    }
    if(abilityShown){
      for(const c of abilityList)if(c.frame===frames)tf('flight',c.carried,1);
      starFigures();
    }
    try{tlFigures();}catch(error){report(error);}
  }
  /* the canvas under the park's figures that the engine's under-pictures are drawn on (pfx-u): made the first time one
     plays, laid just under pk-fig (over the floors, under the figures, the tiles and everything else), hidden while it
     holds nothing; cleared whole once anything was drawn on it (as the effects canvas is: see clear()) */
  let UV=null,UX=null,uPrev=null,uLit=false,uBox=null,uOver=0,uScene=false;
  function underCtx(){
    if(UX||UV)return UX;
    try{UV=doc.createElement('canvas');UV.className='pfx-u';UV.setAttribute('aria-hidden','true');UV.setAttribute('data-parkfx-under','');
      UV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(fig&&fig.parentNode===board)board.insertBefore(UV,fig);else board.insertBefore(UV,board.firstChild);
      /* (a layer of the board's scene, right over pk-floor, where the park view says so: THE EFFECTS ON THE GPU
         SURFACE. It is cleared whole and sized to what it holds, as below, which is how the scene keeps a layer, D4) */
      uScene=onScene('under');
      UX=uScene?surf.context(UV,{layer:'pfx-u',keep:true}):UV.getContext('2d');}catch(_){UX=null;}
    return UX;
  }
  /* (2026-11-27, the board's speed check round 19 on the Galaxy A50: Tricks played at 15 frames a second, the board's
     lowest) pfx-u is only as large as what is drawn on it: the union of the live under-pictures' boxes, in whole pixels
     of the effects canvas's own grid (all of it for a Trick with no box), laid over that place of the board. It had
     been the size of the whole board for an Amp Up's half of one stage: about 8 times the pixels the phone stored and
     laid over the board on every frame of the field's life. The same pictures in the same places, each drawn at the
     effects canvas's scale shifted by the place's corner. */
  function underBox(boxes){
    let r=null;
    for(const b of boxes){if(b==='whole')return [0,0,FW,FH];
      r=r?[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])]:[b[0],b[1],b[2],b[3]];}
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR));
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  /* (2026-11-28, the board's speed check round 35 on the Galaxy A50: each Trick alone, Big Splash 38 frames a second,
     Water Balloon 40 and Magnet Beam 45 against 56 with none) and only while it holds something: what a Trick lays under
     the bodies this frame, in board px, is the engine's own word for it (TrickFx under(t): the box in its units that all
     it draws there at t stays inside, null while it draws nothing there) inside the Trick's box. The splashes' boxes
     reach 150 units past their stage for their droplets over the figures, so pfx-u had been the whole board for a
     puddle at one performer's feet, and the Magnet's two thirds of it, shown through its whole 3.3 s for a trail that
     shows for 0.7. A Trick that says nothing has its whole box ('whole': no box). */
  function ctUnderAt(inst){
    const F=inst.F,r=inst.urect!==undefined?inst.urect:inst.rect;
    if(typeof F.under!=='function')return r||'whole';
    let b=null;try{b=F.under(inst.t);}catch(error){report(error);return r||'whole';}
    if(!b)return null;
    const sc=ctSc(),pad=2/DPR;let q=[b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad];
    if(r)q=[Math.max(q[0],r[0]),Math.max(q[1],r[1]),Math.min(q[2],r[2]),Math.min(q[3],r[3])];
    return q[2]>q[0]&&q[3]>q[1]?q:null;
  }
  /* THE FLOOR UNDER THE FIGURES (owner, 2026-12-04: "When the cannonball coyote exits, there's black residue left. It's
     okay but make sure it's under other performers and they come and take its space. At the moment another performer
     comes in its position and the black residue is on top of them! Make sure we don't have the same problem for other
     cards as well"). What an effect leaves lying on a stage's floor -- every mark decal() lays: the Cannonball Coyote's
     scorch (its Finale), a Huge act's cracked floor (its landing), the puddles of the park's own Water Balloon and Big
     Splash and of a Slip Away -- had been drawn on the effects canvas, laid over the board at z-index 7, so for up to
     five seconds it covered every figure standing where it lay: the act that laid it, its neighbours, and the next act to
     take that place (the coyote's place is let go once its bow ends, its scorch still dark there for two seconds more),
     their level coins and Show Time bars as well. It is drawn here now, on pfx-u, just under pk-fig, after the engine's
     own under-pictures (it had been drawn over them, as now): every figure, the board's own or one this canvas carries,
     stands on it, and the tiles' coins and bars over it. A piece says so (under: decal); what flies or glows over a stage
     (smoke, dust, sparks, the ice's and a crate's pieces, the bow's gold dust, the pools of light, a Blizzard's sheen,
     the engine's own 'over' pictures) stays on the effects canvas. Each piece is drawn as the effects canvas draws it
     (paint: its keyframes, its spot when it rides one, Reduce Motion's still), boxed by its picture's reach at full size
     (ext, extY: the canvas is not sized again as it grows in). While what it holds of the floor stands still (a mark at
     its steady strength, the larger part of its life) and no Trick draws here, the canvas is not drawn again, but at
     least every FLOOR_REDRAW_MS (a picture lost and decoded again: picturesLost). */
  const FLOOR_REDRAW_MS=500;
  let uSig='',uSigAt=-1e9,uFloor=[],uImg=null;
  /* (mid: the pieces that stand on pfx-m instead, between the figures and their marks: THE SPEAKER UNDER THE MARKS) */
  function floorPieces(mid){
    const out=[];
    for(const p of parts){
      if(p.dead||!p.under||!p.mid!==!mid||p.age<0)continue;
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=Math.min(1,kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1));if(a<=.004)continue;
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u),k=Math.max(1,Math.abs(s*Math.max(sx,sy)))*Math.max(1,fk);
      const ex=(p.ext||(p.w||30)*1.2+20)*k+FX_PAD,ey=(p.extY!==undefined?p.extY:(p.ext||(p.w||30)*1.2+20))*k+FX_PAD;
      out.push({p,u,a,X,Y,S:s*fk,sx,sy,box:[X-ex,Y-ey,X+ex,Y+ey]});
    }
    return out.sort((q,r)=>(q.p.z||0)-(r.p.z||0));
  }
  function floorPaint(c,q,bx,by){
    const p=q.p;
    c.setTransform(DPR,0,0,DPR,(q.X+OX)*DPR-bx,(q.Y+OY)*DPR-by);
    c.globalAlpha=q.a;c.globalCompositeOperation=p.blend||'source-over';
    if(p.rot)c.rotate(p.rot);
    if(q.S!==1||q.sx!==1||q.sy!==1)c.scale(q.S*q.sx,q.S*q.sy);
    try{if(p.draw)p.draw(c,p,q.u);else sprite(c,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(error){report(error);}
  }
  function ctUnder(list){
    const want=[],boxes=[];
    for(const q of list){if(!CT_UNDER.has(q.id)||!q.F||q.look&&q.t>=CTE.TI)continue;const b=ctUnderAt(q);if(b){want.push(q);boxes.push(b);}}
    const floor=floorPieces();uFloor=floor;
    for(const q of floor)boxes.push(q.box);
    if(!want.length&&!floor.length&&!uLit)return;
    const c=underCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;if(!B){want.length=0;floor.length=0;}
    if(B){
      /* While it shows, the canvas keeps its size and only moves where the box still fits in it (sized again it is a new
         canvas for the phone's GPU, and the Magnet's trail moves its box on every frame), unless it holds four times
         the pixels the box needs, or over a quarter more than them for 30 frames running (a splash's puddle ended
         beside an Amp Up's field that goes on). Hidden, it is sized to the box when it shows again. */
      let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
      uOver=uLit&&UV.width*UV.height>1.25*w*h?uOver+1:0;
      if(uLit&&UV.width*UV.height<=4*w*h&&uOver<30){w=Math.min(FW,Math.max(w,UV.width));h=Math.min(FH,Math.max(h,UV.height));x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
      if(UV.width!==w||UV.height!==h){UV.width=w;UV.height=h;uPrev=null;uOver=0;}
      uBox=[x0,y0,x0+w,y0+h];
      const key=uBox.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
      if(UV._pfxBox!==key){UV._pfxBox=key;const kx=W/FW,ky=H/FH,l=FL,tp=FT;
        UV.style.left=(l+x0*kx)+'px';UV.style.top=(tp+y0*ky)+'px';UV.style.width=(w*kx)+'px';UV.style.height=(h*ky)+'px';}
    }
    /* (the floor alone, as it stood at its last drawing: the canvas is left as it is) */
    let sig='';
    if(!want.length&&floor.length&&floor.every(q=>!q.p.draw)){
      sig=uBox.join(',')+'|'+FW+'x'+FH+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2);
      for(const q of floor)sig+='|'+q.p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(q.p.rot||0).toFixed(3);
      if(uPrev&&uLit&&sig===uSig&&uImg===page.img&&frameNow()-uSigAt<FLOOR_REDRAW_MS){stats.floorKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    if(uPrev)c.clearRect(0,0,UV.width,UV.height);
    const bx=uBox?uBox[0]:0,by=uBox?uBox[1]:0;
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-bx,OY*DPR-by);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'under');}
    for(const q of floor)floorPaint(c,q,bx,by);
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    uPrev=want.length||floor.length?boxes:null;uSig=sig;uSigAt=frameNow();uImg=page.img;
    const on=want.length>0||floor.length>0;if(on!==uLit){uLit=on;UV.style.visibility=on?'visible':'hidden';}
  }
  /* THE SPEAKER UNDER THE MARKS (owner, 2026-12-14, of his phone's recordings of the new board: "the speaker should be
     below the performer progress bar, not rendered on top"). An Amp Up's speaker stands at its caster's end of the stage
     for the field's whole life, where the act nearest that end stands too, and it was drawn on the effects canvas, laid
     over the board at z-index 7: over that act's level coin and Show Time bar for as long as the field lived (on today's
     canvases and on the GPU Surface alike, whose upper deck shows pfx-c over the marks). It is drawn here now, on pfx-m:
     a canvas of its own laid right over pk-fig (z-index 1 and after it in the page: over every figure, as before, and
     under the tiles' marks at z-index 2 and everything over them), made the first time a speaker plays, hidden while it
     holds nothing, only as large as what it holds, cleared whole whenever it is drawn, and a layer of the board's scene
     exactly where pk-fig is one (THE CREW LINKS AND THE FIGURES IN THE SCENE: in the stage's lower pass, the marks being
     the page's own over it). What it holds: the engine's 'mid' pictures (TrickFx mid(t), draw's 'mid' pass: Amp Up's
     speaker and its glow; its rings, dial and notes stay on the effects canvas) and the park's own speaker (a piece
     that says mid as well as under: Reduce Motion's, and a board without the engine), each drawn as the effects canvas
     drew it. A piece drawn here by a draw() of its own reads only its place and k0, sx, sy (the signature below). While
     what it holds stands still and no Trick draws here it is not drawn again, as the floor is not (FLOOR_REDRAW_MS).
     A board with no pk-fig canvas has no place between its figures and their marks: midCtx answers null and everything
     is drawn where it was. */
  let MV=null,MX=null,mOff=false,mLit=false,mBox=null,mScene=false,mSig='',mSigAt=-1e9,mImg=null,mHeld=[],mKept=0;
  function midCtx(){
    if(MX||mOff)return MX;
    mOff=true;
    try{const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(!fig||fig.parentNode!==board)return null;
      MV=doc.createElement('canvas');MV.className='pfx-m';MV.setAttribute('aria-hidden','true');MV.setAttribute('data-parkfx-mid','');
      MV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      board.insertBefore(MV,fig.nextSibling);
      /* (pk-fig is a layer of the scene exactly where the effects canvas is one: cScene) */
      mScene=cScene;
      MX=mScene?surf.context(MV,{layer:'pfx-m',keep:true}):MV.getContext('2d');
      mOff=!MX;}catch(_){MX=null;}
    if(!MX&&MV){try{MV.remove();}catch(_){}MV=null;}
    return MX;
  }
  function ctMid(list){
    const want=[],boxes=[];
    for(const q of list){const F=q.F;if(!F||typeof F.mid!=='function')continue;
      let b=null;try{b=F.mid(q.t);}catch(error){report(error);}
      if(!b)continue;
      const sc=ctSc(),pad=2/DPR;want.push(q);boxes.push([b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad]);}
    const held=liveUnder>0?floorPieces(true):[];mHeld=held;
    for(const q of held)boxes.push(q.box);
    if(!want.length&&!held.length&&!mLit)return;
    const c=midCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;
    if(!B){
      if(mLit){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,MV.width,MV.height);mLit=false;MV.style.visibility='hidden';}
      mSig='';mBox=null;return;
    }
    const w=B[2]-B[0],h=B[3]-B[1];
    if(MV.width!==w||MV.height!==h){MV.width=w;MV.height=h;mSig='';}
    mBox=B;
    const key=B.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
    if(MV._pfxBox!==key){MV._pfxBox=key;const kx=W/FW,ky=H/FH;mSig='';
      MV.style.left=(FL+B[0]*kx)+'px';MV.style.top=(FT+B[1]*ky)+'px';MV.style.width=(w*kx)+'px';MV.style.height=(h*ky)+'px';}
    /* (the park's own speaker standing still, as it stood at its last drawing: the canvas is left as it is) */
    let sig='';
    if(!want.length){
      sig=key+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2)+'|'+(rm?1:0);
      for(const q of held){const p=q.p;sig+='|'+p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(p.rot||0).toFixed(3)+','+(+(p.k0===undefined?1:p.k0)).toFixed(3);}
      if(mLit&&sig===mSig&&mImg===page.img&&frameNow()-mSigAt<FLOOR_REDRAW_MS){mKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,MV.width,MV.height);
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-B[0],OY*DPR-B[1]);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'mid');}
    for(const q of held)floorPaint(c,q,B[0],B[1]);
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    mSig=sig;mSigAt=frameNow();mImg=page.img;
    if(!mLit){mLit=true;MV.style.visibility='visible';}
  }
  /* Under Reduce Motion a cast shows its card standing still at the caster's end of its stage until it lands (the
     engine's card, TrickFx.card); the park's own still pictures play the rest */
  /* It comes in over 0.15 s, breathes while its Trick is on its way and fades out over 0.35 s once it has landed (THE
     STILL RESULT: opacity alone; a card that stood stock still and then vanished read as the game sticking) */
  const rmFades=[];
  const rmBreath=c0=>{const t=Math.max(0,T-(c0.castT===undefined?c0.seenT:c0.castT));return Math.min(1,t/.15)*(.8+.2*Math.cos(t*TAU/.9));};
  function rmFade(c0){if(c0&&c0.rmShown&&!c0.rmFaded&&c0.still&&c0.still.S){c0.rmFaded=true;rmFades.push({S:c0.still.S,i:c0.stageIdx,t0:T});}}
  function ctStills(out){
    for(let k=rmFades.length-1;k>=0;k--)if(!rm||T-rmFades[k].t0>=.35)rmFades.splice(k,1);
    if(!rm||!ctEngine()||typeof CTE.card!=='function')return;
    const put=(S,i,k)=>{const b=stageBox(i),m=CT_MARGIN*ctSc();if(!S||!b||!(k>0))return;
      out.push({z:43.5,x:b.x+b.w/2,y:b.y+b.h/2,rect:[b.x-m,b.y-m,b.x+b.w+m,b.y+b.h+m],draw(c){const sc=ctSc();c.scale(sc,sc);c.globalAlpha*=Math.min(1,k);CTE.card(c,S);}});};
    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow){rmFade(c0);continue;}
      if(!c0.still||c0.still.v!==gVer){let S=null;try{S=ctScene({id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,hitT:null});}catch(error){report(error);}c0.still={v:gVer,S};}
      c0.rmShown=true;put(c0.still.S,c0.stageIdx,rmBreath(c0));
    }
    for(const f of rmFades)put(f.S,f.i,1-(T-f.t0)/.35);
  }

  /* the clearest spot of a stage's half for a w x h prop (its centre), preferring the middle of the half (the canvas's
     spotIn since v63: a speaker or a bucket lands clear of the acts) */
  function spotIn(i,side,w,h,near){
    const hh=halfOf(i,side),boxes=[],nx=near?near.x:hh.cx,ny=near?near.y:hh.cy;
    if(G&&G.tiles)for(const t of G.tiles)if(t&&t.stage===i&&t.side===side)boxes.push([t.x+t.w*.1,t.y+t.h*.05,t.x+t.w*.9,t.y+t.h*1.02]);
    let best=null,bc=Infinity;
    for(let x=hh.x+w/2+6;x<=hh.x+hh.w-w/2-6;x+=4)for(let y=hh.y+h/2+10;y<=hh.y+hh.h-h/2-10;y+=6){
      let c=Math.hypot(x-nx,y-ny)*.8;
      for(const b of boxes)c+=Math.max(0,Math.min(b[2],x+w/2)-Math.max(b[0],x-w/2))*Math.max(0,Math.min(b[3],y+h/2)-Math.max(b[1],y-h/2));
      if(c<bc){bc=c;best={x,y};}
    }
    return best||{x:nx,y:ny};
  }
  /* One placement rule for the Crowd Pop's plaque and the document's "+N" chip on it (the canvas's clearSpot, the effects
     review of 2026-11-21: plaques stood on level plates, on the crown coin and the Crowd sign, on the act they belonged
     to; D-210 had moved the per-second +N off the acts for the same reason). It stands in the caster's half, clear of
     every level plate, the crown coin, the Crowd sign, both score signs and the pieces still up there, over as little of
     any act as it can, as near the half's middle as that allows; the box swept by its rise is what must be clear. */
  const PLACED=[];
  function offIn(n){let x=0,y=0;while(n&&n!==board){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}return n===board?[x,y]:null;}
  /* the centre of an act's level plate in board pixels (read once per measured board), else its tile's lower corner.
     Where it is drawn, to the fraction of a pixel, once nothing moves its tile (its spawning pulse is opacity alone): the
     board's whole-pixel offsets add up to 1.4 px off a 15 px plate (2026-11-25 audit, the canvas's LB row on every tile),
     so they stand in, unkept, while a landing still scales the tile. */
  const plates=new WeakMap();
  function plateOf(e){
    let q=plates.get(e);if(q)return q;
    q=[e.x+e.w*.12,e.y+e.h*.9];let keep=true;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');
      if(lv&&lv.offsetWidth){let n=lv,x=0,y=0;while(n&&n!==e.tile){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}if(n===e.tile)q=[e.x+x+lv.offsetWidth/2,e.y+y+lv.offsetHeight/2];
        if(board&&board.getBoundingClientRect&&typeof e.tile.getAnimations==='function'){
          if(e.tile.getAnimations().some(a=>a.id!=='spawnPulse'))keep=false;
          else{const b=board.getBoundingClientRect(),r=lv.getBoundingClientRect();if(r.width>0)q=[r.left-b.left+r.width/2,r.top-b.top+r.height/2];}}}}catch(_){}
    if(keep)plates.set(e,q);return q;
  }
  const plateBoxes=new WeakMap();
  function plateBox(e){
    let b=plateBoxes.get(e);if(b)return b;
    const q=plateOf(e);let w=e.w*.34,h=e.w*.2;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');if(lv&&lv.offsetWidth){w=lv.offsetWidth;h=lv.offsetHeight;}}catch(_){}
    b=[q[0]-w/2-2,q[1]-h/2-2,q[0]+w/2+2,q[1]+h/2+2];plateBoxes.set(e,b);return b;
  }
  function keepOut(i,own){
    const st=stageBox(i),out=[];if(!st)return out;
    if(G&&G.tiles)for(const e of G.tiles){if(!e||e.stage!==i)continue;const b=plateBox(e);out.push([b[0],b[1],b[2],b[3],6]);if(e.uid!==own)out.push([e.x+e.w*.08,e.y+e.h*.05,e.x+e.w*.92,e.y+e.h*.95,1.5]);}
    const c=st.x+st.w/2,m=st.mid||(st.y+st.h/2),k=st.w;
    out.push([c-k*.12,m-k*.12,c+k*.12,m+k*.12,9],[st.x+k*.57,m-k*.09,st.x+k*.96,m+k*.09,9]);
    for(const sd of ['rival','you']){const b=st.sign&&st.sign[sd];if(b&&b.w>0)out.push([b.x-3,b.y-3,b.x+b.w+3,b.y+b.h+3,9]);}
    for(const q of PLACED)if(q.i===i&&q.t1>T)out.push([q.b[0],q.b[1],q.b[2],q.b[3],3]);
    return out;
  }
  function clearSpot(i,x,y,w,h,o){
    o=o||{};const r=o.rect||stageBox(i);if(!r)return {x,y};
    const boxes=keepOut(i,o.own),rise=o.rise||0;
    const cost=(cx,cy)=>{const a0=cx-w/2,a1=cx+w/2,b0=cy-h/2-rise,b1=cy+h/2;let c=Math.hypot(cx-x,cy-y)*.6;
      for(const b of boxes){const ox=Math.min(b[2],a1)-Math.max(b[0],a0);if(ox<=0)continue;const oy=Math.min(b[3],b1)-Math.max(b[1],b0);if(oy>0)c+=ox*oy*b[4];}return c;};
    const xa=r.x+w/2+2,xb=r.x+r.w-w/2-2,ya=r.y+h/2+rise+2,yb=r.y+r.h-h/2-2;
    let bx=xa>xb?r.x+r.w/2:clamp(x,xa,xb),by=ya>yb?r.y+r.h/2:clamp(y,ya,yb),bc=cost(bx,by);
    if(xa<=xb&&ya<=yb)for(let cx=xa;cx<=xb;cx+=3)for(let cy=Math.max(ya,by-160);cy<=Math.min(yb,by+160);cy+=3){const c=cost(cx,cy);if(c<bc){bc=c;bx=cx;by=cy;}}
    PLACED.push({i,b:[bx-w/2,by-h/2-rise,bx+w/2,by+h/2],t1:T+(o.delay||0)+(o.life||1.1)});if(PLACED.length>48)PLACED.shift();
    return {x:bx,y:by};
  }
  /* The document's newest Crowd Pop chip in a stage's half (rivals.js paintPop: a layer over the caster's half, its chip
     centred in it), not yet placed by this view. */
  function popChip(i,side){
    try{const fx=board.querySelector('#st'+i+'-fx');if(!fx)return null;
      const layers=[...fx.querySelectorAll('.pop-hit[data-cut-side="'+side+'"]')].filter(l=>!l.hasAttribute('data-pfx-at'));
      for(let k=layers.length-1;k>=0;k--){const chip=layers[k].querySelector('u,em'),o=offIn(layers[k]);if(chip&&o)return {layer:layers[k],chip,o};}}catch(_){}
    return null;
  }
  function castTarget(c0){
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)return {x:g.cx,y:g.cy};}
    if(c0.cardId==='popcorn_blast')return c0.spot||(c0.spot=spotIn(c0.stageIdx,other(c0.owner),34,34));
    const h=halfOf(c0.stageIdx,c0.cardId==='amp_up'||c0.cardId==='encore_flowers'?c0.owner:other(c0.owner));
    return {x:h.cx,y:c0.cardId==='popcorn_blast'?(c0.owner==='you'?h.y+h.h-30:h.y+30):h.cy};
  }
  /* ---------- the Tricks: the hit, the chain and the payoff, at the resolution ---------- */
  function parkResolveTrick(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0});};
    const hx=halfOf(i,vSide);
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{
        const f=c0&&c0.fix;const g=target;if(!g)break;
        const fx=f?f.fx:g.cx-40,fy=f?f.fy:g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx),len=Math.hypot(g.cx-fx,g.cy-fy)+6;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.9;}
        glow(fx,fy,30,'warm',{life:.2});
        add({k:'fx-ray',x:fx,y:fy,w:len,ax0:0,ay0:.5,rot:ang,life:.7,z:36,blend:'lighter',tint:COL.warm,mix:.3,sy:[[0,.2],[.1,1.4],[1,1.2]],a:[[0,0],[.08,1],[.6,.8],[1,0]],ext:len});
        add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.4,life:.4,z:44,blend:'lighter',rot:R(0,1),s:[[0,.2],[.3,1.1,'out'],[1,.8]],a:[[0,1],[1,0]]});
        glow(g.cx,g.cy,g.e*1.6,'white',{life:.3});
        victims.forEach(v=>cut(v.g,v.amount,{delay:.15}));payoff(g.cx,g.cy+22,.25);
        return 2.2;
      }
      case 'water_balloon':{
        const g=target;if(!g)break;
        impact(g.cx,g.cy,{size:.7,tint:'cyan',dust:0,shake:2});
        add({k:'splash-crown',x:g.cx,y:g.feet+2,w:g.e*1.35,ax0:.5,ay0:.88,life:.5,z:39,sy:[[0,.2],[.4,1.05,'out'],[1,1.1]],a:[[0,1],[.6,1],[1,0]]});
        for(let k=0;k<3;k++)add({k:'balloon-scraps',x:g.cx,y:g.cy,w:12,vx:R(-120,120),vy:R(-160,-60),ay:420,vr:R(-10,10),floor:g.feet+4,bounce:.2,life:1,z:40,a:[[0,1],[.8,1],[1,0]]});
        for(let k=0;k<14;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,7),vx:Math.cos(a)*R(60,170),vy:Math.sin(a)*R(80,200),ay:460,life:R(.6,.9),z:40,floor:g.feet+R(0,10),a:[[0,1],[.8,1],[1,0]],cos:true});}
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        decal(g.i,'puddle',g.cx,g.feet+1,g.s*1.3,4.5);victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.15);
        return 2.6;
      }
      case 'startle_horn':{
        const f=c0&&c0.fix,h=halfOf(i,side),hx=f?f.hx:h.cx,hy=f?f.hy:(side==='you'?h.y+h.h-22:h.y+22),span=Math.max(60,(stageBox(i)||{h:400}).h-60),up=side==='you'?-1:1;
        if(c0&&c0.prop){c0.prop.sx=[[0,1],[.02,.82],[.06,1.1],[.1,1]];c0.prop.life=c0.prop.age+1.2;}
        for(let k=0;k<3;k++)add({k:'fx-ring',x:hx,y:hy,w:40,life:.9,delay:k*.14,z:30,blend:'lighter',tint:COL.yellow,mix:.5,sy:.55,ext:span,big:true,tick(p,dt,u){p.y=hy+up*u*span;p.s=.6+u*1.6;},a:[[0,.9],[1,0]]});
        const startled=G0.filter(e=>e.type==='act_startled').map(e=>acts.get(String(e.uid))).filter(Boolean);
        for(const r of startled){const g=geoOf(r.uid);if(!g)continue;r.startleDelay=clamp(Math.abs(g.cy-hy)/span*.9,0,.9);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:clamp(Math.abs(v.g.cy-hy)/span*.9,0,.9)+.05}));
        payoff(hx,hy+up*40,.15);
        return 2.8;
      }
      case 'shove':{
        const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid));
        const huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        /* The glove punches the way the body goes (punchWay; owner 2026-11-09): from the side away from the stage it is
           pushed to, or, its own Cut having knocked it out, the stage it was being pushed to (knockedOut: its exit launches
           it that way); with nowhere to go, across its stage from the other half. It reaches in from the end of the stage
           behind the body (at least a short spring's length; a long half, at most 64 px). Until 2026-11-30 it always came
           from the farther end of the body's own stage, whichever way the body went: under Reduce Motion your card on the
           right stage, pushed to the middle one, was punched from the left. */
        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge,w=ko?knockedOut(g,null).w:punchWay(g,mv?Number(mv.stageIdx):null);
        const st=stageBox(g.i),hx=g.cx-w.x*g.s*.4,hy=g.cy-w.y*g.s*.4,room=st?(w.x>0?hx-st.x:w.x<0?st.x+st.w-hx:w.y>0?hy-st.y:st.y+st.h-hy)-2:50,reach=clamp(room,30,64);
        const flip=w.x<0,turn=w.x?0:Math.atan2(w.y,0);
        add({x:hx-w.x*reach,y:hy-w.y*reach,life:.95,z:38,a:[[0,1],[.75,1],[1,0]],ext:reach+30,trace:'glove',
          draw(c,p){const t=p.age,k=rm?1:t<.16?EZ.out(t/.16):t<.3?1:1-EZ.elastic(Math.min(1,(t-.3)/.55)),len=Math.max(0,reach*k);
            if(flip)c.scale(-1,1);else if(turn)c.rotate(turn);for(let x=0;x<len-4;x+=12){c.save();c.translate(x+7,0);sprite(c,'prop-spring',14);c.restore();}
            c.save();c.translate(len,0);sprite(c,'prop-glove',24,.1,.52);c.restore();}});
        at(.16,()=>{
          /* (the body it moves tears its ticket and flinches nowhere: its figure is the one the Move flies; nor does a body
             it knocks out, whose figure its exit launches, unless motion is off: there the still result flashes it) */
          impact(g.cx-w.x*g.s*.2,g.cy-w.y*g.s*.2,{size:.9,stop:80,shake:3,dust:0});victims.forEach(v=>{if((mv||died&&!rm)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(g.cx,g.head-6,g.side);}else cut(v.g,v.amount);});
          if(mv)move(g,mv.stageIdx,g.side,{delay:.05});
          else if(huge&&!(died&&!rm)){drawn(g,'flinch');sparkles(g.cx-g.s*.35,g.cy,8,{tint:COL.white,v0:80,v1:160,g:220,dir:PI,spread:.8});add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});}
          payoff(g.cx,g.cy+26,.2);});
        return 2.6;
      }
      case 'snowball_toss':case 'freeze_pop':{
        const g=target;if(!g)break;
        if(card==='snowball_toss'){
          impact(g.cx,g.cy,{size:.7,tint:'ice',dust:0});
          for(let k=0;k<7;k++)add({k:pick(['snow-chunk-1','snow-chunk-2']),x:g.cx,y:g.cy,w:R(7,11),vx:R(-130,130),vy:R(-150,-40),ay:420,vr:R(-8,8),floor:g.feet+3,bounce:.2,life:.9,z:41,a:[[0,1],[.8,1],[1,0]]});
          smoke(g.cx,g.cy,4,{tint:'white',mix:.8,peak:.7,w0:14,w1:22,spread:70,l0:.4,l1:.7,z:41});
          flagFreeze(false);
        }else{
          /* planted beside the act on the side toward the stage's middle, inside the stage (the canvas's effects review
             fix: it had stood half over the marquee rail) */
          const st=stageBox(g.i),sd=st&&g.cx>st.x+st.w/2?-1:1,px=st?clamp(g.cx+sd*g.s*.45,st.x+12,st.x+st.w-12):g.cx+g.s*.45,py=g.feet-2;
          add({k:'prop-ice-pop',x:px,y:py,w:28,ax0:.5,ay0:.85,life:3.6,z:38,rot:.15,sy:[[0,1.2],[.03,.85],[.06,1]],a:[[0,1],[.92,1],[1,0]]});
          shards(Object.assign({},g,{cx:px,cy:py-8,feet:py+4}),'ice',5);
          add({k:'frost-burst',x:px,y:py-6,w:g.e*1.6,life:.45,z:40,blend:'lighter',s:[[0,.3],[1,1.3,'out']],a:[[0,1],[1,0]]});
          flagFreeze(true);
        }
        victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.25);
        return 2.4;
      }
      case 'popcorn_blast':{
        const to=c0?castTarget(c0):{x:hx.cx,y:hx.cy},bx=to.x,by=to.y;
        impact(bx,by+8,{size:.8,fy:by+12,shake:2});
        add({k:'prop-popcorn-bucket',x:bx,y:by,w:34,life:1.6,z:33,sx:[[0,1.2],[.06,.9],[.1,1],[.2,1.08],[.25,.95],[.3,1.08],[.35,1]],tick(p){p.rot=p.age<.5?Math.sin(p.age*40)*.12:0;},a:[[0,1],[.85,1],[1,0]]});
        at(.3,()=>{glow(bx,by-10,40,'warm',{life:.3});
          for(let k=0;k<14;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:bx,y:by-8,w:R(6,9),vx:R(-70,70),vy:R(-280,-180),ay:520,vr:R(-10,10),life:1,z:42,a:[[0,1],[.8,1],[1,0]],cos:true});
          victims.slice(0,12).forEach((v,n)=>{const q=v.g,d=.15+n*.08;throwProp(pick(['popcorn-1','popcorn-2','popcorn-3']),{x:bx,y:by-20},{x:q.cx+R(-6,6),y:q.cy+R(-6,6)},{w:9,arc:60,dur:.35,delay:d,spin:8,trail:'warm',shadow:false});
            at(d+.37,()=>{add({k:'fx-starburst',x:q.cx,y:q.cy,w:22,life:.2,z:41,blend:'lighter',tint:COL.warm,mix:.4,a:[[0,1],[1,0]]});cut(q,v.amount);});});
          payoff(bx,by-16,.1);});
        return 3.2;
      }
      case 'encore_flowers':{
        const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;
        hop(g,4);for(let k=0;k<12;k++){const a=R(0,6.28);add({k:'r6:petal-pink',x:g.cx,y:g.cy,w:R(6,9),vx:Math.cos(a)*R(40,110),vy:Math.sin(a)*R(40,110)-40,ay:120,drag:2,vr:R(-6,6),sway:20,life:1.1,z:41,a:[[0,1],[.8,1],[1,0]],cos:true});}
        encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});
        payoff(g.cx,g.head-8,.3);
        return 2.4;
      }
      case 'amp_up':{
        const f=c0&&c0.fix,h=halfOf(i,side),sx=f?f.sx:h.cx,sy=f?f.sy:h.cy;
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp');
        const life=z?Math.max(1,(z.until-lastClock)/1000):6;
        /* the speaker appears where it lands out of a glow and sparkles, growing with a thud (the canvas since v63; it had
           fallen 120 px from mid-air in the rival half) */
        glow(sx,sy-18,50,'gold',{life:.35,peak:.7});sparkles(sx,sy-18,9,{v0:40,v1:90,g:50,l0:.35,l1:.6});
        /* (it stands between the figures and their marks where the board has the canvas for it: THE SPEAKER UNDER THE
           MARKS, ctMid; else on the effects canvas, as before) */
        add({k:'prop-speaker',x:sx,y:sy,w:40,ax0:.5,ay0:.9,life:life+.5,z:34,must:true,hold:true,...(midCtx()?{under:true,mid:true}:null),tick(p){const t=p.age;p.sy=t>life?Math.max(0,1-(t-life)*2):1;p.k0=t<.3?(t<.12?.2+.95*EZ.out(t/.12):t<.2?1.15-.2*(t-.12)/.08:.95+.05*(t-.2)/.1):1;},rmTick:false,
          draw(c,p){const k=rm?1:p.k0||1;c.scale(k*(p.sx||1),k*(p.sy||1));sprite(c,'prop-speaker',40,.5,.9);}});
        at(.3,()=>{impact(sx,sy-6,{size:.9,fy:sy,shake:3});payoff(sx,sy-30,.1);});
        const yours=performers(i,side);
        for(let t=.5;t<Math.min(life,24);t+=.5)at(t,()=>{if(!zones.size)return;add({k:'fx-ring',x:sx,y:sy-14,w:40,life:.5,z:32,blend:'lighter',tint:COL.gold,mix:.6,sy:.6,s:[[0,.4],[1,1.5,'out']],a:[[0,.8],[1,0]],cos:true});if(Math.round(t*2)%2===0)yours.forEach(q=>hop(q,2,0,260));});
        for(let t=.6;t<Math.min(life,24);t+=.45)add({k:pick(['note-1','note-2']),x:sx+R(-30,30),y:sy-20,w:R(8,11),vy:-30,sway:14,ph:R(0,6),life:1.2,delay:t,z:35,a:[[0,0],[.2,1],[.7,1],[1,0]],cos:true});
        at(life,()=>smoke(sx,sy-4,4,{w0:14,w1:20,l0:.5,l1:.7}));
        return life+.8;
      }
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        /* the canvas since v63: the puffs start inside the stage (they had rolled in from beyond both its edges, over the
           rails) and are lighter */
        for(let k=0;k<6;k++){const x1=hx.x+R(24,hx.w-24),x0=x1+(k%2?10:-10),y=hx.y+R(30,hx.h-30);
          add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:x0,y,w:R(22,32),life,delay:k*.06,z:30,hold:true,a:[[0,0],[.06,.5],[.9,.45],[1,0]],
            tick(p,dt,u){p.x=x0+(x1-x0)*EZ.out(Math.min(1,p.age/1.2))+Math.sin(p.age*1.3+k)*4;p.y=y+Math.cos(p.age*1.1+k)*3;p.rot=Math.sin(p.age+k)*.1;}});}
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);
        return Math.min(life,16)+.4;
      }
      case 'magnet_beam':{
        const f=c0&&c0.fix,h=halfOf(i,side),mx=f?f.mx:h.cx,my=f?f.my:h.cy;
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+2.2;
        if(g){const dist=Math.hypot(g.cx-mx,g.cy-my),ang=Math.atan2(g.cy-my,g.cx-mx);
          add({k:'magnet-beam',x:mx,y:my,w:34,ax0:.5,ay0:.06,life:1.3,z:31,blend:'lighter',rot:ang-PI/2,ext:dist+40,big:true,sy:[[0,.05],[.25,dist/(34*2)/.9,'out'],[.6,dist/(34*2)/.9],[1,.1,'in']],a:[[0,.9],[.85,.9],[1,0]]});
          /* the moved act's stub tears where it lands, the move's own (the canvas's effects review fix: the Cut's ticket had
             hung over the act that slid into the tile it left) */
          at(.35,()=>{const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});
            if(mv)move(g,mv.stageIdx,g.side,{arc:20,dur:.8,spin:3});payoff(mx,my+30,.3);});}
        else payoff(mx,my+30,.3);
        return 3.2;
      }
      case 'big_splash':{
        const g=target;if(!g)break;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.35;c0.prop.a=[[0,1],[1,0]];}
        impact(g.cx,g.cy,{size:1.3,tint:'cyan',shake:4,stop:80,fy:g.feet,dust:0});
        add({k:'splash-crown',x:g.cx,y:g.feet+3,w:g.e*2,ax0:.5,ay0:.88,life:.6,z:40,sy:[[0,.2],[.4,1.1,'out'],[1,1.15]],a:[[0,1],[.6,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'splash-crown',g.e*2,.5,.88))});
        for(let k=0;k<20;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,8),vx:Math.cos(a)*R(80,220),vy:Math.sin(a)*R(100,240),ay:480,life:R(.7,1),z:41,floor:g.feet+R(0,14),a:[[0,1],[.8,1],[1,0]],cos:true});}
        add({k:'prop-life-ring',x:g.cx+6,y:g.cy-10,w:16,vx:R(60,90),vy:-160,ay:500,vr:8,floor:g.feet+2,bounce:.45,life:1.4,z:42,a:[[0,1],[.8,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16))});
        decal(g.i,'puddle',g.cx,g.feet+2,g.s*1.9,5);victims.forEach(v=>cut(v.g,v.amount,{big:true}));payoff(g.cx,g.cy+30,.2);
        return 2.6;
      }
      case 'blizzard':{
        const f=c0&&c0.fix,vx=f?f.vx:hx.cx,vy=f?f.vy:hx.cy;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.6;
        for(let k=0;k<20;k++)add({k:'r6:snowflake',x:hx.x-10,y:hx.y+R(10,hx.h),w:R(5,8),vx:R(160,240),vy:R(10,40),life:R(.6,1),delay:R(0,1.2),z:37,vr:R(-6,6),a:[[0,0],[.1,1],[.9,1],[1,0]],cos:true});
        for(let k=0;k<5;k++)add({k:'fx-streak',x:hx.x-20,y:hx.y+R(20,hx.h-20),w:50,vx:300,life:.5,delay:.1+k*.2,z:36,blend:'lighter',tint:COL.ice,mix:.6,rot:PI,a:[[0,0],[.2,.7],[1,0]],cos:true});
        const delays={};
        for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=Math.hypot(g.cx-vx,g.cy-vy)/160;}
        flagFreeze(false,delays);
        /* a cold sheen on the floor round the vortex (the canvas's effects review fix: three big frost decals had read as
           white thorny bars across the rows); each frozen act has its own frost under its feet */
        add({k:'fx-floor-pool',x:vx,y:vy+20,w:Math.min(120,hx.w*1.2),sy:2.2,life:3,delay:.2,z:-4,blend:'lighter',tint:COL.ice,mix:.7,a:[[0,0],[.15,.4],[.75,.35],[1,0]]});
        victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||0)+.1}));payoff(vx,vy+40,.3);
        return 3.6;
      }
      case 'grand_parade':{
        const open=openStages(),order=open.slice().sort((a,b)=>a-b);
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.4;
        order.forEach((k,n)=>at(n*.35,()=>{
          const cy=crowdAt(k).y,st=stageBox(k);if(!st)return;shake(2);
          for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<st.x+st.w/2,dir=lft?-PI/2+.5:-PI/2-.5;
            add({k:'confetti-cannon',x:fx,y:cy,w:18,life:.9,z:48,sx:lft?1:-1,s:[[0,0],[.15,1.2,'back'],[.25,1],[.85,1],[1,0]]});
            confetti(fx,cy-8,10,{dir,spread:.45,v0:160,v1:260,delay:.1});streamers(fx,cy-8,2,['red','blue','gold'],{dir,delay:.1});}
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q){impact(q.cx,q.cy,{size:.5,dust:0,ring:false});cut(q,e.amount,{delay:m*.05});}});
          const n2=popAt(k);if(n2>0)stars(k,side,st.x+st.w/2,cy+(side==='you'?40:-40),n2,{delay:.1});
          rocket(st.x+st.w/2,st.y+20,st.x+st.w/2+R(-20,20),Math.max(-OY+18,st.y-R(10,40)),{dur:.5,delay:.1,i:k});}));
        return order.length*.35+2.4;
      }
    }
    /* A Trick this view has no beat for, or one whose target it cannot find: the impact, the stubs and the stars. */
    const g=target||(victims[0]&&victims[0].g);
    if(g)impact(g.cx,g.cy,{size:.7,dust:0});
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }

  /* ---------- an attraction's pulse, a spawn, a Finale ---------- */
  function pulse(e,G0){
    const r=acts.get(String(e.uid)),g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||(r&&r.side)||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card),burst=G0.find(x=>x.type==='burst_resolved'&&String(x.uid)===String(e.uid)),mv=G0.find(x=>x.type==='act_moved');
    if(card==='snack_cart'){hop(g,3);smoke(g.cx,g.head,2,{w0:8,w1:12,tint:'white',mix:.5});
      /* the snack is a little striped popcorn bucket that spills kernels on the act it reaches (the canvas's effects review
         fix: one 12 px kernel had read as a yellow speck); the act is the server's (the one with the least Show Time) */
      enc.forEach(x=>{const q=geoOf(x.uid);if(!q)return;const from={x:g.cx,y:g.head+4};sparkles(from.x,from.y,4,{v0:20,v1:50,l0:.25,l1:.4});
        throwProp('prop-popcorn-bucket',from,{x:q.cx,y:q.cy},{w:19,arc:26+Math.abs(q.cx-g.cx)*.2,dur:clamp(Math.hypot(q.cx-from.x,q.cy-from.y)/420,.4,.6),spin:3,shadow:false,a:[[0,0],[.12,1]],onHit:()=>{hop(q,4);encore(q);
          for(let k=0;k<5;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:q.cx,y:q.cy,w:R(6,8),vx:R(-60,60),vy:R(-120,-60),ay:420,vr:R(-8,8),floor:q.feet,bounce:.2,life:.8,z:42,a:[[0,1],[.75,1],[1,0]],cos:true});}});});return 1.8;}
    if(card==='carousel'){add({k:'fx-ground-ring',x:g.cx,y:g.feet,w:40,life:.9,z:1,blend:'lighter',tint:COL.gold,mix:.7,s:[[0,.4],[1,5,'out']],a:[[0,1],[1,0]],ext:200});
      glow(g.cx,g.cy,g.s*2,'gold',{life:.5});enc.forEach(x=>{const q=geoOf(x.uid);if(q)encore(q,{delay:Math.hypot(q.cx-g.cx,q.cy-g.cy)/180});});return 2.2;}
    if(card==='hype_train'){const fx=g.x+g.s*.32,fy=g.y+g.s*.25;
      for(let k=0;k<5;k++)smoke(fx,fy,1,{delay:k*.08,w0:12,w1:18,vy0:-50,vy1:-30,tint:'white',mix:.7,peak:.85,l0:.8,l1:1.1,spread:14,must:true});
      hop(g,3);return crowdPop(i,side,fx,fy-8,Math.floor((burst?burst.amount:12000)/1000),{delay:.2,plaque:false})+.2;}
    /* The tentacle reaches to the act, takes it round the waist and carries it on its tip to its new tile (the act flies
       there as a move), lets go and draws back (the canvas's effects review fix: the act had been dragged into the tank
       or flown apart from the tentacle). The water tentacle is the art agent's painting (round 16, ARM): its coil pops
       up in the tank, the arm reaches from the coil's top along the stroked arm's arch, its tip curling on with the
       bend, follows the act it carries and draws back into the coil, which sinks. Its run is cut into two to four
       segments at full reach (stretched or pressed along its length to fit; the tank's size sets its width), fixed for
       the effect. Until its sheet is decoded (it is asked for when the tank first stands in the match) the three
       stroked lines stand in, for the whole of a pulse. */
    if(card==='kraken_tank'&&mv){const q=stoodAt(mv.uid);if(!q)return 0;const from={x:g.cx,y:g.cy-g.s*.08},grab={x:q.cx,y:q.feet-q.s*.42},tip={x:grab.x,y:grab.y,held:false,end:null,t1:0};
      const c=g.card===card&&abilityCue('pull',g,q);
      if(c){
        move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.81,delay:.69,slide:true,spin:0});
        return c.life;
      }
      const pic=wantArm(),painted=usable(pic),u=clamp(g.s/76,.3,1);let st=1,flip=false;
      if(painted){const K=armCurve({x:from.x,y:from.y-ARM.coil[6]*u},grab),run=Math.max(1,K.len-ARM.tip[6]*u),seg=ARM.seg[6]*u;st=run/(clamp(Math.round(run/seg),2,4)*seg);
        const a=K.at(K.len*.5),b=K.at(K.len);flip=a.tx*b.ty-a.ty*b.tx<0;}
      add({x:0,y:0,life:2.2,z:32,big:true,kraken:tip,draw(c,p){base(c);const t=p.age,back=tip.end?Math.min(1,Math.max(0,(t-tip.t1)/.6)):0;
        let cs=1,ca=1;if(painted&&!rm){if(t<.15){const k=t/.15;cs=.3+.7*EZ.back(k);ca=Math.min(1,k*2.5);}if(back>.6){const k=(back-.6)/.4;cs=1-.7*EZ.in(k);ca=1-k;}}
        const root=painted?{x:from.x,y:from.y-ARM.coil[6]*u*cs}:from;let ex,ey;
        if(rm){ex=grab.x;ey=grab.y;}else if(t<.45){const e=EZ.out(t/.45);ex=root.x+(grab.x-root.x)*e;ey=root.y+(grab.y-root.y)*e;}
        else if(!tip.end){ex=tip.held?tip.x:grab.x;ey=tip.held?tip.y:grab.y;}
        else{const e=EZ.io(back);ex=tip.end.x+(root.x-tip.end.x)*e;ey=tip.end.y+(root.y-tip.end.y)*e;if(e>=1)p.kill=true;}
        tip.x=ex;tip.y=ey;
        if(painted){p.arm=drawArm(c,pic.img,from,{x:ex,y:ey},{u,st,flip,coil:cs,alpha:ca});p.arm.coil=cs;return;}
        const mx=(from.x+ex)/2+30,my=Math.min(from.y,ey)-50;p.arm=null;
        c.lineCap='round';for(const s of [[9,'rgba(20,120,170,.75)'],[6,'rgba(90,210,250,.9)'],[2,'rgba(230,255,255,.9)']]){c.lineWidth=s[0];c.strokeStyle=s[1];c.beginPath();c.moveTo(from.x,from.y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();}}});
      at(.55,()=>{tip.held=true;move(q,mv.stageIdx,q.side,{dur:.7,arc:0,spin:0,onTick:fp=>{tip.x=fp.x;tip.y=fp.y-q.s*.42;},onLand:land=>{tip.end={x:land.cx,y:land.feet-q.s*.42};tip.t1=0;for(const p of parts)if(p.kraken===tip)tip.t1=p.age;}});});return 2.4;}
    if(burst){hop(g,3);return crowdPop(i,side,g.cx,g.head-8,Math.floor(burst.amount/1000),{plaque:false});}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});return .6;
  }
  function finale(e,G0){
    const g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const burst=G0.find(x=>x.type==='burst_resolved'&&x.card===card),amount=Math.floor((burst?burst.amount:0)/1000);
    /* a Finale of +9 Hype or more: its side's other acts on that stage cheer, 60 ms apart */
    if(amount>=9)actsOn(i,side,q=>q.uid!==g.uid).forEach((q,n)=>at(.5+n*.06,()=>drawn(q,'cheer')));
    if(card==='confetti_kid'){glow(g.cx,g.head,50,'white',{life:.25});confetti(g.cx,g.head,30,{v0:180,v1:320,spread:.5});streamers(g.cx,g.head,6,['red','blue','gold']);return crowdPop(i,side,g.cx,g.head-10,amount||9,{delay:.5,plaque:false})+.3;}
    if(card==='cannonball_coyote'){
      at(.42,()=>{impact(g.cx+g.s*.2,g.head,{size:1.1,stop:70,shake:4,dust:0});add({k:'fx-flare',x:g.cx+g.s*.2,y:g.head,w:g.e*1.6,life:.3,z:44,blend:'lighter',a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:g.cx+g.s*.2,y:g.head-4,w:g.s,life:.7,z:40,tint:COL.grey,mix:.6,s:[[0,.3],[1,1.6,'out']],a:[[0,.9],[1,0]]});
        smoke(g.cx+g.s*.2,g.head-4,5,{tint:'grey',mix:.3,spread:70,vy0:-40,vy1:-10,must:true});
        const st=stageBox(i);rocket(g.cx,g.head,g.cx+R(-10,10),Math.max(-OY+18,(st?st.y:40)-20),{dur:.45,i});decal(i,'scorch',g.cx,g.feet,g.s*1.3,5);});
      at(.9,()=>crowdPop(i,side,g.cx,g.head-10,amount||24,{plaque:false}));return 3;}
    if(card==='strongman_otter'){
      at(.32,()=>{impact(g.cx,g.feet-3,{size:1.2,fy:g.feet,shake:4,dust:4});add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.8,life:.6,z:2,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});});
      const mv=G0.find(x=>x.type==='act_moved');if(mv){const q=stoodAt(mv.uid);if(q)at(.6,()=>move(q,mv.stageIdx,q.side));}
      return 2.6;}
    if(card==='phoenix_chick'){
      // A resolved Finale can arrive before the next snapshot. Wait for the actual reborn unit to choose a tile.
      const wings=g.card===card&&abilityOn();
      reborn.push({side,stageIdx:i,g,t:T,wings});
      return wings?abilityLife.fire:rebirth(g,0,true);
    }
    if(card==='ghost_conductor'){
      const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card);
      add({k:'fx-flare',x:g.cx+g.s*.3,y:g.head,w:30,life:.4,z:44,blend:'lighter',a:[[0,1],[1,0]]});
      enc.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<4;k++)add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:10,life:.7,delay:.2+n*.15+k*.05,z:44,flying:true,
        path:u=>[g.cx+(q.cx-g.cx)*u+Math.sin(u*9+k)*6,(1-u)**2*g.head+2*(1-u)*u*(Math.min(g.head,q.head)-40)+u*u*q.head],pe:'io',a:[[0,0],[.1,1],[.9,1],[1,0]]});
        encore(q,{delay:.9+n*.15});});
      return 2.4+enc.length*.15;}
    if(card==='fireworks_tower'){
      const PAL=[[[255,214,90],[255,120,160]],[[110,210,255],[255,214,90]]],st=stageBox(i);
      const cs=G0.filter(x=>x.type==='act_cut'&&x.card===card),hit=cs.map(x=>geoOf(x.uid)).filter(Boolean);
      // A blocked Cut keeps the shield response. Never paint a portrait on a protected or unrelated body.
      if(g.card===card&&hit.length&&hit.length===cs.length&&hit.every(q=>q.i===i&&q.side!==side)
        &&!cs.some(x=>/absorbed=[1-9]/.test(x.detail||''))){
        const c=abilityCue('stars',g);
        if(c){
          c.targets=hit.map(q=>Object.assign(abilityPose({},q,c.unit),{uid:q.uid}));
          hit.forEach((q,n)=>cut(q,cs[n].amount,{delay:.475+.2*n/Math.max(1,hit.length-1)}));
          return c.life;
        }
      }
      /* Its Finale Cuts every act of the other side on this stage, so its rockets burst over the acts it Cuts, in their
         half (a rival's over yours: 2026-11-25, its bursts had gone off over the rival's own acts while its Cuts hit
         yours), big and inside the stage (the canvas's effects review fix: tiny dots and small rings in the thin sky
         band barely read). With nothing of the other side's on the stage it Cuts nothing, and nothing flies into the
         other half: its rockets pop small over the tower itself, in its own half, a rival's in its red (owner,
         2026-11-28: "Opponent's card ends and my stage explodes? Why?"; a rival's tower on a stage where you had no
         act burst its five big fireworks over your empty half). */
      if(!cs.length){const h=halfOf(i,side),pal=side==='rival'?[COL.rival,[255,190,200]]:[[255,214,90],[255,240,200]];
        for(let k=0;k<3;k++)at(.1+k*.16,()=>{smoke(g.cx+(k-1)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
          rocket(g.cx+(k-1)*4,g.head,g.cx+(k-1)*g.s*.32,clamp(g.head-R(10,26),h.y+14,h.y+h.h-14),{dur:.32,pal,i,n:10,trace:'tower-dud'});});
        return 2;}
      const vh=halfOf(i,side==='rival'?'you':'rival');
      for(let k=0;k<5;k++)at(.1+k*.12,()=>{smoke(g.cx+(k-2)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
        /* each act it Cuts takes a burst in turn (the first round right over its head, the next ones beside it); an act
           already gone from the board leaves the burst spread over its half as before */
        const q=hit.length?hit[k%hit.length]:null,far=st?st.w*R(.25,.6):0;
        const x1=q?clamp(q.cx+(k<hit.length?0:R(-.5,.5)*q.s),vh.x+10,vh.x+vh.w-10):(st?st.x+st.w*.18:g.cx-40)+k*((st?st.w:100)*.64)/4;
        const y1=q?clamp(q.head-R(6,26),vh.y+12,vh.y+vh.h-12):st?(side==='rival'?st.y+st.h-far:st.y+far):40;
        rocket(g.cx+(k-2)*4,g.head,x1,y1,{dur:.5,pal:PAL[k%2],i,big:true,trace:'tower'});});
      at(1.1,()=>cs.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<3;k++)add({k:'fx-sparkle-gold',x:q.cx+R(-q.s*.4,q.s*.4),y:q.y-50-R(0,30),w:R(6,9),vy:R(140,200),life:.45,delay:n*.08+k*.03,z:40,blend:'lighter',a:[[0,1],[1,.3]],cos:true});
        cut(q,x.amount,{delay:.4+n*.08});}));
      return 2.8;}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});
    if(amount>0)return crowdPop(i,side,g.cx,g.head-10,amount,{plaque:false});
    return .6;
  }

  /* ---------- THE CELEBRATIONS ----------
     (owner, 2026-12-12 11:13 UTC, on the graphics headroom demo: "I like knockout and win confetti. Include both in this
     wave if there's no performance loss") The GPU Surface draws them at the top of its scene (rivals-route-gpu.js, THE
     CELEBRATIONS), where its switch has them on: 'win' at your Ovation, from its won stage's crown point, and 'ko' where
     your glove knocks out a rival's act, at the strike. Nothing more on today's canvases (no surface, or one with no
     celebrate), under Reduce Motion (decoration, D-162), for the rival's Ovation (D-204: told, not celebrated) or for any
     other exit. The suites read what played (stats().celebrated). */
  function celebrate(kind,x,y){
    const s=o.surface;
    if(rm||!s||typeof s.celebrate!=='function')return false;
    let on=false;try{on=s.celebrate(kind,{x,y})===true;}catch(_){on=false;}
    if(on){stats.celebrated.push({kind,t:+T.toFixed(3),x:+x.toFixed(1),y:+y.toFixed(1)});if(stats.celebrated.length>16)stats.celebrated.shift();}
    return on;
  }
  /* THE OVATION STORM (owner, 15 Dec 2026: "never-seen-before effects on strong phones"; rivals-route-gpu.js, THE
     OVATION STORM): at your Ovation's flare, a column of light out of the won stage's floor, drawn in onto a ring about
     its crown point and thrown out at the curtain's slam, by the GPU Surface (on WebGPU where the phone has it and the
     board holds 30 with it, else the same storm simpler on WebGL). Its light is kept off every performer: the board's
     acts' boxes (each act's figure box where the board gives it), the nearest to the crown first. Nothing on today's
     canvases, under Reduce Motion (decoration, D-162), or for the rival's Ovation (D-204). The suites read what played
     (stats().stormed). */
  function storm(i,c,st){
    const s=o.surface;
    if(rm||!s||typeof s.storm!=='function')return '';
    const keep=[];
    for(const q of acts.values()){
      const g=geoOf(q.uid);
      if(g&&g.w>0&&g.h>0)keep.push({x:g.cx-g.w/2,y:g.feet+2-g.h,w:g.w,h:g.h,d:Math.hypot(g.cx-c.x,g.cy-c.y)});
    }
    keep.sort((a,b)=>a.d-b.d);
    let form='';
    try{form=s.storm({x:c.x,y:c.y,box:{x:st.x,y:st.y,w:st.w,h:st.h},keep:keep.slice(0,16).map(k=>({x:k.x,y:k.y,w:k.w,h:k.h}))})||'';}catch(_){form='';}
    if(form){stats.stormed.push({form,t:+T.toFixed(3),i,keep:Math.min(16,keep.length)});if(stats.stormed.length>8)stats.stormed.shift();}
    return form;
  }
  /* a moment decided ahead of its strike ('ko': its exit starts): the Surface readies it (the knockout's target) */
  function celebrateSoon(kind){
    const s=o.surface;
    if(rm||!s||typeof s.celebrateSoon!=='function')return false;
    try{return s.celebrateSoon(kind)===true;}catch(_){return false;}
  }

  /* ---------- the stage and the match ---------- */
  function ovation(i,side){
    const yours=side==='you',c=crowdAt(i),st=stageBox(i);if(!st)return 0;
    /* the flash lights the stage itself, its whole floor at once (the canvas's effects review fix: it had been a soft
       round blob on the crown line) */
    hitStop(80);
    add({x:st.x,y:st.y,life:.36,z:54,blend:'lighter',big:true,a:[[0,yours?.62:.5],[1,0]],draw(cc){cc.beginPath();if(cc.roundRect)cc.roundRect(0,0,st.w,st.h,Math.min(22,st.w*.2));else cc.rect(0,0,st.w,st.h);cc.fillStyle=yours?'rgb(255,246,220)':'rgb(242,51,79)';cc.fill();}});
    /* no bulbs race round the rail to the crown (D-213, 2026-11-25: no light bulb on a park stage) */
    /* its side wins a stage: every act of that side on the other open stages cheers, 60 ms apart (the won stage's own are
       under its curtain) */
    {const open=new Set(openStages());let n=0;for(const q of acts.values())if(q.side===side&&q.stageIdx!==i&&open.has(q.stageIdx)&&!q.entering){const g=geoOf(q.uid);if(g){const k=n++;at(.45+k*.06,()=>drawn(g,'cheer'));}}}
    /* The rival's is told, not celebrated (D-204): its red flash, the crown landing with a thud; no flare, no confetti, no
       fireworks, no roses, no gold stars. */
    if(yours){
      at(.45,()=>{add({k:'fx-flare',x:c.x,y:c.y,w:80,life:.5,z:44,blend:'lighter',s:[[0,.2],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:c.x,y:c.y,w:40,life:.5,z:43,blend:'lighter',tint:COL.gold,mix:.5,s:[[0,.4],[1,2.2,'out']],a:[[0,1],[1,0]]});
        sparkles(c.x,c.y,12,{v0:60,v1:150,g:80});
        /* and, with its flare, the GPU Surface's win confetti from the crown point (THE CELEBRATIONS) and its storm
           (THE OVATION STORM) */
        celebrate('win',c.x,c.y);storm(i,c,st);});
      at(.55,()=>{for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<c.x,dir=-PI/2+(lft?.55:-.55);
        add({k:'confetti-cannon',x:fx,y:c.y,w:20,life:1.1,z:48,sx:lft?1:-1,s:[[0,0],[.12,1.2,'back'],[.2,1],[.85,1],[1,0]]});
        confetti(fx,c.y-8,12,{dir,spread:.5,v0:180,v1:300});streamers(fx,c.y-8,3,['blue','gold'],{dir});}
        /* roses tossed up inside the stage, gone before the curtain closes over it (the canvas since v63: they fell in
           from above the stage and lay on the closed curtain) */
        for(let k=0;k<9;k++)add({k:'rose',x:st.x+R(14,st.w-14),y:st.y+R(30,80),w:20,vy:R(-120,-60),vx:R(-20,20),ay:260,vr:R(-3,3),floor:st.y+R(80,st.h-60),bounce:.1,life:.85,delay:R(0,.2),z:47,a:[[0,0],[.1,1],[.75,1],[1,0]],flying:true});});
      at(.7,()=>{for(let k=0;k<3;k++)rocket(c.x+(k-1)*22,st.y+10,c.x+(k-1)*34,Math.max(-OY+18,st.y-R(10,48)),{dur:.5,delay:k*.12,i});});
    }
    /* 1.20: the rival's acts on the stage fade in gold dust (the silent retire), from where they last stood. */
    const gone=[...lastGeo.values()].filter(g=>g.i===i&&g.side===other(side));
    /* the rival's Ovation closes its curtain sooner: the dust goes before it closes (the canvas's effects review fix: it
       glittered on the closed curtain) */
    at(yours?1.2:.42,()=>gone.slice(0,12).forEach(g=>add({k:'fx-gold-dust',x:g.cx,y:g.cy,w:g.s,vy:-24,life:yours?.8:.6,z:34,blend:'lighter',a:[[0,1],[1,0]],cos:true})));
    /* (over its own closed curtain: THE CURTAIN OVER ITS STAGE) The crown's slam and its gold glow, and nothing rises
       out of it: no gold stars fly from the crown up to the HUD's phase label or clock (owner, 2026-12-16, on the live
       board: "When you win a stage, a couple of stars come out of the seal and go up. Remove them altogether"; they had
       flown 0.3 s after the slam, eight in a row, about 1 s). */
    at(yours?2.7:1.65,()=>overCurtain(()=>{
      cue('slam');impact(c.x,c.y,{size:yours?1.3:1,shake:yours?4:2,dust:3,ring:false,tint:yours?null:'rival'});
      if(yours)glow(c.x,c.y,120,'gold',{life:.5});
    }));
    return yours?4:2.6;
  }
  /* D-209 (a match prints no long text; beside the clock only the phase and, above 1, its speed): a new phase is the
     HUD's own phase label beside the clock, already turned to its new name by the game, swelling with a glow (the
     canvas's phasePop), never a banner across the board. Its speed chip swells with it, the two as one: about the middle
     of the pair, each from where it stands in it (2026-11-30's live matches, 360 px: each swelling about its own middle,
     the label's end grew over the chip beside it: "MAIN EVEN" over its "x2"); a label alone, about its own middle. */
  function phasePop(red){
    if(rm)return;
    const col=red?'#ff4d6d':'#ffd65a',els=[];
    for(const sel of ['#m-phase','#m-emult']){
      let el=null;try{el=root.querySelector&&root.querySelector(sel);}catch(_){el=null;}
      if(!el||typeof el.animate!=='function'||(sel==='#m-emult'&&el.style.display==='none'))continue;
      els.push(el);
    }
    let org=null;
    if(els.length>1){try{const rs=els.map(el=>el.getBoundingClientRect());
      if(rs.every(r=>r.width>0)){const mid=(Math.min(...rs.map(r=>r.left))+Math.max(...rs.map(r=>r.right)))/2;org=rs.map(r=>((mid-r.left)/r.width*100).toFixed(2)+'% 50%');}}catch(_){org=null;}}
    els.forEach((el,k)=>{const o=f=>org?Object.assign(f,{transformOrigin:org[k]}):f;
      try{el.animate([o({scale:'1',filter:'none'}),o({scale:'1.35',filter:'drop-shadow(0 0 10px '+col+') brightness(1.3)',offset:.3}),o({scale:'1',filter:'none'})],{duration:900,easing:'ease-out'});}catch(_){}});
  }
  function phaseBanner(text,kind){
    if(kind==='overtime'){phasePop(true);for(let k=0;k<3;k++)at(.4+k*.8,()=>tidesFlash('rival',.7));return 2.8;}
    if(kind==='grand_finale'){phasePop(false);for(let k=0;k<3;k++)at(.3+k*.62,()=>tidesFlash('gold',.45,true));
      for(let k=0;k<6;k++)at(.5+k*.25,()=>{const i=k%3,st=stageBox(i);if(st)fireworks(st.x+st.w/2+R(-20,20),{i});});clockGlow(true,.7);return 2.8;}
    phasePop(false);at(.35,()=>tidesFlash('gold',.5));
    at(.5,()=>{const a=stageBox(0),b=stageBox(2);if(a)fireworks(a.x+a.w/2,{i:0});if(b)fireworks(b.x+b.w/2,{i:2,delay:.2});
      const e=anchors.energy;if(e)add({k:'fx-glow',x:e.x+e.w/2,y:e.y+e.h/2,w:e.w*1.1,life:.5,z:56,blend:'lighter',tint:COL.violet,mix:.8,sy:.25,a:[[0,.8],[1,0]]});});
    return 2.4;
  }
  /* The clock pulses (the last ten seconds; the Grand Finale's rim): a glow round the HUD's clock, whose digits are
     the document's and stay as they are. */
  function clockGlow(big,life){
    const c=anchors.clock;if(!c)return;
    const x=c.x+c.w/2,y=c.y+c.h/2,w=Math.max(c.w,c.h)*(big?2.6:1.9);
    add({k:'fx-glow',x,y,w,life:life||.4,z:56,blend:'lighter',tint:big?COL.rival:COL.gold,mix:.85,s:rm?1:[[0,.6],[.3,big?1.2:1.05,'out'],[1,1]],a:[[0,big?.95:.7],[1,0]],must:true});
    if(big)add({k:'fx-ring',x,y,w:w*.7,life:.45,z:56,blend:'lighter',tint:COL.rival,mix:.7,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]]});
  }
  function nearCrowd(i,side){tideGlow(i,side,side,{life:1.6,pulse:1.9,a:[[0,0],[.1,1],[.85,1],[1,0]]});return 1.6;}

  /* ---------- the card and aim, and the Energy (the plan's "Card and aim" rows and its Energy row, 2026-11-23) ----------
     The canvas's fx.js card-affordable, card-drawn, drag-aim, illegal, no-energy and energy, which until 2026-11-23 played
     only on the canvas (open-items-2026-11-23.md). The hand, the lifted card and the Energy bar are the document's (the
     HUD), as on the canvas's own board; rivals.js hands this view the game's moments (Match.parkHud): a card the bar has
     just paid for, the card a play draws on its way from the NEXT well to its slot, a drag aimed at a stage or a body
     (and the end of it), a drag over a body the card cannot take, a play the Energy cannot pay for, and segments of the
     bar lit. Each draws what the canvas draws there, in the document's own boxes; nothing here decides a play, a target
     or what the player is told. Under Reduce Motion the canvas's still impact frame stands for 0.5 s and nothing flies,
     shakes or sweeps. */
  let aim=null,aimRing=null;
  const nodeIn=sel=>{try{return root.querySelector?root.querySelector(sel):null;}catch(_){return null;}};
  function handSlot(slot){const box=nodeIn('#m-hand'),n=box&&box.children?box.children[slot]:null,r=n?rectIn(n):null;return r?{node:n,r}:null;}
  /* the card's own rounded corner (an older WebKit has no roundRect) */
  function roundBox(c,x,y,w,h,r){c.beginPath();if(typeof c.roundRect==='function'){c.roundRect(x,y,w,h,r);return;}c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  /* a document node's own pulse, as the canvas animates its HUD's (never under Reduce Motion) */
  function nodePulse(el,frames,o){if(rm||!el||typeof el.animate!=='function')return false;try{el.animate(frames,o);return true;}catch(_){return false;}}
  /* Card becomes affordable: a gold shine sweeps across the card's frame (clipped to it), and its cost tab pulses once. */
  function hudAffordable(o){
    const h=handSlot(Number(o&&o.slot));if(!h)return 0;
    const r=h.r,k=r.w/79;
    const shine=add({x:r.x,y:r.y,life:.55,z:56,ext:r.w*1.5,trace:'hud-shine',draw(c,p,u){c.save();roundBox(c,0,0,r.w,r.h,9*k);c.clip();c.globalCompositeOperation='lighter';c.translate((-30+u*140)*k,40*k);c.rotate(-.9);sprite(c,'fx-ray',80*k,.5,.5,COL.warm,.6);c.restore();}});
    if(shine&&rm)shine.uFix=.45;
    nodePulse(h.node.querySelector('.energy-cost-badge'),[{scale:'1',filter:'brightness(1)'},{scale:'1.35',filter:'brightness(1.5)',offset:.4},{scale:'1',filter:'brightness(1)'}],{duration:420,delay:300,easing:'ease-out'});
    return .9;
  }
  /* Card drawn: it flies out of the NEXT well into its slot (the document's card, which flips on its way: rivals.js
     paintDrawProxyAt) with a sparkle trail, and lands in a gold glow with a few sparkles. o: the flight as rivals.js
     flies it, in the screen's px (the well's and the slot's boxes, its length and its lift). */
  function hudDrawn(o){
    if(!o)return 0;
    const b=measure(board),ms=Math.max(.1,(Number(o.ms)||300)/1000),lift=Number(o.lift)||26,k=(Number(o.toSize)||79)/79;
    const fx=o.fromX-b.left+o.fromSize/2,fy=o.fromY-b.top+o.fromSize/2,tx=o.toX-b.left+o.toSize/2,ty=o.toY-b.top+o.toSize/2;
    if(![fx,fy,tx,ty].every(Number.isFinite))return 0;
    const flight=u=>{const e=1-Math.pow(1-u,3);return [fx+(tx-fx)*e,fy+(ty-fy)*e-Math.sin(PI*u)*lift];};
    add({x:fx,y:fy,life:ms,z:56,tick(p,dt,u){const q=flight(u);p.x=q[0];p.y=q[1];sparkles(p.x,p.y,1,{v0:10,v1:30,l0:.3,l1:.5,w0:5,w1:8,z:57});},draw(){}});
    at(rm?0:ms,()=>{glow(tx,ty,80*k,'gold',{life:.3,peak:.6,z:57,trace:'hud-landing'});sparkles(tx,ty-30*k,6,{v0:30,v1:70,z:57});});
    return ms+.5;
  }
  /* Drag and aim: aimed at a stage, white bulbs chase round your half of its rail (aimChase, every 1.1 s while the aim
     holds); aimed at a body, a gilded ring lies under it (statusList, while the aim holds). o: {stage, uid}, or null when
     the drag ends or aims at nothing. Answers whether the aim changed. */
  function aimTo(o){
    const stage=o&&Number.isInteger(o.stage)&&o.stage>=0?o.stage:-1,uid=o&&o.uid!=null&&o.uid!==''?String(o.uid):null;
    if(stage<0&&!uid){const was=!!aim;aim=null;return was;}
    if(aim&&aim.stage===stage&&aim.uid===uid)return false;
    aim={stage,uid,t0:T,chaseAt:T};
    return true;
  }
  function aimChase(){
    if(!aim||aim.stage<0||rm||T<aim.chaseAt)return;
    aim.chaseAt=T+1.1;
    const i=aim.stage,P=rail(i,'you');if(!P)return;
    effect('hud:aim-chase',i,()=>{
      for(const path of P)for(let k=0;k<10;k++)add({x:0,y:0,life:1.1,delay:.2+k*.06,z:39,blend:'lighter',a:[[0,0],[.1,1],[.9,1],[1,0]],chase:true,
        tick(p){const q=railAt(path,3+Math.round((p.age*240%path.L)/7.5)*7.5);p.x=q[0];p.y=q[1];},
        draw(c){sprite(c,'fx-glow',11,.5,.5,COL.white,1);sprite(c,'fx-glow',5);}});
      return 1.1;
    });
  }
  /* Illegal target: the aim ring under the body shakes, dims and slides off it; a Sneak act's shadow wisp thickens. */
  function hudIllegal(o){
    const g=o?geoOf(o.uid):null;if(!g)return 0;
    const r=acts.get(String(o.uid)),cx=g.cx,fy=g.feet-1;
    add({k:'aim-ring-red',x:cx,y:fy,w:g.s*1.25,life:.9,z:1,trace:'hud-illegal',a:[[0,1],[.5,.9],[1,0]],
      tick(p){p.x=cx+Math.sin(p.age*60)*3*Math.max(0,1-p.age*2)+Math.max(0,p.age-.45)*40;p.y=fy;}});
    if(r&&r.sneak)add({k:'sneak-wisp-1',x:cx,y:g.feet-2,w:g.s*1.3,life:1,z:3,a:[[0,0],[.2,1],[1,0]],sy:[[0,1],[.4,1.6]]});
    return 1;
  }
  /* Not enough Energy: the card shakes, and each empty segment of the bar flashes red twice (its own track, and a red
     light over it). o: {slot, whole}: the card refused and the whole Energy the bar holds. */
  function hudNoEnergy(o){
    const h=handSlot(Number(o&&o.slot));
    if(h)nodePulse(h.node,[0,-5,5,-4,4,-2,0].map(x=>({translate:x+'px 0'})),{duration:360,easing:'linear'});
    const pips=nodeIn('#m-epips');if(!pips)return h?.4:0;
    const whole=Math.max(0,Math.floor(Number(o&&o.whole)||0));
    for(let k=whole;k<pips.children.length;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      add({k:'fx-glow',x:q.x+q.w/2,y:q.y+q.h/2,w:q.w*2.1,sy:.62,life:.54,z:56,trace:'hud-noenergy',blend:'lighter',tint:COL.rival,mix:.9,a:[[0,0],[.1,.95],[.42,.12],[.58,.95],[1,0]]});
      nodePulse(seg,[{backgroundColor:'#b3264d',offset:.4}],{duration:270,iterations:2});
    }
    return .6;
  }
  /* Energy: each segment that lights sparks, and a full bar shimmers. o: {from, whole, max}: the segments from..whole-1
     have just lit. */
  function hudEnergy(o){
    const pips=nodeIn('#m-epips');if(!pips)return 0;
    const from=Math.max(0,Math.floor(Number(o&&o.from)||0)),whole=Math.min(pips.children.length,Math.floor(Number(o&&o.whole)||0)),max=Number(o&&o.max)||pips.children.length;
    if(!(whole>from))return 0;
    let n=0;
    for(let k=from;k<whole;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      const x=q.x+q.w/2,y=q.y+q.h/2;
      at(n++*.08,()=>{sparkles(x,y,4,{tint:COL.violet,v0:20,v1:60,l1:.5,z:57});glow(x,y,22,'violet',{life:.3,z:57,trace:'hud-spark'});nodePulse(seg,[{filter:'brightness(1)'},{filter:'brightness(1.9)'},{filter:'brightness(1)'}],{duration:300});});
    }
    if(whole>=max){
      const a=rectIn(pips.children[0]),z=rectIn(pips.children[pips.children.length-1]);
      if(a&&z){const w=z.x+z.w-a.x;at(n*.08+.35,()=>{const sh=add({x:a.x,y:a.y,life:.7,z:57,ext:w+60,trace:'hud-shimmer',
        draw(c,p,u){c.save();roundBox(c,0,0,w,a.h,5);c.clip();c.globalCompositeOperation='lighter';c.translate(-30+u*(w+60),a.h/2);c.rotate(-.5);sprite(c,'fx-ray',60,.5,.5,COL.violet,.4);c.restore();}});
        if(sh&&rm)sh.uFix=.5;});}
    }
    return n*.08+1;
  }
  const HUD=Object.freeze({affordable:hudAffordable,drawn:hudDrawn,illegal:hudIllegal,'no-energy':hudNoEnergy,energy:hudEnergy});
  function hud(kind,o){
    if(dead||!G)return false;
    if(kind==='aim'){if(aimTo(o))effect('hud:aim',aim?(aim.uid||'stage '+aim.stage):'none',()=>.2);return true;}
    const fn=Object.prototype.hasOwnProperty.call(HUD,kind)?HUD[kind]:null;if(!fn)return false;
    let d=0;effect('hud:'+kind,o&&(o.uid!=null?o.uid:o.slot!=null?o.slot:o.whole!=null?o.whole:'')||'',()=>(d=fn(o)||0));
    return d>0;
  }

  /* ---------- THE SHOW LIGHTS (rivals-route-gpu.js) ----------
     The GPU Surface that draws any of them (its showOn) is told Reduce Motion, the stages' boxes (the board's stageClip),
     each stage's newest card and the stages won, whenever any of them changes; it draws none before (today's canvases
     have no showLights). A stage's newest card (owner, 2026-12-14 06:53 UTC: "Let's have the Stage beams shine on the
     newest (most recently added) card played on the stage"): the act on it first seen last, either side's (a rival's
     card held back until it spawns counts from then), at its middle at rest as the aim reads it (restOf: it follows a
     slide to a new tile), else its tile's middle (a card drawn as its picture). With it, its floor: where its feet stand
     on its floor light or its podium (restOf's feet; a picture's foot, else) and how wide its tile is there, as the beam
     lands there, behind the performer (THE LIGHT BEHIND THE PERFORMER, rivals-route-gpu.js). Read each frame, told only
     on a change.
     A stage a lesson holds back (lessonHide: the First Show's side stages until M5, THE LESSON'S REVEAL) is told with no
     box, so no lamp lights it: until 16 Dec 2026 its beam shone on the bare ground where nothing of the stage is drawn,
     on both sides of the lesson's one stage. Its box is told on the frame it arrives. */
  function showTell(moved){
    const s=o.surface;if(!s||!s.showOn||typeof s.showLights!=='function')return;
    const first=showTold===null,N=showTold||(showTold=new Float64Array(1+3*6).fill(NaN)),m=lastM,nw=showNew;
    let changed=first||N[0]!==(rm?1:0);N[0]=rm?1:0;
    nw[0]=nw[1]=nw[2]=null;
    for(const a of acts.values()){const i=a.stageIdx;if(i>=0&&i<3&&(nw[i]===null||a.born>=nw[i].born))nw[i]=a;}
    const hid=(lessonHide.includes(0)?1:0)|(lessonHide.includes(1)?2:0)|(lessonHide.includes(2)?4:0),hidMoved=hid!==showHid;showHid=hid;
    for(let i=0;i<3;i++){
      /* (the boxes move only with the board's layout, and with the stages a lesson holds back) */
      if(moved||first||hidMoved){
        const b=hid&(1<<i)?null:pv('stageClip',i)||null,w=showBox[i];
        if(!b!==!w||b&&(b.x!==w.x||b.y!==w.y||b.w!==w.w||b.h!==w.h||b.r!==w.r))changed=true;
        showBox[i]=b;
      }
      const r=nw[i],st=m&&m.stages&&m.stages[i];
      let x=0,y=0,h=0,f=0,fw=0,u='';
      if(r){
        const a=pv('restOf',r.uid);
        if(a&&Number.isFinite(a.cx)&&Number.isFinite(a.cy)){x=a.cx;y=a.cy;h=Number(a.s)||0;u=r.uid;f=Number.isFinite(a.feet)?a.feet:y+h/2;fw=Number(a.w)>0?Number(a.w):h;}
        else{const q=pv('tileNow',r.uid);if(q&&Number.isFinite(q.x)&&Number.isFinite(q.y)){x=q.x+q.w/2;y=q.y+q.h/2;h=q.h*.6;u=r.uid;f=y+h/2;fw=q.w;}}
      }
      const k=1+i*6,X=Math.round(x*4)/4,Y=Math.round(y*4)/4,Hh=Math.round(h*4)/4,F=Math.round(f*4)/4,FW=Math.round(fw*4)/4,won=st&&st.closed?1:0;
      if(N[k]!==X||N[k+1]!==Y||N[k+2]!==Hh||N[k+3]!==F||N[k+4]!==FW||N[k+5]!==won||showUid[i]!==u){N[k]=X;N[k+1]=Y;N[k+2]=Hh;N[k+3]=F;N[k+4]=FW;N[k+5]=won;showUid[i]=u;changed=true;}
    }
    if(!changed)return;
    const targets=showUid.map((u,i)=>u?{x:N[1+i*6],y:N[2+i*6],s:N[3+i*6],f:N[4+i*6],w:N[5+i*6],uid:u}:null);
    try{s.showLights({rm,stages:showBox.slice(),targets,closed:[N[6]===1,N[12]===1,N[18]===1]});}catch(_){}
  }

  /* ---------- reading the projection ---------- */
  function ingest(m,S){
    const first=!primed;primed=true;
    const clock=Number(S.clockMs)||Number(m.clockMs)||0;lastClock=clock;
    const pnow=presentationNow();
    /* The bodies: who is new, who left, and the statuses each holds. */
    const liveIds=new Set(),entrants=[],all=new Set();
    const unseen=S&&S.unseen instanceof Set?S.unseen:null;
    for(const a of (m.acts||[])){
      /* a rival's card still spawning is not on the board yet (owner, 2026-11-25: "we never have spawning state for
         rival cards"): it is first seen, and makes its entrance, the frame it spawns */
      if(!a||a.pending)continue;const uid=String(a.uid);all.add(uid);
      if(unseen&&unseen.has(uid)){held.add(uid);continue;}
      liveIds.add(uid);
      let r=acts.get(uid);
      /* a card held back is revealed at its settle (rivals.js noteRivalUnseen); the snapshot that shows it may hold it
         settled already (a display clock behind the server's), and it still comes on with its entrance, unless it
         settled long before it could be drawn (a page in the background) */
      const wasHeld=held.delete(uid)&&!(clock-(Number(a.settleAt)||0)>STALE_MS);
      if(!r){r={uid,born:T,iceAt:undefined};acts.set(uid,r);if(!first&&(a.entering||wasHeld||a.actKey==='phoenix_reborn'&&abilityOn()))entrants.push(r);}
      const card=String(a.cardId||''),wasFrozen=r.frozenUntil>clock,wasStartled=r.startledUntil>clock,wasStage=r.stageIdx;
      if(card==='kraken_tank'&&!armPic&&!abilityOn())wantArm();
      Object.assign(r,{side:a.owner==='you'?'you':'rival',stageIdx:Number(a.stageIdx)||0,cardId:card,type:a.type==='attraction'?'attraction':'performer',huge:!!a.huge,
        chick:a.actKey==='phoenix_reborn',unit:!!a.actKey&&a.actKey!==card,entering:!!a.entering,settleAt:Number(a.settleAt)||0,frozenUntil:Number(a.frozenUntil)||0,startledUntil:Number(a.startledUntil)||0,
        shieldMs:Number(a.shieldMs)||0,sneak:!!a.sneak,slip:!!a.slipReady,low:!a.entering&&Number(a.showMs)>0&&Number(a.showMs)<=3000,
        steps:a.traits?Number(a.traits.steps)||0:0,lit:a.traits?Number(a.traits.lit)||0:0,ampSource:!!(a.traits&&a.traits.ampSource),rate:Number(a.rate)||0});
      const frozen=r.frozenUntil>clock,startled=r.startledUntil>clock;
      /* moved to another stage: its row stays back until its move plays (move() then holds it to the landing) */
      if(!first&&wasStage!==undefined&&wasStage!==r.stageIdx)holdRows([r],MOVE_ROWS_S);
      if(frozen&&!wasFrozen){if(first)r.iceAt=T-1;else{const d=rm?0:r.pendingIce||0;r.pendingIce=0;effect('freeze',uid,()=>{freezeOnset(r,d);return d+.5;});}}
      else if(!frozen&&wasFrozen&&!first)effect('thaw',uid,()=>{thaw(r);return .8;});
      if(startled&&!wasStartled&&!first){const d=rm?0:r.startleDelay||0;r.startleDelay=0;effect('startle',uid,()=>{startleOnset(r,d);return d+.5;});}
      if(r.steps>0&&r.lit>=r.steps&&r.litTop!==true&&!first){r.litTop=true;effect('crescendo-top',uid,()=>{const g=geoOf(uid);if(!g)return 0;add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.4,life:.45,z:44,blend:'lighter',s:[[0,0],[.3,1.2,'out'],[1,.7]],a:[[0,1],[1,0]]});glow(g.cx,g.head,g.e*2,'gold',{life:.5});
        for(let k=0;k<10;k++){const an=k/10*TAU;add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:11,vx:Math.cos(an)*90,vy:Math.sin(an)*60,drag:2.5,life:.9,z:44,a:[[0,1],[.7,1],[1,0]],flying:true});}return 1;});}
      if(r.lit<r.steps)r.litTop=false;
    }
    for(const uid of held)if(!all.has(uid))held.delete(uid);
    /* The board measured at this pass (S.G) still holds the bodies that just left; keep where they stood. */
    const gone=[];for(const [uid,r] of acts)if(!liveIds.has(uid)){gone.push(r);acts.delete(uid);rowsUntil.delete(uid);}
    for(const [uid,g] of lastGeo)if(!liveIds.has(uid)&&!gone.some(r=>r.uid===uid)&&g._seen!==undefined&&T-g._seen>6)lastGeo.delete(uid);
    for(const g of lastGeo.values())if(liveIds.has(g.uid))g._seen=T;
    /* Pending casts: each the server's play of a Trick, played once from first sight. */
    const castIds=new Set();
    for(const p of (m.pending||[])){
      if(!p||p.kind!=='trick')continue;
      const key='cast:'+p.owner+':'+p.seq+':'+p.cardId;castIds.add(key);
      if(casts.has(key))continue;
      const c0={key,cardId:String(p.cardId||''),owner:p.owner==='you'?'you':'rival',stageIdx:Number(p.stageIdx)||0,aimUid:p.aim&&p.aim.type==='unit'?String(p.aim.uid):null,level:Number(p.level)||0,dueClock:Number(p.at)||clock,seenT:T,done:false,pendingNow:true};
      casts.set(key,c0);
      if(first||c0.dueClock<clock-200){c0.done=!!first;continue;}
      castTrick(c0);
    }
    for(const [k,c0] of casts){c0.pendingNow=castIds.has(k);if(!c0.pendingNow){c0.goneT=c0.goneT===undefined?T:c0.goneT;if(c0.done||T-c0.goneT>2){rmFade(c0);casts.delete(k);}}}
    /* The server's events of this pass, moment by moment (one boundary shares its time_ms). */
    const fresh=[];
    for(const e of (m.traitEvents||[])){
      if(!e||!e.id||seen.has(e.id))continue;markSeen(e.id);
      if(first)continue;
      if(e.receivedAt&&pnow-e.receivedAt>STALE_MS)continue;
      fresh.push(e);
    }
    const groups=new Map();for(const e of fresh){const k=e.timeMs;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e);}
    const departures=new Map((m.departures||[]).filter(d=>d&&d.reason==='bow-out').map(d=>[String(d.instanceId),d]));
    for(const G0 of groups.values())boundary(G0,departures,gone);
    syncDisco(first);
    /* Bodies that left with no act_died this pass are a won stage's silent retire or a move (the Ovation draws the one). */
    /* The entrants, a crew's members together. */
    if(entrants.length){
      const crews=new Map();
      for(const r of entrants){const k=(r.chick?r.uid:r.cardId)+'@'+r.settleAt+'@'+r.side;if(!crews.has(k))crews.set(k,[]);crews.get(k).push(r);}
      for(const list of crews.values()){
        const r=list[0];
        const comes=(kind,fn)=>effect(kind,r.uid,fn);
        if(list.length>1&&r.type!=='attraction'){comes('entrance-crew',()=>crewEntrance(list));continue;}
        if(r.type==='attraction'){comes('setup',()=>attractionSetup(r));continue;}
        if(r.unit){
          const rb=r.chick&&reborn.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<3&&!s.used);
          if(rb){
            rb.used=true;
            const chick=geoOf(r.uid),wings=rb.wings&&abilityCue('fire',chick);
            comes('rebirth',()=>rebirth(chick,.1,false,wings));continue;
          }
          const sp=spawns.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<2);
          if(sp){comes('spawned',()=>spawned(r,sp.g));continue;}
          comes('spawned',()=>spawned(r,null));continue;
        }
        comes(r.huge?'entrance-huge':'entrance',()=>entrance(r));
      }
    }
    for(let k=spawns.length-1;k>=0;k--)if(T-spawns[k].t>3)spawns.splice(k,1);
    for(let k=reborn.length-1;k>=0;k--)if(T-reborn[k].t>4)reborn.splice(k,1);
    /* Zones: each played once as it arrives, drawn for its life. */
    const zl=new Set();
    for(const z of (m.zones||[])){
      if(!z)continue;const key='zone:'+z.stageIdx+':'+z.owner+':'+z.kind+':'+z.until;zl.add(key);
      if(zones.has(key))continue;
      zones.set(key,{key,stageIdx:Number(z.stageIdx)||0,owner:z.owner==='you'?'you':'rival',kind:z.kind==='amp'?'amp':'cut',until:Number(z.until)||0,t0:first?T-1:T});
    }
    for(const k of [...zones.keys()])if(!zl.has(k))zones.delete(k);
    /* The Ovation (stage_won), once per stage won. */
    for(const a of (m.announces||[])){
      if(!a||a.kind!=='ovation')continue;const key='ov:'+a.id;
      if(seen.has(key))continue;markSeen(key);
      if(first)continue;
      effect(a.side==='you'?'ovation-yours':'ovation-rival',a.id,()=>ovation(Number(a.stageIdx)||0,a.side==='you'?'you':'rival'));
    }
    /* A side reaching 80% of the Crowd on a stage still open (the warning share; never a prediction: the board's own
       danger and its banners are as ruled). */
    const crowd=Math.max(1,Number(m.crowd)||1);
    (m.stages||[]).forEach((s,i)=>{
      if(!s)return;
      for(const side of ['you','rival']){
        const k=i+side,v=(side==='you'?Number(s.meterYou):Number(s.meterRiv))/crowd,was=meter.get(k);
        const over=!s.closed&&v>=.8;meter.set(k,over);
        if(over&&was===false&&!first)effect('near-crowd',k,()=>{
          /* (THE SHOW LIGHTS' glint runs down the stage, on a GPU Surface that draws it: owner, 2026-12-14 06:53 UTC,
             "Glass glint only when a stage's hype reaches 80%") */
          const sf=o.surface;if(sf&&typeof sf.showGlint==='function')try{sf.showGlint(i);}catch(_){}
          return nearCrowd(i,side);});
      }
    });
    /* The phase banners, from the HUD's own phase words as they move (Main Event, Grand Finale, Sudden Death). */
    let label='';try{const n=root.querySelector&&root.querySelector('#m-phase');label=n?String(n.textContent||'').trim():'';}catch(_){}
    let mult='';try{const n=root.querySelector&&root.querySelector('#m-emult');mult=n&&n.style.display!=='none'?String(n.textContent||'').trim():'';}catch(_){}
    const ot=!!m.overtime;
    if(phaseText===null){phaseText=label;overtime=ot;}
    else{
      if(ot&&!overtime){overtime=true;phaseText=label;effect('phase-overtime',label,()=>phaseBanner(label,'overtime'));}
      else if(label&&label!==phaseText){const was=phaseText;phaseText=label;const kind=was?'grand_finale':'main_event';effect(kind==='grand_finale'?'phase-finale':'phase-main',label,()=>phaseBanner(label+(mult?' '+mult:''),kind));}
      else if(!label)phaseText=label;
    }
    /* The last ten seconds of the clock: a pulse each second, the last three swelling. */
    const zero=Number(m.coach&&m.coach.clock_zero_ms),regEnd=Number.isSafeInteger(zero)&&zero>0?Math.min(OVERTIME_END_MS,zero+REGULATION_MS):REGULATION_MS;
    const end=ot?OVERTIME_END_MS:regEnd,left=end-clock;
    if(left>0&&left<=10000){const sec=Math.ceil(left/1000);if(sec!==lastTen){lastTen=sec;if(!first)effect('last-ten',sec,()=>{clockGlow(sec<=3,sec<=3?.42:.3);return .5;});}}
    else lastTen=-1;
  }
  function boundary(G0,departures,gone){
    const used=new Set(),take=e=>{used.add(e.id);return e;},of=t=>G0.filter(e=>e.type===t&&!used.has(e.id));
    /* The bodies this moment moves, each registered for its landing before anything of the moment plays (the Move that
       flies it is played by a Trick, a Finale, a pulse, a fizzle or the plain Move below, some of them later) */
    const movedNow=new Map();
    for(const e of G0)if(e.type==='act_moved'){
      const uid=String(e.uid),was=landings.get(uid);if(was&&!was.done)runLanding(was,null);
      const q=lastGeo.get(uid)||acts.get(uid),side=q&&q.side?q.side:e.side||'rival';
      const L={uid,toIdx:Number(e.stageIdx)||0,side,ended:G0.some(x=>x.type==='act_died'&&String(x.uid)===uid),fns:[],claimed:false,done:false,armed:false,spot:null,from:null,stand:null};
      landings.set(uid,L);movedNow.set(uid,L);
      /* (it stands where it stood until its flight takes it: THE BODY STAYS WHERE IT STOOD) */
      if(!rm){L.from=fromOf(uid,L.toIdx);L.stand=standIn(L.from);}
    }
    /* the landing a Cut of this moment waits for: one on a body the moment moved, at the stage it went to (its transit
       Cut, or a Cut that follows the move); a Cut before the move (a Shove's own) and a Stink field's pooled remainder,
       flushed as it leaves, are cut where it stood */
    const landsAt=e=>{const L=movedNow.get(String(e.uid));return L&&e.stageIdx===L.toIdx&&!/^kind=continuous_zone;/.test(e.detail||'')?L:null;};
    // The engine emits each source just before its own results, with several sources possible at one time.
    // A Move has the victim's card ID. Stop at the next source, even on the same stage.
    const results=e=>{
      const list=[];
      for(let i=G0.indexOf(e)+1;i<G0.length;i++){
        const x=G0[i];
        if(/^(act_settled|trick_resolved|finale_resolved|pulse_resolved|spawn_resolved)$/.test(x.type))break;
        if(!used.has(x.id))list.push(x);
      }
      return list;
    };
    // A Shove, Magnet or Otter can resolve at the same time. Only pass it its own movement, keeping
    // each performer's flight and transit Cut under the same owner. Slip Away is emitted after its Move.
    let moveOwners=null;
    if(movedNow.size&&abilityOn()&&G0.some(e=>e.card==='kraken_tank'||e.card==='bulldozer_beetle'||e.detail==='slip_away')){
      moveOwners=new Map();
      let cause=null;
      for(const e of G0){
        if(e.type==='act_settled'||e.type==='pulse_resolved'||e.type==='trick_resolved'||e.type==='finale_resolved')cause=e;
        if(e.type==='act_moved')moveOwners.set(String(e.uid),cause);
        if(e.type==='trick_fizzled'&&e.detail==='slip_away'&&e.uid)moveOwners.set(String(e.uid),e);
      }
    }
    const movesFor=source=>moveOwners?G0.filter(x=>x.type!=='act_moved'||moveOwners.get(String(x.uid))===source):G0;
    /* A Trick resolved: its card's beat. */
    const tricks=new Map();
    for(const e of G0)if((e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut')&&TRICKS.has(e.card)){
      const side=e.type==='act_cut'?other(e.side||'rival'):(e.side||'you'),k=e.card+'|'+side;
      if(!tricks.has(k))tricks.set(k,{card:e.card,side,stageIdx:null,rank:9,id:e.id});
      const t=tricks.get(k),rank=e.type==='trick_resolved'?0:e.type==='crowd_pop_resolved'?1:2;
      if(rank<t.rank&&e.stageIdx!=null){t.rank=rank;t.stageIdx=e.stageIdx;t.id=e.id;}
    }
    for(const t of tricks.values()){
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===t.card&&c.owner===t.side&&(t.card==='grand_parade'||c.stageIdx===t.stageIdx)&&(!c0||c.dueClock<c0.dueClock))c0=c;
      const mine=G0.filter(e=>e.card===t.card&&(e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut'||e.type==='act_encored'));
      for(const e of mine)take(e);
      let own=G0;
      if(t.card==='shove'||t.card==='magnet_beam'){
        const source=mine.find(e=>e.type==='trick_resolved'&&e.id===t.id);
        if(source)own=movesFor(source);
        for(const e of own)if(e.type==='act_moved')take(e);
      }
      for(const e of G0)if((e.type==='act_frozen'||e.type==='act_startled')&&!used.has(e.id))take(e);
      effect('trick:'+t.card,t.id,()=>resolveTrick(t.card,t.side,Number(t.stageIdx)||0,own,c0));
    }
    /* A fizzle: the prop arrives, finds nothing and sputters (a Slip Away splashes the slick and the seal slides). */
    for(const e of of('trick_fizzled')){
      take(e);
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===e.card&&c.owner===(e.side||'you')&&(!c0||c.dueClock<c0.dueClock))c0=c;
      effect('fizzle',e.id,()=>{
        const to0=c0?castTarget(c0):halfOf(e.stageIdx||0,other(e.side||'you'));const prop=PROPS[e.card]||['prop-snowball',20];
        if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
        const own=!!(c0&&c0.classic);
        /* the prop sputters where no act stands, nearest its target (the canvas's effects review fix: it had landed on a
           performer and then "found nothing"); a Slip Away splashes the slick the seal leaves */
        const ti=c0?c0.stageIdx:(e.stageIdx||0),tx=to0.x||to0.cx,ty=to0.y||to0.cy,slip=e.detail==='slip_away';
        const to=slip?{x:tx,y:ty}:spotIn(ti,G&&G.st&&G.st[ti]&&ty<G.st[ti].mid?'rival':'you',26,26,{x:tx,y:ty});
        if(!own)fizzle(to.x,to.y,prop[0],prop[1],{splash:slip});
        /* the Slip Away badge rides on the seal as it slides and pops off on its new tile (the canvas's effects review fix:
           it had stayed on the old tile, over the act that slid in) */
        if(slip){
          const aim=e.uid||c0?.aimUid;
          const mv=of('act_moved').find(x=>aim?String(x.uid)===String(aim):!abilityOn());
          if(mv){
            take(mv);const g=stoodAt(mv.uid);
            if(g){
              const c=g.card==='slippery_seal'&&abilityCue('slip',g,g);
              if(c)move(g,mv.stageIdx,g.side,{ability:abilityRoute(c,g,mv.stageIdx),spin:0,dur:.64,delay:.05,slide:true});
              else{
                decal(g.i,'puddle',g.cx,g.feet,g.s*1.2,3);
                add({k:'badge-slip',x:g.x+g.s-6,y:g.y+6,w:13,life:.12,z:47,s:rm?1:[[0,0],[.6,1.25,'back'],[1,1]]});
                move(g,mv.stageIdx,g.side,{arc:10,spin:0,dur:.5,badge:'badge-slip',slide:true});
              }
            }
          }
        }
        return 1.6;
      });
    }
    /* An Entrance ends with its Hype. */
    for(const e of of('act_settled')){
      take(e);
      const b=G0.find(x=>x.type==='burst_resolved'&&!used.has(x.id)&&String(x.uid)===String(e.uid)&&x.detail==='entrance');
      const r=acts.get(String(e.uid));
      if(r&&e.card==='bulldozer_beetle'&&abilityOn()){
        const g=geoOf(e.uid);
        // ActMoved names the victim, carries its destination and precedes the transit Cut. Read the old seat.
        const rival=x=>{const q=stoodAt(x.uid);return g&&q&&q.i===g.i&&q.side!==g.side;};
        const outcome=results(e);
        const mv=outcome.find(x=>x.type==='act_moved'&&rival(x));
        const hit=mv||outcome.find(x=>x.type==='act_cut'&&x.card===e.card&&rival(x));
        if(hit&&g.card===e.card){
          const q=stoodAt(hit.uid),c=abilityCue('push',g,q);
          if(c){
            c.blocked=!mv;
            if(mv){
              take(mv);
              // Another performer can be leaving this very seat in the same tick. Let it take off first.
              const lag=Array.from(movedNow.values()).some(l=>l.from?.i===mv.stageIdx&&l.side===q.side)?.53:0;
              c.at+=lag;
              effect('move',mv.id,()=>move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.49,delay:.34+lag,slide:true,spin:0})+1);
            }
          }
        }
      }
      if(b&&r){take(b);effect('entrance-hype',e.id,()=>entranceHype(r,Math.floor(b.amount/1000)));}
      const enc=G0.filter(x=>x.type==='act_encored'&&!used.has(x.id)&&x.card===e.card);
      if(enc.length){enc.forEach(take);effect('encore',e.id+':enc',()=>{enc.forEach(x=>encore(geoOf(x.uid)));return 1;});}
    }
    for(const e of of('pulse_resolved')){
      take(e);
      const pull=e.card==='kraken_tank'&&abilityOn();
      const mv=pull&&results(e).find(x=>x.type==='act_moved'&&x.stageIdx===e.stageIdx&&stoodAt(x.uid)?.side===other(e.side));
      for(const x of G0)if(!used.has(x.id)&&((x.type==='act_encored'&&x.card===e.card)||(x.type==='burst_resolved'&&String(x.uid)===String(e.uid))||(x.type==='act_moved'&&(pull?x===mv:e.card==='kraken_tank'))))take(x);
      effect('pulse:'+e.card,e.id,()=>pulse(e,pull?(mv?[mv]:[]):G0));
    }
    for(const e of of('spawn_resolved')){take(e);const g=geoOf(e.uid);spawns.push({side:e.side,stageIdx:e.stageIdx,g,t:T});}
    for(const e of of('finale_resolved')){
      take(e);
      const own=e.card==='strongman_otter'?movesFor(e):abilityOn()&&e.card==='fireworks_tower'?results(e):G0;
      for(const x of own)if(!used.has(x.id)&&x.card===e.card&&(x.type==='burst_resolved'||x.type==='act_cut'||x.type==='act_encored'))take(x);
      if(e.card==='strongman_otter')for(const x of own)if(x.type==='act_moved')take(x);
      effect('finale:'+e.card,e.id,()=>finale(e,own));
    }
    /* A Shield takes a Cut: the dome flashes, or shatters when it is used up (a moved body's on the stage it was moved
       to, where its flight lands: the toll's, or a Cut that follows its move). */
    for(const e of G0){
      if(e.type!=='act_cut')continue;
      const absorbed=Number((/absorbed=(\d+)/.exec(e.detail||'')||[])[1])||0;if(!(absorbed>0))continue;
      const broke=e.shieldBeforeMs>0&&absorbed>=e.shieldBeforeMs,kind=broke?'shield-break':'shield-block',L=landsAt(e);
      if(L){L.fns.push(land=>effect(kind,e.id+':sh',()=>{shieldHit(land,broke);return 1.2;}));armLanding(L);continue;}
      effect(kind,e.id+':sh',()=>{shieldHit(geoOf(e.uid),broke);return 1.2;});
    }
    /* What is left: a Cut, a Move, an Encore, a burst or a Crowd Pop of a card's own (a performer's, a toll's). A moved
       body's transit Cut is the ticket its landing tears (move), and another Cut it meets on the stage it was moved to
       plays where it lands; neither where it stood, which drew a second figure flinching there as it flew. */
    for(const e of of('act_cut')){take(e);if(/^kind=continuous_zone;/.test(e.detail||''))continue;
      const L=landsAt(e);if(L){if(e.card&&!L.ended){L.fns.push(land=>effect('cut',e.id,()=>{impact(land.cx,land.cy,{size:.6,dust:0,ring:false});cut(land,e.amount);return 1.2;}));armLanding(L);}continue;}
      /* a Cut that knocks its body out (a trait push that could not move it: the Beetle's entrance) tears its ticket and
         flinches nowhere: its exit launches its figure at once (exit, cause ko), and a flinch stood a second one there */
      const dep=departures.get(String(e.uid)),ko=!rm&&!!(dep&&dep.exit&&dep.exit.cause==='ko')&&G0.some(x=>x.type==='act_died'&&String(x.uid)===String(e.uid));
      const g=geoOf(e.uid);if(g)effect('cut',e.id,()=>{impact(g.cx,g.cy,{size:.6,dust:0,ring:false});if(!ko)cut(g,e.amount);else if(e.amount>=500)stub(g.cx,g.head-6,g.side);return 1.2;});}
    for(const e of of('act_moved')){take(e);const g=stoodAt(e.uid);if(g)effect('move',e.id,()=>move(g,e.stageIdx,g.side)+1);}
    for(const e of of('act_encored')){take(e);const g=geoOf(e.uid);if(g)effect('encore',e.id,()=>encore(g));}
    for(const e of [...of('burst_resolved'),...of('crowd_pop_resolved')]){
      take(e);const g=e.uid?geoOf(e.uid):null,i=e.stageIdx==null?(g?g.i:0):e.stageIdx,side=e.side||(g?g.side:'you'),h=halfOf(i,side),n=Math.floor((Number(e.amount)||0)/1000);
      if(n>0)effect('crowd-pop',e.id,()=>crowdPop(i,side,g?g.cx:h.cx,g?g.head-8:h.cy,n,{plaque:e.type==='crowd_pop_resolved'}));
    }
    /* The exits: each body that died in this moment, by how it left; a body its move ended, where its flight lands. */
    for(const e of of('act_died')){
      take(e);
      const uid=String(e.uid),r=gone.find(q=>q.uid===uid)||acts.get(uid)||{uid,side:e.side||'rival',stageIdx:e.stageIdx||0,type:'performer'};
      const g=lastGeo.get(uid)||geoOf(uid),dep=departures.get(uid)||null,kind=d=>r.type==='attraction'?'attraction-ends':r.unit?'unit-ends':'exit:'+(d&&d.exit?d.exit.cause:'natural');
      /* A LANDING OUTLIVES ITS ACT (the owner's video of 16 Dec 2026, the web game on the new board: "when the dog gets
         pushed to the left stage, before it reaches there, a dog starts performing there. So you see two dogs for a
         couple of frames"): a body a moment before moved and still on its way, whose Show Time runs out before it lands
         (his Drumroll Dog, which the Shove's 4 s Cut and the move's 2 s toll left 0.35 s), is ended from then on, and its
         exit waits for its landing as the exit of a body its move ends does. It had played at once where the board had
         seated the body, its still figure standing there for the rest of the flight while its flying figure came down
         onto it. */
      let L=movedNow.get(uid);
      if(!L){const q=landings.get(uid);if(q&&!q.done){q.ended=true;L=q;}}
      if(L&&L.ended){
        /* (its departure as the board holds it by then: the death may come in before the snapshot that drops the body) */
        L.fns.push(land=>{const d=dep||((lastM&&lastM.departures)||[]).find(x=>x&&x.reason==='bow-out'&&String(x.instanceId)===uid)||null;effect(kind(d),e.id,()=>exit(r,d,land,true));});
        armLanding(L);continue;
      }
      effect(kind(dep),e.id,()=>exit(r,dep,g));
    }
    /* a moved body nothing waits for has no landing to keep */
    for(const L of movedNow.values())if(!L.fns.length&&!L.claimed&&landings.get(L.uid)===L)at(1.5,()=>{if(!L.done&&!L.claimed)runLanding(L,null);});
  }

  /* ---------- the steady things: the pump, the notes, the wisps ---------- */
  function steady(){
    if(rm||!G)return;
    if(T>=pumpAt){
      pumpAt=T+1.4;
      for(const i of openStages())for(const side of ['you','rival']){
        let best=null;for(const r of acts.values())if(r.stageIdx===i&&r.side===side&&!r.entering&&r.rate>0&&(!best||r.rate>best.rate))best=r;
        if(!best)continue;const g=geoOf(best.uid);if(!g)continue;
        /* the canvas's pumping since v63: a pool of light swells under the act; no applause stars over its face (D-210's
           +N flow carries the numbers) */
        effect('pumping',best.uid,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.1,life:.5,z:-2,blend:'lighter',a:[[0,0],[.2,.55],[1,0]],cos:true,amb:true});return 1.4;});
      }
    }
    for(const r of acts.values()){
      /* (nothing steady plays under a shut curtain: THE CURTAIN OVER ITS STAGE) */
      if(r.entering||shut[r.stageIdx])continue;
      if(r.steps>0&&r.lit>0&&!(r.startledUntil>lastClock)){
        const gap=Math.max(.25,.9-.6*r.lit/Math.max(1,r.steps));
        if(!(r.noteAt>T)){r.noteAt=T+gap;const g=geoOf(r.uid);if(g)add({amb:true,k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:R(9,13),vy:R(-38,-26),vx:R(-10,10),sway:18,ph:R(0,6),life:1.4,z:43,a:[[0,0],[.15,GOLD_SOFT],[.75,GOLD_SOFT],[1,0]],rot:R(-.3,.3),cos:true});}
      }
      if(r.sneak&&!(r.wispAt>T)){r.wispAt=T+.9;const g=geoOf(r.uid);if(g)add({k:pick(['sneak-wisp-1','sneak-wisp-2']),x:g.cx+R(-4,4),y:g.feet-2,w:g.e*1.15,life:1.8,z:3,vx:R(-6,6),sx:[[0,.8],[1,1.15]],a:[[0,0],[.3,.85],[1,0]],cos:true,amb:true});}
      if(r.ampSource&&!(r.ampAt>T)){r.ampAt=T+1;for(const q of ampTargets(r)){const L=ampLink(r,q);if(!L)continue;
        add({k:'note-1',x:L.at(0)[0],y:L.at(0)[1],w:9,life:.7,z:31,path:u=>(ampLink(r,q)||L).at(u),pe:'io',a:[[0,0],[.15,GOLD_SOFT],[.85,GOLD_SOFT],[1,0]],cos:true});}}
    }
    for(const z of zones.values()){
      if(z.kind!=='cut'||!(z.until>lastClock)||z.puffAt>T||shut[z.stageIdx])continue;z.puffAt=T+.7;
      const h=halfOf(z.stageIdx,other(z.owner));add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:h.x+R(20,h.w-20),y:h.y+R(24,h.h-24),w:R(22,32),vx:R(-4,4),vy:R(-5,5),life:2.2,z:30,a:[[0,0],[.2,.45],[.8,.4],[1,0]],cos:true,amb:true});
    }
  }

  /* ---------- one frame ---------- */
  function frame(S){
    if(dead||!S)return;
    const now=Number(S.now)||performance.now();
    /* THE PACE and THE CAP (rivals-route-park.js): the effects draw on the board's frames, 60 a second on a faster
       screen and every frame of a slower one (the owner, 2026-12-05: "We should try our best to have it at 60 fps on all
       devices. But the base minimum is 30 fps"), the board's clock asked (park.paced) so both draw on the same frames;
       the time between is played on the next draw */
    const vs=Number(S.vsync)||0,per=Number(S.pace)||0;if(!(park&&typeof park.paced==='function'?park.paced(now,vs,per):paceStep(ownPace,now,vs,per)))return;
    /* THE CALM'S SECOND STEP (rivals-route-park.js): on a board that asks for it, every second frame of the board's is
       left to the next, which plays the time of both; never while a drag's aim is up (it follows the finger) or on the
       frame the board's layout changed */
    if(!S.rm&&!aim&&park&&typeof park.effectsHalf==='function'&&park.effectsHalf()&&!(S.G&&G&&(S.G!==G||S.G.ver!==gVer))){halfOdd=!halfOdd;if(halfOdd){stats.halved++;return;}}
    stats.frames++;
    /* A long gap (a tab in the background) is not played through; a slow frame is, up to 0.1 s at a time. */
    const gapMs=lastNow?now-lastNow:1e9;
    let dt=lastNow?Math.min(.1,Math.max(0,(now-lastNow)/1000)):0;lastNow=now;
    const wasRm=rm;rm=!!S.rm;
    /* Reduce Motion switched on mid-effect: what was flying goes, what stands becomes its still frame. */
    if(rm&&!wasRm){for(const p of parts){if(p.dead)continue;if(p.cos||p.flying||(p.draw&&p.draw._fig))kill(p);else rmStill(p);}CT.clear();}
    const moved=!!(S.G&&(S.G!==G||S.G.ver!==gVer));
    /* (the board drawn at another density from this frame: THE PHONE THAT STALLS, DRAWN AT 1X, and THE ADAPTIVE STEPS
       of rivals-route-park.js, which go back up as well) */
    if(!moved&&G&&fxDensity()!==DPR)place(G);
    if(moved){G=S.G;gVer=G.ver;place(G);railCache.clear();
      /* (a body the board has just seated on another stage: where it stood, for its move: THE BODY STAYS WHERE IT STOOD) */
      for(const uid in (G.by||{})){const was=lastGeo.get(uid);if(was&&was.i!==G.by[uid].stage)movedFrom.set(uid,{g:was,t:T});geoOf(uid);}
      if(movedFrom.size)for(const [uid,w] of movedFrom)if(T-w.t>2)movedFrom.delete(uid);}
    if(!G)return;
    lessonHide=S.lesson&&Array.isArray(S.lesson.hide)?S.lesson.hide.map(Number).filter(i=>i>=0&&i<3):[];
    /* the curtains as the board draws them this frame (THE CURTAIN OVER ITS STAGE) */
    readCovers(now);
    if(hold>0){const h=Math.min(hold,dt);hold-=h;dt-=h;}
    T+=dt;frames++;
    if(S.clockMs!=null)lastClock=Number(S.clockMs)||lastClock;
    /* read again when a rival's card comes onto the board (S.unseen: the cards the board holds back until they spawn) */
    if(S.m&&(S.m!==lastM||(S.unseen||null)!==lastUnseen)){lastM=S.m;mSeq++;lastUnseen=S.unseen||null;try{ingest(S.m,S);}catch(error){report(error);}}
    /* (THE GIFT BOX FROM THE DROP: a card dropped is a tile more, a new layout) */
    spawnAlpha=S.spawnAlpha||null;
    if(moved)try{boxScan();}catch(error){report(error);}
    showTell(moved);
    try{steady();standDownAmpLinks();aimChase();}catch(error){report(error);}
    for(let k=0;k<timers.length;k++){const t=timers[k];if(t.at<=T+CLOCK_EPS&&t.frame!==frames){timers.splice(k--,1);const prev=CUR,ps=snap;CUR=t.ctx;snap=!!t.snap;try{t.fn();}catch(error){report(error);}finally{CUR=prev;snap=ps;}}}
    step(dt);
    /* (the floor alone is not drawn here: THE FLOOR UNDER THE FIGURES, ctUnder) */
    const busy=live>liveUnder||statusAny();
    ctFrame=[];
    /* THE CALM MARKS' PACE: a canvas holding only marks that stand or glow (an Amp's beads, the ice, a field) is drawn
       again at most about 30 times a second, as the scenery is (rivals-route-park.js, THE SCENERY'S PACE); anything that
       plays draws on every frame */
    if(busy){
      /* (on the very frames the board draws its scenery, so a frame between changes nothing on either; on its own pace where
         the board says nothing) */
      const sa=pv('sceneAt'),due=(typeof sa==='number'?sa===now:now-marksAt+gapMs>MARKS_MS)||now-marksAt>=100;
      if(lit&&!moved&&!due&&calmMarks())stats.calm++;else{show(true);draw();marksAt=now;}
    }
    else if(lit){clear();prevBox=null;stats.drawn=0;show(false);}
    try{ctUnder(ctFrame);}catch(error){report(error);}
    try{abilityFrame();}catch(error){report(error);}
    try{tlFrame();}catch(error){report(error);}
    try{ctMid(ctFrame);}catch(error){report(error);}
  }
  /* Whether the next frames have anything to play or draw (rivals.js keeps its frame writer running while they do, a held
     or ended board included, 2026-11-24): a particle, a status, or an effect still due. */
  function busy(){return !dead&&(abilities.length>0||live>0||timers.length>0||statusAny());}
  /* THE CALM MARKS' PACE (2026-11-28; the owner's iPhone 13 Pro hot and its battery 24% -> 6% in under ten minutes on the
     park board): what the canvas holds when nothing plays -- an Amp's beads of light (their glow running along the arc at
     about one wave a second; a dense board's three links are about 150 small copies a frame), a Freeze's ice, a field on
     a half -- changes by less than one of its 33 glow steps between two frames of a 60 Hz screen, so it is drawn again
     when the next frame would come more than MARKS_MS after its last draw: on every second frame there, on every frame of
     a phone under about 58 a second. Not calm, so drawn on every frame as before: any particle (every effect a play or a
     Trick makes), a drag's aim, a Trick the game's engine draws, a locked cast's reticle, a Freeze's ice still growing, a
     field still fading in, a body entering or sliding, the board's geometry changed this frame, a pop. */
  const MARKS_MS=34;
  function calmMarks(){
    if(aim||CT.size||rmFades.length)return false;
    if(live>liveUnder)for(const p of parts)if(!p.dead&&!p.amb&&!p.under)return false;
    for(const c of casts.values())if(!c.done&&c.pendingNow)return false;
    for(const z of zones.values())if(z.until>lastClock&&!rm&&T-z.t0<.5)return false;
    for(const r of acts.values()){
      if(r.entering)return false;
      if(r.frozenUntil>lastClock&&!rm&&r.iceAt!==undefined&&T-r.iceAt<.3)return false;
      if(pv('sliding',r.uid))return false;
    }
    return true;
  }
  function statusAny(){
    if(aim)return true;
    if(CT.size)return true;
    if(casts.size)for(const c of casts.values())if(!c.done&&c.pendingNow&&(c.aimUid||rm)&&!shut[c.stageIdx])return true;
    if(rmFades.length)return true;
    if(zones.size)for(const z of zones.values())if(z.until>lastClock&&!shut[z.stageIdx])return true;
    for(const r of acts.values())if(!shut[r.stageIdx]&&(r.frozenUntil>lastClock||r.startledUntil>lastClock||(r.ampSource&&!r.entering)))return true;
    return false;
  }
  function destroy(){
    if(dead)return;dead=true;try{win.removeEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
    if(abilityShown)surf.abilityFrame([],0);
    if(gripping)pv('abilityMeters',false);
    abilities.length=abilityList.length=0;discos.clear();beadWork=null;
    parts=[];timers=[];live=0;liveUnder=0;casts.clear();acts.clear();zones.clear();boxes.clear();
    if(park&&typeof park.giftBoxes==='function')pv('giftBoxes',false);
    for(const el of ampLayers)try{el.style.visibility='';}catch(_){}
    ampLayers.clear();
    try{cv.remove();}catch(_){}
    CT.clear();try{if(UV)UV.remove();}catch(_){}
    for(const L of TLL.values())try{L.el.remove();L.el.width=0;L.el.height=0;}catch(_){}
    TLL.clear();
    try{if(MV)MV.remove();}catch(_){}
    /* THE CANVASES GIVEN BACK (2026-12-03, the park board's own): at no size they hold no pixels, where taken out of the
       page they kept them (on an iPhone, in WebKit's GPU process) until the page's garbage was next collected, beside
       the next match's or the next card replay's */
    for(const c of [cv,UV,MV])if(c)try{c.width=0;c.height=0;}catch(_){}
    try{if(board.getAttribute('data-parkfx'))board.removeAttribute('data-parkfx');}catch(_){}
  }
  return Object.freeze({
    frame,destroy,busy,
    /* whether an act's row (level circle and Show Time bar) is held back: a moved act not yet landed at its new tile
       (an entrance holds none, owner 2026-12-01: "have the level and showtime progress always show") */
    rowsOff(uid){
      uid=String(uid);const u=rowsUntil.get(uid);
      if(u!=null){if(T<u&&!rm)return true;rowsUntil.delete(uid);return false;}
      return false;
    },
    /* the HUD's moments (rivals.js, Match.parkHud): affordable, drawn, aim, illegal, no-energy, energy; answers whether it
       played (the document plays its own where it did not) */
    hud,
    /* What the suites read: what played (by kind and id), the particle and status counts, the budget's refusals, the
       canvas, and the calls the park board's view did not offer; clock is the effects' own time (s), which every particle's
       age keeps to, so a suite can time a moment on it however far apart a loaded runner's frames fall. Nothing here
       changes what plays. */
    stats(){const alive=parts.filter(p=>!p.dead);return {abilities:Object.assign({},abilityCounts),abilityActive:abilities.map(c=>[c.kind,c.age]),tickets:TIX.map(q=>[+q.t.toFixed(3),q.i]),props:alive.filter(p=>p.age>=0&&/^(prop-|crate$)/.test(p.k||'')).map(p=>({k:p.k,x:p.x,y:p.y,a:p._a})),figures:alive.filter(p=>p.age>=0&&p.draw&&p.draw._fig).map(p=>({uid:p.draw._uid||null,z:p.z||0,x:p.fol&&p._X!=null?p._X:p.x,y:p.fol&&p._Y!=null?p._Y:p.y,rides:!!p.fol,flying:!!p.flying,stood:!!p.stood,clip:p.draw._clip||null,kept:p.kept||null,fb:p._fb?p._fb.map(v=>+v.toFixed(1)):null,dk:p._dk?+p._dk.toFixed(4):null,k:p._k==null?null:+p._k.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      /* the pieces that ride a spot (follow: an entrance's with its act's tile, an exit's with the spot its act keeps): each
         one's spot, where it is drawn, the size it is drawn at against its spot's at the start (fk), and how much of it
         shows now that spot is (or is no longer) there */
      rides:alive.filter(p=>p.age>=0&&p.fol).map(p=>{const f=p.fol();return {k:p.k||null,uid:p.fol.uid||null,fig:!!(p.draw&&p.draw._fig),of:p.draw&&p.draw._uid||null,x:p._X==null?null:+p._X.toFixed(1),y:p._Y==null?null:+p._Y.toFixed(1),dy:+f[1].toFixed(1),fk:+f[2].toFixed(3),shown:f[3]===undefined?1:+f[3].toFixed(3)};}),
      /* (THE GIFT BOX FROM THE DROP: each waiting box, its tile's body, its place, width, age and drawn opacity) */
      boxes:[...boxes.values()].filter(p=>!p.dead).map(p=>({uid:p.box,x:+p.x.toFixed(2),y:+p.y.toFixed(2),w:+p.w.toFixed(2),age:+p.age.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      puffs:alive.filter(p=>p.age>=0&&/^stink-puff/.test(p.k||'')).map(p=>({x:p.x,y:p.y,a:p._a})),played:Object.assign({},stats.played),log:stats.log.slice(),celebrated:stats.celebrated.slice(),stormed:stats.stormed.slice(),sounds:stats.sounds.slice(),particles:live,aim:aim?{stage:aim.stage,uid:aim.uid}:null,aimRing:aim&&aim.uid?aimRing:null,reticles:reticles.slice(),chase:alive.filter(p=>p.chase&&p.age>=0).map(p=>({x:p.x,y:p.y})),shakes:stats.shakes,
      gold:alive.filter(p=>p.trace==='gold'&&p.age>=0&&p._a>0).map(p=>({x:p.x,y:p.y,k:p._k==null?null:+p._k.toFixed(3)})),moving:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).length,lifeMax:Math.max(0,...alive.filter(p=>!p.hold).map(p=>p.life||0)),movingKinds:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).map(p=>(p.k||'draw')+(p.fx?'@'+p.fx.kind:'')),stars:alive.filter(p=>/^applause-star/.test(p.k||'')).length,statuses:statusDraws,drawn:stats.drawn,peak:stats.peak,refused:stats.refused,
      decals:decals.map(l=>l.filter(p=>!p.dead&&p.age<p.life).length),perEffectPeak:Math.max(0,...[...effectCounts.values()].map(c=>c.peak)),frames:stats.frames,halved:stats.halved,calm:stats.calm,clock:+T.toFixed(3),error:stats.error||null,
      /* THE CURTAIN OVER ITS STAGE: the curtains this frame (k: how far shut), what a shut stage stopped or refused, and the
         frames' wipes off a curtain */
      curtain:{covers:covers.map(c=>({i:c.i,k:+c.k.toFixed(3)})),shut:shut.slice(),curtained:stats.curtained,wiped:stats.wiped},
      /* THE TRICK LOOKS: lists told the Surface, refused, performers drawn on the look canvases, missed (the view drew none), on a carried body */
      looks:{on:tlOk===true,told:stats.tlTold||0,refused:stats.tlRefused||0,figs:stats.tlFigs||0,miss:stats.tlMiss||0,carried:stats.tlCarried||0},
      amp:ampBeads.map(l=>({from:l.from,to:l.to,a:l.a,b:l.b,pts:l.pts})),missing:[...missing].sort(),rm,canvas:cv.isConnected?{w:FW,h:FH,dpr:DPR,visible:lit,box:[BX,BY,cv.width,cv.height],grid:[FL,FT,W,H]}:null,
      /* the Tricks the game's Trick engine draws (THE OLD THEME'S TRICKS): each with its box (board px, null for the whole
         board), the body it points at and the stage a Shove sends it to (ctScene: where the engine will send it), its hold
         and when the last body it took left after the impact (ctBodiesGone), and the canvas under the figures */
      classic:[...CT.values()].map(q=>({id:q.id,caster:q.caster,stage:q.stage,hit:q.hitT!=null,t:q.t==null?null:+q.t.toFixed(3),rect:q.rect?q.rect.map(v=>+v.toFixed(1)):null,way:q.way||null,koTo:q.koTo==null?null:q.koTo,punch:q.punch==null?null:q.punch,ko:!!q.ko,
        aim:q.aimGeo&&q.aimGeo.uid!=null?String(q.aimGeo.uid):q.aimUid!=null?String(q.aimUid):null,sendTo:q.sendTo==null?null:q.sendTo,
        /* (where its dial and glove stand on the board, the body's middle at rest as the scene read it: THE AIM RIDES THE
           PERFORMER) */
        at:q.aimAt?{uid:q.aimAt.uid,x:+q.aimAt.x.toFixed(1),y:+q.aimAt.y.toFixed(1),s:+q.aimAt.s.toFixed(1)}:null,
        hold:q.hold?+q.hold.toFixed(3):0,gone:q.bodiesGoneT!=null&&q.hitT!=null?+(q.bodiesGoneT-q.hitT).toFixed(3):null})),
      under:UV&&UV.isConnected?{lit:uLit,scene:uScene,w:UV.width,h:UV.height,left:UV.style.left,top:UV.style.top,floor:uFloor.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:stats.floorKept}:null,
      /* (pfx-m, THE SPEAKER UNDER THE MARKS: whether it shows, whether it is a layer of the scene, its size and place,
         the engine's speakers and the park's own it holds) */
      mid:MV&&MV.isConnected?{lit:mLit,scene:mScene,w:MV.width,h:MV.height,left:MV.style.left,top:MV.style.top,after:!!(MV.previousElementSibling&&MV.previousElementSibling.classList.contains('pk-fig')),held:mHeld.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:mKept}:null,casts:casts.size,born:born.slice(),ready:usable(page),bitmap:usable(page)&&typeof ImageBitmap==='function'&&page.img instanceof ImageBitmap,
      /* the Kraken Tank's tentacle: whether its sheet was asked for, and each arm as drawn (painted or stroked, its slices, its
         line from the coil's top every 4 px, sampled from the very curve it was drawn along; an arm not drawn yet is not listed:
         a still is clear on the frame it is made, as it fades in from nothing, THE PICTURES' CLOCK) */
      arm:armPic?(usable(armPic)?'ready':armPic.failed?'failed':'asked'):null,
      kraken:alive.filter(p=>p.kraken&&p.age>=0&&p.arm!==undefined).map(p=>{const A=p.arm;if(!A)return {painted:false,tip:{x:p.kraken.x,y:p.kraken.y}};const pts=[];for(let s=0;s<=A.len;s+=4){const q=A.line.at(s);pts.push([+q.x.toFixed(1),+q.y.toFixed(1)]);}
        return {painted:true,env:p.uFix!==undefined?+rmEnv(p).toFixed(3):1,slices:A.n,len:+A.len.toFixed(1),run:+A.run.toFixed(1),segs:A.segs,coil:+A.coil.toFixed(3),top:[+A.top.x.toFixed(1),+A.top.y.toFixed(1)],tip:{x:p.kraken.x,y:p.kraken.y},pts};})};},
    canvas:cv
  });
}

/* ============================== the match end (drawn with the end screen) ============================== */
/* Victory: a fireworks storm and confetti (no crown medallion since 2026-12-10). Defeat: the lights dim and the house curtain
   falls slowly. Draw: half and half. This draws on a canvas of its own over the element it is given, in front of
   everything there (o.z; rivals.js: over the whole match screen), and takes itself down at its end.
   A defeat's curtain CLOSES ON THE MATCH and OPENS ON THE END SCREEN (owner, 2026-11-25: it had been drawn behind the
   result's words, like a background): it falls over the board the match ended on, which still stands and draws, settles
   at the floor, and at END_SHUT, closed and still, o.closed() is called once, from the frame that drew it shut, for the
   end screen to be put behind it; it holds a beat and rolls up from END_OPEN onto the end screen, gone 0.62 s later. A
   draw's half curtain does the same over the rival's half while the player's half celebrates (its last sparks fade as
   the end screen rises there at the shut).
   A victory's curtain (o.closes; the owner, 2026-11-28: "Let's have full screen curtain when you win as well. Just like
   loss. At the end of the match before the result screen") closes on the match and opens on the end screen the same
   way, in the player's blue (the won stage's curtain is the winner's colour), and its celebration plays over the end
   screen from the opening, for about 4 s more. Without o.closes a victory has no curtain: its celebration plays over the
   arriving end screen for about 4 s from the start (a result painted at once). Its confetti is thrown from o.anchor
   ({x, y} in the element's css px, or a function answering it, asked as the celebration starts: rivals.js names the
   result's own gap, between its verdict and its board), else from the middle; a draw's from the middle of its open
   half. NO MEDALLION (the owner, 2026-12-10: "When you win, a seal/stamp comes on the screen and stays on the game
   ended screen for a couple of seconds ... Remove it. No need for that extra clutter"): the crown medallion that stood
   at that point, with its gold glow and the flare as it landed, is drawn by no end; the storm and the confetti are as
   they were. o.flip mirrors a draw's halves for a right-to-left result, whose rival stands on the left.
   Answers {destroy, canvas, shutAt, openAt, life} (the times in s from its start, the beat after the shut counted
   from the shut), shut() (the late shut: a curtain no frame has drawn shut yet is drawn shut
   now, in the caller's task) and endsIn() (ms until it takes itself down).
   The shut is always drawn (2026-11-25, batch 1076): on a page whose frames stalled over it (a slow phone; a loaded
   test runner), the end screen was put behind a curtain still standing where its last frame left it, and the next
   frame, already past END_OPEN, rolled it up at once. The first frame at or past END_SHUT, or shut(), draws the
   curtain closed and still and the show goes on from the shut, so the end screen is always put behind a curtain that
   is down, and the curtain always holds its beat before it opens. */
const END_FALL=2.1,END_SHUT=2.6,END_OPEN=2.85;
function endShow(opts){
  const o=opts||{},host=o.root;if(!host||!host.appendChild)return {destroy(){}};
  const art=typeof o.art==='function'?o.art:DEFAULT_ART,rm=!!o.rm,result=o.result==='win'||o.result==='loss'||o.result==='draw'?o.result:'draw';
  const doc=host.ownerDocument||document,win=doc.defaultView||globalThis;
  const page=picture(art(ATLAS_PAGE)),sheet=picture(art(SHEET6.src));
  const cv=doc.createElement('canvas');cv.className='pfx-end';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-end',result);
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:'+(Number.isInteger(o.z)?o.z:60)+';';
  host.appendChild(cv);
  const w=host.clientWidth||390,h=host.clientHeight||844,dpr=Math.min(BUDGET.dpr,Number(win.devicePixelRatio)||1);
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  /* a curtain's show is as long as its fall, its shut beat and its roll up (the valance fades with the last of it); a
     victory's celebration plays 4.3 s, from the curtain's opening where one closes on the match (c0) */
  const curtain=result!=='win'||o.closes===true,shutAt=rm?0:END_SHUT,c=cv.getContext('2d'),P=[];
  const c0=curtain&&result==='win'&&!rm?END_OPEN:0,life=rm?.6:result==='win'?c0+4.3:curtain?END_OPEN+.75:4.3,openAt=rm?life-.75:END_OPEN;
  /* t0 moves once, at a late shut (frame) */
  let shut=false,t0=performance.now();
  const S6=(k,x,y,s)=>{const i=SHEET6.names.indexOf(k);if(i>=0&&usable(sheet))c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,x-s/2,y-s/2,s,s);};
  const glow=(x,y,s,col,a)=>{const f=FRAMES['fx-glow'];if(!f||!usable(page))return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s);c.restore();void col;};
  const halfShow=result==='draw',flip=!!o.flip;
  /* a draw's open half, the player's (the left; the right, right to left), where its celebration plays: the curtain
     falls over the other half */
  const openX=halfShow?(flip?w/2:0):0,openW=halfShow?w/2:w;
  /* A draw's celebration plays in the player's open half, its confetti thrown from the middle of it, high over its
     stages (2026-11-30: it had stood in the middle of the screen, across the curtain's edge as it fell); its confetti
     and bursts are kept to that half: their sparks had flown onto the closed curtain. */
  let cx=halfShow?openX+openW/2:w/2,cy=halfShow?h*.25:h*.42,placed=false;
  /* where the confetti flies from: o.anchor, asked as the celebration starts where it is a function (a closing
     victory's end screen is put behind the curtain at its shut); a draw's from its open half */
  const place=()=>{placed=true;let A=o.anchor;if(typeof A==='function'){try{A=A();}catch(_){A=null;}}A=A||{};
    cx=halfShow?openX+openW/2:Number.isFinite(A.x)?A.x:w/2;cy=Number.isFinite(A.y)?A.y:halfShow?h*.25:h*.42;for(const p of P){p.x=cx;p.y=cy;}};
  if(!rm&&result!=='loss')for(let k=0;k<(halfShow?20:56);k++){const a=R(0,TAU),v=R(160,320);P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:pick(['confetti-a','confetti-b','confetti-c']),s:R(9,15),d:1+R(0,.08)});}
  if(typeof o.anchor!=='function')place();
  /* a victory's storm of big bursts over the screen (the canvas's effects review fix: a few small rings in the sky band) */
  const BURSTS=[];if(!rm&&result!=='loss')for(let k=0;k<(halfShow?4:10);k++){const n=16,a0=R(0,TAU);BURSTS.push({t0:1+k*.22,x:(halfShow?(flip?R(.58,.92):R(.08,.42)):R(.12,.88))*w,y:(k%3===0?R(.1,.25):R(.25,.7))*h,sp:[...Array(n)].map((_,m)=>({a:a0+m/n*TAU,v:R(90,150)}))});}
  const spark=(x,y,s,a)=>{const f=FRAMES['fx-sparkle-gold'];if(!f||!usable(page)||a<=0)return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s*f[4]/f[3]);c.restore();};
  /* THE CURTAIN, DRAWN (owner, 2026-11-28: "A cleaner, more modern curtain everywhere (also the one which opens on the
     whole screen when you lose, etc)"): the house curtain in the won stage's red (a victory's in the player's blue),
     drawn by the park board's module
     (o.curtain, ParkBoard.curtain) at the canvas's own pixels in its three pieces, each made by the first frame that
     shows it and kept: its cloth, which each frame copies down to the foot, pixel for pixel, its gold hem along the
     foot and its swags along the top. Without it (no park module: never, as the two load together), a plain red
     cloth. */
  let cur=null;const blue=result==='win';
  if(curtain&&typeof o.curtain==='function'){try{cur=o.curtain(result==='draw'?w/2:w,h,dpr,{side:blue?'you':'rival',s:w/390,fold:40,vh:62,hem:5});}catch(_){cur=null;}}
  let raf=0,dead=false,lastT=0;
  /* one picture of the show at now: a curtain past its shut that no frame has drawn shut yet is drawn at the shut, and
     the show goes on from there */
  const frame=now=>{
    let t=(now-t0)/1000;
    if(curtain&&!shut&&t>shutAt){t0=now-shutAt*1000;t=shutAt;}
    c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.clearRect(0,0,w,h);
    /* (a victory's curtain is up by openAt + .62 s, and its celebration plays on alone) */
    if(curtain&&(rm||t<openAt+.65)){
      /* the curtain unrolls in place from under its valance, which unrolls from the top edge where it hangs (nothing
         slides in from above the screen), its gold hem along its foot; it holds, then rolls up again
         (the canvas's effects review fix: the valance had slid in from above and the curtain had faded away see-through) */
      const half=result==='draw',x0=half&&!flip?w/2:0,ww=half?w/2:w,fall=END_FALL,rise=openAt;
      /* it falls the screen's full height and settles a little at the floor (the canvas's match-defeat) */
      const k=rm?1:t<fall?Math.min(1.02,EZ.in(t/fall)*1.02):t<rise?1+Math.sin(Math.min(1,(t-fall)/.5)*PI)*-.012:1-EZ.in(Math.min(1,(t-rise)/.62));
      c.globalAlpha=rm?.6:.6*Math.min(1,t/.6)*(t>rise?Math.max(0,1-(t-rise)/.6):1);c.fillStyle='#05020c';c.fillRect(x0,0,ww,h);c.globalAlpha=1;
      const foot=k*h,hh=cur?cur.hemH:6;
      if(foot>1){
        if(cur){const cut=Math.min(h,foot-hh*.5);if(cut>0)c.drawImage(cur.cloth,0,0,cur.cloth.width,cut*cur.cloth.height/h,x0,0,ww,cut);c.drawImage(cur.hem,x0,foot-hh,ww,hh);}
        else{c.fillStyle=blue?'#0e348a':'#7a0c24';c.fillRect(x0,0,ww,foot);}
        /* the cloth's light: darker under the valance, a little at its foot; and its shadow on what it falls over */
        const sh=c.createLinearGradient(0,0,0,Math.max(1,foot));sh.addColorStop(0,'rgba(20,0,10,.55)');sh.addColorStop(.25,'rgba(20,0,10,0)');sh.addColorStop(1,'rgba(40,0,15,.22)');
        c.fillStyle=sh;c.fillRect(x0,0,ww,Math.max(0,foot-hh*.35));
        if(foot<h){const g=c.createLinearGradient(0,foot,0,foot+26);g.addColorStop(0,'rgba(5,2,12,.55)');g.addColorStop(1,'rgba(5,2,12,0)');c.fillStyle=g;c.fillRect(x0,foot,ww,26);}}
      if(cur){const th=cur.topH,u=rm?1:EZ.out(Math.min(1,t/.45)),a=rm?1:t>rise+.4?Math.max(0,1-(t-rise-.4)/.22):1;
        c.save();c.globalAlpha=a;c.beginPath();c.rect(x0,0,ww,th*u);c.clip();c.drawImage(cur.top,x0,0,ww,th);c.restore();}
    }
    if(result!=='loss'&&t>=c0){
      if(!placed)place();
      /* a draw's celebration stays in its open half: nothing of it is drawn on the curtain */
      c.save();if(halfShow){c.beginPath();c.rect(openX,0,openW,h);c.clip();}
      /* a closing victory's celebration runs on its own clock (tc) from the curtain's opening: its storm and its
         confetti, and no medallion (2026-12-10, above) */
      const tc=t-c0;
      for(const B of BURSTS){const u=tc-B.t0;if(u<0||u>1.3)continue;if(u<.45)glow(B.x,B.y,80*(1-u/.45)+20,'gold',.85*(1-u/.45));
        const e=(1-Math.exp(-1.7*u))/1.7;for(const q of B.sp)spark(B.x+Math.cos(q.a)*q.v*e,B.y+Math.sin(q.a)*q.v*e+35*u*u,13*(u<.15?.4+u*4:1-u*.5),u<.8?1:Math.max(0,1-(u-.8)/.5));}
      /* the confetti flies on the time since the last frame, as it was tuned at 60 a second (a step of .016 s, its
         drag .985 a step), so it falls alike at 30, 60 or 120 frames a second (2026-11-24: it stepped .016 s a frame,
         twice as fast on a 120 Hz screen and half as fast on a phone at 30) */
      if(!rm){const step=Math.min(.1,Math.max(0,t-lastT)),drag=Math.pow(.985,step/.016);
        for(const p of P){const u=tc-p.d;if(u<0)continue;p.vy+=240*step;p.vx*=drag;p.vy*=drag;p.x+=p.vx*step;p.y+=p.vy*step;c.globalAlpha=Math.max(0,1-u/1.6);S6(p.k,p.x,p.y,p.s);}}
      c.restore();c.globalAlpha=1;}
    lastT=t;
    /* shut: the frame that drew the curtain closed and still at the floor says so, once */
    if(curtain&&!shut&&t>=shutAt){shut=true;try{o.closed?.();}catch(_){}}
    return t;
  };
  /* (THE CAP, rivals-route-park.js: 60 frames a second on whole display frames of a faster screen, every frame of a
     slower one, by the frame writer's period, o.vsync; the show's time runs on the clock, so a frame skipped is played
     on the next. THE DISPLAY'S OWN PACE: the frame period the match ended at, o.pace, where the writer hands one) */
  const pace=paceClock();
  const tick=()=>{if(dead)return;const now=performance.now(),vs=typeof o.vsync==='function'?Number(o.vsync())||0:0,per=typeof o.pace==='function'?Number(o.pace())||0:0;
    if(!paceStep(pace,now,vs,per)){raf=win.requestAnimationFrame(tick);return;}
    const t=frame(now);if(t<life)raf=win.requestAnimationFrame(tick);else destroy();};
  /* the late shut: drawn closed now, whatever the frames have done (frame says closed() from it) */
  const shutNow=()=>{if(dead||!curtain||shut)return;const now=performance.now();if((now-t0)/1000<shutAt)t0=now-shutAt*1000;frame(now);};
  function destroy(){if(dead)return;dead=true;try{win.cancelAnimationFrame(raf);}catch(_){}try{cv.remove();}catch(_){}try{cv.width=0;cv.height=0;}catch(_){}}
  raf=win.requestAnimationFrame(tick);
  return {destroy,canvas:cv,shutAt:curtain?shutAt:null,openAt:curtain?openAt:null,life,shut:shutNow,endsIn:()=>t0+life*1000-performance.now()};
}

const ParkFx=Object.freeze({
  /* The pictures the effects need (their atlases), resolved by the park board's table. */
  assetsFor(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return PICS.map(p=>art(p));},
  /* Fetches and decodes them; answers once each is decoded or has failed. */
  prepare(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return Promise.all(PICS.map(p=>picture(art(p)).ready)).then(list=>list.every(Boolean));},
  /* One view per playing board, beside the park board's (rivals.js: parkFxView). frame(S) draws one frame. */
  create(opts){if(!opts||!opts.board||!opts.board.appendChild)return Object.freeze({frame(){},destroy(){},busy(){return false;},stats(){return null;}});return makeView(opts);},
  /* The match end: a curtain that closes on the match and opens on the end screen, or a victory over it (see endShow). */
  endShow,
  BUDGET
});
return Object.freeze({ParkFx});
};
globalThis.__HYPE_RIVALS_ROUTE_PARKFX__ = "RIVALS_ROUTE_PARKFX_V86";
})();
/* RIVALS_ROUTE_PARKFX_V86 */

}else{
/* ============================================================================
   HYPE RIVALS: the park match effects, a module of rivals.js (owner ruling D-208, 2026-11-20).
   Every event of docs/specs/2026-11-19-park-match-art-handoff/effects-plan.md, as the park match canvas plays it
   (fx.js in docs/claude-artifacts/Je5vighNLxgcZfYeGvT2Kv/), played on the park match board from the server's events
   and never ahead of them: presentation only, pointer-transparent, never changing a timing, a target or what a player
   is told, and under Reduce Motion the result at once, in stills that fade (THE STILL RESULT). It plays only on a surface where the park
   match board is switched on (D-206) and only beside the park board's own module (rivals-route-park.js), whose
   pictures it resolves (ParkBoard.art). On the park board it takes the place of the game's own Trick and spawn effects
   (rivals-route-fx.js), which rivals.js stands down there.
   rivals.js asks for this file only on such a surface (parkModuleAsk), through the preloader (ensureRouteModule), at
   the content address the core-script manifest names under `modules` and under its SRI digest. It defines one install
   function and its generation, and nothing else; install answers the engine, which rivals.js holds from then on
   (parkFxModuleAdopt). Edit it as part of rivals.js: any edit of this file moves its marker, RIVALS_ROUTE_PARKFX_Vn,
   here and in ROUTE_MODULES, so a copy of one deploy never runs beside rivals.js from another.

   HOW IT PLAYS. One canvas (.pfx-c), laid in #m-board above the tiles and reaching over the whole match screen, so a
   prop can leave the hand and gold stars can reach the HUD; it takes no pointer, its resolution is capped at 2 device
   pixels per CSS pixel, and it is hidden while nothing plays. Every picture comes from two sprite sheets: the effects
   atlas of round 8 (fx/fx-0.webp, FRAMES) and the round-6 particle sheet (live/fx.webp, SHEET6). No DOM per particle.
   rivals.js calls frame(S) on the clock's frame with the match projection (S.m), the board measured when the cards
   were seated (S.G), the match clock and Reduce Motion. Each pass's projection is new, so this view keeps its own
   state, keyed by the ids of the server's events and the uids of the bodies: an event plays once, on first sight, and
   a board redraw changes nothing. The events it plays from, and nothing else:
     - a Trick cast: the projection's pending_tricks (the server's cast). Its prop may fly between the cast and its due
       instant because the cast is the server's event; the hit, the chain and the payoff wait for the resolution
       events (trick_resolved, act_cut, act_frozen, act_startled, act_moved, act_encored, crowd_pop_resolved) and a
       fizzle for trick_fizzled. A prop that arrives first hovers on its target until they come.
     - an Entrance: a body first seen entering (the server's snapshot), its burst at act_settled + burst_resolved;
     - an attraction's pulse, a spawn and a Finale: pulse_resolved, spawn_resolved, finale_resolved;
     - an exit: act_died with the projection's departure (natural, cut, ko, toll, a Finale, frozen);
     - the statuses a body holds (frozen, startled, shield, sneak, slip, crescendo, amp, low Show Time): its own state
       on the wire, drawn while it holds, a still frame under Reduce Motion;
     - a Zone: the projection's zones; the Ovation: its stage_won (announces); a side at 80% of the Crowd: the stage's
       meters; the phase banners and the last ten seconds: the match clock and the HUD's own phase words.
   The numbers and words stay the document's (the cut chips, FIZZLED, the phase beside the clock): this view prints
   none of its own; a new phase swells the HUD's own phase label (D-209: no banner across the board). The one text it
   draws is each act's per-second +N on its way to the rail (D-210, the Hype flow), in the very words rivals.js hands
   it for the classic board's bubble.
   Budget (client_performance_gates, the plan's principle 7): at most 60 particles per effect, 160 on screen with the
   statuses counted in, cosmetic sparkles skipped above 140, at most 6 decals a stage (the oldest fading first).
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.parkfx=function install(app){
const pieces=window.piecesBench;pieces.mode=0;
/* ---------- the pictures ---------- */
/* The 104 painted pieces of round 8 on one atlas page, as build/fx_assets.py packed them: [page, x, y, w, h, ox, oy,
   W, H] (the trimmed rectangle on the page, its offset in its untrimmed W x H box). */
const FRAMES={"aim-ring-blue":[0,0,1009,238,102,25,21,288,144],"aim-ring-red":[0,240,1009,238,102,25,21,288,144],"applause-star-blue":[0,198,1113,64,63,4,4,72,72],"applause-star-gold":[0,264,1113,64,63,4,4,72,72],"applause-star-red":[0,330,1113,64,63,4,4,72,72],"badge-amp":[0,1677,1009,64,64,4,4,72,72],"badge-anchor":[0,1743,1009,64,64,4,4,72,72],"badge-crescendo":[0,1809,1009,64,64,4,4,72,72],"badge-frozen":[0,1875,1009,64,64,4,4,72,72],"badge-shield":[0,1941,1009,64,64,4,4,72,72],"badge-slip":[0,0,1113,64,64,4,4,72,72],"badge-sneak":[0,66,1113,64,64,4,4,72,72],"badge-startled":[0,132,1113,64,64,4,4,72,72],"balloon-scraps":[0,1752,1113,58,43,3,10,64,64],"confetti-cannon":[0,830,874,109,111,9,8,128,128],"crack-floor":[0,720,1009,234,99,27,22,288,144],"crate":[0,1154,514,140,164,26,14,192,192],"crate-board-1":[0,1624,1179,88,24,4,12,96,48],"crate-board-2":[0,1714,1179,87,20,5,14,96,48],"crate-board-3":[0,516,1113,88,60,4,18,96,96],"crowd-pop-plaque":[0,1320,874,109,103,9,12,128,128],"dizzy-star":[0,830,1179,36,36,0,0,36,36],"drape-panel-blue":[0,303,0,150,490,21,43,192,576],"drape-panel-red":[0,455,0,150,490,21,43,192,576],"flame-swirl":[0,877,0,124,276,18,22,160,320],"frost-burst":[0,407,514,194,181,15,22,224,224],"frost-floor":[0,956,1009,234,98,27,23,288,144],"fx-dust-1":[0,416,874,132,120,14,20,160,160],"fx-dust-2":[0,550,874,138,116,11,22,160,160],"fx-dust-ring":[0,1431,874,242,102,23,21,288,144],"fx-flare":[0,0,514,221,196,17,30,256,256],"fx-floor-pool":[0,1675,874,242,102,23,21,288,144],"fx-glow":[0,1828,0,216,216,20,20,256,256],"fx-gold-dust":[0,606,1113,80,59,8,18,96,96],"fx-ground-ring":[0,941,874,244,104,22,20,288,144],"fx-ray":[0,1812,1113,221,40,16,12,256,64],"fx-ring":[0,1606,0,220,220,18,18,256,256],"fx-smoke-1":[0,1187,874,131,104,14,28,160,160],"fx-smoke-2":[0,302,874,112,130,24,15,160,160],"fx-smoke-3":[0,655,1179,141,38,9,61,160,160],"fx-sparkle-gold":[0,1093,1113,40,54,12,5,64,64],"fx-spotlight":[0,743,0,132,276,14,22,160,320],"fx-starburst":[0,223,514,182,187,21,18,224,224],"fx-streak":[0,1034,1179,214,31,21,17,256,64],"fx-trail":[0,1327,1113,232,48,13,8,256,64],"ice-block-back":[0,168,712,128,160,13,16,154,192],"ice-block-front":[0,298,712,127,160,13,16,154,192],"ice-shard-1":[0,1135,1113,46,52,5,2,56,56],"ice-shard-2":[0,1561,1113,47,48,5,4,56,56],"ice-shard-3":[0,474,1179,42,40,6,8,56,56],"lift-ring":[0,480,1009,238,101,25,22,288,144],"lock-reticle":[0,0,874,134,133,13,14,160,160],"magnet-beam":[0,607,0,134,282,13,19,160,320],"note-1":[0,1229,1113,42,52,7,2,56,56],"note-2":[0,1273,1113,52,49,2,3,56,56],"phase-banner":[0,757,712,494,140,73,10,640,160],"phase-banner-red":[0,1253,712,494,140,73,10,640,160],"popcorn-1":[0,906,1179,36,34,0,1,36,36],"popcorn-2":[0,868,1179,36,36,0,0,36,36],"popcorn-3":[0,944,1179,36,34,0,1,36,36],"prop-air-horn":[0,1192,1009,164,98,14,47,192,192],"prop-bouquet":[0,1296,514,134,164,29,14,192,192],"prop-glove":[0,136,874,164,130,14,31,192,192],"prop-ice-pop":[0,769,514,124,166,35,13,192,192],"prop-life-ring":[0,0,712,166,160,13,16,192,192],"prop-magnet":[0,603,514,164,166,14,13,192,192],"prop-parade-drum":[0,427,712,166,152,13,20,192,192],"prop-popcorn-bucket":[0,1432,514,134,164,29,14,192,192],"prop-snowball":[0,1698,514,164,163,14,14,192,192],"prop-speaker":[0,895,514,100,166,46,13,192,192],"prop-spotlight":[0,1568,514,128,164,32,14,192,192],"prop-spring":[0,1654,1113,96,44,0,2,96,48],"prop-water-balloon":[0,997,514,155,164,18,14,192,192],"puddle":[0,1358,1009,159,69,16,13,192,96],"ribbon-left":[0,171,1179,163,40,15,4,192,48],"ribbon-right":[0,0,1179,169,40,11,4,192,48],"rose":[0,688,1113,70,56,6,12,80,80],"scorch":[0,1519,1009,156,66,18,15,192,96],"shield-dome":[0,1864,514,132,163,11,14,154,192],"shield-shard-1":[0,1183,1113,44,52,5,2,56,56],"shield-shard-2":[0,982,1179,50,32,2,11,56,56],"sneak-wisp-1":[0,336,1179,136,40,11,26,160,80],"sneak-wisp-2":[0,518,1179,135,39,12,26,160,80],"snow-chunk-1":[0,1610,1113,42,46,3,1,48,48],"snow-chunk-2":[0,1250,1179,42,31,3,8,48,48],"snow-vortex":[0,1359,0,245,239,21,24,288,288],"splash-crown":[0,595,712,160,146,16,22,192,192],"stink-puff-1":[0,690,874,138,116,11,22,160,160],"stink-puff-2":[0,1869,712,139,138,10,11,160,160],"stink-puff-3":[0,1749,712,118,139,22,10,160,160],"streamer-blue":[0,1294,1179,98,30,7,13,112,56],"streamer-gold":[0,1394,1179,98,30,7,13,112,56],"streamer-red":[0,1494,1179,98,30,7,13,112,56],"the-hook":[0,1003,0,105,259,7,31,120,320],"ticket-blue":[0,760,1113,109,54,10,5,128,64],"ticket-gold":[0,871,1113,109,54,10,5,128,64],"ticket-red":[0,982,1113,109,54,10,5,128,64],"ticket-stub-blue":[0,396,1113,58,63,7,5,72,72],"ticket-stub-red":[0,456,1113,58,63,7,5,72,72],"water-drop-1":[0,798,1179,30,38,5,1,40,40],"water-drop-2":[0,1594,1179,28,30,6,5,40,40],"wave-crest":[0,1110,0,247,251,20,18,288,288],"zone-amp":[0,167,0,134,512,18,0,171,512],"zone-stink":[0,0,0,165,512,3,0,171,512]};
const ATLAS_PAGE='fx/fx-0.webp';
/* The round-6 particle sheet the live scenes share (SCENES.fx on the canvas). */
const SHEET6=Object.freeze({src:'live/fx.webp',names:['bubble','confetti-a','confetti-b','confetti-c','ember','firefly-glow','leaf-autumn','leaf-green','petal-pink','sky-lantern','snowflake','spark-neon','steam-puff'],size:64,pitch:66});
/* (the crown medallion the match end stood over the result went on 2026-12-10, endShow: the effects draw no medallion,
   so they ask for none; the park board still draws it on each stage's crown) */
const PICS=Object.freeze([ATLAS_PAGE,SHEET6.src]);
const BUDGET=Object.freeze({perEffect:60,onScreen:160,cosmeticAbove:140,decalsPerStage:6,dpr:2});
const DEFAULT_ART=path=>'/img/rivals/park/'+String(path||'');
/* One image per URL for the page (two views of one match share it), decoded once. */
const IMAGES=new Map();
/* ---- THE TINTED COPIES, ONCE A PAGE (2026-12-03, the owner's iPhone 13 videos of the card dialog: "the frame rate is
   also awful ... Both in-match and card info dialog") ----
   Each view made its own tinted copies of the atlas's glows and trails (48 small canvases, each handed to the GPU as a
   bitmap) and its own sheet of the Amp's beads, in one task 400 ms after it went up: 70 to 90 ms of the page at a weak
   phone's pace, measured in the cloud. A card dialog's replay puts a view up for every case it plays and every card it
   steps to, so the dialog paid it again every few seconds. They are made from the atlas page alone, one picture a page
   (picture()), so the views share them: kept for the picture they were made from (TINTS_OF), and made again when it is
   decoded again (PICTURES LOST) or the beads are asked at another resolution. Every copy is the same pixels. */
const TINTS=new Map();
let TINTS_OF=null,BEADS=null;
/* ---- THE EFFECTS ON THE GPU SURFACE (the match renderer wave, 2026-12-12; plan
   docs/specs/2026-12-11-match-renderer, D2, D3, D4) ----
   A view may be given the board's Surface (opts.surface, rivals.js: the same one the park view draws on). With none,
   and on a board that draws no canvas of this view's in its scene, every canvas here is the document's own and this
   module runs as it did before the port. With the GPU Surface a canvas of the effects' is a named layer of the
   page's one WebGL scene where the park view says its place in today's stacking is in the scene (fxOnScene: the rule
   stands in the park module alone): the canvas keeps its place, size, stacking and visibility in the page, which the
   scene reads, and its context is the Surface's Painter, which records the same 2D calls. First the canvas under the
   figures, pfx-u, with the board's pk-floor (the park module's SCENE_FX_UNDER, off: a board keeps today's canvases
   until the switch is turned on); the effects canvas itself, pfx-c, follows with pk-fig and pk-air.
   The Painter takes an off-screen canvas only as one the Surface made (its canvases carry a version, so a picture is
   uploaded again only when it was painted again). So from the first view of the page that draws a canvas of its own
   in the scene (makeView: fxOnScene) the copies kept for the page (TINTS, BEADS) are made through the Surface, as
   the park module's sprites are (its GPU_CANVAS), and the Trick engine is handed the same maker (TrickFx.canvases).
   To a 2D context they are the same canvases, asked for the same way, so a later board on today's canvases shows the
   same pixels; a page that never has such a view makes none of them. */
let GPU_CANVAS=null,GPU_PARTS=null;
const canvasOf=doc=>GPU_CANVAS?GPU_CANVAS(1,1):doc.createElement('canvas');
function gpuAdopt(surface){
  if(GPU_CANVAS||!surface||typeof surface.offscreen!=='function')return;
  GPU_CANVAS=(w,h)=>surface.offscreen(w,h);
  /* (THE ATLAS BY ITS FRAMES, below: said of the atlas the page holds now and of each one decoded later) */
  if(typeof surface.byParts==='function'){GPU_PARTS=img=>surface.byParts(img);for(const e of IMAGES.values())byParts(e);}
  /* (the copies made before it are made again through it) */
  TINTS.clear();TINTS_OF=null;BEADS=null;
}
/* THE ATLAS BY ITS FRAMES (the match renderer wave, 2026-12-13). Once an effects canvas is a layer of the scene the
   scene's picture store held the atlas page whole, 9.5 MB as the GPU holds it, for the few frames of it a match draws
   (a busy minute at 3x: 9 of them, 4% of the page). The Surface is told that the atlas is one (surface.byParts) and
   holds the frames drawn instead, each with the texels round it that a draw can reach, so every draw shows what it
   showed. Said of the picture a view asked for as one (picture(url, true)), when it is decoded and when it is decoded
   again (PICTURES LOST). Today's canvases have no store and are told nothing. */
function byParts(e){if(GPU_PARTS&&e.parts&&e.img)try{GPU_PARTS(e.img);}catch(_){}}
/* A sheet is fetched as a file and decoded off the main thread into an ImageBitmap the page holds (a phone does not
   keep large decoded images in its cache: memory park-board-phone-speed); an image element where that cannot be had. */
/* The native shell serves the page locally and pictures from the API origin. Without a CORS
   request the card paints, but the resulting canvas cannot be uploaded to WebGL. Set the mode
   before src, including when a bitmap failed to decode and the picture takes the element path. */
function pictureSource(img,url){
  try{if(new URL(url,document.baseURI).origin!==location.origin)img.crossOrigin='anonymous';}catch(_){}
  img.src=url;
}
function picture(url,parts){
  let e=IMAGES.get(url);
  if(e){if(parts===true&&!e.parts){e.parts=true;byParts(e);}return e;}
  e={img:null,url,ok:false,failed:false,ready:null,parts:parts===true};IMAGES.set(url,e);
  const element=()=>new Promise(resolve=>{
    const img=new Image();try{img.decoding='async';}catch(_){}
    img.onload=()=>{const done=()=>{if(img.naturalWidth){e.img=img;e.ok=true;byParts(e);}else e.failed=true;resolve(e.ok);};if(typeof img.decode==='function')img.decode().then(done,done);else done();};
    img.onerror=()=>{e.failed=true;resolve(false);};
    pictureSource(img,url);
  });
  const bitmap=()=>fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;e.ok=true;byParts(e);return true;});
  e.ready=typeof createImageBitmap==='function'&&typeof fetch==='function'?bitmap().catch(element):element();
  return e;
}
const usable=e=>!!e&&e.ok&&!!e.img;
/* PICTURES LOST (the park board's, 2026-12-03): when iOS ends WebKit's GPU process every ImageBitmap it held draws
   nothing from then on. The board tells (the 'rivals-pictures-lost' event): each picture is decoded again from its file,
   the old one kept until the new one lands (once a turn: two views of one match share them). */
function pictureAgain(e){
  if(!e||!e.ok||!e.img||typeof e.img.close!=='function')return Promise.resolve(false);
  if(e.again)return e.again;
  const old=e.img;
  e.again=fetch(e.url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;byParts(e);try{old.close();}catch(_){}return true;})
    .catch(()=>false).then(ok=>{e.again=null;return ok;});
  return e.again;
}
try{globalThis.addEventListener('rivals-pictures-lost',()=>{for(const e of IMAGES.values())pictureAgain(e);});}catch(_){}
/* ---------- small things ---------- */
const PI=Math.PI,TAU=PI*2;
const R=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.floor(Math.random()*l.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* THE CAP's clock, as the board keeps it (rivals-route-park.js, paceStep): the effects ask the board's own (park.paced)
   and keep this one only without a board, and for the end show: 60 draws a second on whole display frames of a faster
   screen, every frame of one up to about 68 Hz, never twice within 4 ms; and THE DISPLAY'S OWN PACE as the board keeps
   it (2026-12-14): with a frame period T handed by the frame writer, a whole number of the screen's, the display frame
   nearest each T, counted from the frame drawn */
const PACE_MS=1000/60;
const paceClock=()=>({now:-1,ok:false,at:-1e9,due:0});
function paceStep(P,now,vs,T){
  if(now===P.now)return P.ok;
  let ok=!(now-P.at<4);
  if(ok&&T>0&&vs>0){
    if(T>vs*1.5){
      const early=.45*vs;
      if(now<P.due-early)ok=false;
      else P.due=(now-P.due<=early?P.due+(now-P.due)*.25:now)+T;
    }
  }else if(ok&&!(vs>=PACE_MS-2)){
    if(now<P.due-(vs>0?.45*vs:4))ok=false;
    else P.due=P.due+PACE_MS>now?P.due+PACE_MS:now+PACE_MS;
  }
  P.now=now;P.ok=ok;if(ok)P.at=now;return ok;
}
const EZ={
  lin:k=>k,out:k=>1-(1-k)**2,out3:k=>1-(1-k)**3,in:k=>k*k,in3:k=>k*k*k,
  io:k=>(k<.5?2*k*k:1-2*(1-k)**2),
  back:k=>{const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2;},
  elastic:k=>(k<=0?0:k>=1?1:2**(-9*k)*Math.sin((k*10-.75)*2.1)+1)
};
/* Keyframes: a number, or [[u, value, ease], ...] sampled at u (0..1 of the particle's life). */
function kf(K,u,d){
  if(K===undefined||K===null)return d===undefined?1:d;
  if(typeof K==='number')return K;
  if(u<=K[0][0])return K[0][1];
  for(let i=1;i<K.length;i++)if(u<=K[i][0]){const u0=K[i-1][0],v0=K[i-1][1],u1=K[i][0],v1=K[i][1],e=K[i][2],k=(u-u0)/((u1-u0)||1);return v0+(v1-v0)*(EZ[e]||EZ.lin)(k);}
  return K[K.length-1][1];
}
const COL=Object.freeze({rival:[242,51,79],you:[60,134,255],gold:[255,200,80],white:[255,255,255],warm:[255,236,190],cyan:[110,225,255],
  ice:[190,240,255],green:[150,225,80],violet:[175,110,255],orange:[255,150,60],pink:[255,120,190],grey:[150,140,165],yellow:[255,230,80]});
const colOf=c=>Array.isArray(c)?c:(COL[c]||COL.white);
const rgb=c=>colOf(c).join(',');
const other=side=>side==='you'?'rival':'you';
const presentationNow=()=>{try{const c=globalThis.HypeRivalsPresentationClock;if(c&&typeof c.now==='function'){const v=Number(c.now());if(Number.isFinite(v))return v;}}catch(_){}return Date.now();};
/* The Tricks this view knows by their card (cards.hype.v2.json). */
const TRICKS=new Set(['spotlight_flick','water_balloon','startle_horn','shove','snowball_toss','popcorn_blast','encore_flowers','amp_up','stink_cloud','magnet_beam','big_splash','freeze_pop','blizzard','grand_parade']);
/* The prop each thrown Trick flies, and its size against the target. */
const PROPS=Object.freeze({water_balloon:['prop-water-balloon',28,'cyan',true],snowball_toss:['prop-snowball',26,'ice',false],freeze_pop:['prop-ice-pop',28,'ice',false],
  encore_flowers:['prop-bouquet',30,'pink',false],popcorn_blast:['prop-popcorn-bucket',34,'warm',false]});
/* Events older than this when first seen are not moments any more (a reconnect's catch-up): marked seen, not played. */
const STALE_MS=1500;
/* how long a moved body's row waits for its move to be played before it comes back anyway (s) */
const MOVE_ROWS_S=1.2;
/* how long an act a Stink Cloud gulps keeps its spot (s): until the gulp has swallowed it and begun to settle (THE CLOUD
   GULP) */
const GULP_SPOT_S=1.2;
/* The match clock's ends (match_rules.hype.v2.json regulation_ms and the snapshot's overtime end). */
const REGULATION_MS=180000,OVERTIME_END_MS=300000;

/* ---------- the Kraken Tank's water tentacle (round 16, the art agent's painting; the canvas's fx.js the same) ----------
   One small sheet (the canvas's build/kraken_arm.py): the coil the arm rises from, a run that tiles end to end, and the
   curled tip, each on one 18 px shaft, at half their painted size, which is what the effect draws on a 390 px phone at
   two device px a CSS px (the tank stands 38 px wide there). Each piece is [x, y, w, h, the shaft's centre x, its first
   row, its rows] on the sheet; two rows of the next piece's water stand round a join, so a slice cut at a join samples
   the water it meets. It is fetched only when a Kraken Tank is in the match, never with the effects' own pictures. */
const ARM=Object.freeze({src:'fx/kraken-arm.webp',coil:Object.freeze([0,0,92,95,46,2,93]),seg:Object.freeze([94,0,22,148,11,2,144]),tip:Object.freeze([0,97,48,71,14,0,69])});
/* The arm's line: a cubic from the coil's top P, which it leaves upright, to its end E, arched as the stroked arm was
   (the control point half-way, 30 px aside and 50 px over the higher end; less while the arm is short), read by
   length: at(s) is the point s px along it and the way it runs there. */
function armCurve(P,E){
  const d=Math.hypot(E.x-P.x,E.y-P.y),f=clamp(d/150,0,1),mx=(P.x+E.x)/2+30*f,my=Math.min(P.y,E.y)-50*f;
  const h=Math.hypot(mx-P.x,my-P.y)*2/3,ax=P.x,ay=P.y-h,bx=E.x+(mx-E.x)*2/3,by=E.y+(my-E.y)*2/3;
  const pt=t=>{const s=1-t;return [s*s*s*P.x+3*s*s*t*ax+3*s*t*t*bx+t*t*t*E.x,s*s*s*P.y+3*s*s*t*ay+3*s*t*t*by+t*t*t*E.y];};
  const way=t=>{const s=1-t,x=3*s*s*(ax-P.x)+6*s*t*(bx-ax)+3*t*t*(E.x-bx),y=3*s*s*(ay-P.y)+6*s*t*(by-ay)+3*t*t*(E.y-by),l=Math.hypot(x,y);return l>1e-9?[x/l,y/l]:[0,-1];};
  const N=48,L=[0];let q=pt(0);
  for(let i=1;i<=N;i++){const r=pt(i/N);L.push(L[i-1]+Math.hypot(r[0]-q[0],r[1]-q[1]));q=r;}
  const len=L[N],tOf=s=>{if(s<=0)return 0;if(s>=len)return 1;let lo=0,hi=N;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<s)lo=m;else hi=m;}return (lo+(s-L[lo])/((L[hi]-L[lo])||1))/N;};
  return {len,at(s){const t=tOf(s),p=pt(t),v=way(t);return {x:p[0],y:p[1],tx:v[0],ty:v[1]};}};
}
/* The arm on c (its transform the board's CSS px): the tip and the run as slices (3 px of the tip, 6 px of the run,
   whose line bends gently: about 100 draws for an arm across the board), each turned to the line where it lies (no gap
   at a join, and it bends as smoothly as the line), then the coil upright over the run's
   foot. R: where the coil stands; E: the arm's end; o.u: CSS px a sheet px; o.st: the run's stretch along its length
   (fixed for an effect); o.flip: the tip's hook mirrored; o.coil, o.alpha: the coil's scale and alpha. The run's
   pattern is laid from the tip back, so as the arm grows and shrinks its segments come out of the coil and go back
   into it, never at the tip. Answers what it drew. */
function drawArm(c,img,R,E,o){
  const u=o.u,cs=o.coil,coilH=ARM.coil[6]*u*cs,P={x:R.x,y:R.y-coilH},K=armCurve(P,E),S=K.len;
  const tp=ARM.tip,sg=ARM.seg,tipL=tp[6]*u,rowL=u*o.st,segL=sg[6]*rowL,runL=Math.max(0,S-tipL);
  const m=c.getTransform(),D=m.a,ox=m.e,oy=m.f,OV=.3;let n=0;
  /* one slice: the arc from s0 to s1 (s1 nearer the tip), the piece's rows r0 (at s1) to r1 (at s0), each widened by OV */
  const slice=(pc,s0,s1,r0,r1,mirror)=>{
    const p=K.at((s0+s1)/2),cosA=-p.ty,sinA=p.tx,k=mirror?-1:1,h=s1-s0+2*OV;
    c.setTransform(D*cosA*k,D*sinA*k,-D*sinA,D*cosA,D*p.x+ox,D*p.y+oy);
    const a=Math.max(pc[5]-2,pc[5]+r0),b=Math.min(pc[5]+pc[6]+2,pc[5]+r1);if(b-a<=0)return;
    c.drawImage(img,pc[0],pc[1]+a,pc[2],b-a,-pc[4]*u,-h/2,pc[2]*u,h);n++;
  };
  const TIP=3,RUN=6;
  for(let s1=S;s1>runL+1e-6;s1-=TIP){const s0=Math.max(runL,s1-TIP);if(s1<=0)break;slice(tp,Math.max(0,s0),s1,(S-s1-OV)/u,(S-Math.max(0,s0)+OV)/u,o.flip);}
  for(let d0=0;d0<runL-1e-6;){const j=Math.floor(d0/segL+1e-9),d1=Math.min(d0+RUN,(j+1)*segL,runL);
    slice(sg,runL-d1,runL-d0,(d0-j*segL-OV)/rowL,(d1-j*segL+OV)/rowL,false);d0=d1;}
  c.setTransform(m);
  if(cs>0&&o.alpha>0){const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,o.alpha);const w=ARM.coil[2]*u*cs;
    c.drawImage(img,ARM.coil[0],ARM.coil[1]+ARM.coil[5],ARM.coil[2],ARM.coil[6],R.x-ARM.coil[4]*u*cs,P.y,w,coilH);c.globalAlpha=a;n++;}
  return {n,len:S,run:runL,segs:segL>0?Math.ceil(runL/segL-1e-9):0,top:P,line:K};
}

/* ============================== one view per playing board ============================== */
function makeView(opts){
  const o=opts||{},board=o.board,root=o.root&&o.root.contains&&o.root.contains(board)?o.root:board,park=o.park||null;
  const art=typeof o.art==='function'?o.art:DEFAULT_ART;
  const doc=board.ownerDocument||document,win=doc.defaultView||globalThis;
  const missing=new Set();
  /* The park board's view, guarded: a call it does not offer is skipped and remembered for the suites. */
  const pv=(name,...args)=>{const f=park&&park[name];if(typeof f!=='function'){missing.add(name);return undefined;}try{return f.apply(park,args);}catch(_){return undefined;}};
  /* the board's GPU Surface, where it has one (THE EFFECTS ON THE GPU SURFACE): null is today's canvases; and whether
     a canvas of this view's is a layer of its scene, by the park view's word ('under': pfx-u) */
  const surf=o.surface&&o.surface.kind==='gpu'&&typeof o.surface.context==='function'?o.surface:null;
  const onScene=which=>!!surf&&!!park&&typeof park.fxOnScene==='function'&&pv('fxOnScene',which)===true;
  if(onScene('under')||onScene('over'))gpuAdopt(surf);
  const pics={};
  for(const p of PICS)pics[p]=picture(art(p),p===ATLAS_PAGE);
  const page=pics[ATLAS_PAGE],sheet=pics[SHEET6.src];
  /* the Kraken Tank's tentacle: asked for the first time a Kraken Tank stands in the match (or its pulse plays); until
     it is decoded the pulse draws the stroked arm that stood in for it */
  let armPic=null;const wantArm=()=>armPic||(armPic=picture(art(ARM.src)));
  const cv=doc.createElement('canvas');
  cv.className='pfx-c';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-parkfx-canvas','');
  /* z-index 7: over the tiles (2), the park board's figures (1) and its figures out of their tiles (7, laid before this
     one), under the document's own words and chips (the board's ribbon 8, the stages' Hype meters 8 since 2026-12-14:
     the owner's "always display on top of stage effects", the Cut and Crowd Pop chips 9 and 10). */
  cv.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:7;visibility:hidden;contain:strict;';
  board.appendChild(cv);
  /* (THE EFFECTS ON THE GPU SURFACE: a layer of the scene where the park view says so, 'over', shown over the page by
     the Surface's upper deck with the board's air; else its own 2D context, as before) */
  const cScene=onScene('over');
  /* One visual owner per resolved ability. The park owns the bodies, chips, links and clocks. Only the GPU Surface
     accepts this small list. In particular a card being present is never evidence that a conditional bonus fired. */
  const abilities=[],abilityList=[],discos=new Map(),abilityCounts=Object.create(null);
  const abilityLife={fan:1.56,mail:1.83,fire:1.94,slip:1.63,push:1.48,stars:1.94,pull:2.5,club:1.76};
  let abilityShown=false,gripping=false;
  const abilityOn=()=>!rm&&cScene&&surf?.abilityReady?.()===true;
  function abilityPose(out,g,unit){
    out.cx=g.cx/unit;out.cy=(g.feet-g.h*.48)/unit;out.foot=g.feet/unit;
    out.u=clamp(Math.max(g.w,g.h)/(72*unit),.38,1);
    return out;
  }
  function abilityCue(kind,g,target){
    if(!g||!abilityOn()||shut[g.i]||abilities.length>=8)return null;
    const st=stageBox(g.i);if(!st||!(st.w>0))return null;
    const unit=st.w/121,mid=st.mid/unit,sign=g.side==='you'?1:-1;
    const source=abilityPose({},g,unit),victim=target?abilityPose({},target,unit):null;
    const c={kind,uid:g.uid,stage:g.i,side:g.side,at:T,life:abilityLife[kind],unit,mid,sign,
      center:(st.x+st.w/2)/unit,meter:mid+sign*25,by:{source,target:victim},progress:0,fit:victim?victim.u:1,
      dir:target&&target.i!==g.i?Math.sign(target.i-g.i):g.i===2?-1:1,targets:[],alpha:1};
    if(target){
      c.startX=victim.cx;c.startY=victim.foot;c.rise=victim.foot-victim.cy;
      c.toX=c.startX;c.toY=c.startY;
    }
    if(kind==='mail'||kind==='club'||kind==='stars'){
      const h=halfOf(g.i,kind==='stars'?other(g.side):g.side);
      c.top=h.y/unit+(h.y>=st.mid-1?24:14);c.bottom=(h.y+h.h)/unit-(h.y>=st.mid-1?14:24);
      c.busy=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    }
    abilities.push(c);abilityCounts[kind]=(abilityCounts[kind]||0)+1;
    return c;
  }
  // One activation per side and stage. The native links already identify the beneficiaries. Freeze, the last
  // recipient leaving, or the last Panda leaving disarms it. A second source never restarts a live floor.
  function syncDisco(first){
    if(!abilityOn())return;
    for(const d of discos.values())d.live=false;
    for(const r of acts.values()){
      if(r.cardId!=='disco_panda'||!r.ampSource||r.entering||r.frozenUntil>lastClock||r.startledUntil>lastClock||shut[r.stageIdx])continue;
      const key=r.side+r.stageIdx;
      if(discos.get(key)?.live||!ampTargets(r).length)continue;
      let d=discos.get(key);
      if(!d){
        const q=first?null:abilityCue('club',geoOf(r.uid));if(!first&&!q)continue;
        d={q,live:true};discos.set(key,d);
      }
      d.live=true;if(d.q)d.q.uid=r.uid;
    }
    for(const [key,d] of discos)if(!d.live){if(d.q)d.q.stop=T;discos.delete(key);}
  }
  /* Find a strip above or below the intervening cast, allowing room for their Show Time rows and the meter.
     Test the live layout once per revision. The same path and scale drive the body, its wake and its grip. */
  function passage(c,g){
    const i=(g.i+c.dest)/2,h=halfOf(i,g.side),u=c.unit;
    let lo=h.y/u+(g.side==='you'?21:6),hi=(h.y+h.h)/u-(g.side==='you'?6:21);
    const rows=[];
    const occupied=a=>{
      if(!a||a.i!==i||a.side!==g.side)return;
      const b=a._at;
      rows.push([Math.max(lo,Math.min(a.feet-a.h,b.y)/u),Math.min(hi,Math.max(a.feet,b.y+b.h)/u)]);
    };
    for(const q of acts.values())if(q.stageIdx===i&&q.side===g.side)occupied(geoOf(q.uid));
    for(const l of landings.values())if(!l.done)occupied(l.from);
    rows.sort((a,b)=>a[0]-b[0]);
    let best=-1,center=(lo+hi)*.5;
    for(const row of rows.concat([[hi,hi]])){
      const gap=row[0]-lo;
      if(gap>best){best=gap;center=lo+gap/2;}
      lo=Math.max(lo,row[1]+3);
    }
    c.clearY=center;c.clearScale=clamp((best-8)/Math.max(1,g.h/u),.36,.90);
    c.crest=center;c.rev=gVer;
  }
  function abilityRoute(c,g,dest){
    c.dest=dest;c.cross=Math.abs(g.i-dest)===2;
    c.flyer=c.kind==='slip'?c.by.source:c.by.target;
    if(c.kind==='push')c.dir=Math.sign(dest-g.i)||c.dir;
    if(c.cross)passage(c,g);
    const unit=c.unit,sx=c.startX,sy=c.startY-c.rise;
    const limit=(g.side==='you'?stageBox(g.i).mid+21*unit:stageBox(g.i).y)/unit+c.rise+4;
    const crowded=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    const smooth=u=>u*u*(3-2*u);
    const turn=p=>smooth(clamp(p/.26,0,1))*smooth(clamp((1-p)/.26,0,1));
    c.size=p=>c.flyer.u*(c.cross?1+(c.clearScale-1)*turn(p):1);
    c.flight=p=>{
      const x=sx+(c.toX-sx)*(c.cross?.46*p+.54*smooth(p):p);
      const ey=c.toY-c.rise;
      let y=sy+(ey-sy)*p;
      if(c.cross)y+=(c.clearY-y)*turn(p);
      else if(crowded)y=sy+(ey-sy)*smooth(clamp((p-.40)/.60,0,1));
      else y-=Math.sin(PI*p)*Math.min(42,Math.max(0,Math.min(ey,sy)-limit));
      return [x,y];
    };
    c.fly=(p,u,to)=>{
      if(c.cross&&c.rev!==gVer&&u<.15)passage(c,g);
      c.toX=to.x/unit;c.toY=to.y/unit;c.progress=u;
      const f=c.flyer,b=c.flight(u);
      c.fit=c.size(u);f.cx=b[0];f.cy=b[1];f.foot=b[1]+c.rise*c.fit/f.u;
      p.x=f.cx*unit;p.y=f.foot*unit;
    };
    return c;
  }
  function abilityFrame(){
    if(!abilities.length&&!abilityShown&&!gripping)return;
    const on=abilityOn();
    abilityList.length=0;
    let pull=false;
    for(let i=0;i<abilities.length;){
      const c=abilities[i],t=c.age=T-c.at;
      const st=stageBox(c.stage);
      if(c.stop!=null)c.alpha=1-clamp((T-c.stop)/.14,0,1);
      if(!on||!st||Math.abs(st.w-121*c.unit)>.5||t>=c.life||c.alpha<=0||shut[c.stage]||(c.dest!=null&&shut[c.dest])){
        if(c.kind==='club'){const d=discos.get(c.side+c.stage);if(d?.q===c)d.q=null;}
        abilities.splice(i,1);continue;
      }
      i++;
      if(t<0)continue;
      if(c.kind==='pull')pull=true;
      if(c.kind!=='slip'&&c.kind!=='stars'){
        const g=geoOf(c.uid);
        if(g&&g.i===c.stage)abilityPose(c.by.source,g,c.unit);
      }
      if(c.flyer&&c.carried&&!landings.has(c.carried)){
        const g=geoOf(c.carried);
        if(g&&g.i===c.dest){abilityPose(c.flyer,g,c.unit);c.fit=c.flyer.u;}
      }
      if(c.kind==='stars')for(const v of c.targets){
        const g=geoOf(v.uid);
        if(g&&g.i===c.stage)abilityPose(v,g,c.unit);
      }
      abilityList.push(c);
    }
    if(!on)discos.clear();
    if(abilityShown||abilityList.length){
      const told=surf.abilityFrame(abilityList,tlStep());
      abilityShown=told&&abilityList.length>0;
      if(!told){abilityList.length=0;abilities.length=0;discos.clear();pull=false;}
    }
    if(pull!==gripping){gripping=pull;pv('abilityMeters',pull);}
  }
  function starFigures(){
    for(const c of abilityList)if(c.kind==='stars')for(const [i,v] of c.targets.entries()){
      const age=c.age-.475-.20*i/Math.max(1,c.targets.length-1);
      const actor=acts.get(v.uid);
      if(!actor||actor.stageIdx!==c.stage||landings.has(v.uid)||actor.frozenUntil>lastClock)continue;
      const a=clamp((age+.065)/.185,0,1)*clamp((1.06-age)/.38,0,1);
      tf('portrait',v.uid,a,{age});
    }
  }


  /* (both of this view's canvases layers of the scene: THE EFFECTS AT THE STAGE'S DENSITY, place) */
  let bothOn;const sceneBoth=()=>bothOn===undefined?(bothOn=cScene&&onScene('under')):bothOn;
  const ctx=cScene?surf.context(cv,{layer:'pfx-c',keep:true}):cv.getContext('2d');
  /* The document's pictures this view replaces are taken down (rivals.css, the park match effects) only once the atlas
     can draw what stands in for them, so a sheet that never comes leaves today's pictures where they were. */
  const lends=!!park&&typeof park.drawFigure==='function'&&typeof park.hideFigure==='function';
  page.ready.then(ok=>{if(ok&&!dead)try{board.setAttribute('data-parkfx',lends?'ready figures':'ready');}catch(_){}
    /* the park board draws the Slip Away puddle and the Sneak's wisps under its figures from this page (the owner's park
       marks of 2026-11-25, items 5 and 9): lent once decoded, never fetched twice */
    if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});
    /* (and from here the board leaves your Attraction on its way in to its gift box: THE GIFT BOX FROM THE DROP) */
    if(ok&&!dead&&lends&&typeof park.giftBoxes==='function')pv('giftBoxes',true);
    /* The tinted copies the hits use most, made once while nothing plays, so a big hit does not make them on its own
       frame (each is one small canvas, kept for the page). */
    if(ok&&!dead)setTimeout(pieces.turn(()=>{
      if(dead)return;
      /* Only the mixes our stars, exits, HUD and thrown props can call for. Other colours still
         use tinted on their first draw. Keep the same atlas, bitmap and bead caches. */
      const scene=sceneBoth();
      for(const c of [COL.rival,COL.you,COL.gold,COL.warm,COL.cyan,COL.ice,COL.violet,COL.orange]){
        const col=rgb(c),side=c===COL.rival||c===COL.you||c===COL.gold;
        tinted('fx-glow',col,.9);
        if(!scene||side||c===COL.ice||c===COL.violet)tinted('fx-glow',col,.85);
        if(!scene||side||c===COL.violet)tinted('fx-glow',col,.8);
        if(!scene||side||c===COL.warm)tinted('fx-glow',col,.7);
        if(!scene||side)tinted('fx-trail',col,.85);
        if(!scene||c===COL.warm||c===COL.cyan||c===COL.ice)tinted('fx-trail',col,.8);
      }
      /* and the Amp beads' sheet, once the board's resolution is known */
      if(G)beadStrip();}),400);});

  /* (PICTURES LOST: the tinted copies and the beads are made again, and the atlas lent to the board again once it is
     decoded again) */
  const picturesLost=()=>{if(dead)return;TINTS.clear();TINTS_OF=null;BEADS=null;uSig='';mSig='';
    pictureAgain(page).then(ok=>{if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});});};
  try{win.addEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
  /* ---------- state ---------- */
  let dead=false,T=0,lastNow=0,hold=0,rm=!!o.rm,lit=false,marksAt=-1e9;const ownPace=paceClock();
  /* THE SHOW LIGHTS (rivals-route-gpu.js): what the Surface was last told (showTold: Reduce Motion, then each stage's
     newest card's place, size, floor and floor's width and whether it is won, as numbers; showUid: each stage's newest
     card), null before the first tell; showHid, the stages a lesson held back at the last tell (a bit a stage) */
  let showTold=null,showHid=0;const showUid=['','',''],showBox=[null,null,null],showNew=[null,null,null];
  let parts=[],pending=null,timers=[],live=0,liveUnder=0;
  let W=1,H=1,OX=0,OY=0,DPR=1,G=null,gVer=-1,lastM=null,lastUnseen=null,primed=false;
  let prevBox=null,fullClear=true,anchors={},statusDraws=0;
  /* the effects canvas's whole grid (device px, FW x FH, its corner FL, FT in board px) and where in it the canvas
     stands this frame (BX, BY: THE EFFECTS' OWN BOX) */
  let FW=1,FH=1,FL=0,FT=0,BX=0,BY=0,bOver=0;
  const decals=[[],[],[]];
  /* the acts whose exit plays (exit, ITS EXIT TAKES ITS FIGURE): uid -> {c: the exit's effect, until: on the clock T} */
  const leaving=new Map();
  const seen=new Set(),casts=new Map(),acts=new Map(),lastGeo=new Map(),zones=new Map(),meter=new Map();
  /* the rival's cards the board held back while they spawned (S.unseen): each makes its entrance the pass it is first
     drawn, even when the snapshot that reveals it already holds it settled */
  const held=new Set();
  /* a moved act's row (its level circle and Show Time bar, rivals.css THE PARK BOARD'S ACTS) waits at its new tile
     until it has landed: the effects' time (T) its hold ends, by act (rowsOff). Entrances hold no row any more (owner,
     2026-12-01: "After your new takes, you can revert this change and have the level and showtime progress always
     show"; the drawn entrances land on the rest's feet line, never below the performance box). */
  const rowsUntil=new Map();
  const spawns=[],reborn=[];
  let phaseText=null,overtime=null,lastTen=-1,fxSeq=0,CUR=null,pumpAt=0;
  const stats={played:Object.create(null),log:[],celebrated:[],stormed:[],peak:0,peakEffect:0,refused:0,frames:0,drawn:0,shakes:0,sounds:[],calm:0,curtained:0,wiped:0,floorKept:0,halved:0};
  /* (the frame THE CALM'S SECOND STEP leaves to the next: frame) */
  let halfOdd=false;
  /* where the traced pieces were born (the suites read it: a plaque's spot, a gold ticket's start, a rose's throw, a
     star joining its rail), nothing more */
  const born=[];
  const effectCounts=new Map();
  const note=(kind,id)=>{stats.played[kind]=(stats.played[kind]||0)+1;stats.log.push({kind,id:String(id||''),t:+T.toFixed(3),clockMs:lastClock,at:Math.round(performance.now())});if(stats.log.length>400)stats.log.splice(0,200);};
  let lastClock=0;
  const markSeen=id=>{seen.add(id);if(seen.size>2048){const keep=[...seen].slice(-1024);seen.clear();for(const k of keep)seen.add(k);}};
  /* An effect that throws is caught where it plays (an effect, a timer, the reading of a pass, the steady things), so one
     bad effect never stops the others or the frame; each is kept for the suites and handed to rivals.js (opts.fault,
     Match.parkFault), which reports it to the game's crash reports once a match (2026-11-23: until then it was kept here
     and seen by nobody). */
  const fault=typeof o.fault==='function'?o.fault:null;
  /* what threw, as "Name: message" and then where: WebKit's stack holds only the frames (its first line is not the
     error's own, as Chromium's is), so the stack alone lost what went wrong there */
  function report(error){
    const said=error&&typeof error==='object'&&error.message!=null?String(error.name||'Error')+': '+String(error.message):String(error),stack=error&&error.stack?String(error.stack):'';
    stats.error=stack.startsWith(said)?stack:said+(stack?'\n'+stack:'');if(fault)try{fault(error);}catch(_){}
  }

  /* ---------- sprites ---------- */
  function tinted(key,col,mix){
    if(!usable(page))return null;
    /* (THE TINTED COPIES, ONCE A PAGE: the store holds the copies of the picture it was made from) */
    if(TINTS_OF!==page.img){TINTS.clear();TINTS_OF=page.img;BEADS=null;}
    const id=key+'|'+col+'|'+mix;let c=TINTS.get(id);if(c)return c;
    const tNew=pieces.working?0:performance.now();
    /* (a picture of the small sheet, r6:<name>, from its own cell of that sheet: THE CLOUD GULP's green bubbles) */
    let f=FRAMES[key],src=page.img;
    if(!f&&key.startsWith('r6:')){const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return null;f=[0,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size];src=sheet.img;}
    if(!f)return null;
    /* painted by the CPU and drawn from an ImageBitmap of itself once one is made, as the park board's sprites are: a
       canvas of the GPU's drawn on every frame cost a phone a snapshot of it each time (the Galaxy A50, 2026-11-26) */
    c=canvasOf(doc);c.width=f[3];c.height=f[4];const x=c.getContext('2d',{willReadFrequently:true});
    x.drawImage(src,f[1],f[2],f[3],f[4],0,0,f[3],f[4]);
    x.globalCompositeOperation='source-atop';x.fillStyle='rgba('+col+','+mix+')';x.fillRect(0,0,f[3],f[4]);
    if(TINTS.size>160)TINTS.clear();
    TINTS.set(id,c);
    if(typeof createImageBitmap==='function'){const c0=c;try{createImageBitmap(c0).then(b=>{if(TINTS.get(id)===c0)TINTS.set(id,b);},()=>{});}catch(_){}}
    if(pieces.working)pieces.colours++;
    else {const elapsed=performance.now()-tNew;pieces.cold++;pieces.coldMs+=elapsed;pieces.coldMax=Math.max(pieces.coldMax,elapsed);}
    return c;
  }
  function sprite(c,key,w,ax,ay,tint,mix){
    if(ax===undefined)ax=.5;if(ay===undefined)ay=.5;
    if(key.charCodeAt(0)===114&&key.startsWith('r6:')){
      const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return;
      if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t){c.drawImage(t,0,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;}}
      c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;
    }
    const f=FRAMES[key];if(!f)return;
    const x=f[1],y=f[2],fw=f[3],fh=f[4],ox=f[5],oy=f[6],FW=f[7],FH=f[8],k=w/FW;
    if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t)c.drawImage(t,0,0,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);return;}
    if(!usable(page))return;
    c.drawImage(page.img,x,y,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);
  }

  /* ---------- the canvas over the match screen ---------- */
  /* A box in the board's own CSS px: through the creator's measure where it hands one (o.rect: rivals.js hands
     Match.boardRect, the screen's box on a match and the box mapped back from the camera's scale where the board plays
     scaled inside a card's dialog, CardReplay), else the screen's. A box read off the screen alone put this canvas and
     the anchors off by the camera's scale there. */
  const measure=typeof o.rect==='function'?el=>o.rect(el):el=>el.getBoundingClientRect();
  function rectIn(el){if(!el||!el.getBoundingClientRect)return null;const r=measure(el),b=measure(board);return r.width||r.height?{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}:null;}
  /* Read only when the board was measured (S.G is new): the cards were seated or the board resized. */
  /* the park board's density (THE PHONE THAT STALLS, DRAWN AT 1X: 1 on a page that switched), which this canvas draws
     at no more than; none where the board has none to give */
  function parkSharp(){try{const s=park&&typeof park.sharpness==='function'?Number(park.sharpness()):NaN;return s>0?s:Infinity;}catch(_){return Infinity;}}
  /* the density this canvas draws at (place): the screen's, no more than the board's, and where this view's canvases
     are not both layers of the scene no more than the budget's */
  function fxDensity(){return Math.min(sceneBoth()?Infinity:BUDGET.dpr,Number(win.devicePixelRatio)||1,parkSharp());}
  function place(g){
    let left=0,top=0,w=g&&g.w||board.clientWidth||1,h=g&&g.h||board.clientHeight||1;
    try{
      const b=measure(board),r=measure(root);
      if(root!==board&&r.width>0&&r.height>0){left=Math.min(0,r.left-b.left);top=Math.min(0,r.top-b.top);w=Math.max(w,r.right-b.left)-left;h=Math.max(h,r.bottom-b.top)-top;}
      const q=sel=>root.querySelector?root.querySelector(sel):null;
      anchors={clock:rectIn(q('#m-timer')||q('#m-clock')),phase:rectIn(q('#m-phase'))||rectIn(q('#m-clock')),hand:rectIn(q('#m-hand')),energy:rectIn(q('#m-epips')||q('#m-energy'))};
    }catch(_){}
    OX=-left;OY=-top;
    /* THE EFFECTS AT THE STAGE'S DENSITY (plan D15: "effects drawn natively in the scene are drawn at the stage's full
       density"). The cap (BUDGET.dpr) is today's canvases': so many pixels to fill and for the page to lay over the
       board. A layer of the scene holds no pixels of its own, and one shown larger than it was drawn costs the scene
       MORE, not less: its small shapes are summed in the fragment program, and a fragment of a layer off the screen's
       grid sums four of the layer's pixels (12 Dec 2026, a 3x screen, the cloud's software GL: a landed Big
       Splash's puddle and rings under the figures, drawn at 2x and shown 1.5 times larger, took 367 to 397 ms of
       graphics work a frame against 270 at rest; one to one 293 to 295). So where both of this view's canvases are
       layers of the scene the density is the screen's, held by the board's own (park.sharpness). While one of them
       is the page's (the lab's arm with the under step alone) both keep the cap: they share one grid. */
    const dpr=fxDensity();
    const pw=Math.max(1,Math.round(w*dpr)),ph=Math.max(1,Math.round(h*dpr));
    W=w;H=h;DPR=dpr;FW=pw;FH=ph;FL=left;FT=top;
    /* measured again, the canvas is the whole grid until the next frame drawn fits it to its drawing (fit) */
    BX=0;BY=0;bOver=0;
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;fullClear=false;prevBox=null;}
    layFx();
  }
  /* the canvas laid where it stands in the grid (BX, BY) at its own size, at the grid's scale */
  function layFx(){
    const kx=W/FW,ky=H/FH,l=(FL+BX*kx).toFixed(2),t=(FT+BY*ky).toFixed(2),w=(cv.width*kx).toFixed(2),h=(cv.height*ky).toFixed(2),css=l+','+t+','+w+','+h;
    if(cv._pfxBox!==css){cv._pfxBox=css;cv.style.left=l+'px';cv.style.top=t+'px';cv.style.width=w+'px';cv.style.height=h+'px';}
  }
  function show(on){if(on!==lit){lit=on;cv.style.visibility=on?'visible':'hidden';}}

  /* ---------- the board's geometry ---------- */
  const stageBox=i=>G&&G.st&&G.st[i]||null;
  function geoOf(uid){
    uid=String(uid);
    const e=G&&G.by&&G.by[uid];
    if(!e)return lastGeo.get(uid)||null;
    /* (read again once the board has placed it: a body read before its first frame had only its tile) */
    const was=lastGeo.get(uid);if(was&&was._ver===gVer&&was._box===e&&!pv('sliding',uid)&&(was.fx!=null||!pv('figureBox',uid)))return was;
    /* (its tile where the board draws it this frame, held or on its way to its new one: THE AIM RIDES THE PERFORMER) */
    const tn=pv('tileNow',uid),at=tn&&tn.stage===e.stage&&tn.w>0&&tn.h>0?tn:e;
    let x=at.x,y=at.y,w=at.w,h=at.h;
    const fb=pv('figureBox',uid),sp=pv('spotOf',uid);
    /* its rest frame's box where the board gives it (fb.rest: the box without its act's travel, so a body read mid-bounce
       is read where it stands), and its feet (fx, fy) and its act's reach (up, side), which a carried figure is drawn
       from (figDraw) and boxed by (react) */
    const rb=fb&&fb.rest&&fb.rest.w>0&&fb.rest.h>0?fb.rest:fb;
    if(rb&&rb.w>0&&rb.h>0){x=rb.x;y=rb.y;w=rb.w;h=rb.h;}
    const s=Math.max(8,Math.min(w,h)),feet=y+h-2;
    /* a figure on its way to its new tile (the board's relayout) is read afresh each frame, and once more after */
    const g={uid,tile:e.uid,i:e.stage,side:e.side,x:x+(w-s)/2,y:feet-s,s,e:Math.max(s,42),cx:x+w/2,cy:feet-s*.44,feet,head:feet-s*.8,w,h,
      fx:fb&&fb.fx!=null?fb.fx:null,fy:fb&&fb.fy!=null?fb.fy:null,reachUp:fb&&fb.up>0?fb.up:0,reachSide:fb&&fb.side>0?fb.side:0,card:e.cardId||'',_ver:pv('sliding',uid)?-1:gVer,_box:e,_at:at,_seen:was?was._seen:T,
      /* (the scale the board draws its figure at there, spotOf's k: a moved body is drawn at the size it stood at, THE
         BODY STAYS WHERE IT STOOD) */
      k:sp&&sp.k>0?sp.k:null};
    lastGeo.set(uid,g);return g;
  }
  /* The rail of a stage, as the park board lights it (D-204): each side's two halves, from its sign at its own end of
     the stage, round both corners and along both rails to the Crowd line; sampled every pixel. */
  const railCache=new Map();
  function rail(i,side){
    const st=stageBox(i);if(!st)return null;
    const key=i+side+'|'+st.x+','+st.y+','+st.w+','+st.h+','+st.mid;
    let r=railCache.get(key);if(r)return r;
    /* the board's own paths where it offers them (railOf), so what runs along the rail runs on its bulbs */
    const own=pv('railOf',i,side);
    if(own&&own.paths&&own.paths.length===2){
      r=own.paths.map(P=>{const pts=[];for(let s=0;s<=P.L;s+=1)pts.push(P.at(s));return {pts,L:pts.length};});
      railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
    }
    const MD=6,MR=Math.max(6,Math.min(30,st.w*.25)),c=st.x+st.w/2,mid=st.mid||(st.y+st.h/2);
    const sg=side==='rival'?1:-1,ey=side==='rival'?st.y+MD:st.y+st.h-MD,end=side==='rival'?mid-7:mid+7;
    const paths=[-1,1].map(dir=>{
      const pts=[],edge=dir<0?st.x+MD:st.x+st.w-MD,x1=edge-dir*MR,run=Math.max(0,Math.abs(x1-c));
      for(let s=0;s<=run;s+=1)pts.push([c+dir*s,ey]);
      const ccx=x1,ccy=ey+sg*MR,a0=sg>0?-PI/2:PI/2,a1=dir>0?0:PI;
      let da=a1-a0;while(da>PI)da-=TAU;while(da<-PI)da+=TAU;
      const L=Math.abs(da)*MR;
      for(let s=1;s<=L;s+=1){const a=a0+da*s/L;pts.push([ccx+Math.cos(a)*MR,ccy+Math.sin(a)*MR]);}
      for(let y=ccy;sg>0?y<=end:y>=end;y+=sg)pts.push([edge,y]);
      return {pts,L:pts.length};
    });
    r=paths;railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
  }
  const railAt=(P,s)=>P.pts[clamp(Math.round(s),0,P.L-1)];
  const crowdAt=i=>{const st=stageBox(i);return st?{x:st.x+st.w/2,y:st.mid||st.y+st.h/2}:{x:W/2,y:H/2};};
  function halfOf(i,side){
    const st=stageBox(i);if(!st)return {x:0,y:0,w:W,h:H,cx:W/2,cy:H/2};
    const h=st.half&&st.half[side]||{x:st.x,y:side==='rival'?st.y:st.y+st.h/2,w:st.w,h:st.h/2};
    return {x:h.x,y:h.y,w:h.w,h:h.h,cx:h.x+h.w/2,cy:h.y+h.h/2};
  }
  /* THE STAGE'S FLOOR, EDGE TO EDGE (owner, 2026-12-09, of a Blizzard on the live board: "Make sure stage effects such as
     freeze, cover the whole stage edge to edge (their side) with proper corner radius (there's space around it in the
     screenshot)"). What an effect lays over a whole stage or a half of one -- a Blizzard's cold, frost, flakes and drift,
     an Amp Up's field, a Zone's floor, a Startle Horn's blast -- covers the stage's floor up to the rail, round its
     corners, and stops there: the park view's stageClip (10 px in from the stage's box, its corners 22 px round, at the
     stage's scale), the very box a half's Liquid Tide fills and the won curtain covers, a half's cut at the Crowd line.
     From 2026-11-25 (the rounded corners for Blizzard and Amp Up) to this day they were clipped 4 px further in, and a
     band of the floor in its tide's colour showed between them and the rail all the way round. floorOf: the floor of a
     stage (side null) or of a side's half, in board px; floorPath: the whole floor's path (D: board px to the drawing's
     units), false where the park view has not laid the stage. */
  function floorOf(i,side){
    const k=pv('stageClip',i);if(!k||!(k.w>0&&k.h>0))return null;
    if(!side)return k;
    const h=halfOf(i,side),y0=Math.max(k.y,h.y),y1=Math.min(k.y+k.h,h.y+h.h);
    return y1>y0?{x:k.x,y:y0,w:k.w,h:y1-y0,r:k.r}:null;
  }
  function floorPath(c,i,D){
    const k=floorOf(i);if(!k)return false;const u=typeof D==='function'?D:(v=>v);
    roundBox(c,u(k.x),u(k.y),u(k.w),u(k.h),u(Math.max(0,Math.min(k.r,k.w/2,k.h/2))));return true;
  }
  /* Where a side's Liquid Tide stands this frame (D-213, 2026-11-25: the park board's Hype meter is the classic tides,
     inside the stage's border): its surface's place in the side's half at the share of the Crowd the board draws
     (railOf's frac, the tide's own curve), from the half's own end; x kept inside the border. A tide at nothing stands
     just inside the border at its own end. */
  function tideAt(i,side,x){
    const st=stageBox(i);if(!st)return {x:W/2,y:H/2,frac:0,inset:0,half:halfOf(i,side)};
    const h=halfOf(i,side),R0=pv('railOf',i,side),frac=R0&&Number.isFinite(R0.frac)?clamp(R0.frac,0,1):0,inset=10*(st.w||120)/120;
    const depth=clamp(frac*h.h,inset+2,h.h),y=side==='rival'?h.y+depth:h.y+h.h-depth;
    return {x:clamp(x==null?h.cx:x,st.x+inset+4,st.x+st.w-inset-4),y,frac,inset,half:h};
  }
  /* Where a side's cards come from: yours from the hand under the stage, the rival's from above it. */
  function handOf(i,side){
    const st=stageBox(i),cx=st?st.x+st.w/2:W/2;
    if(side==='you'){const h=anchors.hand;return {x:cx,y:h?h.y+Math.min(30,h.h*.4):(st?st.y+st.h+30:H-40)};}
    return {x:cx,y:st?st.y-14:10};
  }
  const actsOn=(i,side,filter)=>{const out=[];for(const r of acts.values())if(r.stageIdx===i&&(!side||r.side===side)&&(!filter||filter(r))){const g=geoOf(r.uid);if(g)out.push(g);}return out;};
  const performers=(i,side)=>actsOn(i,side,r=>r.type!=='attraction');
  const strongest=list=>list.slice().sort((a,b)=>b.s-a.s||a.y-b.y)[0];
  const openStages=()=>{const m=lastM,out=[];for(let i=0;i<3;i++)if(!(m&&m.stages&&m.stages[i]&&m.stages[i].closed))out.push(i);return out;};

  /* ---------- the clock of the effects and their timers ---------- */
  /* snap (THE STILL RESULT): under Reduce Motion a Trick's result plays at its resolution, every beat it would have
     spaced over its first SNAP_S seconds at once (resolveTrick); a timer keeps it for what it then sets off */
  let snap=false;const SNAP_S=1.25;
  /* CLOCK_EPS: a timer falls due, and a piece ends, a microsecond early. The clock (T) and a piece's age are two sums of
     the same frame times from different starts, so at a whole number of frames (the suites' stepped frames, a
     display's even ones) they rounded to either side of the same moment: the bow's last drawing ended a frame before
     the timer that hands it to its fade (a frame with no act: park-effects 4g, Tests, 12 Dec 2026), or the fade came
     a frame early beside it. With one tolerance on both they fall on one frame; the sums differ by far less (about
     1e-11 s, hours into a page). */
  const CLOCK_EPS=1e-6;
  const at=(d,fn)=>{if(snap&&rm&&(d||0)<=SNAP_S)d=0;timers.push({at:T+Math.max(0,d||0),fn,ctx:CUR,snap});};
  /* fn on the next frame, whatever the clock does meanwhile (a hit-stop holds it): a timer of no time set this frame falls
     due in this frame's own timers, after the events that set it (frames counts the frames drawn) */
  let frames=0;
  const atNext=fn=>{timers.push({at:T,fn,ctx:CUR,snap,frame:frames});};
  /* a moved act keeps its row hidden until it has landed; with motion off nothing is carried, and the rows stand as the
     match state they are (D-162) */
  function holdRows(list,d){
    if(rm||!(d>0))return;const u=T+d;
    for(const r of list){const k=String(r.uid);if(!(rowsUntil.get(k)>=u))rowsUntil.set(k,u);}
  }
  function effect(kind,id,fn){
    const c={id:++fxSeq,kind,ev:String(id==null?'':id),n:0,peak:0},prev=CUR;CUR=c;
    let d=0;try{d=fn()||0;}catch(error){report(error);}finally{CUR=prev;}
    effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);
    note(kind,id);return d;
  }

  /* ---------- particles ----------
     {k: sprite | draw(c, p, u), x, y, w, vx, vy, ax, ay, drag, rot, vr, life, delay, a / s / sx / sy keyframes, blend,
      tint, mix, z, path(u) | tick(p, dt, u), floor (bounce line), sway, cos (cosmetic), must, hold (a status: kept whole
      under Reduce Motion), big (draws across the screen), ext (the reach of its drawing about x, y, for the next frame's
      clear) or kept ([x0, y0, x1, y1]: a fixed box its drawing never leaves, cleared in place of that square)} */
  function rmStill(p){
    /* Reduce Motion: the impact frame, still, for 0.5 s (a status for its whole life; rmLife: a mark of THE STILL RESULT,
       its own), faded in and out (rmEnv); rmA: a still that plays its own fade (its a over its life, never its scale). */
    if(p.path){try{const q=p.path(.999,p);p.x=q[0];p.y=q[1];}catch(_){}}
    p.vx=p.vy=p.ax=p.ay=p.vr=0;p.path=null;p.sway=0;
    if(p.tick&&!p.rmTick)p.tick=null;
    if(!p.hold)p.life=p.rmLife||Math.min(p.life||.5,.5);
    if(p.rmA)return;
    let best=0,bu=0;for(let u=0;u<=1.0001;u+=.125){const a=kf(p.a,u);if(a>best+1e-3){best=a;bu=u;}}
    p.uFix=bu;
  }
  /* A still comes in over 0.08 s and goes over the last 0.3 s of its life (at most 40% of it): it had stood at its
     brightest for its half second and gone in one frame, which read as the game sticking (owner, 2026-11-29). */
  function rmEnv(p){const L=p.life||0;if(!(L>0))return 1;const t=Math.max(0,p.age);return clamp(Math.min(t/.08,(L-t)/Math.min(.3,L*.4)),0,1);}
  /* The stages a lesson holds back (S.lesson.hide: the First Show on the park board shows its side stages at M5, as
     today's board does, rivals-route-park.js THE LESSON'S REVEAL): nothing born on one of them plays, a particle or a
     status, and no Hype flows from it. A flight from elsewhere that only crosses one still flies. */
  let lessonHide=[];
  function onHidden(x,y){
    if(!lessonHide.length||!G||!G.st)return false;
    for(const i of lessonHide){const g=G.st[i];if(g&&x>=g.x-8&&x<=g.x+g.w+8&&y>=g.y-14&&y<=g.y+g.h+14)return true;}
    return false;
  }
  /* ---------- THE CURTAIN OVER ITS STAGE ----------
     (owner, 2026-11-29, on the live board: "Satin curtains are nice but they need to appear over characters/tricks not
     under them. The speaker is showing on top of it at the top right stage") A won stage's curtain is drawn on the park
     board's pk-air, and this canvas is laid over it (z 7, after it): an Amp Up's speaker and its field's light, a
     Crescendo's notes, a Sneak's wisps, a Freeze's ice, a stink cloud's puffs, anything played on the stage or spilling
     onto it, stood on the closed curtain. The park view says how far each stage's curtain covers it (curtainOf: 0
     open, the two halves' k while its Ovation closes them, 1 shut; covers, read each frame) and where (stageClip, the
     stage's floor; shut, its Crowd line's band across the rails too, where the crown and the line's clamps stand over
     the curtain). Then:
     - a stage shut plays nothing of its own: what was born on it goes (shutStage), nothing more is born on it (add),
       its acts' and fields' marks are not drawn (statusList), its steady notes, wisps and puffs stop (steady), and a
       Trick of the engine's on it alone ends (ctLive), so the canvas can go still over a won stage;
     - everything else this canvas draws where a curtain stands -- a stage's own while its halves close, the light of a
       neighbour's act, a Trick's reach -- is wiped off the curtain's place after it is drawn (wipe: the shapes the
       curtain covers, inside the boxes of what reached them, cleared on this canvas alone: no new canvas, no picture,
       no full-screen pass);
     - what plays OVER the curtain stays over it: the Ovation's crown slamming onto the closed curtain and its gold
       glow (over; no stars rise from it to the HUD since 2026-12-16), and a flight from another stage only crossing it
       (a Move's arc, a star on its way): those are drawn after the wipe. The crown, its clamps and the HUD stand over
       this canvas or in the park's own picture of the won stage, which is never touched. */
  let covers=[],shut=[false,false,false],OVER=false;
  /* the stage whose box holds a point (-1: none) */
  function homeOf(x,y){
    if(!G||!G.st)return -1;
    for(let i=0;i<3;i++){const g=G.st[i];if(g&&x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h)return i;}
    return -1;
  }
  /* the curtains as the park view draws them this frame */
  function readCovers(now){
    const was=shut;covers=[];shut=[false,false,false];
    if(!G||!G.st)return;
    for(let i=0;i<3;i++){
      const g=G.st[i],k=Math.min(1,Number(pv('curtainOf',i,now))||0);if(!g||!(k>0))continue;
      const L=pv('stageClip',i);if(!L||!(L.w>0&&L.h>0))continue;
      const s=(L.r/22)||1,cy=Number.isFinite(g.mid)?g.mid:g.y+g.h/2,band=k>=1?[cy-7*s,cy+7*s]:null;
      covers.push({i,k,L,band,x0:k>=1?g.x:L.x,x1:k>=1?g.x+g.w:L.x+L.w,y0:band?Math.min(L.y,band[0]):L.y,y1:band?Math.max(L.y+L.h,band[1]):L.y+L.h});
      if(k>=1)shut[i]=true;
    }
    for(let i=0;i<3;i++)if(shut[i]&&!was[i])shutStage(i);
  }
  function shutStage(i){
    for(const p of parts)if(!p.dead&&!p.over&&p.home===i){kill(p);stats.curtained++;}
    decals[i]=[];
  }
  /* what the Ovation plays over its own closed curtain (the crown's slam and its glow) */
  function overCurtain(fn){const was=OVER;OVER=true;try{fn();}finally{OVER=was;}}
  /* a Trick of the engine's that touches only shut stages (its stage, the body it moved and where to): nothing of it shows */
  function ctShut(inst){
    if(!shut[inst.stage]||inst.id==='grand_parade'||inst.id==='spotlight_flick')return false;
    if(inst.toStage!=null&&!shut[inst.toStage])return false;
    const a=inst.aimUid&&acts.get(String(inst.aimUid));if(a&&!shut[a.stageIdx])return false;
    const f=inst.from;if(f&&f.i!=null&&!shut[f.i])return false;
    return true;
  }
  const meetsCover=(b,c)=>!b||(b[0]<c.x1&&c.x0<b[2]&&b[1]<c.y1&&c.y0<b[3]);
  /* the shapes a curtain covers, as one path: shut, its rounded floor and the band of its Crowd line on either rail;
     closing, its two halves, each rounded where the floor is */
  function coverPath(c,v){
    const L=v.L,r=Math.max(0,Math.min(L.r,L.w/2,L.h/2));
    const side=(x,w,left)=>{const q=Math.max(0,Math.min(r,w,L.h/2)),y=L.y,h=L.h;
      if(left){c.moveTo(x+w,y);c.lineTo(x+q,y);c.arcTo(x,y,x,y+q,q);c.lineTo(x,y+h-q);c.arcTo(x,y+h,x+q,y+h,q);c.lineTo(x+w,y+h);}
      else{c.moveTo(x,y);c.lineTo(x+w-q,y);c.arcTo(x+w,y,x+w,y+q,q);c.lineTo(x+w,y+h-q);c.arcTo(x+w,y+h,x+w-q,y+h,q);c.lineTo(x,y+h);}
      c.closePath();};
    if(v.k>=1){
      c.moveTo(L.x+r,L.y);c.arcTo(L.x+L.w,L.y,L.x+L.w,L.y+L.h,r);c.arcTo(L.x+L.w,L.y+L.h,L.x,L.y+L.h,r);c.arcTo(L.x,L.y+L.h,L.x,L.y,r);c.arcTo(L.x,L.y,L.x+L.w,L.y,r);c.closePath();
      if(v.band){const h=v.band[1]-v.band[0];c.rect(v.x0,v.band[0],L.x-v.x0,h);c.rect(L.x+L.w,v.band[0],v.x1-L.x-L.w,h);}
      return;
    }
    const hw=L.w/2*v.k;if(!(hw>0))return;
    side(L.x,hw,true);side(L.x+L.w-hw,hw,false);
  }
  /* wipe what was drawn where each curtain stands, inside the box of what reached it this frame (null: anywhere) */
  function wipeCovers(reach){
    for(let n=0;n<covers.length;n++){
      const b=reach[n];if(b===undefined)continue;const v=covers[n];
      const x0=Math.max(v.x0,b?b[0]:-1e9)-1,y0=Math.max(v.y0,b?b[1]:-1e9)-1,x1=Math.min(v.x1,b?b[2]:1e9)+1,y1=Math.min(v.y1,b?b[3]:1e9)+1;
      if(!(x1>x0&&y1>y0))continue;
      ctx.save();base(ctx);ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';
      ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();
      ctx.beginPath();coverPath(ctx,v);ctx.fill();
      ctx.restore();stats.wiped++;
    }
  }
  function add(p){
    const c=CUR;
    if(lessonHide.length&&onHidden(Number(p.x)||0,Number(p.y)||0))return null;
    /* a shut stage plays nothing of its own (THE CURTAIN OVER ITS STAGE); what plays over its curtain still does */
    if(OVER)p.over=true;
    p.home=homeOf(Number(p.x)||0,Number(p.y)||0);
    if(!p.over&&p.home>=0&&shut[p.home]){stats.curtained++;return null;}
    /* Reduce Motion: no cosmetic sparkle, nothing flying, no figure carried (it stands in its rest pose, D-207). */
    if(rm&&(p.cos||p.flying||(p.draw&&p.draw._fig&&!p.rmFig)))return null;
    if(rm&&snap&&p.delay>0&&p.delay<=SNAP_S)p.delay=0;
    /* a carried figure is never refused: the board's own figure is hidden for it (carry), so refusing it left the act
       unseen (a crew's third and fourth members' entrances, a sweep of 2026-11-26); past its effect's budget it is
       drawn uncounted, and at the screen's it takes a cosmetic's place where one is live */
    const fig=!!(p.draw&&p.draw._fig),over=!!c&&c.n>=BUDGET.perEffect;
    /* a figure of an act whose exit plays is that exit's alone (ITS EXIT TAKES ITS FIGURE) */
    if(fig&&leaving.size){const q=leaving.get(p.draw._uid);if(q&&q.c!==c&&T<q.until)return null;}
    if(over&&!fig){stats.refused++;return null;}
    const n=live+statusDraws;
    if(p.cos&&n>BUDGET.cosmeticAbove){stats.refused++;return null;}
    if(n>=BUDGET.onScreen){
      if(!p.must&&!fig){stats.refused++;return null;}
      let k=-1;for(let j=0;j<parts.length;j++)if(parts[j].cos&&!parts[j].dead){k=j;break;}
      if(k>=0)kill(parts[k]);else if(!fig){stats.refused++;return null;}
    }
    if(c&&!over){c.n++;if(c.n>c.peak)c.peak=c.n;p.fx=c;}
    /* (an exit's pieces ride with the spot its act keeps, an entrance's with its act's tile: follow; never another act's
       figure, which an effect may move as well (a Huge landing hops its neighbours), nor a piece that clears a fixed box
       of its own, kept, which a ride would leave behind) */
    if(p.fol===undefined&&c&&c.fol&&!p.kept&&!(p.draw&&p.draw._uid&&p.draw._uid!==c.fol.uid))p.fol=c.fol;
    p.age=-(p.delay||0);p.born=T;p.vx=p.vx||0;p.vy=p.vy||0;p.rot=p.rot||0;
    if(rm)rmStill(p);
    if(p.trace){born.push({t:p.trace,x:+(+p.x||0).toFixed(1),y:+(+p.y||0).toFixed(1),h:p.traceH===undefined?null:+(+p.traceH).toFixed(1),T:+(T+(p.delay||0)).toFixed(3)});if(born.length>300)born.splice(0,100);}
    live++;if(p.under)liveUnder++;(pending||parts).push(p);
    return p;
  }
  function kill(p){if(p&&!p.dead){p.dead=true;live--;if(p.under)liveUnder--;if(p.fx)p.fx.n--;}}
  /* THE PICTURES' CLOCK (the owner's video from the Android app, 2026-12-03: "The animation of some performers still
     sometimes has a jump when they exit the stage"): a piece is as old as the effects' clock has run since it was made, the clock its timers keep.
     One made this frame (an effect started from the frame's events, or by a timer that fell due) is not aged by the
     frame it was made in: its first frame is its start. It had been, so each piece ran a frame ahead of the timers set
     beside it, and every picture an effect hands on to the next at a timer (a bow's last drawing to its fade, the Hook's
     wait to its yank, the ice block to its shards) was gone a frame before the next came: a frame of nothing, as long as
     the frame its effect started in (up to a tenth of a second, and held by a hit-stop meanwhile). Now a piece whose life
     is the time to a timer ends on the very frame that timer adds what follows it. */
  function step(DT){
    pending=[];
    const keep=[];
    for(const p of parts){
      if(p.dead)continue;
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      const dt=p.born===T?0:DT;
      p.age+=dt;
      if(p.age<0){keep.push(p);continue;}
      if(!p.started){p.started=true;if(p.onStart)try{p.onStart(p);}catch(_){}}
      const u=p.life?Math.min(1,p.age/p.life):0;
      try{
        if(p.tick)p.tick(p,dt,u);
        else if(p.path){const q=p.path(p.pe?EZ[p.pe](u):u,p);p.x=q[0];p.y=q[1];}
        else if(!rm){
          p.vx+=(p.ax||0)*dt;p.vy+=(p.ay||0)*dt;
          if(p.drag){const f=Math.exp(-p.drag*dt);p.vx*=f;p.vy*=f;}
          p.x+=p.vx*dt+(p.sway?Math.sin(p.age*(p.swf||7)+(p.ph||0))*p.sway*dt:0);p.y+=p.vy*dt;
          if(p.floor!==undefined&&p.y>p.floor){p.y=p.floor;p.vy=-Math.abs(p.vy)*(p.bounce||0);p.vx*=.55;p.vr=(p.vr||0)*.45;}
        }
      }catch(_){p.kill=true;}
      if(!rm)p.rot+=(p.vr||0)*dt;
      if(p.life&&p.age>=p.life-CLOCK_EPS){kill(p);if(p.onEnd)try{p.onEnd(p);}catch(_){}continue;}
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      keep.push(p);
    }
    parts=keep.concat(pending.filter(p=>!p.dead));pending=null;
  }
  /* ---------- drawing ---------- */
  /* Each picture drawn leaves its box (CSS px); the next frame clears those boxes, joined where they meet, and not the
     whole canvas: a phone's GPU pays for every pixel a frame touches, and a few stars over three stages would
     otherwise clear the screen between them. */
  let box=null;
  const grow=(x,y,r)=>{(box||(box=[])).push([x-r,y-r,x+r,y+r]);};
  const meets=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
  function joined(list){
    const out=[];
    for(const r of list){let q=r;for(let k=out.length-1;k>=0;k--)if(meets(out[k],q)){const o=out.splice(k,1)[0];q=[Math.min(o[0],q[0]),Math.min(o[1],q[1]),Math.max(o[2],q[2]),Math.max(o[3],q[3])];k=out.length;}out.push(q);}
    return out;
  }
  function base(c){c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);}
  /* Everything drawn last frame lay in its boxes (prevBox) unless fullClear says otherwise, so once anything was drawn
     the canvas is cleared whole: the same pixels. A canvas cleared only in part keeps its last frame, and Chrome on
     Android copies a canvas changed in part before it draws on it again (the Galaxy A50, 2026-11-26, the board's speed
     check round 15: the normal board 18 to 29 frames a second as cleared in part, 38 cleared whole; the busiest moment
     19 against 24). A canvas cleared whole starts its frame afresh. Nothing drawn and nothing to clear: left as it is. */
  function clear(){
    ctx.setTransform(1,0,0,1,0,0);
    if(fullClear||prevBox){ctx.clearRect(0,0,cv.width,cv.height);fullClear=false;}
  }
  /* THE EFFECTS' OWN BOX (2026-11-29, the Galaxy A50's slow second: round 37 read 46 ms of script a frame and gaps of
     half a second with Startle Horn, Magnet Beam, Amp Up and Big Splash playing together, the phone's graphics behind).
     This canvas reached over the whole match screen and was cleared and laid over the board on every frame anything
     played, which on a performing board is every frame (the +N on its way to the rail); what it drew covered about 15%
     of it on a normal board and 20 to 60% with Tricks (the board's speed check, the cloud's census). On the Mali each
     canvas changed in a frame costs by its size (round 36: the canvas under the figures sized to what it holds took
     Big Splash from 33 to 43.5 frames a second). Now, before each frame is drawn, the box everything it draws stays
     inside is read from what draws it: each status's own box (its rect, or its reach about its place), each particle's
     square (the one each draw has always left for the next frame's clear: its reach at its size), a carried figure's
     square from the box its figure covered last frame at its size now, with room to move. The canvas stands on just
     that box, at the grid's own pixels (a corner a whole device pixel of the grid), and draws as before, its origin
     moved by the corner: the same pictures in the same places. A big particle, a status with no box, or a carried
     figure not drawn yet lays the canvas whole. While it shows it keeps its size and moves (sized again it is a new
     canvas for the phone's GPU), unless it holds four times the pixels the box needs, or over 1.6 times them for 30
     frames running (the canvas under the figures: 1.25; this one is sized again with room to grow, below). */
  const FX_PAD=6,FIG_ROOM=24;
  const pcLink=()=>{const o=globalThis.__PARK_PC_SHEETS__;if(o===true||o===false)return o;try{return document.documentElement.hasAttribute('data-rr-pc');}catch(_){return false;}};
  function fitBox(st,list){
    let r=null,whole=false;
    const add=(x0,y0,x1,y1)=>{if(r){if(x0<r[0])r[0]=x0;if(y0<r[1])r[1]=y0;if(x1>r[2])r[2]=x1;if(y1>r[3])r[3]=y1;}else r=[x0,y0,x1,y1];};
    for(const s of st){if(s.rect)add(s.rect[0],s.rect[1],s.rect[2],s.rect[3]);else if(s.r)add(s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r);else{whole=true;break;}}
    if(!whole)for(const p of list){
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      if(kf(p.a,u)*(p.alpha===undefined?1:p.alpha)<=.004)continue;
      if(p.big){whole=true;break;}
      if(p.kept){add(p.kept[0],p.kept[1],p.kept[2],p.kept[3]);continue;}
      /* (a particle riding a spot, follow, is boxed where draw() places it this frame, at the spot's size) */
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const k=Math.abs(kf(p.s,u)*Math.max(kf(p.sx,u),kf(p.sy,u))),e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,k)*Math.max(1,fk)+FX_PAD;
      add(px-e,py-e,px+e,py+e);
      if(p.draw&&p.draw._fig){if(p._fbR==null){whole=true;break;}const q=p._fbR*Math.max(1,k/(p._fbK||1))+FIG_ROOM;add(px-q,py-q,px+q,py+q);}
    }
    if(whole)return [0,0,FW,FH];
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)-2),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)-2),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)+2),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR)+2);
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  function fit(st,list){
    const B=fitBox(st,list);if(!B)return;
    let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
    /* (THE PC'S GRAPHICS LINK, rivals-route-park.js: on Google Play Games on PC a canvas sized again is a new texture made
       across the virtual machine's link to Windows, a round trip the GPU thread waits on, so there the canvas keeps the
       size it has whenever the box fits in it and only grows, with room, as above: about three new canvases a second in
       a busy match became none once it had grown. Phones keep the fitted box.) */
    const pc=pcLink()&&cv.width>1&&cv.height>1,was=!!prevBox||pc,big=cv.width*cv.height;
    bOver=was&&big>1.6*w*h?bOver+1:0;
    if(was&&cv.width>=w&&cv.height>=h&&(pc||big<=4*w*h&&bOver<30)){w=cv.width;h=cv.height;x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
    /* (outgrown while it shows, it is sized again with room to grow: a tenth more each way, never less than it was, so
       the pools and +N of a normal board coming and going do not make a new canvas about twice a second) */
    if((cv.width!==w||cv.height!==h)&&was&&(w>cv.width||h>cv.height)){const w2=Math.min(FW,Math.max(cv.width,Math.ceil(w*1.1))),h2=Math.min(FH,Math.max(cv.height,Math.ceil(h*1.1)));
      x0=Math.max(0,Math.min(x0-((w2-w)>>1),FW-w2));y0=Math.max(0,Math.min(y0-((h2-h)>>1),FH-h2));w=w2;h=h2;}
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;bOver=0;prevBox=null;fullClear=false;}
    else if(x0!==BX||y0!==BY)fullClear=true;
    /* THE SHOWN BOX FOLLOWS THE PICTURE (2026-12-03, a player's Samsung video: the rival's hopping crew drawn about 1.9
       times their size, half a lane to the right, over the won stage beside them, for a quarter second at a time). The
       canvas is laid again on every frame it is fitted: layFx writes the style only when the box it computes differs
       from the one written. It had been laid only when its corner or its size differed from the last fit's, which a
       measure (place) does not record: a measure lays it whole, and a fit back to the very box it held before at the
       grid's corner (the spotlights from above the frame and the glows past stage 0's left edge keep it there) resized
       the picture and left it shown in the whole grid's box, stretched by the grid's size over the box's about the
       screen's top left (a box half the screen wide: 1.9 times across) until the box next moved. */
    BX=x0;BY=y0;layFx();
  }
  function draw(){
    const st=statusList();
    /* The statuses carry the state of the match and are always drawn: when they grow, the oldest particles give way
       (cosmetic first, then the rest) so the screen never holds more than the budget. */
    let over=live+st.length-BUDGET.onScreen;
    for(const pass of [p=>p.cos,p=>!p.must,()=>true]){if(over<=0)break;for(const p of parts){if(over<=0)break;if(!p.dead&&pass(p)){kill(p);over--;}}}
    keepHidden(parts,frameNow());
    /* (what lies on the floor is drawn on the canvas under the figures: THE FLOOR UNDER THE FIGURES, ctUnder) */
    const list=parts.filter(p=>p.age>=0&&!p.dead&&!p.under).sort((a,b)=>(a.z||0)-(b.z||0));
    fit(st,list);
    clear();box=null;let n=0;
    /* drawn with the grid's origin moved by the canvas's corner (OX, OY are the board's place in the grid) */
    const ox=OX,oy=OY;OX=ox-BX/DPR;OY=oy-BY/DPR;
    try{
    /* THE CURTAIN OVER ITS STAGE: what reached each curtain this frame (undefined: nothing; null: anywhere; else its
       box), wiped off it once all is drawn, and what plays over a curtain, drawn after that */
    const reach=covers.length?[]:null,late=reach?[]:null;
    /* (a mark of one stage's own, st, is drawn inside that stage: it reaches no other stage's curtain) */
    const reached=(b,st)=>{for(let j=0;j<covers.length;j++){if((st!=null&&covers[j].i!==st)||!meetsCover(b,covers[j]))continue;const r=reach[j];if(r===null)continue;
      reach[j]=!b?null:r===undefined?[b[0],b[1],b[2],b[3]]:[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])];}};
    /* where a particle's drawing reaches (board px; null: anywhere): what it says (kept, ext), a carried figure's own
       drawing, else its width each way about its place at its size; tighter than the square its clear takes, which
       keeps room for the next frame, so the light of an act beside a curtain is not wiped off the curtain for nothing */
    const reachOf=(p,k)=>{
      if(p.big)return null;if(p.kept)return p.kept;if(p.draw&&p.draw._fig&&!p._fb)return null;
      /* (a particle riding a spot, follow, reaches about where draw() places it this frame, at the spot's size) */
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const e=(p.ext||(p.w||30))*Math.max(1,Math.abs(k))*Math.max(1,fk),b=[px-e,py-e,px+e,py+e];
      return p._fb?[Math.min(b[0],p._fb[0]),Math.min(b[1],p._fb[1]),Math.max(b[2],p._fb[2]),Math.max(b[3],p._fb[3])]:b;
    };
    /* a flight from another stage, or the Ovation's own over its curtain, where it meets a curtain */
    const overCover=(p,k)=>{
      if(!p.over&&!p.flying)return false;
      const b=reachOf(p,k);
      for(const c of covers)if(meetsCover(b,c)&&(p.over||p.home!==c.i))return true;
      return false;
    };
    let si=0;
    const drawStatus=upto=>{while(si<st.length&&(st[si].z||0)<=upto){const s=st[si++];try{ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';base(ctx);s.draw(ctx);ctx.restore();}catch(_){try{ctx.restore();}catch(_){}}if(s.rect)(box||(box=[])).push(s.rect);else if(s.r)grow(s.x,s.y,s.r);else fullClear=true;n++;
      if(reach)reached(s.rect||(s.r?[s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r]:null),s.st);}};
    /* one particle drawn */
    const paint=(p,u,a,s,sx,sy)=>{
      ctx.globalAlpha=Math.min(1,a);ctx.globalCompositeOperation=p.blend||'source-over';
      /* riding a spot (follow): placed and sized with it about its feet; a carried figure takes its size from the board */
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;p._X=X;p._Y=Y;}
      const ks=fk!==1&&!(p.draw&&p.draw._fig)?fk:1;
      ctx.setTransform(DPR,0,0,DPR,(X+OX)*DPR,(Y+OY)*DPR);
      if(p.rot)ctx.rotate(p.rot);
      if(s*ks!==1||sx!==1||sy!==1)ctx.scale(s*sx*ks,s*sy*ks);
      p._fb=null;
      try{if(p.draw)p.draw(ctx,p,u);else sprite(ctx,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(_){}
      /* (a carried figure's own box joins the square about its particle, which still holds what its draw adds: a badge) */
      const e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,Math.abs(s*Math.max(sx,sy)));
      if(p.big)fullClear=true;else if(p.kept)(box||(box=[])).push(p.kept);
      else{if(p._fb)(box||(box=[])).push(p._fb);grow(X,Y,e*Math.max(1,fk));}
      n++;
    };
    for(const p of list){
      drawStatus(p.z||0);
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1);if(a<=.004)continue;
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u);p._k=s*Math.max(sx,sy);p._a=Math.min(1,a);
      if(reach&&overCover(p,p._k)){late.push([p,u,a,s,sx,sy]);continue;}
      paint(p,u,a,s,sx,sy);
      if(reach)reached(reachOf(p,p._k));
    }
    drawStatus(Infinity);
    if(reach){wipeCovers(reach);for(const q of late)paint(q[0],q[1],q[2],q[3],q[4],q[5]);}
    }finally{OX=ox;OY=oy;}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.setTransform(1,0,0,1,0,0);
    prevBox=box?joined(box):null;stats.drawn=n;if(n>stats.peak)stats.peak=n;
    return n;
  }

  /* ---------- carrying a figure ---------- */
  /* The park board's figure of a body, drawn on this canvas (its feet at the particle), while the board's own is
     hidden: so a figure can fly a Move, rise out of the lift ring, spin off on the Hook or dissolve. clip: a box in
     board pixels the drawing stays inside (its tile, its stage).
     The board's figure is hidden while this canvas draws it and shows again from the frame the drawing here ends: a
     frame of both shows nothing (the two stand in one pose at either end), a frame of neither is a blink (owner,
     2026-11-26: "You are responsible to make sure all is perfect"; a hop's end, a Move's take-off and landing and a
     code entrance's end each left 2 to 5 frames of no figure). carry() hides it where the hiding starts before the
     drawing (a figure on its way in, a crate it opens out of) and ends with that effect's drawing, less HAND_MS (the
     board paints a frame's figures before this canvas steps, so its clock reaches the end first; both on the frame's own
     time, frameNow); and each frame a
     figure is drawn here keeps its board figure hidden at least until that drawing ends, on this canvas's own clock (a
     hit-stop holds it: keepHidden). hideTo keeps what was asked, for keepHidden to extend. */
  const HAND_MS=20,hidUntil=new Map();
  function hideTo(uid,until){uid=String(uid);hidUntil.set(uid,until);pv('hideFigure',uid,until);}
  function carry(g,ms){if(g&&!rm)hideTo(g.uid,frameNow()+Math.max(0,ms));}
  /* the frame's own time (S.now), the clock the board reads its hidden figures by: the moment this canvas is drawn is
     later in the frame by however long the frame's work took, and a hide timed from it ended a frame after its drawing
     here (a code entrance's end, a crew member's) */
  function frameNow(){return lastNow||performance.now();}
  /* THE GIFT BOX FROM THE DROP (owner, 2026-12-14, of his recordings of the park board on the new renderer: the Snack
     Cart he played stood on its tile as its cart, vanished when the server answered, and came back out of the set-up's
     gift box; asked which he wanted, he chose "Gift box from the drop"). Your Attraction on its way in stands as the
     set-up's gift box from the frame its card is dropped: the box comes out of its puff and lands with its thud there
     and then (what the set-up opened with at the answer), breathes with its tile while the server has not answered (the
     pulse of your card on its way in, S.spawnAlpha, as its figure would), and the set-up goes on from it when the act
     comes (attractionSetup: on the clock the box has kept since the drop, so the cart unfolds 0.9 s after the drop where
     the answer has come by then, and with the box's stretch as soon as it comes where it has not). The board leaves
     the figure undrawn for it (rivals-route-park.js, syncFigures: boxed), BOX_HOLD_MS at a time, said again on each
     frame the box is up; a box withdrawn (a play the server refused) goes with its tile. A rival's Attraction, which is
     never seen on its way in, sets up as it did, and under Reduce Motion nothing here plays and the cart stands as it
     did (D-162).
     boxes: each waiting box by its tile's element, which the act that answers it takes over (rivals.js claimPendingActs). */
  const BOX_LIFE=.9,BOX_OPEN=.78,BOX_SOLID=.12,BOX_HOLD_MS=250,BOX_A=[[0,0],[.12,1]],BOX_S=[[0,.2],[.22,1.12,'out'],[.33,.94],[.42,1]];
  const boxes=new Map();
  let spawnAlpha=null;
  const boxPulse=()=>{if(typeof spawnAlpha!=='function')return 1;try{const v=Number(spawnAlpha(frameNow(),false));return v>0&&v<=1?v:1;}catch(_){return 1;}};
  function boxScan(){
    if(rm||!G||!usable(page)||!park||typeof park.giftBox!=='function')return;
    for(const t of G.tiles||[]){
      const el=t.tile,d=el&&el.dataset;
      if(!d||d.pending!=='1'||d.pendingKind!=='attraction'||boxes.has(el))continue;
      /* (only where the board holds its figure back for the box: a figure it draws keeps its tile) */
      if(pv('giftBox',t.uid)!==true)continue;
      effect('setup-box',t.uid,()=>boxWaits(t));
    }
  }
  function boxWaits(t){
    const uid=String(t.uid),node=t.tile,g=geoOf(uid);if(!g)return 0;
    /* (the set-up's opening, here: the crate appears where the attraction will stand, out of a puff) */
    glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
    smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});
    const box=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,z:36,ext:g.e*2,must:true,box:uid,alpha:0,
      tick(p){
        /* withdrawn (the server refused the play), or its act came with no set-up to open it (a board read afresh) */
        const e=G&&G.by&&G.by[uid],d=node.dataset;
        if(!e||e.tile!==node||!d||d.pending!=='1'){p.kill=true;return;}
        /* (where its figure would stand this frame: a half laid out again while it waits moves it) */
        const q=geoOf(uid);if(q){p.x=q.cx;p.y=q.feet;p.w=q.e*.85;p.ext=q.e*2;}
        hideTo(uid,frameNow()+BOX_HOLD_MS);
        p.alpha=kf(BOX_A,Math.min(1,p.age/BOX_LIFE))*boxPulse();
      },
      draw(c,p){const k=kf(BOX_S,Math.min(1,p.age/BOX_LIFE));c.scale(k,k);sprite(c,'crate',p.w,.5,.92);},
      onKill(p){if(boxes.get(node)===p)boxes.delete(node);}});
    if(!box)return 0;
    boxes.set(node,box);hideTo(uid,frameNow()+BOX_HOLD_MS);
    /* its thud, as it lands (opened: the act whose set-up took the box over meanwhile) */
    at(.25,()=>{if(box.dead&&!box.opened)return;const q=geoOf(box.opened||uid)||g;cue('crate');impact(q.cx,q.feet-4,{size:.7,fy:q.feet,shake:2});});
    return BOX_LIFE;
  }
  /* a particle that carries a figure to its end, as an onStart: the hide is set again from the particle's own life once
     it starts, so it ends HAND_MS before the drawing does (a carry timed from its effect's start ran up to a frame past
     the drawing, a frame of no figure at a code entrance's end) */
  const handBack=g=>p=>carry(g,Math.max(0,p.life-Math.max(0,p.age))*1000-HAND_MS);
  function keepHidden(list,now){
    if(rm)return;
    let ends=null;
    for(const p of list){const u=p.draw&&p.draw._uid;if(!u||p.dead||!p.life||p.age<0)continue;const e=now+(p.life-p.age)*1000-HAND_MS;(ends||(ends=new Map())).set(u,Math.max(ends.get(u)||0,e));}
    if(ends)for(const [u,e] of ends)if(e>(hidUntil.get(u)||0))hideTo(u,e);
  }
  /* What a carried figure covered this frame (the board's drawFigure gives its box in canvas pixels), in board pixels
     on the particle: the next frame clears that box (draw), not a square of the figure's narrower side about its feet,
     which a tall figure overtops (a frame of its top was left on this canvas, a smear while it moved and a picture
     after it ended, shown again with the next effect); dk, the scale of the tile it was drawn at (o.scale aside), for the
     suites (stats().figures[].dk, as the board's own probe().frames.k) */
  function drewAt(p,b,dk){if(p&&b.length===4){const q=p._fb=[b[0]/DPR-OX,b[1]/DPR-OY,b[2]/DPR-OX,b[3]/DPR-OY];p._dk=dk>0?dk:null;
    /* (its reach from where it was drawn, its particle or the spot it rides, at its size, for the next frame's box: fit) */
    const cx=p.fol&&p._X!=null?p._X:p.x,cy=p.fol&&p._Y!=null?p._Y:p.y;
    p._fbR=Math.max(Math.abs(q[0]-cx),Math.abs(q[2]-cx),Math.abs(q[1]-cy),Math.abs(q[3]-cy));p._fbK=Math.max(1e-3,Math.abs(p._k||1));}}
  /* THE SPOT A LEAVING ACT KEEPS (rivals-route-park.js; owner, 2026-11-29: "when a performer is doing their exit
     reaction, they should still take space"): the board keeps a leaving act's spot while its exit plays there, and when
     its half is laid out again meanwhile (a card played there) it slides that spot with the others. Everything the exit
     draws rides with it (an effect's follow: add gives it to each particle the effect makes, at once or later): drawn
     where the spot's feet stand this frame, scaled with it about them. Read once a frame; where the board no longer
     keeps the spot (its exit has played) the pieces stay where it last stood and fade out in FOL_FADE_MS (its fourth
     number, a factor of their alpha): the half closes up over that place then, and a rose still lying there for its
     1.6 s was drawn over the performer that slid in (owner's park QA, 2026-11-30: a rival's roses on the Balloon
     Vendor's head). Null where the board has no figure there.
     An entrance rides its act's tile the same way (THE ENTRANCE RIDES ITS TILE, entrance): a half laid out again
     while it plays (a leaving act's spot let go, another card played there) moved the newcomer, and its spotlight,
     burst ring, glow and dust stayed in the cell it had left, under whichever act slid in.
     AN EXIT NEVER GROWS WITH ITS SPOT (owner, 2026-12-01: "the rival had the 3 crew balls on the left stage, when they
     died, the bye animation was big and in the middle of the screen almost"): a leaving act's figure is drawn at the size
     it stood at (the board draws it no more, so nothing makes it bigger), and its exit's pieces rode a spot that grew
     when its half was laid out with fewer acts, its spotlight, roses and dust up to about five times their size over a
     figure that had not grown. The board no longer moves a leaving act's spot for a half that only lost acts (relayout:
     a crewmate's spot let go first, a neighbour moved off), and an exit's follow (grow false) takes a spot that shrinks
     or slides (a card played into the half) but never one that grows (that card played as the others' spots are let
     go). An entrance still grows with its tile: its figure is the board's, drawn at its tile's size. */
  const FOL_FADE_MS=200;
  /* the effect being made rides g's spot (its act's tile, or the spot a leaving act keeps): each piece it adds from here,
     at once or later (its timers keep the effect), unless the piece says otherwise. Not under Reduce Motion, where
     nothing moves (D-162). */
  function ride(g){const fol=rm?null:follow(g);if(CUR&&fol)CUR.fol=fol;return fol;}
  function follow(g,grow){
    const b0=g?pv('spotOf',g.uid):null;if(!b0||!(b0.k>0))return null;
    let at=-1,last=[0,0,1,1],lost=0;
    const f=()=>{const now=frameNow();if(at!==now){at=now;const b=pv('spotOf',g.uid);
      if(b&&b.k>0){lost=0;last=[b.fx-b0.fx,b.fy-b0.fy,grow===false?Math.min(1,b.k/b0.k):b.k/b0.k,1];}
      else{if(!lost)lost=now;last=[last[0],last[1],last[2],Math.max(0,1-(now-lost)/FOL_FADE_MS)];}}return last;};
    f.ax=b0.fx;f.ay=b0.fy;f.uid=String(g.uid);return f;
  }
  function figDraw(g,o){
    o=o||{};
    /* a particle stands at the figure's (cx, feet), the middle of its rest box; its feet are drawn where the board's own
       stand (fx, fy), so the two pictures meet exactly at either end of a carry. THE CODE ENTRANCE'S FEET (2026-12-03): a
       figure read before the board had placed it (an act just come on, its first drawing still being cut) has no feet
       yet, and its code entrance stood them on its tile's bottom edge, 14 px below the board's own floor line, where the
       board then took it over (every rival card, whose drawn entrance is not on the device): they are read again each
       frame until the board has placed it */
    let dx=0,dy=0,got=false;
    const feet=()=>{if(got||!g)return;const q=g.fx!=null?g:geoOf(g.uid);if(q&&q.fx!=null&&q.fy!=null){dx=q.fx-g.cx;dy=q.fy-g.feet;got=true;}};
    feet();
    const f=(c,p)=>{
      if(!g)return;
      feet();
      const k=o.clip,b=[];
      if(k){
        const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(k.x,k.y,k.w,k.h);c.clip();c.setTransform(m0);
        const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
        pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,true);
        c.restore();drewAt(p,b,O.drawnK);return;
      }
      const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
      // The bitmap deck is above the entire scene. Give an actor inside a bubble or a grip to a scene layer
      // between the back and front of the effect, using exactly this transform. It must never be drawn twice.
      const transit=p?.transit;
      if(transit&&abilityOn()&&abilities.includes(transit)&&tlLayer('flight')?.c){
        tlCarried(c,g.uid,O,false);
        const cr=TL_CARRY.get(g.uid);if(cr){cr.body=p;transit.frame=frames;return;}
      }
      pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,false);if(o.ice)icy(c,b);else if(o.green)sickly(c,b,typeof o.green==='function'?o.green(p):o.green);drewAt(p,b,O.drawnK);
    };
    f._fig=true;f._uid=g?String(g.uid):null;return f;
  }
  /* the cool of the ice over a figure just drawn here, in the box it was drawn in (canvas px): the board's own frozen
     figure's, rgb(150, 215, 255) at 0.42 over it (rivals-route-park.js paintFrames), for a frozen act carried out of its
     ice (exit) */
  function icy(c,b){if(b.length!==4)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=.42;c.fillStyle='rgb(150,215,255)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  /* the stink's green over a figure just drawn here, as icy's cool, a at its strongest: an act a Stink Cloud takes turns
     the fog's green as it goes (THE CLOUD GULP) */
  function sickly(c,b,a){if(b.length!==4||!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=Math.min(1,a);c.fillStyle='rgb(132,206,52)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  /* Drawn inside a stage's floor (the canvas's inStage: its box less 7 px, rounded), whatever the particle's place. */
  function inStage(i,draw){
    const st0=stageBox(i);
    const w=(c,p,u)=>{const st=stageBox(i)||st0;if(!st){draw(c,p,u);return;}const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();
      if(c.roundRect)c.roundRect(st.x+7,st.y+7,st.w-14,st.h-14,20);else c.rect(st.x+7,st.y+7,st.w-14,st.h-14);c.clip();c.setTransform(m0);draw(c,p,u);c.restore();};
    w._fig=!!draw._fig;w._clip=draw._clip;w._uid=draw._uid;return w;
  }
  /* An Amp's link (the canvas since v63): from just above the Amp act's head to just above the amped act's, bowed over
     the heads between; each head where its figure stands this frame (owner's review: a link left hanging in the air
     when the figure moved). */
  let ampBeads=[];
  /* (each locked Trick's reticle where it was drawn this frame, for the suites: THE AIM RIDES THE PERFORMER) */
  let reticles=[];
  /* The beads of every link, made once (2026-11-24, the owner's "battle screen laggy and choppy"): a link's beads were
     ~170 draws a frame on the dense board, each the 216 px gold glow scaled down to 10-17 device px. A bead's look
     depends only on its wave (its size 6 + 4 wave CSS px, its alpha .35 + .55 wave) and on where its centre falls
     inside a device pixel (the glow is sampled 16 to 1 there, so that fraction shapes its edge), so the sheet holds it
     at BEAD_Q waves (a step of 0.1 device px in size, under 1% in alpha) and at each quarter of a device pixel across
     and down, each drawn once from the same tinted glow with the same smoothing at its exact device size and with its
     alpha in its pixels; a frame copies each bead's cell 1:1 at a whole device pixel, which adds the same light under
     'lighter'. About 1 MB, made on the first frame an Amp links, and again when the resolution changes. */
  /* The gold that rises through the acts' rows at half strength: a lit Crescendo's notes and an Amp's beads and the notes
     that run along them. They cross the Show Time bar of the act above, and at full strength the gold hid the bar's fill
     (owner, 2026-11-25, of the bar's icons: lighter, "so it's not disturbing the progress bar that much. We need the same
     for amp as well") */
  const GOLD_SOFT=.5;
  const BEAD_Q=33,BEAD_P=4;
  function beadStrip(){
    /* (THE TINTED COPIES, ONCE A PAGE: one sheet a resolution, from the glow's tinted copy of the page's atlas) */
    const t=tinted('fx-glow',rgb(COL.gold),.9),f=FRAMES['fx-glow'];if(!t||!f)return null;
    if(BEADS&&BEADS.dpr===DPR&&BEADS.of===TINTS_OF)return BEADS;
    const startBead=pieces.working?0:performance.now();
    const resumed=typeof beadWork!=="undefined"&&beadWork&&beadWork.dpr===DPR&&beadWork.of===TINTS_OF&&beadWork.j>0;
    const big=f[3]/f[7]*10*DPR,cell=2*Math.ceil(big/2+2),half=cell/2;
    const cv2=canvasOf(doc);cv2.width=cell*BEAD_Q;cv2.height=cell*BEAD_P*BEAD_P;const x=cv2.getContext('2d',{willReadFrequently:true});if(!x)return null;
    for(let j=0;j<BEAD_Q;j++){const wave=j/(BEAD_Q-1),d=f[3]/f[7]*(6+4*wave)*DPR;x.globalAlpha=.35+.55*wave;
      for(let fy=0;fy<BEAD_P;fy++)for(let fx=0;fx<BEAD_P;fx++)x.drawImage(t,0,0,f[3],f[4],j*cell+half+fx/BEAD_P-d/2,(fy*BEAD_P+fx)*cell+half+fy/BEAD_P-d/2,d,d);}
    const beads=BEADS={cv:cv2,cell,half,dpr:DPR,of:TINTS_OF};
    /* handed to the GPU as a bitmap as soon as the browser has made one (round 8 of the speed check: a busy board copies
       some 280 beads a frame from it), as the sprites are */
    const bb=beads;if(typeof createImageBitmap==='function')try{createImageBitmap(cv2).then(b=>{if(BEADS===bb)bb.cv=b;},()=>{});}catch(_){}
    if(pieces.working)pieces.sheets++;
    else {const elapsed=performance.now()-startBead;pieces.live++;pieces.liveMs+=elapsed;pieces.liveMax=Math.max(pieces.liveMax,elapsed);if(resumed)pieces.resumed++;}
    return beads;
  }
  function headOf(g){const b=pv('figureBox',g.uid);return b&&b.w>0&&b.h>0?[b.x+b.w/2,b.y]:[g.cx,g.head];}
  function ampTargets(r){const out=[];for(const q of acts.values())if(q!==r&&q.side===r.side&&q.stageIdx===r.stageIdx&&q.type!=='attraction'&&!q.entering)out.push(q);return out;}
  function ampLink(r,q){
    const a=geoOf(r.uid),b=geoOf(q.uid);if(!a||!b)return null;
    const A=headOf(a),B=headOf(b),y0=A[1]-4,y1=B[1]-4,dx=B[0]-A[0],cy=Math.min(y0,y1)-18-Math.abs(dx)*.18,len=Math.hypot(dx,y1-y0);
    return {n:Math.max(8,Math.round(len/7)),at:u=>[A[0]+dx*u,(1-u)**2*y0+2*(1-u)*u*cy+u*u*y1],mx:(A[0]+B[0])/2,my:(cy+Math.max(y0,y1))/2,r:Math.max(Math.abs(dx),Math.max(y0,y1)-cy)/2+30};
  }
  /* The document's own Amp links stand down on the park board while the effects can draw the beads (the canvas has only
     these); they come back with the board's teardown. Their flowing dashes stop too (2026-11-28): hidden, they had gone
     on running, two dozen endless animations a link set, on a phone already hot (rivals.js playAmpFlow starts none in a
     hidden layer, and stopParkBoard draws the links again, flowing, once the board is gone). */
  const ampLayers=new Set();let ampLayersVer=-1;
  function standDownAmpLinks(){
    if(ampLayersVer===gVer||!usable(page))return;ampLayersVer=gVer;
    for(let i=0;i<3;i++)for(const id of ['-amp','-ampf']){const el=board.querySelector('#st'+i+id);if(el&&!ampLayers.has(el)){ampLayers.add(el);el.style.visibility='hidden';
      try{if(typeof el.getAnimations==='function')for(const a of el.getAnimations({subtree:true}))a.cancel();}catch(_){}}}
    for(const el of ampLayers)if(!el.isConnected)ampLayers.delete(el);
  }
  /* Above its own floor line (an Entrance rising out of the lift ring, a rebirth out of the flames). */
  /* A figure's own reaction (a flinch, a hop, a jump): drawn on this canvas inside its own box, and never past its
     stage's floor (a figure box read mid-layout can reach past the stage's edge), its board figure hidden meanwhile
     (D-205: nothing leaves its tile but a trick's peak).
     Its box is the figure's own, wide AND tall (owner, 2026-11-26: "The mouse gets cut off at the top as if it's going
     out of a invisible bounds", and "it always happens for Rocket Rabbit's spawn / entrance reaction"): it had been a
     square of the figure's narrower side (g.s), made for a square tile, so since the figure box (figureBox) stood in
     for the tile a performer taller than wide lost its top on every hop and flinch, the Entrance's Hype hop included
     (Rocket Rabbit 35 of its 75 px, Squeaky Mouse 17), in a match and in the card dialog's preview alike. The box keeps
     its old shape about the feet (0.65 of the figure each side, 1.35 of it above the feet, 0.02 below) and a few pixels
     of room for a small figure's 8 px hop. Nothing it draws leaves that box, so the box is what the next frame clears
     (kept: the particle's own box, in place of the square about its feet that ext gives; a tall figure's square would
     clear about twice the pixels, and a phone's GPU pays for each, 30 fps on any device).
     The board's figure is hidden from the frame this one starts for its life, no longer: it had been hidden 40 ms before
     and 60 ms after, so the figure was nowhere for about three frames as each hop ended (measured on the harness board,
     2026-11-26). At either end the two are the same picture (the keyframes are 1 there, the hop on the floor), so a
     frame of both shows nothing, where a frame of neither is a blink. */
  function react(g,keys,ms,delay){
    if(!g||rm)return;
    const life=ms/1000,d=delay||0,bw=Math.max(g.s,g.w||0),bh=Math.max(g.s,(g.h||0)-2);
    /* (and round the highest and widest any drawing of its act reaches about its feet, with the hop's 8 px and 9%: a
       hop taken at the top of its act's own bounce kept its head; a sweep of 2026-11-26) */
    const fx=g.fx!=null?g.fx:g.cx,fy=g.fy!=null?g.fy:g.feet,up=(g.reachUp||0)*1.09+8,sd=(g.reachSide||0)*1.05;
    const x0=Math.min(g.cx-bw*.65,fx-sd)-4,x1=Math.max(g.cx+bw*.65,fx+sd)+4,y0=Math.min(g.feet-bh*1.35,fy-up)-4,y1=Math.max(g.feet,fy)+bh*.02+2;
    const k={x:x0,y:y0,w:x1-x0,h:y1-y0},k0={x:k.x,y:k.y,w:k.w,h:k.h},kept=[k.x,k.y,k.x+k.w,k.y+k.h];
    /* THE CARRIED FIGURE RIDES ITS TILE (owner, 2026-12-16, of his Rocket Rabbit: "the show time progress goes up first,
       then the rabbit goes with delay. They should go together always"): a reaction rides its own act's tile as the
       board draws it each frame (follow; the board's spotOf, read afresh while the effects carry the figure), its box
       and the box the next frame clears with it, scaled about the feet as the tile grows or shrinks. It stood where it
       began: a card played into its half (the Rocket Rabbit's own Hype hop as the Beach Ball Crew came in under it, a
       Huge landing's hop of its neighbours, a flinch at a Trick) laid the half out again, and the act's tile, its level
       circle and its Show Time bar slid to their new place while the figure hopped on in the old one and jumped to the
       new one as the board took it back, up to a fifth of a second later. (A piece that clears a box of its own, kept,
       takes no effect's ride, add: this one moves its box itself.) */
    const fol=follow(g),rideK=fol?()=>{const q=fol(),fk=q[2],ax=fol.ax,ay=fol.ay;
      k.x=ax+q[0]+(k0.x-ax)*fk;k.y=ay+q[1]+(k0.y-ay)*fk;k.w=k0.w*fk;k.h=k0.h*fk;kept[0]=k.x;kept[1]=k.y;kept[2]=k.x+k.w;kept[3]=k.y+k.h;}:null;
    add({x:g.cx,y:g.feet,life,delay:d+.02,z:30,sx:keys.sx,sy:keys.sy,fol:fol||null,
      tick:rideK||keys.tick?((p,dt,u)=>{if(rideK)rideK();if(keys.tick)keys.tick(p,u,g);}):null,
      onStart:handBack(g),
      draw:inStage(g.i,figDraw(g,{clip:k})),kept});
  }
  const flinch=(g,o)=>{o=o||{};const dd=o.dir||1;if(!g||rm)return;
    const run=()=>{if(drawn(g,'flinch')!=='code')return;react(g,{sx:[[0,1],[.2,1.12],[.55,.93],[1,1]],sy:[[0,1],[.2,.8],[.55,1.07],[1,1]],tick:(p,u)=>{p.x=g.cx+(u<.2?3*dd*u/.2:u<.55?3*dd-5*dd*(u-.2)/.35:-2*dd*(1-(u-.55)/.45));}},o.ms||420,0);};
    if(o.delay>0)at(o.delay,run);else run();};
  const hop=(g,h,delay,ms)=>react(g,{sx:[[0,1],[.15,1.08],[.45,.93],[.8,1.06],[1,1]],sy:[[0,1],[.15,.88],[.45,1.09],[.8,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u>.15&&u<.8?Math.sin((u-.15)/.65*PI)*(h||6):0);}},ms||420,delay);
  /* ---------- the figures' drawn reactions (docs/specs/2026-11-18-park-match-board/reactions-design-2026-11-23.md) ----------
     At each moment of the design's table the effects ask the park board for the figure's drawn reaction (its react, as
     the canvas's fx.js asks frames.js playReaction): 'clip' when it plays (on its tile, or drawn here through
     drawFigure while the effects carry the figure), 'code' when the code motion of today plays for that moment (its
     clips not approved, or not every frame cut yet), 'none' when nothing does (Reduce Motion, Frozen, a higher reaction
     playing, the same one under 40% in, a cheer within 3 s). A board without react answers 'code'. */
  function drawn(g,clip,o){if(!g||rm)return 'none';const r=pv('react',g.uid,clip,o||{});return r==='clip'||r==='none'?r:'code';}
  const clipInfo=(g,clip)=>g?pv('clipInfo',g.uid,clip)||null:null;
  /* a clip's frames drawn while the effects carry the figure (its feet at the particle; centre: the clip's middle where
     the body's middle stands, for a tumble through a flight; t: seconds into the clip at the particle's start) */
  function clipFig(g,clip,o){o=o||{};const dx=g&&g.fx!=null&&!o.centre?g.fx-g.cx:0,dy=g&&g.fy!=null&&!o.centre?g.fy-g.feet:0;
    const f=(c,p)=>{if(!g)return;const b=[],O={x:dx,y:dy,scale:1,rot:0,alpha:c.globalAlpha,clip,t:Math.max(0,p?p.age:0)+(o.t||0),centre:!!o.centre,bounds:b,k:kAt(o,p)};pv('drawFigure',c,g.uid,O);drewAt(p,b,O.drawnK);};f._fig=true;f._clip=clip;f._uid=g?String(g.uid):null;return f;}
  /* the scale a carried figure is drawn at (o.k: a number, or one read from its particle each frame), where it is not
     its tile's own: a moved body's (THE BODY STAYS WHERE IT STOOD) */
  function kAt(o,p){const k=typeof o.k==='function'?o.k(p):o.k;return k>0?k:undefined;}

  /* ---------- the building blocks ---------- */
  const glow=(x,y,w,col,o)=>{o=o||{};return add({k:'fx-glow',x,y,w,life:o.life===undefined?.4:o.life,delay:o.delay,z:o.z===undefined?24:o.z,blend:'lighter',tint:col==='white'?null:colOf(col),mix:o.mix===undefined?.9:o.mix,
    a:o.a||[[0,o.peak===undefined?.9:o.peak],[1,0]],s:o.s||[[0,.5],[1,1.15,'out']],cos:o.cos,must:o.must,trace:o.trace});};
  function sparkles(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread===undefined?PI:o.spread),o.spread===undefined?PI:o.spread),v=R(o.v0===undefined?40:o.v0,o.v1===undefined?120:o.v1);
      add({k:o.key||'fx-sparkle-gold',x:x+R(-3,3),y:y+R(-3,3),w:R(o.w0||6,o.w1||11),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:o.g===undefined?90:o.g,drag:o.drag===undefined?2.4:o.drag,
        life:R(o.l0||.45,o.l1||.9),delay:(o.delay||0)+R(0,o.jit||0),z:o.z===undefined?27:o.z,vr:R(-5,5),blend:o.blend||'lighter',tint:o.tint,
        s:[[0,.3],[.15,1.1],[1,.4]],a:[[0,1],[.6,1],[1,0]],cos:true});
    }
  }
  /* Applause stars: burst, arc up and fly into their side's Liquid Tide where its surface stands (D-213, 2026-11-25:
     the park board's Hype is the classic tides again, and no bulb lights on a stage), which glows as each lands; the
     side's number in the Hype box bounces (pulseSign). About one star per 2 Hype, never fewer than 3, at most 14. The
     number is the document's and has already moved: the stars only show where it went. Under Reduce Motion no star
     flies: the tide's surface glows. */
  function stars(i,side,x,y,gain,o){
    o=o||{};
    if(!(gain>0))return 0;
    const m=lastM,stg=m&&m.stages&&m.stages[i];if(stg&&stg.closed&&!o.closed)return 0;
    const n=o.n||Math.max(3,Math.min(14,Math.round(gain/2))),gold=!!o.gold,col=gold?COL.gold:colOf(side);
    if(rm){at(o.delay||0,()=>{pv('pulseSign',i,side);cue('stars');const q=tideAt(i,side,null);add({k:'fx-glow',x:q.x,y:q.y,w:40,life:.5,z:40,blend:'lighter',tint:col,mix:.8,hold:false});});return .5;}
    const key=gold?'applause-star-gold':side==='rival'?'applause-star-red':'applause-star-blue';
    /* the burst's one sound: its first star reaching the tide (the plan's payoff beat) */
    let longest=0,chimed=false;const burst=CUR;
    for(let k=0;k<n;k++){
      const ang=(o.dir===undefined?-PI/2:o.dir)+R(-1.25,1.25),sp=R(70,150),ta=R(.26,.4);
      const st={phase:0,bx:0,by:0,ex:0,ey:0,tb:.3,dx:0,dy:0,t0:0};
      longest=Math.max(longest,(o.delay||0)+k*(o.gap||.05)+1.2);
      add({k:key,w:o.w||14,x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,delay:(o.delay||0)+k*(o.gap||.05),life:6,z:40,rot:R(-.4,.4),vr:R(-5,5),must:true,flying:true,ext:40,
        s:[[0,.2],[.02,1.15,'out'],[.05,1]],
        tick(p,dt){
          if(st.phase===0){
            p.vy+=300*dt;const f=Math.exp(-2*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
            if(p.age>=ta){
              /* into the tide: the point of its surface under the star (inside the border), as it stands */
              const q=tideAt(i,side,p.x);
              born.push({t:'tide',i,side,x:+q.x.toFixed(1),y:+q.y.toFixed(1),lit:q.frac,T:+T.toFixed(3)});if(born.length>300)born.splice(0,100);
              st.ex=q.x;st.ey=q.y;st.bx=p.x;st.by=p.y;st.t0=p.age;
              st.tb=clamp(Math.hypot(st.ex-p.x,st.ey-p.y)/360,.16,.45);st.phase=1;
            }
          }else{
            /* the surface may rise while the star flies: it lands where the surface stands as it lands */
            st.ey=tideAt(i,side,st.ex).y;
            const u=Math.min(1,(p.age-st.t0)/st.tb),e=EZ.io(u),cx=(st.bx+st.ex)/2,cy=Math.min(st.by,st.ey)-26;
            const nx=(1-e)**2*st.bx+2*(1-e)*e*cx+e*e*st.ex,ny=(1-e)**2*st.by+2*(1-e)*e*cy+e*e*st.ey;
            st.dx=nx-p.x;st.dy=ny-p.y;p.x=nx;p.y=ny;
            if(u>=1){
              p.kill=true;pv('pulseSign',i,side);if(!chimed){chimed=true;cue('stars',burst);}
              glow(nx,ny,34,gold?'gold':side,{life:.3,peak:.7,cos:true});sparkles(nx,ny,2,{v0:30,v1:70,l1:.5});
            }
          }
        },
        draw(c,p){
          if(st.phase>0&&(st.dx||st.dy)){c.save();c.rotate(-p.rot+Math.atan2(st.dy,st.dx));c.globalCompositeOperation='lighter';sprite(c,'fx-trail',30,.96,.5,col,.85);c.restore();}
          c.save();c.globalCompositeOperation='lighter';sprite(c,'fx-glow',30,.5,.5,col,.7);c.restore();
          sprite(c,key,o.w||14);
        }});
    }
    return longest;
  }
  /* The ticket of a Cut (the plan's principle 4): the chip itself is the document's ("-6s"), so this draws what tears
     off it -- the stub that flutters away -- and the flash behind it. */
  /* At most three tickets tear in a stage within about a second (the canvas since v63 held half a second, and since the
     effects review of 2026-11-21 a second: a Popcorn Blast or the Fireworks Tower still covered a half in red); every
     act still flinches and the document's chips still say it all. */
  const TIX=[];
  function stub(x,y,side,o){
    o=o||{};
    const when=T+(o.delay||0);let at_=-1;
    if(G&&G.st)G.st.forEach((st,k)=>{if(st&&x>=st.x&&x<st.x+st.w)at_=k;});
    while(TIX.length&&TIX[0].t<when-2)TIX.shift();
    if(!o.must&&TIX.filter(q=>q.i===at_&&Math.abs(q.t-when)<.9).length>=3)return;
    TIX.push({t:when,i:at_});
    /* Reduce Motion: the stub stands torn off beside the head, still, for the second the document's chip reads */
    if(rm){add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:o.delay,life:.9,rmLife:.9,z:44,rot:.35,must:true,trace:'rm-stub'});return;}
    add({k:'fx-glow',x,y,w:o.big?44:32,life:.3,delay:o.delay,z:44,blend:'lighter',tint:colOf(side),mix:.7,a:[[0,.7],[1,0]],cos:true});
    add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:(o.delay||0)+.16,life:o.big?1.6:1.25,z:44,vx:R(14,34),vy:-30,ay:150,drag:.9,vr:R(5,9),sway:26,swf:8,a:[[0,1],[.75,1],[1,0]],flying:true});
  }
  /* The ticket an Encore clips on (gold, no number: the chip is the document's). */
  function goldTicket(g,o){
    o=o||{};const d=o.delay||0;
    /* the canvas's effects review fix (2026-11-21): the ticket appears on the act itself, small, out of a sparkle, and
       drops into its own bar (it had appeared at full size in mid-air over the act above or the crown coin) */
    const y0=g.y+g.s*.3,y1=g.y+g.s+6;
    sparkles(g.cx,y0,6,{delay:d,v0:20,v1:50,l0:.3,l1:.5});
    add({x:g.cx,y:y0,life:.62,delay:d,z:45,path:u=>[g.cx,y0+(y1-y0)*EZ.in(clamp((u-.32)/.68,0,1))],rot:.12,vr:-.25,flying:true,trace:'gold',traceH:g.head,a:[[0,0],[.14,1]],s:[[0,.2],[.24,1.12,'out'],[.34,1]],draw(c){sprite(c,'ticket-gold',28);},
      onEnd:()=>{glow(g.cx,g.y+g.s+6,30,'gold',{life:.35});sparkles(g.cx,g.y+g.s+6,4,{v0:20,v1:60});}});
  }
  /* The Crowd Pop: the gold plaque at the stage (its "+N" is the document's chip), applause stars to the sign, and for
     your own Crowd Pop of +10 or more (o.front: an Entrance's from +8) the front's confetti on that stage. The rival's
     is told, not celebrated, as its Ovation is (D-204): its stars fly to its own sign and nothing puffs at your end (a
     player, 2026-11-25: "Opponent does a heavy damage and I get a confetti at the bottom of my 3 stages? Well done
     getting f'ed?"; it had puffed for either side, out of every open stage). */
  function crowdPop(i,side,x,y,n,o){
    o=o||{};
    /* The plaque stands behind the document's own chip (its "+N", in the middle of the caster's half), so the game's
       number sits in the plaque's star. A burst with no chip of its own (an Entrance's, a pulse's, a Finale's) has its
       stars and its glow and no empty plaque. */
    /* Where it stands follows the one placement rule (clearSpot): the document's chip is moved there with it, so the
       chip still sits in the plaque's star; the room it needs above is the chip's own rise (rivals.css cutchip), inside
       the half that clips it. A chip not painted yet keeps the half's middle, and the plaque with it. */
    if(o.plaque!==false){const h=halfOf(i,side),w=o.w||48,pc=popChip(i,side);let at0={x:h.cx,y:h.cy};
      if(pc){at0=clearSpot(i,h.cx,h.cy,w*.86,w*.8,{rect:h,rise:26,delay:o.delay,life:1.1});pc.layer.setAttribute('data-pfx-at','');pc.chip.style.left=(at0.x-pc.o[0]).toFixed(1)+'px';pc.chip.style.top=(at0.y-pc.o[1]).toFixed(1)+'px';
        born.push({t:'chip',x:+(pc.o[0]+parseFloat(pc.chip.style.left)).toFixed(1),y:+(pc.o[1]+parseFloat(pc.chip.style.top)).toFixed(1),T:+T.toFixed(3)});}
      add({k:'crowd-pop-plaque',x:at0.x,y:at0.y,w,delay:o.delay,life:1.06,rmLife:1.06,z:43,vy:-16,drag:1.2,trace:'plaque',s:rm?1:[[0,.1],[.14,1.25,'back'],[.25,1]],a:[[0,1],[.72,1],[1,0]]});}
    /* a Trick's burst starts on the act it hit: the rival's flashes in its own red there, never your gold (a gold flash on
       your act read as a bonus while the rival took Hype off it; 2026-11-25) */
    glow(x,y,46,side==='rival'?'rival':'gold',{delay:o.delay,life:.35,peak:.6});
    const d=stars(i,side,x,y,n,{delay:(o.delay||0)+.12,closed:o.closed});
    if(side==='you'&&n>=(o.front||10))at((o.delay||0)+.1,()=>frontConfetti(16,i));
    return d;
  }
  /* the front's confetti, puffed from the near corners of the stage you scored on, inside it (the canvas's effects
     review fix: it had erupted out of the cards in the hand); a stage already won puffs none (2026-11-25: it puffed
     out of every open stage, so a gain on one stage threw confetti on the two it had nothing to do with) */
  function frontConfetti(n,i){
    const st=stageBox(i),m=lastM;if(!st||(m&&m.stages&&m.stages[i]&&m.stages[i].closed))return;
    for(let k=0;k<n;k++){const left=k%2===0,x=left?st.x+st.w*.12:st.x+st.w*.88,y=st.y+st.h-st.w*.3,a=-PI/2+(left?R(.15,.55):-R(.15,.55)),v=R(170,260);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(9,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:260,drag:1.4,vr:R(-8,8),sway:30,swf:R(5,9),ph:R(0,6),
        life:R(1.3,1.8),delay:R(0,.1),z:52,a:[[0,0],[.06,1],[.8,1],[1,0]],s:[[0,.4],[.1,1]],cos:true,trace:'front'});}
  }
  function confetti(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread||.7),o.spread||.7),v=R(o.v0||140,o.v1||280);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:240,drag:1.8,vr:R(-9,9),
        sway:26,swf:R(5,9),ph:R(0,6),life:R(1.2,1.9),delay:(o.delay||0)+R(0,.08),z:50,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  function streamers(x,y,n,cols,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-.8,.8),v=R(120,220);
      add({k:'streamer-'+cols[k%cols.length],x,y,w:R(20,28),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:200,drag:2,rot:R(0,6),vr:R(-6,6),sway:20,ph:R(0,6),
        life:R(1.3,1.8),delay:(o.delay||0)+R(0,.1),z:49,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  /* A board shake for the big hits (2-6 px): the pictures shake -- this canvas and the park board's -- and never a
     tile, a number or a hit area. */
  /* Sound and haptics (the plan's principle 9, 2026-11-23). The board's sounds, and the light haptic on a Trick's hit, an
     Entrance and a won stage, are the event stream's: the audio module plays them at the server's events on both boards
     (rivals-audio.js handleMatchEvents), and this view never sounds a moment the stream already sounds. What the stream
     cannot give is a hit the park board times itself, after its event: a Huge act's touchdown, an Ovation's crown slamming
     down, a Finale's blast, a crate landing. Each hit that shakes the board asks for the light haptic of a hit (o.haptic:
     rivals.js hands the audio module's own, which the player's Haptics setting, a hidden page and its 60 ms coalescing
     govern), so a hit the stream buzzed for at the same instant is felt once, and one it did not is felt at all. Under
     Reduce Motion the hit is its still frame and is felt the same.
     The park board's own four sounds (2026-11-24), each once at its moment and only here (the classic board has none of
     these moments): a burst of applause stars reaching its score sign ('stars', the payoff), the Ovation's crown slamming
     onto its line ('slam'), an attraction whose Show Time ran out powering down ('power-down'; one a Cut takes off keeps
     the exit layer's cut-out and nothing more) and a set-up crate thudding onto the stage ('crate'). o.sound(kind, key)
     is rivals.js's (the audio module's trigger, under the player's sound setting and every rule of that module; none in
     a card's replay); the key names the moment by the server event its effect plays from, so the module's own memory of
     the moments it sounded refuses a second. Under Reduce Motion each sounds at its still frame. */
  const haptic=typeof o.haptic==='function'?o.haptic:null,sound=typeof o.sound==='function'?o.sound:null;
  function cue(kind,ctx){
    const c=ctx||CUR,key=kind+':'+(c?c.ev+':'+(c.cues=(c.cues||0)+1):'free:'+(++fxSeq));
    stats.sounds.push({kind,key,t:+T.toFixed(3),at:Math.round(performance.now())});if(stats.sounds.length>200)stats.sounds.splice(0,100);
    if(sound)try{sound(kind,key);}catch(error){report(error);}
  }
  function shake(px,dur){
    if(px&&haptic)try{haptic();}catch(_){}
    if(rm||!px)return;
    dur=dur||.32;
    const keys=[];for(let k=0;k<=8;k++){const d=px*(1-k/8);keys.push({translate:R(-d,d).toFixed(1)+'px '+R(-d,d).toFixed(1)+'px'});}
    keys[8]={translate:'0px 0px'};
    stats.shakes++;
    for(const c of board.querySelectorAll('canvas'))if(c.animate&&(c===cv||getComputedStyle(c).pointerEvents==='none'))try{c.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
    /* on the GPU Surface the board is one canvas, the stage's: it takes the same keyframes (a layer's own canvas shows
       nothing there, so its animation alone moves nothing) */
    if(o.surface&&typeof o.surface.animate==='function')try{o.surface.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
  }
  const hitStop=ms=>{if(!rm)hold=Math.max(hold,ms/1000);};
  function impact(x,y,o){
    o=o||{};const z=o.size||1;
    add({k:'fx-starburst',x,y,w:56*z,life:rm?.5:.3,z:30,blend:'lighter',rot:R(0,6.28),tint:o.tint?colOf(o.tint):null,mix:.55,
      s:rm?1:[[0,.35],[.35,1.1,'out'],[1,1.25]],a:rm?1:[[0,1],[.4,.9],[1,0]],must:true});
    glow(x,y,84*z,o.tint||'white',{life:.34,z:29});
    if(o.ring!==false)add({k:'fx-ground-ring',x,y:o.fy===undefined?y:o.fy,w:62*z,life:.45,z:4,s:[[0,.3],[1,1.3,'out']],a:[[0,.8],[1,0]],cos:true});
    for(let k=0;k<(o.dust===undefined?3:o.dust);k++)add({k:pick(['fx-dust-1','fx-dust-2']),x:x+R(-6,6),y:(o.fy===undefined?y:o.fy)-2,w:R(16,24)*z,vx:R(-45,45),vy:R(-26,-6),drag:3,
      life:R(.5,.8),z:22,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});
    if(o.shake)shake(o.shake);
    if(o.stop)hitStop(o.stop);
  }
  /* A mark on a stage's floor (the Cannonball Coyote's scorch, a Huge landing's cracked floor, a puddle): it lies under
     the figures, on the canvas under them (THE FLOOR UNDER THE FIGURES, ctUnder), at the size of its picture (each a
     picture twice as wide as it is high, about its middle) */
  function decal(i,key,x,y,w,life,o){
    o=o||{};life=life||4.5;
    const list=decals[i]=(decals[i]||[]).filter(q=>!q.dead&&q.age<q.life);
    while(list.length>=BUDGET.decalsPerStage){const old=list.shift();old.age=Math.max(old.age,old.life*.9);}
    const top=o.alpha===undefined?.85:o.alpha;
    const p=add({k:key,x,y,w,life,delay:o.delay,z:-5,a:[[0,0],[.05,top],[.7,top],[1,0]],s:o.s||[[0,.55],[.07,1,'out']],tint:o.tint,mix:o.mix,must:true,decal:true,
      under:true,ext:w*.56,extY:w*.3});
    if(p)list.push(p);return p;
  }
  function shadowUnder(from,to,w,dur,o){
    o=o||{};
    add({x:from.x,y:from.y,life:dur,delay:o.delay,z:4,path:u=>[from.x+(to.x-from.x)*u,from.y+(to.y-from.y)*u],a:[[0,0],[.15,.38],[1,.45]],flying:true,
      draw(c,p,u){c.fillStyle='#0c0618';c.beginPath();c.ellipse(0,0,w*(.3+.2*Math.sin(u*PI)),w*.12,0,0,7);c.fill();}});
  }
  /* A thrown prop: an arc with a soft trail and its shadow on the floor, spinning a little. Its flight starts at the
     server's cast and lands at the cast's due instant; it hovers there, wobbling, until the resolution comes. One thrown
     at a performer (o.track: where it stands each frame) flies to it and hovers over it wherever its tile is drawn: held
     beside a neighbour's bow, then sliding to its new tile (THE AIM RIDES THE PERFORMER, owner, 2026-12-08). */
  function throwProp(key,from,to,o){
    o=o||{};
    const dur=o.dur||clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),arc=o.arc===undefined?70:o.arc,w=o.w||26;
    if(rm){const p=add({k:key,x:to.x,y:to.y,w,life:.5,delay:o.delay,z:31});if(o.onHit)at((o.delay||0)+.5,o.onHit);return p;}
    const cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-arc;
    const B2=(a,b,c2,u)=>(1-u)**2*a+2*(1-u)*u*b+u*u*c2;
    if(o.shadow!==false)shadowUnder({x:from.x,y:from.y+8},{x:to.x,y:o.floorY===undefined?to.y+10:o.floorY},w,dur,{delay:o.delay});
    const p=add({x:from.x,y:from.y,w,life:dur+(o.hover||0),delay:o.delay,z:33,vr:o.spin===undefined?5:o.spin,rot:o.rot0===undefined?-.4:o.rot0,must:true,ext:w*3,a:o.a,trace:o.trace,
      tick(q,dt){const u=Math.min(1,q.age/dur),d=o.track&&o.track()||to;if(u<1){q.x=B2(from.x,cx,d.x,u);q.y=B2(from.y,cy,d.y,u);}else{q.x=d.x+Math.sin(q.age*14)*1.5;q.y=d.y+Math.cos(q.age*9)*1.5;q.vr=1.5;}},
      s:o.s||[[0,.5],[.5*dur/(dur+(o.hover||0)),1.2],[dur/(dur+(o.hover||0)),1]],
      sx:o.wobble?[[0,1],[.25,1.12],[.5,.9],[.75,1.1],[1,.95]]:1,sy:o.wobble?[[0,1],[.25,.9],[.5,1.1],[.75,.9],[1,1.05]]:1,
      onEnd:()=>{if(o.onHit)o.onHit();},
      draw(c,q){
        const u=Math.min(1,q.age/dur);
        if(u<1){const dx=2*(1-u)*(cx-from.x)+2*u*(to.x-cx),dy=2*(1-u)*(cy-from.y)+2*u*(to.y-cy);
          c.save();c.rotate(-q.rot+Math.atan2(dy,dx));c.globalCompositeOperation='lighter';c.globalAlpha*=.7;sprite(c,'fx-trail',w*2.2,.9,.5,colOf(o.trail||'warm'),.8);c.restore();}
        sprite(c,key,w);
      }});
    return p;
  }
  /* The release: the card flips into its prop with a flash and gold dust, at the hand of the side that cast it (the
     server's cast; for the rival, above the stage). */
  function release(i,side){
    const f=handOf(i,side);
    glow(f.x,f.y,76,'gold',{life:.35,peak:.8});glow(f.x,f.y,40,'white',{life:.25});
    add({k:'fx-gold-dust',x:f.x,y:f.y,w:46,life:.8,z:34,vy:side==='you'?-40:40,drag:2,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],cos:true});
    sparkles(f.x,f.y,8,{v0:60,v1:140,g:140});
    return f;
  }
  /* The timer ring round the act's base (the canvas's effects review fix, 2026-11-21): its side's painted ring, dim, fills
     round as the time runs and flashes once in a pool of its side's light when it is full (it had been a thin stroked
     ellipse ending in a flat expanding circle). */
  /* The moment a body is in: its side's floor glow and a few sparkles at its feet when dur has run. The spawning before it
     is the figure's pulse alone (owner, 2026-11-25: "No more marching ants around the performer needed. Just pulsing
     (lower/higher transparency) similar to Clash Royale"); it drew a ring filling round its feet over the entrance. */
  function settleGlow(g,side,dur,o){
    o=o||{};const c0=colOf(side),d=o.delay||0;
    if(!rm)at(d+dur,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.35,life:.45,z:2,blend:'lighter',tint:c0,mix:.55,trace:'settle',a:[[0,.8],[1,0]]});sparkles(g.cx,g.feet-4,5,{v0:25,v1:60,g:40,l0:.3,l1:.5});});
  }
  function smoke(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++)add({k:pick(['fx-smoke-1','fx-smoke-2','fx-smoke-3']),x:x+R(-8,8),y:y+R(-3,3),w:R(o.w0||18,o.w1||28),vx:R(-1,1)*(o.spread===undefined?40:o.spread),vy:R(o.vy0===undefined?-30:o.vy0,o.vy1===undefined?-8:o.vy1),
      drag:2.2,life:R(o.l0||.7,o.l1||1.1),delay:(o.delay||0)+R(0,o.jit===undefined?.08:o.jit),z:o.z===undefined?23:o.z,tint:o.tint?colOf(o.tint):null,mix:o.mix===undefined?.35:o.mix,rot:R(0,6),
      s:[[0,.45],[1,1.5,'out']],a:[[0,0],[.15,o.peak===undefined?.75:o.peak],[1,0]],cos:!o.must,must:!!o.must});
  }
  function dizzy(g,dur,o){
    o=o||{};
    for(let k=0;k<3;k++)add({k:'dizzy-star',x:g.cx,y:g.head,w:8,life:dur,delay:o.delay,z:46,flying:true,a:[[0,0],[.08,1],[.85,1],[1,0]],
      path:(u,p)=>{const a=p.age*7+k*2.09;return [g.cx+Math.cos(a)*g.s*.3,g.head-4+Math.sin(a)*g.s*.09];}});
  }
  /* Fireworks over a stage, into the sky above it: a ring of sparks with a flash, in the palette given. */
  function fireworks(x,o){
    o=o||{};const st=stageBox(o.i===undefined?0:o.i),y=o.y===undefined?Math.max(-OY+18,(st?st.y:20)-R(4,40)):o.y;
    const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]];
    glow(x,y,60,pal[0],{life:.5,delay:o.delay,peak:.8,z:51,trace:o.trace});
    const n=o.n||16;
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.08,.08),v=R(70,120);add({k:'fx-sparkle-gold',x,y,w:R(6,9),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:60,drag:1.6,life:R(.8,1.2),delay:o.delay,z:51,blend:'lighter',tint:pal[k%2],mix:.6,
      s:[[0,.4],[.2,1.1],[1,.4]],a:[[0,1],[.7,.9],[1,0]],cos:true});}
  }
  function rocket(x0,y0,x1,y1,o){
    o=o||{};const dur=o.dur||.55,k=o.big?1.7:1;
    add({x:x0,y:y0,life:dur,delay:o.delay,z:51,flying:true,onEnd:()=>(o.big?bigBurst(x1,y1,{pal:o.pal,trace:o.trace}):fireworks(x1,{y:y1,pal:o.pal,i:o.i,n:o.n,trace:o.trace})),
      tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y0+(y1-y0)*EZ.out(u);if(Math.random()<.45)smoke(p.x,p.y+4,1,{w0:6*k,w1:10*k,vy0:4,vy1:14,l0:.4,l1:.7,spread:6,z:50,tint:'grey'});
        if(o.big&&Math.random()<.6)add({k:'fx-sparkle-gold',x:p.x+R(-2,2),y:p.y+4,w:R(5,8),vx:R(-20,20),vy:R(20,60),ay:120,life:R(.3,.5),z:50,blend:'lighter',a:[[0,1],[1,0]],cos:true});},
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',14*k,.5,.5,COL.warm,.9);if(o.big)sprite(c,'fx-glow',8);c.rotate(Math.atan2(y1-y0,x1-x0));sprite(c,'fx-streak',22*k,.95,.5,COL.warm,.6);}});
  }
  /* A big burst: a flash, a ring of sparks in its palette that spreads and falls as glitter (the canvas's bigBurst, the
     effects review of 2026-11-21: the Fireworks Tower's bursts had been a few small rings). */
  function bigBurst(x,y,o){
    o=o||{};const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]],n=o.n||20,d=o.delay||0;
    glow(x,y,80,pal[0],{life:.45,delay:d,peak:.85,z:51,mix:.8});add({k:'fx-flare',x,y,w:44,life:.3,delay:d,z:52,blend:'lighter',a:[[0,1],[1,0]],s:[[0,.3],[.3,1.1,'out'],[1,.8]],trace:o.trace});
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.1,.1),v=R(90,150);add({k:'fx-sparkle-gold',x,y,w:R(8,12),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:70,drag:1.7,life:R(.9,1.3),delay:d,z:51,blend:'lighter',tint:pal[k%2],mix:.55,
      s:[[0,.4],[.15,1.15],[1,.4]],a:[[0,1],[.65,.9],[1,0]],cos:true});}
  }
  /* A Move: launch streaks, a spin, an arc over the board with its shadow sliding below, a landing with dust and dizzy
     stars. Where it lands is read from the board as it is re-measured (the body's new tile, the grid having laid its
     half out again), so it lands on its own seat; it lands into its own figure there, a short squash drawn on that
     tile wherever the tile stands, and nothing is drawn where the body has no tile yet (owner, 2026-11-21: "Push and
     pull are putting the performer on top of others!"). A body the move ended (its landing, below) never gets a tile
     there: it flies to a free spot on its side of that stage and leaves the stage from it. */
  function move(g,toIdx,side,o){
    o=o||{};if(!g)return 0;
    /* ended: read each time, as a body whose Show Time runs out while it is in the air is ended from then on (A LANDING
       OUTLIVES ITS ACT, boundary) */
    const L=landings.get(String(g.uid)),mine=L&&!L.done&&L.toIdx===toIdx?L:null,ended=()=>!!(mine&&mine.ended);
    if(mine)mine.claimed=true;
    /* it flies from where it stood, at the size it stood at, out of its stand-in there (THE BODY STAYS WHERE IT STOOD):
       a body read after the board had seated it on its new tile is read where it stood, and a Trick's aim read at its
       cast (an engine-drawn Shove's) flies from where it stands now */
    const was=mine&&mine.from;if(was&&g.i===toIdx&&was.i!==toIdx)g=was;
    const src=was&&was.i===g.i?was:g,stand=mine&&mine.stand;
    const dur=o.dur||.45,from={x:src.cx,y:src.feet},d=o.delay||0;
    /* its size on the way: the one it stood at, to its new tile's (the board's spotOf, its new tile's once it is seated
       there), as the flight goes; with neither known, its tile's */
    const k0=src.k,kTo=()=>{const q=pv('spotOf',g.uid);return q&&q.k>0?q.k:k0;};
    const kFly=k0>0?p=>{const u=p&&p.life?clamp(p.age/p.life,0,1):0;const k=k0+(kTo()-k0)*EZ.io(u);return o.ability?k*o.ability.size(EZ.io(u))/o.ability.flyer.u:k;}:undefined;
    /* its seat: where the board stands its feet in its new tile (spotOf), less the offset figDraw draws a figure at from
       its particle; its tile's bottom edge had stood it 14 px below the board's floor line there, and the board then
       took it over 14 px higher, a hop up at the end of every landing (A MOVED BODY FLIES ALONE, 2026-12-06) */
    const ox=g.fx!=null?g.fx-g.cx:0,oy=g.fy!=null?g.fy-g.feet:0;
    const seatIn=n=>{const q=pv('spotOf',g.uid);return q&&q.fx!=null&&q.fy!=null?{x:q.fx-ox,y:q.fy-oy}:{x:n.x+n.w/2,y:n.y+n.h-2};};
    /* (the seat it was flying to stays where it lands once its act has gone from the board mid-flight: A LANDING
       OUTLIVES ITS ACT; the board keeps that spot for its exit, THE SPOT A LEAVING ACT KEEPS) */
    let seatWas=null;
    const dest=()=>{const n=G&&G.by&&G.by[g.uid];if(n&&n.stage===toIdx)return seatWas=seatIn(n);if(seatWas)return seatWas;if(ended())return mine.spot||(mine.spot=freeFeet(toIdx,side,g));const h=halfOf(toIdx,side);return {x:h.cx,y:h.cy+g.s*.4};};
    /* where it came down: its own seat once the board has one for it, else the spot it flew to */
    const landed=t=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx&&!ended()?geoOf(g.uid)||geoAt(g,t.x,t.y,toIdx):geoAt(g,t.x,t.y,toIdx);};
    if(rm){at(d,()=>{const t=dest();add({k:'fx-dust-ring',x:t.x,y:t.y,w:g.e*1.3,life:.5,z:22});if(mine)runLanding(mine,landed(t));});return d+.5;}
    if(!o.ability)for(let k=0;k<3;k++)add({k:'fx-streak',x:src.cx+R(-6,6),y:src.cy+R(-8,8),w:26,life:.3,delay:d,z:30,blend:'lighter',rot:PI,a:[[0,.8],[1,0]],cos:true});
    const SQUASH=.35;
    at(d+.02,()=>carry(g,(dur+SQUASH)*1000+40));
    /* its row (level circle and Show Time bar) waits at its new tile until it has landed, as after an entrance */
    holdRows([g],d+dur+SQUASH+.1);
    /* the half it leaves closes up once it has launched (the streaks where it stood) */
    pv('holdHalf',g.i,g.side,(d+.3)*1000);
    let to=dest();
    const transit=o.ability&&o.ability.kind!=='push'?o.ability:null;
    if(transit){transit.carried=g.uid;if(stand)stand.transit=transit;}
    if(o.ability){o.ability.toX=to.x/o.ability.unit;o.ability.toY=to.y/o.ability.unit;}
    else shadowUnder({x:from.x,y:from.y},to,g.s,dur,{delay:d});
    /* its drawn tumble, looped through the flight and no spin of the code's (the clip turns it head over heels); a Slip
       Away slides on its streak */
    const tumble=o.slide?'code':drawn(g,'tumble',{until:(d+dur+.02)*1000});
    const fig=tumble==='clip'?clipFig(g,'tumble',{centre:true,k:kFly}):figDraw(g,{k:kFly}),draw=o.badge?(()=>{const f=(c,p,u)=>{fig(c,p,u);c.save();c.translate(g.s/2-6,-g.s+6);sprite(c,o.badge,13);c.restore();};f._fig=true;f._uid=fig._uid;return f;})():fig;
    /* (its stand-in goes on the very frame the flight is first drawn; with no flight to draw, when it would have been) */
    const fly=add({transit,x:from.x,y:from.y,life:dur,delay:d+.02,z:36,vr:tumble==='clip'?0:o.spin===undefined?11:o.spin,ext:g.s*2,flying:true,
      onStart:()=>{if(stand){kill(stand);mine.stand=null;}},
      tick(p,dt,u){to=dest();if(o.ability){o.ability.fly(p,EZ.io(u),to);return;}const e=EZ.io(u),cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-(o.arc===undefined?90:o.arc);p.x=(1-e)**2*from.x+2*(1-e)*e*cx+e*e*to.x;p.y=(1-e)**2*from.y+2*(1-e)*e*cy+e*e*to.y;if(o.onTick)o.onTick(p);},
      draw,s:o.ability?1:[[0,1],[.5,1.15],[1,1]],
      onEnd:()=>{
        if(!o.ability)add({k:'fx-dust-ring',x:to.x,y:to.y,w:g.e*1.3,life:.5,z:22,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});
        const land=Object.assign({},g,{cx:to.x,feet:to.y,head:to.y-g.s*.78,x:to.x-g.s/2,y:to.y-g.s});
        const seat=()=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx?seatIn(n):null;};
        /* landed on its seat: the board's figure is shown again from the squash's end (the long hide is for a body
           with no tile yet) */
        if(seat()){add({transit,x:to.x,y:to.y,life:SQUASH,z:35,draw:figDraw(g),tick(p){const q=seat();if(!q){p.kill=true;return;}p.x=q.x;p.y=q.y;},
          sx:[[0,1.25],[.34,.9],[.7,1.04],[1,1]],sy:[[0,.75],[.34,1.1],[.7,.97],[1,1]],ext:g.s*1.5});carry(g,SQUASH*1000-HAND_MS);}
        /* (a body the move ended takes no dizzy stars: it leaves the stage from here, its landing's exit) */
        if(!ended()&&!o.ability)dizzy(land,.6);
        stub(to.x,to.y-g.s*.95,side);
        if(o.badge)add({k:o.badge,x:to.x+g.s/2-6,y:to.y-g.s+6,w:13,life:.5,z:47,s:[[0,1],[.5,1],[1,0,'in']]});
        if(o.onLand)o.onLand(land);
        if(mine)runLanding(mine,landed(to));
      }});
    if(!fly&&stand)at(d+.02,()=>{kill(stand);if(mine.stand===stand)mine.stand=null;});
    return d+dur;
  }
  /* ---------- what a moved body meets where it lands ----------
     The engine moves a body first and then charges its 2 s transit Cut on the stage it was moved to, and that stage is
     authoritative for a death the move causes (match rules, movement.semantics): the toll's Shield hit and the exit of a
     body the toll (or anything later in that moment) ended play where its flight lands, never where it stood (owner,
     2026-11-29: "You see the animation of it being thrown to the other stage but it's die animation is played on the
     same old stage! Should be played in the destination stage"). The toll's own Cut is the ticket the landing tears
     (move). Each moved body of a moment is registered before that moment's effects play (boundary), the Move that flies
     it claims it, and its landing runs what was left for it there; a Move that never comes (a body the board could not
     place) lets it run on that stage after a second, and nothing waits past three. */
  const landings=new Map();
  /* THE BODY STAYS WHERE IT STOOD (A MOVED BODY FLIES ALONE, rivals-route-park.js; owner, 2026-12-06: "a clone of it got
     pushed there and played its exit reaction, then the original performer travelled there and did the same (in bigger
     size though)"). A body a moment moves to another stage is the effects' from the moment its move is read: the board
     seats it on its new tile with the snapshot that follows the move's events (in the same frame, as a phone mostly
     reads them, before this canvas steps) and holds it unseen there, and here it stands where it stood (stoodAt; from
     the frame before when the board had seated it already: movedFrom), drawn at the size it stood at and playing its
     act, until the flight that moves it takes it on the frame that flight is first drawn (move). Its old half waits for
     it meanwhile (holdHalf), so the acts beside it never slide in under it. With no flight (a Trick that found no
     figure to fly), its landing hands it to the board on its new tile (runLanding). The flight goes from there, at that
     size, growing or shrinking to its new tile's as it goes (move), and lands on its seat as before. Until 2026-12-06
     the board showed the body on its new tile, playing the flight's tumble, for 4 to 7 frames before the flight began
     at the old stage and flew a second copy, up to 1.15 times as big at the top of its arc, onto it. Not under Reduce
     Motion, where nothing flies and the board seats it at once. */
  const STAND_S=1.6,movedFrom=new Map();
  /* where a body stands for this moment's effects: where it stood, while the move a moment registered has not landed */
  function stoodAt(uid){const L=landings.get(String(uid));return L&&!L.done&&L.from?L.from:geoOf(uid);}
  function fromOf(uid,toIdx){const g=geoOf(uid);if(g&&g.i!==toIdx)return g;const w=movedFrom.get(String(uid));return w&&w.g.i!==toIdx&&T-w.t<1?w.g:null;}
  function standIn(g){
    if(rm||!g)return null;
    const p=add({x:g.cx,y:g.feet,life:STAND_S,z:35,must:true,stood:true,ext:g.s*1.5,draw:figDraw(g,{k:g.k,act:true}),tick(){pv('holdHalf',g.i,g.side,320);}});
    if(p)hideTo(g.uid,frameNow()+STAND_S*1000-HAND_MS);
    return p;
  }
  /* a geometry g carried to stand at (x, feet) on stage i: its figure's feet, its head and its tile's box moved with it */
  function geoAt(g,x,feet,i){
    const dx=x-g.cx,dy=feet-g.feet,b=g._box;
    return Object.assign({},g,{i,cx:x,feet,cy:g.cy+dy,head:g.head+dy,x:g.x+dx,y:g.y+dy,fx:g.fx!=null?g.fx+dx:null,fy:g.fy!=null?g.fy+dy:null,
      _box:b?Object.assign({},b,{x:b.x+dx,y:b.y+dy,stage:i}):b,_ver:-1});
  }
  /* the feet of a free spot for g on one side of a stage, clear of the cards standing there (spotIn) */
  function freeFeet(i,side,g){const q=spotIn(i,side,g.s*.9,g.s,null);return {x:q.x,y:q.y+g.s/2};}
  /* ---------- which way a punch drives a body ----------
     Where the engine sends a body a push moves: its owner's coldest other open stage, on the exact meters, the lower
     stage on a tie (match rules movement.shove_destination); null with no other open stage, where the push fails. */
  function shoveTo(here,side){
    const key=side==='you'?'exactYou':'exactRiv',m=lastM||{};
    const to=(m.stages||[]).filter(s=>!s.closed&&s.idx!==here).sort((a,b)=>(Number(a[key])||0)-(Number(b[key])||0)||a.idx-b.idx)[0];
    return to?to.idx:null;
  }
  /* The way a punch drives a body (a unit vector): towards the stage it goes to, or was to go to before the punch's own
     Cut knocked it out, from the side away from that stage (owner 2026-11-09: "If the card is being pushed to the right
     stage, it should come from the left"); a body with nowhere to go is punched across its stage from the other half, a
     rival's card from below (up) and your own from above (down), as the old theme's glove (TrickFx FX.shove) and the
     classic board's knockout (Match.exitKoWay) do. */
  function punchWay(g,to){
    if(g&&to!=null&&to!==g.i){const a=stageBox(to),b=stageBox(g.i),s=a&&b?Math.sign(a.x+a.w/2-(b.x+b.w/2)):Math.sign(to-g.i);if(s)return {x:s,y:0};}
    return {x:0,y:g&&g.side==='you'?1:-1};
  }
  /* the way the Shove that knocked a body out punched it (uid -> {w, t}), kept for its exit (koWay) */
  const koWays=new Map();
  /* The way a knocked-out body (r, its departure dep) is launched: the way its Shove punched it (knockedOut), else, for
     the Shove Trick's own Cut on a body that can be moved (dep.exit.shove, Match's exitOf), towards where the engine
     would have sent it; a Huge body, and a trait push that stays (the Beetle's entrance, the Otter's Finale, whose Cut
     lands only when the push could not move the body), are punched across their stage (punchWay with nowhere to go),
     as the trait glove and the classic board's knockout (Match.exitKoWay) are. */
  function koWay(g,r,dep){
    const k=koWays.get(String(g.uid));if(k&&T-k.t<4)return k.w;
    return punchWay(g,dep&&dep.exit&&dep.exit.shove&&!(r&&r.huge)?shoveTo(g.i,g.side):null);
  }
  /* A Shove whose own Cut ended its body (it never moves: the engine moves no dying body): the stage it was punching it
     towards, the one the old theme's aim last pointed at (inst.sendTo) while that stage is still open, else where the
     engine would have sent it; its punch's way is kept for the knockout (exit). */
  function knockedOut(g,inst){
    const was=inst&&inst.sendTo,to=was!=null&&was!==g.i&&openStages().includes(was)?was:shoveTo(g.i,g.side),w=punchWay(g,to);
    koWays.set(String(g.uid),{w,t:T});if(koWays.size>24)koWays.delete(koWays.keys().next().value);
    return {to,w};
  }
  function armLanding(L){
    if(L.armed)return;L.armed=true;
    at(1,()=>{if(!L.claimed)runLanding(L,null);});
    at(3,()=>{if(!L.done)runLanding(L,null);});
  }
  function runLanding(L,land){
    if(!L||L.done)return;L.done=true;
    if(landings.get(L.uid)===L)landings.delete(L.uid);
    /* (a stand-in no flight took: the board shows the body on its new tile now) */
    if(L.stand){const st=L.stand;L.stand=null;if(!st.dead){kill(st);hideTo(L.uid,0);}}
    if(!L.fns.length)return;
    if(!land){
      const g=lastGeo.get(L.uid)||geoOf(L.uid);
      if(g){const f=freeFeet(L.toIdx,L.side,g);land=geoAt(g,f.x,f.y,L.toIdx);}
      else{const h=halfOf(L.toIdx,L.side),s=Math.max(24,Math.min(h.w,h.h)*.4);land={uid:L.uid,i:L.toIdx,side:L.side,x:h.cx-s/2,y:h.cy-s/2,s,e:Math.max(s,42),cx:h.cx,cy:h.cy,feet:h.cy+s/2,head:h.cy-s*.3,w:s,h:s,fx:null,fy:null,reachUp:0,reachSide:0,card:'',_ver:-1,_box:null};}
    }
    for(const fn of L.fns){try{fn(land);}catch(error){report(error);}}
  }

  /* ---------- statuses: what a body holds, drawn while it holds ---------- */
  function iceGrow(r){return rm||r.iceAt===undefined?1:clamp((T-r.iceAt)/.3,0,1);}
  /* THE MARKS (the owner's park marks of 2026-11-25, item 8: "The ice block only, the same size as the dome"): a painted
     piece (the ice block, the Shield's dome picture of a hit) laid in the box of the Shield's dome, whose base stands on
     the floor light or a Huge act's podium rim and whose top is the performer's (the park board's markGeo, in px of the
     act's tile): its picture as wide as the dome and stretched to its height. Answers where sprite() draws it from its
     anchor (x, y: the middle of the box's foot; w, ax, ay; sy the stretch), or null where the board does not say. */
  function domeBox(r,g,key){
    const e=g&&(g._at||g._box),f=FRAMES[key];if(!e||!f||!(e.w>0))return null;
    const M=pv('markGeo',e.w,!!(r&&r.huge),e.h),D=M&&M.dome;if(!D)return null;
    const bw=2*D.R,bh=D.cy+D.ry-D.top,w=bw*f[7]/f[3];
    return {x:e.x+D.cx,y:e.y+D.cy+D.ry,w,sy:bh/(f[4]*w/f[7]),ax:(f[5]+f[3]/2)/f[7],ay:(f[6]+f[4])/f[8],bw,bh};
  }
  function statusList(){
    const out=[];statusDraws=0;ampBeads=[];reticles=[];
    if(!G)return out;
    const clock=lastClock;
    for(const r of acts.values()){
      /* (an act under its stage's shut curtain shows no mark here: THE CURTAIN OVER ITS STAGE) */
      if(shut[r.stageIdx])continue;
      const g=geoOf(r.uid);if(!g)continue;
      if(r.frozenUntil>clock&&T>=(r.iceAt===undefined?-1:r.iceAt)){
        const k=iceGrow(r);
        const B=domeBox(r,g,'ice-block-front');
        if(B)out.push({z:39,st:r.stageIdx,x:B.x,y:B.y-B.bh/2,r:Math.max(B.bw,B.bh),draw(c){c.translate(B.x,B.y);c.globalAlpha=.92;c.scale(1,EZ.out(k)*B.sy);sprite(c,'ice-block-front',B.w,B.ax,B.ay);}});
        else out.push({z:39,st:r.stageIdx,x:g.cx,y:g.feet-g.s*.4,r:g.s*1.2,draw(c){c.translate(g.cx,g.feet+1);c.globalAlpha=.92;c.scale(1,EZ.out(k));sprite(c,'ice-block-front',g.s*1.1,.5,.92);}});
      }
      /* The document and the board keep their own marks of a status (the Shield's dome, the Sneak's wisps, the Slip Away
         puddle, the Crescendo's bulbs, the Amp's links); a Startle is the performer's own startled reaction for as long
         as it lasts and nothing else (the owner's park marks of 2026-11-25, item 7: no dizzy stars). */
      /* Low Show Time: the board pales the act's pool (the canvas since v63: never the figure, and no ring here) */
      /* an Amp: beads of light arcing from its head to the head of each act it amps, over the acts between (the canvas
         since v63, where they had been flat strokes through them), each end on the figure's head as it performs */
      if(r.ampSource&&!r.entering)for(const q of ampTargets(r)){
        const L=ampLink(r,q);if(!L)continue;const n=L.n,pts=[];for(let k=1;k<n;k++)pts.push(L.at(k/n));ampBeads.push({from:r.uid,to:q.uid,a:L.at(0),b:L.at(1),pts});
        out.push({z:30,st:r.stageIdx,x:L.mx,y:L.my,r:L.r,draw(c){c.globalCompositeOperation='lighter';const base=c.globalAlpha,B=beadStrip();if(!B)return;c.globalAlpha=base*GOLD_SOFT;
          /* each bead its strip cell (its wave, its place's quarter of a device pixel), copied 1:1 at a whole pixel */
          c.setTransform(1,0,0,1,0,0);
          for(let k=1;k<n;k++){const u=k/n,q2=pts[k-1],wave=rm?.5:.5+.5*Math.sin(T*7-u*9),j=Math.round(wave*(BEAD_Q-1));
            const X=(q2[0]+OX)*DPR*BEAD_P,Y=(q2[1]+OY)*DPR*BEAD_P,xq=Math.round(X),yq=Math.round(Y),fx=((xq%BEAD_P)+BEAD_P)%BEAD_P,fy=((yq%BEAD_P)+BEAD_P)%BEAD_P;
            c.drawImage(B.cv,j*B.cell,(fy*BEAD_P+fx)*B.cell,B.cell,B.cell,(xq-fx)/BEAD_P-B.half,(yq-fy)/BEAD_P-B.half,B.cell,B.cell);}
          c.globalAlpha=base;}});
      }
    }
    /* The old theme's Tricks (the engine's), over the bodies; under Reduce Motion a cast's card, still. */
    ctFrame=ctLive();
    for(const inst of ctFrame){const r=inst.rect,b=stageBox(inst.stage);out.push({z:43.5,x:b?b.x+b.w/2:W/2,y:b?b.y+b.h/2:H/2,rect:r,draw(c){ctPaint(c,inst,'over');}});}
    ctStills(out);
    /* A locked Trick's reticle on its target, turning until it lands (the rival's in red); the engine's own dial aims
       a Trick it draws. */
    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow||!c0.aimUid||c0.classic)continue;const g=geoOf(c0.aimUid);if(!g||shut[g.i])continue;
      const red=c0.owner==='rival',spin=rm?0:T*2.2,br=rm?rmBreath(c0):1,A=aimOn(g);
      reticles.push({uid:String(c0.aimUid),x:+A.x.toFixed(1),y:+A.y.toFixed(1),s:+A.s.toFixed(1)});
      out.push({z:44,st:g.i,x:A.x,y:A.y,r:A.s,draw(c){c.globalAlpha*=br;c.translate(A.x,A.y);c.rotate(spin);if(red)sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.rival,.55);else sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.you,.45);}});
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s,draw(c){c.translate(A.x,g.feet-1);sprite(c,red?'aim-ring-red':'aim-ring-blue',A.ring);}});
    }
    /* A Zone: its floor over its half for its life, inside the stage's rounded floor: the half's box ran Amp Up's string
       lights down into the rail where it turns at the stage's corners (owner, 2026-11-25: "Amp up is getting out of the
       stage (bottom border corner radius)"). The clip is the stage's floor itself, up to the rail and round its corners
       (THE STAGE'S FLOOR, EDGE TO EDGE, 2026-12-09: 4 px further in until then, a band of bare floor round it). */
    for(const z of zones.values()){
      if(!(z.until>clock)||shut[z.stageIdx])continue;
      /* the engine's own field (Amp Up's, the Stink Cloud's) stands in for the park's floor */
      if(CT.size&&ctFrame.some(q=>q.hitT!=null&&q.stage===z.stageIdx&&q.caster===z.owner&&(q.id==='amp_up'?z.kind==='amp':q.id==='stink_cloud'&&z.kind==='cut')))continue;
      const h=halfOf(z.stageIdx,z.kind==='amp'?z.owner:other(z.owner));
      const fade=rm?.7:Math.min(1,(T-z.t0)/.5)*Math.min(1,(z.until-clock)/600)*.75;
      out.push({z:-4,st:z.stageIdx,x:h.cx,y:h.cy,r:Math.max(h.w,h.h),draw(c){if(floorPath(c,z.stageIdx))c.clip();c.globalAlpha=fade;c.translate(h.cx,h.cy);c.scale(h.w/100,h.h/(z.kind==='amp'?512*100/171:512*100/171));sprite(c,z.kind==='amp'?'zone-amp':'zone-stink',100);}});
    }
    /* A drag aimed at a body (hud 'aim'): the gilded ring under it while the aim holds, laid down from a little larger. */
    aimRing=null;
    if(aim&&aim.uid){const g=geoOf(aim.uid);if(g){const u=rm?1:clamp((T-aim.t0)/.15,0,1),k=1.3-.3*EZ.out(u),A=aimOn(g);
      /* aimRing: where the ring was drawn, for the suites (set as it is drawn, never before) */
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s*1.4,draw(c){c.globalAlpha*=u;c.translate(A.x,g.feet-1);c.scale(k,k);sprite(c,'aim-ring-blue',A.ring);aimRing={x:A.x,y:g.feet-1,w:A.ring};}});}}
    const shown=lessonHide.length?out.filter(s=>!onHidden(Number(s.x)||0,Number(s.y)||0)):out;
    shown.sort((a,b)=>(a.z||0)-(b.z||0));
    statusDraws=shown.length;
    return shown;
  }

  /* ---------- the events ---------- */
  /* An Entrance (1 s), from the first snapshot that holds the body entering. */
  function entrance(r,o){
    o=o||{};const g=geoOf(r.uid);if(!g)return 0;
    /* THE ENTRANCE RIDES ITS TILE (park QA, 2026-11-30): everything it draws goes where the act's tile is drawn each
       frame (follow), so a half laid out again while it plays (a leaving act's spot let go beside it, another card
       played there) takes the burst, the glow, the dust and the figure it carries in along with the act, never leaving
       them in the cell it had */
    ride(g);
    const d=o.delay||0,side=r.side,left=Math.max(.3,(r.settleAt-lastClock)/1000);
    const from=o.from||handOf(g.i,side);
    /* NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT (owner, 2026-12-03: "what's the spotlight shining from above the performer
       when they enter or exit? ... That's old design", then "we don't need spotlight for every entrance/exit. That's
       excess noise"): a cone from straight above the act and its pool on the floor came with every card played and every
       bow; the drawn entrances and bows carry the moment now, and the park's lights come from off the frame (the arena's
       own, park-spotlights-off-screen) */
    /* Its drawn entrance where approved and cut (reactions-design-2026-11-23.md), decided as it comes in: it pops up out
       of its own painted burst where it stands, or a Huge figure appears high out of one and drops onto its stage
       (fixes-2026-11-21 section 0: nothing comes from under the floor or past the frame, so the board clips nothing),
       with the board's sparkle, floor glow and dust on top and the stage shake and cracked floor at its touchdown. The
       Huge drop's puff and shadow and the figure's squash are the code entrance's. */
    let clipIn=false,decided=false;
    /* What it waits for before it comes in (PERFORMERS COME AT ONCE, below). Your card on its way in, which the board
       stands on its tile meanwhile (pulsing from the drop: unshown false), waits for its drawn entrance's frames, cut
       the moment it is first seen when its sheet is on the device ('wait'), to 0.5 s, and then plays the code entrance.
       A figure the board holds unseen for its entrance (a rival's card, a crew's later members) waits for nothing but
       a picture to come in with (the view's drawable: its act's frame cut, or its drawn entrance ready), to 0.9 s, just
       inside the board's hold (ENTRY_HOLD_MS); a crew's members for all of theirs (o.ready, crewEntrance), so they come
       in on one frame. Its row waits with it (A BAR NEVER SHOWS BEFORE ITS PERFORMER, rivals.js). It had waited 0.15 s
       for the hand's light whatever it showed, then a code grow had played round a picture still being cut, drawing
       nothing, and the board showed it when its frames came, with no entrance. Your card on its way in, up on its tile
       with its row from the drop, still lets the hand's light fly to it first (lead, 0.15 s; a crew holding one such
       member, its whole crew: crewEntrance). A card dialog's replay plays its card as your own card comes in (replay):
       the light first and then the card, on the effects' clock alone, never on a picture's being cut, which the GPU
       stage does some frames after today's canvases (4 at 60 frames a second), so its replay draws the same frame on
       both (card-replay-park, the camera rule). */
    const replay=pv('replaying')===true;
    const ready=o.ready||(()=>entersDrawn(g.uid)),waits=o.waiting||(()=>pv('canReact',g.uid,'entrance')==='wait');
    const lead=o.lead!=null?o.lead:replay||pv('unshown',g.uid)===false?.15:0;
    if(lead>0&&!o.noLight)light(d);
    const decide=()=>{
      if(decided)return;
      const seen=replay||pv('unshown',g.uid)===false;
      if(seen?waits()&&T<t0+d+.5:!ready()&&T<t0+d+.9){
        /* (the board's hold keeps it unseen meanwhile: its clock runs faster than ours on a phone below ten frames a
           second, view.holdEntry) */
        if(!seen)pv('holdEntry',g.uid,frameNow()+250);
        at(.016,decide);return;}
      decided=true;clipIn=drawn(g,'entrance')==='clip';
      go();
      /* (read again once the board has placed it: its feet on the board's floor line, THE CODE ENTRANCE'S FEET in figDraw;
         what is drawn from here on stands on them) */
      if(g.fx==null){const q=geoOf(r.uid);if(q&&q!==g&&q.fx!=null)Object.assign(g,q);}
      /* (the board held it unseen from its first frame, up to its ENTRY_HOLD_MS: its drawn entrance shows it now) */
      if(clipIn)hideTo(g.uid,0);
      if(clipIn){if(r.huge){const land=(clipInfo(g,'entrance')||{land:.55}).land;at(land,()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
        add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
        actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));});}return;}
      /* NO LIFT UNDER IT (owner, 2026-12-03, of a rival's cards coming in: "The rival's cards have something appear under
         them when they enter the stage? Why? It's not needed"). The code entrance had opened a stage lift under the act, a
         dark ring with a gold rim and violet smoke for a second; the rival's cards take this entrance (their drawn
         entrances are not fetched: warmHand's bareKeys), so every rival card had it. The act grows where it stands out of
         the sparkle burst and the dust ring, as the drawn entrances appear. A Huge act drops from above, onto its own
         shadow (the canvas's effects review fix). */
      if(!r.huge){
        const grow=add({x:g.cx,y:g.feet,life:.4,z:35,ext:g.s*1.5,trace:'grow',draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.18,1]],
          sy:[[0,.2],[.4,1.2,'out'],[.65,.87],[.85,1.04],[1,1]],sx:[[0,.35],[.4,.9],[.65,1.1],[.85,.98],[1,1]]});
        /* hidden from just before the grow; once the grow has started, its own end rules (handBack): the grow had aged in
           the frame it was added, so on frames slower than 50 fps it started before this timer, and the hide timed from
           here ran a frame past it (a frame of no figure at each code entrance's end at 30 fps; a sweep at 4x CPU,
           2026-11-26; since THE PICTURES' CLOCK, step, it starts on this timer's frame or after) */
        at(.08,()=>{if(grow&&!grow.started&&!grow.dead)carry(g,420-HAND_MS);});
        return;}
      const e=-.15;
      /* the canvas since v63: the Huge act drops from inside its own half, out of a puff, its shadow under it */
      const h=halfOf(g.i,side),drop=clamp(g.feet-g.s-(h.y+6),24,150),y0=g.feet-drop;
      at(e+.18,()=>carry(g,790-HAND_MS));
      glow(g.cx,y0-g.s*.5,g.e*1.4,'gold',{delay:e+.16,life:.35,peak:.7});
      sparkles(g.cx,y0-g.s*.5,10,{delay:e+.16,v0:40,v1:100,g:40,l0:.4,l1:.7});
      smoke(g.cx,y0-g.s*.45,3,{delay:e+.16,tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-10,vy1:6,z:36});
      shadowUnder({x:g.cx,y:g.feet},{x:g.cx,y:g.feet},g.s*1.2,.55,{delay:e+.2});
      add({x:g.cx,y:g.feet,life:.55,delay:e+.2,z:35,flying:true,draw:figDraw(g),path:u=>[g.cx,g.feet-drop*(1-EZ.in(u))],a:[[0,0],[.16,1]],sy:[[0,1.2],[.98,1.2],[1,.8]],sx:[[0,.9],[.98,.9],[1,1.15]],ext:g.s*2,
        onEnd:()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
          add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
          actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));}});
      add({x:g.cx,y:g.feet,life:.22,delay:e+.75,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,1.12],[1,1]],sy:[[0,.88],[1,1]],ext:g.s*1.5});
    };
    /* PERFORMERS COME AT ONCE (owner, 2026-12-16, of a rival's Drumline Ducks: "The performers still come with delay.
       First the progress for all of them renders, then the drum ducks appear one by one. Needs to be instant"): the act
       comes in on the very frame its entrance starts, the frame its tile and its row came, once it has a picture to
       come in with (decide, above), and the hand's light, the burst, the dust and the floor's glow with it. It had
       waited 0.15 s for the light to fly over (and the code grow a tenth more), a quarter of a second of its level
       circle and Show Time bar on an empty tile, and a crew's members after that one by one (crewEntrance). */
    function light(dl){add({x:from.x,y:from.y,life:.22,delay:dl,z:40,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-10-from.y)*u-Math.sin(u*PI)*30],pe:'in',
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',22,.5,.5,COL.gold,.9);sprite(c,'fx-glow',10);}});}
    const go=()=>{
      if(!(lead>0)&&!o.noLight)light(0);
      if(!r.huge){
        /* the canvas since v63: the act appears where it stands out of a sparkle burst, growing with a squash (it no
           longer rose through a clip at its floor line) */
        glow(g.cx,g.feet-g.s*.3,g.e*1.1,'gold',{life:.3,peak:.75});
        sparkles(g.cx,g.feet-g.s*.25,9,{v0:40,v1:95,g:50,l0:.35,l1:.6});
        at(.2,()=>{add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.35,life:.5,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});sparkles(g.cx,g.feet-g.s*.4,7,{v0:50,v1:110,g:70});});
      }
      settleGlow(g,side,Math.max(.15,Math.min(1.2,left)-Math.max(0,T-t0-d)));
    };
    const t0=T;if(d+lead>0)at(d+lead,decide);else decide();
    return d+lead+1.15;
  }
  /* whether a figure has a picture to come in with (PERFORMERS COME AT ONCE): its act's frame cut for the board, or its
     drawn entrance ready to play; a board that cannot say holds nothing back */
  function entersDrawn(uid){return pv('drawable',uid)!==false||pv('canReact',uid,'entrance')==='clip';}
  /* The Hype of an Entrance (its burst at act_settled): the gag, and applause stars to the sign. */
  function entranceHype(r,amount){
    const g=geoOf(r.uid);if(!g)return 0;
    if(amount>0&&(r.cardId==='peacock_prince'||r.cardId==='mailman_sprint')){
      const c=abilityCue(r.cardId==='peacock_prince'?'fan':'mail',g);
      if(c){hop(g,8);return c.life;}
    }
    hop(g,8);add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.1,life:.35,z:44,blend:'lighter',s:[[0,0],[.4,1],[1,.6]],a:[[0,1],[1,0]]});
    /* the front's confetti from +8, once, and for your own only (it had puffed here and again in the Crowd Pop from +10,
       for either side) */
    return crowdPop(g.i,r.side,g.cx,g.head-8,amount,{plaque:false,front:8});
  }
  function crewEntrance(list){
    const first=list[0],g0=geoOf(first.uid),from=g0?handOf(g0.i,first.side):null;
    /* (each member comes in once every member has a picture to come in with: PERFORMERS COME AT ONCE) */
    const ready=()=>list.every(q=>entersDrawn(q.uid)),waiting=()=>list.some(q=>pv('canReact',q.uid,'entrance')==='wait');
    /* (your crew, one member up on its tile from the drop, or a card dialog's replay: the hand's light flies to the crew
       first, lead) */
    const lead=pv('replaying')===true||list.some(q=>pv('unshown',q.uid)===false)?.15:0;
    /* each member its own particle budget (BUDGET.perEffect), as each act's own entrance has: one budget for the whole
       crew ran out by its third member, whose entrance then drew nothing (a sweep of 2026-11-26) */
    list.forEach((r,k)=>{const c={id:++fxSeq,kind:'entrance-crew',ev:String(r.uid),n:0,peak:0},prev=CUR;CUR=c;
      /* (all at once, on the frame the crew came: PERFORMERS COME AT ONCE; its members had come in one after another,
         0.2 s and then every 0.09 s, the fourth Drumline Duck three quarters of a second after its Show Time bar) */
      try{entrance(r,{noLight:k>0,from,ready,waiting,lead});}finally{CUR=prev;effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);}});
    return 1.4+lead;
  }
  function attractionSetup(r){
    const g=geoOf(r.uid);if(!g)return 0;
    /* THE GIFT BOX FROM THE DROP: your own Attraction's box has stood on its tile since its card was dropped (boxWaits),
       and the set-up goes on from it, el seconds in: its puff, its pop and its thud are the box's own, played at the
       drop; this crate takes the box's place on the frame the box goes, at its size and at the opacity it breathed at
       (solid BOX_SOLID s later), and all that follows keeps the clock the box has kept, to BOX_OPEN at most (a late
       answer still opens it with its stretch). No box (a rival's, a board whose effects came late): the set-up whole. */
    const e0=G&&G.by&&G.by[String(r.uid)],w0=e0&&e0.tile?boxes.get(e0.tile):null,box=w0&&!w0.dead?w0:null;
    const el=box?clamp(T-box.born,0,BOX_OPEN):0,dim=box?boxPulse():1;
    if(box){boxes.delete(e0.tile);box.opened=String(r.uid);kill(box);}
    ride(g);
    at(0,()=>carry(g,1400-el*1000-HAND_MS));
    /* the canvas since v63: the crate appears where the attraction stands, out of a puff (it no longer drops in from
       above the stage) */
    if(!box){glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
      smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});}
    const crate=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,ax0:.5,ay0:.92,life:BOX_LIFE,z:36,ext:g.e*2,a:BOX_A,s:BOX_S,
      /* (it stands in the Attraction's place: its row shows with it, A BAR NEVER SHOWS BEFORE ITS PERFORMER) */
      tick(p){const t=p.age;p.sy=t>BOX_OPEN?1+(t-BOX_OPEN)*2:1;if(box)p.alpha=dim+(1-dim)*clamp((t-el)/BOX_SOLID,0,1);pv('standFor',g.uid);},
      draw(c,p){c.scale(1,p.sy||1);sprite(c,'crate',g.e*.85,.5,.92);}});
    if(box&&crate){crate.age=el;crate.alpha=dim;}
    if(!box)at(.25,()=>{cue('crate');impact(g.cx,g.feet-4,{size:.7,fy:g.feet,shake:2});});
    at(.9-el,()=>{glow(g.cx,g.cy,g.e*1.6,'warm',{life:.3});
      for(let k=0;k<7;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-6,6),y:g.cy,w:R(14,20),vx:R(-130,130),vy:R(-200,-80),ay:440,vr:R(-12,12),floor:g.feet+R(-2,6),bounce:.3,life:1.2,z:37,a:[[0,1],[.8,1],[1,0]]});
      /* it unfolds out of the burst crate: its drawn set-up (its entrance clip) where approved and cut, shown on its tile
         from here; else the code grow */
      if(drawn(g,'entrance')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,.1],[.6,1.15,'out'],[1,1]],sy:[[0,.1],[.6,1.15,'out'],[1,1]],ext:g.s*1.5});});
    /* the grand-opening ribbon: its two painted halves stretch out from the middle right across the attraction, sagging a
       little, a knot of light where they meet; it snaps there and each half springs back and falls curling (the canvas's
       effects review fix: a strip a quarter the act wide had read as a thin dark line) */
    const ry=g.y+g.s*.6,st=stageBox(g.i),rw=st?Math.max(8,Math.min(g.e*.78,st.x+st.w-6-g.cx,g.cx-st.x-6)):g.e*.78,sag=.13;
    for(const sd of [-1,1])add({k:sd<0?'ribbon-left':'ribbon-right',x:g.cx,y:ry,w:rw,ax0:sd<0?1:0,ay0:.5,life:1,delay:1.3-el,z:38,rot:-sd*sag,sy:1.45,sx:[[0,.15],[.14,1,'out']],trace:'ribbon',
      tick(p){if(p.age>.5){const t=p.age-.5;p.x=g.cx+sd*70*t;p.y=ry+140*t*t;p.rot=-sd*sag+sd*t*4.5;}},a:[[0,0],[.08,1],[.8,1],[1,0]]});
    add({k:'fx-glow',x:g.cx,y:ry,w:16,life:.55,delay:1.3-el,z:39,blend:'lighter',tint:COL.gold,mix:.8,a:[[0,0],[.3,.9],[.85,1],[1,0]]});
    at(1.8-el,()=>{add({k:'fx-flare',x:g.cx,y:ry,w:34,life:.3,z:39,blend:'lighter',a:[[0,1],[1,0]]});sparkles(g.cx,ry,10,{v0:60,v1:140});confetti(g.cx,ry,16,{spread:1,v0:100,v1:200});settleGlow(g,r.side,1.6);});
    return 3.6-el;
  }
  /* THE ATTRACTION OVER ITS LAST UNIT (owner, 2026-12-16, a phone recording of the new board after batch 1107: "At the
     top of the left stage, when the attraction is leaving, it goes behind its just-spawned unit for a second"). A rival's
     unit is not drawn until it settles, a second after its spawn (rivalUnseen), and a Bounce House's last Bouncer, spawned
     at 24 s, settles in the very moment the house's 25 s of Show Time run out: its leap out of the house starts in the
     frame the house's power-down does, every time a rival's house plays out its Show Time. The leap (z 36) was drawn over
     the power-down's figure (z 35) while it came down past the house, and from its landing the Bouncer was the board's,
     under this canvas, so the house, behind its Bouncer for the half second of the leap, came back in front of it for
     the rest of its power-down (it holds its last drawing about 2.5 s). A leap out of an attraction whose exit plays is
     drawn under that exit's figure, from its first frame or from the frame the exit starts (exit): the leaving
     attraction stays over its unit from the spawn to the end of its exit, as the board drew it over the unit before
     (the higher feet drawn last, THE ACT AND ITS MARKS TOGETHER), and the Bouncer comes out from behind it. */
  const LEAP_UNDER_EXIT_Z=34.5;
  /* the leaps out of an attraction (outOf, its uid) go under its exit's figure (z 35) */
  function leapsUnder(uid){for(const p of pending?parts.concat(pending):parts)if(!p.dead&&p.outOf===uid)p.z=LEAP_UNDER_EXIT_Z;}
  function spawned(r,home){
    const g=geoOf(r.uid);if(!g)return 0;
    const from=home?{x:home.cx,y:home.cy}:{x:g.cx,y:g.feet-40};
    const out=home?String(home.uid):null,lv=out?leaving.get(out):null;
    if(home)hop(home,5);
    smoke(from.x,from.y,2,{w0:10,w1:14,l0:.4,l1:.6});sparkles(from.x,from.y,6,{v0:30,v1:70,l0:.3,l1:.5});
    /* (its leap and its landing ride its tile; the puff it leaves its attraction in stays there) */
    ride(g);
    at(0,()=>carry(g,520-HAND_MS));
    /* the canvas since v63: it pops out of its attraction small and grows as it lands (it had leapt out full size) */
    add({x:from.x,y:from.y,life:.5,delay:.02,z:lv&&T<lv.until?LEAP_UNDER_EXIT_Z:36,outOf:out,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-from.y)*u-Math.sin(u*PI)*(60+Math.abs(g.cx-from.x)*.3)],pe:'io',draw:figDraw(g),onStart:handBack(g),ext:g.s*1.5,
      a:[[0,0],[.12,1]],s:[[0,.3],[.75,.9],[.9,1.08],[1,1]],
      onEnd:()=>{smoke(g.cx,g.feet-2,3,{w0:10,w1:15,l0:.4,l1:.6,spread:30});
        /* the leap ends in its drawn entrance from its touchdown (the clip's landing squash, on its tile), else the code hop */
        if(drawn(g,'entrance',{from:'land'})==='clip')hideTo(g.uid,0);else hop(g,4);
        settleGlow(g,r.side,1.2);}});
    return 2;
  }
  /* noFig: the flame swirl where the Phoenix left, without a figure (its reborn chick rises at its own tile). */
  function rebirth(g,d,noFig,wings){
    d=d||0;if(!g)return 0;
    /* (the reborn chick, its flames and its grow ride its tile, as an entrance does: THE ENTRANCE RIDES ITS TILE, THE
       CARRIED FIGURE RIDES ITS TILE; the swirl the Phoenix leaves where it fell stays there) */
    if(!noFig)ride(g);
    if(!noFig)at(d,()=>carry(g,1050-HAND_MS));
    /* the flame column stands about an act and a third tall and below the crown coin and the Crowd sign (the canvas's
       effects review fix: it had been two and a half acts tall, over the goal) */
    const st=stageBox(g.i),top=st?(g.side==='you'?(st.mid||st.y+st.h/2)+st.w*.13:st.y+6):g.feet-g.s*1.35,H=Math.max(g.s*.8,Math.min(g.s*1.35,g.feet-top)),fk=H/(g.e*1.05*2*1.1*.93);
    if(!wings)add({k:'flame-swirl',x:g.cx,y:g.feet+2,w:g.e*1.05,ax0:.5,ay0:.93,life:1.6,delay:d,z:34,blend:'lighter',trace:'flame',traceH:H,sy:[[0,0],[.25,1.1*fk,'out'],[.8,fk],[1,.4*fk]],a:[[0,0],[.1,1],[.8,.9],[1,0]]});
    if(!wings)for(let k=0;k<16;k++)add({k:'r6:ember',x:g.cx,y:g.feet,w:R(5,8),life:1.3,delay:d+.1+k*.05,z:36,blend:'lighter',cos:true,
      path:u=>{const a=u*8+k;return [g.cx+Math.cos(a)*g.s*.42*(1-u*.4),g.feet-u*H*.95+Math.sin(a)*4];},a:[[0,0],[.1,1],[1,0]]});
    /* the chick grows out of its flames where it stands (the canvas since v63: no hard clip at its feet) */
    /* its drawn rebirth (an ember swells into the chick) where approved and cut, shown on its tile from here; else the
       code grow */
    if(!noFig)at(d+.55,()=>{if(drawn(g,'rebirth')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.3,1]],sy:[[0,.2],[.5,1.15,'out'],[.8,.95],[1,1]],sx:[[0,.3],[.5,.95],[.8,1.05],[1,1]],ext:g.s*1.5});});
    if(wings)return d+1.8;
    add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.8,life:.5,delay:d+1,z:44,blend:'lighter',tint:COL.orange,mix:.4,s:[[0,0],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*2.2,'orange',{delay:d+1,life:.5,peak:.8});
    return d+1.8;
  }
  /* Leaving the stage, by how the body left (the projection's departure, D-208 and the card exits of 2026-11-09).
     landed: a body its move ended, leaving from where its flight came down (runLanding), which no half closes up
     round: it never had a tile there, and the half it left closed up once it launched (move). */
  function exit(r,dep,g,landed){
    if(!g)return 0;
    const cause=dep&&dep.exit?dep.exit.cause:'natural',frozen=r.frozenUntil>(dep&&dep.exit&&dep.exit.moment!=null?dep.exit.moment:lastClock-1)&&!(dep&&dep.exit&&dep.exit.finale);
    if(rm)return rmExit(r,dep,g,cause,frozen,landed);
    /* ITS EXIT TAKES ITS FIGURE (the owner's video, 2026-12-03): from its first frame the exit alone draws the act. A
       flinch its killing Cut set off, or any other effect still carrying it, had drawn a second picture of it beside the
       exit's own (the Hook's waiting act and a flinch beside it, 3 px aside and 11% bigger, through the whole wait); they
       end here, and one starting later is refused (add). A flight that carries it on to a landing is left to land. */
    const uid=String(g.uid);
    for(const q of pending?parts.concat(pending):parts)if(!q.dead&&!q.flying&&q.draw&&q.draw._uid===uid)kill(q);
    leaving.set(uid,{c:CUR,until:T+8});if(leaving.size>40)for(const [u,q] of leaving)if(q.until<=T)leaving.delete(u);
    /* THE FIRST FRAME OF A DRAWN EXIT (the same video): rivals.js paints the board and then this canvas, so where the board
       still stood the act this frame (still on the board, hidden for no effect), a drawn bow's or power-down's first
       drawing here showed over it, the act's pose and the bow's one over the other for a frame. There the board's figure
       is hidden from the next frame and the drawn clip starts on it (lead). */
    const lead=!landed&&acts.has(uid)&&!((hidUntil.get(uid)||0)>frameNow());
    const opens=fn=>{if(lead){carry(g,1000);atNext(fn);}else fn();};
    /* the canvas since v63: the half the act leaves closes up only once it is gone from its tile (its bow and dust, the
       Hook's yank, the shatter, the attraction's sink) */
    /* its drawn power-down or bow where approved and cut, its last frame held (THE REACTIONS of the park board) */
    const held=r.type==='attraction'?'power-down':!r.unit&&!frozen&&cause!=='cut'&&cause!=='ko'?'bow':null;
    const heldClip=!!held&&drawn(g,held)==='clip',HL=heldClip?(clipInfo(g,held)||{len:0}).len:0;
    /* how long it stays on its spot: the board keeps the spot that long (holdSpot: a card played into its half meanwhile
       takes another place) and holds the half as for any effect; its pieces ride the spot (follow) */
    /* (a Stink Cloud's field ended it: the cloud gulps it on its spot, which it keeps until the gulp is done, THE CLOUD GULP) */
    const stink=cause==='cut'&&!!(dep&&dep.exit&&dep.exit.stink);
    const onSpot=1000*(r.type==='attraction'?Math.max(1.1,HL+.35):r.unit&&cause==='natural'?.5:frozen?.8:stink?GULP_SPOT_S:cause==='cut'||cause==='ko'?.75:Math.max(1.2,HL+.6));
    if(!rm&&!landed&&pv('holdSpot',g.uid,g.i,g.side,onSpot)!==true)pv('holdHalf',g.i,g.side,onSpot);
    const fol=rm||landed?null:follow(g,false);if(CUR&&fol)CUR.fol=fol;
    if(r.type==='attraction'){
      /* the canvas's effects review fix: its bulbs switch off one by one round it, it sinks solid, and the dust puff rises
         round it before it is gone (it had faded see-through and gone before the puff came) */
      if(cause==='natural')cue('power-down');
      const nb=9;
      if(!rm)for(let k=0;k<nb;k++){const a=-PI/2+k/nb*TAU,bx=g.cx+Math.cos(a)*g.s*.4,by=g.y+g.s*.5+Math.sin(a)*g.s*.42,off=.08+k*.07,L=off+.16;
        add({k:'fx-glow',x:bx,y:by,w:10,life:L,z:36,blend:'lighter',tint:COL.warm,mix:.7,a:[[0,0],[.04/L,.95],[off/L,.95],[(off+.05)/L,1],[1,0]],trace:'bulb'});}
      /* the drawn power-down plays and holds its last frame while the boards and dust tumble out, then it is gone; else it
         sinks solid (the code's) */
      const P=heldClip?HL+.35:1.12,B=heldClip?HL:.86;
      if(heldClip)opens(()=>add({x:g.cx,y:g.feet,life:P,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'power-down',a:[[0,1],[(P-.04)/P,1],[1,0]]}));
      else add({x:g.cx,y:g.feet,life:1.12,z:35,draw:figDraw(g),ext:g.s*1.5,a:[[0,1],[.97,1],[1,0]],sx:[[0,1],[.64,1],[1,1.06]],sy:[[0,1],[.64,1],[1,.55,'in']]});
      /* (a unit's leap out of it already flying goes under it: THE ATTRACTION OVER ITS LAST UNIT) */
      leapsUnder(uid);
      at(B,()=>{smoke(g.cx,g.feet-g.s*.25,7,{w0:g.s*.45,w1:g.s*.7,spread:46,vy0:-26,vy1:-6,l0:.8,l1:1.1,peak:.9,tint:'grey',mix:.2,jit:.06,must:true,z:36});
        impact(g.cx,g.feet-6,{size:1.2,fy:g.feet,dust:5,shake:2});
        for(let k=0;k<6;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-8,8),y:g.cy,w:R(14,20),vx:R(-110,110),vy:R(-170,-90),ay:420,vr:R(-10,10),floor:g.feet+R(-3,4),bounce:.3,life:1.3,z:37,a:[[0,1],[.8,1],[1,0]]});});
      return B+1.54;
    }
    /* a unit's puff covers it before it goes, and the figure shrinks away inside it (the canvas's effects review fix: it
       had vanished in one frame beside a small pale puff) */
    if(r.unit&&cause==='natural'){smoke(g.cx,g.cy,7,{w0:g.s*.5,w1:g.s*.78,l0:.5,l1:.75,spread:36,vy0:-14,vy1:-2,tint:'violet',mix:.3,peak:.9,jit:.04,must:true,z:36});
      glow(g.cx,g.cy,g.s*1.2,'violet',{life:.3,peak:.5});sparkles(g.cx,g.cy,6,{v0:40,v1:90,g:40,l0:.3,l1:.5});
      /* (it stands whole while the puff comes up over it, then shrinks away: it had waited 0.06 s undrawn, its board figure
         already dropped, 2 to 4 frames of an empty puff where it had stood; the owner's video, 2026-12-03) */
      const D=.06,U=.32,L=D+U;
      add({x:g.cx,y:g.feet,life:L,z:35,draw:figDraw(g),ext:g.s*1.5,trace:'unit-out',s:[[0,1],[D/L,1],[(D+.3*U)/L,1.08],[1,.2,'in']],a:[[0,1],[(D+.7*U)/L,1],[1,0]]});return .8;}
    if(frozen){
      /* the canvas's effects review fix: cracks race out across the block, splitting its own picture into wedges that
         part along them, and the wedges fly off as its shards (the cracks had been white strokes drawn like an asterisk) */
      const B=domeBox(r,g,'ice-block-front');
      /* the act stays frozen inside the block, cool with the ice as the board drew it, and fades as the wedges part, gone
         as they fly (it had vanished from inside the block on the exit's first frame, the empty block then cracking for
         0.75 s; the owner's video, 2026-12-03) */
      add({x:g.cx,y:g.feet,life:.75,z:35,draw:figDraw(g,{ice:true}),ext:g.s*1.5,trace:'frozen-out',a:[[0,1],[.55,1],[1,0]]});
      crackPiece('ice-block-front',B?B.x:g.cx,B?B.y:g.feet+1,B?B.w:g.s*1.08,B?B.ax:.5,B?B.ay:.92,{dur:.75,z:39,floor:g.feet+3,n:6,sy:B?B.sy:1,
        onBreak:()=>{shards(g,'ice',8);smoke(g.cx,g.feet-6,4,{tint:'ice',mix:.55,peak:.55,l0:.5,l1:.7,spread:40,z:40});}});
      return 1.6;
    }
    /* A knockout: a punch's own Cut took the last of its Show Time (a Shove's, or a push with nowhere to send it). It
       never moved, and the glove has just struck it, so it is launched the way the glove punched it (koWay: towards the
       stage the Shove was sending it to, or, with nowhere to send it, across its stage, a rival's card up and your own
       down), tumbling out of its stage into the wings on that side; no Hook comes for it (owner, 2026-11-30: "it died but
       got kicked to the wrong side (right side, out of the screen, instead of the middle stage)": the Hook had yanked it
       to the nearer end of its own stage, whichever way it had been punched). The classic board's knockout flies the
       same way (Match.exitKoWay). */
    if(cause==='ko'){
      const st=stageBox(g.i),w=koWay(g,r,dep),vx=w.x,vy=w.y,D0=.06,L=.42;
      const dist=(st?vx>0?st.x+st.w-g.cx:vx<0?g.cx-st.x:vy>0?st.y+st.h-g.feet:g.feet-st.y:120)+g.s*1.15;
      /* your glove's knockout decided: the GPU Surface makes the knockout's target now, frames before the strike */
      if(g.side==='rival')celebrateSoon('ko');
      /* (it stands until the very frame its flight starts, THE PICTURES' CLOCK, step: it had been given 0.02 s more to
         cover the frame the clock lost, which drew its pose and its first tumble drawing together, or neither after a slow
         frame) */
      add({x:g.cx,y:g.feet,life:D0,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(D0,()=>{
        /* at the strike, where your glove knocked out a rival's act, the GPU Surface's knockout (THE CELEBRATIONS) */
        if(g.side==='rival')celebrate('ko',g.cx,g.cy);
        /* its drawn tumble as it flies (no spin of the code's: the clip turns it), where approved and cut */
        const tum=drawn(g,'tumble',{until:L*1000})==='clip';
        add({x:g.cx,y:g.feet,life:L,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:(vx||vy)*13,flying:true,ext:g.s*2,trace:'ko',
          tick(p,dt,u){const e=EZ.out(u);p.x=g.cx+vx*dist*e;p.y=g.feet+vy*dist*e-(vx?Math.sin(PI*Math.min(1,u*1.4))*g.s*.3:0);}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+(vx?R(-8,8):0),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:Math.atan2(vy,vx)+PI,vx:vx*300,vy:vy*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});
      });
      /* the stars and the puff where it leaves its stage */
      at(D0+L*.5,()=>{const x=st&&vx?(vx>0?st.x+st.w-8:st.x+8):g.cx,y=st&&!vx?(vy>0?st.y+st.h-10:st.y+10):g.cy;
        sparkles(x,y,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,y,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    if(stink)return gulp(g);
    if(cause==='cut'){
      const st=stageBox(g.i),left=st?g.cx<st.x+st.w/2:true,edge=st?(left?st.x-4:st.x+st.w+4):g.cx-60,dir=left?-1:1,hy=g.cy;
      const hookAt=u=>edge+(g.cx+dir*g.s*.18-edge)*u;
      /* the canvas since v63: the hook and the act it yanks are clipped to the stage, so the act leaves into the wings */
      add({k:'the-hook',x:edge,y:hy,w:30,ax0:.3,ay0:.16,life:1.05,z:37,rot:-dir*PI/2,sx:dir,flying:true,ext:120,draw:inStage(g.i,c=>sprite(c,'the-hook',30,.3,.16)),
        tick(p){const t=p.age;p.x=t<.3?hookAt(EZ.out(t/.3)):t<.45?hookAt(1):hookAt(1)+dir*EZ.in3(Math.min(1,(t-.45)/.3))*170;p.rot=-dir*PI/2+(t<.3?dir*.3*(1-EZ.out(t/.3)):t<.45?0:-dir*.15);}});
      /* the act waits for the hook in its own pose, inside the stage too (a wide moment of its act reached past the
         stage's edge on a slow frame) */
      add({x:g.cx,y:g.feet,life:.45,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(.45,()=>{
        /* its drawn tumble while the hook yanks it off (no spin of the code's: the clip turns it), where approved and cut */
        const tum=drawn(g,'tumble',{until:320})==='clip';
        add({x:g.cx,y:g.feet,life:.3,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:dir*14,flying:true,ext:g.s*2,tick(p,dt,u){p.x=g.cx+dir*EZ.in3(u)*170;p.y=g.feet-u*10;}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+R(-8,8),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:dir>0?PI:0,vx:dir*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});});
      at(.72,()=>{const x=st?(left?st.x+8:st.x+st.w-8):g.cx;sparkles(x,hy,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,hy,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    /* Show Time ran out (or a toll or a Finale ended it): the bow, and the gold dust rising from where it stood (no
       spotlight and no roses: NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT, entrance; the owner, 2026-12-03: "What's the
       roses for? That's old design") */
    /* the drawn bow plays and holds its last frame, the deepest bow, while the gold dust rises from it; else the code bow */
    /* (a drawn bow from the frame after the board's own last picture of the act: THE FIRST FRAME OF A DRAWN EXIT; and its
       held last drawing goes on into its fade on the very frame the first piece ends, THE PICTURES' CLOCK, step: a frame
       of nothing there had been every bow's blink as it ended, on both pigeons, the Piano Llama and the sloth of the
       owner's video) */
    const B=heldClip?HL:.6;
    const bow=()=>{
      if(heldClip)add({x:g.cx,y:g.feet,life:B,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'bow'});
      else add({x:g.cx,y:g.feet,life:.6,z:35,draw:figDraw(g),rot:0,tick(p,dt,u){p.rot=rm?0:Math.sin(Math.min(1,u/.5)*PI*.5)*.2*(u<.6?1:1-(u-.6)/.4);},sy:[[0,1],[.45,.92],[.6,.92],[1,1]],ext:g.s*1.5});
      at(B,()=>{add({x:g.cx,y:g.feet,life:.6,z:35,draw:heldClip?clipFig(g,held,{t:B}):figDraw(g),a:[[0,1],[1,0]],s:[[0,1],[1,.92]],ext:g.s*1.5});
        for(let k=0;k<3;k++)add({k:'fx-gold-dust',x:g.cx+R(-8,8),y:g.cy+R(-6,6),w:g.e*R(.7,1),vy:-28,drag:1,life:1,delay:k*.08,z:36,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],trace:k?undefined:'exit'});
        sparkles(g.cx,g.cy,10,{v0:20,v1:60,g:-40,l0:.7,l1:1.1});});
    };
    if(heldClip)opens(bow);else bow();
    return B+1.8;
  }
  /* THE CLOUD GULP (owner, 2026-12-16, of the Hook yanking off an act a Stink Cloud had ended: "Doesn't have anything to
     do with it. Let's change and come up a different concept altogether. Put on canvas for me to choose from"; of the
     canvas's six he chose C, "Go with C, Cloud gulp": docs/claude-artifacts/C3D2Gthuvqmjz1rz23LZQ1/). An act a Stink
     Cloud's field ended is taken by the cloud itself, where it stands: the stink closes in round it and swirls, the act
     flinches and turns the fog's green, is spun round and down into the swirl, and the cloud gulps it (one big puff,
     squashed and stretched) and burps (bubbles rising and popping, two wisps; flies scatter). The Hook still comes for
     every other Cut. On the Trick looks' simpler steps (tlStep under 2: the board's ladder, THE TRICK LOOKS' STEPS) it is
     the same gulp with fewer layers: four puffs in the swirl, a plain gulp and one bubble, no spiral, glow, cloud round
     the gulp or flies. Its sizes are the canvas's, in an act's height (76 there: its rest box's, the board's own act
     taller than its width); everything stays inside the act's stage. The act keeps its spot until the gulp is done
     (GULP_SPOT_S); the burp floats free of it (fol: null). The gas is a darker green than the Stink Cloud's fog it plays
     in, so it reads there (the lab's first take: the fog's own green swallowed it). */
  function gulp(g){
    const A=Math.max(g.s,Math.min(g.h||0,g.s*1.6)),K=A/76,cx=g.cx,cy=g.feet-A*.44,full=tlStep()>=2,n=full?8:4,lift=g.feet-cy;
    const ramp=(t,a,b)=>clamp((t-a)/(b-a),0,1),GAS=[66,128,22];
    /* (how far the swirl may reach across and up or down: never past its stage's floor) */
    const st=stageBox(g.i),room=st?Math.max(A*.4,Math.min(cx-st.x,st.x+st.w-cx)-12):A*.92,roomY=st?Math.max(A*.3,Math.min(cy-st.y,st.y+st.h-cy)-12):A*.7;
    /* (each piece set up for its first frame, which may be drawn before the next step) */
    const primed=p=>{if(p&&p.tick){const a=p.age;p.age=Math.max(0,a);p.tick(p,0,0);p.age=a;}return p;};
    drawn(g,'flinch');
    /* the act: its flinch, then spun round and down into the swirl, shrinking, its feet drawn up to the swirl's middle */
    const fig=figDraw(g,{green:p=>p.green||0});
    const body=(c,p,u)=>{if(p.off)c.translate(0,p.off);fig(c,p,u);};body._fig=true;body._uid=fig._uid;
    primed(add({x:cx,y:cy,life:.9,z:35,draw:inStage(g.i,body),ext:A*1.6,trace:'stink-gulp',a:[[0,1],[.92,1],[1,0]],
      tick(p){const sp=ramp(p.age,.3,.88);p.s=Math.max(.03,1-sp*sp);p.rot=sp*sp*sp*PI*2.6;p.off=lift*(1-sp);p.green=.25*ramp(p.age,0,.3)+.35*sp;}}));
    /* a green glow and a two-armed spiral under the puffs */
    if(full){
      add({k:'fx-glow',x:cx,y:cy,w:70*K,life:.8,delay:.25,z:34,blend:'lighter',tint:[150,240,60],mix:1,s:[[0,1],[1,.6]],a:[[0,0],[.5,.55],[1,0]],cos:true});
      const r0=Math.min(38*K,room);
      add({x:cx,y:cy,w:2*r0,life:.8,delay:.25,z:36,ext:r0+6,cos:true,
        draw(c,p,u){c.globalAlpha*=Math.sin(u*PI)*.75;c.strokeStyle='rgba(70,140,25,.95)';c.lineWidth=3*K;c.lineCap='round';c.lineJoin='round';
          const t=.25+p.age;for(let arm=0;arm<2;arm++){c.beginPath();for(let s=0;s<=1.0001;s+=.04){const r=r0*(1-u*.6)*(1-s*.85),ang=t*9+arm*PI+s*5.2,x=Math.cos(ang)*r,y=Math.sin(ang)*r*.75;if(s)c.lineTo(x,y);else c.moveTo(x,y);}c.stroke();}}});
    }
    /* the puffs close in, swirl round it and merge into it */
    for(let k=0;k<n;k++){const a0=k/n*TAU,puff=k%2===0;
      const swirl=(p,t)=>{const u0=EZ.out3(ramp(t,0,.3)),r=(70+(34-70)*u0)*K*(1-.85*ramp(t,.3,.92)**2),ang=a0+ramp(t,.25,.95)**2*PI*3.2+t*.6;
        p.x=cx+Math.cos(ang)*Math.min(r,room);p.y=cy+Math.sin(ang)*Math.min(r*.75,roomY);p.alpha=.9*ramp(t,0,.18);return [ang,(28+10*u0)*K*(1-.35*ramp(t,.6,.95))];};
      primed(add({k:k%4<2?'fx-smoke-1':'fx-smoke-2',x:cx,y:cy,w:28*K,life:.95,z:37,tint:GAS,mix:.9,a:[[0,1],[.9,1],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=q[0];p.w=q[1];}}));
      if(puff)primed(add({k:k%4?'stink-puff-2':'stink-puff-1',x:cx,y:cy,w:17*K,life:.95,z:37,a:[[0,.82],[.9,.82],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=-q[0];p.w=q[1]*.6;}}));
    }
    /* the gulp: one big puff, squashed and stretched as it swallows, wobbling as it settles, rising and fading */
    const gulpAt=(p,t,dx,dy)=>{const u=ramp(t,.85,1.05),v=ramp(t,1.05,1.45),e=EZ.out3(u),w=Math.sin(v*PI*3)*(1-v),b=1-EZ.out(ramp(v,0,.35));
      p.sx=u<1?.55+.65*e:1+.2*b+.12*w;p.sy=u<1?.55+.45*e:1-.1*w;p.x=cx+(dx||0)*p.sx;p.y=cy-v*12*K+(dy||0)*p.sy;p.alpha=.95*(1-v*v);};
    add({k:'fx-smoke-1',x:cx,y:cy,w:84*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,tick(p){gulpAt(p,.85+p.age);}});
    /* (every layer: the gulp's cloud round it, four more puffs swelling with it) */
    if(full)for(const [dx,dy,w,k] of [[-30,4,40,'fx-smoke-2'],[30,2,42,'fx-smoke-1'],[-14,-22,36,'fx-smoke-1'],[16,-20,34,'fx-smoke-2']])
      add({k,x:cx+dx*K,y:cy+dy*K,w:w*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,rot:dx*.05,tick(p){gulpAt(p,.85+p.age,dx*K,dy*K);p.alpha*=.9;}});
    add({k:'stink-puff-1',x:cx,y:cy,w:46*K,life:.6,delay:.85,z:38,tick(p){gulpAt(p,.85+p.age);p.alpha*=.95;}});
    /* the burp: bubbles rising out of it and popping, two wisps, and (every layer) the flies it held scattering */
    const nb=full?3:1;
    for(let k=0;k<nb;k++){const j=full?k-1:0,x0=cx+j*14*K,w0=(15+3*k)*K;
      add({k:'r6:bubble',x:x0,y:cy-18*K,w:w0,life:.42,delay:1.02+k*.08,z:39,tint:[150,225,60],mix:.55,fol:null,cos:true,a:[[0,.95],[.8,.95],[1,0]],
        tick(p,dt,w){p.x=x0+Math.sin(w*7+k)*3*K;p.y=cy-(18+42*w)*K;p.s=w<.8?1:1+(w-.8)*4;}});
    }
    for(let k=0;k<2;k++){const x0=cx+(k?10:-10)*K;
      add({k:'stink-puff-3',x:x0,y:cy-28*K,w:16*K,life:.52-k*.1,delay:1.08+k*.1,z:39,rot:k?.3:-.3,fol:null,a:[[0,0],[.5,1],[1,0]],
        tick(p,dt,w){p.y=cy-28*K-w*24*K;}});
    }
    if(full)for(let k=0;k<3;k++){const a=-PI/2+(k-1)*.9;
      add({x:cx,y:cy-10*K,w:6*K,life:.45,delay:1.05,z:40,fol:null,cos:true,ext:8*K,a:[[0,1],[1,0]],
        tick(p,dt,w){p.x=cx+Math.cos(a)*w*40*K;p.y=cy-10*K+Math.sin(a)*w*34*K+Math.sin(w*20+k)*3*K;},
        draw(c,p){const f=Math.abs(Math.sin(p.age*38)),q=1.8*K;c.scale(q,q);c.fillStyle='rgba(225,245,215,.55)';
          for(const s of [-1,1]){c.beginPath();c.ellipse(1.3*s,-1.4,1.6,.7+f*1.1,.5*s,0,TAU);c.fill();}
          c.fillStyle='#20280f';c.beginPath();c.ellipse(0,0,1.5,1.1,0,0,TAU);c.fill();}});
    }
    return 1.8;
  }
  /* Shards fly out of a soft burst of the piece's own light and stay near the act they came from (the canvas's effects
     review fix: a thin white outline circle round the act read flat, and they scattered over the neighbours). */
  function shards(g,kind,n,o){
    o=o||{};const keys=kind==='ice'?['ice-shard-1','ice-shard-2','ice-shard-3']:['shield-shard-1','shield-shard-2'];
    if(kind==='ice')add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.15,life:.4,z:41,blend:'lighter',s:[[0,.5],[1,1.15,'out']],a:[[0,.8],[1,0]]});
    else glow(g.cx,g.cy,g.e*1.5,'cyan',{life:.35,peak:.6,z:41});
    for(let k=0;k<n;k++){const a=R(-PI,0),v=R(80,170)*(o.v||.8);
      add({k:pick(keys),x:g.cx+R(-g.s*.3,g.s*.3),y:g.cy+R(-g.s*.25,g.s*.2),w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,ay:420,drag:.6,vr:R(-12,12),floor:g.feet+R(-2,4),bounce:.35,life:R(.9,1.3),z:42,a:[[0,1],[.75,1],[1,0]]});}
    smoke(g.cx,g.cy,3,{tint:kind==='ice'?'ice':'cyan',mix:.5,peak:.5,l0:.4,l1:.6,z:40});
  }
  /* A Cut on one body: it flinches, the stub tears off its ticket. */
  function cut(g,amountMs,o){
    o=o||{};if(!g)return;
    if(rm){rmHit(g,amountMs,o);return;}
    flinch(g,{delay:o.delay||0});
    if(amountMs>=500)at(o.delay||0,()=>stub(g.cx,g.head-6,g.side,{big:o.big}));
  }
  /* ---------- THE STILL RESULT ----------
     Under Reduce Motion (owner, 2026-11-29: "When reduce motion is on it's so unclear that opponent's trick worked or
     not, the animation gets stuck and my bar raised significantly before my characters gets eliminated by the trick
     (their health bars were hit by the trick already). Make sure the gameplay is clear even on reduce motion"; D-162:
     the setting takes decoration, never what the game says). Nothing moves, and the result is not left to the meters:
     a Trick lands whole at its resolution (snap: its prop, its hits, its stubs and its payoff, which full motion spaces
     over a second, are stills there together, with the document's chips, rivals.css REDUCE MOTION KEEPS THE CUT READ);
     each body a Cut takes flashes in the caster's colour where it stands (rmHit); a body that leaves stands in its rest
     pose under a flash of what ended it and fades out there (rmExit), where the board had dropped it in the frame the
     snapshot did; and every still fades in and out (rmEnv) rather than standing at its brightest and vanishing. A cast
     card breathes while its Trick is on its way and fades once it lands (ctStills). Opacity only, and no more drawing
     than a still frame: a flash, a stub and a figure a body.
     THE STILL BOW (a player's video with Reduce Motion on, 2026-12-01: "Reduce motion is still confusing sometimes"). A
     performer whose Show Time ran out had left under a gold flash, the same flash-and-fade a Trick's knockout gets in its
     caster's colour: a rival's Spotlight Flick cut 3 s from the Peacock Prince, the Peacock finished its last 2.6 s and
     flashed out, which read as the Trick taking it late, and a whole crew whose time ran out together, 13 Hype short of
     the Crowd, flashed out in one second as if wiped. Full motion says it with the bow, the roses and the spotlight's
     iris; the still says it with the same pieces standing: the spotlight over it, its pool at its feet and three roses
     lying there, and no flash over the figure, which stands a little longer (RM_BOW_S) and fades. A flash in a side's
     colour on a leaving body now always means a Trick ended it; a unit whose time ran out goes in a violet puff, as its
     smoke does with motion, and a frozen body in ice. */
  const RM_BOW_S=1;
  function rmHit(g,amountMs,o){
    const d=o.delay||0;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*1.5,life:.6,rmLife:.6,rmA:true,delay:d,z:36,blend:'lighter',tint:colOf(other(g.side)),mix:.8,a:[[0,0],[.12,.85],[1,0]],must:true,trace:'rm-hit'});
    if(amountMs>=500)stub(g.cx,g.head-6,g.side,{big:o.big,delay:d});
  }
  /* landed: a body leaving from where a move flew it, which had no tile there to keep (exit) */
  function rmExit(r,dep,g,cause,frozen,landed){
    const hit=cause==='cut'||cause==='ko'||cause==='toll',bow=!hit&&!frozen&&!r.unit&&r.type!=='attraction';
    const L=bow?RM_BOW_S:.8,col=frozen?'ice':hit?other(g.side):r.unit?'violet':'gold';
    if(r.type==='attraction'&&cause==='natural')cue('power-down');
    /* its half keeps its place while it fades there (the park board's rmRelayout), and the board's own figure is hidden
       while this one is drawn (the board drops it with the snapshot in any case) */
    if(!landed)pv('holdHalf',g.i,g.side,L*1000);
    hideTo(g.uid,frameNow()+L*1000-HAND_MS);
    add({x:g.cx,y:g.feet,life:L,rmLife:L,rmA:true,rmFig:true,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5,trace:'rm-exit',a:hit?[[0,1],[.4,1],[1,0]]:bow?[[0,1],[.45,1],[1,0]]:[[0,1],[.25,1],[1,0]]});
    /* (the still bow is the figure fading where it stood: no spotlight, pool or roses, as the bow with motion has none,
       NO SPOTLIGHT ON EVERY ENTRANCE OR EXIT) */
    if(bow)return L;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*(hit?1.7:1.4),life:hit?.6:.5,rmLife:hit?.6:.5,rmA:true,z:36,blend:'lighter',tint:colOf(col),mix:.85,a:[[0,0],[.12,hit?.9:.6],[1,0]],must:true,trace:'rm-exit-glow'});
    return L;
  }
  function encore(g,o){
    o=o||{};if(!g)return 0;const d=o.delay||0;
    at(d+.15,()=>drawn(g,'cheer'));   // it cheers as the gold spiral rises (its drawn cheer; no code motion)
    for(let k=0;k<14;k++)add({k:'fx-sparkle-gold',x:g.cx,y:g.feet,w:R(6,10),life:.9,delay:d+k*.035,z:37,blend:'lighter',cos:true,
      path:u=>{const a=u*9+k*.9;return [g.cx+Math.cos(a)*g.s*.38*(1-u*.3),g.feet-u*g.s*1.05+Math.sin(a)*g.s*.08];},a:[[0,0],[.1,1],[.8,1],[1,0]]});
    /* the gold light pools on the floor at the act's feet (the canvas's effects review fix: a glow 1.6 times the act over
       the figures bleached the acts a Ghost Conductor's Encores landed on) */
    add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.45,life:.8,delay:d+.1,z:-1,blend:'lighter',tint:COL.gold,mix:.55,a:[[0,0],[.2,.7],[1,0]]});
    goldTicket(g,{delay:d+.3});
    return d+.9;
  }
  function freezeOnset(r,delay){
    const d=delay||0,big=r.cold?1.25:1;
    r.iceAt=T+d;
    const g=geoOf(r.uid);if(!g)return;
    add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.5*big,life:.45,delay:d,z:38,blend:'lighter',s:[[0,.3],[1,1.25,'out']],a:[[0,1],[1,0]]});
    for(let k=0;k<5;k++)add({k:'r6:snowflake',x:g.cx,y:g.cy,w:R(5,8),life:1.2,delay:d+k*.06,z:40,cos:true,
      path:u=>{const a=u*7+k*.8;return [g.cx+Math.cos(a)*g.s*(.6-u*.25),g.cy-u*14+Math.sin(a)*g.s*.18];},a:[[0,0],[.15,1],[1,0]]});
  }
  function thaw(r){
    const g=geoOf(r.uid);if(!g)return;
    shards(g,'ice',6,{v:.65});
    for(let k=0;k<6;k++)add({k:pick(['water-drop-1','water-drop-2']),x:g.cx+R(-g.s*.35,g.s*.35),y:g.y+R(g.s*.3,g.s*.7),w:R(4,6),vy:R(10,40),ay:300,life:.6,delay:R(0,.4),z:40,floor:g.feet,cos:true,a:[[0,1],[.8,1],[1,0]]});
  }
  function startleOnset(r,delay){
    const g=geoOf(r.uid);if(!g)return;const d=delay||0;
    add({k:'fx-starburst',x:g.cx,y:g.head-2,w:g.e*.9,life:.3,delay:d,z:44,blend:'lighter',tint:COL.yellow,mix:.7,rot:R(0,6),s:[[0,.3],[.4,1.1,'out'],[1,1.2]],a:[[0,1],[1,0]]});
    /* its drawn startled reaction where approved and cut, playing round for as long as the Startle lasts (the board ends
       it when the act is no longer startled), else the code jump */
    at(d,()=>{if(drawn(g,'startled',{loop:true,until:Math.max(0,r.startledUntil-lastClock)+120})!=='code')return;react(g,{sx:[[0,1],[.3,.88],[.7,1.08],[1,1]],sy:[[0,1],[.3,1.18],[.7,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u<.3?9*u/.3:u<.7?9*(1-(u-.3)/.4):0);}},420,0);});
    if(r.steps>0)for(let k=0;k<4;k++)add({k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:10,vy:R(20,50),ay:200,life:.7,delay:d+k*.05,z:43,a:[[0,1],[1,0]],cos:true});
  }
  function shieldHit(g,broke){
    if(!g)return;
    const B=domeBox(acts.get(String(g.uid)),g,'shield-dome');
    if(B){
      /* on the park board the Shield is a glass dome (the owner's park marks of 2026-11-25, item 3): its picture rings in
         the dome's own box */
      add({k:'shield-dome',x:B.x,y:B.y,w:B.w,ax0:B.ax,ay0:B.ay,sy:B.sy,s:[[0,.6],[.1,1,'back']],life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]]});
      add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
      glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
      if(broke)crackPiece('shield-dome',B.x,B.y,B.w,B.ax,B.ay,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,sy:B.sy,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
      return;
    }
    /* a Shield used up rings once, then cracks and bursts into its own pieces (the canvas's effects review fix: the dome
       had held and vanished in one frame) */
    add({k:'shield-dome',x:g.cx,y:g.feet+2,w:g.s*1.15,ax0:.5,ay0:.93,life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]],s:[[0,.6],[.1,1,'back']]});
    add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
    if(broke)crackPiece('shield-dome',g.cx,g.feet+2,g.s*1.15,.5,.93,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
  }
  /* A painted piece (the ice block, the shield dome) cracking (the canvas's crackPiece, the effects review of 2026-11-21):
     jagged cracks race out from a point on it, splitting the piece's own picture into wedges that part a little along
     them, a cold glint in each crack; at the end the wedges fly off as shards of the piece itself. (x, y) is the piece's
     anchor, drawn at (ax, ay) of its frame. Under Reduce Motion the piece stands still and then is gone. */
  function crackPiece(key,x,y,w,ax,ay,o){
    o=o||{};const f=FRAMES[key],h=f?w*f[8]/f[7]:w,n=o.n||6,oy=-h*(ay-(o.at===undefined?.45:o.at)),R0=Math.hypot(w,h)*1.6,a0=R(0,TAU),cracks=[],big=Math.max(w,h);
    for(let k=0;k<n;k++){const a=a0+k*TAU/n+R(-.22,.22),pts=[[0,oy]];let r=0;
      while(r<R0){r+=R(.08,.16)*big;const j=r>R0*.9?0:R(-.2,.2),rr=Math.min(r,R0);pts.push([Math.cos(a+j)*rr,oy+Math.sin(a+j)*rr]);}
      let len=0;for(let m=1;m<pts.length;m++)len+=Math.hypot(pts[m][0]-pts[m-1][0],pts[m][1]-pts[m-1][1]);cracks.push({a,pts,len});}
    const W=[];for(let k=0;k<n;k++){const A=cracks[k],B=cracks[(k+1)%n],mid=(A.a+B.a+(k===n-1?TAU:0))/2,poly=A.pts.concat(B.pts.slice().reverse());
      let cx=0,cy=0,m=0;for(const q of poly)if(Math.hypot(q[0],q[1]-oy)<big*.6){cx+=q[0];cy+=q[1];m++;}
      W.push({poly,mid,c:m?[cx/m,cy/m]:[Math.cos(mid)*w*.25,oy+Math.sin(mid)*h*.25]});}
    const dur=o.dur||.7,part=o.part||1.6,d=o.delay||0;
    const path=(c,poly)=>{c.beginPath();for(let m=0;m<poly.length;m++){if(m)c.lineTo(poly[m][0],poly[m][1]);else c.moveTo(poly[m][0],poly[m][1]);}c.closePath();};
    add({x,y,life:dur,delay:d,z:o.z||39,must:true,ext:big*1.3,a:o.a===undefined?1:o.a,trace:'crack',
      draw(c,p,u){
        if(o.sy&&o.sy!==1)c.scale(1,o.sy);
        if(rm){sprite(c,key,w,ax,ay);return;}
        const k=Math.min(1,u/.75),open=EZ.in(clamp((u-.35)/.65,0,1))*part,b=c.globalAlpha;
        for(const q of W){c.save();c.translate(Math.cos(q.mid)*open,Math.sin(q.mid)*open);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}
        c.save();path(c,[[-w*ax,-h*ay],[w*(1-ax),-h*ay],[w*(1-ax),h*(1-ay)],[-w*ax,h*(1-ay)]]);c.clip();c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
        for(const A of cracks){let left=big*.75*EZ.out(k);c.beginPath();c.moveTo(A.pts[0][0],A.pts[0][1]);
          for(let m=1;m<A.pts.length&&left>0;m++){const x0=A.pts[m-1][0],y0=A.pts[m-1][1],x1=A.pts[m][0],y1=A.pts[m][1],L=Math.hypot(x1-x0,y1-y0),ff=Math.min(1,left/L);c.lineTo(x0+(x1-x0)*ff,y0+(y1-y0)*ff);left-=L;}
          c.globalAlpha=b*.45;c.strokeStyle=o.glint||'rgb(150,220,255)';c.lineWidth=2.6;c.stroke();c.globalAlpha=b*.95;c.strokeStyle='rgb(240,252,255)';c.lineWidth=.9;c.stroke();}
        c.restore();
        if(k>.05){c.globalCompositeOperation='lighter';c.globalAlpha=b*(1-u)*.9;c.translate(0,oy);sprite(c,'fx-flare',w*.5);}
      }});
    at(d+dur,()=>{
      if(!rm)for(const q of W){const v=R(70,140)*(o.v||1);
        add({x:x+q.c[0],y:y+q.c[1]*(o.sy||1),vx:Math.cos(q.mid)*v,vy:Math.sin(q.mid)*v-70,ay:520,drag:.5,vr:R(-7,7),floor:o.floor,bounce:.3,life:R(.55,.8),z:(o.z||39)+2,ext:big,trace:'wedge',
          a:[[0,1],[.6,1],[1,0]],s:[[0,1],[1,.75]],draw(c){c.save();if(o.sy&&o.sy!==1)c.scale(1,o.sy);c.translate(-q.c[0],-q.c[1]);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}});}
      if(o.onBreak)o.onBreak();
    });
    return d+dur;
  }
  function fizzle(x,y,key,w,o){
    o=o||{};
    if(o.splash)add({k:'splash-crown',x,y:y+8,w:26,ax0:.5,ay0:.9,life:.35,z:34,sy:[[0,.3],[1,1,'out']],a:[[0,1],[1,0]]});
    add({k:key,x,y,w,life:.6,z:33,sx:[[0,1],[.3,1.15],[1,1.3]],sy:[[0,1],[.3,.8],[1,.25]],rot:.4,a:[[0,1],[.5,.9],[1,0]],must:true});
    smoke(x,y+4,3,{tint:'grey',mix:.55,w0:12,w1:18,l0:.5,l1:.8,must:true});
    for(let k=0;k<4;k++)add({k:'fx-sparkle-gold',x:x+R(-6,6),y,w:6,vx:R(-20,20),vy:R(-30,0),ay:200,life:.7,delay:R(0,.2),z:34,tint:COL.grey,mix:.7,a:[[0,1],[1,0]],cos:true});
  }
  /* A side's Liquid Tide glowing as one particle (a flash, a pulse, or a light running up it toward the Crowd): D-213,
     2026-11-25, the park board's Hype is the classic tides and no bulb lights on a stage, so what lit a rail's bulbs
     lights the tide. Only the tide as it stands this frame (the owner, 2026-11-25, of the bulbs: they "always match that
     stage's hype. Not higher and not lower"): its body inside the border and a brighter surface; nothing past it. */
  function tideGlow(i,side,col,o){
    o=o||{};const st0=stageBox(i);if(!st0)return null;
    const life=o.life||.6,c0=colOf(col),fill='rgb('+c0[0]+','+c0[1]+','+c0[2]+')';
    return add({x:0,y:0,life,delay:o.delay,z:39,blend:'lighter',a:o.a||[[0,0],[.15,1],[.6,1],[1,0]],big:true,
      draw(c,p){
        const b=c.globalAlpha,st=stageBox(i)||st0,q=tideAt(i,side,null);if(!(q.frac>0))return;
        base(c);
        let a=1;
        if(o.pulse&&!rm)a*=.35+.65*Math.max(0,Math.sin(p.age*o.pulse*TAU));
        if(a<=.03)return;
        const h=q.half,inset=q.inset,r=22*inset/10,x0=st.x+inset,w=st.w-2*inset,end=side==='rival'?h.y+inset:h.y+h.h-inset,surf=q.y;
        const top=Math.min(end,surf),ht=Math.abs(surf-end);if(!(ht>.5))return;
        c.save();c.beginPath();
        if(c.roundRect)c.roundRect(x0,top,w,ht,side==='rival'?[r,r,0,0]:[0,0,r,r]);else c.rect(x0,top,w,ht);c.clip();
        c.fillStyle=fill;
        if(o.chase&&!rm){
          /* a band of light running from the tide's own end up to its surface (the canvas's chase, along the lit run) */
          const head=(p.age/life)*1.3-.15,band=Math.max(10,ht*.18),y=side==='rival'?end+head*ht:end-head*ht;
          c.globalAlpha=b*a*.55;c.fillRect(x0,side==='rival'?y-band:y,w,band);
        }else{c.globalAlpha=b*a*.24;c.fillRect(x0,top,w,ht);}
        c.restore();
        /* the surface, brighter */
        c.globalAlpha=b*a*.85;c.fillStyle=fill;c.fillRect(x0,surf-1.5,w,3);
      }});
  }
  function tidesFlash(col,dur,chase){for(const i of openStages())for(const side of ['rival','you'])tideGlow(i,side,col,{life:chase?dur*1.6:dur,chase});}

  /* ---------- the Tricks: the prop between the cast and its due instant (the park's own pictures: under Reduce Motion,
     and until the game's Trick engine is here, THE OLD THEME'S TRICKS below) ---------- */
  function parkCastTrick(c0){
    const i=c0.stageIdx,side=c0.owner,card=c0.cardId,left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.castT=T;
    return effect('cast:'+card,c0.key,()=>{
      const from=release(i,side);
      const prop=PROPS[card];
      if(prop){
        const to=castTarget(c0);
        const dur=clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),fly=Math.min(dur,Math.max(.2,left)),wait=Math.max(0,left-fly);
        c0.prop=throwProp(prop[0],from,to,{w:prop[1],trail:prop[2],wobble:prop[3],dur:fly,delay:wait,hover:1.6,spin:card==='freeze_pop'?14:card==='popcorn_blast'?1:5,
          track:c0.aimUid?()=>{const g=geoOf(c0.aimUid);return g?{x:g.cx,y:g.cy}:null;}:null});
        if(c0.prop)c0.prop.a=[[0,1],[.85,1],[1,0]];
      }else if(card==='spotlight_flick'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const st=stageBox(g.i),lft=st?g.cx>st.x+st.w/2:true,fx=st?(lft?st.x+4:st.x+st.w-4):g.cx,fy=g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx);
          c0.fix={fx,fy,ang,g};const aim=ang-(lft?-.6:-2.54);
          c0.prop=add({k:'prop-spotlight',x:fx,y:fy,w:24,life:Math.min(left,.3)+1.4,delay:Math.max(0,left-.3),z:38,sx:lft?1:-1,must:true,tick(p){const k=EZ.back(Math.min(1,p.age/.22));p.rot=aim+(lft?-1:1)*1.1*(1-k);},a:[[0,0],[.05,1],[.9,1],[1,0]]});}
      }else if(card==='startle_horn'){
        /* in the clearest spot of the caster's near end (the canvas's effects review fix: it had stood on an act and its
           level circle) */
        const h=halfOf(i,side),q=spotIn(i,side,34,26,{x:h.cx,y:side==='you'?h.y+h.h-24:h.y+24}),hx=q.x,hy=q.y;c0.fix={hx,hy};
        c0.prop=add({k:'prop-air-horn',x:hx,y:hy,w:30,life:Math.min(left,.5)+1.6,delay:Math.max(0,left-.5),z:40,rot:side==='you'?-PI/2+.2:PI/2-.2,must:true,s:[[0,0],[.08,1.15,'back'],[.14,1]],a:[[0,1],[.9,1],[1,0]]});
      }else if(card==='magnet_beam'){
        /* over the caster's side near the Crowd line, in its clearest spot, appearing out of a sparkle and dropping a
           little into place (the canvas's effects review fix: nothing drops in from outside its frame) */
        const h=halfOf(i,side),q=spotIn(i,side,30,30,{x:h.cx,y:side==='you'?h.y+34:h.y+h.h-34}),mx=q.x,my=q.y,dl=Math.max(0,left-.45);c0.fix={mx,my};
        glow(mx,my,40,'warm',{life:.3,peak:.6,delay:dl});sparkles(mx,my,6,{v0:30,v1:70,l0:.3,l1:.5,delay:dl});
        c0.prop=add({k:'prop-magnet',x:mx,y:my,w:28,life:Math.min(left,.45)+2,delay:dl,z:40,rot:PI,must:true,s:[[0,.25],[.08,1.12,'out'],[.13,1]],tick(p){p.y=my-14*(1-EZ.out(Math.min(1,p.age/.3)));},a:[[0,0],[.05,1],[.92,1],[1,0]]});
      }else if(card==='big_splash'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const ww=g.s*1.9;c0.fix={g,ww};
          /* the wave, its life ring and its splash stay inside the stage (the canvas's effects review fix: the wave had spilled
             over the marquee rail and the ring had ridden over the rival's score sign) */
          const st=stageBox(g.i),wx=st?clamp(g.cx,st.x+ww*.42+4,st.x+st.w-ww*.42-4):g.cx,ry=st?Math.max(st.y+14,g.feet-ww*.8):g.feet-ww*.8;
          c0.prop=add({k:'wave-crest',x:wx,y:g.feet+4,w:ww,ax0:.5,ay0:.92,delay:Math.max(0,left-.75),life:Math.min(left,.75)+1.6,z:38,must:true,
            tick(p){const k=Math.min(1,p.age/.75);p.sy=.05+.95*EZ.out(k);p.sx=.8+.2*k;},draw:inStage(g.i,(c,p)=>{c.scale(p.sx||1,p.sy||1);sprite(c,'wave-crest',ww,.5,.92);}),a:[[0,.9],[.3,1],[1,1]]});
          add({k:'prop-life-ring',x:g.cx+6,y:ry,w:16,life:.75,delay:Math.max(0,left-.75),z:39,draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16)),tick(p){const k=EZ.out(Math.min(1,p.age/.55));p.y=g.feet-(g.feet-ry)*k+Math.sin(p.age*12)*2;p.rot=Math.sin(p.age*8)*.3;},a:[[0,0],[.2,1]]});}
      }else if(card==='blizzard'){
        const h=halfOf(i,other(side)),vx=h.cx,vy=h.cy;c0.fix={vx,vy};
        c0.prop=add({k:'snow-vortex',x:vx,y:vy,w:90,life:Math.min(left,.6)+2.4,delay:Math.max(0,left-.6),z:36,blend:'lighter',vr:-7,must:true,tick(p){p.y=vy-160*(1-EZ.out(Math.min(1,p.age/.5)));},s:[[0,.3],[.2,1,'out'],[.85,1.1],[1,.6]],a:[[0,0],[.08,.95],[.8,.9],[1,0]]});
      }else if(card==='grand_parade'){
        /* inside the board from a puff to a puff (nothing enters through the board's edge: the canvas since v63) */
        const y=(G?G.h:H)-6,x0=26,x1=(G?G.w:W)-26;c0.fix={y};
        smoke(x0,y-8,4,{w0:14,w1:22,l0:.4,l1:.6});at(left+3-.05,()=>smoke(x1,y-8,4,{w0:14,w1:22,l0:.4,l1:.6}));
        c0.prop=add({k:'prop-parade-drum',x:x0,y,w:40,life:left+3,z:53,must:true,ext:60,big:true,tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y-Math.abs(Math.sin(p.age*9))*6;p.rot=Math.sin(p.age*9)*.08;}});
        for(let t=.2;t<left+3;t+=.3)at(t,()=>{if(!c0.prop||c0.prop.dead)return;add({k:'fx-ring',x:c0.prop.x,y:y-6,w:30,life:.3,z:52,blend:'lighter',tint:COL.gold,mix:.6,sy:.5,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});});
      }else if(card==='amp_up'){
        const q=spotIn(i,side,40,35);c0.fix={sx:q.x,sy:q.y+35*.4};
      }
      /* under Reduce Motion the prop stands where it lands until the Trick does (THE STILL RESULT; retire) */
      if(rm&&c0.prop&&!c0.prop.dead&&!c0.prop.hold)c0.prop.life=Math.max(c0.prop.life||.5,left+Math.min(0,c0.prop.age)+1.6);
      return left+.6;
    });
  }
  /* ---------- THE OLD THEME'S TRICKS ----------
     The owner, 2026-11-25 (a player: "I can't see the tricks at all"; canvas 61ofHekAMMi5Mg8aysuGYs): "For tricks, go
     with the old theme. A real spotlight on the stages, etc. Our tricks were nice in the old theme ... Just use the new
     reactions and states (frozen, startled, etc)", and "Let's go with 'A. The card pops out' for tricks everywhere and
     show its level on the card as well"; then (15:44 UTC) Amp Up's speaker at the stage's end, Blizzard inside the
     stage's rounded floor and the target ring at the performer's rest middle; built at 16:03 UTC.
     Each Trick is drawn by the game's own Trick engine (rivals-route-fx.js TrickFx, today's board's: o.trickFx hands it
     over once the effects module is here), over the park's geometry in the engine's units (a stage 118 wide): its aim,
     its impact and its after-pictures, and its card popping out with its level. The park keeps its reactions and
     states: the flinch and the cut stub, the ice block, the startled clip, the Encore, the moves and the Crowd Pop's
     number (with no star plaque behind it, as on the old theme). The engine draws no card tile of its own here (S.park).
     What the engine lays under the bodies (Amp Up's field and bars, the Water Balloon's and the Big Splash's puddles,
     the Encore's glow, the Magnet's trail) is drawn on a canvas of its own under the park's figures (pfx-u, laid just
     under pk-fig); what it draws over them is a status of this canvas (z 43.5). Each draws only inside the box of the
     stages its Trick touches and clears only that box the next frame (the Spotlight's dimming and the Grand Parade, which
     reach the whole board, clear it whole); the engine's picture of a Trick is built again only when what it reads
     moves (the board measured, a new pass, a hold or a field learnt), never on every frame; its lights are pictures made
     once (TrickFx glow). The engine decides at the cast: a Trick cast while the engine is missing or under Reduce Motion
     plays the park's own pictures to its end (parkCastTrick, parkResolveTrick), and under Reduce Motion the card stands
     still at the caster's end of the stage until the Trick lands. */
  const trickOf=typeof o.trickFx==='function'?o.trickFx:null,cardArtOf=typeof o.cardArt==='function'?o.cardArt:null,levelTextOf=typeof o.levelText==='function'?o.levelText:null;
  /* the Tricks whose engine draws under the bodies (rivals-route-fx.js: their draw answers 'under') */
  const CT=new Map(),CT_UNDER=new Set(['water_balloon','big_splash','shove','encore_flowers','amp_up','magnet_beam']),CARDIMG=new Map();
  /* how far past the stages it touches a Trick may draw, in the engine's units (its dial, its prop's flight, its sparks;
     the splashes' droplets and the snowball's chunks bounce furthest: measured on the harness's board at most 135, 135
     and 115 units past their stage, 2026-11-25) */
  const CT_MARGIN=48,CT_REACH=Object.freeze({water_balloon:150,big_splash:150,snowball_toss:130});
  let CTE=null,cteAskT=-1e9,mSeq=0,ctFrame=[];
  function ctEngine(){
    if(CTE)return CTE;if(!trickOf||T-cteAskT<1)return null;cteAskT=T;
    let e=null;try{e=trickOf();}catch(_){e=null;}
    if(e&&typeof e.build==='function'&&typeof e.has==='function'&&e.TI>e.TA){CTE=e;
      /* (THE EFFECTS ON THE GPU SURFACE: the engine's pictures are made through the Surface from here on) */
      if(GPU_CANVAS&&typeof e.canvases==='function')try{e.canvases(GPU_CANVAS);}catch(_){}
      for(const k of TRICKS)ctCard(k);}
    return CTE;
  }
  const classicOn=()=>!rm&&!!ctEngine();
  /* each Trick card's picture, fetched as soon as the engine is here (the card pops out with it) */
  function ctCard(card){
    if(CARDIMG.has(card))return CARDIMG.get(card);let im=null;
    try{const url=cardArtOf&&cardArtOf(card),Img=win.Image||globalThis.Image;if(url&&typeof Img==='function'){im=new Img();im.decoding='async';pictureSource(im,url);}}catch(_){im=null;}
    CARDIMG.set(card,im);return im;
  }
  const ctSc=()=>{const b=stageBox(0)||stageBox(1)||stageBox(2);return b&&b.w>0?b.w/118:1;};
  /* Where a Trick aims at a performer: its middle at rest in its own tile (the park view's restOf), never the box of the
     frame it is dancing (owner, 15:44 UTC: "Aim target should not move with the performance! Always show the target
     circle in the middle of the performer"); a tile that draws no figure, its middle. A place taken before a move keeps
     the rest it had then (ctGeo).
     It rides the performer (THE AIM RIDES THE PERFORMER, rivals-route-park.js restOf; owner, 2026-12-08: "aim targets
     need to move and resize with the performer in real time"): its rest where the board draws it this frame, held small
     where it stood while a neighbour bows, then sliding and growing to its new tile, never that tile before it gets
     there. A body read where it stood after the board has seated it on another stage (stoodAt: the snapshot of its move
     came first) is given the last rest read of it on that stage, within the last two seconds (restSeen), so the glove
     still strikes the middle of the performer and not of its picture's box. */
  const restSeen=new Map();
  function ctRest(g){
    if(!g)return null;if(g.rest)return g.rest;
    const uid=String(g.uid),q=pv('restOf',uid);
    if(q&&q.s>0&&(q.stage==null||q.stage===g.i)){const r={cx:q.cx,cy:q.cy,s:q.s};restSeen.delete(uid);restSeen.set(uid,{i:g.i,r,t:T});if(restSeen.size>96)restSeen.delete(restSeen.keys().next().value);return r;}
    const w=restSeen.get(uid);if(w&&w.i===g.i&&T-w.t<2)return w.r;
    const e=pv('tileNow',uid)||G&&G.by&&G.by[uid];if(e&&e.stage===g.i)return {cx:e.x+e.w/2,cy:e.y+e.h/2,s:Math.min(e.w,e.h)*.8};
    return {cx:g.cx,cy:g.cy,s:g.s};
  }
  const ctGeo=g=>g?Object.assign({},g,{rest:ctRest(g)}):null;
  /* Where a target's rings stand (2026-12-03; owner, of a rival Trick's reticle on the Balloon Vendor: "Wrong target
     positioning"): on the performer itself, where the Trick's own dial stands (ctRest: its feet's line and the middle of
     its rig's height), never the middle of its picture's box, which a prop held out to one side widens (the vendor's
     balloons carried his reticle half his width to the right, over the stage's rail). Sized by the performer too (the
     smaller of its box and its rig's height), and the ring under its feet kept inside its stage. */
  function aimOn(g){
    const q=ctRest(g),s=Math.max(8,Math.min(g.s,q&&q.s>0?q.s:g.s)),st=stageBox(g.i);
    let x=q?q.cx:g.cx,ring=s*1.25;
    if(st){ring=Math.min(ring,Math.max(8,st.w-16));x=clamp(x,st.x+8+ring/2,st.x+st.w-8-ring/2);}
    return {x,y:q?q.cy:g.cy,s,ring};
  }
  /* how long a Freeze or a Startle the Trick dealt holds, and how long its field stands, once the board says (as the
     engine's scene on today's board reads them) */
  function ctHold(inst){
    if(inst.hold>0||inst.hitT==null)return;
    const f=inst.id==='startle_horn'?'startledUntil':(inst.id==='snowball_toss'||inst.id==='freeze_pop'||inst.id==='blizzard')?'frozenUntil':'';if(!f)return;
    let h=0;for(const u of (inst.aimUid?[inst.aimUid]:[...(inst.victims||[])])){const r=acts.get(String(u));if(r&&r[f]>lastClock)h=Math.max(h,(r[f]-lastClock)/1000);}
    if(h>0)inst.hold=h+(T-inst.hitT);
  }
  /* A Freeze holds a body, and the body can leave while it is held: the Show Time clock keeps running under a Freeze
     (the spec's Freeze row), so a body with less Show Time left than the hold bows out frozen, and the engine takes it
     off the board and never thaws it. The picture must not go on holding the place it stood (owner, 2026-11-03: "After 3
     sec the card disappears but the freeze animation continues. Then the ice explodes when there's no card in the
     lane"): the moment the last body the Trick took is off the board is kept (on the effects' clock), and the scene
     hands it to the effect as seconds after the impact (bodiesGone), which ends its hold there (TrickFx). A body already
     gone at the impact still has the impact drawn where it stood, and nothing after it. (Today's board kept this in
     Match.trickFxBodiesGone until D-217 retired it; the park board had handed the effect none.) */
  function ctBodiesGone(inst){
    if(inst.bodiesGoneT!=null||inst.hitT==null)return;
    const bodies=inst.aimUid?[String(inst.aimUid)]:[...(inst.victims||[])].map(String);
    if(!bodies.length||bodies.some(u=>acts.has(u)))return;
    inst.bodiesGoneT=Math.max(T,inst.hitT);
  }
  function ctZone(inst){
    if(inst.id!=='amp_up'&&inst.id!=='stink_cloud')return;if(inst.zone>0||inst.hitT==null)return;
    const z=(lastM&&lastM.zones||[]).find(z=>z.stageIdx===inst.stage&&z.owner===inst.caster&&z.cardId===inst.id);
    if(z){inst.zone=Math.max(.5,(Number(z.until)-lastClock)/1000+(T-inst.hitT));if(z.ampRate>0)inst.rateText='+'+(Math.round(z.ampRate*10)/10)+'/s';if(z.cutRate>0)inst.tickText='\u2212'+(z.cutRate/1000)+'s';}
  }
  /* A stage's Hype box on the Crowd line and, in a rookie's first games, the who-is-ahead chip under it (rivals.css
     .pk-hype and .st-chip; the chip's room counts whether it shows or not, as the board keeps it), in board px: {top,
     foot}. The props a Trick stands by the line (the popcorn bucket, the horn, the magnet) keep clear of it (the
     engine's byLine): on 2026-11-30's live matches the bucket and its dial stood on the meter's numbers. Measured once a
     board measure, and again when a chip comes or goes (a box not made yet is looked for again). */
  const ctHubs=new Map();
  function ctHub(i){
    const box=root.querySelector?root.querySelector('#st'+i+'-box'):null;if(!box)return null;
    const chip=box.querySelector(':scope > .st-chip'),key=gVer+'|'+!!chip,was=ctHubs.get(i);
    if(was&&was.key===key)return was.r;
    let r=null;const hb=rectIn(box.querySelector('.pk-hype'));
    if(hb){r={top:hb.y,foot:hb.y+hb.h};const c=chip&&rectIn(chip);if(c){r.top=Math.min(r.top,c.y);r.foot=Math.max(r.foot,c.y+c.h);}}
    if(r)ctHubs.set(i,{key,r});return r;
  }
  /* What the engine sees of the park board (TrickFx's scene), in its units. A stage's corner (r) is the stage's own, its
     floor's 22 px and the 10 px the floor stands in from its box at the stage's scale, as the park view clips a whole
     stage (clipStage): the Grand Parade's gold ring round each open stage had corners of 22 on the stage's box and stood
     out past its rim at every corner (THE STAGE'S FLOOR, EDGE TO EDGE, 2026-12-09). */
  function ctScene(inst){
    const sc=ctSc(),D=v=>v/sc,open=new Set(openStages());
    const st=[0,1,2].map(i=>{const b=stageBox(i);if(!b)return null;const hr=halfOf(i,'rival'),hy=halfOf(i,'you'),Hh=h=>({x:D(h.x),y:D(h.y),w:D(h.w),h:D(h.h)}),hub=ctHub(i),fl=floorOf(i);
      return {x:D(b.x),y:D(b.y),w:D(b.w),h:D(b.h),mid:D(hr.y+hr.h),r:D(fl?fl.r+Math.max(0,fl.x-b.x):22),open:open.has(i),half:{rival:Hh(hr),you:Hh(hy)},hub:hub?{top:D(hub.top),foot:D(hub.foot)}:null,
        pill:{you:{x:D(b.x+b.w/2)-8,y:D(hy.y),w:16,h:14},rival:{x:D(b.x+b.w/2)-8,y:D(hr.y+hr.h)-14,w:16,h:14}}};});
    const tileOf=g=>{if(!g)return null;const q=ctRest(g);return {uid:String(g.uid),uids:[String(g.uid)],side:g.side,stage:g.i,cx:D(q.cx),cy:D(q.cy),size:D(Math.min(q.s*.9,46)),tile:null,url:''};};
    const tiles=[];for(const r of acts.values()){const e=tileOf(geoOf(r.uid));if(e)tiles.push(e);}
    const by={};for(const e of tiles)by[e.uid]=e;
    const cas=inst.caster,vic=inst.id==='encore_flowers'||inst.id==='amp_up'?cas:other(cas),set=inst.victims;
    const lv=inst.level||0;let lt='';if(lv>0){try{lt=levelTextOf?String(levelTextOf(lv)||''):'';}catch(_){lt='';}}
    const S={park:true,caster:cas,victims:vic,dir:vic==='rival'?-1:1,col:cas==='you'?'#7CC8FF':'#FF9DB8',stage:inst.stage,st,W:D(W),H:D(H),
      hold:inst.hold||0,zone:inst.zone||0,rateText:inst.rateText||'',tickText:inst.tickText||'',aim:null,from:null,dest:null,bodiesGone:inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):null,
      level:lv,levelText:lt,cardImg:ctCard(inst.id)};
    /* (the engine's 'mid' pass, where this board has the canvas for it: THE SPEAKER UNDER THE MARKS, ctMid) */
    if(inst.id==='amp_up'&&midCtx())S.midLayer=true;
    S.victimActs=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s)&&(!set||a.uids.some(u=>set.has(u))));
    S.liveVictims=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s));
    S.casterActs=s=>tiles.filter(a=>a.side===cas&&(s==null||a.stage===s));
    S.halfRect=(i,side)=>{const s=st[i];return s?s.half[side]:{x:0,y:0,w:0,h:0};};
    /* a half the engine paints (Blizzard's whiteout, Amp Up's field) stays inside the stage's rounded floor (owner,
       15:44 UTC: "Fix border corner radius for Blizzard") and fills it up to the rail (THE STAGE'S FLOOR, EDGE TO EDGE,
       2026-12-09): it is clipped to the floor of its half and laid over that floor (floorRect, the half's floor, where
       the engine's halfRect is the half's whole box, the rail's band included), Blizzard's drift on that floor's foot;
       what plays over a whole stage (clipBox: a Startle Horn's blast) is clipped to the stage's whole floor */
    const floorClip=(c,i)=>{if(floorPath(c,i,D))c.clip();};
    S.floorFoot=i=>{const k=floorOf(i),s0=st[i];if(!k)return s0?s0.y+s0.h:0;return D(k.y+k.h);};
    S.floorRect=(i,side)=>{const f=floorOf(i,side);return f?{x:D(f.x),y:D(f.y),w:D(f.w),h:D(f.h)}:S.halfRect(i,side);};
    S.clipHalf=(c,i,side)=>{floorClip(c,i);const h=S.halfRect(i,side);c.beginPath();c.rect(h.x,h.y,h.w,h.h);c.clip();};
    S.clipBox=(c,i)=>{const s=st[i];if(!s)return;if(floorPath(c,i,D)){c.clip();return;}CTE.rr(c,s.x,s.y,s.w,s.h,s.r);c.clip();};
    S.launch=(i,o)=>{const s=st[i]||st.find(Boolean);return s?[s.x+s.w/2+(o||0),cas==='you'?s.y+s.h-40:s.y+40]:[0,0];};
    S.art=()=>null;
    const spot=(i,size)=>{const s=st[i];if(!s)return null;const h=s.half[vic];return {uid:'',uids:[],side:vic,stage:i,cx:h.x+h.w/2,cy:h.y+h.h/2,size:size||30,tile:null};};
    const m=lastM||{};
    /* Shove and Magnet Beam point where the engine will send the body, read as today's board reads them
       (Match.trickFxScene), and fly it from where it stood at the cast or the aim */
    if(inst.id==='shove'){
      if(inst.hitT!=null){S.from=tileOf(inst.from)||by[inst.aimUid]||null;S.aim=inst.toStage!=null?spot(inst.toStage,S.from&&S.from.size):(by[inst.aimUid]||S.from);S.dest=S.aim;
        /* a body its own Cut knocked out is still punched towards the stage the aim pointed at, and flies nowhere (S.ko):
           its exit launches it that way (knockedOut, exit; the glove had swung round to punch across its stage) */
        if(inst.toStage==null&&inst.koTo!=null&&S.aim&&inst.koTo!==S.aim.stage){S.dest=spot(inst.koTo,S.aim.size)||S.aim;S.ko=true;}}
      else{S.aim=by[inst.aimUid]||inst.lastAim||null;
        /* a Huge body is never moved: the glove aims across its stage, as it will punch (Match.trickFxScene) */
        if(S.aim){const act=(m.acts||[]).find(a=>String(a.uid)===String(inst.aimUid)),here=act?act.stageIdx:S.aim.stage;if(act)inst.huge=!!act.huge;
          const to=inst.huge?null:shoveTo(here,act?act.owner:vic);
          S.dest=to!=null?spot(to,S.aim.size)||S.aim:S.aim;inst.sendTo=to;}}
    }else if(inst.id==='magnet_beam'){
      if(inst.hitT!=null){S.from=tileOf(inst.from);S.aim=S.from;S.dest=spot(inst.stage,S.from&&S.from.size);}
      else{const num=u=>Number(u)||0;
        const pick=(m.acts||[]).filter(a=>a.owner===vic&&a.stageIdx!==inst.stage&&open.has(a.stageIdx)&&!a.huge&&!a.dying&&a.type==='performer')
          .sort((a,b)=>(Number(b.rankRate)||0)-(Number(a.rankRate)||0)||(Number(b.showMs)||0)-(Number(a.showMs)||0)||num(a.uid)-num(b.uid))[0];
        S.aim=pick?by[String(pick.uid)]||null:null;if(S.aim)S.dest=spot(inst.stage,S.aim.size)||S.aim;
        if(pick){const g=geoOf(pick.uid);if(g&&g.i!==inst.stage)inst.aimGeo=ctGeo(g);}}
    }else if(inst.aimUid)S.aim=by[inst.aimUid]||inst.lastAim||null;
    if(S.aim&&inst.aimUid&&by[inst.aimUid])inst.lastAim=by[inst.aimUid];
    return S;
  }
  /* the box (board px) a Trick draws in: the stages it touches and its reach round them; null for the whole board */
  function ctRect(inst,S){
    if(inst.id==='spotlight_flick'||inst.id==='grand_parade')return null;
    const set=new Set([inst.stage]);for(const q of [S&&S.aim,S&&S.from,S&&S.dest])if(q&&q.stage!=null)set.add(q.stage);if(inst.toStage!=null)set.add(inst.toStage);
    let r=null;for(const i of set){const b=stageBox(i);if(!b)continue;r=r?[Math.min(r[0],b.x),Math.min(r[1],b.y),Math.max(r[2],b.x+b.w),Math.max(r[3],b.y+b.h)]:[b.x,b.y,b.x+b.w,b.y+b.h];}
    const m=(CT_REACH[inst.id]||CT_MARGIN)*ctSc();
    return r?[r[0]-m,r[1]-m,r[2]+m,r[3]+m]:null;
  }
  /* Where the bodies on their way to new tiles stand this frame (THE AIM RIDES THE PERFORMER): each one's rest
     (ctRest) to the pixel, read once a frame and only while a Trick plays; empty while none slides. A body waiting for
     its slide under a hold reads the same rest every frame, so only a slide itself builds a Trick's picture again, a
     frame at a time (its 0.42 s), and once more where it lands. */
  let ctSlideFrame=-1,ctSlideSig='';
  function ctSlides(){
    if(ctSlideFrame===frames)return ctSlideSig;ctSlideFrame=frames;
    let s='';
    for(const r of acts.values()){const uid=String(r.uid);if(!pv('sliding',uid))continue;const g=geoOf(uid),q=g&&ctRest(g);if(q)s+=uid+':'+Math.round(q.cx)+','+Math.round(q.cy)+','+Math.round(q.s)+';';}
    return ctSlideSig=s;
  }
  /* the engine's picture of a Trick, built again only when what it reads has moved: the board measured, a new pass, a
     hold or a field learnt, and a body sliding to its new tile (ctSlides: the aim, the dial and the glove ride it) */
  function ctBuild(inst){
    ctHold(inst);ctZone(inst);ctBodiesGone(inst);
    const sig=(inst.hitT==null?'a':'h')+'|'+gVer+'|'+mSeq+'|'+(inst.hold||0)+'|'+(inst.zone||0)+'|'+(inst.toStage==null?'':inst.toStage)+'|'+(inst.bodiesGoneT==null?'':'g')+'|'+ctSlides();
    if(inst.sig===sig)return inst.F;
    inst.sig=sig;let F=null,S=null;
    try{S=ctScene(inst);F=CTE.build(inst.id,S);}catch(error){report(error);F=null;}
    /* (where its dial and its glove stand, in board px, for the suites: the body it strikes, else the one it aims at) */
    {const q=S&&(S.from||S.aim),sc=ctSc();inst.aimAt=q?{uid:q.uid||null,x:q.cx*sc,y:q.cy*sc,s:q.size*sc}:null;}
    /* (which way the glove punches, for the suites: 1 rightwards, -1 leftwards, 0 across its stage) */
    if(inst.id==='shove'&&S&&S.dest){const o=S.from||S.aim;inst.punch=o?(Math.hypot(S.dest.cx-o.cx,S.dest.cy-o.cy)>4?Math.sign(S.dest.cx-o.cx)||1:0):null;inst.ko=!!S.ko;}
    inst.F=F||null;inst.rect=F?ctRect(inst,S):null;inst.urect=F?ctUnderRect(inst):null;
    return inst.F;
  }
  /* the box of what a Trick lays under the bodies: Amp Up's field is its caster's half of the stage (the engine clips it
     there, S.clipHalf) and is painted on every frame of the zone's life, so only that half is cleared and drawn
     (2026-11-25, the speed check on the test Xiaomi: the stage and its reach, about 1.1 million device pixels, had been
     cleared and painted on every frame); any other Trick its whole box */
  function ctUnderRect(inst){
    if(inst.id==='amp_up'){const h=halfOf(inst.stage,inst.caster);if(h&&h.w>0&&h.h>0)return [h.x-1,h.y-1,h.x+h.w+1,h.y+h.h+1];}
    return inst.rect;
  }
  /* the Tricks the engine draws this frame, each at its time t (TA the card arriving, TI the landing) */
  function ctLive(){
    if(!CT.size)return [];
    if(!CTE||rm){CT.clear();return [];}
    const out=[];
    for(const inst of [...CT.values()]){
      const c0=inst.c0;
      if(inst.hitT==null&&c0&&!c0.pendingNow&&c0.goneT!==undefined&&T-c0.goneT>.7){CT.delete(inst.key);continue;}
      /* (a Trick that touches only shut stages ends there: THE CURTAIN OVER ITS STAGE) */
      if(ctShut(inst)){CT.delete(inst.key);stats.curtained++;continue;}
      const t=inst.hitT==null?Math.min(CTE.TI-1e-4,Math.max(CTE.TA,CTE.TI-Math.max(0,inst.landT-T))):CTE.TI+(T-inst.hitT);
      const F=ctBuild(inst);
      if(!F){if(inst.hitT!=null&&T-inst.hitT>4)CT.delete(inst.key);continue;}
      if(t>F.dur){CT.delete(inst.key);continue;}
      /* (its park look from the landing on, where the board has them: THE TRICK LOOKS) */
      if(inst.look===undefined)inst.look=tlOn()&&!!TLK[inst.id];
      inst.t=t;out.push(inst);
    }
    return out;
  }
  function ctPaint(c,inst,layer){
    const F=inst.F;if(!F||!F.draw)return;
    /* (past its landing a Trick with a park look draws nothing here: THE TRICK LOOKS. Its numbers are the document's
       chips; Amp Up's floating rate is not drawn, as on the park board no side shows a Hype per second (D-212) and the
       effects print no text (D-209, D-213)) */
    if(inst.look&&inst.t>=CTE.TI)return;
    c.save();
    const r=layer==='under'&&inst.urect!==undefined?inst.urect:inst.rect;if(r){c.beginPath();c.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);c.clip();}
    const sc=ctSc();c.scale(sc,sc);
    try{F.draw(c,inst.t,layer);}catch(error){report(error);}
    c.restore();
  }
  /* the cast: the engine's aim and the card from the moment it is seen to its due instant */
  function ctCast(c0){
    const left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.classic=true;c0.castT=T;c0.landT=T+left;
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)c0.fromGeo=ctGeo(g);}
    CT.set(c0.key,{key:c0.key,id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,landT:c0.landT,hitT:null,c0});
    return effect('cast:'+c0.cardId,c0.key,()=>left+.6);
  }
  function castTrick(c0){return classicOn()?ctCast(c0):parkCastTrick(c0);}
  function resolveTrick(card,side,i,G0,c0){
    if(rm){const was=snap;snap=true;try{return parkResolveTrick(card,side,i,G0,c0);}finally{snap=was;}}
    return (c0?c0.classic&&!rm&&!!CTE:classicOn())?ctResolve(card,side,i,G0,c0):parkResolveTrick(card,side,i,G0,c0);
  }
  /* a cast's prop at its resolution: gone (the hit takes its place), or under Reduce Motion faded out over a quarter of
     a second (THE STILL RESULT) */
  function retire(p){if(!p||p.dead)return;if(rm&&p.age>=0&&p.uFix!==undefined)p.life=Math.min(p.life,p.age+.25);else kill(p);}
  /* A Trick's body where it stands as the Trick lands (stoodAt), its rest with it (ctGeo); the place read earlier (was:
     at its cast, or the Magnet's aim) where the body is not read on the stage it stood on then, or not at all */
  function standsAt(uid,was){
    const g=uid==null?null:stoodAt(uid);
    return g&&(!was||g.i===was.i)?ctGeo(g):was||ctGeo(g);
  }
  /* the landing: the engine's impact and after-picture from now (its victims, its moved body, its field) */
  function ctLand(card,side,i,c0,cutsOf,moved,encored){
    let inst=c0?CT.get(c0.key):null;
    if(!inst){inst={key:'r:'+card+':'+side+':'+T.toFixed(3),id:card,caster:side,stage:i,aimUid:c0&&c0.aimUid||null,level:c0&&c0.level||0,landT:T,c0:null};CT.set(inst.key,inst);}
    inst.hitT=T;inst.sig='';
    const vic=card==='encore_flowers'||card==='amp_up'?side:other(side);
    inst.victims=new Set(cutsOf.map(e=>String(e.uid)).concat(encored.map(e=>String(e.uid))));
    const unit=['spotlight_flick','water_balloon','shove','snowball_toss','freeze_pop','encore_flowers','big_splash'].includes(card);
    if(unit&&!inst.aimUid&&inst.victims.size)inst.aimUid=[...inst.victims][0];
    if(!unit&&card!=='magnet_beam'&&!inst.victims.size){const parade=card==='grand_parade';for(const r of acts.values())if(r.side===vic&&(parade||r.stageIdx===i))inst.victims.add(String(r.uid));}
    /* where the glove strikes and the beam takes: the body where it stands as it lands (stoodAt: where the board draws it,
       held small beside a neighbour's bow or on its way to its new tile; THE AIM RIDES THE PERFORMER, owner, 2026-12-08:
       the glove had struck where it stood at the cast, in the tile its half would give it, and punched empty space); the
       place read at the cast or the aim only where the body is no longer read on that stage */
    if(card==='shove'){const mv=moved.find(e=>String(e.uid)===String(inst.aimUid));inst.from=standsAt(inst.aimUid,c0&&c0.fromGeo);if(mv)inst.toStage=Number(mv.stageIdx);}
    if(card==='magnet_beam'){const mv=moved[0];if(mv){inst.aimUid=String(mv.uid);inst.from=standsAt(mv.uid,inst.aimGeo&&String(inst.aimGeo.uid)===String(mv.uid)?inst.aimGeo:null);inst.toStage=Number(mv.stageIdx);}}
    /* a field cast again on its stage replaces the one standing there */
    if(card==='amp_up'||card==='stink_cloud')for(const [k,q] of CT)if(q!==inst&&q.id===card&&q.stage===i&&q.caster===side&&q.hitT!=null)CT.delete(k);
    return inst;
  }
  /* The park's reactions and states for a Trick the engine draws: the flinch and the cut stub, the freeze and the startle
     (the match's own states, timed to the engine's picture), the Encore, the moves, and the Crowd Pop's number alone */
  function ctResolve(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const ci=ctLand(card,side,i,c0,cutsOf,moved,encored);
    if(c0)c0.done=true;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0,plaque:false});};
    const hx=halfOf(i,vSide),st=stageBox(i),sc=ctSc();
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{delay:.04}));payoff(g.cx,g.cy+22,.3);return 2.4;}
      case 'water_balloon':{const g=target;if(!g)break;
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.2);return 2.6;}
      case 'startle_horn':{
        const mid=st?(st.mid||st.y+st.h/2):H/2,mx=st?st.x+st.w/2:W/2,my=mid+(vSide==='rival'?18:-18)*sc;
        const dl=g=>Math.max(0,(Math.hypot(g.cx-mx,g.cy-my)-12*sc)/(480*sc));
        for(const e of G0.filter(e=>e.type==='act_startled')){const r=acts.get(String(e.uid)),g=r&&geoOf(r.uid);if(g)r.startleDelay=dl(g);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:dl(v.g)+.05}));payoff(hx.cx,hx.cy,.2);return 2.8;}
      case 'shove':{const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid)),huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        /* (it flies from where it stands as the glove strikes, as the glove strikes it there: ctLand's from) */
        const fg=ci.from&&String(ci.from.uid)===String(g.uid)?ci.from:g;
        /* its own Cut knocked it out: punched towards the stage the aim pointed at, and launched that way (knockedOut) */
        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge;
        if(ko){const k=knockedOut(g,ci);ci.koTo=k.to;ci.way=k.w;}else ci.way=punchWay(g,mv?Number(mv.stageIdx):null);
        /* the body it moves tears its Cut's ticket where the glove strikes it and flinches nowhere: its figure is the one
           the Move flies (a flinch drew a second figure where it stood, and its ticket, read off where it stood, tore
           there 0.66 s later, over the act that had slid into its place); so does a body it knocks out, whose figure its
           exit launches (a flinch stood a second figure there as it flew), a Huge one punched across its stage included */
        victims.forEach(v=>{if((mv||died)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(fg.cx,fg.head-6,fg.side,{delay:.04});}else cut(v.g,v.amount,{delay:.04});});
        if(mv)move(fg,mv.stageIdx,g.side,{delay:.04,dur:.58});
        else if(huge&&!died)at(.04,()=>{drawn(g,'flinch');add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});});
        payoff(g.cx,g.cy+26,.3);return 2.6;}
      case 'snowball_toss':case 'freeze_pop':{const g=target;if(!g)break;flagFreeze(card==='freeze_pop');victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.3);return 2.4;}
      case 'popcorn_blast':{const up=vSide==='rival';victims.forEach((v,n)=>cut(v.g,v.amount,{delay:(up?.3:.55)+n*.03}));payoff(hx.cx,hx.cy,.35);return 3.2;}
      case 'encore_flowers':{const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;hop(g,4);encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});payoff(g.cx,g.head-8,.3);return 2.4;}
      case 'amp_up':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp'),life=z?Math.max(1,(z.until-lastClock)/1000):6;
        const yours=performers(i,side);for(let t=.5;t<Math.min(life,24);t+=1)at(t,()=>{if(!zones.size)return;yours.forEach(q=>hop(q,2,0,260));});
        const h=halfOf(i,side);payoff(h.cx,h.cy,.2);return life+.8;}
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);return Math.min(life,16)+.4;}
      case 'magnet_beam':{
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(g){const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});if(mv){const fg=ci&&ci.from&&String(ci.from.uid)===String(mv.uid)?ci.from:g;move(fg,mv.stageIdx,g.side,{arc:20,dur:.42,spin:0});}}
        const h=halfOf(i,side);payoff(h.cx,h.cy,.5);return 3.2;}
      case 'big_splash':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{big:true,delay:.2}));payoff(g.cx,g.cy+30,.3);return 2.6;}
      case 'blizzard':{
        const delays={};for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=.25+Math.max(0,g.cx-hx.x)/(400*sc);}
        flagFreeze(false,delays);victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||.25)+.05}));payoff(hx.cx,hx.cy+40,.4);return 3.6;}
      case 'grand_parade':{
        /* each stage's stubs and stars are a moment of their own, each with the whole per-effect budget, so the last
           stage gets its full share (one budget for the three left the third stage short) */
        const order=openStages().slice().sort((a,b)=>a-b);
        order.forEach((k,n)=>at(.2+n*.25,()=>effect('trick:grand_parade:'+k,'parade:'+k+':'+T.toFixed(3),()=>{
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q)cut(q,e.amount,{delay:m*.05});});
          const n2=popAt(k),s=stageBox(k);if(n2>0&&s)stars(k,side,s.x+s.w/2,(s.mid||s.y+s.h/2)+(side==='you'?40:-40),n2,{delay:.1});return 2;})));
        return order.length*.25+2.4;}
    }
    const g=target||(victims[0]&&victims[0].g);
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }
  /* ---- THE TRICK LOOKS (owner, 14 Dec 2026 07:55 UTC, thread "Redesign trick effects for the park": "Our tricks' visual
     cues and effects were designed when we had the old theme (card board instead of park theme and using canvas rendering
     engine). Let's rethink them all now that we have the park theme and the new rendering engine ... Our graphics should
     be exceptional and eye catching. Something that players are not used to seeing in games and captivates them ...").
     On a board whose GPU Surface has them on (GpuSurface.trickOn: the build's TRICK_LOOKS, the lab's and the suites'
     __PARK_TRICK_LOOKS__; never under Reduce Motion, which keeps today's still result, D-162), a Trick plays today's
     engine up to its landing (its card popping out with its level, its aim and its prop on the way: the cues players
     know) and its park look from the landing on, drawn by the stage itself (rivals-route-gpu.js, THE TRICK LOOKS): each
     frame this module tells the Surface a list, in the board's CSS px, of fields (light, rings, water, fog, frost, beams,
     arcs, a dance floor ...: a formula at the pixel, no picture) and of bursts of particles (each written once, moved by
     the GPU: drops, kernels that bounce on the floor and the glass, petals, confetti, fireworks ...), and draws the
     performers it acts on again (the park view's drawFigure) on look canvases (pfx-l-<look>, laid just over pk-fig; the
     reflection's just under it), which the stage draws through the look's own program: ice, snow, water, gold light,
     a camera flash, a stink's shimmer, a crackle, a reflection, each on the performer's own outline and pose. The park's
     reactions (the flinch, the cut ticket, the freeze, the startle, the Encore, the moves), the numbers and the Crowd Pop
     stay as they are. Today's engine draws every Trick where the looks are off, on today's canvases and under Reduce
     Motion. Times: u, seconds since the landing (negative before it); end, the same Trick's end on today's engine. */
  let tlOk=null,tlLast=false,TLQ=[],TLF=[],tlCarryAt=-1;
  /* THE LOOK RIDES A CARRIED BODY: a body the effects carry this frame (figDraw: a hop, a flinch, a flight) is drawn by
     them and not by the board, so its look is drawn where they draw it (their drawing's transform, moved from the
     effects canvas's own box to the whole grid), never at its tile; a body they carry through a clip of its own
     (clipped) has none */
  const TL_CARRY=new Map();
  function tlCarried(c,uid,O,clipped){
    if(!tlOk&&!abilities.length)return;
    if(tlCarryAt!==frames){TL_CARRY.clear();tlCarryAt=frames;}
    let m=null;try{m=c.getTransform();}catch(_){m=null;}
    TL_CARRY.set(String(uid),clipped||!m?null:{m:[m.a,m.b,m.c,m.d,m.e+BX,m.f+BY],O:{x:O.x,y:O.y,scale:O.scale,rot:0,alpha:O.alpha,k:O.k,act:O.act}});
  }
  const TLL=new Map();
  const tlOn=()=>{if(tlOk===null)tlOk=!!surf&&surf.trickOn===true&&typeof surf.trickLooks==='function'&&onScene('under');return tlOk&&!rm;};
  /* (the look canvases' own colour: the gold's light, the ice's cracks in its first number, written at each frame) */
  const TL_TINT=Object.freeze({gold:[1,.8,.38],ghost:[.6,.8,1],ice:[0,1,0],frost:[0,1,0]});
  const rampU=(u,a,b)=>clamp((u-a)/((b-a)||1e-6),0,1);
  const envU=(u,a,b,c,d)=>rampU(u,a,b)*(1-rampU(u,c,d));
  const c01=c=>colOf(c).map(v=>v/255);
  const WATER=[.62,.86,1],ICE=[.78,.94,1],GOLD=[1,.82,.4],VIOLET=[.72,.5,1],CYAN=[.45,.9,1],PINK=[1,.42,.85],WARM=[1,.93,.78];
  function tlSeed(inst){if(inst.tlSeed==null){let h=0;const s=String(inst.key);for(let k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))|0;inst.tlSeed=((h>>>0)%997)/997;}return inst.tlSeed;}
  /* the list's pieces: a field ({k:'q'}), a burst of particles ({k:'b'}, started once by its id), a performer drawn again
     on a look canvas */
  const tq=o=>{o.k='q';TLQ.push(o);};
  const tb=(inst,name,p,x,y,o,extra)=>{TLQ.push(Object.assign({k:'b',id:inst.key+'|'+name,p,x,y,o:o||null},extra||null));};
  const tf=(look,uid,a,extra)=>{if(uid!=null&&a>.004)TLF.push(Object.assign({look,uid:String(uid),a:Math.min(1,a)},extra||null));};
  const tGlow=(x,y,rx,ry,c,a,o)=>{if(a>.003)tq(Object.assign({x,y,w:rx,h:ry,m:'glow',c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tRing=(x,y,r,w,c,a,chroma,o)=>{if(!(a>.003))return;const R=r+w*3+2;tq(Object.assign({x,y,w:R,h:R,m:'ring',p:[r/R,w/R,chroma?1:0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tShock=(x,y,r,w,a,o)=>{if(!(a>.003))return;const R=r+w*2+2;tq(Object.assign({x,y,w:R,h:R,m:'shock',p:[r/R,w/R,a,0],c:[1,1,1,1],b:'add'},o||null));};
  /* a field laid over a box {x, y, w, h, r} (board px); a box that is part of a stage's floor (ft, fb: the floor's top and
     bottom) is round only at the floor's own ends, its cut at the Crowd line square (owner, 14 Dec 2026 10:50 UTC: "in
     the middle of the stage, it should have no corner radius, only top and bottom") */
  const tClip=b=>b&&b.ft!=null?[Math.max(0,b.y-b.ft),Math.max(0,b.fb-(b.y+b.h))]:null;
  const tBox=(b,m,p,c,o)=>{if(b&&b.w>0&&b.h>0)tq(Object.assign({x:b.x+b.w/2,y:b.y+b.h/2,w:b.w/2,h:b.h/2,m,p,c,cl:tClip(b)},o||null));};
  /* a beam from (x0, y0) (its narrow end) to (x1, y1), r wide there */
  const tBeam=(x0,y0,x1,y1,r,top,a,dust,c,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:r,h:L/2,rot:Math.atan2(-dx,dy),m:'beam',p:[top,a,dust,0],c:[c[0],c[1],c[2],1],b:'add'},o||null));};
  /* a streak along (x0, y0) -> (x1, y1) */
  const tStreak=(x0,y0,x1,y1,h,c,a,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(4,L/2+h),h,rot:Math.atan2(dy,dx),m:'streak',p:[2.4,1.2/Math.max(1,L/40),0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tWalls=i=>{const f=floorOf(i)||stageBox(i);return f?[f.x+3,f.x+f.w-3]:null;};
  const tHalf=(i,side)=>{const f=floorOf(i,side),k=floorOf(i);if(f&&k)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(k.r||0,k.w/2,k.h/2)),ft:k.y,fb:k.y+k.h};
    const h=halfOf(i,side),st=stageBox(i);return st?{x:h.x,y:h.y,w:h.w,h:h.h,r:12,ft:st.y,fb:st.y+st.h}:{x:h.x,y:h.y,w:h.w,h:h.h,r:12};};
  const tStage=i=>{const f=floorOf(i);if(f)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(f.r||0,f.w/2,f.h/2))};const s=stageBox(i);return s?{x:s.x,y:s.y,w:s.w,h:s.h,r:16}:null;};
  /* the body a Trick strikes, where it stands */
  const tTarget=inst=>{const g=inst.aimUid!=null?geoOf(inst.aimUid):null;return g||inst.from||null;};
  const tFeetX=g=>g.fx!=null?g.fx:g.cx;
  /* the victims a Trick took that stand on stage i (all of its stage's on the victims' side where it named none) */
  function tVictims(inst,i,side){
    const out=[];
    for(const r of acts.values()){if(r.stageIdx!==i||r.side!==side||r.type==='attraction')continue;if(inst.victims&&inst.victims.size&&!inst.victims.has(String(r.uid)))continue;const g=geoOf(r.uid);if(g)out.push(g);}
    return out;
  }
  /* the body a move carries this frame (move: its flying particle), where it is drawn */
  function tFlying(uid){
    for(const p of parts)if(!p.dead&&p.flying&&p.draw&&p.draw._uid===String(uid)&&p.age>=0)return p;
    return null;
  }
  const TLK={
    /* WATER BALLOON: it bursts on the head in a crown of drops that fall and bounce on the stage's floor, the body
       soaked (water running down it, its sheen), dripping, and standing in a rippling puddle that mirrors it */
    water_balloon(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),feet=g.feet,hx=g.cx,hy=g.head+g.s*.12,s=g.s,sd=tlSeed(inst);
      tb(inst,'crown','drops',hx,hy,{floor:feet+2,walls,rest:[.25,.35]});
      tb(inst,'spray','drops',hx,hy,{n:[18,24],speed:[60,170],size:[1.1,2],floor:feet+2,walls});
      tb(inst,'mist','mist',hx,hy,{n:[4,6],radius:s*.2,size:[5,9],alpha:.22});
      for(let n=0;n<4;n++)tb(inst,'drip'+n,'drops',hx+(n%2?-1:1)*s*(.16+.05*n),g.cy+s*.1,{n:[3,4],angle:PI/2,spread:.3,speed:[10,40],gravity:[520,620],size:[1.2,1.9],life:[.35,.5],floor:feet+2,walls},{delay:.55+n*.45});
      const k=rampU(u,0,.45);
      tRing(hx,hy,s*.18+s*1.05*EZ.out(k),3.2*(1-k)+.8,WATER,.85*(1-rampU(u,.12,.45)),true);
      tGlow(hx,hy,s*.9,s*.9,WATER,.24*(1-rampU(u,0,.3)));
      const pd=envU(u,.06,.3,end-1.2,end-.2);
      tq({x:tFeetX(g),y:feet+1,w:s*.78,h:s*.2,m:'puddle',p:[pd,0,0,0],c:[.42,.72,1,1],t:u,s:sd,under:true});
      tf('wet',g.uid,envU(u,0,.12,end-1.1,end-.2));
      tf('reflect',g.uid,.6*pd,{flip:feet,reach:s*.32,wide:s*.66});
    },
    /* BIG SPLASH: a wave floods the struck half of the tube, light from its water dancing on the floor, bubbles rising,
       the bodies in it soaked; it drains away */
    big_splash(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const i=g.i,hf=tHalf(i,g.side),walls=tWalls(i),s=g.s,sd=tlSeed(inst),hx=g.cx,hy=g.head+s*.1;
      tb(inst,'crown','drops',hx,hy,{n:[64,76],speed:[140,380],size:[1.8,3.4],floor:g.feet+2,walls,rest:[.22,.32]});
      tb(inst,'crown2','drops',hx,hy,{n:[30,40],speed:[60,170],spread:Math.PI,floor:g.feet+2,walls},{delay:.06});
      tb(inst,'mist','mist',hx,hy,{n:[8,10],radius:s*.35,size:[8,14],alpha:.3});
      const k=rampU(u,0,.5);
      tRing(hx,hy,s*.25+s*1.6*EZ.out(k),4*(1-k)+1,WATER,.9*(1-rampU(u,.15,.5)),true);
      tGlow(hx,hy,s*1.4,s*1.4,WATER,.32*(1-rampU(u,0,.35)));
      const lvl=.66*EZ.out(rampU(u,.05,.45))*(1-EZ.io(rampU(u,end-1.25,end-.25)));
      if(lvl>.004){
        tBox(hf,'water',[lvl,hf.r,6.5*(1-rampU(u,0,1.7))+1.4,.95],[1,1,1,1],{t:u,s:sd});
        const wh=hf.h*lvl;tBox(Object.assign({},hf,{y:hf.y+hf.h-wh,h:wh}),'caustic',[.6,hf.r,42,0],[.7,.95,1,1],{b:'add',under:true,t:u,s:sd});
        for(let n=0;n<5;n++)tb(inst,'bub'+n,'bubbles',hf.x+hf.w*(.2+.15*n),hf.y+hf.h-6,{box:[hf.w*.12,4],n:[4,6]},{delay:.35+n*.3});
      }
      for(const v of tVictims(inst,i,g.side))tf('wet',v.uid,(String(v.uid)===String(g.uid)?1:.7)*envU(u,.05,.25,end-.9,end-.15));
    },
    /* SNOWBALL TOSS: it bursts in a puff of snow, the body frosted over from where it struck and the floor frosted round
       its feet; at the thaw the snow flakes off */
    snowball_toss(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,th=inst.hold>0?inst.hold:Math.max(.6,end-.9),hx=g.cx,hy=g.cy-s*.18,sd=tlSeed(inst);
      tb(inst,'burst','snow',hx,hy,{floor:g.feet+2,walls,rest:[.18,.28]});
      tb(inst,'powder','powder',hx,hy,{radius:s*.18,alpha:.4});
      tb(inst,'sparkle','sparkles',hx,hy,{n:[10,14],colors:[0xffffff,0xd8f0ff]});
      const k=rampU(u,0,.4);
      tRing(hx,hy,s*.2+s*.9*EZ.out(k),3*(1-k)+.8,ICE,.8*(1-rampU(u,.1,.4)),false);
      tGlow(hx,hy,s*.8,s*.8,ICE,.28*(1-rampU(u,0,.3)));
      tq({x:tFeetX(g),y:g.feet+1,w:s*.72,h:s*.2,m:'frostfloor',p:[EZ.out(rampU(u,0,.45)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tf('snow',g.uid,EZ.out(rampU(u,0,.3))*(1-rampU(u,th,th+.35)));
      if(u>=th){tb(inst,'flakeoff','snow',g.cx,g.cy-s*.1,{n:[16,20],speed:[30,110],spread:1.3,size:[1.6,2.8],floor:g.feet+2,walls,box:[s*.5,s*.6]});
        tb(inst,'thawpuff','powder',g.cx,g.cy,{n:[6,8],radius:s*.2,alpha:.4});}
    },
    /* FREEZE POP: frost races out across the floor from its feet, the body sealed in clear ice (frost climbing it, a
       glint sweeping across, a cold block round it breathing vapour); before the thaw it cracks, then it shatters */
    freeze_pop(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,sd=tlSeed(inst),gone=inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):Infinity;
      const th=Math.min(gone,inst.hold>0?inst.hold:Math.max(.6,end-.9)),cx=g.cx,cy=g.feet-s*.5;
      tq({x:tFeetX(g),y:g.feet+1,w:s*1.3,h:s*.38,m:'frostfloor',p:[EZ.out(rampU(u,0,.35)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tb(inst,'powder','powder',cx,g.feet-s*.15,{n:[8,10],radius:s*.3,alpha:.35});
      tb(inst,'glints','sparkles',cx,cy,{n:[12,16],radius:s*.4,colors:[0xffffff,0xcff1ff]});
      tb(inst,'strike','shards',cx,cy,{n:[12,16],speed:[180,380],floor:g.feet+2,walls,rest:[.15,.25]});
      tRing(cx,cy,s*.3+s*1.1*EZ.out(rampU(u,0,.4)),5*(1-rampU(u,0,.4))+1.2,ICE,(1-rampU(u,.15,.45)),true);
      tRing(cx,cy,s*.2+s*.7*EZ.out(rampU(u,.06,.4)),3*(1-rampU(u,.06,.4))+.8,[1,1,1],.8*(1-rampU(u,.15,.4)),false);
      tGlow(cx,cy,s*1.1,s*1.1,[.85,.95,1],.55*(1-rampU(u,0,.3)));
      const on=EZ.out(rampU(u,0,.45))*(1-rampU(u,th,th+.12)),blk=rampU(u,.12,.5)*(1-rampU(u,th,th+.08));
      tf('ice',g.uid,on,{crack:rampU(u,th-.75,th-.05)});
      if(blk>.004){
        const bw=s*.44,bh=s*.58;
        tq({x:cx,y:cy,w:bw,h:bh,m:'frostglass',p:[.34,8,1-blk,0],c:[1,1,1,1],s:sd});
        tq({x:cx,y:cy,w:bw+9,h:bh+9,q:[bw,bh,0,0],m:'neon',p:[.5*blk*(.85+.15*Math.sin(u*3)),8,3.5,0],c:[ICE[0],ICE[1],ICE[2],1],b:'add'});
      }
      {const n=Math.floor((u-.5)/1.4);if(n>=0&&.5+n*1.4<th-.4)tb(inst,'vapour'+n,'steam',cx+(n%2?-1:1)*s*.18,cy-s*.5,{n:[4,6],colors:[0xeaf8ff],alpha:.28});}
      if(u>=th&&gone>=th){
        tb(inst,'shatter','shards',cx,cy,{box:[s*.7,s*.95],floor:g.feet+2,walls,rest:[.2,.3]});
        tb(inst,'shatter2','sparkles',cx,cy,{n:[16,20],radius:s*.4,speed:[60,200]});
        tb(inst,'thawpuff','powder',cx,cy,{n:[8,10],radius:s*.3,alpha:.45});
        const k=rampU(u,th,th+.4);tRing(cx,cy,s*.35+s*1.2*EZ.out(k),3*(1-k)+.8,[1,1,1],.9*(1-k),true);tGlow(cx,cy,s*1.1,s*1.1,ICE,.5*(1-k));
      }
    },
    /* BLIZZARD: the stage's glass frosts over from its edges, a storm fills the struck half (driven snow, a white
       squall that thins to a haze), each body there frosting over as the storm reaches it, frost round its feet */
    blizzard(inst,u,end){
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),fl=tStage(i),walls=tWalls(i),sd=tlSeed(inst),sc=ctSc();
      if(!fl||u<-.3)return;
      const th=inst.hold>0?inst.hold:Math.max(1,end-.9);
      tBox(fl,'frostglass',[.42*EZ.out(rampU(u,-.3,.9)),fl.r,rampU(u,th,th+.8),0],[1,1,1,1],{s:sd});
      if(u<0)return;
      const storm=.72*envU(u,0,.3,1.7,3.2)+.2*envU(u,.3,1,th-.3,th+.6);
      tBox(hf,'fog',[storm,hf.r,EZ.out(rampU(u,0,.5)),0],[.96,.99,1,1],{q:[.6,.72,.88,0],t:u*1.6+sd*10,s:sd});
      {const n=Math.floor(u/.3);if(n<9)tb(inst,'snow'+n,'flakes',hf.x+hf.w/2,hf.y+8,{n:[14,18],box:[hf.w,10],angle:PI/2-.55,spread:.3,speed:[70,170],life:[.9,1.4],walls});}
      tGlow(hf.x+hf.w/2,hf.y+hf.h/2,hf.w*.8,hf.h*.6,ICE,.3*(1-rampU(u,0,.5)));
      for(const v of tVictims(inst,i,vs)){
        const d=.25+Math.max(0,v.cx-hf.x)/(400*sc);
        tf('snow',v.uid,EZ.out(rampU(u,d,d+.4))*(1-rampU(u,th,th+.4)));
        tq({x:tFeetX(v),y:v.feet+1,w:v.s*.7,h:v.s*.2,m:'frostfloor',p:[EZ.out(rampU(u,d,d+.4)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd+v.cx*.01,under:true});
      }
    },
    /* SPOTLIGHT FLICK: the board dims while a spotlight from off frame swings onto the body (its pool on the floor),
       then a camera flash whites it out, a lens streak across the stage, sparks */
    spotlight_flick(inst,u,end){
      const g=tTarget(inst);if(!g)return;
      const st=stageBox(g.i),s=g.s;if(!st)return;
      const pre=EZ.io(rampU(inst.t,CTE.TA+.15,CTE.TI-.05)),dim=.5*pre*(1-rampU(u,.25,1));
      if(dim>.004)tq({x:FL+W/2,y:FT+H/2,w:W/2,h:H/2,m:'dim',p:[g.cx-(FL+W/2),g.cy-(FT+H/2),s*.62,s*.55],c:[0,0,.03,dim]});
      const lx=st.x+st.w*.5+(g.i-1)*st.w*.6,ly=FT-60,ba=pre*(1-rampU(u,.7,1.5));
      tBeam(lx,ly,g.cx,g.feet+s*.12,s*.7,.1,.5*ba,.4,WARM);
      tGlow(tFeetX(g),g.feet+1,s*.62,s*.16,WARM,.55*ba,{under:true});
      if(u<0)return;
      tf('flash',g.uid,1-EZ.out(rampU(u,0,.5)));
      const k=1-rampU(u,0,.5);
      tq({x:g.cx,y:g.cy,w:Math.max(90,st.w*1.5),h:10,m:'streak',p:[3,2,0,0],c:[.86,.95,1,1.1*k],b:'add'});
      tq({x:g.cx,y:g.cy,w:s*.9,h:6,rot:PI/2,m:'streak',p:[3,2.4,0,0],c:[.86,.95,1,.8*k],b:'add'});
      tGlow(g.cx,g.cy,s*2.2,s*2.2,[1,1,1],.85*(1-rampU(u,0,.28)));
      tGlow(FL+W/2,FT+H/2,W/2,H/2,[1,1,1],.22*(1-rampU(u,0,.16)),{p:[.4,0,0,0]});
      tb(inst,'burst','burst',g.cx,g.cy,{n:[34,42]});
      tb(inst,'sparkles','sparkles',g.cx,g.cy,{n:[14,18],radius:s*.4,colors:[0xffffff,0xfff1c4]},{delay:.12});
    },
    /* STARTLE HORN: shockwaves with a split of colour at their edge ring out across the stage, speed lines, the glass
       shivers in its frame, a star pops over each startled head, notes fly */
    startle_horn(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),st=stageBox(i),fl=tStage(i),sc=ctSc();if(!st||!fl)return;
      const mx=st.x+st.w/2,my=(st.mid||st.y+st.h/2)+(vs==='rival'?18:-18)*sc,sd=tlSeed(inst);
      for(let n=0;n<3;n++){const uu=u-n*.13;if(uu<0||uu>.8)continue;const k=uu/.8;tShock(mx,my,st.w*1.35*EZ.out(k),11*(1-k)+2,1-k);}
      tq({x:mx,y:my,w:st.w*.95,h:st.w*.95,m:'speed',p:[.22,.85*(1-rampU(u,0,.4)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tGlow(mx,my,st.w*.7,st.w*.7,[1,.85,.55],.5*(1-rampU(u,0,.4)));
      const sh=Math.abs(Math.sin(u*48))*(1-rampU(u,0,.9));
      if(sh>.01)tq({x:fl.x+fl.w/2+Math.sin(u*71)*1.6*(1-rampU(u,0,.9)),y:fl.y+fl.h/2,w:fl.w/2+10,h:fl.h/2+10,q:[fl.w/2,fl.h/2,0,0],m:'neon',p:[.9*sh,fl.r,5,0],c:[1,.92,.7,1],b:'add'});
      tb(inst,'notes','notes',mx,my,{n:[8,10],spread:1.2,speed:[60,120]});
      for(const v of tVictims(inst,i,vs)){
        const d=Math.max(0,(Math.hypot(v.cx-mx,v.cy-my)-12*sc)/(480*sc)),pop=envU(u-d,0,.08,.32,.55);
        if(pop>.01)tq({x:v.cx+v.s*.18,y:v.head-v.s*.1,w:v.s*.26*EZ.back(rampU(u-d,0,.12)),h:v.s*.26*EZ.back(rampU(u-d,0,.12)),m:'star',p:[4,pop,0,0],c:[1,.95,.55,1],b:'add',s:.3});
      }
    },
    /* SHOVE: a comic impact (a burst star, speed lines, dust), then a streak of speed behind the body all the way to the
       next stage, and a shockwave and dust where it lands */
    shove(inst,u,end){
      if(u<0)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const s=g0.s,sd=tlSeed(inst),pop=EZ.back(rampU(u,0,.12)),fa=1-rampU(u,.22,.4),col=c01(inst.caster==='you'?'you':'rival');
      if(fa>.01){
        tq({x:g0.cx,y:g0.cy,w:s*.78*pop,h:s*.78*pop,m:'star',p:[9,fa,0,0],c:[1,.86,.3,1],s:sd});
        tq({x:g0.cx,y:g0.cy,w:s*.48*pop,h:s*.48*pop,m:'star',p:[9,fa,0,0],c:[1,1,.92,1],s:sd});
      }
      tq({x:g0.cx,y:g0.cy,w:s*1.3,h:s*1.3,m:'speed',p:[.3,.9*(1-rampU(u,0,.35)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tb(inst,'sparks','sparks',g0.cx,g0.cy,{n:[22,28],colors:[0xfff1b0,0xffffff,0xffd34d]});
      tb(inst,'dust','dust',g0.cx,g0.feet,{n:[10,12]});
      /* the flight: where the move draws the body, frame by frame */
      const p=tFlying(inst.aimUid);
      const H0=inst.tlHist||(inst.tlHist=[]);
      if(p){H0.push([p.x,p.y-s*.45,u]);if(H0.length>40)H0.shift();inst.tlFly=true;}
      else if(inst.tlFly&&inst.tlLand==null&&H0.length){inst.tlLand=u;}
      if(H0.length>1&&(p||u-(H0[H0.length-1][2])<.2)){
        const fade=p?1:1-rampU(u-H0[H0.length-1][2],0,.2);
        for(let n=H0.length-1;n>0&&H0[H0.length-1][2]-H0[n-1][2]<.16;n--){const a=H0[n],b=H0[n-1],k=(H0[H0.length-1][2]-b[2])/.16;tStreak(b[0],b[1],a[0],a[1],s*.22*(1-k*.6),col,.7*(1-k)*fade);tStreak(b[0],b[1],a[0],a[1],s*.08,[1,1,1],.6*(1-k)*fade);}
      }
      if(inst.tlLand!=null&&H0.length){const L=H0[H0.length-1],k=rampU(u-inst.tlLand,0,.5);tShock(L[0],L[1]+s*.45,s*.2+s*1.1*EZ.out(k),6*(1-k)+1,.8*(1-k));
        tb(inst,'land','dust',L[0],L[1]+s*.45,{n:[12,14],spread:1.4});}
    },
    /* ENCORE FLOWERS: petals spiral up round the performer and shower down, tumbling in the light, while a shaft of gold
       light falls on it, its body lit gold and pooled in light at its feet */
    encore_flowers(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const s=g.s,a=EZ.out(rampU(u,0,.25))*(1-rampU(u,end-.9,end-.15));
      tf('gold',g.uid,a);
      tBeam(g.cx,g.head-s*.75,g.cx,g.feet+s*.06,s*.6,.32,.55*a,.55,GOLD);
      tGlow(tFeetX(g),g.feet+1,s*.6,s*.16,GOLD,.6*a,{under:true});
      for(let n=0;n<7;n++){const th=n*1.15,y=g.feet-s*.1-n*s*.12;tb(inst,'spiral'+n,'petals',g.cx+Math.cos(th)*s*.45,y,{n:[5,7],angle:-PI/2+Math.cos(th)*.6,spread:.5,speed:[50,120],life:[1.2,1.8]},{delay:n*.1});}
      tb(inst,'shower','petals',g.cx,g.head-s*.4,{n:[26,32],spread:Math.PI,speed:[40,140],gravity:[70,120]},{delay:.6});
      tb(inst,'gold','sparkles',g.cx,g.cy,{n:[16,20],radius:s*.45,colors:[0xffe9a8,0xffd34d,0xffffff]},{delay:.1});
      tRing(g.cx,g.cy,s*.3+s*.9*EZ.out(rampU(u,0,.5)),2.5*(1-rampU(u,0,.5))+.6,GOLD,.7*(1-rampU(u,.1,.5)),false);
    },
    /* POPCORN BLAST: kernels burst out in pops of butter light and steam, fly up the half and rain down, bouncing on the
       floor and off the glass, and settle there before they go */
    popcorn_blast(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i);
      const x0=hf.x+hf.w/2,y0=hf.y+hf.h-10,floor=hf.y+hf.h-4;
      for(let n=0;n<3;n++){const d=n*.13;if(u<d)continue;
        tb(inst,'pop'+n,'kernels',x0+(n-1)*hf.w*.18,y0,{n:[16,20],speed:[380,640],spread:.9,life:[2,2.6],floor,walls,box:[hf.w*.3,6]});
        tb(inst,'steam'+n,'steam',x0+(n-1)*hf.w*.18,y0,{n:[4,5]});
        const k=rampU(u-d,0,.35);tGlow(x0+(n-1)*hf.w*.18,y0-8,hf.w*.45,hf.w*.4,[1,.85,.45],.55*(1-k));
        tRing(x0+(n-1)*hf.w*.18,y0-8,6+hf.w*.4*EZ.out(k),2.5*(1-k)+.6,[1,.9,.55],.7*(1-k),false);}
      tb(inst,'butter','sparks',x0,y0,{n:[18,22],colors:[0xfff0a0,0xffd34d,0xffffff],angle:-PI/2,spread:.9});
    },
    /* AMP UP: the caster's half turns into a dance floor lit to the beat, its glass edge pulsing neon in turn colours,
       an equaliser at its end, notes rising from its acts; its rate shown once over them as today */
    amp_up(inst,u,end){
      if(u<0)return;
      const i=inst.stage,cs=inst.caster,hf=tHalf(i,cs),st=stageBox(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.6),sd=tlSeed(inst);
      const live=rampU(u,0,.35)*(1-rampU(u,Z,Z+.6));if(live<=.003||!st)return;
      const BEAT=.5,ph=(u%BEAT)/BEAT,beat=Math.exp(-ph*6),nb=Math.floor(u/BEAT),col=nb%2?PINK:CYAN;
      tBox(hf,'tiles',[ph,.62*live,Math.max(8,hf.w/8),hf.r],[.4,.75,1,1],{q:[1/BEAT,cs==='you'?1:0,0,0],b:'add',under:true,t:u,s:sd});
      tq({x:hf.x+hf.w/2,y:hf.y+hf.h/2,w:hf.w/2+10,h:hf.h/2+10,q:[hf.w/2,hf.h/2,0,0],m:'neon',p:[(.3+.7*beat)*live,hf.r,4.5,0],c:[col[0],col[1],col[2],1],b:'add',cl:tClip(hf)});
      const ey=cs==='you'?hf.y+hf.h-12:hf.y+12;
      tq({x:hf.x+hf.w/2,y:ey,w:hf.w/2-8,h:10,rot:cs==='you'?0:PI,m:'bars',p:[8,(.35+.65*beat)*live,.85*live,2],c:[1,.35,.8,1],q:[1,.85,.35,0],t:u,s:sd,b:'add'});
      const k=rampU(u,0,.6);tRing(st.x+st.w/2,ey,10+hf.w*1.2*EZ.out(k),8*(1-k)+1,[1,.83,.45],1-k,true);
      const nn=Math.floor((u-.15)/(BEAT*2));
      if(nn>=0&&u<Z)for(const a of performers(i,cs))tb(inst,'note'+a.uid+':'+nn,'notes',a.cx,a.head,{n:[1,2],colors:[0xfff1c8,0xffd46e,0xffb3e6]});
      for(const a of performers(i,cs))tGlow(a.cx,a.feet,a.s*.5,a.s*.13,col,.45*beat*live,{under:true});
    },
    /* STINK CLOUD: a churning green fog rises to fill the struck half, the bodies in it shimmering green, flies
       circling, puffs of stink welling up */
    stink_cloud(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.1),sd=tlSeed(inst);
      const live=rampU(u,0,.6)*(1-rampU(u,Z-.5,Z+.1));if(live<=.003)return;
      /* (thick as it rises, then thinning to a haze the bodies read through for the rest of the zone) */
      tBox(hf,'fog',[live*(.34+.42*(1-rampU(u,1.4,2.8))),hf.r,.05+.95*EZ.out(rampU(u,0,1.3)),0],[.74,.96,.38,1],{q:[.44,.7,.2,0],t:u+sd*10,s:sd});
      /* (the landing: a burst of stink clouds out of the struck half's middle, a green flash) */
      tb(inst,'blast','steam',hf.x+hf.w/2,hf.y+hf.h*.55,{n:[12,16],colors:[0x9be05a,0xc8f27a,0x7cc443],alpha:.55,size:[16,30],speed:[50,150],spread:1.6,box:[hf.w*.3,hf.h*.2],walls});
      tGlow(hf.x+hf.w/2,hf.y+hf.h*.55,hf.w*.75,hf.h*.5,[.62,.95,.3],.5*(1-rampU(u,0,.55)));
      tb(inst,'flies','flies',hf.x+hf.w/2,hf.y+hf.h*.45,{box:[hf.w*.6,hf.h*.5],walls});
      {const n=Math.floor(u-.4);if(n>=0&&u<Z-.5)tb(inst,'puff'+n,'steam',hf.x+hf.w*(.25+.5*((n*.37+sd)%1)),hf.y+hf.h-14,{n:[3,4],colors:[0x9be05a,0xc8f27a],alpha:.4,size:[6,11]});}
      for(const v of tVictims(inst,i,vs))tf('haze',v.uid,.75*live);
    },
    /* MAGNET BEAM: lightning bridges the two stages and lights both, the body dragged along it crackling, field lines
       round the magnet's end, sparks at both */
    magnet_beam(inst,u,end){
      if(u<-.25)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const side=g0.side,hb=halfOf(inst.stage,side),A={x:g0.cx,y:g0.cy},B={x:hb.cx,y:hb.cy},sd=tlSeed(inst);
      const p=u>=0?tFlying(inst.aimUid):null;if(p)A.x=p.x,A.y=p.y-g0.s*.45;
      const a=envU(u,-.25,0,.5,.9),fl=.75+.25*Math.sin(u*90)*Math.sin(u*37);
      if(a>.004){
        const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,rot=Math.atan2(dy,dx);
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:30,rot,m:'arc',p:[13,1.6,22,a*fl],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u,s:sd});
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:24,rot,m:'arc',p:[8,1,31,.8*a*fl],c:[CYAN[0],CYAN[1],CYAN[2],1],b:'add',t:u,s:sd+.5});
        tGlow(A.x,A.y,34,34,VIOLET,.7*a*fl);tGlow(B.x,B.y,40,40,CYAN,.6*a*fl);
        for(const k of new Set([g0.i,inst.stage])){const b=tStage(k);if(b)tGlow(b.x+b.w/2,b.y+b.h/2,b.w*.9,b.h*.45,VIOLET,.16*a*fl,{p:[1.6,0,0,0]});}
        const hs=stageBox(inst.stage);if(hs)tq({x:B.x,y:B.y,w:hs.w*.5,h:hs.w*.5,m:'fieldlines',p:[.75*a,0,0,0],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u});
      }
      if(u>=0){tb(inst,'sparksA','sparks',g0.cx,g0.cy,{n:[20,26],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});}
      if(u>=.46){tb(inst,'sparksB','sparks',B.x,B.y,{n:[18,22],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});const k=rampU(u,.46,.9);tShock(B.x,B.y,g0.s*.2+g0.s*1.2*EZ.out(k),5*(1-k)+1,.7*(1-k));}
      if(u>=.5)tf('jolt',inst.aimUid,.85*(1-rampU(u,.6,1.4)));
    },
    /* GRAND PARADE: a rocket climbs over each open stage in turn and bursts into a firework that lights the stage and the
       bodies under it; confetti blasts up the struck half and tumbles down */
    grand_parade(inst,u,end){
      const vs=other(inst.caster),order=openStages().slice().sort((a,b)=>a-b),cols=[[1,.84,.4],[1,.45,.8],[.45,.85,1]],fws=[0xffd34d,0xff6fb5,0x6fd6ff];
      order.forEach((k,n)=>{
        const st=stageBox(k);if(!st)return;
        const hv=tHalf(k,vs),d=.2+n*.25,P={x:hv.x+hv.w/2,y:hv.y+hv.h*(vs==='rival'?.36:.42)},c=cols[n%3];
        if(u>=d-.58)tb(inst,'rocket'+k,'rockets',P.x,P.y+224,{speed:[560,560],gravity:[400,400],drag:[.45,.45],life:[.58,.58],spread:0});
        if(u<d)return;
        const uu=u-d,kk=rampU(uu,0,.7);
        tb(inst,'fw'+k,'firework',P.x,P.y,{colors:[fws[n%3],0xffffff]});
        tb(inst,'fw2'+k,'sparkles',P.x,P.y,{n:[10,14],radius:st.w*.3,colors:[fws[n%3],0xffffff]},{delay:.25});
        tGlow(P.x,P.y,st.w*1.5,st.w*1.5,c,.55*(1-rampU(uu,0,.6)));
        tRing(P.x,P.y,10+st.w*.75*EZ.out(kk),3*(1-kk)+.8,c,.8*(1-kk),true);
        tb(inst,'confetti'+k,'confetti',hv.x+hv.w/2,hv.y+hv.h-6,{n:[34,42],box:[hv.w*.6,6],walls:tWalls(k)},{delay:.05});
        for(const v of tVictims(inst,k,vs))tf('flash',v.uid,.55*(1-rampU(uu,0,.4)));
      });
    }
  };
  /* Amp Up's rate over its acts, once, as today's engine shows it (the numbers stay) */
  /* a look canvas (pfx-l-<look>): the board's whole grid, a layer of the scene the stage draws through the look */
  function tlLayer(look){
    let L=TLL.get(look);if(L)return L;
    const el=doc.createElement('canvas');el.className='pfx-l pfx-l-'+look;el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
    const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
    if(fig&&fig.parentNode===board)board.insertBefore(el,look==='reflect'?fig:fig.nextSibling);else board.appendChild(el);
    const attrs={layer:'pfx-l-'+look,keep:true,look,lookColor:(TL_TINT[look]||[0,0,0]).slice()};
    if(look==='flight')attrs.look=null;
    let c=null;try{c=surf.context(el,attrs);}catch(_){c=null;}
    L={el,c,attrs,lit:false,box:''};TLL.set(look,L);return L;
  }
  function tlFigures(){
    const by=new Map();
    /* (a frozen body, as the board draws it: its act held, the cool of the ice over it (the look 'frost' for snow)) */
    for(const f of TLF){const r=acts.get(String(f.uid));f.frozen=!!r&&r.frozenUntil>lastClock;const k=f.look==='snow'&&f.frozen?'frost':f.look;
      let l=by.get(k);if(!l)by.set(k,l=[]);l.push(f);}
    for(const [look,L] of TLL)if(!by.has(look)&&L.lit){try{L.c.setTransform(1,0,0,1,0,0);L.c.clearRect(0,0,L.el.width,L.el.height);}catch(_){}L.lit=false;L.el.style.visibility='hidden';}
    for(const [look,list] of by){
      const L=tlLayer(look),c=L&&L.c;if(!c)continue;
      if(L.el.width!==FW||L.el.height!==FH){L.el.width=FW;L.el.height=FH;}
      const css=FL+','+FT+','+W+','+H;if(L.box!==css){L.box=css;L.el.style.left=FL+'px';L.el.style.top=FT+'px';L.el.style.width=W+'px';L.el.style.height=H+'px';}
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,FW,FH);
      if(look==='portrait')L.attrs.lookColor[0]=list[0].age;
      if(look==='ice')L.attrs.lookColor[0]=list.reduce((m,f)=>Math.max(m,f.crack||0),0);
      let drew=false;
      for(const f of list){
        const g=geoOf(f.uid);if(!g)continue;
        const x=g.fx!=null?g.fx:g.cx,y=g.fy!=null?g.fy:g.feet;
        if(tlCarryAt===frames&&TL_CARRY.has(f.uid)){
          const cr=TL_CARRY.get(f.uid);if(!cr||f.flip!=null)continue;
          c.save();c.setTransform(cr.m[0],cr.m[1],cr.m[2],cr.m[3],cr.m[4],cr.m[5]);
          const O=Object.assign({},cr.O,{alpha:clamp(f.a*(cr.O.alpha==null?1:cr.O.alpha),0,1)});
          if(look==='flight')O.bounds=[];
          let ok=false;try{ok=pv('drawFigure',c,f.uid,O)===true;}catch(error){report(error);}
          if(ok&&O.bounds)drewAt(cr.body,O.bounds,O.drawnK);
          c.restore();drew=ok||drew;stats.tlCarried=(stats.tlCarried||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;continue;
        }
        c.save();
        if(f.flip!=null){
          const ft=f.flip,sq=.55;c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(x-f.wide,ft,f.wide*2,f.reach);c.clip();
          c.setTransform(DPR,0,0,-sq*DPR,OX*DPR,(OY+ft*(1+sq))*DPR);
        }else c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);
        let ok=false;try{ok=pv('drawFigure',c,f.uid,f.frozen?{x,y,alpha:clamp(f.a,0,1),act:true}:{x,y,alpha:clamp(f.a,0,1)})===true;}catch(error){report(error);}
        c.restore();drew=ok||drew;stats.tlFigs=(stats.tlFigs||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;
      }
      const on=drew;if(on!==L.lit){L.lit=on;L.el.style.visibility=on?'visible':'hidden';}
    }
  }
  /* THE TRICK LOOKS' STEPS (rivals-route-park.js, THE ADAPTIVE STEPS' 'tk1' and 'tk2'): the step the board's ladder
     holds the looks at (2 every layer, 1 simpler, 0 simplest), told to the stage with each frame's list */
  const tlStep=()=>{try{const s=park&&typeof park.trickStep==='function'?park.trickStep():2;return s===0||s===1?s:2;}catch(_){return 2;}};
  /* this frame's looks: each Trick past its landing that has one, its list told to the Surface (an empty list once, when
     the last ends), its performers drawn again */
  function tlFrame(){
    tlOn();if(!tlOk&&!abilityShown&&!TLL.get('portrait')?.lit&&!TLL.get('flight')?.lit)return;
    TLQ=[];TLF=[];
    if(tlOk&&!rm&&CTE)for(const inst of ctFrame){
      if(!inst.look)continue;const f=TLK[inst.id];if(!f||inst.t==null)continue;
      const end=(inst.F&&inst.F.dur>CTE.TI?inst.F.dur:CTE.TI+2)-CTE.TI;
      try{f(inst,inst.t-CTE.TI,end);}catch(error){report(error);}
    }
    if(TLQ.length||tlLast){
      let ok=false;try{ok=surf.trickLooks(TLQ,tlStep())===true;}catch(_){ok=false;}
      tlLast=TLQ.length>0;stats.tlTold=(stats.tlTold||0)+1;
      /* (a stage that draws none, its device having refused their programs, has them off for this board: each Trick
         playing goes on on today's engine from this frame) */
      if(!ok&&TLQ.length){stats.tlRefused=(stats.tlRefused||0)+1;tlOk=false;tlLast=false;for(const q of CT.values())q.look=false;TLF=[];}
    }
    if(abilityShown){
      for(const c of abilityList)if(c.frame===frames)tf('flight',c.carried,1);
      starFigures();
    }
    try{tlFigures();}catch(error){report(error);}
  }
  /* the canvas under the park's figures that the engine's under-pictures are drawn on (pfx-u): made the first time one
     plays, laid just under pk-fig (over the floors, under the figures, the tiles and everything else), hidden while it
     holds nothing; cleared whole once anything was drawn on it (as the effects canvas is: see clear()) */
  let UV=null,UX=null,uPrev=null,uLit=false,uBox=null,uOver=0,uScene=false;
  function underCtx(){
    if(UX||UV)return UX;
    try{UV=doc.createElement('canvas');UV.className='pfx-u';UV.setAttribute('aria-hidden','true');UV.setAttribute('data-parkfx-under','');
      UV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(fig&&fig.parentNode===board)board.insertBefore(UV,fig);else board.insertBefore(UV,board.firstChild);
      /* (a layer of the board's scene, right over pk-floor, where the park view says so: THE EFFECTS ON THE GPU
         SURFACE. It is cleared whole and sized to what it holds, as below, which is how the scene keeps a layer, D4) */
      uScene=onScene('under');
      UX=uScene?surf.context(UV,{layer:'pfx-u',keep:true}):UV.getContext('2d');}catch(_){UX=null;}
    return UX;
  }
  /* (2026-11-27, the board's speed check round 19 on the Galaxy A50: Tricks played at 15 frames a second, the board's
     lowest) pfx-u is only as large as what is drawn on it: the union of the live under-pictures' boxes, in whole pixels
     of the effects canvas's own grid (all of it for a Trick with no box), laid over that place of the board. It had
     been the size of the whole board for an Amp Up's half of one stage: about 8 times the pixels the phone stored and
     laid over the board on every frame of the field's life. The same pictures in the same places, each drawn at the
     effects canvas's scale shifted by the place's corner. */
  function underBox(boxes){
    let r=null;
    for(const b of boxes){if(b==='whole')return [0,0,FW,FH];
      r=r?[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])]:[b[0],b[1],b[2],b[3]];}
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR));
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  /* (2026-11-28, the board's speed check round 35 on the Galaxy A50: each Trick alone, Big Splash 38 frames a second,
     Water Balloon 40 and Magnet Beam 45 against 56 with none) and only while it holds something: what a Trick lays under
     the bodies this frame, in board px, is the engine's own word for it (TrickFx under(t): the box in its units that all
     it draws there at t stays inside, null while it draws nothing there) inside the Trick's box. The splashes' boxes
     reach 150 units past their stage for their droplets over the figures, so pfx-u had been the whole board for a
     puddle at one performer's feet, and the Magnet's two thirds of it, shown through its whole 3.3 s for a trail that
     shows for 0.7. A Trick that says nothing has its whole box ('whole': no box). */
  function ctUnderAt(inst){
    const F=inst.F,r=inst.urect!==undefined?inst.urect:inst.rect;
    if(typeof F.under!=='function')return r||'whole';
    let b=null;try{b=F.under(inst.t);}catch(error){report(error);return r||'whole';}
    if(!b)return null;
    const sc=ctSc(),pad=2/DPR;let q=[b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad];
    if(r)q=[Math.max(q[0],r[0]),Math.max(q[1],r[1]),Math.min(q[2],r[2]),Math.min(q[3],r[3])];
    return q[2]>q[0]&&q[3]>q[1]?q:null;
  }
  /* THE FLOOR UNDER THE FIGURES (owner, 2026-12-04: "When the cannonball coyote exits, there's black residue left. It's
     okay but make sure it's under other performers and they come and take its space. At the moment another performer
     comes in its position and the black residue is on top of them! Make sure we don't have the same problem for other
     cards as well"). What an effect leaves lying on a stage's floor -- every mark decal() lays: the Cannonball Coyote's
     scorch (its Finale), a Huge act's cracked floor (its landing), the puddles of the park's own Water Balloon and Big
     Splash and of a Slip Away -- had been drawn on the effects canvas, laid over the board at z-index 7, so for up to
     five seconds it covered every figure standing where it lay: the act that laid it, its neighbours, and the next act to
     take that place (the coyote's place is let go once its bow ends, its scorch still dark there for two seconds more),
     their level coins and Show Time bars as well. It is drawn here now, on pfx-u, just under pk-fig, after the engine's
     own under-pictures (it had been drawn over them, as now): every figure, the board's own or one this canvas carries,
     stands on it, and the tiles' coins and bars over it. A piece says so (under: decal); what flies or glows over a stage
     (smoke, dust, sparks, the ice's and a crate's pieces, the bow's gold dust, the pools of light, a Blizzard's sheen,
     the engine's own 'over' pictures) stays on the effects canvas. Each piece is drawn as the effects canvas draws it
     (paint: its keyframes, its spot when it rides one, Reduce Motion's still), boxed by its picture's reach at full size
     (ext, extY: the canvas is not sized again as it grows in). While what it holds of the floor stands still (a mark at
     its steady strength, the larger part of its life) and no Trick draws here, the canvas is not drawn again, but at
     least every FLOOR_REDRAW_MS (a picture lost and decoded again: picturesLost). */
  const FLOOR_REDRAW_MS=500;
  let uSig='',uSigAt=-1e9,uFloor=[],uImg=null;
  /* (mid: the pieces that stand on pfx-m instead, between the figures and their marks: THE SPEAKER UNDER THE MARKS) */
  function floorPieces(mid){
    const out=[];
    for(const p of parts){
      if(p.dead||!p.under||!p.mid!==!mid||p.age<0)continue;
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=Math.min(1,kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1));if(a<=.004)continue;
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u),k=Math.max(1,Math.abs(s*Math.max(sx,sy)))*Math.max(1,fk);
      const ex=(p.ext||(p.w||30)*1.2+20)*k+FX_PAD,ey=(p.extY!==undefined?p.extY:(p.ext||(p.w||30)*1.2+20))*k+FX_PAD;
      out.push({p,u,a,X,Y,S:s*fk,sx,sy,box:[X-ex,Y-ey,X+ex,Y+ey]});
    }
    return out.sort((q,r)=>(q.p.z||0)-(r.p.z||0));
  }
  function floorPaint(c,q,bx,by){
    const p=q.p;
    c.setTransform(DPR,0,0,DPR,(q.X+OX)*DPR-bx,(q.Y+OY)*DPR-by);
    c.globalAlpha=q.a;c.globalCompositeOperation=p.blend||'source-over';
    if(p.rot)c.rotate(p.rot);
    if(q.S!==1||q.sx!==1||q.sy!==1)c.scale(q.S*q.sx,q.S*q.sy);
    try{if(p.draw)p.draw(c,p,q.u);else sprite(c,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(error){report(error);}
  }
  function ctUnder(list){
    const want=[],boxes=[];
    for(const q of list){if(!CT_UNDER.has(q.id)||!q.F||q.look&&q.t>=CTE.TI)continue;const b=ctUnderAt(q);if(b){want.push(q);boxes.push(b);}}
    const floor=floorPieces();uFloor=floor;
    for(const q of floor)boxes.push(q.box);
    if(!want.length&&!floor.length&&!uLit)return;
    const c=underCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;if(!B){want.length=0;floor.length=0;}
    if(B){
      /* While it shows, the canvas keeps its size and only moves where the box still fits in it (sized again it is a new
         canvas for the phone's GPU, and the Magnet's trail moves its box on every frame), unless it holds four times
         the pixels the box needs, or over a quarter more than them for 30 frames running (a splash's puddle ended
         beside an Amp Up's field that goes on). Hidden, it is sized to the box when it shows again. */
      let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
      uOver=uLit&&UV.width*UV.height>1.25*w*h?uOver+1:0;
      if(uLit&&UV.width*UV.height<=4*w*h&&uOver<30){w=Math.min(FW,Math.max(w,UV.width));h=Math.min(FH,Math.max(h,UV.height));x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
      if(UV.width!==w||UV.height!==h){UV.width=w;UV.height=h;uPrev=null;uOver=0;}
      uBox=[x0,y0,x0+w,y0+h];
      const key=uBox.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
      if(UV._pfxBox!==key){UV._pfxBox=key;const kx=W/FW,ky=H/FH,l=FL,tp=FT;
        UV.style.left=(l+x0*kx)+'px';UV.style.top=(tp+y0*ky)+'px';UV.style.width=(w*kx)+'px';UV.style.height=(h*ky)+'px';}
    }
    /* (the floor alone, as it stood at its last drawing: the canvas is left as it is) */
    let sig='';
    if(!want.length&&floor.length&&floor.every(q=>!q.p.draw)){
      sig=uBox.join(',')+'|'+FW+'x'+FH+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2);
      for(const q of floor)sig+='|'+q.p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(q.p.rot||0).toFixed(3);
      if(uPrev&&uLit&&sig===uSig&&uImg===page.img&&frameNow()-uSigAt<FLOOR_REDRAW_MS){stats.floorKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    if(uPrev)c.clearRect(0,0,UV.width,UV.height);
    const bx=uBox?uBox[0]:0,by=uBox?uBox[1]:0;
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-bx,OY*DPR-by);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'under');}
    for(const q of floor)floorPaint(c,q,bx,by);
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    uPrev=want.length||floor.length?boxes:null;uSig=sig;uSigAt=frameNow();uImg=page.img;
    const on=want.length>0||floor.length>0;if(on!==uLit){uLit=on;UV.style.visibility=on?'visible':'hidden';}
  }
  /* THE SPEAKER UNDER THE MARKS (owner, 2026-12-14, of his phone's recordings of the new board: "the speaker should be
     below the performer progress bar, not rendered on top"). An Amp Up's speaker stands at its caster's end of the stage
     for the field's whole life, where the act nearest that end stands too, and it was drawn on the effects canvas, laid
     over the board at z-index 7: over that act's level coin and Show Time bar for as long as the field lived (on today's
     canvases and on the GPU Surface alike, whose upper deck shows pfx-c over the marks). It is drawn here now, on pfx-m:
     a canvas of its own laid right over pk-fig (z-index 1 and after it in the page: over every figure, as before, and
     under the tiles' marks at z-index 2 and everything over them), made the first time a speaker plays, hidden while it
     holds nothing, only as large as what it holds, cleared whole whenever it is drawn, and a layer of the board's scene
     exactly where pk-fig is one (THE CREW LINKS AND THE FIGURES IN THE SCENE: in the stage's lower pass, the marks being
     the page's own over it). What it holds: the engine's 'mid' pictures (TrickFx mid(t), draw's 'mid' pass: Amp Up's
     speaker and its glow; its rings, dial and notes stay on the effects canvas) and the park's own speaker (a piece
     that says mid as well as under: Reduce Motion's, and a board without the engine), each drawn as the effects canvas
     drew it. A piece drawn here by a draw() of its own reads only its place and k0, sx, sy (the signature below). While
     what it holds stands still and no Trick draws here it is not drawn again, as the floor is not (FLOOR_REDRAW_MS).
     A board with no pk-fig canvas has no place between its figures and their marks: midCtx answers null and everything
     is drawn where it was. */
  let MV=null,MX=null,mOff=false,mLit=false,mBox=null,mScene=false,mSig='',mSigAt=-1e9,mImg=null,mHeld=[],mKept=0;
  function midCtx(){
    if(MX||mOff)return MX;
    mOff=true;
    try{const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(!fig||fig.parentNode!==board)return null;
      MV=doc.createElement('canvas');MV.className='pfx-m';MV.setAttribute('aria-hidden','true');MV.setAttribute('data-parkfx-mid','');
      MV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      board.insertBefore(MV,fig.nextSibling);
      /* (pk-fig is a layer of the scene exactly where the effects canvas is one: cScene) */
      mScene=cScene;
      MX=mScene?surf.context(MV,{layer:'pfx-m',keep:true}):MV.getContext('2d');
      mOff=!MX;}catch(_){MX=null;}
    if(!MX&&MV){try{MV.remove();}catch(_){}MV=null;}
    return MX;
  }
  function ctMid(list){
    const want=[],boxes=[];
    for(const q of list){const F=q.F;if(!F||typeof F.mid!=='function')continue;
      let b=null;try{b=F.mid(q.t);}catch(error){report(error);}
      if(!b)continue;
      const sc=ctSc(),pad=2/DPR;want.push(q);boxes.push([b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad]);}
    const held=liveUnder>0?floorPieces(true):[];mHeld=held;
    for(const q of held)boxes.push(q.box);
    if(!want.length&&!held.length&&!mLit)return;
    const c=midCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;
    if(!B){
      if(mLit){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,MV.width,MV.height);mLit=false;MV.style.visibility='hidden';}
      mSig='';mBox=null;return;
    }
    const w=B[2]-B[0],h=B[3]-B[1];
    if(MV.width!==w||MV.height!==h){MV.width=w;MV.height=h;mSig='';}
    mBox=B;
    const key=B.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
    if(MV._pfxBox!==key){MV._pfxBox=key;const kx=W/FW,ky=H/FH;mSig='';
      MV.style.left=(FL+B[0]*kx)+'px';MV.style.top=(FT+B[1]*ky)+'px';MV.style.width=(w*kx)+'px';MV.style.height=(h*ky)+'px';}
    /* (the park's own speaker standing still, as it stood at its last drawing: the canvas is left as it is) */
    let sig='';
    if(!want.length){
      sig=key+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2)+'|'+(rm?1:0);
      for(const q of held){const p=q.p;sig+='|'+p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(p.rot||0).toFixed(3)+','+(+(p.k0===undefined?1:p.k0)).toFixed(3);}
      if(mLit&&sig===mSig&&mImg===page.img&&frameNow()-mSigAt<FLOOR_REDRAW_MS){mKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,MV.width,MV.height);
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-B[0],OY*DPR-B[1]);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'mid');}
    for(const q of held)floorPaint(c,q,B[0],B[1]);
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    mSig=sig;mSigAt=frameNow();mImg=page.img;
    if(!mLit){mLit=true;MV.style.visibility='visible';}
  }
  /* Under Reduce Motion a cast shows its card standing still at the caster's end of its stage until it lands (the
     engine's card, TrickFx.card); the park's own still pictures play the rest */
  /* It comes in over 0.15 s, breathes while its Trick is on its way and fades out over 0.35 s once it has landed (THE
     STILL RESULT: opacity alone; a card that stood stock still and then vanished read as the game sticking) */
  const rmFades=[];
  const rmBreath=c0=>{const t=Math.max(0,T-(c0.castT===undefined?c0.seenT:c0.castT));return Math.min(1,t/.15)*(.8+.2*Math.cos(t*TAU/.9));};
  function rmFade(c0){if(c0&&c0.rmShown&&!c0.rmFaded&&c0.still&&c0.still.S){c0.rmFaded=true;rmFades.push({S:c0.still.S,i:c0.stageIdx,t0:T});}}
  function ctStills(out){
    for(let k=rmFades.length-1;k>=0;k--)if(!rm||T-rmFades[k].t0>=.35)rmFades.splice(k,1);
    if(!rm||!ctEngine()||typeof CTE.card!=='function')return;
    const put=(S,i,k)=>{const b=stageBox(i),m=CT_MARGIN*ctSc();if(!S||!b||!(k>0))return;
      out.push({z:43.5,x:b.x+b.w/2,y:b.y+b.h/2,rect:[b.x-m,b.y-m,b.x+b.w+m,b.y+b.h+m],draw(c){const sc=ctSc();c.scale(sc,sc);c.globalAlpha*=Math.min(1,k);CTE.card(c,S);}});};
    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow){rmFade(c0);continue;}
      if(!c0.still||c0.still.v!==gVer){let S=null;try{S=ctScene({id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,hitT:null});}catch(error){report(error);}c0.still={v:gVer,S};}
      c0.rmShown=true;put(c0.still.S,c0.stageIdx,rmBreath(c0));
    }
    for(const f of rmFades)put(f.S,f.i,1-(T-f.t0)/.35);
  }

  /* the clearest spot of a stage's half for a w x h prop (its centre), preferring the middle of the half (the canvas's
     spotIn since v63: a speaker or a bucket lands clear of the acts) */
  function spotIn(i,side,w,h,near){
    const hh=halfOf(i,side),boxes=[],nx=near?near.x:hh.cx,ny=near?near.y:hh.cy;
    if(G&&G.tiles)for(const t of G.tiles)if(t&&t.stage===i&&t.side===side)boxes.push([t.x+t.w*.1,t.y+t.h*.05,t.x+t.w*.9,t.y+t.h*1.02]);
    let best=null,bc=Infinity;
    for(let x=hh.x+w/2+6;x<=hh.x+hh.w-w/2-6;x+=4)for(let y=hh.y+h/2+10;y<=hh.y+hh.h-h/2-10;y+=6){
      let c=Math.hypot(x-nx,y-ny)*.8;
      for(const b of boxes)c+=Math.max(0,Math.min(b[2],x+w/2)-Math.max(b[0],x-w/2))*Math.max(0,Math.min(b[3],y+h/2)-Math.max(b[1],y-h/2));
      if(c<bc){bc=c;best={x,y};}
    }
    return best||{x:nx,y:ny};
  }
  /* One placement rule for the Crowd Pop's plaque and the document's "+N" chip on it (the canvas's clearSpot, the effects
     review of 2026-11-21: plaques stood on level plates, on the crown coin and the Crowd sign, on the act they belonged
     to; D-210 had moved the per-second +N off the acts for the same reason). It stands in the caster's half, clear of
     every level plate, the crown coin, the Crowd sign, both score signs and the pieces still up there, over as little of
     any act as it can, as near the half's middle as that allows; the box swept by its rise is what must be clear. */
  const PLACED=[];
  function offIn(n){let x=0,y=0;while(n&&n!==board){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}return n===board?[x,y]:null;}
  /* the centre of an act's level plate in board pixels (read once per measured board), else its tile's lower corner.
     Where it is drawn, to the fraction of a pixel, once nothing moves its tile (its spawning pulse is opacity alone): the
     board's whole-pixel offsets add up to 1.4 px off a 15 px plate (2026-11-25 audit, the canvas's LB row on every tile),
     so they stand in, unkept, while a landing still scales the tile. */
  const plates=new WeakMap();
  function plateOf(e){
    let q=plates.get(e);if(q)return q;
    q=[e.x+e.w*.12,e.y+e.h*.9];let keep=true;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');
      if(lv&&lv.offsetWidth){let n=lv,x=0,y=0;while(n&&n!==e.tile){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}if(n===e.tile)q=[e.x+x+lv.offsetWidth/2,e.y+y+lv.offsetHeight/2];
        if(board&&board.getBoundingClientRect&&typeof e.tile.getAnimations==='function'){
          if(e.tile.getAnimations().some(a=>a.id!=='spawnPulse'))keep=false;
          else{const b=board.getBoundingClientRect(),r=lv.getBoundingClientRect();if(r.width>0)q=[r.left-b.left+r.width/2,r.top-b.top+r.height/2];}}}}catch(_){}
    if(keep)plates.set(e,q);return q;
  }
  const plateBoxes=new WeakMap();
  function plateBox(e){
    let b=plateBoxes.get(e);if(b)return b;
    const q=plateOf(e);let w=e.w*.34,h=e.w*.2;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');if(lv&&lv.offsetWidth){w=lv.offsetWidth;h=lv.offsetHeight;}}catch(_){}
    b=[q[0]-w/2-2,q[1]-h/2-2,q[0]+w/2+2,q[1]+h/2+2];plateBoxes.set(e,b);return b;
  }
  function keepOut(i,own){
    const st=stageBox(i),out=[];if(!st)return out;
    if(G&&G.tiles)for(const e of G.tiles){if(!e||e.stage!==i)continue;const b=plateBox(e);out.push([b[0],b[1],b[2],b[3],6]);if(e.uid!==own)out.push([e.x+e.w*.08,e.y+e.h*.05,e.x+e.w*.92,e.y+e.h*.95,1.5]);}
    const c=st.x+st.w/2,m=st.mid||(st.y+st.h/2),k=st.w;
    out.push([c-k*.12,m-k*.12,c+k*.12,m+k*.12,9],[st.x+k*.57,m-k*.09,st.x+k*.96,m+k*.09,9]);
    for(const sd of ['rival','you']){const b=st.sign&&st.sign[sd];if(b&&b.w>0)out.push([b.x-3,b.y-3,b.x+b.w+3,b.y+b.h+3,9]);}
    for(const q of PLACED)if(q.i===i&&q.t1>T)out.push([q.b[0],q.b[1],q.b[2],q.b[3],3]);
    return out;
  }
  function clearSpot(i,x,y,w,h,o){
    o=o||{};const r=o.rect||stageBox(i);if(!r)return {x,y};
    const boxes=keepOut(i,o.own),rise=o.rise||0;
    const cost=(cx,cy)=>{const a0=cx-w/2,a1=cx+w/2,b0=cy-h/2-rise,b1=cy+h/2;let c=Math.hypot(cx-x,cy-y)*.6;
      for(const b of boxes){const ox=Math.min(b[2],a1)-Math.max(b[0],a0);if(ox<=0)continue;const oy=Math.min(b[3],b1)-Math.max(b[1],b0);if(oy>0)c+=ox*oy*b[4];}return c;};
    const xa=r.x+w/2+2,xb=r.x+r.w-w/2-2,ya=r.y+h/2+rise+2,yb=r.y+r.h-h/2-2;
    let bx=xa>xb?r.x+r.w/2:clamp(x,xa,xb),by=ya>yb?r.y+r.h/2:clamp(y,ya,yb),bc=cost(bx,by);
    if(xa<=xb&&ya<=yb)for(let cx=xa;cx<=xb;cx+=3)for(let cy=Math.max(ya,by-160);cy<=Math.min(yb,by+160);cy+=3){const c=cost(cx,cy);if(c<bc){bc=c;bx=cx;by=cy;}}
    PLACED.push({i,b:[bx-w/2,by-h/2-rise,bx+w/2,by+h/2],t1:T+(o.delay||0)+(o.life||1.1)});if(PLACED.length>48)PLACED.shift();
    return {x:bx,y:by};
  }
  /* The document's newest Crowd Pop chip in a stage's half (rivals.js paintPop: a layer over the caster's half, its chip
     centred in it), not yet placed by this view. */
  function popChip(i,side){
    try{const fx=board.querySelector('#st'+i+'-fx');if(!fx)return null;
      const layers=[...fx.querySelectorAll('.pop-hit[data-cut-side="'+side+'"]')].filter(l=>!l.hasAttribute('data-pfx-at'));
      for(let k=layers.length-1;k>=0;k--){const chip=layers[k].querySelector('u,em'),o=offIn(layers[k]);if(chip&&o)return {layer:layers[k],chip,o};}}catch(_){}
    return null;
  }
  function castTarget(c0){
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)return {x:g.cx,y:g.cy};}
    if(c0.cardId==='popcorn_blast')return c0.spot||(c0.spot=spotIn(c0.stageIdx,other(c0.owner),34,34));
    const h=halfOf(c0.stageIdx,c0.cardId==='amp_up'||c0.cardId==='encore_flowers'?c0.owner:other(c0.owner));
    return {x:h.cx,y:c0.cardId==='popcorn_blast'?(c0.owner==='you'?h.y+h.h-30:h.y+30):h.cy};
  }
  /* ---------- the Tricks: the hit, the chain and the payoff, at the resolution ---------- */
  function parkResolveTrick(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0});};
    const hx=halfOf(i,vSide);
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{
        const f=c0&&c0.fix;const g=target;if(!g)break;
        const fx=f?f.fx:g.cx-40,fy=f?f.fy:g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx),len=Math.hypot(g.cx-fx,g.cy-fy)+6;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.9;}
        glow(fx,fy,30,'warm',{life:.2});
        add({k:'fx-ray',x:fx,y:fy,w:len,ax0:0,ay0:.5,rot:ang,life:.7,z:36,blend:'lighter',tint:COL.warm,mix:.3,sy:[[0,.2],[.1,1.4],[1,1.2]],a:[[0,0],[.08,1],[.6,.8],[1,0]],ext:len});
        add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.4,life:.4,z:44,blend:'lighter',rot:R(0,1),s:[[0,.2],[.3,1.1,'out'],[1,.8]],a:[[0,1],[1,0]]});
        glow(g.cx,g.cy,g.e*1.6,'white',{life:.3});
        victims.forEach(v=>cut(v.g,v.amount,{delay:.15}));payoff(g.cx,g.cy+22,.25);
        return 2.2;
      }
      case 'water_balloon':{
        const g=target;if(!g)break;
        impact(g.cx,g.cy,{size:.7,tint:'cyan',dust:0,shake:2});
        add({k:'splash-crown',x:g.cx,y:g.feet+2,w:g.e*1.35,ax0:.5,ay0:.88,life:.5,z:39,sy:[[0,.2],[.4,1.05,'out'],[1,1.1]],a:[[0,1],[.6,1],[1,0]]});
        for(let k=0;k<3;k++)add({k:'balloon-scraps',x:g.cx,y:g.cy,w:12,vx:R(-120,120),vy:R(-160,-60),ay:420,vr:R(-10,10),floor:g.feet+4,bounce:.2,life:1,z:40,a:[[0,1],[.8,1],[1,0]]});
        for(let k=0;k<14;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,7),vx:Math.cos(a)*R(60,170),vy:Math.sin(a)*R(80,200),ay:460,life:R(.6,.9),z:40,floor:g.feet+R(0,10),a:[[0,1],[.8,1],[1,0]],cos:true});}
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        decal(g.i,'puddle',g.cx,g.feet+1,g.s*1.3,4.5);victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.15);
        return 2.6;
      }
      case 'startle_horn':{
        const f=c0&&c0.fix,h=halfOf(i,side),hx=f?f.hx:h.cx,hy=f?f.hy:(side==='you'?h.y+h.h-22:h.y+22),span=Math.max(60,(stageBox(i)||{h:400}).h-60),up=side==='you'?-1:1;
        if(c0&&c0.prop){c0.prop.sx=[[0,1],[.02,.82],[.06,1.1],[.1,1]];c0.prop.life=c0.prop.age+1.2;}
        for(let k=0;k<3;k++)add({k:'fx-ring',x:hx,y:hy,w:40,life:.9,delay:k*.14,z:30,blend:'lighter',tint:COL.yellow,mix:.5,sy:.55,ext:span,big:true,tick(p,dt,u){p.y=hy+up*u*span;p.s=.6+u*1.6;},a:[[0,.9],[1,0]]});
        const startled=G0.filter(e=>e.type==='act_startled').map(e=>acts.get(String(e.uid))).filter(Boolean);
        for(const r of startled){const g=geoOf(r.uid);if(!g)continue;r.startleDelay=clamp(Math.abs(g.cy-hy)/span*.9,0,.9);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:clamp(Math.abs(v.g.cy-hy)/span*.9,0,.9)+.05}));
        payoff(hx,hy+up*40,.15);
        return 2.8;
      }
      case 'shove':{
        const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid));
        const huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        /* The glove punches the way the body goes (punchWay; owner 2026-11-09): from the side away from the stage it is
           pushed to, or, its own Cut having knocked it out, the stage it was being pushed to (knockedOut: its exit launches
           it that way); with nowhere to go, across its stage from the other half. It reaches in from the end of the stage
           behind the body (at least a short spring's length; a long half, at most 64 px). Until 2026-11-30 it always came
           from the farther end of the body's own stage, whichever way the body went: under Reduce Motion your card on the
           right stage, pushed to the middle one, was punched from the left. */
        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge,w=ko?knockedOut(g,null).w:punchWay(g,mv?Number(mv.stageIdx):null);
        const st=stageBox(g.i),hx=g.cx-w.x*g.s*.4,hy=g.cy-w.y*g.s*.4,room=st?(w.x>0?hx-st.x:w.x<0?st.x+st.w-hx:w.y>0?hy-st.y:st.y+st.h-hy)-2:50,reach=clamp(room,30,64);
        const flip=w.x<0,turn=w.x?0:Math.atan2(w.y,0);
        add({x:hx-w.x*reach,y:hy-w.y*reach,life:.95,z:38,a:[[0,1],[.75,1],[1,0]],ext:reach+30,trace:'glove',
          draw(c,p){const t=p.age,k=rm?1:t<.16?EZ.out(t/.16):t<.3?1:1-EZ.elastic(Math.min(1,(t-.3)/.55)),len=Math.max(0,reach*k);
            if(flip)c.scale(-1,1);else if(turn)c.rotate(turn);for(let x=0;x<len-4;x+=12){c.save();c.translate(x+7,0);sprite(c,'prop-spring',14);c.restore();}
            c.save();c.translate(len,0);sprite(c,'prop-glove',24,.1,.52);c.restore();}});
        at(.16,()=>{
          /* (the body it moves tears its ticket and flinches nowhere: its figure is the one the Move flies; nor does a body
             it knocks out, whose figure its exit launches, unless motion is off: there the still result flashes it) */
          impact(g.cx-w.x*g.s*.2,g.cy-w.y*g.s*.2,{size:.9,stop:80,shake:3,dust:0});victims.forEach(v=>{if((mv||died&&!rm)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(g.cx,g.head-6,g.side);}else cut(v.g,v.amount);});
          if(mv)move(g,mv.stageIdx,g.side,{delay:.05});
          else if(huge&&!(died&&!rm)){drawn(g,'flinch');sparkles(g.cx-g.s*.35,g.cy,8,{tint:COL.white,v0:80,v1:160,g:220,dir:PI,spread:.8});add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});}
          payoff(g.cx,g.cy+26,.2);});
        return 2.6;
      }
      case 'snowball_toss':case 'freeze_pop':{
        const g=target;if(!g)break;
        if(card==='snowball_toss'){
          impact(g.cx,g.cy,{size:.7,tint:'ice',dust:0});
          for(let k=0;k<7;k++)add({k:pick(['snow-chunk-1','snow-chunk-2']),x:g.cx,y:g.cy,w:R(7,11),vx:R(-130,130),vy:R(-150,-40),ay:420,vr:R(-8,8),floor:g.feet+3,bounce:.2,life:.9,z:41,a:[[0,1],[.8,1],[1,0]]});
          smoke(g.cx,g.cy,4,{tint:'white',mix:.8,peak:.7,w0:14,w1:22,spread:70,l0:.4,l1:.7,z:41});
          flagFreeze(false);
        }else{
          /* planted beside the act on the side toward the stage's middle, inside the stage (the canvas's effects review
             fix: it had stood half over the marquee rail) */
          const st=stageBox(g.i),sd=st&&g.cx>st.x+st.w/2?-1:1,px=st?clamp(g.cx+sd*g.s*.45,st.x+12,st.x+st.w-12):g.cx+g.s*.45,py=g.feet-2;
          add({k:'prop-ice-pop',x:px,y:py,w:28,ax0:.5,ay0:.85,life:3.6,z:38,rot:.15,sy:[[0,1.2],[.03,.85],[.06,1]],a:[[0,1],[.92,1],[1,0]]});
          shards(Object.assign({},g,{cx:px,cy:py-8,feet:py+4}),'ice',5);
          add({k:'frost-burst',x:px,y:py-6,w:g.e*1.6,life:.45,z:40,blend:'lighter',s:[[0,.3],[1,1.3,'out']],a:[[0,1],[1,0]]});
          flagFreeze(true);
        }
        victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.25);
        return 2.4;
      }
      case 'popcorn_blast':{
        const to=c0?castTarget(c0):{x:hx.cx,y:hx.cy},bx=to.x,by=to.y;
        impact(bx,by+8,{size:.8,fy:by+12,shake:2});
        add({k:'prop-popcorn-bucket',x:bx,y:by,w:34,life:1.6,z:33,sx:[[0,1.2],[.06,.9],[.1,1],[.2,1.08],[.25,.95],[.3,1.08],[.35,1]],tick(p){p.rot=p.age<.5?Math.sin(p.age*40)*.12:0;},a:[[0,1],[.85,1],[1,0]]});
        at(.3,()=>{glow(bx,by-10,40,'warm',{life:.3});
          for(let k=0;k<14;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:bx,y:by-8,w:R(6,9),vx:R(-70,70),vy:R(-280,-180),ay:520,vr:R(-10,10),life:1,z:42,a:[[0,1],[.8,1],[1,0]],cos:true});
          victims.slice(0,12).forEach((v,n)=>{const q=v.g,d=.15+n*.08;throwProp(pick(['popcorn-1','popcorn-2','popcorn-3']),{x:bx,y:by-20},{x:q.cx+R(-6,6),y:q.cy+R(-6,6)},{w:9,arc:60,dur:.35,delay:d,spin:8,trail:'warm',shadow:false});
            at(d+.37,()=>{add({k:'fx-starburst',x:q.cx,y:q.cy,w:22,life:.2,z:41,blend:'lighter',tint:COL.warm,mix:.4,a:[[0,1],[1,0]]});cut(q,v.amount);});});
          payoff(bx,by-16,.1);});
        return 3.2;
      }
      case 'encore_flowers':{
        const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;
        hop(g,4);for(let k=0;k<12;k++){const a=R(0,6.28);add({k:'r6:petal-pink',x:g.cx,y:g.cy,w:R(6,9),vx:Math.cos(a)*R(40,110),vy:Math.sin(a)*R(40,110)-40,ay:120,drag:2,vr:R(-6,6),sway:20,life:1.1,z:41,a:[[0,1],[.8,1],[1,0]],cos:true});}
        encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});
        payoff(g.cx,g.head-8,.3);
        return 2.4;
      }
      case 'amp_up':{
        const f=c0&&c0.fix,h=halfOf(i,side),sx=f?f.sx:h.cx,sy=f?f.sy:h.cy;
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp');
        const life=z?Math.max(1,(z.until-lastClock)/1000):6;
        /* the speaker appears where it lands out of a glow and sparkles, growing with a thud (the canvas since v63; it had
           fallen 120 px from mid-air in the rival half) */
        glow(sx,sy-18,50,'gold',{life:.35,peak:.7});sparkles(sx,sy-18,9,{v0:40,v1:90,g:50,l0:.35,l1:.6});
        /* (it stands between the figures and their marks where the board has the canvas for it: THE SPEAKER UNDER THE
           MARKS, ctMid; else on the effects canvas, as before) */
        add({k:'prop-speaker',x:sx,y:sy,w:40,ax0:.5,ay0:.9,life:life+.5,z:34,must:true,hold:true,...(midCtx()?{under:true,mid:true}:null),tick(p){const t=p.age;p.sy=t>life?Math.max(0,1-(t-life)*2):1;p.k0=t<.3?(t<.12?.2+.95*EZ.out(t/.12):t<.2?1.15-.2*(t-.12)/.08:.95+.05*(t-.2)/.1):1;},rmTick:false,
          draw(c,p){const k=rm?1:p.k0||1;c.scale(k*(p.sx||1),k*(p.sy||1));sprite(c,'prop-speaker',40,.5,.9);}});
        at(.3,()=>{impact(sx,sy-6,{size:.9,fy:sy,shake:3});payoff(sx,sy-30,.1);});
        const yours=performers(i,side);
        for(let t=.5;t<Math.min(life,24);t+=.5)at(t,()=>{if(!zones.size)return;add({k:'fx-ring',x:sx,y:sy-14,w:40,life:.5,z:32,blend:'lighter',tint:COL.gold,mix:.6,sy:.6,s:[[0,.4],[1,1.5,'out']],a:[[0,.8],[1,0]],cos:true});if(Math.round(t*2)%2===0)yours.forEach(q=>hop(q,2,0,260));});
        for(let t=.6;t<Math.min(life,24);t+=.45)add({k:pick(['note-1','note-2']),x:sx+R(-30,30),y:sy-20,w:R(8,11),vy:-30,sway:14,ph:R(0,6),life:1.2,delay:t,z:35,a:[[0,0],[.2,1],[.7,1],[1,0]],cos:true});
        at(life,()=>smoke(sx,sy-4,4,{w0:14,w1:20,l0:.5,l1:.7}));
        return life+.8;
      }
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        /* the canvas since v63: the puffs start inside the stage (they had rolled in from beyond both its edges, over the
           rails) and are lighter */
        for(let k=0;k<6;k++){const x1=hx.x+R(24,hx.w-24),x0=x1+(k%2?10:-10),y=hx.y+R(30,hx.h-30);
          add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:x0,y,w:R(22,32),life,delay:k*.06,z:30,hold:true,a:[[0,0],[.06,.5],[.9,.45],[1,0]],
            tick(p,dt,u){p.x=x0+(x1-x0)*EZ.out(Math.min(1,p.age/1.2))+Math.sin(p.age*1.3+k)*4;p.y=y+Math.cos(p.age*1.1+k)*3;p.rot=Math.sin(p.age+k)*.1;}});}
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);
        return Math.min(life,16)+.4;
      }
      case 'magnet_beam':{
        const f=c0&&c0.fix,h=halfOf(i,side),mx=f?f.mx:h.cx,my=f?f.my:h.cy;
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+2.2;
        if(g){const dist=Math.hypot(g.cx-mx,g.cy-my),ang=Math.atan2(g.cy-my,g.cx-mx);
          add({k:'magnet-beam',x:mx,y:my,w:34,ax0:.5,ay0:.06,life:1.3,z:31,blend:'lighter',rot:ang-PI/2,ext:dist+40,big:true,sy:[[0,.05],[.25,dist/(34*2)/.9,'out'],[.6,dist/(34*2)/.9],[1,.1,'in']],a:[[0,.9],[.85,.9],[1,0]]});
          /* the moved act's stub tears where it lands, the move's own (the canvas's effects review fix: the Cut's ticket had
             hung over the act that slid into the tile it left) */
          at(.35,()=>{const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});
            if(mv)move(g,mv.stageIdx,g.side,{arc:20,dur:.8,spin:3});payoff(mx,my+30,.3);});}
        else payoff(mx,my+30,.3);
        return 3.2;
      }
      case 'big_splash':{
        const g=target;if(!g)break;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.35;c0.prop.a=[[0,1],[1,0]];}
        impact(g.cx,g.cy,{size:1.3,tint:'cyan',shake:4,stop:80,fy:g.feet,dust:0});
        add({k:'splash-crown',x:g.cx,y:g.feet+3,w:g.e*2,ax0:.5,ay0:.88,life:.6,z:40,sy:[[0,.2],[.4,1.1,'out'],[1,1.15]],a:[[0,1],[.6,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'splash-crown',g.e*2,.5,.88))});
        for(let k=0;k<20;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,8),vx:Math.cos(a)*R(80,220),vy:Math.sin(a)*R(100,240),ay:480,life:R(.7,1),z:41,floor:g.feet+R(0,14),a:[[0,1],[.8,1],[1,0]],cos:true});}
        add({k:'prop-life-ring',x:g.cx+6,y:g.cy-10,w:16,vx:R(60,90),vy:-160,ay:500,vr:8,floor:g.feet+2,bounce:.45,life:1.4,z:42,a:[[0,1],[.8,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16))});
        decal(g.i,'puddle',g.cx,g.feet+2,g.s*1.9,5);victims.forEach(v=>cut(v.g,v.amount,{big:true}));payoff(g.cx,g.cy+30,.2);
        return 2.6;
      }
      case 'blizzard':{
        const f=c0&&c0.fix,vx=f?f.vx:hx.cx,vy=f?f.vy:hx.cy;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.6;
        for(let k=0;k<20;k++)add({k:'r6:snowflake',x:hx.x-10,y:hx.y+R(10,hx.h),w:R(5,8),vx:R(160,240),vy:R(10,40),life:R(.6,1),delay:R(0,1.2),z:37,vr:R(-6,6),a:[[0,0],[.1,1],[.9,1],[1,0]],cos:true});
        for(let k=0;k<5;k++)add({k:'fx-streak',x:hx.x-20,y:hx.y+R(20,hx.h-20),w:50,vx:300,life:.5,delay:.1+k*.2,z:36,blend:'lighter',tint:COL.ice,mix:.6,rot:PI,a:[[0,0],[.2,.7],[1,0]],cos:true});
        const delays={};
        for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=Math.hypot(g.cx-vx,g.cy-vy)/160;}
        flagFreeze(false,delays);
        /* a cold sheen on the floor round the vortex (the canvas's effects review fix: three big frost decals had read as
           white thorny bars across the rows); each frozen act has its own frost under its feet */
        add({k:'fx-floor-pool',x:vx,y:vy+20,w:Math.min(120,hx.w*1.2),sy:2.2,life:3,delay:.2,z:-4,blend:'lighter',tint:COL.ice,mix:.7,a:[[0,0],[.15,.4],[.75,.35],[1,0]]});
        victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||0)+.1}));payoff(vx,vy+40,.3);
        return 3.6;
      }
      case 'grand_parade':{
        const open=openStages(),order=open.slice().sort((a,b)=>a-b);
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.4;
        order.forEach((k,n)=>at(n*.35,()=>{
          const cy=crowdAt(k).y,st=stageBox(k);if(!st)return;shake(2);
          for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<st.x+st.w/2,dir=lft?-PI/2+.5:-PI/2-.5;
            add({k:'confetti-cannon',x:fx,y:cy,w:18,life:.9,z:48,sx:lft?1:-1,s:[[0,0],[.15,1.2,'back'],[.25,1],[.85,1],[1,0]]});
            confetti(fx,cy-8,10,{dir,spread:.45,v0:160,v1:260,delay:.1});streamers(fx,cy-8,2,['red','blue','gold'],{dir,delay:.1});}
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q){impact(q.cx,q.cy,{size:.5,dust:0,ring:false});cut(q,e.amount,{delay:m*.05});}});
          const n2=popAt(k);if(n2>0)stars(k,side,st.x+st.w/2,cy+(side==='you'?40:-40),n2,{delay:.1});
          rocket(st.x+st.w/2,st.y+20,st.x+st.w/2+R(-20,20),Math.max(-OY+18,st.y-R(10,40)),{dur:.5,delay:.1,i:k});}));
        return order.length*.35+2.4;
      }
    }
    /* A Trick this view has no beat for, or one whose target it cannot find: the impact, the stubs and the stars. */
    const g=target||(victims[0]&&victims[0].g);
    if(g)impact(g.cx,g.cy,{size:.7,dust:0});
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }

  /* ---------- an attraction's pulse, a spawn, a Finale ---------- */
  function pulse(e,G0){
    const r=acts.get(String(e.uid)),g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||(r&&r.side)||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card),burst=G0.find(x=>x.type==='burst_resolved'&&String(x.uid)===String(e.uid)),mv=G0.find(x=>x.type==='act_moved');
    if(card==='snack_cart'){hop(g,3);smoke(g.cx,g.head,2,{w0:8,w1:12,tint:'white',mix:.5});
      /* the snack is a little striped popcorn bucket that spills kernels on the act it reaches (the canvas's effects review
         fix: one 12 px kernel had read as a yellow speck); the act is the server's (the one with the least Show Time) */
      enc.forEach(x=>{const q=geoOf(x.uid);if(!q)return;const from={x:g.cx,y:g.head+4};sparkles(from.x,from.y,4,{v0:20,v1:50,l0:.25,l1:.4});
        throwProp('prop-popcorn-bucket',from,{x:q.cx,y:q.cy},{w:19,arc:26+Math.abs(q.cx-g.cx)*.2,dur:clamp(Math.hypot(q.cx-from.x,q.cy-from.y)/420,.4,.6),spin:3,shadow:false,a:[[0,0],[.12,1]],onHit:()=>{hop(q,4);encore(q);
          for(let k=0;k<5;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:q.cx,y:q.cy,w:R(6,8),vx:R(-60,60),vy:R(-120,-60),ay:420,vr:R(-8,8),floor:q.feet,bounce:.2,life:.8,z:42,a:[[0,1],[.75,1],[1,0]],cos:true});}});});return 1.8;}
    if(card==='carousel'){add({k:'fx-ground-ring',x:g.cx,y:g.feet,w:40,life:.9,z:1,blend:'lighter',tint:COL.gold,mix:.7,s:[[0,.4],[1,5,'out']],a:[[0,1],[1,0]],ext:200});
      glow(g.cx,g.cy,g.s*2,'gold',{life:.5});enc.forEach(x=>{const q=geoOf(x.uid);if(q)encore(q,{delay:Math.hypot(q.cx-g.cx,q.cy-g.cy)/180});});return 2.2;}
    if(card==='hype_train'){const fx=g.x+g.s*.32,fy=g.y+g.s*.25;
      for(let k=0;k<5;k++)smoke(fx,fy,1,{delay:k*.08,w0:12,w1:18,vy0:-50,vy1:-30,tint:'white',mix:.7,peak:.85,l0:.8,l1:1.1,spread:14,must:true});
      hop(g,3);return crowdPop(i,side,fx,fy-8,Math.floor((burst?burst.amount:12000)/1000),{delay:.2,plaque:false})+.2;}
    /* The tentacle reaches to the act, takes it round the waist and carries it on its tip to its new tile (the act flies
       there as a move), lets go and draws back (the canvas's effects review fix: the act had been dragged into the tank
       or flown apart from the tentacle). The water tentacle is the art agent's painting (round 16, ARM): its coil pops
       up in the tank, the arm reaches from the coil's top along the stroked arm's arch, its tip curling on with the
       bend, follows the act it carries and draws back into the coil, which sinks. Its run is cut into two to four
       segments at full reach (stretched or pressed along its length to fit; the tank's size sets its width), fixed for
       the effect. Until its sheet is decoded (it is asked for when the tank first stands in the match) the three
       stroked lines stand in, for the whole of a pulse. */
    if(card==='kraken_tank'&&mv){const q=stoodAt(mv.uid);if(!q)return 0;const from={x:g.cx,y:g.cy-g.s*.08},grab={x:q.cx,y:q.feet-q.s*.42},tip={x:grab.x,y:grab.y,held:false,end:null,t1:0};
      const c=g.card===card&&abilityCue('pull',g,q);
      if(c){
        move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.81,delay:.69,slide:true,spin:0});
        return c.life;
      }
      const pic=wantArm(),painted=usable(pic),u=clamp(g.s/76,.3,1);let st=1,flip=false;
      if(painted){const K=armCurve({x:from.x,y:from.y-ARM.coil[6]*u},grab),run=Math.max(1,K.len-ARM.tip[6]*u),seg=ARM.seg[6]*u;st=run/(clamp(Math.round(run/seg),2,4)*seg);
        const a=K.at(K.len*.5),b=K.at(K.len);flip=a.tx*b.ty-a.ty*b.tx<0;}
      add({x:0,y:0,life:2.2,z:32,big:true,kraken:tip,draw(c,p){base(c);const t=p.age,back=tip.end?Math.min(1,Math.max(0,(t-tip.t1)/.6)):0;
        let cs=1,ca=1;if(painted&&!rm){if(t<.15){const k=t/.15;cs=.3+.7*EZ.back(k);ca=Math.min(1,k*2.5);}if(back>.6){const k=(back-.6)/.4;cs=1-.7*EZ.in(k);ca=1-k;}}
        const root=painted?{x:from.x,y:from.y-ARM.coil[6]*u*cs}:from;let ex,ey;
        if(rm){ex=grab.x;ey=grab.y;}else if(t<.45){const e=EZ.out(t/.45);ex=root.x+(grab.x-root.x)*e;ey=root.y+(grab.y-root.y)*e;}
        else if(!tip.end){ex=tip.held?tip.x:grab.x;ey=tip.held?tip.y:grab.y;}
        else{const e=EZ.io(back);ex=tip.end.x+(root.x-tip.end.x)*e;ey=tip.end.y+(root.y-tip.end.y)*e;if(e>=1)p.kill=true;}
        tip.x=ex;tip.y=ey;
        if(painted){p.arm=drawArm(c,pic.img,from,{x:ex,y:ey},{u,st,flip,coil:cs,alpha:ca});p.arm.coil=cs;return;}
        const mx=(from.x+ex)/2+30,my=Math.min(from.y,ey)-50;p.arm=null;
        c.lineCap='round';for(const s of [[9,'rgba(20,120,170,.75)'],[6,'rgba(90,210,250,.9)'],[2,'rgba(230,255,255,.9)']]){c.lineWidth=s[0];c.strokeStyle=s[1];c.beginPath();c.moveTo(from.x,from.y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();}}});
      at(.55,()=>{tip.held=true;move(q,mv.stageIdx,q.side,{dur:.7,arc:0,spin:0,onTick:fp=>{tip.x=fp.x;tip.y=fp.y-q.s*.42;},onLand:land=>{tip.end={x:land.cx,y:land.feet-q.s*.42};tip.t1=0;for(const p of parts)if(p.kraken===tip)tip.t1=p.age;}});});return 2.4;}
    if(burst){hop(g,3);return crowdPop(i,side,g.cx,g.head-8,Math.floor(burst.amount/1000),{plaque:false});}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});return .6;
  }
  function finale(e,G0){
    const g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const burst=G0.find(x=>x.type==='burst_resolved'&&x.card===card),amount=Math.floor((burst?burst.amount:0)/1000);
    /* a Finale of +9 Hype or more: its side's other acts on that stage cheer, 60 ms apart */
    if(amount>=9)actsOn(i,side,q=>q.uid!==g.uid).forEach((q,n)=>at(.5+n*.06,()=>drawn(q,'cheer')));
    if(card==='confetti_kid'){glow(g.cx,g.head,50,'white',{life:.25});confetti(g.cx,g.head,30,{v0:180,v1:320,spread:.5});streamers(g.cx,g.head,6,['red','blue','gold']);return crowdPop(i,side,g.cx,g.head-10,amount||9,{delay:.5,plaque:false})+.3;}
    if(card==='cannonball_coyote'){
      at(.42,()=>{impact(g.cx+g.s*.2,g.head,{size:1.1,stop:70,shake:4,dust:0});add({k:'fx-flare',x:g.cx+g.s*.2,y:g.head,w:g.e*1.6,life:.3,z:44,blend:'lighter',a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:g.cx+g.s*.2,y:g.head-4,w:g.s,life:.7,z:40,tint:COL.grey,mix:.6,s:[[0,.3],[1,1.6,'out']],a:[[0,.9],[1,0]]});
        smoke(g.cx+g.s*.2,g.head-4,5,{tint:'grey',mix:.3,spread:70,vy0:-40,vy1:-10,must:true});
        const st=stageBox(i);rocket(g.cx,g.head,g.cx+R(-10,10),Math.max(-OY+18,(st?st.y:40)-20),{dur:.45,i});decal(i,'scorch',g.cx,g.feet,g.s*1.3,5);});
      at(.9,()=>crowdPop(i,side,g.cx,g.head-10,amount||24,{plaque:false}));return 3;}
    if(card==='strongman_otter'){
      at(.32,()=>{impact(g.cx,g.feet-3,{size:1.2,fy:g.feet,shake:4,dust:4});add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.8,life:.6,z:2,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});});
      const mv=G0.find(x=>x.type==='act_moved');if(mv){const q=stoodAt(mv.uid);if(q)at(.6,()=>move(q,mv.stageIdx,q.side));}
      return 2.6;}
    if(card==='phoenix_chick'){
      // A resolved Finale can arrive before the next snapshot. Wait for the actual reborn unit to choose a tile.
      const wings=g.card===card&&abilityOn();
      reborn.push({side,stageIdx:i,g,t:T,wings});
      return wings?abilityLife.fire:rebirth(g,0,true);
    }
    if(card==='ghost_conductor'){
      const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card);
      add({k:'fx-flare',x:g.cx+g.s*.3,y:g.head,w:30,life:.4,z:44,blend:'lighter',a:[[0,1],[1,0]]});
      enc.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<4;k++)add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:10,life:.7,delay:.2+n*.15+k*.05,z:44,flying:true,
        path:u=>[g.cx+(q.cx-g.cx)*u+Math.sin(u*9+k)*6,(1-u)**2*g.head+2*(1-u)*u*(Math.min(g.head,q.head)-40)+u*u*q.head],pe:'io',a:[[0,0],[.1,1],[.9,1],[1,0]]});
        encore(q,{delay:.9+n*.15});});
      return 2.4+enc.length*.15;}
    if(card==='fireworks_tower'){
      const PAL=[[[255,214,90],[255,120,160]],[[110,210,255],[255,214,90]]],st=stageBox(i);
      const cs=G0.filter(x=>x.type==='act_cut'&&x.card===card),hit=cs.map(x=>geoOf(x.uid)).filter(Boolean);
      // A blocked Cut keeps the shield response. Never paint a portrait on a protected or unrelated body.
      if(g.card===card&&hit.length&&hit.length===cs.length&&hit.every(q=>q.i===i&&q.side!==side)
        &&!cs.some(x=>/absorbed=[1-9]/.test(x.detail||''))){
        const c=abilityCue('stars',g);
        if(c){
          c.targets=hit.map(q=>Object.assign(abilityPose({},q,c.unit),{uid:q.uid}));
          hit.forEach((q,n)=>cut(q,cs[n].amount,{delay:.475+.2*n/Math.max(1,hit.length-1)}));
          return c.life;
        }
      }
      /* Its Finale Cuts every act of the other side on this stage, so its rockets burst over the acts it Cuts, in their
         half (a rival's over yours: 2026-11-25, its bursts had gone off over the rival's own acts while its Cuts hit
         yours), big and inside the stage (the canvas's effects review fix: tiny dots and small rings in the thin sky
         band barely read). With nothing of the other side's on the stage it Cuts nothing, and nothing flies into the
         other half: its rockets pop small over the tower itself, in its own half, a rival's in its red (owner,
         2026-11-28: "Opponent's card ends and my stage explodes? Why?"; a rival's tower on a stage where you had no
         act burst its five big fireworks over your empty half). */
      if(!cs.length){const h=halfOf(i,side),pal=side==='rival'?[COL.rival,[255,190,200]]:[[255,214,90],[255,240,200]];
        for(let k=0;k<3;k++)at(.1+k*.16,()=>{smoke(g.cx+(k-1)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
          rocket(g.cx+(k-1)*4,g.head,g.cx+(k-1)*g.s*.32,clamp(g.head-R(10,26),h.y+14,h.y+h.h-14),{dur:.32,pal,i,n:10,trace:'tower-dud'});});
        return 2;}
      const vh=halfOf(i,side==='rival'?'you':'rival');
      for(let k=0;k<5;k++)at(.1+k*.12,()=>{smoke(g.cx+(k-2)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
        /* each act it Cuts takes a burst in turn (the first round right over its head, the next ones beside it); an act
           already gone from the board leaves the burst spread over its half as before */
        const q=hit.length?hit[k%hit.length]:null,far=st?st.w*R(.25,.6):0;
        const x1=q?clamp(q.cx+(k<hit.length?0:R(-.5,.5)*q.s),vh.x+10,vh.x+vh.w-10):(st?st.x+st.w*.18:g.cx-40)+k*((st?st.w:100)*.64)/4;
        const y1=q?clamp(q.head-R(6,26),vh.y+12,vh.y+vh.h-12):st?(side==='rival'?st.y+st.h-far:st.y+far):40;
        rocket(g.cx+(k-2)*4,g.head,x1,y1,{dur:.5,pal:PAL[k%2],i,big:true,trace:'tower'});});
      at(1.1,()=>cs.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<3;k++)add({k:'fx-sparkle-gold',x:q.cx+R(-q.s*.4,q.s*.4),y:q.y-50-R(0,30),w:R(6,9),vy:R(140,200),life:.45,delay:n*.08+k*.03,z:40,blend:'lighter',a:[[0,1],[1,.3]],cos:true});
        cut(q,x.amount,{delay:.4+n*.08});}));
      return 2.8;}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});
    if(amount>0)return crowdPop(i,side,g.cx,g.head-10,amount,{plaque:false});
    return .6;
  }

  /* ---------- THE CELEBRATIONS ----------
     (owner, 2026-12-12 11:13 UTC, on the graphics headroom demo: "I like knockout and win confetti. Include both in this
     wave if there's no performance loss") The GPU Surface draws them at the top of its scene (rivals-route-gpu.js, THE
     CELEBRATIONS), where its switch has them on: 'win' at your Ovation, from its won stage's crown point, and 'ko' where
     your glove knocks out a rival's act, at the strike. Nothing more on today's canvases (no surface, or one with no
     celebrate), under Reduce Motion (decoration, D-162), for the rival's Ovation (D-204: told, not celebrated) or for any
     other exit. The suites read what played (stats().celebrated). */
  function celebrate(kind,x,y){
    const s=o.surface;
    if(rm||!s||typeof s.celebrate!=='function')return false;
    let on=false;try{on=s.celebrate(kind,{x,y})===true;}catch(_){on=false;}
    if(on){stats.celebrated.push({kind,t:+T.toFixed(3),x:+x.toFixed(1),y:+y.toFixed(1)});if(stats.celebrated.length>16)stats.celebrated.shift();}
    return on;
  }
  /* THE OVATION STORM (owner, 15 Dec 2026: "never-seen-before effects on strong phones"; rivals-route-gpu.js, THE
     OVATION STORM): at your Ovation's flare, a column of light out of the won stage's floor, drawn in onto a ring about
     its crown point and thrown out at the curtain's slam, by the GPU Surface (on WebGPU where the phone has it and the
     board holds 30 with it, else the same storm simpler on WebGL). Its light is kept off every performer: the board's
     acts' boxes (each act's figure box where the board gives it), the nearest to the crown first. Nothing on today's
     canvases, under Reduce Motion (decoration, D-162), or for the rival's Ovation (D-204). The suites read what played
     (stats().stormed). */
  function storm(i,c,st){
    const s=o.surface;
    if(rm||!s||typeof s.storm!=='function')return '';
    const keep=[];
    for(const q of acts.values()){
      const g=geoOf(q.uid);
      if(g&&g.w>0&&g.h>0)keep.push({x:g.cx-g.w/2,y:g.feet+2-g.h,w:g.w,h:g.h,d:Math.hypot(g.cx-c.x,g.cy-c.y)});
    }
    keep.sort((a,b)=>a.d-b.d);
    let form='';
    try{form=s.storm({x:c.x,y:c.y,box:{x:st.x,y:st.y,w:st.w,h:st.h},keep:keep.slice(0,16).map(k=>({x:k.x,y:k.y,w:k.w,h:k.h}))})||'';}catch(_){form='';}
    if(form){stats.stormed.push({form,t:+T.toFixed(3),i,keep:Math.min(16,keep.length)});if(stats.stormed.length>8)stats.stormed.shift();}
    return form;
  }
  /* a moment decided ahead of its strike ('ko': its exit starts): the Surface readies it (the knockout's target) */
  function celebrateSoon(kind){
    const s=o.surface;
    if(rm||!s||typeof s.celebrateSoon!=='function')return false;
    try{return s.celebrateSoon(kind)===true;}catch(_){return false;}
  }

  /* ---------- the stage and the match ---------- */
  function ovation(i,side){
    const yours=side==='you',c=crowdAt(i),st=stageBox(i);if(!st)return 0;
    /* the flash lights the stage itself, its whole floor at once (the canvas's effects review fix: it had been a soft
       round blob on the crown line) */
    hitStop(80);
    add({x:st.x,y:st.y,life:.36,z:54,blend:'lighter',big:true,a:[[0,yours?.62:.5],[1,0]],draw(cc){cc.beginPath();if(cc.roundRect)cc.roundRect(0,0,st.w,st.h,Math.min(22,st.w*.2));else cc.rect(0,0,st.w,st.h);cc.fillStyle=yours?'rgb(255,246,220)':'rgb(242,51,79)';cc.fill();}});
    /* no bulbs race round the rail to the crown (D-213, 2026-11-25: no light bulb on a park stage) */
    /* its side wins a stage: every act of that side on the other open stages cheers, 60 ms apart (the won stage's own are
       under its curtain) */
    {const open=new Set(openStages());let n=0;for(const q of acts.values())if(q.side===side&&q.stageIdx!==i&&open.has(q.stageIdx)&&!q.entering){const g=geoOf(q.uid);if(g){const k=n++;at(.45+k*.06,()=>drawn(g,'cheer'));}}}
    /* The rival's is told, not celebrated (D-204): its red flash, the crown landing with a thud; no flare, no confetti, no
       fireworks, no roses, no gold stars. */
    if(yours){
      at(.45,()=>{add({k:'fx-flare',x:c.x,y:c.y,w:80,life:.5,z:44,blend:'lighter',s:[[0,.2],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:c.x,y:c.y,w:40,life:.5,z:43,blend:'lighter',tint:COL.gold,mix:.5,s:[[0,.4],[1,2.2,'out']],a:[[0,1],[1,0]]});
        sparkles(c.x,c.y,12,{v0:60,v1:150,g:80});
        /* and, with its flare, the GPU Surface's win confetti from the crown point (THE CELEBRATIONS) and its storm
           (THE OVATION STORM) */
        celebrate('win',c.x,c.y);storm(i,c,st);});
      at(.55,()=>{for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<c.x,dir=-PI/2+(lft?.55:-.55);
        add({k:'confetti-cannon',x:fx,y:c.y,w:20,life:1.1,z:48,sx:lft?1:-1,s:[[0,0],[.12,1.2,'back'],[.2,1],[.85,1],[1,0]]});
        confetti(fx,c.y-8,12,{dir,spread:.5,v0:180,v1:300});streamers(fx,c.y-8,3,['blue','gold'],{dir});}
        /* roses tossed up inside the stage, gone before the curtain closes over it (the canvas since v63: they fell in
           from above the stage and lay on the closed curtain) */
        for(let k=0;k<9;k++)add({k:'rose',x:st.x+R(14,st.w-14),y:st.y+R(30,80),w:20,vy:R(-120,-60),vx:R(-20,20),ay:260,vr:R(-3,3),floor:st.y+R(80,st.h-60),bounce:.1,life:.85,delay:R(0,.2),z:47,a:[[0,0],[.1,1],[.75,1],[1,0]],flying:true});});
      at(.7,()=>{for(let k=0;k<3;k++)rocket(c.x+(k-1)*22,st.y+10,c.x+(k-1)*34,Math.max(-OY+18,st.y-R(10,48)),{dur:.5,delay:k*.12,i});});
    }
    /* 1.20: the rival's acts on the stage fade in gold dust (the silent retire), from where they last stood. */
    const gone=[...lastGeo.values()].filter(g=>g.i===i&&g.side===other(side));
    /* the rival's Ovation closes its curtain sooner: the dust goes before it closes (the canvas's effects review fix: it
       glittered on the closed curtain) */
    at(yours?1.2:.42,()=>gone.slice(0,12).forEach(g=>add({k:'fx-gold-dust',x:g.cx,y:g.cy,w:g.s,vy:-24,life:yours?.8:.6,z:34,blend:'lighter',a:[[0,1],[1,0]],cos:true})));
    /* (over its own closed curtain: THE CURTAIN OVER ITS STAGE) The crown's slam and its gold glow, and nothing rises
       out of it: no gold stars fly from the crown up to the HUD's phase label or clock (owner, 2026-12-16, on the live
       board: "When you win a stage, a couple of stars come out of the seal and go up. Remove them altogether"; they had
       flown 0.3 s after the slam, eight in a row, about 1 s). */
    at(yours?2.7:1.65,()=>overCurtain(()=>{
      cue('slam');impact(c.x,c.y,{size:yours?1.3:1,shake:yours?4:2,dust:3,ring:false,tint:yours?null:'rival'});
      if(yours)glow(c.x,c.y,120,'gold',{life:.5});
    }));
    return yours?4:2.6;
  }
  /* D-209 (a match prints no long text; beside the clock only the phase and, above 1, its speed): a new phase is the
     HUD's own phase label beside the clock, already turned to its new name by the game, swelling with a glow (the
     canvas's phasePop), never a banner across the board. Its speed chip swells with it, the two as one: about the middle
     of the pair, each from where it stands in it (2026-11-30's live matches, 360 px: each swelling about its own middle,
     the label's end grew over the chip beside it: "MAIN EVEN" over its "x2"); a label alone, about its own middle. */
  function phasePop(red){
    if(rm)return;
    const col=red?'#ff4d6d':'#ffd65a',els=[];
    for(const sel of ['#m-phase','#m-emult']){
      let el=null;try{el=root.querySelector&&root.querySelector(sel);}catch(_){el=null;}
      if(!el||typeof el.animate!=='function'||(sel==='#m-emult'&&el.style.display==='none'))continue;
      els.push(el);
    }
    let org=null;
    if(els.length>1){try{const rs=els.map(el=>el.getBoundingClientRect());
      if(rs.every(r=>r.width>0)){const mid=(Math.min(...rs.map(r=>r.left))+Math.max(...rs.map(r=>r.right)))/2;org=rs.map(r=>((mid-r.left)/r.width*100).toFixed(2)+'% 50%');}}catch(_){org=null;}}
    els.forEach((el,k)=>{const o=f=>org?Object.assign(f,{transformOrigin:org[k]}):f;
      try{el.animate([o({scale:'1',filter:'none'}),o({scale:'1.35',filter:'drop-shadow(0 0 10px '+col+') brightness(1.3)',offset:.3}),o({scale:'1',filter:'none'})],{duration:900,easing:'ease-out'});}catch(_){}});
  }
  function phaseBanner(text,kind){
    if(kind==='overtime'){phasePop(true);for(let k=0;k<3;k++)at(.4+k*.8,()=>tidesFlash('rival',.7));return 2.8;}
    if(kind==='grand_finale'){phasePop(false);for(let k=0;k<3;k++)at(.3+k*.62,()=>tidesFlash('gold',.45,true));
      for(let k=0;k<6;k++)at(.5+k*.25,()=>{const i=k%3,st=stageBox(i);if(st)fireworks(st.x+st.w/2+R(-20,20),{i});});clockGlow(true,.7);return 2.8;}
    phasePop(false);at(.35,()=>tidesFlash('gold',.5));
    at(.5,()=>{const a=stageBox(0),b=stageBox(2);if(a)fireworks(a.x+a.w/2,{i:0});if(b)fireworks(b.x+b.w/2,{i:2,delay:.2});
      const e=anchors.energy;if(e)add({k:'fx-glow',x:e.x+e.w/2,y:e.y+e.h/2,w:e.w*1.1,life:.5,z:56,blend:'lighter',tint:COL.violet,mix:.8,sy:.25,a:[[0,.8],[1,0]]});});
    return 2.4;
  }
  /* The clock pulses (the last ten seconds; the Grand Finale's rim): a glow round the HUD's clock, whose digits are
     the document's and stay as they are. */
  function clockGlow(big,life){
    const c=anchors.clock;if(!c)return;
    const x=c.x+c.w/2,y=c.y+c.h/2,w=Math.max(c.w,c.h)*(big?2.6:1.9);
    add({k:'fx-glow',x,y,w,life:life||.4,z:56,blend:'lighter',tint:big?COL.rival:COL.gold,mix:.85,s:rm?1:[[0,.6],[.3,big?1.2:1.05,'out'],[1,1]],a:[[0,big?.95:.7],[1,0]],must:true});
    if(big)add({k:'fx-ring',x,y,w:w*.7,life:.45,z:56,blend:'lighter',tint:COL.rival,mix:.7,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]]});
  }
  function nearCrowd(i,side){tideGlow(i,side,side,{life:1.6,pulse:1.9,a:[[0,0],[.1,1],[.85,1],[1,0]]});return 1.6;}

  /* ---------- the card and aim, and the Energy (the plan's "Card and aim" rows and its Energy row, 2026-11-23) ----------
     The canvas's fx.js card-affordable, card-drawn, drag-aim, illegal, no-energy and energy, which until 2026-11-23 played
     only on the canvas (open-items-2026-11-23.md). The hand, the lifted card and the Energy bar are the document's (the
     HUD), as on the canvas's own board; rivals.js hands this view the game's moments (Match.parkHud): a card the bar has
     just paid for, the card a play draws on its way from the NEXT well to its slot, a drag aimed at a stage or a body
     (and the end of it), a drag over a body the card cannot take, a play the Energy cannot pay for, and segments of the
     bar lit. Each draws what the canvas draws there, in the document's own boxes; nothing here decides a play, a target
     or what the player is told. Under Reduce Motion the canvas's still impact frame stands for 0.5 s and nothing flies,
     shakes or sweeps. */
  let aim=null,aimRing=null;
  const nodeIn=sel=>{try{return root.querySelector?root.querySelector(sel):null;}catch(_){return null;}};
  function handSlot(slot){const box=nodeIn('#m-hand'),n=box&&box.children?box.children[slot]:null,r=n?rectIn(n):null;return r?{node:n,r}:null;}
  /* the card's own rounded corner (an older WebKit has no roundRect) */
  function roundBox(c,x,y,w,h,r){c.beginPath();if(typeof c.roundRect==='function'){c.roundRect(x,y,w,h,r);return;}c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  /* a document node's own pulse, as the canvas animates its HUD's (never under Reduce Motion) */
  function nodePulse(el,frames,o){if(rm||!el||typeof el.animate!=='function')return false;try{el.animate(frames,o);return true;}catch(_){return false;}}
  /* Card becomes affordable: a gold shine sweeps across the card's frame (clipped to it), and its cost tab pulses once. */
  function hudAffordable(o){
    const h=handSlot(Number(o&&o.slot));if(!h)return 0;
    const r=h.r,k=r.w/79;
    const shine=add({x:r.x,y:r.y,life:.55,z:56,ext:r.w*1.5,trace:'hud-shine',draw(c,p,u){c.save();roundBox(c,0,0,r.w,r.h,9*k);c.clip();c.globalCompositeOperation='lighter';c.translate((-30+u*140)*k,40*k);c.rotate(-.9);sprite(c,'fx-ray',80*k,.5,.5,COL.warm,.6);c.restore();}});
    if(shine&&rm)shine.uFix=.45;
    nodePulse(h.node.querySelector('.energy-cost-badge'),[{scale:'1',filter:'brightness(1)'},{scale:'1.35',filter:'brightness(1.5)',offset:.4},{scale:'1',filter:'brightness(1)'}],{duration:420,delay:300,easing:'ease-out'});
    return .9;
  }
  /* Card drawn: it flies out of the NEXT well into its slot (the document's card, which flips on its way: rivals.js
     paintDrawProxyAt) with a sparkle trail, and lands in a gold glow with a few sparkles. o: the flight as rivals.js
     flies it, in the screen's px (the well's and the slot's boxes, its length and its lift). */
  function hudDrawn(o){
    if(!o)return 0;
    const b=measure(board),ms=Math.max(.1,(Number(o.ms)||300)/1000),lift=Number(o.lift)||26,k=(Number(o.toSize)||79)/79;
    const fx=o.fromX-b.left+o.fromSize/2,fy=o.fromY-b.top+o.fromSize/2,tx=o.toX-b.left+o.toSize/2,ty=o.toY-b.top+o.toSize/2;
    if(![fx,fy,tx,ty].every(Number.isFinite))return 0;
    const flight=u=>{const e=1-Math.pow(1-u,3);return [fx+(tx-fx)*e,fy+(ty-fy)*e-Math.sin(PI*u)*lift];};
    add({x:fx,y:fy,life:ms,z:56,tick(p,dt,u){const q=flight(u);p.x=q[0];p.y=q[1];sparkles(p.x,p.y,1,{v0:10,v1:30,l0:.3,l1:.5,w0:5,w1:8,z:57});},draw(){}});
    at(rm?0:ms,()=>{glow(tx,ty,80*k,'gold',{life:.3,peak:.6,z:57,trace:'hud-landing'});sparkles(tx,ty-30*k,6,{v0:30,v1:70,z:57});});
    return ms+.5;
  }
  /* Drag and aim: aimed at a stage, white bulbs chase round your half of its rail (aimChase, every 1.1 s while the aim
     holds); aimed at a body, a gilded ring lies under it (statusList, while the aim holds). o: {stage, uid}, or null when
     the drag ends or aims at nothing. Answers whether the aim changed. */
  function aimTo(o){
    const stage=o&&Number.isInteger(o.stage)&&o.stage>=0?o.stage:-1,uid=o&&o.uid!=null&&o.uid!==''?String(o.uid):null;
    if(stage<0&&!uid){const was=!!aim;aim=null;return was;}
    if(aim&&aim.stage===stage&&aim.uid===uid)return false;
    aim={stage,uid,t0:T,chaseAt:T};
    return true;
  }
  function aimChase(){
    if(!aim||aim.stage<0||rm||T<aim.chaseAt)return;
    aim.chaseAt=T+1.1;
    const i=aim.stage,P=rail(i,'you');if(!P)return;
    effect('hud:aim-chase',i,()=>{
      for(const path of P)for(let k=0;k<10;k++)add({x:0,y:0,life:1.1,delay:.2+k*.06,z:39,blend:'lighter',a:[[0,0],[.1,1],[.9,1],[1,0]],chase:true,
        tick(p){const q=railAt(path,3+Math.round((p.age*240%path.L)/7.5)*7.5);p.x=q[0];p.y=q[1];},
        draw(c){sprite(c,'fx-glow',11,.5,.5,COL.white,1);sprite(c,'fx-glow',5);}});
      return 1.1;
    });
  }
  /* Illegal target: the aim ring under the body shakes, dims and slides off it; a Sneak act's shadow wisp thickens. */
  function hudIllegal(o){
    const g=o?geoOf(o.uid):null;if(!g)return 0;
    const r=acts.get(String(o.uid)),cx=g.cx,fy=g.feet-1;
    add({k:'aim-ring-red',x:cx,y:fy,w:g.s*1.25,life:.9,z:1,trace:'hud-illegal',a:[[0,1],[.5,.9],[1,0]],
      tick(p){p.x=cx+Math.sin(p.age*60)*3*Math.max(0,1-p.age*2)+Math.max(0,p.age-.45)*40;p.y=fy;}});
    if(r&&r.sneak)add({k:'sneak-wisp-1',x:cx,y:g.feet-2,w:g.s*1.3,life:1,z:3,a:[[0,0],[.2,1],[1,0]],sy:[[0,1],[.4,1.6]]});
    return 1;
  }
  /* Not enough Energy: the card shakes, and each empty segment of the bar flashes red twice (its own track, and a red
     light over it). o: {slot, whole}: the card refused and the whole Energy the bar holds. */
  function hudNoEnergy(o){
    const h=handSlot(Number(o&&o.slot));
    if(h)nodePulse(h.node,[0,-5,5,-4,4,-2,0].map(x=>({translate:x+'px 0'})),{duration:360,easing:'linear'});
    const pips=nodeIn('#m-epips');if(!pips)return h?.4:0;
    const whole=Math.max(0,Math.floor(Number(o&&o.whole)||0));
    for(let k=whole;k<pips.children.length;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      add({k:'fx-glow',x:q.x+q.w/2,y:q.y+q.h/2,w:q.w*2.1,sy:.62,life:.54,z:56,trace:'hud-noenergy',blend:'lighter',tint:COL.rival,mix:.9,a:[[0,0],[.1,.95],[.42,.12],[.58,.95],[1,0]]});
      nodePulse(seg,[{backgroundColor:'#b3264d',offset:.4}],{duration:270,iterations:2});
    }
    return .6;
  }
  /* Energy: each segment that lights sparks, and a full bar shimmers. o: {from, whole, max}: the segments from..whole-1
     have just lit. */
  function hudEnergy(o){
    const pips=nodeIn('#m-epips');if(!pips)return 0;
    const from=Math.max(0,Math.floor(Number(o&&o.from)||0)),whole=Math.min(pips.children.length,Math.floor(Number(o&&o.whole)||0)),max=Number(o&&o.max)||pips.children.length;
    if(!(whole>from))return 0;
    let n=0;
    for(let k=from;k<whole;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      const x=q.x+q.w/2,y=q.y+q.h/2;
      at(n++*.08,()=>{sparkles(x,y,4,{tint:COL.violet,v0:20,v1:60,l1:.5,z:57});glow(x,y,22,'violet',{life:.3,z:57,trace:'hud-spark'});nodePulse(seg,[{filter:'brightness(1)'},{filter:'brightness(1.9)'},{filter:'brightness(1)'}],{duration:300});});
    }
    if(whole>=max){
      const a=rectIn(pips.children[0]),z=rectIn(pips.children[pips.children.length-1]);
      if(a&&z){const w=z.x+z.w-a.x;at(n*.08+.35,()=>{const sh=add({x:a.x,y:a.y,life:.7,z:57,ext:w+60,trace:'hud-shimmer',
        draw(c,p,u){c.save();roundBox(c,0,0,w,a.h,5);c.clip();c.globalCompositeOperation='lighter';c.translate(-30+u*(w+60),a.h/2);c.rotate(-.5);sprite(c,'fx-ray',60,.5,.5,COL.violet,.4);c.restore();}});
        if(sh&&rm)sh.uFix=.5;});}
    }
    return n*.08+1;
  }
  const HUD=Object.freeze({affordable:hudAffordable,drawn:hudDrawn,illegal:hudIllegal,'no-energy':hudNoEnergy,energy:hudEnergy});
  function hud(kind,o){
    if(dead||!G)return false;
    if(kind==='aim'){if(aimTo(o))effect('hud:aim',aim?(aim.uid||'stage '+aim.stage):'none',()=>.2);return true;}
    const fn=Object.prototype.hasOwnProperty.call(HUD,kind)?HUD[kind]:null;if(!fn)return false;
    let d=0;effect('hud:'+kind,o&&(o.uid!=null?o.uid:o.slot!=null?o.slot:o.whole!=null?o.whole:'')||'',()=>(d=fn(o)||0));
    return d>0;
  }

  /* ---------- THE SHOW LIGHTS (rivals-route-gpu.js) ----------
     The GPU Surface that draws any of them (its showOn) is told Reduce Motion, the stages' boxes (the board's stageClip),
     each stage's newest card and the stages won, whenever any of them changes; it draws none before (today's canvases
     have no showLights). A stage's newest card (owner, 2026-12-14 06:53 UTC: "Let's have the Stage beams shine on the
     newest (most recently added) card played on the stage"): the act on it first seen last, either side's (a rival's
     card held back until it spawns counts from then), at its middle at rest as the aim reads it (restOf: it follows a
     slide to a new tile), else its tile's middle (a card drawn as its picture). With it, its floor: where its feet stand
     on its floor light or its podium (restOf's feet; a picture's foot, else) and how wide its tile is there, as the beam
     lands there, behind the performer (THE LIGHT BEHIND THE PERFORMER, rivals-route-gpu.js). Read each frame, told only
     on a change.
     A stage a lesson holds back (lessonHide: the First Show's side stages until M5, THE LESSON'S REVEAL) is told with no
     box, so no lamp lights it: until 16 Dec 2026 its beam shone on the bare ground where nothing of the stage is drawn,
     on both sides of the lesson's one stage. Its box is told on the frame it arrives. */
  function showTell(moved){
    const s=o.surface;if(!s||!s.showOn||typeof s.showLights!=='function')return;
    const first=showTold===null,N=showTold||(showTold=new Float64Array(1+3*6).fill(NaN)),m=lastM,nw=showNew;
    let changed=first||N[0]!==(rm?1:0);N[0]=rm?1:0;
    nw[0]=nw[1]=nw[2]=null;
    for(const a of acts.values()){const i=a.stageIdx;if(i>=0&&i<3&&(nw[i]===null||a.born>=nw[i].born))nw[i]=a;}
    const hid=(lessonHide.includes(0)?1:0)|(lessonHide.includes(1)?2:0)|(lessonHide.includes(2)?4:0),hidMoved=hid!==showHid;showHid=hid;
    for(let i=0;i<3;i++){
      /* (the boxes move only with the board's layout, and with the stages a lesson holds back) */
      if(moved||first||hidMoved){
        const b=hid&(1<<i)?null:pv('stageClip',i)||null,w=showBox[i];
        if(!b!==!w||b&&(b.x!==w.x||b.y!==w.y||b.w!==w.w||b.h!==w.h||b.r!==w.r))changed=true;
        showBox[i]=b;
      }
      const r=nw[i],st=m&&m.stages&&m.stages[i];
      let x=0,y=0,h=0,f=0,fw=0,u='';
      if(r){
        const a=pv('restOf',r.uid);
        if(a&&Number.isFinite(a.cx)&&Number.isFinite(a.cy)){x=a.cx;y=a.cy;h=Number(a.s)||0;u=r.uid;f=Number.isFinite(a.feet)?a.feet:y+h/2;fw=Number(a.w)>0?Number(a.w):h;}
        else{const q=pv('tileNow',r.uid);if(q&&Number.isFinite(q.x)&&Number.isFinite(q.y)){x=q.x+q.w/2;y=q.y+q.h/2;h=q.h*.6;u=r.uid;f=y+h/2;fw=q.w;}}
      }
      const k=1+i*6,X=Math.round(x*4)/4,Y=Math.round(y*4)/4,Hh=Math.round(h*4)/4,F=Math.round(f*4)/4,FW=Math.round(fw*4)/4,won=st&&st.closed?1:0;
      if(N[k]!==X||N[k+1]!==Y||N[k+2]!==Hh||N[k+3]!==F||N[k+4]!==FW||N[k+5]!==won||showUid[i]!==u){N[k]=X;N[k+1]=Y;N[k+2]=Hh;N[k+3]=F;N[k+4]=FW;N[k+5]=won;showUid[i]=u;changed=true;}
    }
    if(!changed)return;
    const targets=showUid.map((u,i)=>u?{x:N[1+i*6],y:N[2+i*6],s:N[3+i*6],f:N[4+i*6],w:N[5+i*6],uid:u}:null);
    try{s.showLights({rm,stages:showBox.slice(),targets,closed:[N[6]===1,N[12]===1,N[18]===1]});}catch(_){}
  }

  /* ---------- reading the projection ---------- */
  function ingest(m,S){
    const first=!primed;primed=true;
    const clock=Number(S.clockMs)||Number(m.clockMs)||0;lastClock=clock;
    const pnow=presentationNow();
    /* The bodies: who is new, who left, and the statuses each holds. */
    const liveIds=new Set(),entrants=[],all=new Set();
    const unseen=S&&S.unseen instanceof Set?S.unseen:null;
    for(const a of (m.acts||[])){
      /* a rival's card still spawning is not on the board yet (owner, 2026-11-25: "we never have spawning state for
         rival cards"): it is first seen, and makes its entrance, the frame it spawns */
      if(!a||a.pending)continue;const uid=String(a.uid);all.add(uid);
      if(unseen&&unseen.has(uid)){held.add(uid);continue;}
      liveIds.add(uid);
      let r=acts.get(uid);
      /* a card held back is revealed at its settle (rivals.js noteRivalUnseen); the snapshot that shows it may hold it
         settled already (a display clock behind the server's), and it still comes on with its entrance, unless it
         settled long before it could be drawn (a page in the background) */
      const wasHeld=held.delete(uid)&&!(clock-(Number(a.settleAt)||0)>STALE_MS);
      if(!r){r={uid,born:T,iceAt:undefined};acts.set(uid,r);if(!first&&(a.entering||wasHeld||a.actKey==='phoenix_reborn'&&abilityOn()))entrants.push(r);}
      const card=String(a.cardId||''),wasFrozen=r.frozenUntil>clock,wasStartled=r.startledUntil>clock,wasStage=r.stageIdx;
      if(card==='kraken_tank'&&!armPic&&!abilityOn())wantArm();
      Object.assign(r,{side:a.owner==='you'?'you':'rival',stageIdx:Number(a.stageIdx)||0,cardId:card,type:a.type==='attraction'?'attraction':'performer',huge:!!a.huge,
        chick:a.actKey==='phoenix_reborn',unit:!!a.actKey&&a.actKey!==card,entering:!!a.entering,settleAt:Number(a.settleAt)||0,frozenUntil:Number(a.frozenUntil)||0,startledUntil:Number(a.startledUntil)||0,
        shieldMs:Number(a.shieldMs)||0,sneak:!!a.sneak,slip:!!a.slipReady,low:!a.entering&&Number(a.showMs)>0&&Number(a.showMs)<=3000,
        steps:a.traits?Number(a.traits.steps)||0:0,lit:a.traits?Number(a.traits.lit)||0:0,ampSource:!!(a.traits&&a.traits.ampSource),rate:Number(a.rate)||0});
      const frozen=r.frozenUntil>clock,startled=r.startledUntil>clock;
      /* moved to another stage: its row stays back until its move plays (move() then holds it to the landing) */
      if(!first&&wasStage!==undefined&&wasStage!==r.stageIdx)holdRows([r],MOVE_ROWS_S);
      if(frozen&&!wasFrozen){if(first)r.iceAt=T-1;else{const d=rm?0:r.pendingIce||0;r.pendingIce=0;effect('freeze',uid,()=>{freezeOnset(r,d);return d+.5;});}}
      else if(!frozen&&wasFrozen&&!first)effect('thaw',uid,()=>{thaw(r);return .8;});
      if(startled&&!wasStartled&&!first){const d=rm?0:r.startleDelay||0;r.startleDelay=0;effect('startle',uid,()=>{startleOnset(r,d);return d+.5;});}
      if(r.steps>0&&r.lit>=r.steps&&r.litTop!==true&&!first){r.litTop=true;effect('crescendo-top',uid,()=>{const g=geoOf(uid);if(!g)return 0;add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.4,life:.45,z:44,blend:'lighter',s:[[0,0],[.3,1.2,'out'],[1,.7]],a:[[0,1],[1,0]]});glow(g.cx,g.head,g.e*2,'gold',{life:.5});
        for(let k=0;k<10;k++){const an=k/10*TAU;add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:11,vx:Math.cos(an)*90,vy:Math.sin(an)*60,drag:2.5,life:.9,z:44,a:[[0,1],[.7,1],[1,0]],flying:true});}return 1;});}
      if(r.lit<r.steps)r.litTop=false;
    }
    for(const uid of held)if(!all.has(uid))held.delete(uid);
    /* The board measured at this pass (S.G) still holds the bodies that just left; keep where they stood. */
    const gone=[];for(const [uid,r] of acts)if(!liveIds.has(uid)){gone.push(r);acts.delete(uid);rowsUntil.delete(uid);}
    for(const [uid,g] of lastGeo)if(!liveIds.has(uid)&&!gone.some(r=>r.uid===uid)&&g._seen!==undefined&&T-g._seen>6)lastGeo.delete(uid);
    for(const g of lastGeo.values())if(liveIds.has(g.uid))g._seen=T;
    /* Pending casts: each the server's play of a Trick, played once from first sight. */
    const castIds=new Set();
    for(const p of (m.pending||[])){
      if(!p||p.kind!=='trick')continue;
      const key='cast:'+p.owner+':'+p.seq+':'+p.cardId;castIds.add(key);
      if(casts.has(key))continue;
      const c0={key,cardId:String(p.cardId||''),owner:p.owner==='you'?'you':'rival',stageIdx:Number(p.stageIdx)||0,aimUid:p.aim&&p.aim.type==='unit'?String(p.aim.uid):null,level:Number(p.level)||0,dueClock:Number(p.at)||clock,seenT:T,done:false,pendingNow:true};
      casts.set(key,c0);
      if(first||c0.dueClock<clock-200){c0.done=!!first;continue;}
      castTrick(c0);
    }
    for(const [k,c0] of casts){c0.pendingNow=castIds.has(k);if(!c0.pendingNow){c0.goneT=c0.goneT===undefined?T:c0.goneT;if(c0.done||T-c0.goneT>2){rmFade(c0);casts.delete(k);}}}
    /* The server's events of this pass, moment by moment (one boundary shares its time_ms). */
    const fresh=[];
    for(const e of (m.traitEvents||[])){
      if(!e||!e.id||seen.has(e.id))continue;markSeen(e.id);
      if(first)continue;
      if(e.receivedAt&&pnow-e.receivedAt>STALE_MS)continue;
      fresh.push(e);
    }
    const groups=new Map();for(const e of fresh){const k=e.timeMs;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e);}
    const departures=new Map((m.departures||[]).filter(d=>d&&d.reason==='bow-out').map(d=>[String(d.instanceId),d]));
    for(const G0 of groups.values())boundary(G0,departures,gone);
    syncDisco(first);
    /* Bodies that left with no act_died this pass are a won stage's silent retire or a move (the Ovation draws the one). */
    /* The entrants, a crew's members together. */
    if(entrants.length){
      const crews=new Map();
      for(const r of entrants){const k=(r.chick?r.uid:r.cardId)+'@'+r.settleAt+'@'+r.side;if(!crews.has(k))crews.set(k,[]);crews.get(k).push(r);}
      for(const list of crews.values()){
        const r=list[0];
        const comes=(kind,fn)=>effect(kind,r.uid,fn);
        if(list.length>1&&r.type!=='attraction'){comes('entrance-crew',()=>crewEntrance(list));continue;}
        if(r.type==='attraction'){comes('setup',()=>attractionSetup(r));continue;}
        if(r.unit){
          const rb=r.chick&&reborn.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<3&&!s.used);
          if(rb){
            rb.used=true;
            const chick=geoOf(r.uid),wings=rb.wings&&abilityCue('fire',chick);
            comes('rebirth',()=>rebirth(chick,.1,false,wings));continue;
          }
          const sp=spawns.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<2);
          if(sp){comes('spawned',()=>spawned(r,sp.g));continue;}
          comes('spawned',()=>spawned(r,null));continue;
        }
        comes(r.huge?'entrance-huge':'entrance',()=>entrance(r));
      }
    }
    for(let k=spawns.length-1;k>=0;k--)if(T-spawns[k].t>3)spawns.splice(k,1);
    for(let k=reborn.length-1;k>=0;k--)if(T-reborn[k].t>4)reborn.splice(k,1);
    /* Zones: each played once as it arrives, drawn for its life. */
    const zl=new Set();
    for(const z of (m.zones||[])){
      if(!z)continue;const key='zone:'+z.stageIdx+':'+z.owner+':'+z.kind+':'+z.until;zl.add(key);
      if(zones.has(key))continue;
      zones.set(key,{key,stageIdx:Number(z.stageIdx)||0,owner:z.owner==='you'?'you':'rival',kind:z.kind==='amp'?'amp':'cut',until:Number(z.until)||0,t0:first?T-1:T});
    }
    for(const k of [...zones.keys()])if(!zl.has(k))zones.delete(k);
    /* The Ovation (stage_won), once per stage won. */
    for(const a of (m.announces||[])){
      if(!a||a.kind!=='ovation')continue;const key='ov:'+a.id;
      if(seen.has(key))continue;markSeen(key);
      if(first)continue;
      effect(a.side==='you'?'ovation-yours':'ovation-rival',a.id,()=>ovation(Number(a.stageIdx)||0,a.side==='you'?'you':'rival'));
    }
    /* A side reaching 80% of the Crowd on a stage still open (the warning share; never a prediction: the board's own
       danger and its banners are as ruled). */
    const crowd=Math.max(1,Number(m.crowd)||1);
    (m.stages||[]).forEach((s,i)=>{
      if(!s)return;
      for(const side of ['you','rival']){
        const k=i+side,v=(side==='you'?Number(s.meterYou):Number(s.meterRiv))/crowd,was=meter.get(k);
        const over=!s.closed&&v>=.8;meter.set(k,over);
        if(over&&was===false&&!first)effect('near-crowd',k,()=>{
          /* (THE SHOW LIGHTS' glint runs down the stage, on a GPU Surface that draws it: owner, 2026-12-14 06:53 UTC,
             "Glass glint only when a stage's hype reaches 80%") */
          const sf=o.surface;if(sf&&typeof sf.showGlint==='function')try{sf.showGlint(i);}catch(_){}
          return nearCrowd(i,side);});
      }
    });
    /* The phase banners, from the HUD's own phase words as they move (Main Event, Grand Finale, Sudden Death). */
    let label='';try{const n=root.querySelector&&root.querySelector('#m-phase');label=n?String(n.textContent||'').trim():'';}catch(_){}
    let mult='';try{const n=root.querySelector&&root.querySelector('#m-emult');mult=n&&n.style.display!=='none'?String(n.textContent||'').trim():'';}catch(_){}
    const ot=!!m.overtime;
    if(phaseText===null){phaseText=label;overtime=ot;}
    else{
      if(ot&&!overtime){overtime=true;phaseText=label;effect('phase-overtime',label,()=>phaseBanner(label,'overtime'));}
      else if(label&&label!==phaseText){const was=phaseText;phaseText=label;const kind=was?'grand_finale':'main_event';effect(kind==='grand_finale'?'phase-finale':'phase-main',label,()=>phaseBanner(label+(mult?' '+mult:''),kind));}
      else if(!label)phaseText=label;
    }
    /* The last ten seconds of the clock: a pulse each second, the last three swelling. */
    const zero=Number(m.coach&&m.coach.clock_zero_ms),regEnd=Number.isSafeInteger(zero)&&zero>0?Math.min(OVERTIME_END_MS,zero+REGULATION_MS):REGULATION_MS;
    const end=ot?OVERTIME_END_MS:regEnd,left=end-clock;
    if(left>0&&left<=10000){const sec=Math.ceil(left/1000);if(sec!==lastTen){lastTen=sec;if(!first)effect('last-ten',sec,()=>{clockGlow(sec<=3,sec<=3?.42:.3);return .5;});}}
    else lastTen=-1;
  }
  function boundary(G0,departures,gone){
    const used=new Set(),take=e=>{used.add(e.id);return e;},of=t=>G0.filter(e=>e.type===t&&!used.has(e.id));
    /* The bodies this moment moves, each registered for its landing before anything of the moment plays (the Move that
       flies it is played by a Trick, a Finale, a pulse, a fizzle or the plain Move below, some of them later) */
    const movedNow=new Map();
    for(const e of G0)if(e.type==='act_moved'){
      const uid=String(e.uid),was=landings.get(uid);if(was&&!was.done)runLanding(was,null);
      const q=lastGeo.get(uid)||acts.get(uid),side=q&&q.side?q.side:e.side||'rival';
      const L={uid,toIdx:Number(e.stageIdx)||0,side,ended:G0.some(x=>x.type==='act_died'&&String(x.uid)===uid),fns:[],claimed:false,done:false,armed:false,spot:null,from:null,stand:null};
      landings.set(uid,L);movedNow.set(uid,L);
      /* (it stands where it stood until its flight takes it: THE BODY STAYS WHERE IT STOOD) */
      if(!rm){L.from=fromOf(uid,L.toIdx);L.stand=standIn(L.from);}
    }
    /* the landing a Cut of this moment waits for: one on a body the moment moved, at the stage it went to (its transit
       Cut, or a Cut that follows the move); a Cut before the move (a Shove's own) and a Stink field's pooled remainder,
       flushed as it leaves, are cut where it stood */
    const landsAt=e=>{const L=movedNow.get(String(e.uid));return L&&e.stageIdx===L.toIdx&&!/^kind=continuous_zone;/.test(e.detail||'')?L:null;};
    // The engine emits each source just before its own results, with several sources possible at one time.
    // A Move has the victim's card ID. Stop at the next source, even on the same stage.
    const results=e=>{
      const list=[];
      for(let i=G0.indexOf(e)+1;i<G0.length;i++){
        const x=G0[i];
        if(/^(act_settled|trick_resolved|finale_resolved|pulse_resolved|spawn_resolved)$/.test(x.type))break;
        if(!used.has(x.id))list.push(x);
      }
      return list;
    };
    // A Shove, Magnet or Otter can resolve at the same time. Only pass it its own movement, keeping
    // each performer's flight and transit Cut under the same owner. Slip Away is emitted after its Move.
    let moveOwners=null;
    if(movedNow.size&&abilityOn()&&G0.some(e=>e.card==='kraken_tank'||e.card==='bulldozer_beetle'||e.detail==='slip_away')){
      moveOwners=new Map();
      let cause=null;
      for(const e of G0){
        if(e.type==='act_settled'||e.type==='pulse_resolved'||e.type==='trick_resolved'||e.type==='finale_resolved')cause=e;
        if(e.type==='act_moved')moveOwners.set(String(e.uid),cause);
        if(e.type==='trick_fizzled'&&e.detail==='slip_away'&&e.uid)moveOwners.set(String(e.uid),e);
      }
    }
    const movesFor=source=>moveOwners?G0.filter(x=>x.type!=='act_moved'||moveOwners.get(String(x.uid))===source):G0;
    /* A Trick resolved: its card's beat. */
    const tricks=new Map();
    for(const e of G0)if((e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut')&&TRICKS.has(e.card)){
      const side=e.type==='act_cut'?other(e.side||'rival'):(e.side||'you'),k=e.card+'|'+side;
      if(!tricks.has(k))tricks.set(k,{card:e.card,side,stageIdx:null,rank:9,id:e.id});
      const t=tricks.get(k),rank=e.type==='trick_resolved'?0:e.type==='crowd_pop_resolved'?1:2;
      if(rank<t.rank&&e.stageIdx!=null){t.rank=rank;t.stageIdx=e.stageIdx;t.id=e.id;}
    }
    for(const t of tricks.values()){
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===t.card&&c.owner===t.side&&(t.card==='grand_parade'||c.stageIdx===t.stageIdx)&&(!c0||c.dueClock<c0.dueClock))c0=c;
      const mine=G0.filter(e=>e.card===t.card&&(e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut'||e.type==='act_encored'));
      for(const e of mine)take(e);
      let own=G0;
      if(t.card==='shove'||t.card==='magnet_beam'){
        const source=mine.find(e=>e.type==='trick_resolved'&&e.id===t.id);
        if(source)own=movesFor(source);
        for(const e of own)if(e.type==='act_moved')take(e);
      }
      for(const e of G0)if((e.type==='act_frozen'||e.type==='act_startled')&&!used.has(e.id))take(e);
      effect('trick:'+t.card,t.id,()=>resolveTrick(t.card,t.side,Number(t.stageIdx)||0,own,c0));
    }
    /* A fizzle: the prop arrives, finds nothing and sputters (a Slip Away splashes the slick and the seal slides). */
    for(const e of of('trick_fizzled')){
      take(e);
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===e.card&&c.owner===(e.side||'you')&&(!c0||c.dueClock<c0.dueClock))c0=c;
      effect('fizzle',e.id,()=>{
        const to0=c0?castTarget(c0):halfOf(e.stageIdx||0,other(e.side||'you'));const prop=PROPS[e.card]||['prop-snowball',20];
        if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
        const own=!!(c0&&c0.classic);
        /* the prop sputters where no act stands, nearest its target (the canvas's effects review fix: it had landed on a
           performer and then "found nothing"); a Slip Away splashes the slick the seal leaves */
        const ti=c0?c0.stageIdx:(e.stageIdx||0),tx=to0.x||to0.cx,ty=to0.y||to0.cy,slip=e.detail==='slip_away';
        const to=slip?{x:tx,y:ty}:spotIn(ti,G&&G.st&&G.st[ti]&&ty<G.st[ti].mid?'rival':'you',26,26,{x:tx,y:ty});
        if(!own)fizzle(to.x,to.y,prop[0],prop[1],{splash:slip});
        /* the Slip Away badge rides on the seal as it slides and pops off on its new tile (the canvas's effects review fix:
           it had stayed on the old tile, over the act that slid in) */
        if(slip){
          const aim=e.uid||c0?.aimUid;
          const mv=of('act_moved').find(x=>aim?String(x.uid)===String(aim):!abilityOn());
          if(mv){
            take(mv);const g=stoodAt(mv.uid);
            if(g){
              const c=g.card==='slippery_seal'&&abilityCue('slip',g,g);
              if(c)move(g,mv.stageIdx,g.side,{ability:abilityRoute(c,g,mv.stageIdx),spin:0,dur:.64,delay:.05,slide:true});
              else{
                decal(g.i,'puddle',g.cx,g.feet,g.s*1.2,3);
                add({k:'badge-slip',x:g.x+g.s-6,y:g.y+6,w:13,life:.12,z:47,s:rm?1:[[0,0],[.6,1.25,'back'],[1,1]]});
                move(g,mv.stageIdx,g.side,{arc:10,spin:0,dur:.5,badge:'badge-slip',slide:true});
              }
            }
          }
        }
        return 1.6;
      });
    }
    /* An Entrance ends with its Hype. */
    for(const e of of('act_settled')){
      take(e);
      const b=G0.find(x=>x.type==='burst_resolved'&&!used.has(x.id)&&String(x.uid)===String(e.uid)&&x.detail==='entrance');
      const r=acts.get(String(e.uid));
      if(r&&e.card==='bulldozer_beetle'&&abilityOn()){
        const g=geoOf(e.uid);
        // ActMoved names the victim, carries its destination and precedes the transit Cut. Read the old seat.
        const rival=x=>{const q=stoodAt(x.uid);return g&&q&&q.i===g.i&&q.side!==g.side;};
        const outcome=results(e);
        const mv=outcome.find(x=>x.type==='act_moved'&&rival(x));
        const hit=mv||outcome.find(x=>x.type==='act_cut'&&x.card===e.card&&rival(x));
        if(hit&&g.card===e.card){
          const q=stoodAt(hit.uid),c=abilityCue('push',g,q);
          if(c){
            c.blocked=!mv;
            if(mv){
              take(mv);
              // Another performer can be leaving this very seat in the same tick. Let it take off first.
              const lag=Array.from(movedNow.values()).some(l=>l.from?.i===mv.stageIdx&&l.side===q.side)?.53:0;
              c.at+=lag;
              effect('move',mv.id,()=>move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.49,delay:.34+lag,slide:true,spin:0})+1);
            }
          }
        }
      }
      if(b&&r){take(b);effect('entrance-hype',e.id,()=>entranceHype(r,Math.floor(b.amount/1000)));}
      const enc=G0.filter(x=>x.type==='act_encored'&&!used.has(x.id)&&x.card===e.card);
      if(enc.length){enc.forEach(take);effect('encore',e.id+':enc',()=>{enc.forEach(x=>encore(geoOf(x.uid)));return 1;});}
    }
    for(const e of of('pulse_resolved')){
      take(e);
      const pull=e.card==='kraken_tank'&&abilityOn();
      const mv=pull&&results(e).find(x=>x.type==='act_moved'&&x.stageIdx===e.stageIdx&&stoodAt(x.uid)?.side===other(e.side));
      for(const x of G0)if(!used.has(x.id)&&((x.type==='act_encored'&&x.card===e.card)||(x.type==='burst_resolved'&&String(x.uid)===String(e.uid))||(x.type==='act_moved'&&(pull?x===mv:e.card==='kraken_tank'))))take(x);
      effect('pulse:'+e.card,e.id,()=>pulse(e,pull?(mv?[mv]:[]):G0));
    }
    for(const e of of('spawn_resolved')){take(e);const g=geoOf(e.uid);spawns.push({side:e.side,stageIdx:e.stageIdx,g,t:T});}
    for(const e of of('finale_resolved')){
      take(e);
      const own=e.card==='strongman_otter'?movesFor(e):abilityOn()&&e.card==='fireworks_tower'?results(e):G0;
      for(const x of own)if(!used.has(x.id)&&x.card===e.card&&(x.type==='burst_resolved'||x.type==='act_cut'||x.type==='act_encored'))take(x);
      if(e.card==='strongman_otter')for(const x of own)if(x.type==='act_moved')take(x);
      effect('finale:'+e.card,e.id,()=>finale(e,own));
    }
    /* A Shield takes a Cut: the dome flashes, or shatters when it is used up (a moved body's on the stage it was moved
       to, where its flight lands: the toll's, or a Cut that follows its move). */
    for(const e of G0){
      if(e.type!=='act_cut')continue;
      const absorbed=Number((/absorbed=(\d+)/.exec(e.detail||'')||[])[1])||0;if(!(absorbed>0))continue;
      const broke=e.shieldBeforeMs>0&&absorbed>=e.shieldBeforeMs,kind=broke?'shield-break':'shield-block',L=landsAt(e);
      if(L){L.fns.push(land=>effect(kind,e.id+':sh',()=>{shieldHit(land,broke);return 1.2;}));armLanding(L);continue;}
      effect(kind,e.id+':sh',()=>{shieldHit(geoOf(e.uid),broke);return 1.2;});
    }
    /* What is left: a Cut, a Move, an Encore, a burst or a Crowd Pop of a card's own (a performer's, a toll's). A moved
       body's transit Cut is the ticket its landing tears (move), and another Cut it meets on the stage it was moved to
       plays where it lands; neither where it stood, which drew a second figure flinching there as it flew. */
    for(const e of of('act_cut')){take(e);if(/^kind=continuous_zone;/.test(e.detail||''))continue;
      const L=landsAt(e);if(L){if(e.card&&!L.ended){L.fns.push(land=>effect('cut',e.id,()=>{impact(land.cx,land.cy,{size:.6,dust:0,ring:false});cut(land,e.amount);return 1.2;}));armLanding(L);}continue;}
      /* a Cut that knocks its body out (a trait push that could not move it: the Beetle's entrance) tears its ticket and
         flinches nowhere: its exit launches its figure at once (exit, cause ko), and a flinch stood a second one there */
      const dep=departures.get(String(e.uid)),ko=!rm&&!!(dep&&dep.exit&&dep.exit.cause==='ko')&&G0.some(x=>x.type==='act_died'&&String(x.uid)===String(e.uid));
      const g=geoOf(e.uid);if(g)effect('cut',e.id,()=>{impact(g.cx,g.cy,{size:.6,dust:0,ring:false});if(!ko)cut(g,e.amount);else if(e.amount>=500)stub(g.cx,g.head-6,g.side);return 1.2;});}
    for(const e of of('act_moved')){take(e);const g=stoodAt(e.uid);if(g)effect('move',e.id,()=>move(g,e.stageIdx,g.side)+1);}
    for(const e of of('act_encored')){take(e);const g=geoOf(e.uid);if(g)effect('encore',e.id,()=>encore(g));}
    for(const e of [...of('burst_resolved'),...of('crowd_pop_resolved')]){
      take(e);const g=e.uid?geoOf(e.uid):null,i=e.stageIdx==null?(g?g.i:0):e.stageIdx,side=e.side||(g?g.side:'you'),h=halfOf(i,side),n=Math.floor((Number(e.amount)||0)/1000);
      if(n>0)effect('crowd-pop',e.id,()=>crowdPop(i,side,g?g.cx:h.cx,g?g.head-8:h.cy,n,{plaque:e.type==='crowd_pop_resolved'}));
    }
    /* The exits: each body that died in this moment, by how it left; a body its move ended, where its flight lands. */
    for(const e of of('act_died')){
      take(e);
      const uid=String(e.uid),r=gone.find(q=>q.uid===uid)||acts.get(uid)||{uid,side:e.side||'rival',stageIdx:e.stageIdx||0,type:'performer'};
      const g=lastGeo.get(uid)||geoOf(uid),dep=departures.get(uid)||null,kind=d=>r.type==='attraction'?'attraction-ends':r.unit?'unit-ends':'exit:'+(d&&d.exit?d.exit.cause:'natural');
      /* A LANDING OUTLIVES ITS ACT (the owner's video of 16 Dec 2026, the web game on the new board: "when the dog gets
         pushed to the left stage, before it reaches there, a dog starts performing there. So you see two dogs for a
         couple of frames"): a body a moment before moved and still on its way, whose Show Time runs out before it lands
         (his Drumroll Dog, which the Shove's 4 s Cut and the move's 2 s toll left 0.35 s), is ended from then on, and its
         exit waits for its landing as the exit of a body its move ends does. It had played at once where the board had
         seated the body, its still figure standing there for the rest of the flight while its flying figure came down
         onto it. */
      let L=movedNow.get(uid);
      if(!L){const q=landings.get(uid);if(q&&!q.done){q.ended=true;L=q;}}
      if(L&&L.ended){
        /* (its departure as the board holds it by then: the death may come in before the snapshot that drops the body) */
        L.fns.push(land=>{const d=dep||((lastM&&lastM.departures)||[]).find(x=>x&&x.reason==='bow-out'&&String(x.instanceId)===uid)||null;effect(kind(d),e.id,()=>exit(r,d,land,true));});
        armLanding(L);continue;
      }
      effect(kind(dep),e.id,()=>exit(r,dep,g));
    }
    /* a moved body nothing waits for has no landing to keep */
    for(const L of movedNow.values())if(!L.fns.length&&!L.claimed&&landings.get(L.uid)===L)at(1.5,()=>{if(!L.done&&!L.claimed)runLanding(L,null);});
  }

  /* ---------- the steady things: the pump, the notes, the wisps ---------- */
  function steady(){
    if(rm||!G)return;
    if(T>=pumpAt){
      pumpAt=T+1.4;
      for(const i of openStages())for(const side of ['you','rival']){
        let best=null;for(const r of acts.values())if(r.stageIdx===i&&r.side===side&&!r.entering&&r.rate>0&&(!best||r.rate>best.rate))best=r;
        if(!best)continue;const g=geoOf(best.uid);if(!g)continue;
        /* the canvas's pumping since v63: a pool of light swells under the act; no applause stars over its face (D-210's
           +N flow carries the numbers) */
        effect('pumping',best.uid,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.1,life:.5,z:-2,blend:'lighter',a:[[0,0],[.2,.55],[1,0]],cos:true,amb:true});return 1.4;});
      }
    }
    for(const r of acts.values()){
      /* (nothing steady plays under a shut curtain: THE CURTAIN OVER ITS STAGE) */
      if(r.entering||shut[r.stageIdx])continue;
      if(r.steps>0&&r.lit>0&&!(r.startledUntil>lastClock)){
        const gap=Math.max(.25,.9-.6*r.lit/Math.max(1,r.steps));
        if(!(r.noteAt>T)){r.noteAt=T+gap;const g=geoOf(r.uid);if(g)add({amb:true,k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:R(9,13),vy:R(-38,-26),vx:R(-10,10),sway:18,ph:R(0,6),life:1.4,z:43,a:[[0,0],[.15,GOLD_SOFT],[.75,GOLD_SOFT],[1,0]],rot:R(-.3,.3),cos:true});}
      }
      if(r.sneak&&!(r.wispAt>T)){r.wispAt=T+.9;const g=geoOf(r.uid);if(g)add({k:pick(['sneak-wisp-1','sneak-wisp-2']),x:g.cx+R(-4,4),y:g.feet-2,w:g.e*1.15,life:1.8,z:3,vx:R(-6,6),sx:[[0,.8],[1,1.15]],a:[[0,0],[.3,.85],[1,0]],cos:true,amb:true});}
      if(r.ampSource&&!(r.ampAt>T)){r.ampAt=T+1;for(const q of ampTargets(r)){const L=ampLink(r,q);if(!L)continue;
        add({k:'note-1',x:L.at(0)[0],y:L.at(0)[1],w:9,life:.7,z:31,path:u=>(ampLink(r,q)||L).at(u),pe:'io',a:[[0,0],[.15,GOLD_SOFT],[.85,GOLD_SOFT],[1,0]],cos:true});}}
    }
    for(const z of zones.values()){
      if(z.kind!=='cut'||!(z.until>lastClock)||z.puffAt>T||shut[z.stageIdx])continue;z.puffAt=T+.7;
      const h=halfOf(z.stageIdx,other(z.owner));add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:h.x+R(20,h.w-20),y:h.y+R(24,h.h-24),w:R(22,32),vx:R(-4,4),vy:R(-5,5),life:2.2,z:30,a:[[0,0],[.2,.45],[.8,.4],[1,0]],cos:true,amb:true});
    }
  }

  /* ---------- one frame ---------- */
  function frame(S){
    if(dead||!S)return;
    const now=Number(S.now)||performance.now();
    /* THE PACE and THE CAP (rivals-route-park.js): the effects draw on the board's frames, 60 a second on a faster
       screen and every frame of a slower one (the owner, 2026-12-05: "We should try our best to have it at 60 fps on all
       devices. But the base minimum is 30 fps"), the board's clock asked (park.paced) so both draw on the same frames;
       the time between is played on the next draw */
    const vs=Number(S.vsync)||0,per=Number(S.pace)||0;if(!(park&&typeof park.paced==='function'?park.paced(now,vs,per):paceStep(ownPace,now,vs,per)))return;
    /* THE CALM'S SECOND STEP (rivals-route-park.js): on a board that asks for it, every second frame of the board's is
       left to the next, which plays the time of both; never while a drag's aim is up (it follows the finger) or on the
       frame the board's layout changed */
    if(!S.rm&&!aim&&park&&typeof park.effectsHalf==='function'&&park.effectsHalf()&&!(S.G&&G&&(S.G!==G||S.G.ver!==gVer))){halfOdd=!halfOdd;if(halfOdd){stats.halved++;return;}}
    stats.frames++;
    /* A long gap (a tab in the background) is not played through; a slow frame is, up to 0.1 s at a time. */
    const gapMs=lastNow?now-lastNow:1e9;
    let dt=lastNow?Math.min(.1,Math.max(0,(now-lastNow)/1000)):0;lastNow=now;
    const wasRm=rm;rm=!!S.rm;
    /* Reduce Motion switched on mid-effect: what was flying goes, what stands becomes its still frame. */
    if(rm&&!wasRm){for(const p of parts){if(p.dead)continue;if(p.cos||p.flying||(p.draw&&p.draw._fig))kill(p);else rmStill(p);}CT.clear();}
    const moved=!!(S.G&&(S.G!==G||S.G.ver!==gVer));
    /* (the board drawn at another density from this frame: THE PHONE THAT STALLS, DRAWN AT 1X, and THE ADAPTIVE STEPS
       of rivals-route-park.js, which go back up as well) */
    if(!moved&&G&&fxDensity()!==DPR)place(G);
    if(moved){G=S.G;gVer=G.ver;place(G);railCache.clear();
      /* (a body the board has just seated on another stage: where it stood, for its move: THE BODY STAYS WHERE IT STOOD) */
      for(const uid in (G.by||{})){const was=lastGeo.get(uid);if(was&&was.i!==G.by[uid].stage)movedFrom.set(uid,{g:was,t:T});geoOf(uid);}
      if(movedFrom.size)for(const [uid,w] of movedFrom)if(T-w.t>2)movedFrom.delete(uid);}
    if(!G)return;
    lessonHide=S.lesson&&Array.isArray(S.lesson.hide)?S.lesson.hide.map(Number).filter(i=>i>=0&&i<3):[];
    /* the curtains as the board draws them this frame (THE CURTAIN OVER ITS STAGE) */
    readCovers(now);
    if(hold>0){const h=Math.min(hold,dt);hold-=h;dt-=h;}
    T+=dt;frames++;
    if(S.clockMs!=null)lastClock=Number(S.clockMs)||lastClock;
    /* read again when a rival's card comes onto the board (S.unseen: the cards the board holds back until they spawn) */
    if(S.m&&(S.m!==lastM||(S.unseen||null)!==lastUnseen)){lastM=S.m;mSeq++;lastUnseen=S.unseen||null;try{ingest(S.m,S);}catch(error){report(error);}}
    /* (THE GIFT BOX FROM THE DROP: a card dropped is a tile more, a new layout) */
    spawnAlpha=S.spawnAlpha||null;
    if(moved)try{boxScan();}catch(error){report(error);}
    showTell(moved);
    try{steady();standDownAmpLinks();aimChase();}catch(error){report(error);}
    for(let k=0;k<timers.length;k++){const t=timers[k];if(t.at<=T+CLOCK_EPS&&t.frame!==frames){timers.splice(k--,1);const prev=CUR,ps=snap;CUR=t.ctx;snap=!!t.snap;try{t.fn();}catch(error){report(error);}finally{CUR=prev;snap=ps;}}}
    step(dt);
    /* (the floor alone is not drawn here: THE FLOOR UNDER THE FIGURES, ctUnder) */
    const busy=live>liveUnder||statusAny();
    ctFrame=[];
    /* THE CALM MARKS' PACE: a canvas holding only marks that stand or glow (an Amp's beads, the ice, a field) is drawn
       again at most about 30 times a second, as the scenery is (rivals-route-park.js, THE SCENERY'S PACE); anything that
       plays draws on every frame */
    if(busy){
      /* (on the very frames the board draws its scenery, so a frame between changes nothing on either; on its own pace where
         the board says nothing) */
      const sa=pv('sceneAt'),due=(typeof sa==='number'?sa===now:now-marksAt+gapMs>MARKS_MS)||now-marksAt>=100;
      if(lit&&!moved&&!due&&calmMarks())stats.calm++;else{show(true);draw();marksAt=now;}
    }
    else if(lit){clear();prevBox=null;stats.drawn=0;show(false);}
    try{ctUnder(ctFrame);}catch(error){report(error);}
    try{abilityFrame();}catch(error){report(error);}
    try{tlFrame();}catch(error){report(error);}
    try{ctMid(ctFrame);}catch(error){report(error);}
  }
  /* Whether the next frames have anything to play or draw (rivals.js keeps its frame writer running while they do, a held
     or ended board included, 2026-11-24): a particle, a status, or an effect still due. */
  function busy(){return !dead&&(abilities.length>0||live>0||timers.length>0||statusAny());}
  /* THE CALM MARKS' PACE (2026-11-28; the owner's iPhone 13 Pro hot and its battery 24% -> 6% in under ten minutes on the
     park board): what the canvas holds when nothing plays -- an Amp's beads of light (their glow running along the arc at
     about one wave a second; a dense board's three links are about 150 small copies a frame), a Freeze's ice, a field on
     a half -- changes by less than one of its 33 glow steps between two frames of a 60 Hz screen, so it is drawn again
     when the next frame would come more than MARKS_MS after its last draw: on every second frame there, on every frame of
     a phone under about 58 a second. Not calm, so drawn on every frame as before: any particle (every effect a play or a
     Trick makes), a drag's aim, a Trick the game's engine draws, a locked cast's reticle, a Freeze's ice still growing, a
     field still fading in, a body entering or sliding, the board's geometry changed this frame, a pop. */
  const MARKS_MS=34;
  function calmMarks(){
    if(aim||CT.size||rmFades.length)return false;
    if(live>liveUnder)for(const p of parts)if(!p.dead&&!p.amb&&!p.under)return false;
    for(const c of casts.values())if(!c.done&&c.pendingNow)return false;
    for(const z of zones.values())if(z.until>lastClock&&!rm&&T-z.t0<.5)return false;
    for(const r of acts.values()){
      if(r.entering)return false;
      if(r.frozenUntil>lastClock&&!rm&&r.iceAt!==undefined&&T-r.iceAt<.3)return false;
      if(pv('sliding',r.uid))return false;
    }
    return true;
  }
  function statusAny(){
    if(aim)return true;
    if(CT.size)return true;
    if(casts.size)for(const c of casts.values())if(!c.done&&c.pendingNow&&(c.aimUid||rm)&&!shut[c.stageIdx])return true;
    if(rmFades.length)return true;
    if(zones.size)for(const z of zones.values())if(z.until>lastClock&&!shut[z.stageIdx])return true;
    for(const r of acts.values())if(!shut[r.stageIdx]&&(r.frozenUntil>lastClock||r.startledUntil>lastClock||(r.ampSource&&!r.entering)))return true;
    return false;
  }
  function destroy(){
    if(dead)return;dead=true;try{win.removeEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
    if(abilityShown)surf.abilityFrame([],0);
    if(gripping)pv('abilityMeters',false);
    abilities.length=abilityList.length=0;discos.clear();
    parts=[];timers=[];live=0;liveUnder=0;casts.clear();acts.clear();zones.clear();boxes.clear();
    if(park&&typeof park.giftBoxes==='function')pv('giftBoxes',false);
    for(const el of ampLayers)try{el.style.visibility='';}catch(_){}
    ampLayers.clear();
    try{cv.remove();}catch(_){}
    CT.clear();try{if(UV)UV.remove();}catch(_){}
    for(const L of TLL.values())try{L.el.remove();L.el.width=0;L.el.height=0;}catch(_){}
    TLL.clear();
    try{if(MV)MV.remove();}catch(_){}
    /* THE CANVASES GIVEN BACK (2026-12-03, the park board's own): at no size they hold no pixels, where taken out of the
       page they kept them (on an iPhone, in WebKit's GPU process) until the page's garbage was next collected, beside
       the next match's or the next card replay's */
    for(const c of [cv,UV,MV])if(c)try{c.width=0;c.height=0;}catch(_){}
    try{if(board.getAttribute('data-parkfx'))board.removeAttribute('data-parkfx');}catch(_){}
  }
  return Object.freeze({
    frame,destroy,busy,
    /* whether an act's row (level circle and Show Time bar) is held back: a moved act not yet landed at its new tile
       (an entrance holds none, owner 2026-12-01: "have the level and showtime progress always show") */
    rowsOff(uid){
      uid=String(uid);const u=rowsUntil.get(uid);
      if(u!=null){if(T<u&&!rm)return true;rowsUntil.delete(uid);return false;}
      return false;
    },
    /* the HUD's moments (rivals.js, Match.parkHud): affordable, drawn, aim, illegal, no-energy, energy; answers whether it
       played (the document plays its own where it did not) */
    hud,
    /* What the suites read: what played (by kind and id), the particle and status counts, the budget's refusals, the
       canvas, and the calls the park board's view did not offer; clock is the effects' own time (s), which every particle's
       age keeps to, so a suite can time a moment on it however far apart a loaded runner's frames fall. Nothing here
       changes what plays. */
    stats(){const alive=parts.filter(p=>!p.dead);return {abilities:Object.assign({},abilityCounts),abilityActive:abilities.map(c=>[c.kind,c.age]),tickets:TIX.map(q=>[+q.t.toFixed(3),q.i]),props:alive.filter(p=>p.age>=0&&/^(prop-|crate$)/.test(p.k||'')).map(p=>({k:p.k,x:p.x,y:p.y,a:p._a})),figures:alive.filter(p=>p.age>=0&&p.draw&&p.draw._fig).map(p=>({uid:p.draw._uid||null,z:p.z||0,x:p.fol&&p._X!=null?p._X:p.x,y:p.fol&&p._Y!=null?p._Y:p.y,rides:!!p.fol,flying:!!p.flying,stood:!!p.stood,clip:p.draw._clip||null,kept:p.kept||null,fb:p._fb?p._fb.map(v=>+v.toFixed(1)):null,dk:p._dk?+p._dk.toFixed(4):null,k:p._k==null?null:+p._k.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      /* the pieces that ride a spot (follow: an entrance's with its act's tile, an exit's with the spot its act keeps): each
         one's spot, where it is drawn, the size it is drawn at against its spot's at the start (fk), and how much of it
         shows now that spot is (or is no longer) there */
      rides:alive.filter(p=>p.age>=0&&p.fol).map(p=>{const f=p.fol();return {k:p.k||null,uid:p.fol.uid||null,fig:!!(p.draw&&p.draw._fig),of:p.draw&&p.draw._uid||null,x:p._X==null?null:+p._X.toFixed(1),y:p._Y==null?null:+p._Y.toFixed(1),dy:+f[1].toFixed(1),fk:+f[2].toFixed(3),shown:f[3]===undefined?1:+f[3].toFixed(3)};}),
      /* (THE GIFT BOX FROM THE DROP: each waiting box, its tile's body, its place, width, age and drawn opacity) */
      boxes:[...boxes.values()].filter(p=>!p.dead).map(p=>({uid:p.box,x:+p.x.toFixed(2),y:+p.y.toFixed(2),w:+p.w.toFixed(2),age:+p.age.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      puffs:alive.filter(p=>p.age>=0&&/^stink-puff/.test(p.k||'')).map(p=>({x:p.x,y:p.y,a:p._a})),played:Object.assign({},stats.played),log:stats.log.slice(),celebrated:stats.celebrated.slice(),stormed:stats.stormed.slice(),sounds:stats.sounds.slice(),particles:live,aim:aim?{stage:aim.stage,uid:aim.uid}:null,aimRing:aim&&aim.uid?aimRing:null,reticles:reticles.slice(),chase:alive.filter(p=>p.chase&&p.age>=0).map(p=>({x:p.x,y:p.y})),shakes:stats.shakes,
      gold:alive.filter(p=>p.trace==='gold'&&p.age>=0&&p._a>0).map(p=>({x:p.x,y:p.y,k:p._k==null?null:+p._k.toFixed(3)})),moving:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).length,lifeMax:Math.max(0,...alive.filter(p=>!p.hold).map(p=>p.life||0)),movingKinds:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).map(p=>(p.k||'draw')+(p.fx?'@'+p.fx.kind:'')),stars:alive.filter(p=>/^applause-star/.test(p.k||'')).length,statuses:statusDraws,drawn:stats.drawn,peak:stats.peak,refused:stats.refused,
      decals:decals.map(l=>l.filter(p=>!p.dead&&p.age<p.life).length),perEffectPeak:Math.max(0,...[...effectCounts.values()].map(c=>c.peak)),frames:stats.frames,halved:stats.halved,calm:stats.calm,clock:+T.toFixed(3),error:stats.error||null,
      /* THE CURTAIN OVER ITS STAGE: the curtains this frame (k: how far shut), what a shut stage stopped or refused, and the
         frames' wipes off a curtain */
      curtain:{covers:covers.map(c=>({i:c.i,k:+c.k.toFixed(3)})),shut:shut.slice(),curtained:stats.curtained,wiped:stats.wiped},
      /* THE TRICK LOOKS: lists told the Surface, refused, performers drawn on the look canvases, missed (the view drew none), on a carried body */
      looks:{on:tlOk===true,told:stats.tlTold||0,refused:stats.tlRefused||0,figs:stats.tlFigs||0,miss:stats.tlMiss||0,carried:stats.tlCarried||0},
      amp:ampBeads.map(l=>({from:l.from,to:l.to,a:l.a,b:l.b,pts:l.pts})),missing:[...missing].sort(),rm,canvas:cv.isConnected?{w:FW,h:FH,dpr:DPR,visible:lit,box:[BX,BY,cv.width,cv.height],grid:[FL,FT,W,H]}:null,
      /* the Tricks the game's Trick engine draws (THE OLD THEME'S TRICKS): each with its box (board px, null for the whole
         board), the body it points at and the stage a Shove sends it to (ctScene: where the engine will send it), its hold
         and when the last body it took left after the impact (ctBodiesGone), and the canvas under the figures */
      classic:[...CT.values()].map(q=>({id:q.id,caster:q.caster,stage:q.stage,hit:q.hitT!=null,t:q.t==null?null:+q.t.toFixed(3),rect:q.rect?q.rect.map(v=>+v.toFixed(1)):null,way:q.way||null,koTo:q.koTo==null?null:q.koTo,punch:q.punch==null?null:q.punch,ko:!!q.ko,
        aim:q.aimGeo&&q.aimGeo.uid!=null?String(q.aimGeo.uid):q.aimUid!=null?String(q.aimUid):null,sendTo:q.sendTo==null?null:q.sendTo,
        /* (where its dial and glove stand on the board, the body's middle at rest as the scene read it: THE AIM RIDES THE
           PERFORMER) */
        at:q.aimAt?{uid:q.aimAt.uid,x:+q.aimAt.x.toFixed(1),y:+q.aimAt.y.toFixed(1),s:+q.aimAt.s.toFixed(1)}:null,
        hold:q.hold?+q.hold.toFixed(3):0,gone:q.bodiesGoneT!=null&&q.hitT!=null?+(q.bodiesGoneT-q.hitT).toFixed(3):null})),
      under:UV&&UV.isConnected?{lit:uLit,scene:uScene,w:UV.width,h:UV.height,left:UV.style.left,top:UV.style.top,floor:uFloor.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:stats.floorKept}:null,
      /* (pfx-m, THE SPEAKER UNDER THE MARKS: whether it shows, whether it is a layer of the scene, its size and place,
         the engine's speakers and the park's own it holds) */
      mid:MV&&MV.isConnected?{lit:mLit,scene:mScene,w:MV.width,h:MV.height,left:MV.style.left,top:MV.style.top,after:!!(MV.previousElementSibling&&MV.previousElementSibling.classList.contains('pk-fig')),held:mHeld.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:mKept}:null,casts:casts.size,born:born.slice(),ready:usable(page),bitmap:usable(page)&&typeof ImageBitmap==='function'&&page.img instanceof ImageBitmap,
      /* the Kraken Tank's tentacle: whether its sheet was asked for, and each arm as drawn (painted or stroked, its slices, its
         line from the coil's top every 4 px, sampled from the very curve it was drawn along; an arm not drawn yet is not listed:
         a still is clear on the frame it is made, as it fades in from nothing, THE PICTURES' CLOCK) */
      arm:armPic?(usable(armPic)?'ready':armPic.failed?'failed':'asked'):null,
      kraken:alive.filter(p=>p.kraken&&p.age>=0&&p.arm!==undefined).map(p=>{const A=p.arm;if(!A)return {painted:false,tip:{x:p.kraken.x,y:p.kraken.y}};const pts=[];for(let s=0;s<=A.len;s+=4){const q=A.line.at(s);pts.push([+q.x.toFixed(1),+q.y.toFixed(1)]);}
        return {painted:true,env:p.uFix!==undefined?+rmEnv(p).toFixed(3):1,slices:A.n,len:+A.len.toFixed(1),run:+A.run.toFixed(1),segs:A.segs,coil:+A.coil.toFixed(3),top:[+A.top.x.toFixed(1),+A.top.y.toFixed(1)],tip:{x:p.kraken.x,y:p.kraken.y},pts};})};},
    canvas:cv
  });
}

/* ============================== the match end (drawn with the end screen) ============================== */
/* Victory: a fireworks storm and confetti (no crown medallion since 2026-12-10). Defeat: the lights dim and the house curtain
   falls slowly. Draw: half and half. This draws on a canvas of its own over the element it is given, in front of
   everything there (o.z; rivals.js: over the whole match screen), and takes itself down at its end.
   A defeat's curtain CLOSES ON THE MATCH and OPENS ON THE END SCREEN (owner, 2026-11-25: it had been drawn behind the
   result's words, like a background): it falls over the board the match ended on, which still stands and draws, settles
   at the floor, and at END_SHUT, closed and still, o.closed() is called once, from the frame that drew it shut, for the
   end screen to be put behind it; it holds a beat and rolls up from END_OPEN onto the end screen, gone 0.62 s later. A
   draw's half curtain does the same over the rival's half while the player's half celebrates (its last sparks fade as
   the end screen rises there at the shut).
   A victory's curtain (o.closes; the owner, 2026-11-28: "Let's have full screen curtain when you win as well. Just like
   loss. At the end of the match before the result screen") closes on the match and opens on the end screen the same
   way, in the player's blue (the won stage's curtain is the winner's colour), and its celebration plays over the end
   screen from the opening, for about 4 s more. Without o.closes a victory has no curtain: its celebration plays over the
   arriving end screen for about 4 s from the start (a result painted at once). Its confetti is thrown from o.anchor
   ({x, y} in the element's css px, or a function answering it, asked as the celebration starts: rivals.js names the
   result's own gap, between its verdict and its board), else from the middle; a draw's from the middle of its open
   half. NO MEDALLION (the owner, 2026-12-10: "When you win, a seal/stamp comes on the screen and stays on the game
   ended screen for a couple of seconds ... Remove it. No need for that extra clutter"): the crown medallion that stood
   at that point, with its gold glow and the flare as it landed, is drawn by no end; the storm and the confetti are as
   they were. o.flip mirrors a draw's halves for a right-to-left result, whose rival stands on the left.
   Answers {destroy, canvas, shutAt, openAt, life} (the times in s from its start, the beat after the shut counted
   from the shut), shut() (the late shut: a curtain no frame has drawn shut yet is drawn shut
   now, in the caller's task) and endsIn() (ms until it takes itself down).
   The shut is always drawn (2026-11-25, batch 1076): on a page whose frames stalled over it (a slow phone; a loaded
   test runner), the end screen was put behind a curtain still standing where its last frame left it, and the next
   frame, already past END_OPEN, rolled it up at once. The first frame at or past END_SHUT, or shut(), draws the
   curtain closed and still and the show goes on from the shut, so the end screen is always put behind a curtain that
   is down, and the curtain always holds its beat before it opens. */
const END_FALL=2.1,END_SHUT=2.6,END_OPEN=2.85;
function endShow(opts){
  const o=opts||{},host=o.root;if(!host||!host.appendChild)return {destroy(){}};
  const art=typeof o.art==='function'?o.art:DEFAULT_ART,rm=!!o.rm,result=o.result==='win'||o.result==='loss'||o.result==='draw'?o.result:'draw';
  const doc=host.ownerDocument||document,win=doc.defaultView||globalThis;
  const page=picture(art(ATLAS_PAGE)),sheet=picture(art(SHEET6.src));
  const cv=doc.createElement('canvas');cv.className='pfx-end';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-end',result);
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:'+(Number.isInteger(o.z)?o.z:60)+';';
  host.appendChild(cv);
  const w=host.clientWidth||390,h=host.clientHeight||844,dpr=Math.min(BUDGET.dpr,Number(win.devicePixelRatio)||1);
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  /* a curtain's show is as long as its fall, its shut beat and its roll up (the valance fades with the last of it); a
     victory's celebration plays 4.3 s, from the curtain's opening where one closes on the match (c0) */
  const curtain=result!=='win'||o.closes===true,shutAt=rm?0:END_SHUT,c=cv.getContext('2d'),P=[];
  const c0=curtain&&result==='win'&&!rm?END_OPEN:0,life=rm?.6:result==='win'?c0+4.3:curtain?END_OPEN+.75:4.3,openAt=rm?life-.75:END_OPEN;
  /* t0 moves once, at a late shut (frame) */
  let shut=false,t0=performance.now();
  const S6=(k,x,y,s)=>{const i=SHEET6.names.indexOf(k);if(i>=0&&usable(sheet))c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,x-s/2,y-s/2,s,s);};
  const glow=(x,y,s,col,a)=>{const f=FRAMES['fx-glow'];if(!f||!usable(page))return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s);c.restore();void col;};
  const halfShow=result==='draw',flip=!!o.flip;
  /* a draw's open half, the player's (the left; the right, right to left), where its celebration plays: the curtain
     falls over the other half */
  const openX=halfShow?(flip?w/2:0):0,openW=halfShow?w/2:w;
  /* A draw's celebration plays in the player's open half, its confetti thrown from the middle of it, high over its
     stages (2026-11-30: it had stood in the middle of the screen, across the curtain's edge as it fell); its confetti
     and bursts are kept to that half: their sparks had flown onto the closed curtain. */
  let cx=halfShow?openX+openW/2:w/2,cy=halfShow?h*.25:h*.42,placed=false;
  /* where the confetti flies from: o.anchor, asked as the celebration starts where it is a function (a closing
     victory's end screen is put behind the curtain at its shut); a draw's from its open half */
  const place=()=>{placed=true;let A=o.anchor;if(typeof A==='function'){try{A=A();}catch(_){A=null;}}A=A||{};
    cx=halfShow?openX+openW/2:Number.isFinite(A.x)?A.x:w/2;cy=Number.isFinite(A.y)?A.y:halfShow?h*.25:h*.42;for(const p of P){p.x=cx;p.y=cy;}};
  if(!rm&&result!=='loss')for(let k=0;k<(halfShow?20:56);k++){const a=R(0,TAU),v=R(160,320);P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:pick(['confetti-a','confetti-b','confetti-c']),s:R(9,15),d:1+R(0,.08)});}
  if(typeof o.anchor!=='function')place();
  /* a victory's storm of big bursts over the screen (the canvas's effects review fix: a few small rings in the sky band) */
  const BURSTS=[];if(!rm&&result!=='loss')for(let k=0;k<(halfShow?4:10);k++){const n=16,a0=R(0,TAU);BURSTS.push({t0:1+k*.22,x:(halfShow?(flip?R(.58,.92):R(.08,.42)):R(.12,.88))*w,y:(k%3===0?R(.1,.25):R(.25,.7))*h,sp:[...Array(n)].map((_,m)=>({a:a0+m/n*TAU,v:R(90,150)}))});}
  const spark=(x,y,s,a)=>{const f=FRAMES['fx-sparkle-gold'];if(!f||!usable(page)||a<=0)return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s*f[4]/f[3]);c.restore();};
  /* THE CURTAIN, DRAWN (owner, 2026-11-28: "A cleaner, more modern curtain everywhere (also the one which opens on the
     whole screen when you lose, etc)"): the house curtain in the won stage's red (a victory's in the player's blue),
     drawn by the park board's module
     (o.curtain, ParkBoard.curtain) at the canvas's own pixels in its three pieces, each made by the first frame that
     shows it and kept: its cloth, which each frame copies down to the foot, pixel for pixel, its gold hem along the
     foot and its swags along the top. Without it (no park module: never, as the two load together), a plain red
     cloth. */
  let cur=null;const blue=result==='win';
  if(curtain&&typeof o.curtain==='function'){try{cur=o.curtain(result==='draw'?w/2:w,h,dpr,{side:blue?'you':'rival',s:w/390,fold:40,vh:62,hem:5});}catch(_){cur=null;}}
  let raf=0,dead=false,lastT=0;
  /* one picture of the show at now: a curtain past its shut that no frame has drawn shut yet is drawn at the shut, and
     the show goes on from there */
  const frame=now=>{
    let t=(now-t0)/1000;
    if(curtain&&!shut&&t>shutAt){t0=now-shutAt*1000;t=shutAt;}
    c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.clearRect(0,0,w,h);
    /* (a victory's curtain is up by openAt + .62 s, and its celebration plays on alone) */
    if(curtain&&(rm||t<openAt+.65)){
      /* the curtain unrolls in place from under its valance, which unrolls from the top edge where it hangs (nothing
         slides in from above the screen), its gold hem along its foot; it holds, then rolls up again
         (the canvas's effects review fix: the valance had slid in from above and the curtain had faded away see-through) */
      const half=result==='draw',x0=half&&!flip?w/2:0,ww=half?w/2:w,fall=END_FALL,rise=openAt;
      /* it falls the screen's full height and settles a little at the floor (the canvas's match-defeat) */
      const k=rm?1:t<fall?Math.min(1.02,EZ.in(t/fall)*1.02):t<rise?1+Math.sin(Math.min(1,(t-fall)/.5)*PI)*-.012:1-EZ.in(Math.min(1,(t-rise)/.62));
      c.globalAlpha=rm?.6:.6*Math.min(1,t/.6)*(t>rise?Math.max(0,1-(t-rise)/.6):1);c.fillStyle='#05020c';c.fillRect(x0,0,ww,h);c.globalAlpha=1;
      const foot=k*h,hh=cur?cur.hemH:6;
      if(foot>1){
        if(cur){const cut=Math.min(h,foot-hh*.5);if(cut>0)c.drawImage(cur.cloth,0,0,cur.cloth.width,cut*cur.cloth.height/h,x0,0,ww,cut);c.drawImage(cur.hem,x0,foot-hh,ww,hh);}
        else{c.fillStyle=blue?'#0e348a':'#7a0c24';c.fillRect(x0,0,ww,foot);}
        /* the cloth's light: darker under the valance, a little at its foot; and its shadow on what it falls over */
        const sh=c.createLinearGradient(0,0,0,Math.max(1,foot));sh.addColorStop(0,'rgba(20,0,10,.55)');sh.addColorStop(.25,'rgba(20,0,10,0)');sh.addColorStop(1,'rgba(40,0,15,.22)');
        c.fillStyle=sh;c.fillRect(x0,0,ww,Math.max(0,foot-hh*.35));
        if(foot<h){const g=c.createLinearGradient(0,foot,0,foot+26);g.addColorStop(0,'rgba(5,2,12,.55)');g.addColorStop(1,'rgba(5,2,12,0)');c.fillStyle=g;c.fillRect(x0,foot,ww,26);}}
      if(cur){const th=cur.topH,u=rm?1:EZ.out(Math.min(1,t/.45)),a=rm?1:t>rise+.4?Math.max(0,1-(t-rise-.4)/.22):1;
        c.save();c.globalAlpha=a;c.beginPath();c.rect(x0,0,ww,th*u);c.clip();c.drawImage(cur.top,x0,0,ww,th);c.restore();}
    }
    if(result!=='loss'&&t>=c0){
      if(!placed)place();
      /* a draw's celebration stays in its open half: nothing of it is drawn on the curtain */
      c.save();if(halfShow){c.beginPath();c.rect(openX,0,openW,h);c.clip();}
      /* a closing victory's celebration runs on its own clock (tc) from the curtain's opening: its storm and its
         confetti, and no medallion (2026-12-10, above) */
      const tc=t-c0;
      for(const B of BURSTS){const u=tc-B.t0;if(u<0||u>1.3)continue;if(u<.45)glow(B.x,B.y,80*(1-u/.45)+20,'gold',.85*(1-u/.45));
        const e=(1-Math.exp(-1.7*u))/1.7;for(const q of B.sp)spark(B.x+Math.cos(q.a)*q.v*e,B.y+Math.sin(q.a)*q.v*e+35*u*u,13*(u<.15?.4+u*4:1-u*.5),u<.8?1:Math.max(0,1-(u-.8)/.5));}
      /* the confetti flies on the time since the last frame, as it was tuned at 60 a second (a step of .016 s, its
         drag .985 a step), so it falls alike at 30, 60 or 120 frames a second (2026-11-24: it stepped .016 s a frame,
         twice as fast on a 120 Hz screen and half as fast on a phone at 30) */
      if(!rm){const step=Math.min(.1,Math.max(0,t-lastT)),drag=Math.pow(.985,step/.016);
        for(const p of P){const u=tc-p.d;if(u<0)continue;p.vy+=240*step;p.vx*=drag;p.vy*=drag;p.x+=p.vx*step;p.y+=p.vy*step;c.globalAlpha=Math.max(0,1-u/1.6);S6(p.k,p.x,p.y,p.s);}}
      c.restore();c.globalAlpha=1;}
    lastT=t;
    /* shut: the frame that drew the curtain closed and still at the floor says so, once */
    if(curtain&&!shut&&t>=shutAt){shut=true;try{o.closed?.();}catch(_){}}
    return t;
  };
  /* (THE CAP, rivals-route-park.js: 60 frames a second on whole display frames of a faster screen, every frame of a
     slower one, by the frame writer's period, o.vsync; the show's time runs on the clock, so a frame skipped is played
     on the next. THE DISPLAY'S OWN PACE: the frame period the match ended at, o.pace, where the writer hands one) */
  const pace=paceClock();
  const tick=()=>{if(dead)return;const now=performance.now(),vs=typeof o.vsync==='function'?Number(o.vsync())||0:0,per=typeof o.pace==='function'?Number(o.pace())||0:0;
    if(!paceStep(pace,now,vs,per)){raf=win.requestAnimationFrame(tick);return;}
    const t=frame(now);if(t<life)raf=win.requestAnimationFrame(tick);else destroy();};
  /* the late shut: drawn closed now, whatever the frames have done (frame says closed() from it) */
  const shutNow=()=>{if(dead||!curtain||shut)return;const now=performance.now();if((now-t0)/1000<shutAt)t0=now-shutAt*1000;frame(now);};
  function destroy(){if(dead)return;dead=true;try{win.cancelAnimationFrame(raf);}catch(_){}try{cv.remove();}catch(_){}try{cv.width=0;cv.height=0;}catch(_){}}
  raf=win.requestAnimationFrame(tick);
  return {destroy,canvas:cv,shutAt:curtain?shutAt:null,openAt:curtain?openAt:null,life,shut:shutNow,endsIn:()=>t0+life*1000-performance.now()};
}

const ParkFx=Object.freeze({
  /* The pictures the effects need (their atlases), resolved by the park board's table. */
  assetsFor(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return PICS.map(p=>art(p));},
  /* Fetches and decodes them; answers once each is decoded or has failed. */
  prepare(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return Promise.all(PICS.map(p=>picture(art(p)).ready)).then(list=>list.every(Boolean));},
  /* One view per playing board, beside the park board's (rivals.js: parkFxView). frame(S) draws one frame. */
  create(opts){if(!opts||!opts.board||!opts.board.appendChild)return Object.freeze({frame(){},destroy(){},busy(){return false;},stats(){return null;}});return makeView(opts);},
  /* The match end: a curtain that closes on the match and opens on the end screen, or a victory over it (see endShow). */
  endShow,
  BUDGET
});
return Object.freeze({ParkFx});
};
globalThis.__HYPE_RIVALS_ROUTE_PARKFX__ = "RIVALS_ROUTE_PARKFX_V86";
})();
/* RIVALS_ROUTE_PARKFX_V86 */

}
/* RIVALS_ROUTE_PARKFX_V86 */
