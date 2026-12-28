/* ============================================================================
   HYPE RIVALS: Houses, a route module of rivals.js (startup cut 1b, 2026-10-25).
   The House tab and its three pages (house, housepage, houseedit, houserequests): the Feed and its chat, the
   Members view and its live roster, This week and the Weekly Boss's screens, Find a House, the public House page,
   create and edit, join requests, the House menu, sharing, inviting, leaving and reporting. rivals.js asks for this
   file once its first screen's pictures are in, when a House route is first opened, or at init when the launch
   reopens one, through the preloader (ensureRouteModule), at the content address the core-script manifest names
   under `modules` and under its SRI digest. It defines one install function and its generation, and nothing else:
   install(app) is handed the names of rivals.js's closure this family reads (routeModuleApp in rivals.js) and
   answers the four routes' screens and the hooks rivals.js calls into the family (the hub's House pushes, hints and
   reconnects, the House tab's second tap, a refused Feed or This week control, a repaint of This week, and the
   browser suites' Feed hooks). What the rest of the game shares with the family stays in rivals.js: the House
   state and its adoption from the boot payload, the House code and links, the hub decoders, the House dot, the
   arrival on Home, the Boss arms of the match result and the Fight, This week's state and reads, the race strip,
   the Boss Chest door, the badge and the framed face. The code is rivals.js's own, moved as it was. Edit it as
   part of rivals.js: a change to the names it reads moves routeModuleApp with it, and any edit of this file moves
   its marker, RIVALS_ROUTE_HOUSE_Vn, here and in ROUTE_MODULES, so a copy of one deploy never runs beside
   rivals.js from another.
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.house=function install(app){
const {App,BUSY_ATTR,CARDS,CARD_ART_DEFER,CARD_BY_ID,CARD_BY_SPEC,CHEST_PRESENTED_DELAY_MS,CHEST_TIER,CardKit,ChestFlow,
FRIENDLY_MODES,FRIENDLY_TAG_MAX,HOUSE_ALERT_WEEK_PATTERN,HOUSE_ART,HOUSE_BOSS_BONUS_NEEDED,HOUSE_COLOUR_COUNT,HOUSE_ELDER_ROLES,
HOUSE_EMBLEM_COUNT,HOUSE_EMOJI_KNOWN,HOUSE_EMOJI_SETS,HOUSE_PALETTE,HOUSE_RICH_A,HOUSE_RICH_B,HOUSE_SEATS,
HOUSE_SHAPE_COUNT,HOUSE_WEEK_BATTLE_CAP,HOUSE_WEEK_FRESH_MS,HOUSE_WEEK_OVER_SEEN_KEY,
HOUSE_WEEK_TEAM_CAP,HYPE_RIVALS_TERMS_URL,Host,L,LF,LOCALE_META,LOOT_IMG,MEDALLION_ASCII,MetaArt,NAV_HISTORY_MODE,RAR,
REFERRAL_PASTE_MAX,RawAPI,RivalsAPI,Runtime,SCREENS,SETTINGS_SWITCH_KNOB,Store,TELEGRAM_VIEWPORT_EVENT,accountContinuationCurrent,
accountProviderId,activeLoadoutIdOf,activeLocale,adoptCollectionStanding,adoptLoadoutsProjection,adoptWallet,
afterHoursEnabled,answerTakes,arenaAtTrophies,arenaCatalog,askPlayerAgain,artPairs,artSettle,artShownIn,avatarFrameHtml,avatarLayer,avatarSrc,backHead,beginActionBusy,browserShareSheet,
captureAccountContinuation,cardArtAttrs,clamp,closeOverlay,commercePlayerId,copyPlainText,curIcon,currentArena,deckCardsOf,deckChangesSettled,
deckTabNumber,deviceNote,el,endEntrance,enrichCard,ensurePaymentHub,esc,fillWaitingRegion,fitTightLabels,fmt,fmtDurTop,fmtSeconds,friendlyCopyLink,
friendlyEnterHouse,friendlyGhostButton,friendlyGoldButton,friendlyModeDialog,friendlyModeLabel,friendlyModeMarkHtml,friendlyModeRowsHeld,
friendlyOnHandset,friendlyPastedTag,friendlyRivalBusy,friendlyTag,friendlyTypedTag,houseAdopt,houseAdoptMine,houseAgeHost,houseAgeShare,houseAfterRefusal,
houseAlertChestWeeks,houseAlertCount,houseAlertParts,houseAlertSeenRecord,houseAlertSeenStore,houseAlertUnseen,houseBadgeHtml,
houseBadgeOf,houseBadgeSlot,houseBdi,houseBossBankTurned,houseBossBattleCards,houseBossBattlesLeft,houseBossBonusCount,houseBossDeckCards,
houseBossDeckChoice,houseBossDeckKeep,houseBossFight,houseBossFightOut,houseBossHelperNeedsText,houseBossNextRefillIn,houseBossSwapPlan,houseCardRowHtml,houseCodeFromHouseLink,
houseCodeFromLink,houseDivisionName,houseDotsHtml,houseFeedLine,houseFeedTabLabel,houseFeedUnseenTake,houseFrameBuyUncertain,houseFramedFaceHtml,houseGoAfter,houseIntentsSeenInFeed,houseInviteAnswer,houseIsolate,listSeparator,
houseJoinActionHtml,houseLanguageName,houseMark,houseMembershipAdopt,housePerson,houseRaceGradeArt,houseRaceGradeName,houseRaceMoveHtml,
houseRacePlaceName,houseRaceStripInnerHtml,houseRaceStripsPaint,houseRanksBodyHtml,houseReadMine,houseReadWallet,houseRefreshAfter,houseRefreshRoute,
houseRich,houseSavePreference,houseSeatsText,houseStarsText,houseBattlesLeftText,houseTabMarkHtml,houseTabMarkLabel,houseUI,houseViewKeep,houseViewLast,houseWeekDateFormats,houseWeekDay,houseWeekFetch,houseWeekNow,
houseWeekOverBy,houseWeekPersonName,houseWeekState,houseWeekWarm,houseWireId,hudPills,hydrateArt,idLtrHtml,intlDigits,intlGraphemes,
intlNumber,iosStandaloneShellBox,isTelegram,keepDeviceNote,legalPageUrl,loadoutRowsOf,
localizedConjunction,localizedFailure,lootToItems,ltrNumbers,maxLoadoutsOf,maybeAskHouseNotifications,maybeShowAgeDialog,medallionStyle,motionArrive,nameIsolate,
nativeShareSheet,newHouseChatMessageId,nextFreeLoadoutId,openAccountSheet,openAppLink,openOutboundLink,openOutsideTheGame,
openPublicProfile,ov,overlay,paintKeepingArt,paintSettingsToggle,parkPlaceholderScreen,playAfterHours,playerMedallion,ppAgo,queueDeckOperation,
refreshOnboardingAfterGrant,requestPresentation,rewardLoot,routeShellBody,sameLoadoutId,scr,scrimTapCloses,
scrollerTabStopAttrs,settingsSwitchTrack,shareLinkDialog,shareLinkOf,showActionFailure,skBorrowCards,skHouseCard,
skHouseFeed,skHouseInvite,skHouseMembers,skHouseWeek,stableScope,stateArtHtml,svg,
syncNavAlerts,tickText,toast,triggerAudioAfter,uiAsset,unlocksAtArenaHtml,wireActionAccessibility,wireCard}=app;
const screens={};

/* ---- HOUSE: the tab the Park held, and its three pages (Houses, implementation plan D2) ----
   Four routes, each registered in all four route tables (SCREENS, INSTANT_SHELL_ROUTES,
   ROUTE_SHELL_SHAPE, ENTER_CFG). While Houses are switched off every one of them draws the Park
   exactly; otherwise each hands its whole frame to the entry point its family owns in the
   HOUSES-SHELL sub-region below. An entry point answers the markup of the screen (its .scr-head
   and .scr-body), a promise of that markup, or a finished .screen node, and houseScreenNode
   takes whichever it is given.
     house          params {view}: week, feed or members, else the last -> houseScreenHtml
     housepage      params {code}: the public House page                -> housePageHtml
     houseedit      params {mode}: create or edit                       -> houseEditHtml
     houserequests  no params: join requests, Elder and above           -> houseRequestsHtml */
function houseScreenNode(content){
  /* The Clan the player is in as it is drawn, or none, for the frames App keeps (takeFrameFrom). */
  if(content&&typeof content==='object'&&content.nodeType===1){content.dataset.houseOf=String(Runtime.house?.code||'');return content;}
  const node=el('div',{class:'screen'});
  /* Never an empty screen: a route that commits nothing leaves the player on a blank page. */
  node.innerHTML=String(content??'')||houseLoadingShellHtml(L('rivals.ui.nav_house'),false);
  return node;
}
screens.house = { async render(params,navScope){
  if(Runtime.housesEnabled!==true)return parkPlaceholderScreen();
  return houseScreenNode(await houseScreenHtml(params||{},navScope));
}};
screens.housepage = { async render(params,navScope){
  if(Runtime.housesEnabled!==true)return parkPlaceholderScreen();
  return houseScreenNode(await housePageHtml(params||{},navScope));
}};
screens.houseedit = { async render(params,navScope){
  if(Runtime.housesEnabled!==true)return parkPlaceholderScreen();
  return houseScreenNode(await houseEditHtml(params||{},navScope));
}};
screens.houserequests = { async render(params,navScope){
  if(Runtime.housesEnabled!==true)return parkPlaceholderScreen();
  return houseScreenNode(await houseRequestsHtml(params||{},navScope));
}};

/* ---- HOUSES: shared plumbing (the scaffold owns it; families call it, and change it only by
   naming the change in their report) ----
   Everything below up to the HOUSES region is used by more than one family: the House routes,
   adoption from the boot payload, the House code, the hub decoders and the two Feed hub calls,
   and the Home arrival hook. The RawAPI and RivalsAPI House blocks, the Runtime keys and their
   clearing, NAV_ALERTS.house, routeAlias and the deep links live beside the code they extend. */
const HOUSE_ROUTES=Object.freeze(['house','housepage','houseedit','houserequests']);
/* The two hub calls the Feed makes (C6, wire contract section 8), for the FEED family. Open answers
   the word the server answers -- ok, no_house, disabled or rate_limited -- or offline when this
   client holds no live socket to ask, and then the Feed simply reads over REST, which is the
   authority anyway. Close is best effort and answers whether it reached the server. Neither
   ever throws. */
async function houseFeedHubOpen(){
  let hub=null;
  try{hub=await ensurePaymentHub();}catch(_){hub=null;}
  if(!hub||typeof hub.invoke!=='function')return 'offline';
  try{const answer=await hub.invoke('OpenHouseFeed');return typeof answer==='string'&&answer?answer:'ok';}catch(_){return 'offline';}
}
async function houseFeedHubClose(){
  const hub=Runtime.paymentHub;
  if(!hub||typeof hub.invoke!=='function')return false;
  try{await hub.invoke('CloseHouseFeed');return true;}catch(_){return false;}
}
/* The loading shell a House entry point answers until its family draws the real screen: a head and
   the same shimmering list an instant frame paints, so a stub is never a blank page. */
function houseLoadingShellHtml(title,back){
  return (back?backHead(title):'<div class="scr-head"><span class="scr-title" style="flex:1">'+esc(title)+'</span></div>')
    +'<div class="scr-body rr-skel" aria-hidden="true">'+routeShellBody('list')+'</div>';
}
/* ================================================================ HOUSES-SHELL begin (U1) */
/* The House tab, Find a House, the public House page, create and edit, join requests, the House
   menu and its overlays, the Members view, the Join a House suggestion and the call-back card
   (implementation plan D2, D3, D8, B2-B6, B13, B18, B22; wire contract sections 2, 3 and 6).
   Everything here reads the wire as the contract writes it and adapts nothing it does not draw. */
/* Race | Chat | Members, Race first (D-201, owner 2026-11-14). The views keep their ids: Race is This week,
   Chat (News for a player who may not read chat) is the Feed. */
const HOUSE_VIEWS=Object.freeze(['week','feed','members']);
/* A House name is 3 to 20 characters as a player sees them (B5), and the column holds 64 UTF-16
   units: maxlength is only that backstop, because it counts units and a name of combining marks
   is longer in units than in characters. */
const HOUSE_NAME_MIN=3,HOUSE_NAME_MAX=20,HOUSE_NAME_UNITS_MAX=64;
const HOUSE_SEARCH_MIN=2,HOUSE_SEARCH_DEBOUNCE_MS=300;
/* The Members view paints from the houses/mine answer the tab itself just read when it is this
   fresh, and reads again otherwise (on a switch to it, and on a return to the foreground). */
const HOUSE_MEMBERS_FRESH_MS=5000;
const HOUSE_ROLE_RANK=Object.freeze({member:1,elder:2,coleader:3,leader:4});
const HOUSE_FRAME_IDS=Object.freeze([1,2,3,4,5,6]),HOUSE_BANNER_IDS=Object.freeze([1,2,3,4]);
/* The report reasons a House name can be reported for (wire contract section 3), in the order the
   dialog lists them: the name itself first. */
const HOUSE_REPORT_REASONS=Object.freeze(['offensive_name','hate','sexual','harassment','threats','personal_info','spam','child_safety','self_harm','other']);

/* ---- names, each through a literal key (the census sees only literals) ---- */
function houseRoleName(role){
  switch(String(role||'')){
    case 'leader':return L('rivals.ui.house_role_leader');
    case 'coleader':return L('rivals.ui.house_role_coleader');
    case 'elder':return L('rivals.ui.house_role_elder');
    default:return L('rivals.ui.house_role_member');
  }
}
function houseRoleRank(role){return HOUSE_ROLE_RANK[String(role||'')]||0;}
/* Places are five keys, not an ordinal rule (D9): 1st to 5th. */
function housePlaceName(place){
  switch(Math.trunc(Number(place))){
    case 1:return L('rivals.ui.house_place_1');
    case 2:return L('rivals.ui.house_place_2');
    case 3:return L('rivals.ui.house_place_3');
    case 4:return L('rivals.ui.house_place_4');
    case 5:return L('rivals.ui.house_place_5');
    default:return fmt(place);
  }
}
/* The sixteen palette colours by name (asset handoff 4.0), for the swatches a screen reader names. */
function houseColourName(index){
  switch(Math.trunc(Number(index))){
    case 0:return L('rivals.ui.house_colour_amber');
    case 1:return L('rivals.ui.house_colour_gold');
    case 2:return L('rivals.ui.house_colour_teal');
    case 3:return L('rivals.ui.house_colour_sky');
    case 4:return L('rivals.ui.house_colour_lime');
    case 5:return L('rivals.ui.house_colour_pink');
    case 6:return L('rivals.ui.house_colour_violet');
    case 7:return L('rivals.ui.house_colour_coral');
    case 8:return L('rivals.ui.house_colour_indigo');
    case 9:return L('rivals.ui.house_colour_crimson');
    case 10:return L('rivals.ui.house_colour_navy');
    case 11:return L('rivals.ui.house_colour_forest');
    case 12:return L('rivals.ui.house_colour_plum');
    case 13:return L('rivals.ui.house_colour_cocoa');
    case 14:return L('rivals.ui.house_colour_slate');
    default:return L('rivals.ui.house_colour_night');
  }
}
function houseReportReasonName(reason){
  switch(String(reason||'')){
    case 'offensive_name':return L('rivals.ui.house_report_reason_offensive_name');
    case 'hate':return L('rivals.ui.house_report_reason_hate');
    case 'sexual':return L('rivals.ui.house_report_reason_sexual');
    case 'harassment':return L('rivals.ui.house_report_reason_harassment');
    case 'threats':return L('rivals.ui.house_report_reason_threats');
    case 'personal_info':return L('rivals.ui.house_report_reason_personal_info');
    case 'spam':return L('rivals.ui.house_report_reason_spam');
    case 'child_safety':return L('rivals.ui.house_report_reason_child_safety');
    case 'self_harm':return L('rivals.ui.house_report_reason_self_harm');
    default:return L('rivals.ui.house_report_reason_other');
  }
}
/* A face of a House screen: the Members roster, the member sheet, the public House page, a join request
   and an invite candidate. It wears the frame of its player (owner, 2026-10-09: avatar frames
   everywhere), as the Feed and This week faces do. The face clips what overflows it, so the ring stands
   in a host of the face own size (houseFramedFaceHtml) and adds nothing to the row: each of those rows
   already holds, or was given, the sixth of the face the ring overhangs by on every side, for every
   face, framed or not. A face with no frame comes back exactly as it was. */
function houseFaceHtml(person,size){
  return houseFramedFaceHtml('<span class="lb-face house-face" style="width:'+size+';height:'+size+';'+medallionStyle(person)+'">'+esc(person.ini)+avatarLayer(person.av)+'</span>',person,size);
}
function houseDivisionIcon(grade){
  const index=Math.min(5,Math.max(1,Math.trunc(Number(grade))||1))-1;
  return '<img class="house-division-ic" src="'+esc(uiAsset(HOUSE_ART.divisions[index],'route_house'))+'" alt="" aria-hidden="true">';
}
/* A sentence with a name in it. In markup the name goes in its own <bdi>, so a right-to-left name
   cannot reorder the words around it: the sentence is resolved with a token in place of the name,
   escaped, and the token replaced. In plain text (a toast, an accessible name) the name is wrapped
   in the two Unicode isolates instead. */
const HOUSE_NAME_TOKEN='@@house.name@@';
function houseNamedHtml(sentence,name){return esc(sentence).split(HOUSE_NAME_TOKEN).join('<bdi>'+esc(name)+'</bdi>');}
/* A House code as players see it: with its leading #. */
function houseCodeLabel(code){return '#'+houseCodeFromLink(code);}

/* ---- the House link (D8, D-141) ----
   The universal House link, /h/CODE on the web home every shared link names (SHARE_LINK_ORIGIN), on
   every surface since 2026-10-22, the Mini App included: it opens the app or its store on a phone and
   the web game anywhere else. Until then it was the /rivals/h/ short link, and the Mini App link inside
   Telegram; both are still read below. */
function houseWebLink(code){
  return shareLinkOf('/h/',houseCodeFromLink(code));
}
function houseShareLink(code){return houseWebLink(code);}
/* What the search box accepts as a code: a code with or without its #, or a House link. */
function houseCodeFromText(raw){return houseCodeFromLink(raw)||houseCodeFromHouseLink(raw);}
function houseMineCached(maxAgeMs){
  const cached=Runtime.houseMembers;
  if(!cached||!cached.mine||!Number.isFinite(cached.at))return null;
  return Date.now()-cached.at<=maxAgeMs?cached.mine:null;
}
/* The coins creating a House costs now (wire contract: houses/mine create_cost). Absent from an
   older server, which the Create control then states without a number. */
function houseCreateCost(mine){
  const cost=Math.trunc(Number(mine?.create_cost));
  return Number.isSafeInteger(cost)&&cost>=0?cost:null;
}
function houseEyebrowHtml(text,extra){return '<div class="house-eyebrow"'+(extra||'')+'>'+esc(text)+'</div>';}

/* ---- the House tab (route house, params {view}) ----
   houses/mine decides which screen this is: Find a House without a House, the House itself with
   one. Recommended is asked beside it while the boot payload says the player has no House, so Find
   a House costs one round trip rather than two; a render that finds a House after all drops it. */
async function houseScreenHtml(params,navScope){
  /* What was typed in the search of Find a House, and what it found, is kept for as long as the player goes about the Clan
     screens; asked before the first wait, the route is still the one they come from. */
  if(!HOUSE_ROUTES.includes(App.route))houseUI.find=null;
  const signal=navScope?.abortController?.().signal;
  const options=signal?{signal}:undefined;
  const recommended=!Runtime.house?.code?RivalsAPI.getRecommendedHouses(5,false,options).then(answer=>({answer}),error=>({error})):null;
  const live=App.route==='house'?App.currentNavigationScope():null,view=live?.routeState?.houseView?.view;
  const mine=await houseReadMine(signal);
  /* A view tapped while this read was out stands. The params are this navigation own, so the entry and the scope that
     take them name the view that is drawn, and a sheet opened meanwhile stays over it. */
  const now=live&&App.currentNavigationScope()===live?live.routeState.houseView?.view:view;
  if(now!==view&&Object.hasOwn(params,'view'))params.view=now;
  if(!mine?.house){
    const settled=await (recommended||RivalsAPI.getRecommendedHouses(5,false,options).then(answer=>({answer}),error=>({error})));
    if(settled.error?.name==='AbortError')throw settled.error;
    return houseFindNode(mine,settled,navScope);
  }
  return houseTabNode(mine,params,navScope);
}
function houseTabHeadHtml(){
  return '<div class="scr-head"><span class="scr-title" style="flex:1">'+esc(L('rivals.ui.nav_house'))+'</span>'+hudPills(Store.get())+'</div>';
}
/* The view asked for; else the view the player last had, on a turn to the tab as on a refresh, a way back
   or a launch, and Race until they choose another (houseViewLast: D-203, owner 2026-11-17, taking back
   the turn to Race of D-201). The marks on the tabs say what waits on the others. */
function houseViewPick(params){
  const asked=String(params?.view||'');
  const view=HOUSE_VIEWS.includes(asked)?asked:houseViewLast();
  houseViewKeep(view);
  return view;
}
function houseTabNode(mine,params,navScope){
  houseUI.find=null;
  const view=houseViewPick(params);
  const node=el('div',{class:'screen house-screen','data-house-screen':'tab'});
  node.innerHTML=houseTabHeadHtml()
    /* The approved canvas order (Main.dc.html): the House header, the view tabs, the race strip (lead
       ruling, 2026-09-25). */
    +'<div class="house-top">'+houseHeaderHtml(mine.house)+houseTabsHtml(view)+houseStripHtml(view)+'</div>'
    +'<div class="scr-body house-view" data-house-view="'+view+'">'+houseViewHtml(view,navScope)+'</div>';
  houseViewLifecycle(node,{view,code:String(mine.house.code||''),role:String(mine.role||''),head:houseHeaderKey(mine.house)},navScope);
  houseTurnWatch(navScope);
  /* Every way into a Clan ends here, an accepted request too: asked once, while the answer is still open (B21). */
  navScope?.afterMountBeforeEnter(()=>{void maybeAskHouseNotifications().catch(error=>console.warn('[house notifications ask]',error?.message||error));});
  return node;
}
/* The banner effect a House chose (1 to 4, wire cosmetic_banner), or 0 for none. */
function houseBannerEffectId(house){
  const id=Number(house?.cosmetic_banner);
  return Number.isInteger(id)&&id>=1&&id<=HOUSE_ART.bannerEffects.length?id:0;
}
/* The effect is a 1440 x 400 strip whose ornaments sit at its right end (asset handoff 4.9): it is drawn
   at the size of the box it decorates, anchored right, mirrored in right-to-left by the stylesheet. */
function houseBannerEffectHtml(house,cls){
  const id=houseBannerEffectId(house);
  return id?'<span class="'+cls+'" aria-hidden="true"><img src="'+esc(uiAsset(HOUSE_ART.bannerEffects[id-1],'route_house'))+'" alt=""></span>':'';
}
/* The House header is a row with no box of its own (owner, 2026-10-16: no background, border, effects or
   padding, so more content can be visible): the badge, the name and the line under it, and at its end the
   pennant of the Winner and the menu. The banner effect the House chose (cosmetic_banner) stands behind that end
   alone, from where the words stop to the end of the row: no card ground is left to stand words on over an
   ornament, so the strip is never under the words, which keep the ground a header with no effect gives them. */
/* What the header says of a House beside its online count, which is patched by itself (houseApplyMine). */
function houseHeaderKey(house){
  return JSON.stringify([house?.name,house?.badge,house?.cosmetic_frame??house?.frame??null,house?.level,house?.grade,house?.cosmetic_banner??null,house?.winner_banner===true]);
}
function houseHeaderHtml(house){
  const frame=house.cosmetic_frame??house.frame;
  return '<div class="house-head">'
    +houseBadgeSlot(house.badge,'2.6rem',frame?{frame}:{})
    +'<div class="house-head-text">'
      +'<span class="house-head-name"><bdi>'+esc(house.name)+'</bdi></span>'
      +'<span class="house-head-sub house-dots">'
        /* Level and division are one control (owner, 2026-10-14): it opens the dialog that says what
           they are and where the House stands (houseRanksOpen, HOUSES-WEEK). The online count is not part of it.
           The control is a line of its own inside the line, so each wraps without a lone dot. */
        +houseDotsHtml([
          '<button type="button" class="house-head-ranks house-dots" data-act="houseranks" aria-haspopup="dialog">'
            +houseDotsHtml(['<span>'+esc(L('rivals.ui.house_level',{level:fmt(house.level)}))+'</span>',
              '<span class="house-head-division">'+houseDivisionIcon(house.grade)+'<span>'+esc(houseDivisionName(house.grade))+'</span></span>'+svg('i-help','house-head-help','')])
          +'</button>',
          '<span class="house-head-online"><span class="house-dot" aria-hidden="true"></span><span data-house-online>'+esc(L('rivals.ui.house_online_count',{count:fmt(house.online_count)}))+'</span></span>'])
      +'</span>'
    +'</div>'
    +'<div class="house-head-end">'
      +houseBannerEffectHtml(house,'house-head-effect')
      +(house.winner_banner===true?'<img class="house-head-banner" src="'+esc(uiAsset(HOUSE_ART.winnerBanner,'route_house'))+'" alt="'+esc(L('rivals.ui.house_winner_banner'))+'">':'')
      +'<button type="button" class="iconbtn house-menu-btn" data-act="hmenu" aria-label="'+esc(L('rivals.ui.house_menu'))+'">'+svg('i-dots')+'</button>'
    +'</div>'
    +'</div>';
}
/* The race strip is the WEEK family content (houseRaceStripHtml answers what it says, with no
   control of its own); the tab wraps it in the one control that opens This week. This week itself
   draws no strip (owner, 2026-10-14): its own cards say the place, the stars and the battles waiting,
   and a control that opens the view it stands on goes nowhere. The strip stays in the top block,
   hidden, so a switch to Chat or Members shows it as the last week read left it
   (houseStripShow). */
function houseStripHtml(view){
  let strip='';
  try{strip=String(houseRaceStripHtml()||'');}catch(error){console.error('[house strip]',error);strip='';}
  return strip?'<button type="button" class="house-strip tap" data-act="houseview:week"'+(view==='week'?' hidden':'')+'>'+strip+'</button>':'';
}
function houseStripShow(screen,view){
  const strip=screen?.querySelector?.('.house-top > .house-strip');
  if(strip)strip.hidden=view==='week';
}
function houseTabsHtml(view){
  /* The shared segmented control (.seg, owner 2026-10-17): the House views were the one flat bar. Race |
     Chat | Members (D-201), each wearing its mark (houseTabMarkHtml, in the SHELL region of the core):
     the word in its own span, so the mark stands beside it and a sync can name the tab again. */
  const tab=(id,label)=>{
    const named=houseTabMarkLabel(id,label);
    return '<button type="button" class="tap seg-tab house-tab'+(id===view?' on':'')+'" role="tab" data-act="houseview:'+id+'"'+(named?' aria-label="'+esc(named)+'"':'')+' aria-selected="'+String(id===view)+'" tabindex="'+(id===view?'0':'-1')+'">'
      +'<span class="house-tab-label"><span class="house-tab-text">'+esc(label)+'</span>'+houseTabMarkHtml(id)+'</span></button>';
  };
  return '<div class="seg house-tabs" role="tablist" aria-label="'+esc(L('rivals.ui.house_views'))+'">'
    +tab('week',L('rivals.ui.house_view_week'))+tab('feed',houseFeedTabLabel())+tab('members',L('rivals.ui.house_view_members'))
    +'</div>';
}

/* ---- the three views and their lifecycle ----
   The hook contract every view family keeps (the Feed, This week and Members):
     house<View>ViewHtml(navScope)        the markup of the view, drawn inside .house-view. No network.
     house<View>ViewEnter(node,navScope)  the view is in the DOM (node is its .house-view) and on
                                          screen: after the tab commits, after a switch to it, and
                                          when the app comes back to the foreground showing it.
                                          Start reading here; the Feed opens the hub here.
     house<View>ViewLeave()               the view stops being on screen: a switch to another view,
                                          the tab or route left or re-rendered, or the app going to
                                          the background. Stop what is live; the Feed closes the hub.
   The tab calls them in strict alternation: Leave only after an Enter, never two Enters without a
   Leave between them, and the Leave of a re-rendered tab before the Enter of the frame replacing
   it (a navigation disposes the old scope when the new frame commits, and Enter runs after the
   commit). A superseded render never commits, so it never Enters and never Leaves. The navScope
   handed to Enter is the tab own: a timer or listener a view registers on it goes with the tab,
   and a view switch keeps it. A view whose Html answers the empty string is simply empty.
   The .house-view container is the scroller of the tab (a .scr-body under the pinned head, tabs
   and strip, scrolled back to its top on a switch). A view that pins something of its own, as the
   Feed pins its composer, takes the scrolling over in its own sub-region of the stylesheet
   (.house-view[data-house-view=feed] held still, with its own scroller inside). */
function houseViewHtml(view,navScope){
  try{
    if(view==='week')return String(houseWeekViewHtml(navScope)||'');
    if(view==='members')return String(houseMembersViewHtml(navScope)||'');
    return String(houseFeedViewHtml(navScope)||'');
  }catch(error){console.error('[house view '+view+']',error);return '';}
}
function houseViewEnterCall(view,node,navScope){
  try{
    if(view==='week')houseWeekViewEnter(node,navScope);
    else if(view==='members')houseMembersViewEnter(node,navScope);
    else houseFeedViewEnter(node,navScope);
  }catch(error){console.error('[house view enter '+view+']',error);}
}
function houseViewLeaveCall(view){
  try{
    if(view==='week')houseWeekViewLeave();
    else if(view==='members')houseMembersViewLeave();
    else houseFeedViewLeave();
  }catch(error){console.error('[house view leave '+view+']',error);}
}
/* A read of the Clan nobody tapped for that the link did not carry is asked again, three times on a widening wait, for as
   long as its screen stands: it says nothing by failing, and the Clan the player had left stood on until a tap. */
const HOUSE_READ_AGAIN_MS=Object.freeze([2000,8000,30000]);
function houseAskAgain(navScope,error,tries,ask){
  const wait=HOUSE_READ_AGAIN_MS[tries];
  if(wait==null||!navScope||error?.name==='AbortError'||!(error?.transport===true||error?.retryable===true))return;
  navScope.after(()=>{if(document.visibilityState!=='hidden')ask();},wait);
}
/* Dots and counts are read on a return to the foreground (B18): the member tab does it in houseViewLifecycle, and Find a
   Clan, a Clan page and Join requests here. read answers whether what it read is not what the screen shows, and
   the screen is then drawn again, without a card for a link that fails. Answers the ask itself, for the tab second tap. */
function houseOnReturn(navScope,read){
  if(!navScope)return ()=>{};
  const ask=(tries=0)=>{
    if(!navScope.committed||App.isNavigationScopeSuperseded(navScope)||document.visibilityState==='hidden')return;
    void read(navScope.abortController().signal).then(changed=>{if(changed&&!App.isNavigationScopeSuperseded(navScope))App.refreshUnasked('house-return');},
      error=>houseAskAgain(navScope,error,tries,()=>ask(tries+1)));
  };
  navScope.listen(document,'visibilitychange',()=>ask());
  return ask;
}
function houseViewLifecycle(node,start,navScope){
  if(!navScope)return;
  const state={view:start.view,code:start.code,role:start.role,head:start.head,entered:false};
  const enter=()=>{
    if(state.entered||navScope.disposed||document.visibilityState==='hidden')return;
    const container=node.querySelector('.house-view');
    if(!container||!container.isConnected)return;
    state.entered=true;
    houseViewEnterCall(state.view,container,navScope);
  };
  const leave=()=>{
    if(!state.entered)return;
    state.entered=false;
    houseViewLeaveCall(state.view);
  };
  state.enter=enter;state.leave=leave;
  navScope.routeState.houseView=state;
  navScope.afterMountBeforeEnter(()=>{enter();});
  /* Disposing the scope aborts every controller it made: that is the tab leaving or re-rendering. */
  navScope.abortController().signal.addEventListener('abort',leave,{once:true});
  navScope.listen(document,'visibilitychange',()=>{
    if(!navScope.committed||navScope.disposed)return;
    if(document.visibilityState==='hidden'){leave();return;}
    enter();
    /* Dots and counts are read on a return to the foreground, never pushed (B18). The Members view
       reads its own on Enter; any other view leaves the header count to this read. */
    if(state.view!=='members')void houseRefreshHeader(navScope);
  });
}
/* A tap on a view tab (or the race strip): the view is swapped in place under the same header, the
   old view Leaves first and the new one Enters. A horizontal swipe stays with the main tabs.
   The new view gets a container of its own rather than the element the old view scrolled in (owner,
   installed iPhone app, 2026-10-17: This week, then the Feed, then the message field, and the caret
   stood in an empty band under the composer). The Feed holds its container still and scrolls only its
   stream, but the element it was handed had just been the scroller of This week: a scroll the engine
   still owed it -- a fling WebKit runs on its own thread and a scrollTop of 0 from the page does not
   stop, the place of a return still being settled onto it (settleRouteScroll), a keyboard reveal -- was
   spent on the Feed.
   A fresh element starts at its top with no scroll owed, which is what a view scrolled back to its top
   has to mean. */
function houseViewSwitch(to){
  if(!HOUSE_VIEWS.includes(to)||App.route!=='house')return;
  const scope=App.currentNavigationScope(),state=scope?.routeState?.houseView;
  const screen=scr.firstElementChild,old=screen?.querySelector('.house-view');
  /* The tab as it was last seen, its read owed because the link is gone (LinkWait): nothing of it was entered, and the
     tabs of that picture did nothing. The view asked for is drawn from what this client holds, and the read that comes
     with the link opens the tab on it. */
  const owed=!state&&!!old&&App.owedScreen();
  if(!old||!(state||owed)||(state?state.view:old.getAttribute('data-house-view'))===to)return;
  if(state){state.leave();state.view=to;}
  houseViewKeep(to);App.viewTurned();
  const container=document.createElement('div');
  container.className=old.className;
  container.setAttribute('data-house-view',to);
  container.innerHTML=houseViewHtml(to,scope);
  old.replaceWith(container);
  for(const tab of screen.querySelectorAll('.house-tabs [role="tab"]')){
    const on=tab.getAttribute('data-act')==='houseview:'+to;
    tab.classList.toggle('on',on);tab.setAttribute('aria-selected',String(on));tab.setAttribute('tabindex',on?'0':'-1');
  }
  houseStripShow(screen,to);
  wireActionAccessibility(container);hydrateArt(container);
  /* A view drawn in place is a screen like any other for what moved since it was last seen -- except
     the Feed, a stream that is drawn whole on entry and moves only for what arrives while watched (D4). */
  motionArrive(container,{delay:80,record:to==='feed'});
  if(state)state.enter();else App.owedScreen(container);
}
/* The header count on a return to the foreground. A membership that changed while the app was away
   (removed, a new role, the House closed) re-renders the tab instead. */
async function houseRefreshHeader(navScope,tries=0){
  let mine=null;
  try{mine=await houseReadMine(navScope.abortController().signal);}
  catch(error){houseAskAgain(navScope,error,tries,()=>{void houseRefreshHeader(navScope,tries+1);});return;}
  if(navScope.disposed||App.isNavigationScopeSuperseded(navScope)||App.route!=='house')return;
  houseApplyMine(mine,navScope);
}
/* A fresh houses/mine answer against the tab on screen: the header patched in place -- its count, and the name,
   badge, level and division a House changed since it was drawn (H1 audit, 2026-12-23) -- or the tab re-rendered
   when who the player is in this House has changed, a new role on Chat apart. Answers true when it patched. */
function houseApplyMine(mine,navScope){
  const state=navScope?.routeState?.houseView;
  if(!state)return false;
  const role=String(mine.role||'');
  if(!mine.house||String(mine.house.code||'')!==state.code||(role!==state.role&&state.view!=='feed')){
    const owner=App.backgroundOwner();
    if(App.ownsPresentation(owner))void App.goOwned(owner,'house',App.params,{history:NAV_HISTORY_MODE.replace});
    else App.refreshWhenFree(owner,'house-membership');
    return false;
  }
  /* On Chat a new role changes which messages of the player answer a tap and nothing else on screen, so the field,
     the keyboard and the place in the stream stay (H1 audit, 2026-12-25). */
  if(role!==state.role){state.role=role;houseFeedRenderAll();}
  /* The Boss Chests waiting came with the answer, and the Race view lists them. */
  if(state.view==='week')houseWeekRepaintAll();
  const head=scr.firstElementChild?.querySelector?.('.house-top > .house-head'),key=houseHeaderKey(mine.house);
  if(head&&state.head!==key){
    const fresh=document.createElement('div');
    fresh.innerHTML=houseHeaderHtml(mine.house);
    paintKeepingArt(head,fresh.firstElementChild.innerHTML);
    state.head=key;
    wireActionAccessibility(head);hydrateArt(head);
    return true;
  }
  const count=scr.firstElementChild?.querySelector?.('[data-house-online]');
  if(count)count.textContent=L('rivals.ui.house_online_count',{count:fmt(mine.house.online_count)});
  return true;
}

/* ---- Find a House (D3, B6) ----
   The hero line and three bullets, the rewards waiting (the WEEK family draws them), search, the
   invites received, the requests sent, Recommended, and Create a House with its cost. */
function houseFindNode(mine,recommended,navScope){
  const node=el('div',{class:'screen house-screen','data-house-screen':'find'});
  const claims=Array.isArray(mine.boss_chests)?mine.boss_chests:[];
  let chests='';
  if(claims.length){try{chests=String(houseChestClaimsHtml(claims)||'');}catch(error){console.error('[house chests]',error);chests='';}}
  node.innerHTML=houseTabHeadHtml()
    +'<div class="scr-body house-find">'
      +'<div class="house-find-hero">'
        +'<img class="house-find-hero-art" src="'+esc(uiAsset(HOUSE_ART.findHero,'route_house'))+'" alt="" aria-hidden="true">'
        +'<h1 class="house-find-title">'+esc(L('rivals.ui.house_find_title'))+'</h1>'
        +'<p class="house-find-lead">'+esc(L('rivals.ui.house_find_lead',{count:fmt(HOUSE_SEATS)}))+'</p>'
      +'</div>'
      +'<ul class="house-find-bullets">'
        +'<li><span class="house-bullet-ic house-bullet-give">'+houseMark('i-give')+'</span><span>'+esc(L('rivals.ui.house_find_bullet_give'))+'</span></li>'
        +'<li><span class="house-bullet-ic house-bullet-boss">'+houseMark('i-hstar')+'</span><span>'+esc(L('rivals.ui.house_find_bullet_boss'))+'</span></li>'
        +'<li><span class="house-bullet-ic house-bullet-race">'+houseMark('i-pennant')+'</span><span>'+esc(L('rivals.ui.house_find_bullet_race'))+'</span></li>'
      +'</ul>'
      +chests
      +'<div class="house-search">'
        +svg('i-search','house-search-ic')
        +'<input type="search" class="house-search-input" data-house-search enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" dir="auto" maxlength="'+HOUSE_NAME_UNITS_MAX+'"'
          +' placeholder="'+esc(L('rivals.ui.house_find_search'))+'" aria-label="'+esc(L('rivals.ui.house_find_search'))+'">'
        +'<button type="button" class="house-search-scan" data-act="fscan" aria-label="'+esc(L('rivals.ui.scan_code'))+'">'+svg('i-qr')+'</button>'
      +'</div>'
      +'<div class="house-find-results" data-house-results hidden></div>'
      +'<div class="house-find-browse" data-house-browse data-marrive-list="house.invites">'
        +houseInvitesHtml(Array.isArray(mine.invites)?mine.invites:[],mine.people)
        +houseMyRequestsHtml(Array.isArray(mine.my_requests)?mine.my_requests:[])
        +houseRecommendedHtml(recommended)
      +'</div>'
      +'<p class="house-find-hint">'+esc(L('rivals.ui.house_find_code_hint'))+'</p>'
      +houseCreateButtonHtml(houseCreateCost(mine))
    +'</div>';
  houseSearchWire(node,navScope);
  /* Find a House is where a player in no House is shown all that raises the House dot: the chests
     waiting and the invites received. */
  const shown=()=>houseAlertShown({chests:houseAlertChestWeeks(mine),invites:Array.isArray(mine.invites)?mine.invites.length:0});
  navScope?.afterMountBeforeEnter?.(()=>{shown();});
  /* A request accepted while the player was away is told to nobody here: the Clan is read on the way back, and by a
     second tap on the tab (houseNavAlertReveal). */
  const drawn=houseFindKey(mine),again=houseOnReturn(navScope,async signal=>{
    const changed=houseFindKey(await houseReadMine(signal))!==drawn;
    if(!changed)shown();
    return changed;
  });
  if(navScope)navScope.routeState.houseAgain=()=>again();
  return node;
}
/* What of a houses/mine answer Find a House draws: the Clan the player is in after all, the chests, the invites and the
   requests sent. */
function houseFindKey(mine){
  const codes=rows=>(Array.isArray(rows)?rows:[]).map(row=>String(row?.house?.code||''));
  return JSON.stringify([String(mine?.house?.code||''),houseAlertChestWeeks(mine),codes(mine?.invites),codes(mine?.my_requests)]);
}
function houseCreateButtonHtml(cost){
  const price=cost==null
    ?'<span class="house-cost">'+curIcon('coin')+'<span>'+esc(L('rivals.ui.house_create_costs_coins'))+'</span></span>'
    :'<span class="house-cost">'+curIcon('coin')+'<span class="num">'+esc(fmt(cost))+'</span></span>';
  return '<button type="button" class="btn btn-violet house-create-btn" data-act="hcreate"><span class="house-create-label">'+esc(L('rivals.ui.house_create'))+'</span>'+price+'</button>';
}
/* An invite does not lift a Clan floor: the server refuses its Join under the floor and says how many more Trophies
   it needs (owner, 2026-11-17). So an invite to a Clan whose floor is above the Trophies the player holds shows that
   floor where its Join stood, as a search result under its floor does, and keeps its Decline; its page still offers
   the Join, with the floor under it. */
function houseInviteFloorAbove(house){
  const floor=Math.max(0,Math.trunc(Number(house?.trophy_floor)||0));
  return floor>Math.max(0,Math.trunc(Number(Store.get()?.trophies)||0))?floor:0;
}
function houseInvitesHtml(invites,people){
  const rows=invites.map(invite=>{
    const house=invite?.house,code=houseCodeFromLink(house?.code);
    if(!code)return '';
    const inviter=housePerson(people,invite.inviter),floor=houseInviteFloorAbove(house);
    const actions='<span class="house-row-actions">'
      +(floor
        ?'<span class="house-chip" data-house-floor style="justify-content:center;">'+svg('i-trophy','','width:.8rem;height:.8rem')+'<span class="num">'+esc(fmt(floor))+'</span></span>'
        :'<button type="button" class="btn btn-green house-join-btn" data-act="hinviteok:'+code+'"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_join'))+'</span></button>')
      +'<button type="button" class="btn btn-ghost house-join-btn" data-act="hinviteno:'+code+'"><span class="house-btn-label">'+esc(L('rivals.ui.house_decline'))+'</span></button>'
      +'</span>';
    return houseCardRowHtml(house,{action:actions,sub:houseNamedHtml(L('rivals.ui.house_invited_by',{name:HOUSE_NAME_TOKEN}),inviter.name),arrive:'house.invites'});
  }).join('');
  return rows?houseEyebrowHtml(L('rivals.ui.house_find_invites'))+'<div class="house-list" data-house-invites>'+rows+'</div>':'';
}
function houseMyRequestsHtml(requests){
  const rows=requests.map(request=>{
    const house=request?.house,code=houseCodeFromLink(house?.code);
    if(!code)return '';
    const action='<button type="button" class="btn btn-ghost house-join-btn" data-act="hwithdraw:'+code+'"><span class="house-btn-label">'+esc(L('rivals.ui.house_withdraw'))+'</span></button>';
    return houseCardRowHtml(house,{action});
  }).join('');
  return rows?houseEyebrowHtml(L('rivals.ui.house_find_requests'))+'<div class="house-list" data-house-my-requests>'+rows+'</div>':'';
}
function houseRecommendedHtml(settled){
  if(settled?.error){
    return houseEyebrowHtml(L('rivals.ui.house_find_recommended'))
      +'<div class="house-empty" data-house-recommended-failed><p>'+esc(L('rivals.ui.house_find_load_failed'))+'</p>'
      +'<button type="button" class="btn btn-ghost house-retry" data-act="hretry"><span class="house-btn-label">'+esc(L('rivals.ui.retry'))+'</span></button></div>';
  }
  const houses=Array.isArray(settled?.answer?.houses)?settled.answer.houses:[];
  const active='<span class="house-dot" aria-hidden="true"></span>'+esc(L('rivals.ui.house_active_when_you_play'));
  /* The green line is said only of a House the server calls active (owner 2026-10-08: most of the
     Houses recommended were dead, and every row said this). A House that is only starting keeps its
     New tag and no line, and one offered because nothing livelier can be entered says nothing. */
  const rows=houses.map(house=>houseCardRowHtml(house,house.active===true?{sub:active,subClass:'house-card-active'}:{})).join('');
  return houseEyebrowHtml(L('rivals.ui.house_find_recommended'))
    +(rows?'<div class="house-list" data-house-recommended>'+rows+'</div>'
      :'<div class="house-empty" data-house-recommended-empty>'+houseStateArtHtml(HOUSE_ART.states.none,'house-empty-art')+'<p>'+esc(L('rivals.ui.house_find_none_yet'))+'</p></div>');
}
/* Search: debounced, at least two characters as a player sees them unless the text is a code or a
   House link, and every read aborted by the next keystroke and by the tab leaving. */
function houseSearchWire(node,navScope){
  const input=node.querySelector('[data-house-search]'),results=node.querySelector('[data-house-results]'),browse=node.querySelector('[data-house-browse]');
  if(!input||!results||!browse||!navScope)return;
  let timer=null,controller=null;
  const clear=()=>{results.hidden=true;results.innerHTML='';browse.hidden=false;};
  const keep=houses=>{houseUI.find=input.value?{account:captureAccountContinuation(),text:input.value,houses}:null;};
  const found=houses=>{
    results.hidden=false;browse.hidden=true;
    results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))
      +(houses.length?'<div class="house-list" data-house-search-results>'+houses.map(house=>houseCardRowHtml(house)).join('')+'</div>'
        :'<p class="house-empty-line" data-house-search-none>'+esc(L('rivals.ui.house_find_none'))+'</p>');
  };
  /* held is what the screen drawn before this one had found: it stands while the same is asked again, and an answer
     that says the same, or none, writes nothing. */
  const run=async(held=null)=>{
    timer=null;
    /* The results and the lists under the search box are two parts of the page, each hidden while the
       other shows, so on a House tab that was opened a search started the entrance of the page again on
       whichever it showed (endEntrance). */
    if(!held)endEntrance(node);
    const raw=String(input.value||'').trim();
    const code=houseCodeFromText(raw),query=code||raw.replace(/^#/,'').trim();
    controller?.abort();controller=null;
    const seq=++houseUI.searchSeq;
    let length=0;
    try{length=[...intlGraphemes(activeLocale()).segment(query)].length;}catch(_){length=query.length;}
    if(!code&&length<HOUSE_SEARCH_MIN){clear();return;}
    controller=navScope.abortController();
    if(!held){
      results.hidden=false;browse.hidden=true;
      results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))+'<div class="house-list house-search-wait rr-skel-in" aria-hidden="true">'+skHouseCard(2)+skHouseCard(2)+skHouseCard(2)+'</div>';
    }
    try{
      const answer=await RivalsAPI.searchHouses(query,{signal:controller.signal});
      if(seq!==houseUI.searchSeq||navScope.disposed||App.isNavigationScopeSuperseded(navScope))return;
      const houses=Array.isArray(answer?.houses)?answer.houses:[];
      if(String(input.value||'').trim()===raw)keep(houses);
      if(held){if(JSON.stringify(houses)===JSON.stringify(held))return;endEntrance(node);}
      found(houses);
      wireActionAccessibility(results);hydrateArt(results);
    }catch(error){
      if(held||error?.name==='AbortError'||seq!==houseUI.searchSeq||navScope.disposed)return;
      results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))+'<p class="house-empty-line">'+esc(localizedFailure(error))+'</p>';
    }
  };
  navScope.listen(input,'input',()=>{
    keep(null);
    if(timer!=null)navScope.cancelAfter(timer);
    timer=navScope.after(()=>{void run();},HOUSE_SEARCH_DEBOUNCE_MS);
  });
  /* Drawn again over a search -- the way back from a Clan page, a request sent, a Join refused -- the screen is the one
     the player left: the text, what it found, and the same asked again behind it once this frame is the one on screen. */
  const held=houseUI.find&&accountContinuationCurrent(houseUI.find.account)?houseUI.find:null;
  if(held){
    input.value=held.text;
    if(held.houses)found(held.houses);
    navScope.afterMountBeforeEnter(()=>{void run(held.houses);});
  }
  /* The Enter that ends a conversion in a Chinese, Japanese or Korean input method belongs to the method, not to
     the search (H1 audit, 2026-11-11): it comes marked as composing, or as key code 229 where WebKit ends the
     composition before the key. */
  navScope.listen(input,'keydown',event=>{
    if(event.key!=='Enter'||houseImeEnter(event))return;
    event.preventDefault();
    if(timer!=null)navScope.cancelAfter(timer);
    void run();
    /* The Search key of a phone keyboard shows what it found: the keyboard stood over the Clans. */
    if(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches)input.blur();
  });
}

/* ---- the Members view (D3, B14, B18, B13) ----
   Members N/30, online now, Invite; the join-request row for Elders and above; the roster with the
   dot, name, role, trophies, the stars and cards given this week, when they were last seen or
   how long they have been away, and Call back; Show me online to my House. Dots and counts are read
   when the view opens and when the app comes back to the foreground, never pushed. The view paints
   from the houses/mine answer the tab read a moment ago, and reads again when that answer is stale.
   The roster itself is live while the view is on screen (QA PQA-104): see the roster registration
   below, which reads houses/mine again when somebody joins, leaves, is removed or changes role. */
let houseMembersRead=null;
function houseMembersViewHtml(navScope){
  const mine=houseMineCached(Number.POSITIVE_INFINITY);
  return '<div class="house-members" data-house-members>'+(mine?.house?houseMembersBodyHtml(mine):'<div class="rr-skel-in" aria-hidden="true">'+skHouseMembers()+'</div>')+'</div>';
}
function houseMembersViewEnter(node,navScope){
  const body=node?.querySelector?.('[data-house-members]'),cached=houseMineCached(Number.POSITIVE_INFINITY);
  if(body?.querySelector?.('.house-members-head')){
    houseMembersShown(cached);
    /* What the view was drawn with, so the same answer read again later writes nothing (D-121). */
    if(cached?.house)houseMembersPainted.set(body,houseMembersBodyHtml(cached));
  }
  houseRosterLiveEnter(node,navScope);
  if(houseMineCached(HOUSE_MEMBERS_FRESH_MS))return false;
  houseMembersRead?.abort();
  const controller=navScope?.abortController?.()||new AbortController();
  houseMembersRead=controller;
  void houseReadMine(controller.signal).then(mine=>{
    if(houseMembersRead===controller)houseMembersRead=null;
    if(controller.signal.aborted||navScope?.disposed||App.isNavigationScopeSuperseded(navScope))return;
    if(!houseApplyMine(mine,navScope))return;
    houseMembersPaint(node,mine);
  },error=>{if(houseMembersRead===controller)houseMembersRead=null;if(error?.name!=='AbortError'&&!controller.signal.aborted)console.warn('[house members]',error?.message||error);});
  return true;
}
/* The Members view shows an Elder and above how many join requests wait: their row heads the roster. */
function houseMembersShown(mine){
  if(!mine?.house||!HOUSE_ELDER_ROLES.includes(String(mine.role||'')))return false;
  return houseAlertShown({requests:Array.isArray(mine.requests)?mine.requests.length:0});
}
function houseMembersViewLeave(){
  houseMembersRead?.abort();houseMembersRead=null;
  houseRosterLiveLeave();
  return true;
}
/* One paint of the roster from a houses/mine answer, the scroll position kept. The markup a body was
   last drawn with is kept beside it, and the same markup is never written twice: a roster read again
   with the same answer writes nothing (D-121). Answers whether it wrote. */
const houseMembersPainted=new WeakMap();
function houseMembersPaint(node,mine){
  const body=node?.querySelector?.('[data-house-members]');
  if(!body||!body.isConnected||!mine?.house)return false;
  const html=houseMembersBodyHtml(mine);
  if(houseMembersPainted.get(body)===html){houseMembersShown(mine);return false;}
  const top=node.scrollTop;
  /* A roster that did change keeps the faces of everyone still in it (paintKeepingArt). */
  paintKeepingArt(body,html);
  node.scrollTop=top;
  houseMembersPainted.set(body,html);
  wireActionAccessibility(body);hydrateArt(body);
  houseMembersShown(mine);
  return true;
}

/* ---- the live roster (QA PQA-104) ----
   While the Members view is on screen this connection holds a roster registration of its own
   (OpenHouseRoster), apart from the Feed one, so a Feed and a roster never close each other. The
   server tells it RivalsHouseChanged with reason roster when somebody joins, leaves, is removed or
   changes role, and nothing else about chat; the view reads houses/mine once for a burst of those,
   a moment after the first, and draws only what changed. The registration is opened before that
   read, so no change falls between them, kept for a moment across a redraw of the tab (the tab
   Leaves a frame just before it Enters the one replacing it), closed when the view goes or the page
   is hidden, and asked for again on a new connection. A hint that ends it on the server (removed,
   left, disbanded) is forgotten here first, so the next Enter opens it again. A connection given up during an
   outage is never built again by itself (H1 audit, 2026-11-11), so a roster on screen asks again when the link is
   back, and an open that could not reach the hub is tried again after a pause that doubles up to half a minute. */
const HOUSE_ROSTER_LEAVE_GRACE_MS=1500;
const HOUSE_ROSTER_READ_DELAY_MS=600;
const HOUSE_ROSTER_REOPEN_MS=10000;
const HOUSE_ROSTER_ENDING_HINTS=Object.freeze(['removed','left','disbanded']);
const hrView={entered:false,token:0,code:'',node:null,scope:null,hub:'closed',hubConnection:null,leaveTimer:null,retry:null,retryMs:0,readTimer:null,reading:false,again:false,missed:false,readAgainMs:0};
const HOUSE_ROSTER_OPEN_AGAIN_MS=Object.freeze([2000,30000]);
let houseRosterOnlineBound=false;
async function houseRosterHubOpen(){
  let hub=null;
  try{hub=await ensurePaymentHub();}catch(_){hub=null;}
  if(!hub||typeof hub.invoke!=='function')return 'offline';
  try{const answer=await hub.invoke('OpenHouseRoster');return typeof answer==='string'&&answer?answer:'ok';}catch(_){return 'offline';}
}
async function houseRosterHubClose(){
  const hub=Runtime.paymentHub;
  if(!hub||typeof hub.invoke!=='function')return false;
  try{await hub.invoke('CloseHouseRoster');return true;}catch(_){return false;}
}
function houseRosterCurrent(token){return hrView.entered&&hrView.token===token&&!!hrView.node&&hrView.node.isConnected;}
function houseRosterLiveEnter(node,navScope){
  const code=houseCodeFromLink(Runtime.house?.code);
  if(Runtime.housesEnabled!==true||!code||!node)return false;
  const keep=hrView.code===code&&hrView.hubConnection===Runtime.paymentHub&&(hrView.hub==='leaving'||(hrView.entered&&hrView.hub==='open'));
  houseRosterHubKeep();
  if(!houseRosterOnlineBound){houseRosterOnlineBound=true;window.addEventListener('online',houseRosterOnline);}
  hrView.token+=1;
  const token=hrView.token;
  hrView.entered=true;hrView.code=code;hrView.node=node;hrView.scope=navScope||null;
  /* A kept registration may have been told something while no roster was on screen to read it. */
  if(keep){hrView.hub='open';if(hrView.missed)houseRosterReadSoon(token);return true;}
  if(hrView.hub==='leaving')houseRosterHubRelease();
  void houseRosterOpen(token);
  return true;
}
function houseRosterLiveLeave(){
  if(!hrView.entered)return false;
  hrView.entered=false;hrView.token+=1;hrView.node=null;hrView.scope=null;
  if(hrView.readTimer){clearTimeout(hrView.readTimer);hrView.readTimer=null;hrView.missed=true;}
  if(hrView.retry){clearTimeout(hrView.retry);hrView.retry=null;}
  if(hrView.hub==='open'&&document.visibilityState!=='hidden'){
    hrView.hub='leaving';
    hrView.leaveTimer=window.setTimeout(houseRosterHubRelease,HOUSE_ROSTER_LEAVE_GRACE_MS);
    return true;
  }
  if(hrView.hub!=='closed'){hrView.hub='closed';hrView.hubConnection=null;void houseRosterHubClose();}
  return true;
}
function houseRosterHubKeep(){if(hrView.leaveTimer){clearTimeout(hrView.leaveTimer);hrView.leaveTimer=null;}}
function houseRosterHubRelease(){
  houseRosterHubKeep();
  if(hrView.hub!=='leaving')return false;
  hrView.hub='closed';hrView.hubConnection=null;
  void houseRosterHubClose();
  return true;
}
/* Open, then read. A refused open is asked once more when the four-in-ten-seconds window has passed. */
async function houseRosterOpen(token){
  const code=hrView.code;
  hrView.hub='opening';
  const answer=await houseRosterHubOpen();
  if(!houseRosterCurrent(token)){
    /* Left while the open was on its way: what it registered is taken back, unless the roster of the
       same House was entered again meanwhile, whose own open went out after this one. */
    if(answer==='ok'&&!(hrView.entered&&hrView.code===code))void houseRosterHubClose();
    return;
  }
  hrView.hub=answer==='ok'?'open':'closed';
  hrView.hubConnection=answer==='ok'?Runtime.paymentHub:null;
  if(answer==='rate_limited'&&!hrView.retry){
    hrView.retry=window.setTimeout(()=>{hrView.retry=null;if(houseRosterCurrent(token)&&hrView.hub==='closed')void houseRosterOpen(token);},HOUSE_ROSTER_REOPEN_MS);
  }
  if(answer==='offline'&&!hrView.retry){
    const [first,most]=HOUSE_ROSTER_OPEN_AGAIN_MS;
    hrView.retryMs=Math.min(most,hrView.retryMs?hrView.retryMs*2:first);
    hrView.retry=window.setTimeout(()=>{hrView.retry=null;if(houseRosterCurrent(token)&&hrView.hub==='closed'&&document.visibilityState!=='hidden')void houseRosterOpen(token);},hrView.retryMs);
  }
  if(answer==='ok')hrView.retryMs=0;
  /* In no Clan any more (removed, or left on another device, while this one was off the link) is read as well: the
     roster of the Clan they were in stood on with nothing to say otherwise (H1 audit, 2026-12-23). */
  if(answer==='ok'||answer==='no_house')houseRosterReadSoon(token);
}
/* The link is back: a roster on screen whose registration is not on the live connection opens it again, which
   builds the connection, then reads. One registered on the live connection, which reconnects on its own, is left
   to it. */
function houseRosterOnline(){
  const token=hrView.token;
  if(!houseRosterCurrent(token)||document.visibilityState==='hidden'||hrView.hub==='opening')return;
  if(hrView.hub==='open'&&!!Runtime.paymentHub&&hrView.hubConnection===Runtime.paymentHub)return;
  hrView.hub='closed';hrView.hubConnection=null;
  void houseRosterOpen(token);
}
/* RivalsHouseChanged roster, for the House on screen: one read a moment later, whatever the burst. */
function houseRosterHintReceived(p){
  const token=hrView.token;
  if(!p||p.houseCode!==hrView.code||hrView.hub==='closed')return false;
  if(!houseRosterCurrent(token)||App.route!=='house'){hrView.missed=true;return true;}
  houseRosterReadSoon(token);
  return true;
}
function houseRosterReadSoon(token){
  if(hrView.readTimer||!houseRosterCurrent(token))return;
  hrView.readTimer=window.setTimeout(()=>{hrView.readTimer=null;if(houseRosterCurrent(token))void houseRosterRead(token);},HOUSE_ROSTER_READ_DELAY_MS);
}
async function houseRosterRead(token){
  if(hrView.reading){hrView.again=true;return;}
  hrView.reading=true;hrView.missed=false;
  try{
    const node=hrView.node,navScope=hrView.scope;
    let mine=null;
    try{mine=await houseReadMine(navScope?.abortController?.().signal);hrView.readAgainMs=0;}catch(error){houseRosterReadOwed(error);return;}
    if(!houseRosterCurrent(token)||navScope?.disposed||(navScope&&App.isNavigationScopeSuperseded(navScope)))return;
    /* A change of who the player is in this House draws the tab again instead. */
    if(!houseApplyMine(mine,navScope))return;
    houseMembersPaint(node,mine);
  }finally{
    hrView.reading=false;
    if(hrView.again){hrView.again=false;houseRosterReadSoon(hrView.token);}
  }
}
/* A read the link did not carry leaves the change it was asked for untold, and nothing else would ask: it is asked again
   after the pause an open that failed waits, for as long as the roster stands. */
function houseRosterReadOwed(error){
  if(error?.name==='AbortError'||!(error?.transport===true||error?.retryable===true))return;
  const [first,most]=HOUSE_ROSTER_OPEN_AGAIN_MS,token=hrView.token;
  hrView.missed=true;hrView.readAgainMs=Math.min(most,hrView.readAgainMs?hrView.readAgainMs*2:first);
  window.setTimeout(()=>{if(hrView.missed&&houseRosterCurrent(token)&&document.visibilityState!=='hidden')houseRosterReadSoon(token);},hrView.readAgainMs);
}
/* A hint that ends the roster registration on the server. Answers whether one was forgotten. */
function houseRosterRegistrationEnded(p){
  if(!p||!HOUSE_ROSTER_ENDING_HINTS.includes(String(p.reason||''))||p.houseCode!==hrView.code||hrView.hub==='closed')return false;
  houseRosterHubKeep();
  hrView.hub='closed';hrView.hubConnection=null;
  return true;
}
/* A new server connection holds no roster registration: a roster on screen asks again, then reads. A connection
   that came back by itself is the same object here and a new one on the server (H1 audit, 2026-12-23): it was taken
   for the one the roster was registered on, so after any short drop of the link Members drew no join, leave or role
   change until the player left it and came back. */
function houseRosterHubConnected(kind){
  if(!hrView.entered&&hrView.hub==='leaving'){houseRosterHubKeep();hrView.hub='closed';hrView.hubConnection=null;return false;}
  const token=hrView.token;
  if(!houseRosterCurrent(token)||document.visibilityState==='hidden')return false;
  if(kind!=='reconnected'&&(hrView.hub==='opening'||(hrView.hub==='open'&&hrView.hubConnection===Runtime.paymentHub)))return false;
  hrView.hub='closed';hrView.hubConnection=null;
  void houseRosterOpen(token);
  return true;
}
function houseMembersBodyHtml(mine){
  const house=mine.house,role=String(mine.role||''),people=mine.people||{};
  const members=(Array.isArray(mine.members)?mine.members:[]).slice();
  const requests=HOUSE_ELDER_ROLES.includes(role)&&Array.isArray(mine.requests)?mine.requests:[];
  const online=members.filter(member=>member.online===true).length;
  return '<div class="house-members-head">'
      +'<span class="house-members-counts">'
        +'<span class="house-members-count num">'+esc(L('rivals.ui.house_members_label',{count:houseSeatsText(house.member_count)}))+'</span>'
        +'<span class="house-members-online"><span class="house-dot" aria-hidden="true"></span><span data-house-online-now>'+esc(L('rivals.ui.house_online_now',{count:fmt(online)}))+'</span></span>'
      +'</span>'
      +'<button type="button" class="btn btn-gold house-invite-btn" data-act="hinvite"><span class="sheen"></span><span class="house-btn-label">'+svg('i-invite')+esc(L('rivals.ui.house_invite'))+'</span></button>'
    +'</div>'
    +(requests.length?'<button type="button" class="house-requests-row tap" data-act="hrequests"><span class="house-requests-count num">'+esc(fmt(requests.length))+'</span><span class="house-requests-label">'+esc(L('rivals.ui.house_requests_row'))+'</span>'+svg('i-chev','house-chev')+'</button>':'')
    +'<div class="house-roster-cols" aria-hidden="true"><span>'+esc(L('rivals.ui.house_roster_week'))+'</span><span>'+esc(L('rivals.ui.house_roster_stars'))+'</span><span>'+esc(L('rivals.ui.house_roster_given'))+'</span></div>'
    +'<div class="house-roster" role="list">'+members.map(member=>houseMemberRowHtml(member,people)).join('')+'</div>'
    +houseShowOnlineHtml(mine);
}
/* Seen 2 hours ago under a day, Away 9 days from a day on; nothing at all for a dot the member
   keeps hidden (Appear offline), because the roster shows contributions and never failures. */
function houseMemberPresenceHtml(member){
  if(member.online===true)return '<span class="house-member-online">'+esc(L('rivals.ui.online'))+'</span>';
  const away=Math.trunc(Number(member.away_days));
  if(Number.isFinite(away)&&away>=1){
    let days='';
    try{days=intlNumber('unit:day:long',{style:'unit',unit:'day',unitDisplay:'long',maximumFractionDigits:0}).format(away);}catch(_){days=fmt(away);}
    return '<span class="house-member-away">'+esc(L('rivals.ui.house_away',{time:days}))+'</span>';
  }
  const ago=member.last_active_utc!=null?ppAgo(member.last_active_utc):'';
  return ago?'<span>'+esc(L('rivals.ui.house_seen',{ago}))+'</span>':'';
}
function houseMemberRowHtml(member,people){
  const tag=String(member?.public_tag||'');
  if(!tag)return '';
  const person=housePerson(people,tag),self=member.is_self===true,role=String(member.role||'member');
  const pill=self?'<span class="house-role house-role-you">'+esc(L('rivals.ui.you'))+'</span>':'<span class="house-role house-role-'+esc(role)+'">'+esc(houseRoleName(role))+'</span>';
  const presence=houseMemberPresenceHtml(member);
  const trophies=svg('i-trophy','','width:.8rem;height:.8rem')+'<span class="num">'+esc(fmt(member.trophies))+'</span>';
  const sub='<span class="house-member-sub house-dots">'+houseDotsHtml([trophies+(self?'':pill),
    self?'<span>'+esc(houseRoleName(role))+'</span>':'',member.online===true?'':presence])+(member.online===true?presence:'')+'</span>';
  let trailing;
  if(member.can_call_back===true)trailing='<button type="button" class="btn house-btn-blue house-callback-btn" data-act="hcallback:'+esc(tag)+'"><span class="house-btn-label">'+houseMark('i-callback')+esc(L('rivals.ui.house_call_back'))+'</span></button>';
  else if(member.call_back_pending===true)trailing='<span class="house-chip house-called">'+svg('i-check','','width:.8rem;height:.8rem')+esc(L('rivals.ui.house_called'))+'</span>';
  else trailing='<span class="house-member-stat num">'+houseMark('i-hstar','house-star')+esc(fmt(member.week_stars))+'</span><span class="house-member-stat house-member-given num">'+esc(fmt(member.week_cards_given))+'</span>';
  return '<div class="house-member'+(self?' house-member-self':'')+'" role="listitem" data-house-member="'+esc(tag)+'">'
    +'<button type="button" class="house-member-open" data-act="hmember:'+esc(tag)+'">'
      +'<span class="house-member-face">'+houseFaceHtml(person,'2.6rem')+(member.online===true?'<span class="house-dot house-dot-ring" aria-hidden="true"></span>':'')+'</span>'
      +'<span class="house-member-main"><span class="house-member-name"><bdi class="name-cut" dir="auto">'+esc(person.name)+'</bdi>'+(self?pill:'')+'</span>'+sub+'</span>'
    +'</button>'
    +trailing
    +'</div>';
}
/* Show me online to my House (B18): house_show_online when the player has set it; otherwise what
   the server already applied, which is whether the roster shows the player own dot at all. */
function houseShowOnlineState(mine){
  const chosen=Runtime.notifications?.house_show_online;
  if(chosen===true||chosen===false)return chosen;
  const self=(Array.isArray(mine?.members)?mine.members:[]).find(member=>member.is_self===true);
  return !!self&&Object.hasOwn(self,'online');
}
function houseShowOnlineHtml(mine){
  const on=houseShowOnlineState(mine);
  return '<div class="house-show-online tap" data-act="hshowonline" role="switch" aria-checked="'+String(on)+'" aria-label="'+esc(L('rivals.ui.house_show_online'))+'">'
    +'<span class="house-show-online-text"><span class="house-show-online-head">'+esc(L('rivals.ui.house_show_online'))+'</span><span class="house-show-online-sub">'+esc(L('rivals.ui.house_show_online_sub'))+'</span></span>'
    +'<span data-sw style="'+settingsSwitchTrack(on)+'"><span style="'+SETTINGS_SWITCH_KNOB+'"></span></span>'
    +'</div>';
}
/* The switch moves on the tap and pulses while the save is out, the way the Settings switches do;
   a refused save puts it back and says why. The player own row then shows what the save decided. */
async function houseShowOnlineToggle(row){
  if(!row)return;
  const next=row.getAttribute('aria-checked')!=='true';
  paintSettingsToggle(row,next);
  const release=beginActionBusy(row,'toggle');
  try{
    await houseSavePreference('house_show_online',next);
    const cached=Runtime.houseMembers?.mine,self=cached?.members?.find?.(member=>member.is_self===true);
    if(self&&cached.house&&(self.online===true)!==next)cached.house.online_count=Math.max(0,Math.trunc(Number(cached.house.online_count)||0)+(next?1:-1));
    if(self){if(next)self.online=true;else delete self.online;}
    /* The roster may have been drawn again while the save was out, with the value before it. */
    const screen=App.route==='house'?scr.firstElementChild:null,node=screen?.querySelector?.('.house-view[data-house-view="members"]'),count=screen?.querySelector?.('[data-house-online]');
    if(node&&cached)houseMembersPaint(node,cached);
    if(count&&cached?.house)count.textContent=L('rivals.ui.house_online_count',{count:fmt(cached.house.online_count)});
  }catch(error){
    paintSettingsToggle(row,!next);
    showActionFailure(error);
  }finally{release?.();}
}
async function houseCallBack(tag){
  const target=friendlyTag(tag);
  if(!target)return;
  const owner=App.presentationOwner();
  try{
    await RivalsAPI.callBackHouseMember(target);
    const mine=Runtime.houseMembers?.mine,member=mine?.members?.find?.(row=>row.public_tag===target);
    if(member){member.can_call_back=false;member.call_back_pending=true;}
    toast(L('rivals.ui.house_call_back_sent',{name:houseIsolate(housePerson(mine?.people,target).name)}),'i-check');
    if(!App.ownsRoute(owner))return;
    const node=scr.firstElementChild?.querySelector?.('.house-view[data-house-view="members"]');
    if(node&&mine)houseMembersPaint(node,mine);
  }catch(error){showActionFailure(error);await houseAfterRefusal(error,owner);}
}

/* ---- member actions (B2) ----
   Who may do what to whom: nobody acts on themselves or on a role equal to or above their own,
   except the Leader handing over leadership. The server decides in the write; this only offers
   what the matrix allows. Mute belongs to the FEED family (houseMuteActionHtml). */
function houseMemberActions(actorRole,target){
  const actor=houseRoleRank(actorRole),rank=houseRoleRank(target?.role);
  const out=[];
  if(!target||target.is_self===true||!actor||rank>=actor)return out;
  if(target.role==='member'&&actor>=HOUSE_ROLE_RANK.coleader)out.push('promote_elder');
  if(target.role==='elder'&&actor===HOUSE_ROLE_RANK.leader)out.push('promote_coleader');
  if(target.role==='elder'&&actor>=HOUSE_ROLE_RANK.coleader)out.push('demote_member');
  if(target.role==='coleader'&&actor===HOUSE_ROLE_RANK.leader)out.push('demote_elder');
  if(actor>=HOUSE_ROLE_RANK.elder)out.push('remove');
  if(actor===HOUSE_ROLE_RANK.leader)out.push('transfer');
  return out;
}
/* The member and the role the open member sheet was drawn with: a promote or a demote names the step it was
   offered as, so a sheet left open over a lost answer asks the same step again (H1-P2, 2026-11-12). */
let houseMemberSheetDrawn=null;
function houseMemberSheet(tag){
  const mine=Runtime.houseMembers?.mine,target=mine?.members?.find?.(member=>member.public_tag===tag);
  if(!mine?.house||!target)return;
  houseMemberSheetDrawn={tag:friendlyTag(tag),role:String(target.role||'')};
  const person=housePerson(mine.people,tag),actions=houseMemberActions(mine.role,target);
  const row=(act,glyph,label,cls)=>'<button type="button" class="btn btn-ghost house-action-row'+(cls?' '+cls:'')+'" data-act="'+act+'"><span class="house-btn-label">'+svg(glyph,'','flex:none;width:1rem;height:1rem')+esc(label)+'</span></button>';
  const code=esc(tag);
  let buttons=row('hprofile:'+code,'i-user',L('rivals.ui.house_view_profile'));
  for(const action of actions){
    if(action==='promote_elder')buttons+=row('hpromote:'+code,'i-up',L('rivals.ui.house_promote_elder'));
    else if(action==='promote_coleader')buttons+=row('hpromote:'+code,'i-up',L('rivals.ui.house_promote_coleader'));
    else if(action==='demote_member')buttons+=row('hdemote:'+code,'i-down',L('rivals.ui.house_demote_member'));
    else if(action==='demote_elder')buttons+=row('hdemote:'+code,'i-down',L('rivals.ui.house_demote_elder'));
    else if(action==='transfer')buttons+=row('htransferask:'+code,'i-crown',L('rivals.ui.house_transfer'));
  }
  let mute='';
  try{mute=String(houseMuteActionHtml(target,mine.role)||'');}catch(error){console.error('[house mute]',error);mute='';}
  /* With nothing to offer but the profile (always for a Member, who acts on nobody, and for anyone on
     their own row or one at or above their role), the row opens the player at once, as a row of the
     public House page and a leaderboard row do; the sheet is for a role that can act, and leads with
     the same profile. */
  if(!actions.length&&!mute){houseOpenPlayer(tag);return;}
  const remove=actions.includes('remove')?row('hremoveask:'+code,'i-leave',L('rivals.ui.house_remove'),'house-action-danger'):'';
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const d=el('div',{class:'dialog dlg-headed house-sheet house-member-sheet',role:'dialog','aria-modal':'true','aria-label':person.name});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span>'
    +'<div class="house-member-sheet-head">'+houseFaceHtml(person,'3rem')
      +'<span class="house-member-sheet-text"><span class="house-member-sheet-name"><bdi>'+esc(person.name)+'</bdi></span>'
      +'<span class="house-member-sheet-sub house-dots">'+houseDotsHtml([esc(target.is_self===true?L('rivals.ui.you'):houseRoleName(target.role)),svg('i-trophy','','width:.8rem;height:.8rem')+'<span class="num">'+esc(fmt(target.trophies))+'</span>'])+'</span></span></div>'
    +'<div class="house-sheet-actions">'+buttons+mute+remove+'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
}
/* A player opened from a House row (a member of any House page, a join request, the member sheet): the
   public profile dialog every player row of the game opens, under its own rules of who may see what,
   or for the player own row their own profile screen, where their leaderboard row takes them too. */
function houseOpenPlayer(raw){
  const tag=friendlyTag(raw);
  if(!tag)return;
  if(houseFeedIsSelf(tag)){void App.go('profile');return;}
  void openPublicProfile(tag);
}
/* A change of the roster the server took. The Clan is read again after it, and until that answer the roster on
   screen went on showing what was, with every tap on a member, the menu and Leave dead: what they open had been
   thrown away with the old answer (H1 audit, 2026-12-23). The answer held is kept instead, changed the same way and
   marked old, so the roster says at once what the server said and its controls work while it is read. */
function houseRosterChanged(tag,change){
  const mine=Runtime.houseMembers?.mine;
  if(!mine?.house||!Array.isArray(mine.members))return;
  const member=mine.members.find(row=>friendlyTag(row.public_tag)===tag);
  if(member)change(member,mine);
  Runtime.houseMembers={at:0,mine};
  const node=App.route==='house'?scr.firstElementChild?.querySelector?.('.house-view[data-house-view="members"]'):null;
  if(node)houseMembersPaint(node,mine);
}
/* A promotion or demotion is its own undo, so it acts at once; a removal and a handover ask first. */
async function houseMemberRole(tag,up){
  const target=friendlyTag(tag);
  if(!target)return;
  const owner=App.presentationOwner();
  const name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  try{
    const drawn=houseMemberSheetDrawn?.tag===target?houseMemberSheetDrawn.role:'';
    /* The member was moved since this sheet was drawn, by another Leader or on another device: it is drawn again as they are
       now, and nothing is sent. A step still waiting for its answer keeps its sheet, so the tap that tries again repeats it. */
    const row=Runtime.houseMembers?.mine?.members?.find?.(member=>friendlyTag(member.public_tag)===target);
    if(drawn&&row&&String(row.role||'')!==drawn&&!Runtime.requestIds.has('house-member-'+(up?'promote':'demote')+':'+target+':'+drawn)){houseMemberSheet(tag);return;}
    const answer=up?await RivalsAPI.promoteHouseMember(target,drawn):await RivalsAPI.demoteHouseMember(target,drawn);
    toast(L('rivals.ui.house_role_changed',{name:houseIsolate(name),role:houseRoleName(answer?.role)}),'i-check');
    houseRosterChanged(target,member=>{if(HOUSE_ROLE_RANK[answer?.role])member.role=answer.role;});
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-role');
  }catch(error){showActionFailure(error);await houseAfterRefusal(error,owner);}
}
function houseConfirmDialog(opts){
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const d=el('div',{class:'dialog house-confirm',role:'dialog','aria-modal':'true','aria-label':opts.label});
  d.innerHTML=(opts.emblem?'<div class="house-confirm-emblem" aria-hidden="true">'+opts.emblem+'</div>':'')
    +'<div class="house-confirm-title">'+opts.titleHtml+'</div>'
    +(opts.bodyHtml?'<div class="house-confirm-body">'+opts.bodyHtml+'</div>':'')
    +'<div class="house-confirm-actions">'
      +friendlyGhostButton('closeov','',opts.keep||L('rivals.ui.cancel'),'flex:1.2;')
      +'<button type="button" class="btn '+(opts.danger?'house-btn-danger':'btn-gold')+'" data-act="'+opts.act+'" style="flex:1;min-height:var(--tap-min);border-radius:.9rem;">'+(opts.danger?'':'<span class="sheen"></span>')+'<span class="house-btn-label">'+esc(opts.confirm)+'</span></button>'
    +'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
}
function houseRemoveAsk(tag){
  const target=friendlyTag(tag),name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  if(!target)return;
  houseConfirmDialog({emblem:houseFaceHtml(housePerson(Runtime.houseMembers?.mine?.people,target),'2.85rem'),
    label:L('rivals.ui.house_remove'),titleHtml:houseNamedHtml(L('rivals.ui.house_remove_title',{name:HOUSE_NAME_TOKEN}),name),
    bodyHtml:esc(L('rivals.ui.house_remove_body')),confirm:L('rivals.ui.house_remove'),act:'hremovego:'+esc(target),danger:true});
}
async function houseRemove(tag){
  const target=friendlyTag(tag);
  if(!target)return;
  const owner=App.presentationOwner(),name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  try{
    await RivalsAPI.removeHouseMember(target);
    toast(L('rivals.ui.house_removed_toast',{name:houseIsolate(name)}),'i-check');
    houseRosterChanged(target,(member,mine)=>{mine.members=mine.members.filter(row=>row!==member);mine.house.member_count=mine.members.length;});
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-remove');
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);await houseAfterRefusal(error,owner);}
}
function houseTransferAsk(tag){
  const target=friendlyTag(tag),name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  if(!target)return;
  houseConfirmDialog({emblem:houseFaceHtml(housePerson(Runtime.houseMembers?.mine?.people,target),'2.85rem'),
    label:L('rivals.ui.house_transfer'),titleHtml:houseNamedHtml(L('rivals.ui.house_transfer_title',{name:HOUSE_NAME_TOKEN}),name),
    bodyHtml:esc(L('rivals.ui.house_transfer_body')),confirm:L('rivals.ui.house_transfer'),act:'htransfergo:'+esc(target),danger:true});
}
async function houseTransfer(tag){
  const target=friendlyTag(tag);
  if(!target)return;
  const owner=App.presentationOwner(),name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  try{
    await RivalsAPI.transferHouseLeadership(target);
    toast(L('rivals.ui.house_transferred_toast',{name:houseIsolate(name)}),'i-check');
    houseRosterChanged(target,(member,mine)=>{
      member.role='leader';mine.role='coleader';
      const self=mine.members.find(row=>row.is_self===true);if(self)self.role='coleader';
    });
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-transfer');
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);await houseAfterRefusal(error,owner);}
}

/* ---- the public House page (route housepage, params {code}; D3, B6) ----
   Badge with its frame, name, code, language, level, division and the winner banner, over the banner
   effect the House chose (behind the hero as the House tab draws it behind its header, from the same
   route_house art); members with their roles and trophies, each row opening that player as a
   leaderboard row does; how many fought this week and the race place; then Join, Request, or the
   reason the player can do neither, for every join_action. Last-active days and contributions stay
   inside the House, so none of them is here. */
function houseNotFoundNode(){
  const node=el('div',{class:'screen house-screen','data-house-screen':'page'});
  node.innerHTML=backHead(L('rivals.ui.nav_house'))
    +'<div class="scr-body house-page house-page-missing" data-house-missing>'
      +''+houseStateArtHtml(HOUSE_ART.states.none,'house-empty-art')+''
      +'<p class="house-empty-line">'+esc(L('rivals.ui.house_not_found'))+'</p>'
    +'</div>';
  return node;
}
async function housePageHtml(params,navScope){
  const code=houseCodeFromLink(params?.code);
  if(!code)return houseNotFoundNode();
  const signal=navScope?.abortController?.().signal;
  let page=null;
  try{page=await RivalsAPI.getHouseByCode(code,signal?{signal}:undefined);}
  catch(error){if(error?.status===404)return houseNotFoundNode();throw error;}
  if(!page?.house)return houseNotFoundNode();
  const key=answer=>JSON.stringify([answer?.house,answer?.relation]),drawn=key(page);
  houseOnReturn(navScope,async signal=>{
    try{return key(await RivalsAPI.getHouseByCode(code,{signal}))!==drawn;}
    catch(error){if(error?.status===404)return true;throw error;}
  });
  return housePageNode(page);
}
function housePageNode(page){
  const house=page.house,code=houseCodeFromLink(house.code),people=page.people||{};
  housePageNamed={code,name:String(house.name||'')};
  const members=(Array.isArray(page.members)?page.members:[]).slice().sort((a,b)=>houseRoleRank(b.role)-houseRoleRank(a.role)||(Number(b.trophies)||0)-(Number(a.trophies)||0));
  const share='<button type="button" class="iconbtn" data-act="hshare:'+code+'" aria-label="'+esc(L('rivals.ui.house_menu_share'))+'">'+svg('i-share')+'</button>';
  const mode=house.join_mode==='open'
    ?'<span class="house-meta-chip">'+svg('i-door-open')+esc(L('rivals.ui.house_mode_open'))+'</span>'
    :'<span class="house-meta-chip">'+svg('i-hand')+esc(L('rivals.ui.house_mode_request'))+'</span>';
  const floor=Number(house.trophy_floor)>0?'<span class="house-meta-chip">'+svg('i-trophy','','width:.85rem;height:.85rem')+'<span class="num" dir="ltr">'+esc(fmt(house.trophy_floor))+'+</span></span>':'';
  const stats=[
    '<span class="house-stat"><span class="house-stat-value num">'+esc(houseSeatsText(house.member_count))+'</span><span class="house-stat-label">'+esc(L('rivals.ui.house_view_members'))+'</span></span>',
    '<span class="house-stat"><span class="house-stat-value num">'+esc(fmt(house.fighters_this_week))+'</span><span class="house-stat-label">'+esc(L('rivals.ui.house_fought_week'))+'</span></span>'
  ];
  if(house.race_place!=null)stats.push('<span class="house-stat"><span class="house-stat-value">'+esc(housePlaceName(house.race_place))+'</span><span class="house-stat-label">'+esc(L('rivals.ui.house_race_place'))+'</span></span>');
  const node=el('div',{class:'screen house-screen','data-house-screen':'page'});
  node.innerHTML=backHead(L('rivals.ui.nav_house'),share)
    +'<div class="scr-body house-page" data-house-page="'+code+'">'
      +'<div class="house-page-hero">'
        +houseBannerEffectHtml(house,'house-page-effect')
        +(house.winner_banner===true?'<img class="house-page-banner" src="'+esc(uiAsset(HOUSE_ART.winnerBanner,'route_house'))+'" alt="'+esc(L('rivals.ui.house_winner_banner'))+'">':'')
        +houseBadgeSlot(house.badge,'4rem',house.frame?{frame:house.frame}:{})
        +'<div class="house-page-identity">'
        +'<h1 class="house-page-name"><bdi>'+esc(house.name)+'</bdi></h1>'
        +'<span class="house-page-code num" data-house-code-label>'+idLtrHtml(houseCodeLabel(code))+'</span>'
        +(house.winner_banner===true?'<p class="house-page-winner">'+houseMark('i-pennant')+esc(L('rivals.ui.house_winner_banner'))+'</p>':'')
        +'</div><div class="house-page-meta">'
          +'<span class="house-meta-chip">'+svg('i-globe')+esc(houseLanguageName(house.language))+'</span>'
          +'<span class="house-meta-chip">'+esc(L('rivals.ui.house_level',{level:fmt(house.level)}))+'</span>'
          +'<span class="house-meta-chip">'+houseDivisionIcon(house.grade)+esc(houseDivisionName(house.grade))+'</span>'
          +mode+floor
        +'</div>'
      +'</div>'
      +'<div class="house-stats">'+stats.join('')+'</div>'
      +'<div class="house-page-cta" data-house-cta="'+esc(String(house.join_action||''))+'">'+housePageCtaHtml(house,page.relation)+'</div>'
      +houseEyebrowHtml(L('rivals.ui.house_view_members'))
      +'<div class="house-page-members" role="list">'+members.map(member=>{
        const person=housePerson(people,member.public_tag),tag=friendlyTag(member.public_tag);
        /* Each row is one control opening that player (houseOpenPlayer), named by its own words: the
           name, the role and the trophies; the face only repeats the name. A row whose tag is not one
           opens nothing and is drawn the same. */
        const inner='<span class="house-page-member-face" aria-hidden="true">'+houseFaceHtml(person,'2.4rem')+'</span>'
          +'<span class="house-page-member-main"><span class="house-page-member-name name-row"><bdi class="name-cut" dir="auto">'+esc(person.name)+'</bdi></span>'
          +'<span class="house-role house-role-'+esc(String(member.role||'member'))+'">'+esc(houseRoleName(member.role))+'</span></span>'
          +'<span class="house-page-member-trophies num">'+svg('i-trophy','','width:.8rem;height:.8rem')+esc(fmt(member.trophies))+'</span>';
        return '<div class="house-page-member" role="listitem">'
          +(tag?'<button type="button" class="house-page-member-open" data-act="hprofile:'+esc(tag)+'">'+inner+'</button>':'<span class="house-page-member-open">'+inner+'</span>')
          +'</div>';
      }).join('')+'</div>'
      +(Runtime.house?.code===code&&Runtime.house?.role==='leader'?'':'<button type="button" class="house-report-link" data-act="hreportask:'+code+'">'+esc(L('rivals.ui.house_report_name'))+'</button>')
    +'</div>';
  return node;
}
/* Every join_action has an answer here (wire contract section 1): the two that act, the invite that
   can be taken or declined, the request that can be withdrawn, the House that is already yours, and
   for everything else the button the player expected, refused, with the reason under it. */
function housePageCtaHtml(house,relation){
  const code=houseCodeFromLink(house.code),action=String(house.join_action||'');
  const refused=reason=>'<button type="button" class="btn btn-green house-cta-lg" data-act="hjoin:'+code+'" aria-disabled="true" data-refused="house"><span class="house-btn-label">'+esc(L('rivals.ui.house_join'))+'</span></button>'
    +'<p class="house-reason">'+esc(reason)+'</p>';
  if(action==='join'||action==='request')return houseJoinActionHtml(house,true)+(relation==='removed'?'<p class="house-reason">'+esc(L('rivals.ui.house_reason_removed'))+'</p>':'');
  if(action==='invited'){
    const floor=houseInviteFloorAbove(house);
    return '<div class="house-cta-pair">'
      +'<button type="button" class="btn btn-green house-cta-lg" data-act="hinviteok:'+code+'"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_join'))+'</span></button>'
      +'<button type="button" class="btn btn-ghost house-cta-lg" data-act="hinviteno:'+code+'"><span class="house-btn-label">'+esc(L('rivals.ui.house_decline'))+'</span></button>'
    +'</div>'+(floor
      ?'<p class="house-reason">'+esc(L('rivals.ui.house_reason_floor',{trophies:fmt(floor)}))+'</p>'
      :'<p class="house-reason house-reason-quiet">'+esc(L('rivals.ui.house_reason_invited'))+'</p>');
  }
  if(action==='requested')return '<p class="house-reason house-reason-quiet">'+esc(L('rivals.ui.house_request_sent'))+'</p>'
    +'<button type="button" class="btn btn-ghost house-cta-lg" data-act="hwithdraw:'+code+'"><span class="house-btn-label">'+esc(L('rivals.ui.house_withdraw'))+'</span></button>';
  if(action==='member')return '<button type="button" class="btn btn-gold house-cta-lg" data-act="go:house"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_open_yours'))+'</span></button>';
  if(action==='full')return refused(L('rivals.ui.house_reason_full'));
  if(action==='below_floor')return refused(L('rivals.ui.house_reason_floor',{trophies:fmt(house.trophy_floor)}));
  if(action==='in_other_house')return refused(L('rivals.ui.house_reason_other_house'));
  if(action==='not_eligible')return refused(L('rivals.ui.house_reason_first_show'));
  return '';
}
async function houseWithdraw(raw){
  const code=houseCodeFromLink(raw);
  if(!code)return;
  const owner=App.presentationOwner();
  try{
    await RivalsAPI.withdrawHouseRequest(code);
    toast(L('rivals.ui.house_withdrawn_toast'),'i-check');
    await houseRefreshAfter(owner,'house-withdraw');
  }catch(error){showActionFailure(error);await houseAfterRefusal(error,owner);}
}

/* ---- join requests (route houserequests; Elder and above) ---- */
async function houseRequestsHtml(params,navScope){
  const mine=await houseReadMine(navScope?.abortController?.().signal);
  const node=el('div',{class:'screen house-screen','data-house-screen':'requests'});
  const role=String(mine?.role||'');
  if(!mine?.house||!HOUSE_ELDER_ROLES.includes(role)){
    node.innerHTML=backHead(L('rivals.ui.house_requests_title'))
      +'<div class="scr-body house-requests" data-house-requests-refused><div class="house-list"><p class="house-empty-line">'+esc(L('rivals.ui.house_requests_elders'))+'</p></div></div>';
    return node;
  }
  /* What the page says with no rows to show stands on the panel the rows stand on (H1 audit, 2026-12-23): the
     backdrop of this page is a bright picture down to its middle, and the words were drawn straight on it. */
  const people=mine.people||{},requests=Array.isArray(mine.requests)?mine.requests:[];
  const rows=requests.map(request=>{
    const tag=friendlyTag(request?.public_tag);
    if(!tag)return '';
    const person=housePerson(people,tag),ago=ppAgo(request.created_utc);
    return '<div class="house-request-row" role="listitem" data-house-request="'+esc(tag)+'">'
      +'<button type="button" class="house-request-open" data-act="hprofile:'+esc(tag)+'">'+houseFaceHtml(person,'2.6rem')
        +'<span class="house-member-main"><span class="house-member-name"><bdi class="name-cut" dir="auto">'+esc(person.name)+'</bdi></span>'
        +'<span class="house-member-sub house-dots">'+houseDotsHtml([svg('i-trophy','','width:.8rem;height:.8rem')+'<span class="num">'+esc(fmt(request.trophies))+'</span>',
          ago?'<time aria-label="'+esc(L('rivals.ui.house_asked',{ago}))+'">'+esc(ago)+'</time>':''])+'</span></span></button>'
      +'<span class="house-row-actions">'
        +'<button type="button" class="btn btn-green house-join-btn" data-act="hreqok:'+esc(tag)+'"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_accept'))+'</span></button>'
        +'<button type="button" class="btn btn-ghost house-join-btn" data-act="hreqno:'+esc(tag)+'"><span class="house-btn-label">'+esc(L('rivals.ui.house_decline'))+'</span></button>'
      +'</span></div>';
  }).join('');
  node.innerHTML=backHead(L('rivals.ui.house_requests_title'),rows?'<span class="house-requests-count num">'+esc(fmt(requests.length))+'</span>':'')
    +'<div class="scr-body house-requests" data-house-requests>'
      +(rows?'<div class="house-list" role="list">'+rows+'</div>'
        :'<div class="house-list"><div class="house-empty" data-house-requests-empty>'+houseStateArtHtml(HOUSE_ART.states.no_requests,'house-empty-art')+'<p>'+esc(L('rivals.ui.house_requests_none'))+'</p></div></div>')
    +'</div>';
  navScope?.afterMountBeforeEnter?.(()=>{houseMembersShown(mine);});
  const key=answer=>JSON.stringify([answer?.house?.code,answer?.role,(Array.isArray(answer?.requests)?answer.requests:[]).map(request=>request?.public_tag)]);
  houseOnReturn(navScope,async signal=>{
    const now=await houseReadMine(signal),changed=key(now)!==key(mine);
    if(!changed)houseMembersShown(now);
    return changed;
  });
  return node;
}
async function houseRequestAnswer(raw,accept){
  const tag=friendlyTag(raw);
  if(!tag)return;
  const owner=App.presentationOwner();
  const name=housePerson(Runtime.houseMembers?.mine?.people,tag).name;
  try{
    if(accept){await RivalsAPI.acceptHouseRequest(tag);toast(L('rivals.ui.house_request_accepted',{name:houseIsolate(name)}),'i-check');}
    else{await RivalsAPI.declineHouseRequest(tag);toast(L('rivals.ui.house_request_declined'),'i-check');}
  }catch(error){
    showActionFailure(error);
    /* A tap the link lost says so and leaves the requests where they stand, to be tapped again: they were read again
       on the same link, and its error card covered them (H1 audit, 2026-12-23). */
    if(error?.transport===true||error?.retryable===true)return;
  }
  await houseRefreshRoute(owner,'house-requests');
}

/* ---- create and edit (route houseedit, params {mode}: create or edit; D2, B3, B5) ----
   The name with a counter of the characters a player sees (3 to 20), the badge builder (shape,
   main colour, second colour, emblem; a pair under 3:1 is greyed through the IDENTITY family own
   rule), the language (22 and Any language), the trophy floor (none, or an arena threshold) and the
   join mode. Editing adds the badge frames and banner effects the House level has unlocked, the rest
   shown locked, and is for the Leader and Co-leaders only. A guest is sent to the account sheet;
   the cost is confirmed before a House is created; an age under 13 is refused in plain words by
   the server, and said under the name. */
function houseEditNoteNode(title,text,actionHtml){
  const node=el('div',{class:'screen house-screen','data-house-screen':'edit'});
  node.innerHTML=backHead(title)
    +'<div class="scr-body house-edit house-edit-note" data-house-edit-note>'
      +'<p class="house-empty-line">'+esc(text)+'</p>'+(actionHtml||'')
    +'</div>';
  return node;
}
async function houseEditHtml(params,navScope){
  const mode=params?.mode==='edit'?'edit':'create';
  const title=mode==='edit'?L('rivals.ui.house_menu_settings'):L('rivals.ui.house_create');
  if(mode==='create'&&accountProviderId()==='local'){
    return houseEditNoteNode(title,L('rivals.ui.house_create_needs_account'),
      '<button type="button" class="btn btn-gold house-cta-lg" data-act="accountlink"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_create_sign_in'))+'</span></button>');
  }
  const mine=await houseReadMine(navScope?.abortController?.().signal);
  const openHouse='<button type="button" class="btn btn-gold house-cta-lg" data-act="go:house"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_open_yours'))+'</span></button>';
  if(mode==='create'&&mine.house)return houseEditNoteNode(title,L('rivals.ui.house_create_already'),openHouse);
  if(mode==='edit'&&!mine.house)return houseEditNoteNode(title,L('rivals.ui.house_settings_no_house'),'');
  if(mode==='edit'&&!['coleader','leader'].includes(String(mine.role||'')))return houseEditNoteNode(title,L('rivals.ui.house_settings_leaders'),openHouse);
  const form=houseFormCarry(houseFormFrom(mode,mine),App.route==='houseedit'?App.currentNavigationScope()?.routeState?.houseForm:null);
  if(navScope)navScope.routeState.houseForm=form;
  const node=el('div',{class:'screen house-screen','data-house-screen':'edit'});
  node.innerHTML=backHead(title)
    +'<div class="scr-body house-edit" data-house-edit="'+mode+'">'+houseEditBodyHtml(form)+'</div>'
    +'<div class="scr-dock house-edit-dock">'
      +houseSubmitHtml(form)
    +'</div>';
  houseEditWire(node,form,navScope);
  return node;
}
function houseFormFrom(mode,mine){
  const house=mine.house||{};
  const locale=LOCALE_META[activeLocale()]?activeLocale():'en';
  const at=Number(mine.server_utc);
  const form={mode,cost:houseCreateCost(mine),code:String(house.code||''),
    /* The name lock is a server instant, never one of this device clock. */
    skewMs:Number.isFinite(at)&&at>0?at-Date.now():0,
    name:mode==='edit'?String(house.name||''):'',
    badge:mode==='edit'?houseBadgeOf(house.badge):{shape:0,color:0,accent:15,emblem:0},
    language:mode==='edit'?String(house.language||'any'):locale,
    join_mode:mode==='edit'&&house.join_mode==='request'?'request':'open',
    trophy_floor:mode==='edit'?Math.max(0,Math.trunc(Number(house.trophy_floor))||0):0,
    cosmetic_frame:mode==='edit'?Math.max(0,Math.trunc(Number(house.cosmetic_frame))||0):0,
    cosmetic_banner:mode==='edit'?Math.max(0,Math.trunc(Number(house.cosmetic_banner))||0):0,
    unlockedFrames:(Array.isArray(house.unlocked_frames)?house.unlocked_frames:[]).map(Number),
    unlockedBanners:(Array.isArray(house.unlocked_banners)?house.unlocked_banners:[]).map(Number),
    frozen:mode==='edit'&&house.leaderless===true,
    nameAvailableUtc:mode==='edit'&&house.name_change_available_utc!=null?Number(house.name_change_available_utc):null};
  form.original=mode==='edit'?{name:form.name,badge:{...form.badge},language:form.language,join_mode:form.join_mode,trophy_floor:form.trophy_floor,cosmetic_frame:form.cosmetic_frame,cosmetic_banner:form.cosmetic_banner}:null;
  return form;
}
/* Characters as the server counts them (.NET StringInfo). The browsers join a conjunct of an Indic script into one
   character (Unicode 15.1, GB9c), the server does not yet, so a virama before a letter inside one cluster counts one more. */
const HOUSE_CONJUNCT=/[\u094D\u09CD\u0ACD\u0B4D\u0C4D\u0D4D\u1039\u17D2][\p{M}\u200D]*(?=\p{Lo})/gu;
function houseGraphemeCount(text){
  try{let count=0;for(const part of intlGraphemes(activeLocale()).segment(text))count+=1+(part.segment.match(HOUSE_CONJUNCT)?.length||0);return count;}catch(_){return Array.from(text).length;}
}
/* A form drawn again under the player who is filling it in -- the card of a server that was away for a moment goes on by
   itself -- keeps what they had changed, over the Clan as it is now. A name that may not be changed now is not kept. */
const HOUSE_FORM_FIELDS=Object.freeze(['language','join_mode','trophy_floor','cosmetic_frame','cosmetic_banner']);
function houseFormCarry(form,held){
  if(!held||held.mode!==form.mode||held.code!==form.code)return form;
  const was=held.original,changed=field=>!was||JSON.stringify(held[field])!==JSON.stringify(was[field]);
  if(!houseNameLocked(form)&&changed('name'))form.name=held.name;
  if(changed('badge'))form.badge={...held.badge};
  for(const field of HOUSE_FORM_FIELDS)if(changed(field))form[field]=held[field];
  return form;
}
/* Counted as the server keeps it (RivalsHouseNames.Normalize): compatibility forms resolved, white space collapsed. */
function houseNameLength(name){
  let kept=String(name||'');
  try{kept=kept.normalize('NFKC').replace(/\s+/g,' ').trim();}catch(_){}
  return houseGraphemeCount(kept);
}
function houseNameLocked(form){return form.mode==='edit'&&Number.isFinite(form.nameAvailableUtc)&&form.nameAvailableUtc>Date.now()+form.skewMs;}
function housePairAllowed(color,accent){
  if(color===accent)return false;
  try{return houseColorPairAllowed(color,accent)===true;}catch(_){return false;}
}
/* When a new main colour leaves the second colour too close to it, the second colour moves to the
   first one that reads, trying the dark and the gold ends of the palette first. */
function houseBestAccent(color,current){
  if(housePairAllowed(color,current))return current;
  for(const accent of [15,1,10,8,12,13,14,11,9,2,4,3,0,5,6,7])if(housePairAllowed(color,accent))return accent;
  return current;
}
function houseTrophyFloors(){
  let gates=[0];
  try{gates=[0,...arenaCatalog().map(arena=>arena.trophyGate).filter(gate=>gate>0)];}catch(_){gates=[0];}
  return [...new Set(gates)];
}
function houseFloorLabel(gate){
  if(!gate)return L('rivals.ui.house_floor_none');
  let arena='';
  try{arena=arenaAtTrophies(gate).name;}catch(_){arena='';}
  /* The + stays after its number in a right to left sentence; an option takes no markup, so the isolate is typed. */
  const trophies=fmt(gate);
  return L('rivals.ui.house_floor_option',{arena,trophies}).replace(trophies+'+',match=>'\u2066'+match+'\u2069');
}
function houseEditBodyHtml(form){
  const locked=houseNameLocked(form);
  let date='';
  if(locked){const locale=activeLocale();try{date=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short',...intlDigits(locale)}).format(new Date(form.nameAvailableUtc));}catch(_){date='';}}
  const languages=['any',...Object.keys(LOCALE_META)];
  const floors=houseTrophyFloors();
  if(!floors.includes(form.trophy_floor))floors.push(form.trophy_floor);
  return '<div class="house-edit-preview" data-house-preview>'+houseEditPreviewHtml(form)+'</div>'
    +(form.frozen?'<p class="house-reason" data-house-frozen>'+esc(L('rivals.ui.house_settings_frozen'))+'</p>':'')
    +'<section class="house-field">'
      +'<label class="house-field-label" for="house-name-input">'+esc(L('rivals.ui.house_edit_name'))+'</label>'
      +'<p class="house-hint" id="house-name-hint" data-house-name-hint>'+esc(locked?L('rivals.ui.house_name_cooldown',{date}):L('rivals.ui.house_name_hint',{min:fmt(HOUSE_NAME_MIN),max:fmt(HOUSE_NAME_MAX)}))+'</p>'
      +'<button type="button" class="house-quiet-link" data-act="hrules">'+esc(L('rivals.ui.house_rules_link'))+'</button>'
      +'<div class="house-name-row">'
        +'<input id="house-name-input" class="rv-field house-name-input" data-house-name type="text" dir="auto" maxlength="'+HOUSE_NAME_UNITS_MAX+'" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-describedby="house-name-hint house-name-error" value="'+esc(form.name)+'"'+(locked?' readonly aria-readonly="true"':'')+'>'
        +'<span class="house-counter num" data-house-counter aria-hidden="true"></span>'
      +'</div>'
      +'<p class="house-field-error" id="house-name-error" data-house-name-error hidden></p>'
    +'</section>'
    +'<div data-house-builder>'+houseBuilderHtml(form)+'</div>'
    +'<section class="house-field">'
      +'<label class="house-field-label" for="house-language">'+esc(L('rivals.ui.language'))+'</label>'
      +'<select id="house-language" class="rv-field house-select" data-house-field="language">'
        +languages.map(code=>'<option value="'+esc(code)+'"'+(code===form.language?' selected':'')+'>'+esc(houseLanguageName(code))+'</option>').join('')
      +'</select>'
    +'</section>'
    +'<section class="house-field">'
      +'<label class="house-field-label" for="house-floor">'+esc(L('rivals.ui.house_edit_floor'))+'</label>'
      +'<select id="house-floor" class="rv-field house-select" data-house-field="trophy_floor">'
        +floors.map(gate=>'<option value="'+gate+'"'+(gate===form.trophy_floor?' selected':'')+'>'+esc(houseFloorLabel(gate))+'</option>').join('')
      +'</select>'
    +'</section>'
    +'<section class="house-field">'
      +'<div class="house-field-label" id="house-mode-label">'+esc(L('rivals.ui.house_edit_mode'))+'</div>'
      +'<div class="house-modes" role="radiogroup" aria-labelledby="house-mode-label" data-house-modes>'+houseModesHtml(form)+'</div>'
    +'</section>';
}
function houseEditPreviewHtml(form){
  return houseBadgeSlot(form.badge,'4.65rem',form.cosmetic_frame?{frame:form.cosmetic_frame}:{})
    +(form.mode==='edit'?houseBannerEffectHtml(form,'house-edit-banner'):'');
}
function houseModesHtml(form){
  const mode=(id,glyph,label,sub)=>'<button type="button" class="house-mode'+(form.join_mode===id?' on':'')+'" role="radio" aria-checked="'+String(form.join_mode===id)+'" data-act="hbmode:'+id+'">'
    +'<span class="house-mode-ic">'+svg(glyph)+'</span><span class="house-mode-text"><span class="house-mode-head">'+esc(label)+'</span><span class="house-mode-sub">'+esc(sub)+'</span></span></button>';
  return mode('open','i-door-open',L('rivals.ui.house_mode_open'),L('rivals.ui.house_mode_open_sub'))
    +mode('request','i-hand',L('rivals.ui.house_mode_request'),L('rivals.ui.house_mode_request_sub'));
}
function houseBuilderHtml(form){
  const badge=form.badge;
  const radio=(act,checked,label,inner,refused,extra)=>'<button type="button" class="'+extra+'" role="radio" aria-checked="'+String(checked)+'" data-act="'+act+'" aria-label="'+esc(label)+'"'+(refused?' aria-disabled="true"':'')+'>'+inner+'</button>';
  let shapes='',emblems='',colours='',accents='';
  for(let index=0;index<HOUSE_SHAPE_COUNT;index+=1)shapes+=radio('hbshape:'+index,badge.shape===index,L('rivals.ui.house_edit_shape_n',{n:fmt(index+1)}),houseBadgeSlot({...badge,shape:index},'2.2rem'),false,'house-pick');
  for(let index=0;index<HOUSE_EMBLEM_COUNT;index+=1)emblems+=radio('hbemblem:'+index,badge.emblem===index,L('rivals.ui.house_edit_emblem_n',{n:fmt(index+1)}),houseBadgeSlot({...badge,emblem:index},'2.2rem'),false,'house-pick');
  for(let index=0;index<HOUSE_COLOUR_COUNT;index+=1){
    const swatch='<span class="house-swatch-fill" style="--swatch:'+HOUSE_PALETTE[index]+'"></span>';
    colours+=radio('hbcolor:'+index,badge.color===index,houseColourName(index),swatch,false,'house-swatch');
    accents+=radio('hbaccent:'+index,badge.accent===index,houseColourName(index),swatch,!housePairAllowed(badge.color,index),'house-swatch');
  }
  let cosmetics='';
  {
    const frameCell=id=>{
      const open=id===0||form.unlockedFrames.includes(id);
      const inner=id===0?'<span class="house-pick-none">'+esc(L('rivals.ui.house_edit_none'))+'</span>'
        :'<img class="house-frame-thumb" src="'+esc(uiAsset(HOUSE_ART.frames[id-1],'route_house'))+'" alt="" aria-hidden="true" loading="lazy" decoding="async">'+(open?'':svg('i-lock','house-pick-lock'));
      return radio('hbframe:'+id,form.cosmetic_frame===id,id===0?L('rivals.ui.house_edit_none'):(open?L('rivals.ui.house_edit_frame_n',{n:fmt(id)}):L('rivals.ui.house_edit_frame_locked_n',{n:fmt(id)})),inner,!open,'house-pick house-pick-cosmetic'+(open?'':' house-pick-locked'));
    };
    const bannerCell=id=>{
      const open=id===0||form.unlockedBanners.includes(id);
      const inner=id===0?'<span class="house-pick-none">'+esc(L('rivals.ui.house_edit_none'))+'</span>'
        :'<img class="house-frame-thumb house-effect-thumb" src="'+esc(uiAsset(HOUSE_ART.bannerEffects[id-1],'route_house'))+'" alt="" aria-hidden="true" loading="lazy" decoding="async">'+(open?'':svg('i-lock','house-pick-lock'));
      return radio('hbbanner:'+id,form.cosmetic_banner===id,id===0?L('rivals.ui.house_edit_none'):(open?L('rivals.ui.house_edit_banner_n',{n:fmt(id)}):L('rivals.ui.house_edit_banner_locked_n',{n:fmt(id)})),inner,!open,'house-pick house-pick-cosmetic'+(open?'':' house-pick-locked'));
    };
    cosmetics='<section class="house-field">'
        +'<div class="house-field-label" id="house-frame-label">'+esc(L('rivals.ui.house_edit_frame'))+'</div>'
        +'<div class="house-pick-grid house-pick-cosmetics" role="radiogroup" aria-labelledby="house-frame-label">'+[0,...HOUSE_FRAME_IDS].map(frameCell).join('')+'</div>'
        +'<p class="house-hint">'+esc(L('rivals.ui.house_edit_level_hint'))+'</p>'
      +'</section>'
      /* Banner effects are chosen for a House that exists: a new House has none to show off yet. */
      +(form.mode==='edit'?'<section class="house-field">'
        +'<div class="house-field-label" id="house-banner-label">'+esc(L('rivals.ui.house_edit_banner'))+'</div>'
        +'<div class="house-pick-grid house-pick-cosmetics" role="radiogroup" aria-labelledby="house-banner-label">'+[0,...HOUSE_BANNER_IDS].map(bannerCell).join('')+'</div>'
      +'</section>':'');
  }
  return '<section class="house-field">'
      +'<div class="house-field-label" id="house-shape-label">'+esc(L('rivals.ui.house_edit_shape'))+'</div>'
      +'<div class="house-pick-grid" role="radiogroup" aria-labelledby="house-shape-label" data-house-picks="shape">'+shapes+'</div>'
    +'</section>'
    +'<section class="house-field">'
      +'<div class="house-field-label" id="house-colour-label">'+esc(L('rivals.ui.house_edit_colour'))+'</div>'
      +'<div class="house-swatches" role="radiogroup" aria-labelledby="house-colour-label" data-house-picks="color">'+colours+'</div>'
    +'</section>'
    +'<section class="house-field">'
      +'<div class="house-field-label" id="house-accent-label">'+esc(L('rivals.ui.house_edit_accent'))+'</div>'
      +'<div class="house-swatches" role="radiogroup" aria-labelledby="house-accent-label" data-house-picks="accent">'+accents+'</div>'
      +'<p class="house-hint">'+esc(L('rivals.ui.house_edit_contrast_hint'))+'</p>'
    +'</section>'
    +'<section class="house-field">'
      +'<div class="house-field-label" id="house-emblem-label">'+esc(L('rivals.ui.house_edit_emblem'))+'</div>'
      +'<div class="house-pick-grid" role="radiogroup" aria-labelledby="house-emblem-label" data-house-picks="emblem">'+emblems+'</div>'
    +'</section>'
    +cosmetics;
}
/* What stops the form from being sent, as the one sentence the player is shown, or the empty
   string. Name first, because it is the field most often wrong. */
function houseFormProblem(form){
  if(form.frozen)return L('rivals.ui.house_settings_frozen');
  const length=houseNameLength(form.name.trim());
  if(!houseNameLocked(form)&&(length<HOUSE_NAME_MIN||length>HOUSE_NAME_MAX))return L('rivals.ui.house_name_hint',{min:fmt(HOUSE_NAME_MIN),max:fmt(HOUSE_NAME_MAX)});
  if(!housePairAllowed(form.badge.color,form.badge.accent))return L('rivals.ui.house_edit_contrast_hint');
  return '';
}
/* The members of POST houses/settings that changed (absent means unchanged). */
function houseSettingsChanges(form){
  const original=form.original||{},changes={};
  const name=form.name.trim();
  if(!houseNameLocked(form)&&name!==original.name)changes.name=name;
  if(JSON.stringify(form.badge)!==JSON.stringify(original.badge))changes.badge={...form.badge};
  for(const field of HOUSE_FORM_FIELDS)if(form[field]!==original[field])changes[field]=form[field];
  return changes;
}
function houseSubmitHtml(form){
  if(form.mode==='edit'){
    const nothing=!Object.keys(houseSettingsChanges(form)).length,problem=houseFormProblem(form);
    return '<button type="button" class="btn btn-gold house-submit" data-act="hsavego"'+(nothing||problem?' aria-disabled="true"':'')+'><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.save'))+'</span></button>';
  }
  const price=form.cost==null?'':'<span class="house-cost">'+curIcon('coin')+'<span class="num">'+esc(fmt(form.cost))+'</span></span>';
  return '<button type="button" class="btn btn-gold house-submit" data-act="hcreatego"'+(houseFormProblem(form)?' aria-disabled="true"':'')+'><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_create'))+price+'</span></button>';
}
function houseEditWire(node,form,navScope){
  const name=node.querySelector('[data-house-name]');
  const sync=()=>houseEditSync(node,form,false);
  if(name&&navScope){
    navScope.listen(name,'input',()=>{form.name=String(name.value||'');houseNameError(node,'');sync();});
    /* The Enter that ends the conversion of an input method keeps the field (H1 audit, 2026-11-11): it was taken as
       Done, and every word of a name typed in Chinese, Japanese or Korean closed the keyboard. */
    navScope.listen(name,'keydown',event=>{if(event.key==='Enter'&&!event.isComposing&&event.keyCode!==229){event.preventDefault();name.blur?.();}});
  }
  for(const select of node.querySelectorAll('select[data-house-field]')){
    if(!navScope)break;
    navScope.listen(select,'change',()=>{
      const field=select.getAttribute('data-house-field');
      form[field]=field==='trophy_floor'?Math.max(0,Math.trunc(Number(select.value))||0):String(select.value||'');
      sync();
    });
  }
  sync();
}
/* The counter, the submit button and (with builder set) the preview and every pick group, redrawn
   from the form. The control that had focus keeps it across the redraw. */
function houseEditSync(node,form,builder){
  const counter=node.querySelector('[data-house-counter]');
  if(counter){
    const length=houseNameLength(form.name.trim());
    counter.textContent=fmt(length)+'/'+fmt(HOUSE_NAME_MAX);
    counter.classList.toggle('over',length>HOUSE_NAME_MAX);
    counter.hidden=houseNameLocked(form);
  }
  if(builder){
    const focused=document.activeElement?.getAttribute?.('data-act')||'';
    const preview=node.querySelector('[data-house-preview]');if(preview)preview.innerHTML=houseEditPreviewHtml(form);
    const holder=node.querySelector('[data-house-builder]');if(holder){holder.innerHTML=houseBuilderHtml(form);wireActionAccessibility(holder);}
    const modes=node.querySelector('[data-house-modes]');if(modes){modes.innerHTML=houseModesHtml(form);wireActionAccessibility(modes);}
    if(focused)node.querySelector('[data-act="'+focused+'"]')?.focus?.({preventScroll:true});
  }
  const dock=node.querySelector('.house-edit-dock');
  const current=dock?.querySelector('.house-submit');
  if(dock&&current&&!current.hasAttribute(BUSY_ATTR)){
    const holder=document.createElement('div');holder.innerHTML=houseSubmitHtml(form);
    const next=holder.firstElementChild;
    if(next){current.replaceWith(next);wireActionAccessibility(next);}
  }
}
function houseNameError(node,text){
  const error=node?.querySelector?.('[data-house-name-error]');
  if(!error)return;
  error.textContent=text||'';error.hidden=!text;
}
function houseEditPick(kind,raw){
  if(App.route!=='houseedit')return;
  const form=App.currentNavigationScope()?.routeState?.houseForm,node=scr.firstElementChild;
  if(!form||!node)return;
  const value=Math.trunc(Number(raw));
  if(kind==='mode'){if(raw!=='open'&&raw!=='request')return;form.join_mode=raw;}
  else if(!Number.isInteger(value))return;
  else if(kind==='shape'&&value>=0&&value<HOUSE_SHAPE_COUNT)form.badge.shape=value;
  else if(kind==='emblem'&&value>=0&&value<HOUSE_EMBLEM_COUNT)form.badge.emblem=value;
  else if(kind==='color'&&value>=0&&value<HOUSE_COLOUR_COUNT){form.badge.color=value;form.badge.accent=houseBestAccent(value,form.badge.accent);}
  else if(kind==='accent'&&value>=0&&value<HOUSE_COLOUR_COUNT&&housePairAllowed(form.badge.color,value))form.badge.accent=value;
  else if(kind==='frame'&&(value===0||form.unlockedFrames.includes(value)))form.cosmetic_frame=value;
  else if(kind==='banner'&&(value===0||form.unlockedBanners.includes(value)))form.cosmetic_banner=value;
  else return;
  houseEditSync(node,form,true);
}
/* Create: the form is checked here, then the cost is confirmed in its own dialog. */
function houseCreateAsk(){
  const form=App.currentNavigationScope()?.routeState?.houseForm,node=scr.firstElementChild;
  if(!form||form.mode!=='create'||!node)return;
  /* An age never asked is refused as too young (B17), so a launch that has not passed Home yet asks it here. */
  if(maybeShowAgeDialog())return;
  const problem=houseFormProblem(form);
  if(problem){houseNameError(node,problem);return;}
  const name=form.name.trim();
  const cost=form.cost==null?esc(L('rivals.ui.house_create_costs_coins')):esc(L('rivals.ui.house_create_cost',{cost:fmt(form.cost)}));
  houseConfirmDialog({label:L('rivals.ui.house_create'),titleHtml:houseNamedHtml(L('rivals.ui.house_create_confirm',{name:HOUSE_NAME_TOKEN}),name),
    bodyHtml:'<div class="house-confirm-badge">'+houseBadgeSlot(form.badge,'4rem')+'</div><p class="house-confirm-cost">'+curIcon('coin')+'<span>'+cost+'</span></p>',
    confirm:L('rivals.ui.house_create'),act:'hcreateconfirm'});
}
/* A refusal that names the form is said under the field it names; the rest are toasts. */
function houseEditRefused(error,owner){
  const key=String(error?.messageKey||error?.message||'');
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  const node=App.ownsRoute(owner)&&App.route==='houseedit'?scr.firstElementChild:null;
  if(key==='rivals.house.needs_account'){openAccountSheet({reason:key});return;}
  /* Renamed by another Co-leader since the form was opened: drawn again, the field is held with its date and Save sends the rest. */
  if(node&&key==='rivals.house.name_cooldown'){showActionFailure(error);void houseRefreshRoute(owner,'house-settings');return;}
  if(node&&(key==='rivals.house.name_length'||key==='rivals.house.name_invalid'||key==='rivals.house.name_filtered'||key==='rivals.house.age_too_young')){
    houseNameError(node,localizedFailure(error));
    node.querySelector('[data-house-name]')?.focus?.({preventScroll:false});
    return;
  }
  showActionFailure(error);
}
async function houseCreate(){
  const scope=App.currentNavigationScope(),form=scope?.routeState?.houseForm;
  if(!form||form.mode!=='create')return;
  const owner=App.presentationOwner(),account=captureAccountContinuation();
  try{
    const answer=await RivalsAPI.createHouse({name:form.name.trim(),badge:{...form.badge},language:form.language,join_mode:form.join_mode,trophy_floor:form.trophy_floor,expected_cost:form.cost});
    const coins=Number(answer?.coins);
    if(Number.isFinite(coins)&&coins>=0&&answerTakes('wallet',answer)){Store.get().coins=coins;App.refreshHud();}
    toast(L('rivals.ui.house_created_toast',{house:houseIsolate(String(answer?.house?.name||form.name.trim()))}),'i-check');
    houseMembershipAdopt(answer?.house,'leader');
    await houseGoAfter(owner,{view:'feed'});
  }catch(error){
    const key=String(error?.messageKey||error?.message||'');
    if(key==='rivals.store.stale_quote'){
      const mine=await houseReadMine().catch(()=>null);
      if(mine&&App.currentNavigationScope()===scope&&scope?.routeState?.houseForm===form){form.cost=houseCreateCost(mine);const node=App.route==='houseedit'?scr.firstElementChild:null;if(node)houseEditSync(node,form,false);}
    }
    /* It may have been made and paid for: the coins and the Clan are read, and a second tap is the same create. */
    const unsure=houseFrameBuyUncertain(error);
    if(unsure||key==='rivals.house.already_member'||key==='rivals.house.in_other_house')houseReadWallet(account);
    if(unsure)void houseReadMine().catch(()=>null);
    if(key==='rivals.house.already_member'||key==='rivals.house.in_other_house'){
      showActionFailure(error);
      if(App.ownsInitiatingOverlay(owner))closeOverlay();
      if(App.ownsPresentation(owner))await App.goOwned(owner,'house',{},{history:NAV_HISTORY_MODE.replace});
      return;
    }
    houseEditRefused(error,owner);
  }
}
async function houseSaveSettings(){
  const form=App.currentNavigationScope()?.routeState?.houseForm,node=scr.firstElementChild;
  if(!form||form.mode!=='edit'||!node)return;
  const problem=houseFormProblem(form);
  if(problem){houseNameError(node,problem);return;}
  const changes=houseSettingsChanges(form);
  if(!Object.keys(changes).length)return;
  const owner=App.presentationOwner();
  try{
    const answer=await RivalsAPI.saveHouseSettings(changes);
    toast(L('rivals.ui.house_saved_toast'),'i-check');
    Object.assign(form.original,JSON.parse(JSON.stringify(changes)));
    const locked=Number(answer?.house?.name_change_available_utc);
    if(Number.isFinite(locked)&&locked>0)form.nameAvailableUtc=locked;
    /* Changed again while the save was out: the form stays, with Save for the rest. A name just taken is drawn held. */
    if(App.ownsRoute(owner)&&App.route==='houseedit'&&Object.keys(houseSettingsChanges(form)).length){
      if(Object.hasOwn(changes,'name'))await houseRefreshRoute(owner,'house-settings');
      return;
    }
    await houseGoAfter(owner,{});
  }catch(error){
    /* No answer says neither saved nor not: what was sent is no longer known, so Save stays live for it either way. */
    if(houseFrameBuyUncertain(error))for(const field of Object.keys(changes))delete form.original[field];
    houseEditRefused(error,owner);await houseAfterRefusal(error,owner);
  }
}

/* ---- the House menu (D2): share, settings (Co-leader and above), leave, report the name ---- */
function houseMenu(){
  const mine=Runtime.houseMembers?.mine,house=mine?.house;
  if(!house)return;
  const code=houseCodeFromLink(house.code),role=String(mine.role||'');
  const row=(act,glyph,label,cls)=>'<button type="button" class="btn btn-ghost house-action-row'+(cls?' '+cls:'')+'" data-act="'+act+'"><span class="house-btn-label">'+svg(glyph,'','flex:none;width:1rem;height:1rem')+esc(label)+'</span></button>';
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const d=el('div',{class:'dialog dlg-headed house-sheet house-menu',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_menu')});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span>'
    +'<div class="dlg-head">'+houseBadgeSlot(house.badge,'2.4rem',{frame:house.cosmetic_frame??house.frame})+'<bdi>'+esc(house.name)+'</bdi></div>'
    +'<div class="house-sheet-actions">'
      +row('hshare:'+code,'i-share',L('rivals.ui.house_menu_share'))
      +(['coleader','leader'].includes(role)?row('hsettings','i-gear',L('rivals.ui.house_menu_settings')):'')
      /* The Leader answers for the name: the server refuses their report of it. */
      +(role==='leader'?'':row('hreportask:'+code,'i-warn',L('rivals.ui.house_report_name')))
      +row('hleaveask','i-leave',L('rivals.ui.house_leave'),'house-action-danger')
    +'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
}

/* ---- sharing a House (D8) ----
   The dialog is the friendly dialog itself (shareLinkDialog), carrying the House link the surface
   chooses and the House code under the QR. Its four controls act on the House it was opened for, and
   the code line is a fifth (QA PQA-108): a tap, Enter or Space copies the code alone. */
/* What the message itself says: the name of the Clan and its code, which Find a Clan reads as well. The friend who
   received it read the words of the button, Share your Clan (H2b audit, 2026-12-25). */
let housePageNamed={code:'',name:''};
function houseShareWords(){
  const code=houseUI.shareCode,own=houseCodeFromLink(Runtime.house?.code)===code?Runtime.house.name:'';
  const name=String(own||(housePageNamed.code===code?housePageNamed.name:'')||'').trim();
  return (name?name+' ':'')+houseCodeLabel(code);
}
function houseShareDialog(raw){
  const code=houseCodeFromLink(raw);
  if(!code)return;
  houseUI.shareCode=code;
  shareLinkDialog({link:houseShareLink(code),title:L('rivals.ui.house_share_title'),sub:L('rivals.ui.house_share_sub'),
    idLine:L('rivals.ui.house_code_line',{code:houseCodeLabel(code)}),idHtml:houseCodeLineHtml(code),idAct:'hcopycode',
    idLabel:L('rivals.ui.house_code_copy',{code:houseCodeLabel(code)}),shareLabel:L('rivals.ui.rivals_share_link'),
    acts:{native:'hsharenative',whatsapp:'hsharewa',messenger:'hsharemsgr',copy:'hcopylink'}});
}
/* The button names its action and code to a screen reader. Show the code by itself below
   the QR, isolated left to right so the # stays at the start in every language. */
function houseCodeLineHtml(code){
  return '<bdi dir="ltr" class="rv-share-code">'+esc(houseCodeLabel(code))+'</bdi>';
}
/* The code alone, in the one form the House search reads (seven characters, upper case, no #), never
   the link: Copy link beside it is the link. A copy nothing took says so in words. */
async function houseCopyCode(node){
  const code=houseCodeFromLink(houseUI.shareCode);
  if(!code)return false;
  if(await copyPlainText(code,node?.closest?.('.dialog'))){toast(L('rivals.ui.house_code_copied'),'i-check');return true;}
  showActionFailure(new Error('rivals.ui.error_generic'));
  return false;
}
/* The platform share, as the friend link does it: the universal House link, inside Telegram through the
   Telegram share sheet, everywhere else through the system sheet or the clipboard. A sheet the player
   dismisses says nothing, and one that refuses every call leaves the link on the clipboard. */
async function houseShareNative(){
  const code=houseUI.shareCode,web=houseWebLink(code);
  if(!web)return;
  try{
    if(isTelegram()){
      const tg=window.Telegram?.WebApp;
      const share='https://t.me/share/url?url='+encodeURIComponent(web)+'&text='+encodeURIComponent(houseShareWords());
      if(tg?.openTelegramLink){tg.openTelegramLink(share);return;}
      window.open(share,'_blank','noopener,noreferrer');
      return;
    }
    if(await nativeShareSheet({url:web})||await browserShareSheet({url:web}))return;
    await friendlyCopyLink(web);
  }catch(error){showActionFailure(error);}
}
function houseShareWhatsApp(){
  const link=houseShareLink(houseUI.shareCode);
  if(!link)return;
  /* The phone opens WhatsApp itself, as for the friend link: a page inside the game stayed there on the way back (G2). */
  openOutsideTheGame('https://wa.me/?text='+encodeURIComponent(houseShareWords()+String.fromCharCode(10)+link));
}
async function houseShareMessenger(){
  const link=houseShareLink(houseUI.shareCode);
  if(!link)return;
  if(friendlyOnHandset()){
    const opened=await openAppLink('fb-messenger://share/?link='+encodeURIComponent(link));
    if(!opened)await friendlyCopyLink(link);
    return;
  }
  if(await friendlyCopyLink(link))openOutboundLink('https://www.messenger.com/');
}
function houseCopyLink(){
  const link=houseShareLink(houseUI.shareCode);
  return link?friendlyCopyLink(link):undefined;
}

/* ---- inviting (B3) ----
   Friends and recent rivals the server lists as candidates (it leaves out blocks and housemates),
   or a player ID typed in. The answer is the same whether or not a block exists.
   The sheet opens on the tap with what this device already has, the head, the field and Share, and the
   place of the candidates shimmering in their shape (skHouseInvite); the list is put into that place when
   it is read (fillWaitingRegion). It used to read first and open after, so the only answer to the tap was
   a spinner on Invite (owner, 2026-11-05: every dialog loads smoothly, in the one dialog). A read that
   fails says why in the place of the list: the ID being typed, Invite and Share need no list. */
function houseInviteRowHtml(candidate,people){
  const tag=friendlyTag(candidate?.public_tag);
  if(!tag)return '';
  const person=housePerson(people,tag);
  const state=candidate.in_house===true?'<span class="house-chip">'+esc(L('rivals.ui.house_in_house_chip'))+'</span>'
    :candidate.invited===true?'<span class="house-chip">'+esc(L('rivals.ui.house_invited_chip'))+'</span>'
    :'<button type="button" class="btn btn-gold house-join-btn" data-act="hinvitego:'+esc(tag)+'"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_invite'))+'</span></button>';
  return '<div class="house-invite-row" data-house-candidate="'+esc(tag)+'">'+houseFaceHtml(person,'2.4rem')
    +'<span class="house-member-main"><span class="house-member-name"><bdi class="name-cut" dir="auto">'+esc(person.name)+'</bdi></span>'
    +'<span class="house-member-sub">'+svg('i-trophy','','width:.8rem;height:.8rem')+'<span class="num">'+esc(fmt(candidate.trophies))+'</span></span></span>'
    +state+'</div>';
}
function houseInviteListsHtml(candidates){
  const people=candidates?.people||{};
  const section=(label,list)=>{const rows=(Array.isArray(list)?list:[]).map(candidate=>houseInviteRowHtml(candidate,people)).join('');return rows?houseEyebrowHtml(label)+'<div class="house-list">'+rows+'</div>':'';};
  const lists=section(L('rivals.ui.house_invite_friends'),candidates?.friends)+section(L('rivals.ui.house_invite_rivals'),candidates?.rivals);
  return lists||'<p class="house-empty-line" data-house-invite-empty>'+esc(L('rivals.ui.house_invite_none'))+'</p>';
}
function houseInviteSheet(){
  const owner=App.presentationOwner(),account=captureAccountContinuation();
  const code=houseCodeFromLink(Runtime.house?.code);
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const d=el('div',{class:'dialog dlg-headed house-sheet house-invite-sheet',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_invite_title')});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span>'
    +'<div class="dlg-head">'+esc(L('rivals.ui.house_invite_title'))+'</div>'
    +'<div class="house-invite-type">'
      /* The field takes a whole pasted message, as Type an ID does (H1 audit, 2026-11-11, after H2): a play link cut
         at the length of an id read as nothing, and Invite stayed grey on the very thing the game hands out. */
      +'<input class="rv-field num house-invite-field" data-house-invite-tag type="text" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="'+REFERRAL_PASTE_MAX+'" aria-label="'+esc(L('rivals.ui.rivals_type_id'))+'" placeholder="'+esc(L('rivals.ui.rivals_type_id'))+'">'
      +'<button type="button" class="btn btn-gold house-join-btn" data-act="hinvitetype" aria-disabled="true"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_invite'))+'</span></button>'
    +'</div>'
    +'<div data-house-invite-lists aria-busy="true"><div class="rr-skel-in" aria-hidden="true">'+skHouseInvite()+'</div></div>'
    +(code?'<button type="button" class="btn btn-ghost house-action-row" data-act="hshare:'+code+'"><span class="house-btn-label">'+svg('i-share','','flex:none;width:1rem;height:1rem')+esc(L('rivals.ui.house_menu_share'))+'</span></button>':'');
  node.appendChild(d);overlay(node,{dismissible:true});App.adoptOverlay(owner);
  const field=d.querySelector('[data-house-invite-tag]'),send=d.querySelector('[data-act="hinvitetype"]');
  const sync=()=>{
    /* A pasted link is shown as the id it names, so the player sees what Invite sends (friendlyPastedTag). */
    const linked=field?friendlyPastedTag(field.value):'';
    if(linked)field.value=linked;
    send?.setAttribute('aria-disabled',friendlyTypedTag(field?.value)?'false':'true');
  };
  field?.addEventListener('input',sync);
  field?.addEventListener('keydown',event=>{if(event.key==='Enter'&&!houseImeEnter(event)){event.preventDefault();send?.click();}});
  sync();
  const lists=d.querySelector('[data-house-invite-lists]');
  return RivalsAPI.getHouseInviteCandidates().then(candidates=>{
    if(!accountContinuationCurrent(account)||!lists.isConnected||!App.ownsInitiatingOverlay(owner))return;
    fillWaitingRegion(lists,houseInviteListsHtml(candidates));
  },error=>{
    if(!accountContinuationCurrent(account)||!lists.isConnected||!App.ownsInitiatingOverlay(owner))return;
    if(String(error?.messageKey||error?.message||'')==='rivals.house.not_member'){showActionFailure(error);return houseAfterRefusal(error,owner);}
    fillWaitingRegion(lists,'<p class="house-empty-line" data-house-invite-failed>'+esc(localizedFailure(error))+'</p>');
  });
}
async function houseInviteSend(raw,node){
  const tag=friendlyTypedTag(raw);
  if(!tag)return;
  const owner=App.presentationOwner();
  try{
    await RivalsAPI.sendHouseInvite(tag);
    toast(L('rivals.ui.house_invite_sent'),'i-check');
    const row=node?.closest?.('[data-house-candidate]');
    const button=row?row.querySelector('[data-act^="hinvitego:"]'):null;
    if(button&&button.isConnected){const chip=document.createElement('span');chip.className='house-chip';chip.textContent=L('rivals.ui.house_invited_chip');button.replaceWith(chip);}
    /* What was typed since stays; and Invite is judged once it has let go of its busy mark, which takes the
       refusal of an empty field with it. */
    const field=node?.closest?.('.dialog')?.querySelector?.('[data-house-invite-tag]');
    if(field&&!row){
      if(friendlyPastedTag(field.value)===tag||friendlyTypedTag(field.value)===tag)field.value='';
      setTimeout(()=>field.dispatchEvent(new Event('input')),0);
    }
  }catch(error){
    /* Of an invite these two name the player invited, a clanmate or the player own ID, and nothing in the Clan has
       changed: the sheet stays. */
    const key=String(error?.messageKey||error?.message||'');
    if(key==='rivals.house.already_member'||(key==='rivals.house.not_allowed'&&houseFeedIsSelf(tag))){showActionFailure(new Error('rivals.house.invite_target_in_house'));return;}
    showActionFailure(error);await houseAfterRefusal(error,owner);
  }
}

/* ---- leaving (B3, B4) ---- */
/* The Clan is read when Leave is tapped: a Leader whose last clanmate had left while Chat or Race stood open was told that
   the leadership passes on, and the Clan was closed for good. A read the link holds back is not waited for long. */
const HOUSE_LEAVE_READ_MS=3000;
async function houseLeaveAsk(){
  const owner=App.presentationOwner(),held=String(Runtime.houseMembers?.mine?.house?.code||'');
  const read=await Promise.race([houseReadMine().catch(()=>null),new Promise(resolve=>setTimeout(()=>resolve(null),HOUSE_LEAVE_READ_MS))]);
  if(!App.ownsPresentation(owner)||(owner.overlay&&!App.ownsInitiatingOverlay(owner)))return;
  /* In no Clan any more, or in another one since (joined on a second device): the screen is drawn again and says so. */
  if(read&&(!read.house||(held&&String(read.house.code||'')!==held))){if(App.ownsInitiatingOverlay(owner))closeOverlay();await houseRefreshRoute(owner,'house-leave');return;}
  const mine=read||Runtime.houseMembers?.mine,house=mine?.house;
  if(!house)return;
  const last=Number(house.member_count)<=1,leader=mine.role==='leader';
  const body=last?L('rivals.ui.house_leave_body_last'):leader?L('rivals.ui.house_leave_body_leader'):L('rivals.ui.house_leave_body');
  houseConfirmDialog({emblem:houseBadgeSlot(house.badge,'2.6rem',{frame:house.cosmetic_frame??house.frame}),
    label:L('rivals.ui.house_leave'),titleHtml:houseNamedHtml(L('rivals.ui.house_leave_title',{house:HOUSE_NAME_TOKEN}),house.name),
    bodyHtml:esc(body),confirm:L('rivals.ui.house_leave'),keep:L('rivals.ui.house_stay'),act:'hleavego',danger:true});
}
async function houseLeave(){
  const owner=App.presentationOwner(),name=String(Runtime.houseMembers?.mine?.house?.name||Runtime.house?.name||'');
  try{
    await RivalsAPI.leaveHouse();
    toast(L('rivals.ui.house_left_toast',{house:houseIsolate(name)}),'i-check');
    /* A player who has been in a Clan is not offered the Join a Clan sheet again (B6). */
    if(Runtime.notifications?.house_suggestion_dismissed!==true)void houseSavePreference('house_suggestion_dismissed',true).catch(()=>{});
    houseMembershipAdopt(null,'');
    await houseGoAfter(owner,{});
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);await houseAfterRefusal(error,owner);}
}

/* ---- reporting a House name (B16; reasons of the wire contract) ---- */
function houseReportAsk(raw,source){
  const code=houseCodeFromLink(raw);
  if(!code)return;
  houseUI.reportCode=code;houseUI.reportReason='';
  const reportTarget=Runtime.houseMembers?.mine?.house;
  /* A player can report a Clan without belonging to it. Take the name from that
     specific public page, even if the viewer belongs to another Clan. */
  const page=source?.closest?.('[data-house-page]');
  const name=page?.dataset.housePage===code?page.querySelector('.house-page-name bdi')?.textContent
    :reportTarget?.code===code?reportTarget.name:'';
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  /* Pinned (QA 2026-10-03, PQA-106): the title and its close control head the dialog, Cancel and Send
     stand in the foot, and the ten reasons scroll between them on a short screen. */
  const d=el('div',{class:'dialog dlg-headed house-sheet house-report dlg-pinned',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_report_name')});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span>'
    +'<div class="dlg-top"><div class="dlg-head">'+esc(L('rivals.ui.house_report_name'))+'</div></div>'
    +'<div class="dlg-body">'
    +'<p class="house-confirm-body">'+(name?houseBdi(name):esc(L('rivals.ui.house_report_body')))+'</p>'
    +'<div class="house-reasons" role="radiogroup" aria-label="'+esc(L('rivals.ui.house_report_name'))+'">'
      +HOUSE_REPORT_REASONS.map(reason=>'<button type="button" class="house-reason-opt" role="radio" aria-checked="false" data-act="hreason:'+reason+'"><span class="house-reason-dot" aria-hidden="true"></span><span>'+esc(houseReportReasonName(reason))+'</span></button>').join('')
    +'</div>'
    +'<button type="button" class="house-quiet-link" data-act="hrules">'+esc(L('rivals.ui.house_rules_link'))+'</button>'
    +'</div>'
    +'<div class="dlg-foot"><div class="house-confirm-actions">'
      +friendlyGhostButton('closeov','',L('rivals.ui.cancel'),'flex:1.2;')
      +'<button type="button" class="btn btn-gold" data-act="hreportgo" aria-disabled="true" style="flex:1;min-height:var(--tap-min);border-radius:.9rem;"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_report_send'))+'</span></button>'
    +'</div></div>';
  node.appendChild(d);overlay(node,{dismissible:true});
}
function houseReportPick(reason,node){
  if(!HOUSE_REPORT_REASONS.includes(reason))return;
  houseUI.reportReason=reason;
  const dialog=node?.closest?.('.dialog');
  if(!dialog)return;
  for(const option of dialog.querySelectorAll('.house-reason-opt'))option.setAttribute('aria-checked',String(option.getAttribute('data-act')==='hreason:'+reason));
  dialog.querySelector('[data-act="hreportgo"]')?.setAttribute('aria-disabled','false');
}
async function houseReportSend(){
  const code=houseUI.reportCode,reason=houseUI.reportReason;
  if(!code||!HOUSE_REPORT_REASONS.includes(reason))return;
  const owner=App.presentationOwner();
  try{await RivalsAPI.reportHouseName(code,reason);}
  catch(error){
    /* A second report is the first one, kept (its sentence is about a message), as the report of a message takes it. A
       report the link lost keeps the dialog and the reason chosen. */
    if(String(error?.messageKey||error?.message||'')!=='rivals.house.report.duplicate'){
      showActionFailure(error);
      if(!houseFrameBuyUncertain(error)&&App.ownsInitiatingOverlay(owner))closeOverlay();
      return;
    }
  }
  toast(L('rivals.ui.report_rival_done'),'i-check');
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
}
/* A screen on view showed the player some of what raises the dot: {chests: week keys}, {requests:
   count}, {invites: count}. The dot is asked again at once. A hidden page shows nothing. */
function houseAlertShown(shown){
  if(!shown||typeof document!=='undefined'&&document.visibilityState==='hidden')return false;
  const record=houseAlertSeenRecord(),next={chests:record.chests.slice(),requests:record.requests,invites:record.invites};
  let changed=false;
  for(const week of Array.isArray(shown.chests)?shown.chests:[]){
    const key=String(week??'');
    if(HOUSE_ALERT_WEEK_PATTERN.test(key)&&!next.chests.includes(key)){next.chests.push(key);changed=true;}
  }
  for(const part of ['requests','invites']){
    if(!Object.hasOwn(shown,part))continue;
    const count=houseAlertCount(shown[part]);
    if(count!==next[part]){next[part]=count;changed=true;}
  }
  if(!changed)return false;
  houseAlertSeenStore(next);
  syncNavAlerts();
  return true;
}
/* The view of the House tab holding what raises the dot: Race for a Boss Chest or a Boss battle, Chat for
   Feed items not seen yet, Members for join requests, or nothing. A player in no House has one screen,
   Find a House, holding both its chests and its invites. */
function houseAlertView(){
  const house=Runtime.house;
  if(Runtime.housesEnabled!==true||!house||!house.code||!house.alert)return '';
  const unseen=houseAlertUnseen(house);
  return unseen.race?'week':unseen.feed?'feed':unseen.requests?'members':'';
}
/* A tap on the House tab while it is open: the view holding what raised the dot is swapped in, in
   place. Answers whether it did. */
function houseNavAlertReveal(){
  if(App.route!=='house')return false;
  App.currentNavigationScope()?.routeState?.houseAgain?.();
  const view=houseAlertView(),state=App.currentNavigationScope()?.routeState?.houseView;
  if(!view||!state||state.view===view)return false;
  houseViewSwitch(view);
  return true;
}
/* RivalsHouseChanged {houseCode, reason}: something about this House changed for this player -- a
   removal, a role, the settings, a block, an age answer, a restriction, the House closing, the chat
   switch. A hint, never authority, and it arrives only while the Feed or the Members view is open.
   On a House screen the screen is drawn again, which re-reads everything it draws (the tab reads
   houses/mine, and the Feed opens the hub and reads again); a removal also says so. Anywhere else it
   reads nothing. The reason roster is the one exception: it only ever reaches the Members view, which
   reads the roster again and draws nothing else (QA PQA-104). Answers whether it asked. */
const HOUSE_HINTS_CHAT_KEEPS=Object.freeze(['chat','blocked','settings','role']);
function houseHintReceived(p){
  if(Runtime.housesEnabled!==true)return false;
  if(String(p?.reason||'')==='roster')return houseRosterHintReceived(p);
  /* A hint that ends the Feed registration on the server (wire contract section 8) is forgotten by the
     Feed first, wherever the player is, so the Feed next entered opens the hub again. The roster
     registration ends with the same hints and is forgotten the same way. */
  houseFeedRegistrationEnded(p);
  houseRosterRegistrationEnded(p);
  if(!HOUSE_ROUTES.includes(App.route))return false;
  if(String(p?.reason||'')==='removed'&&App.route==='house')toast(L('rivals.ui.house_removed_you'),'i-x');
  /* A form the player is filling in is never drawn again under them: on the settings page the hint
     only brings the House state up to date, and the save answers for itself. */
  if(App.route==='houseedit'){
    const account=captureAccountContinuation();
    void RivalsAPI.getHouseMine().then(summary=>{if(accountContinuationCurrent(account))houseAdoptMine(summary);},()=>{});
    return true;
  }
  /* On Chat, slow mode, a mute, a block, a new role and the Clan settings change the stream, the composer or the header and
     nothing else, and each is taken where it stands (H1 audit, 2026-12-23). Slow mode and the settings are told to
     every member with Chat open: the tab drawn again for them took the field from under everyone who was typing,
     the keyboard with it, and threw everyone reading older messages to the newest line. */
  const scope=App.currentNavigationScope();
  if(App.route==='house'&&scope?.routeState?.houseView?.view==='feed'&&HOUSE_HINTS_CHAT_KEEPS.includes(String(p?.reason||''))&&houseFeedHintReceived(p)){
    if(p.reason==='settings'||p.reason==='role')void houseRefreshHeader(scope);
    return true;
  }
  /* The player own leave is told to this connection as well, beside the answer to the tap: once the tab no longer draws
     the Clan the hint names, there is nothing left to draw again (Find a Clan was read and drawn twice). */
  const over=()=>App.route==='house'&&HOUSE_ROSTER_ENDING_HINTS.includes(String(p?.reason||''))
    &&String(App.currentNavigationScope()?.routeState?.houseView?.code||'')!==String(p?.houseCode||'');
  if(over())return false;
  const owner=App.backgroundOwner();
  if(App.ownsPresentation(owner))void App.goOwned(owner,App.route,App.params,{history:NAV_HISTORY_MODE.replace});
  else App.presentWhenFree('house-hint:'+App.route,()=>{if(App.ownsRoute(owner)&&!over())void App.go(App.route,App.params,{history:NAV_HISTORY_MODE.replace});});
  return true;
}
/* ================================================================ HOUSES-SHELL end */
/* ------------------------------------------------------------------------------------------------
   Spacer between the SHELL and FEED sub-regions. Add nothing here: these lines are what keep the
   two families in separate merge hunks.
   ------------------------------------------------------------------------------------------------
*/
/* ================================================================ HOUSES-FEED begin (U2) */
/* ---- THE HOUSE FEED (implementation plan B11, B12, B15, B16, D3, D4, D5, D11; wire contract 4, 6, 7,
   8) ----
   One stream per House, newest at the bottom: chat for the players the chat rule lets read it, card
   requests with their progress and Give, the moments help makes, shared decks with Save, and every
   House moment. The server decides who sees what (B15): a player who may not read chat is never SENT
   a chat row, and a blocked author or a reported message never comes back in a read, so this region
   draws what it was given and hides nothing by itself except what the player just did (a report, a
   block), which the next read confirms.

   THE LIFECYCLE CONTRACT WITH THE HOUSE TAB (U1). The tab owns the screen and calls three things:
     houseFeedViewHtml(navScope)        the markup of the view: one .hf flex column that fills the
                                        height it is given. The host must be a flex column holding the
                                        view as a flex:1 1 auto, min-height:0 child, and must not
                                        scroll it: the view owns its own scroller and its own dock.
     houseFeedViewEnter(node,navScope)  once that markup is in the DOM (node is the view or any
                                        ancestor of it). Opens the hub FIRST and then reads, so no item
                                        can fall between the two (D4). Entering again, with the same
                                        node or a re-rendered one, re-binds and never opens twice.
     houseFeedViewLeave()               when the player switches view, tab or route, or the tab is
                                        drawn again. Closes the hub -- after a moment, because the tab
                                        Leaves a re-rendered frame just before it Enters the one that
                                        replaces it, and an Enter of the same House within that moment
                                        keeps the registration instead of closing and opening again
                                        (the hub allows four opens in ten seconds). A hidden page
                                        closes at once.
   The House tab draws the view inside its .house-view scroller (a .scr-body); this region holds that
   element still for the Feed (.house-view[data-house-view=feed]) and scrolls inside its own .hf-scroll.
   Backgrounding is handled here as well as by the tab: a hidden page closes the hub, and the way back
   opens it again and catches up. A view whose node has left the document, or whose navigation scope
   was disposed, leaves by itself, so a Leave that never comes still closes the hub.
   RivalsHouseChanged changes what this view may show (a block, an age answer, a restriction, the chat
   switch, a role). The tab either hands it to houseFeedHintReceived or draws the House again; either
   way the Feed reads its latest page, and every Enter drops the roles it had cached and reads a
   restricted standing again.
   The member actions sheet of the tab asks houseMuteActionHtml(member,actorRole) for its mute row.

   Real time is a shortcut and the REST read is the authority (C6): a push is merged by id, a read
   reconciles what it covers, and nothing a push says outlives the next read that contradicts it. */
const HOUSE_FEED_WINDOW=200;
const HOUSE_FEED_NEAR_BOTTOM_PX=96;
const HOUSE_FEED_REOPEN_MS=10000;
const HOUSE_FEED_LEAVE_GRACE_MS=1500;
const HOUSE_CHAT_COUNTER_FROM=160;
const HOUSE_CHAT_INPUT_UNITS=1000;
const HOUSE_CHAT_MAX_GRAPHEMES=200;
const HOUSE_CHAT_APPEAL_UNITS=500;
const HOUSE_MUTE_HOURS=24;
const HOUSE_REQUESTS_PER_DAY=3;
const HOUSE_FEED_ROLE_RANK=Object.freeze({member:1,elder:2,coleader:3,leader:4});
const HOUSE_CHAT_REPORT_REASONS=Object.freeze(['child_safety','self_harm','threats','hate','sexual','spam','personal_info','harassment','other']);
const HOUSE_COMMUNITY_RULES_URL=HYPE_RIVALS_TERMS_URL+'#community';
/* The one Feed view on screen. The House tab draws at most one, so its state is a singleton: the node
   it is bound to, the scope that owns its listeners, the hub registration, the reads in flight, the
   messages being sent, and the composer and emoji panel. Runtime.houseFeed is the DATA and outlives
   the view, so re-entering the tab paints the stream at once and then reads. */
const hfView={
  root:null,scope:null,entered:false,token:0,code:'',
  hub:'closed',hubConnection:null,hubRetry:null,hubRetryMs:0,hubOpenSeq:0,leaveTimer:null,
  hidden:false,leftReading:null,
  abort:null,want:null,reading:null,paging:null,readFailed:false,readRetry:null,readRetryMs:0,caught:null,heard:0,
  pending:new Map(),heldEcho:new Map(),seen:new Set(),stored:new Set(),
  roles:null,muted:null,rolesAt:0,rolesReading:null,
  standing:null,standingReading:null,pauseAsked:0,appealWords:null,
  draft:'',draftPlace:null,draftAt:0,selStart:0,selEnd:0,
  composing:false,panel:false,panelTab:'smileys',
  keyboardFull:0,keyboardSeen:false,kbUp:false,kbRest:null,kbGoneTimer:0,shellPin:null,
  kbFrame:'',kbTall:0,kbKnown:null,handoverTimer:0,
  place:null,placeWatch:null,placeBatch:0,
  waitUntil:0,waitText:'',waitSlow:false,waitTimer:null,friendlyTimer:null,
  listeners:[],
  patchQueued:new Set()
};

/* ---- small helpers ---- */
function houseFeedHouseCode(){return houseCodeFromLink(Runtime.house?.code);}
function houseFeedSelfTag(){return String(Store.get()?.tag||'').trim();}
function houseFeedIsSelf(tag){const self=houseFeedSelfTag(),other=String(tag??'').trim();return !!self&&!!other&&self.toLowerCase()===other.toLowerCase();}
function houseFeedRole(){const role=String(Runtime.house?.role||'').toLowerCase();return HOUSE_FEED_ROLE_RANK[role]?role:'';}
function houseFeedRank(role){return HOUSE_FEED_ROLE_RANK[String(role||'').toLowerCase()]||0;}
function houseFeedIsElder(){return houseFeedRank(houseFeedRole())>=HOUSE_FEED_ROLE_RANK.elder;}
function houseFeedErrorKey(error){return String(error?.messageKey||error?.message||'');}
function houseFeedNow(){return Date.now()+(Number(Runtime.houseFeed?.serverOffsetMs)||0);}
/* The data half: the items the Feed holds, keyed by id, at most HOUSE_FEED_WINDOW of them (wire
   contract section 10), for the House the player is in now. A House that changed under it starts
   empty rather than drawing another House stream. */
function houseFeedState(){
  const code=houseFeedHouseCode();
  let feed=Runtime.houseFeed;
  if(!feed||typeof feed!=='object'||!(feed.items instanceof Map)||feed.houseCode!==code){
    feed={houseCode:code,items:new Map(),people:{},cursor:null,through:0,mayRead:null,open:false,hasMore:false,low:null,chat:null,slowMode:false,serverOffsetMs:0,readAt:0};
    Runtime.houseFeed=feed;
  }
  return feed;
}
function houseFeedItemId(item){return houseWireId(item?.id);}
function houseFeedSortedItems(){return [...houseFeedState().items.values()].sort((a,b)=>houseFeedItemId(a)-houseFeedItemId(b));}
/* How far back the pages read reach (feed.low, H1 audit, 2026-12-23): everything the server keeps from this id up is
   held, and Show earlier pages back from it. The oldest item held is not that place: a push brings one item from
   before the pages, a card request of this morning that a Clanmate has just filled, and paging back from there
   stepped over every message between. An answer reaches down to its oldest item, an open card request apart, which
   the server keeps in the window whatever its position. */
function houseFeedLowOf(items){
  let low=null,any=null;
  for(const item of items){
    const id=houseFeedItemId(item);
    if(id==null)continue;
    if(any==null||id<any)any=id;
    if(!(item.kind==='card_request'&&item.open===true)&&(low==null||id<low))low=id;
  }
  return low??any;
}
/* How far forward the stream is whole (feed.through): with nothing missing under it, from feed.low up. The newest
   item held is not that place: the player's own message, or a push that beats the read, stands over everything said
   while this Chat was off the link. So a read moves it, and what was pushed on a registration (hfView.heard) once a
   read asked over that same registration has landed (hfView.caught). A latest page that does not reach down to it
   starts the stream again (houseFeedAdoptRead), and it is as far as the Feed is marked seen (houseFeedMarkSeen). */
/* Whether an item belongs to a page not read yet: it is not held, and Show earlier has yet to reach it. */
function houseFeedBeyond(id){const feed=houseFeedState();return feed.low!=null&&feed.hasMore&&id<feed.low&&!feed.items.has(id);}
function houseFeedCursorOf(feed){let top=null;for(const id of feed.items.keys())if(top==null||id>top)top=id;return top;}
/* A card request stays open while it was made today, has room, and its author is still here (C2); the
   server says which, and a request the client saw fill or close never opens again. The day is read off the clock as
   well (H1 audit, 2026-12-25): a Feed held from yesterday was drawn on the way back to Chat with the Give of yesterday
   until the read landed, and for as long as the read failed, and every tap on it was refused as already closed. */
function houseFeedRequestUnfilled(item){return item?.kind==='card_request'&&item.open!==false&&!(Number(item.progress_max)>0&&Number(item.progress)>=Number(item.progress_max));}
function houseFeedRequestOpen(item){return houseFeedRequestUnfilled(item)&&!(Number(item.created_utc)>0&&houseFeedDay(item.created_utc)<houseFeedDay());}
/* One item merged over what the Feed already holds. Three things only ever move one way, so an older
   answer that lands after a newer push can never undo them: a removed or hidden message stays removed
   (and keeps no text), a request never loses progress, and a closed request never reopens. The actor
   is not one of them: an item that comes back with no actor names nobody now (the account was deleted),
   so a name held from an earlier answer does not stay on the moment (E2E-003). */
function houseFeedMergeItem(existing,incoming){
  if(!existing)return incoming;
  const merged={...existing,...incoming};
  if(!Object.hasOwn(incoming,'actor'))delete merged.actor;
  if(existing.state&&existing.state!=='published'){merged.state=existing.state;delete merged.text;}
  if(merged.state&&merged.state!=='published')delete merged.text;
  if(existing.progress!=null||incoming.progress!=null)merged.progress=Math.max(Number(existing.progress)||0,Number(incoming.progress)||0);
  if(existing.open===false)merged.open=false;
  return merged;
}
/* Items and people from an answer or a push, into the Feed. Answers what changed: the ids that are
   new, the ids whose item changed, and the ids of the items already held that are drawn differently
   now because the answer brought one of their players with another name, portrait or frame, so the
   view patches exactly those. The third kind was not answered until 2026-10-09: the people were kept,
   and a row on screen went on showing the player as it was first drawn, beside a newer row of the
   same player drawn the new way, until the Feed was entered again (owner batch 2026-10-09, met when
   an author took a frame off). The rows are compared as markup, as they stood before the people were
   kept and as they stand after, so whatever a kind draws of a player is covered with no list of
   fields to keep in step; and only when the answer does bring a player the Feed holds otherwise,
   which is rare, so an ordinary push draws nothing twice. */
function houseFeedMerge(items,people){
  const feed=houseFeedState(),added=[],changed=[],moved=[];
  const sent=people&&typeof people==='object'&&!Array.isArray(people)?people:null;
  const drawn=sent&&Object.keys(sent).some(tag=>JSON.stringify(houseFeedPerson(tag))!==JSON.stringify(sent[tag]))
    ?new Map([...feed.items].map(([id,item])=>[id,houseFeedItemHtml(item)])):null;
  if(sent)Object.assign(feed.people,sent);
  for(const raw of Array.isArray(items)?items:[]){
    const id=houseFeedItemId(raw);
    if(id==null||!raw||typeof raw!=='object'||typeof raw.kind!=='string')continue;
    const incoming={...raw,id};
    if(incoming.state&&incoming.state!=='published')delete incoming.text;
    const existing=feed.items.get(id);
    const next=houseFeedMergeItem(existing,incoming);
    if(!existing){feed.items.set(id,next);added.push(id);}
    else if(JSON.stringify(existing)!==JSON.stringify(next)){feed.items.set(id,next);changed.push(id);}
    if(next.kind==='friendly_offer'&&houseFriendlyMoved(existing,next))moved.push(id);
    if(!existing&&next.kind==='card_request'&&houseFeedIsSelf(next.actor))houseAsksKeep(next);
  }
  if(drawn){
    const moved=new Set([...added,...changed]);
    for(const [id,item] of feed.items)if(!moved.has(id)&&drawn.get(id)!==houseFeedItemHtml(item))changed.push(id);
  }
  if(added.length)houseChatSettleFailed(added);
  if(moved.length)houseFriendlyFollow(moved.map(id=>feed.items.get(id)));
  const trimmed=houseFeedTrim();
  feed.cursor=houseFeedCursorOf(feed);
  return{added:added.filter(id=>!trimmed.includes(id)),changed:changed.filter(id=>!trimmed.includes(id)),trimmed};
}
/* What a push or the answer of a tap brings: an item of a page not read yet comes with that page, and is not drawn
   over the gap before it. A friendly of this player that has just started takes them in all the same. */
function houseFeedTake(items,people){
  const near=[],moved=[];
  for(const item of items){
    const id=houseFeedItemId(item);
    if(id==null||!houseFeedBeyond(id))near.push(item);
    else if(item.kind==='friendly_offer'&&houseFriendlyMoved({},item))moved.push({...item,id});
  }
  if(moved.length)houseFriendlyFollow(moved);
  return houseFeedMerge(near,people);
}
/* The answer of a tap (a card request, a gift, a shared deck, a friendly) in the chat it was made in: what it brings
   is drawn and what leaves the window goes. The player may have changed Clan while it was on its way, and another
   Clan is another chat, so nothing of it is drawn there (H1 audit, 2026-12-23). */
function houseFeedAdopt(feed,answer,options){
  if(!answer?.item||feed!==houseFeedState())return;
  const merged=houseFeedTake([answer.item],answer.people);
  if(!hfView.entered)return;
  if(merged.trimmed.length)houseFeedDrop(merged.trimmed);
  const ids=[...merged.added,...merged.changed];
  if(ids.length)houseFeedPatch(ids,options);
}
/* At most HOUSE_FEED_WINDOW items (B15), oldest first out -- except an open card request, which the
   server keeps in the window whatever its position, so the client keeps it too while it can. */
function houseFeedTrim(){
  const feed=houseFeedState(),dropped=[];
  if(feed.items.size<=HOUSE_FEED_WINDOW)return dropped;
  const ordered=[...feed.items.values()].sort((a,b)=>a.id-b.id);
  let over=feed.items.size-HOUSE_FEED_WINDOW;
  for(const item of ordered){if(over<=0)break;if(houseFeedRequestOpen(item))continue;feed.items.delete(item.id);dropped.push(item.id);over-=1;}
  for(const item of ordered){if(over<=0)break;if(!feed.items.has(item.id))continue;feed.items.delete(item.id);dropped.push(item.id);over-=1;}
  if(dropped.length){feed.hasMore=true;feed.low=Math.max(...dropped)+1;}
  return dropped;
}
/* A person the Feed was sent, or else one the House tab read beside its members (the member sheet
   names a housemate who may never have appeared in the stream). */
function houseFeedPerson(tag){
  const key=String(tag??'');
  for(const people of [houseFeedState().people,Runtime.houseMembers?.mine?.people]){
    const person=people&&typeof people==='object'?people[key]:null;
    if(person&&typeof person==='object')return person;
  }
  return {};
}
function houseFeedNameOf(tag){const name=String(houseFeedPerson(tag).display_name||'').trim();return name||String(tag||'');}
/* Names are what other players typed, so each rides in its own <bdi>: a right-to-left name cannot
   reorder the sentence around it (D11). A House moment outlives the account it names: a deleted
   account keeps the history it is part of, and the read then sends no tag for that player at all (no
   actor, the payload field dropped), so the slot reads as a former member in the reader language,
   never as a blank and never as anything the player used to be (E2E-003). A tag the people map has
   not named is still that player, drawn as before. */
/* cut: the author's name over a chat bubble, on one line and cut at a whole letter (.name-cut, owner 2026-12-05);
   inside a Feed sentence a name stays whole and wraps with its words. */
function houseFeedNameHtml(tag,cut){return '<bdi class="hf-strong'+(cut?' name-cut" dir="auto':'')+'">'+esc(String(tag??'').trim()?houseFeedNameOf(tag):LF('rivals.ui.house_feed_former_member','Former member'))+'</bdi>';}
function houseFeedCard(cardId){return wireCard(typeof cardId==='number'?cardId:Number(cardId));}
function houseFeedCardNameHtml(cardId){const card=houseFeedCard(cardId);return '<span class="hf-strong">'+esc(card?card.n:'')+'</span>';}
function houseFeedHouseNameHtml(){return '<bdi class="hf-strong">'+esc(String(Runtime.house?.name||''))+'</bdi>';}
function houseFeedRoleWord(role){
  const value=String(role||'').toLowerCase();
  if(value==='leader')return LF('rivals.ui.house_feed_role_leader','Leader');
  if(value==='coleader')return LF('rivals.ui.house_feed_role_coleader','Co-leader');
  if(value==='elder')return LF('rivals.ui.house_feed_role_elder','Elder');
  return '';
}
function houseFeedDivisionWord(grade){
  const value=Math.trunc(Number(grade));
  if(value===1)return LF('rivals.ui.house_feed_division_bronze','Bronze division');
  if(value===2)return LF('rivals.ui.house_feed_division_silver','Silver division');
  if(value===3)return LF('rivals.ui.house_feed_division_gold','Gold division');
  if(value===4)return LF('rivals.ui.house_feed_division_platinum','Platinum division');
  if(value===5)return LF('rivals.ui.house_feed_division_champion','Champion division');
  return '';
}
/* Places are five keys rather than an ordinal formatter (D9): ordinals are not a number format in most
   of the twenty-two languages. */
function houseFeedPlaceWord(place){
  const value=Math.trunc(Number(place));
  if(value===1)return LF('rivals.ui.house_feed_place_1','1st place');
  if(value===2)return LF('rivals.ui.house_feed_place_2','2nd place');
  if(value===3)return LF('rivals.ui.house_feed_place_3','3rd place');
  if(value===4)return LF('rivals.ui.house_feed_place_4','4th place');
  if(value===5)return LF('rivals.ui.house_feed_place_5','5th place');
  return '';
}
function houseFeedReportReasonWord(reason){
  if(reason==='child_safety')return LF('rivals.ui.house_chat_reason_child_safety','Child safety');
  if(reason==='self_harm')return LF('rivals.ui.house_chat_reason_self_harm','Self-harm');
  if(reason==='threats')return LF('rivals.ui.house_chat_reason_threats','Threats');
  if(reason==='hate')return LF('rivals.ui.house_chat_reason_hate','Hate');
  if(reason==='sexual')return LF('rivals.ui.house_chat_reason_sexual','Sexual content');
  if(reason==='spam')return LF('rivals.ui.house_chat_reason_spam','Spam or scam');
  if(reason==='personal_info')return LF('rivals.ui.house_chat_reason_personal_info','Personal information');
  if(reason==='harassment')return LF('rivals.ui.house_chat_reason_harassment','Harassment');
  return LF('rivals.ui.house_chat_reason_other','Something else');
}
/* An instant the server sent, spelled for the reader: weekday and time, in the reader own digits. */
const _houseFeedTimeFormats=new Map();
function houseFeedTimeText(ms){
  const at=Number(ms);
  if(!Number.isFinite(at)||at<=0)return '';
  const locale=activeLocale();
  let format=_houseFeedTimeFormats.get(locale);
  if(!format){
    try{format=new Intl.DateTimeFormat(locale,{weekday:'short',hour:'numeric',minute:'2-digit',...intlDigits(locale)});}
    catch(_){format=new Intl.DateTimeFormat('en',{weekday:'short',hour:'numeric',minute:'2-digit'});}
    _houseFeedTimeFormats.set(locale,format);
  }
  try{return format.format(new Date(at));}catch(_){return '';}
}
/* A list of names joined the reader own way ("Big Splash and Freeze Pop"): every one of them is meant. An "or" list
   stood here until 2026-12-25, and "You still need Big Splash or Freeze Pop" says that one of the two is enough. */
function houseFeedListText(values){
  return localizedConjunction((values||[]).map(value=>String(value||'')).filter(Boolean));
}
/* The roles of the House, when something already read them: the Members view (U1) keeps its answer in
   Runtime.houseMembers ({at, mine: the houses/mine answer}), and a moderation sheet asks houses/mine
   itself when nothing has. */
function houseFeedKnownRoles(){
  const roles=new Map();
  const add=rows=>{for(const row of Array.isArray(rows)?rows:[]){const tag=String(row?.public_tag||'');const role=String(row?.role||'').toLowerCase();if(tag&&HOUSE_FEED_ROLE_RANK[role])roles.set(tag.toLowerCase(),role);}};
  const members=Runtime.houseMembers;
  add(Array.isArray(members)?members:members?.members);
  add(members?.mine?.members);
  if(hfView.roles instanceof Map)for(const [tag,role] of hfView.roles)if(!roles.has(tag))roles.set(tag,role);
  return roles;
}
function houseFeedRoleOf(tag){return houseFeedKnownRoles().get(String(tag||'').toLowerCase())||'';}
async function houseFeedLoadRoles(){
  if(hfView.rolesReading)return hfView.rolesReading;
  const code=houseFeedHouseCode();
  hfView.rolesReading=(async()=>{
    try{
      const mine=await RivalsAPI.getHouseMine();
      if(houseFeedHouseCode()!==code)return;
      const roles=new Map(),muted=new Map();
      for(const row of Array.isArray(mine?.members)?mine.members:[]){const tag=String(row?.public_tag||'');const role=String(row?.role||'').toLowerCase();if(tag&&HOUSE_FEED_ROLE_RANK[role])roles.set(tag.toLowerCase(),role);const until=Number(row?.muted_until_utc);if(tag&&Number.isFinite(until)&&until>0)muted.set(tag.toLowerCase(),until);}
      hfView.roles=roles;hfView.muted=muted;hfView.rolesAt=Date.now();
    }catch(_){}
  })().finally(()=>{hfView.rolesReading=null;});
  return hfView.rolesReading;
}
/* What an Elder may do to a message (B2): their own always, a lower role always, and the Leader
   anyone. An author whose role is unknown is offered, and the server has the last word. */
function houseFeedMayModerate(item){
  const mine=houseFeedRank(houseFeedRole());
  if(mine<HOUSE_FEED_ROLE_RANK.elder||!item)return false;
  if(houseFeedIsSelf(item.actor))return true;
  if(mine>=HOUSE_FEED_ROLE_RANK.leader)return true;
  const theirs=houseFeedRank(houseFeedRoleOf(item.actor));
  return theirs===0||theirs<mine;
}
function houseFeedMayMute(tag){
  const mine=houseFeedRank(houseFeedRole());
  if(mine<HOUSE_FEED_ROLE_RANK.elder||houseFeedIsSelf(tag))return false;
  if(mine>=HOUSE_FEED_ROLE_RANK.leader)return true;
  const theirs=houseFeedRank(houseFeedRoleOf(tag));
  return theirs===0||theirs<mine;
}

/* ---- items (wire contract section 4: one markup per kind) ---- */
/* A player face: the monogram, the portrait over it when there is one, and the House-colour frame
   round it when the player wears one (U4 draws frames; a House screen may carry one, D7). The ring
   stands outside the face, in a host of the face own size (houseFramedFaceHtml), as it does round
   every other framed face. The face clips what overflows it, which is how its rounded corners cut the
   portrait, so a ring drawn inside it was cut off on every side and showed as four arcs in the corners
   (owner batch 2026-10-09). The host is the size of the face, so the words beside it do not move, and
   the ring stays inside the gaps the row already has. A face with no frame, the face of a former
   member among them, comes back exactly as it was. HOUSE_FEED_FACE_REM is the size .hf-face is drawn
   at, which is above the size a frame needs to be read (HOUSE_AVATAR_FRAME_MIN_REM). */
const HOUSE_FEED_FACE_REM=2.2;
function houseFeedFaceHtml(tag){
  const person=houseFeedPerson(tag),name=houseFeedNameOf(tag);
  return houseFramedFaceHtml('<span class="hf-face" aria-hidden="true">'+esc(playerMedallion(name))+avatarLayer(person.avatar_id??null)+'</span>',
    {frame:person.frame,house_colors:person.house_colors},HOUSE_FEED_FACE_REM);
}
function houseFeedThumbHtml(cardId,size,locked){
  const card=houseFeedCard(cardId);
  if(!card)return '';
  const R=RAR[card.r]||RAR.C;
  return '<span class="hf-thumb'+(locked?' hf-thumb-locked':'')+CardKit.cls(R.id)+'" style="--rc:'+R.rc+';">'
    +'<img '+cardArtAttrs(card.id,size)+' alt="'+esc(locked?LF('rivals.ui.house_feed_card_locked','{card}, not unlocked yet',{card:card.n}):card.n)+'"'+CARD_ART_DEFER+'>'
    +CardKit.frame(R.id)+(locked?'<span class="hf-thumb-lock">'+svg('i-lock','','')+'</span>':'')+'</span>';
}
/* The item as the player sees it, or the empty string for a kind this build does not know, so a
   newer server can add a kind without an older client drawing anything wrong. */
function houseFeedItemHtml(item){
  const id=houseFeedItemId(item);
  if(id==null)return '';
  const kind=String(item.kind||'');
  const open=(cls,extra)=>'<div class="hf-item '+cls+'" role="listitem" data-hf-id="'+id+'" data-hf-kind="'+esc(kind)+'"'+(extra||'')+'>';
  const self=houseFeedIsSelf(item.actor);
  const payload=item.payload&&typeof item.payload==='object'?item.payload:{};
  /* A House event about the reader -- one the reader did, or one done to them -- keeps its pill, and anybody
     else's is set as plain words (owner, 2026-10-17). Whose it is comes from the player tags the item
     carries, never from the sentence: a housemate called You writes "You joined the House" too. */
  const line=(icon,html,mine)=>open('hf-line'+(mine?' hf-line-mine':''))+(icon?svg(icon,'hf-line-icon',''):'')+'<span class="hf-line-text">'+html+'</span></div>';
  const moment=(icon,html,sub,tail)=>open('hf-moment')+'<span class="hf-moment-icon" aria-hidden="true">'+houseMark(icon,'','')+'</span>'
    +'<span class="hf-moment-body"><span class="hf-moment-text">'+html+'</span>'+(sub?'<span class="hf-moment-sub">'+sub+'</span>':'')+'</span>'+(tail||'')+'</div>';
  if(kind==='chat'){
    if(item.state&&item.state!=='published')return line('',esc(LF('rivals.ui.house_feed_message_removed','Message removed')),self);
    const text=String(item.text??'');
    const bubble=cls=>'<div class="hf-bubble '+cls+'"'+(self&&!houseFeedIsElder()?'':' data-act="hfmsg:'+id+'" data-nobusy="1"')+'><bdi dir="auto">'+esc(text)+'</bdi></div>';
    if(self)return open('hf-chat hf-mine')+bubble('hf-bubble-mine')+'</div>';
    const role=houseFeedRoleWord(houseFeedRoleOf(item.actor));
    return open('hf-chat')+houseFeedFaceHtml(item.actor)+'<div class="hf-chat-body"><div class="hf-who">'+houseFeedNameHtml(item.actor,true)
      +(role?'<span class="hf-role">'+esc(role)+'</span>':'')+'</div>'+bubble('')+'</div></div>';
  }
  if(kind==='card_request'){
    const card=houseFeedCard(payload.card_id);
    if(!card)return '';
    const progress=Math.max(0,Math.trunc(Number(item.progress)||0)),max=Math.max(1,Math.trunc(Number(item.progress_max)||1));
    const pct=clamp(Math.round(progress/max*100),0,100),live=houseFeedRequestOpen(item);
    const text=self?houseFeedLine(LF('rivals.ui.house_feed_request_yours','Your request for {card}'),{card:houseFeedCardNameHtml(card.num)})
      :houseFeedLine(LF('rivals.ui.house_feed_request_asks','{name} asks for {card}'),{name:houseFeedNameHtml(item.actor),card:houseFeedCardNameHtml(card.num)});
    const state=live?'':(progress>=max?LF('rivals.ui.house_feed_request_filled','Filled'):LF('rivals.ui.house_feed_request_closed','Closed'));
    const action=live&&!self
      ?'<button type="button" class="btn btn-gold hf-give" data-act="hfgive:'+id+'"><span>'+esc(LF('rivals.ui.house_feed_give','Give'))+'</span></button>'
      :(state?'<span class="hf-chip">'+esc(state)+'</span>':'');
    return open('hf-card hf-request')+houseFeedThumbHtml(card.num,'2.75rem',false)
      +'<div class="hf-card-body"><span class="hf-card-text">'+text+'</span>'
      +'<span class="hf-progress"><span class="hf-bar"><i data-mbar="hf.request:'+id+'" style="width:'+pct+'%;"></i></span><span class="hf-count num">'+esc(fmt(progress)+'/'+fmt(max))+'</span></span></div>'
      +action+'</div>';
  }
  if(kind==='upgrade_helped'){
    const card=houseFeedCardNameHtml(payload.card_id),recipient=String(payload.recipient||'');
    /* A6.13: the donor reads "You helped Ali upgrade Rookie", the recipient the same moment from the
       other side, and everyone else the neutral form. */
    const html=self?houseFeedLine(LF('rivals.ui.house_feed_helped_by_you','You helped {name} upgrade {card}'),{name:houseFeedNameHtml(recipient),card})
      :houseFeedIsSelf(recipient)?houseFeedLine(LF('rivals.ui.house_feed_helped_you','{name} helped you upgrade {card}'),{name:houseFeedNameHtml(item.actor),card})
      :houseFeedLine(LF('rivals.ui.house_feed_helped_other','{name} helped {other} upgrade {card}'),{name:houseFeedNameHtml(item.actor),other:houseFeedNameHtml(recipient),card});
    return moment('i-helped',html);
  }
  if(kind==='shared_deck'){
    const cards=(Array.isArray(payload.cards)?payload.cards:[]).map(houseFeedCard).filter(Boolean);
    if(cards.length!==8)return '';
    const missing=cards.filter(card=>!Store.get().cards?.[card.id]?.unlocked);
    const head=self?esc(LF('rivals.ui.house_feed_deck_shared_you','You shared a deck'))
      :houseFeedLine(LF('rivals.ui.house_feed_deck_shared','{name} shared a deck'),{name:houseFeedNameHtml(item.actor)});
    const save=self?'':'<button type="button" class="btn hf-btn-sky hf-save" data-act="hfsave:'+id+'">'+svg('i-download','','')+'<span>'+esc(L('rivals.ui.save'))+'</span></button>';
    const note=!self&&missing.length?'<span class="hf-deck-note">'+esc(LF('rivals.ui.house_feed_deck_missing','You still need {cards}.',{cards:houseFeedListText(missing.map(card=>card.n))}))+'</span>':'';
    return open('hf-card hf-deck')+'<div class="hf-deck-head">'+(self?'':houseFeedFaceHtml(item.actor))+'<span class="hf-card-text">'+head+'</span>'+save+'</div>'
      +'<div class="hf-deck-cards">'+cards.map(card=>houseFeedThumbHtml(card.num,'2.3rem',!self&&missing.includes(card))).join('')+'</div>'+note+'</div>';
  }
  if(kind==='joined')return line('',self?esc(LF('rivals.ui.house_feed_joined_you','You joined the Clan')):houseFeedLine(LF('rivals.ui.house_feed_joined','{name} joined the Clan'),{name:houseFeedNameHtml(item.actor)}),self);
  if(kind==='left')return line('',houseFeedLine(LF('rivals.ui.house_feed_left','{name} left the Clan'),{name:houseFeedNameHtml(item.actor)}),self);
  if(kind==='removed'){
    const target=String(payload.target||'');
    return line('',self?houseFeedLine(LF('rivals.ui.house_feed_removed_by_you','You removed {name}'),{name:houseFeedNameHtml(target)})
      :houseFeedLine(LF('rivals.ui.house_feed_removed','{name} removed {other}'),{name:houseFeedNameHtml(item.actor),other:houseFeedNameHtml(target)}),self||houseFeedIsSelf(target));
  }
  if(kind==='role_change'){
    const target=String(payload.target||''),role=String(payload.role||'').toLowerCase(),up=payload.up===true,you=houseFeedIsSelf(target);
    const name={name:houseFeedNameHtml(target)};
    let html='';
    if(up&&role==='elder')html=you?esc(LF('rivals.ui.house_feed_role_elder_up_you','You are now an Elder')):houseFeedLine(LF('rivals.ui.house_feed_role_elder_up','{name} is now an Elder'),name);
    else if(up&&role==='coleader')html=you?esc(LF('rivals.ui.house_feed_role_coleader_up_you','You are now a Co-leader')):houseFeedLine(LF('rivals.ui.house_feed_role_coleader_up','{name} is now a Co-leader'),name);
    else if(!up&&role==='elder')html=you?esc(LF('rivals.ui.house_feed_role_elder_down_you','You are an Elder again')):houseFeedLine(LF('rivals.ui.house_feed_role_elder_down','{name} is an Elder again'),name);
    else if(!up&&role==='member')html=you?esc(LF('rivals.ui.house_feed_role_member_down_you','You are a Member again')):houseFeedLine(LF('rivals.ui.house_feed_role_member_down','{name} is a Member again'),name);
    return html?line('',html,self||you):'';
  }
  if(kind==='leadership'){
    const target=String(payload.target||''),reason=String(payload.reason||''),mine=self||houseFeedIsSelf(target);
    if(reason==='transfer'&&target!==item.actor)return line('i-crown',houseFeedIsSelf(target)?houseFeedLine(LF('rivals.ui.house_feed_leader_to_you','{name} handed leadership to you'),{name:houseFeedNameHtml(item.actor)})
      :self?houseFeedLine(LF('rivals.ui.house_feed_leader_by_you','You handed leadership to {name}'),{name:houseFeedNameHtml(target)})
      :houseFeedLine(LF('rivals.ui.house_feed_leader_transfer','{name} handed leadership to {other}'),{name:houseFeedNameHtml(item.actor),other:houseFeedNameHtml(target)}),mine);
    return line('i-crown',houseFeedIsSelf(target)?esc(LF('rivals.ui.house_feed_leader_you','You lead the Clan now'))
      :houseFeedLine(LF('rivals.ui.house_feed_leader_new','{name} leads the Clan now'),{name:houseFeedNameHtml(target)}),mine);
  }
  if(kind==='race_result'){
    const place=houseFeedPlaceWord(payload.place),from=Math.trunc(Number(payload.grade_from)),to=Math.trunc(Number(payload.grade_to));
    const division=houseFeedDivisionWord(to);
    const move=to>from?LF('rivals.ui.house_feed_race_up','Moved up to {division}',{division})
      :to<from?LF('rivals.ui.house_feed_race_down','Moved down to {division}',{division})
      :LF('rivals.ui.house_feed_race_stay','Stayed in {division}',{division});
    /* The place leads the title and the stars lead their count, 3rd place in the race and 135 stars, never after a
       colon (owner, 2026-11-02). */
    const title=place?LF('rivals.ui.house_feed_race_title','{place} in the race',{place}):LF('rivals.ui.house_feed_race_over','The race is over');
    return moment('i-pennant',esc(title+' · '+houseStarsText(payload.stars)),division?esc(move):'');
  }
  if(kind==='house_level')return moment('i-hstar',esc(LF('rivals.ui.house_feed_level_up','The Clan reached level {level}!',{level:fmt(Math.max(1,Number(payload.level)||1))})));
  if(kind==='first_star')return moment('i-hstar',self?esc(LF('rivals.ui.house_feed_first_star_you','You won your first star this week')):houseFeedLine(LF('rivals.ui.house_feed_first_star','{name} won a first star this week'),{name:houseFeedNameHtml(item.actor)}));
  if(kind==='borrow_win'){
    const card=houseFeedCardNameHtml(payload.card_id),lender=String(payload.lender||'');
    const html=self?houseFeedLine(LF('rivals.ui.house_feed_borrow_win_you','You won a stage with {card} borrowed from {name}'),{card,name:houseFeedNameHtml(lender)})
      :houseFeedIsSelf(lender)?houseFeedLine(LF('rivals.ui.house_feed_borrow_win_lender','{name} won a stage with your {card}'),{name:houseFeedNameHtml(item.actor),card})
      :houseFeedLine(LF('rivals.ui.house_feed_borrow_win','{name} won a stage with {card} borrowed from {other}'),{name:houseFeedNameHtml(item.actor),card,other:houseFeedNameHtml(lender)});
    return moment('i-borrow',html);
  }
  /* The moment is the callers own (B13: every caller gets it). The item reaches every member with the
     callers named (wire contract section 4), and it is drawn only for a reader who is one of them:
     anyone else, the player who came back included, would read a sentence that is not true of them. */
  if(kind==='called_back'){
    if(!(Array.isArray(payload.callers)?payload.callers:[]).some(caller=>houseFeedIsSelf(caller)))return '';
    return moment('i-callback',houseFeedLine(LF('rivals.ui.house_feed_brought_back','You brought {name} back!'),{name:houseFeedNameHtml(payload.returned)}));
  }
  if(kind==='pass_gift'){
    /* Credited the moment the buyer paid (B19): nothing to collect, so the moment names the gift and
       the buyer and asks for nothing. */
    const chips=(Array.isArray(payload.items)?payload.items:[]).map(entry=>{
      const amount=Math.max(0,Math.trunc(Number(entry?.amount)||0));
      if(!amount)return '';
      if(entry?.type==='coins')return '<span class="hf-gift-chip" role="img" aria-label="'+esc(LF('rivals.ui.house_feed_gift_coins','{count} coins',{count:fmt(amount)}))+'">'+curIcon('coin','')+'<span class="num" aria-hidden="true">+'+esc(fmt(amount))+'</span></span>';
      if(entry?.type==='gems')return '<span class="hf-gift-chip" role="img" aria-label="'+esc(LF('rivals.ui.house_feed_gift_gems','{count} gems',{count:fmt(amount)}))+'">'+curIcon('gem','')+'<span class="num" aria-hidden="true">+'+esc(fmt(amount))+'</span></span>';
      return '';
    }).join('');
    const title=self?houseFeedLine(LF('rivals.ui.house_feed_gift_you','You treated {house}'),{house:houseFeedHouseNameHtml()})
      :houseFeedLine(LF('rivals.ui.house_feed_gift','{name} treated {house}'),{name:houseFeedNameHtml(item.actor),house:houseFeedHouseNameHtml()});
    return moment('i-gift',title,esc(LF('rivals.ui.house_feed_gift_body','Diamond Pass gift for everyone')),chips?'<span class="hf-gift-chips">'+chips+'</span>':'');
  }
  if(kind==='friendly_offer')return houseFriendlyOfferHtml(item,open,payload,self);
  if(kind==='friendly_result')return houseFriendlyResultHtml(open,payload,item.actor);
  return '';
}
/* ---- Clan friendly battles (owner, 2026-11-22) ----
   A member posts a friendly in one mode to the Clan chat (friendly_offer) and any other member takes it with Play,
   for an hour. Taken, it is the Friends friendly of the two of them: a tap of Play starts it when the other one is on
   this chat, opens the board of a draft mode, and otherwise tells the other one to come back here and tap Play. The
   offer says where it stands as the server projects it (payload status, taker, waiting_on, expires_utc, request),
   and the result is a message of its own (friendly_result). Nothing here decides anything: every tap asks the
   server, and the offer is drawn again from its answer and from the pushes and reads after it. */
const HOUSE_FRIENDLY_TICK_MS=20000;
/* Where an offer stands. The server says so at every read and push; between them an hour can run out, so an offer
   still waiting at its end reads as ended here too, without asking. */
function houseFriendlyStatus(item){
  const payload=item?.payload&&typeof item.payload==='object'?item.payload:{};
  const status=String(payload.status||'open');
  if(status==='open'||status==='accepted'){
    const ends=houseFriendlyEnds(payload);
    if(Number.isFinite(ends)&&houseFeedNow()>=ends)return 'expired';
  }
  return status;
}
/* The instant the offer or its friendly runs out: epoch milliseconds, as every instant of the House wire is. */
function houseFriendlyEnds(payload){
  const raw=payload?.expires_utc;
  return typeof raw==='number'?raw:Number.NaN;
}
function houseFriendlyEndsText(payload){
  const ends=houseFriendlyEnds(payload);
  return Number.isFinite(ends)?LF('rivals.ui.ends_in_duration','Ends in {duration}',{duration:fmtDurTop(Math.max(0,ends-houseFeedNow()))}):'';
}
/* What a tick compares, so an offer is drawn again only when its words would change. */
function houseFriendlyClock(item){
  const status=houseFriendlyStatus(item);
  return status==='open'?status+'|'+houseFriendlyEndsText(item?.payload):status;
}
function houseFriendlyOfferHtml(item,open,payload,self){
  const id=houseFeedItemId(item),mode=String(payload.mode||'');
  if(!FRIENDLY_MODES.includes(mode)||(item.state&&item.state!=='published'))return '';
  const status=houseFriendlyStatus(item);
  if(status==='withdrawn')return '';
  const taker=String(payload.taker||''),mine=self||houseFeedIsSelf(taker),other=self?taker:String(item.actor||'');
  const text=!taker
    ?(self?esc(LF('rivals.ui.house_feed_friendly_yours','Your friendly match'))
      :houseFeedLine(LF('rivals.ui.house_feed_friendly_asks','{name} wants a friendly match'),{name:houseFeedNameHtml(item.actor)}))
    :mine?houseFeedLine(LF('rivals.ui.house_feed_friendly_versus_you','You vs {name}'),{name:houseFeedNameHtml(other)})
    :houseFeedLine(LF('rivals.ui.house_feed_friendly_versus','{name} vs {other}'),{name:houseFeedNameHtml(item.actor),other:houseFeedNameHtml(taker)});
  const play='<button type="button" class="btn btn-gold hf-give hf-friendly-play" data-act="hffplay:'+id+'"><span>'+esc(LF('rivals.ui.ch_play','PLAY'))+'</span></button>';
  const cancel='<button type="button" class="btn btn-ghost hf-give hf-friendly-cancel" data-act="hffcancel:'+id+'"><span>'+esc(LF('rivals.ui.cancel','Cancel'))+'</span></button>';
  const chip=word=>'<span class="hf-chip">'+esc(word)+'</span>';
  let sub=esc(friendlyModeLabel(mode)),action='';
  if(status==='open'){
    const ends=houseFriendlyEndsText(payload);
    if(ends)sub+=' · '+esc(ends);
    action=self?cancel:play;
  }else if(status==='accepted'){
    /* The seat whose tap answers the other's newer one has Play, and its words say what that tap does; the other
       seat has been told and may only call it off. */
    if(mine){
      const myTurn=houseFeedIsSelf(payload.waiting_on),name=nameIsolate(houseFeedNameOf(other));
      sub=esc(myTurn?LF('rivals.ui.ch_tap_to_start','Tap Play. It starts if {name} is here too.',{name}):LF('rivals.ui.ch_waiting','Waiting for {name}.',{name}));
      action=myTurn?play:cancel;
    }else action=chip(LF('rivals.ui.house_feed_friendly_taken','Taken'));
  }else if(status==='draft'||status==='live')action=mine?play:chip(LF('rivals.ui.house_feed_friendly_live','Playing now'));
  else if(status==='played')action=chip(LF('rivals.ui.house_feed_friendly_played','Played'));
  else if(status==='cancelled')action=chip(LF('rivals.ui.house_feed_friendly_cancelled','Cancelled'));
  else action=chip(LF('rivals.ui.house_feed_friendly_ended','Ended'));
  return open('hf-card hf-friendly',' data-hf-clock="'+esc(houseFriendlyClock(item))+'"')+friendlyModeMarkHtml(mode,'hf-friendly-art')
    +'<div class="hf-card-body"><span class="hf-card-text">'+text+'</span><span class="hf-friendly-sub">'+sub+'</span></div>'+action+'</div>';
}
/* The result, said from the side of the reader when they played it, and as a plain fact otherwise. The score is the
   Standing Ovations, the winner's first (and the reader's first in a draw they played), with an ASCII hyphen as the
   Friends page writes it. */
function houseFriendlyResultHtml(open,payload,actor){
  const mode=String(payload.mode||'');
  if(!FRIENDLY_MODES.includes(mode))return '';
  const sender=String(actor||''),taker=String(payload.taker||''),winner=String(payload.winner||'').toLowerCase();
  const senderScore=Math.max(0,Math.trunc(Number(payload.sender_ovations)||0)),takerScore=Math.max(0,Math.trunc(Number(payload.taker_ovations)||0));
  /* `won` names the side, also when the winner has deleted the account and `winner` is left out: that read as a draw
     (H2a audit, 2026-12-25). A server from before it says the winner alone. */
  const side=String(payload.won||''),senderWon=side?side==='sender':!!winner&&winner===sender.toLowerCase();
  const takerWon=side?side==='taker':!!winner&&!senderWon&&winner===taker.toLowerCase();
  const meSender=houseFeedIsSelf(sender),meTaker=houseFeedIsSelf(taker);
  let text,first,second;
  if(senderWon||takerWon){
    const won=senderWon?sender:taker,lost=senderWon?taker:sender;
    first=senderWon?senderScore:takerScore;second=senderWon?takerScore:senderScore;
    text=houseFeedIsSelf(won)?houseFeedLine(LF('rivals.ui.house_feed_friendly_won','You beat {name}'),{name:houseFeedNameHtml(lost)})
      :houseFeedIsSelf(lost)?houseFeedLine(LF('rivals.ui.house_feed_friendly_lost','{name} beat you'),{name:houseFeedNameHtml(won)})
      :houseFeedLine(LF('rivals.ui.house_feed_friendly_beat','{name} beat {other}'),{name:houseFeedNameHtml(won),other:houseFeedNameHtml(lost)});
  }else{
    first=meTaker?takerScore:senderScore;second=meTaker?senderScore:takerScore;
    text=meSender||meTaker?houseFeedLine(LF('rivals.ui.house_feed_friendly_drew','You drew with {name}'),{name:houseFeedNameHtml(meSender?taker:sender)})
      :houseFeedLine(LF('rivals.ui.house_feed_friendly_tied','{name} and {other} drew'),{name:houseFeedNameHtml(sender),other:houseFeedNameHtml(taker)});
  }
  const mineWon=(senderWon&&meSender)||(takerWon&&meTaker);
  return open('hf-card hf-friendly hf-friendly-result'+(mineWon?' hf-friendly-won':''))+friendlyModeMarkHtml(mode,'hf-friendly-art')
    +'<div class="hf-card-body"><span class="hf-card-text">'+text+'</span><span class="hf-friendly-sub">'+esc(friendlyModeLabel(mode))+'</span></div>'
    +'<span class="hf-friendly-score num" dir="ltr">'+esc(fmt(first)+'-'+fmt(second))+'</span></div>';
}
/* A message on its way: the text as typed until the server answers with the text it stored. */
function houseFeedPendingHtml(entry){
  const failed=entry.state==='failed';
  return '<div class="hf-item hf-chat hf-mine hf-pending'+(failed?' hf-failed':'')+'" role="listitem" data-hf-pending="'+esc(entry.cmid)+'">'
    +'<div class="hf-bubble hf-bubble-mine"><bdi dir="auto">'+esc(entry.text)+'</bdi></div>'
    +(failed?'<button type="button" class="hf-status hf-resend" data-act="hfresend:'+esc(entry.cmid)+'">'+svg('i-redo','','')+'<span>'+esc(LF('rivals.ui.house_feed_not_sent','Not sent. Tap to try again.'))+'</span></button>'
      :'<span class="hf-status">'+esc(LF('rivals.ui.house_feed_sending','Sending'))+'</span>')+'</div>';
}

/* ---- the chat state the dock draws (B15, B16, B17, C11) ----
   The latest read answers may_read, may_send and send_reason; the boot payload answers the reason a
   player may not READ (read_reason), which the read does not repeat. Both say whether an age shared by Google Play
   would open it (age_share), and the latest one counts. Unknown age reads as under 18 and
   is told apart only by the age dialog still being due. */
function houseFeedChat(){
  const boot=Runtime.house?.chat&&typeof Runtime.house.chat==='object'?Runtime.house.chat:{};
  const read=houseFeedState().chat;
  const chat={...boot,...(read&&typeof read==='object'?read:{})};
  const sendReason=String(chat.send_reason||(chat.may_send===true?'ok':'off'));
  let readReason='ok';
  if(chat.may_read!==true)readReason=['age','off','country'].includes(sendReason)?sendReason:(['age','off','country'].includes(String(boot.read_reason||''))?String(boot.read_reason):'off');
  const max=Math.trunc(Number(chat.max_graphemes));
  return{mayRead:chat.may_read===true,readReason,maySend:chat.may_read===true&&chat.may_send===true,sendReason:chat.may_send===true?'ok':sendReason,
    maxGraphemes:max>0?max:HOUSE_CHAT_MAX_GRAPHEMES,restrictedUntil:Number(chat.restricted_until_utc)||0,ageShare:readReason==='country'&&(read&&typeof read==='object'?read:boot).age_share===true&&!!houseAgeHost(),ageUnknown:Runtime.house?.age?.dialog_due===true};
}
/* The one row a player without chat reads, in plain words, in place of the composer. */
function houseFeedNoteText(chat){
  if(!chat.mayRead){
    if(chat.ageShare)return LF('rivals.ui.house_chat_note_store_age','Share your age from Google Play to chat with your Clan');
    if(chat.readReason==='country')return LF('rivals.ui.house_chat_note_country','Chat is not available in your country');
    if(chat.readReason==='off')return LF('rivals.ui.house_chat_note_off','Chat is off right now');
    if(chat.ageUnknown)return LF('rivals.ui.house_chat_note_age_unknown','Chat opens once you tell us your age');
    return LF('rivals.ui.house_chat_note_age','Chat is for players 18 and over');
  }
  if(chat.sendReason==='guest')return LF('rivals.ui.house_chat_note_guest','Link an account to chat with your Clan');
  if(chat.sendReason==='muted')return LF('rivals.ui.house_chat_note_muted','You are muted in this Clan for up to {hours} hours',{hours:fmt(HOUSE_MUTE_HOURS)});
  if(chat.sendReason==='off')return LF('rivals.ui.house_chat_note_off','Chat is off right now');
  return LF('rivals.ui.house_chat_note_paused','You cannot send messages right now');
}
function houseFeedHelpButtonHtml(){
  return '<button type="button" class="hf-tool hf-help" data-act="hfhelp" aria-label="'+esc(LF('rivals.ui.house_feed_help','Ask for cards or share a deck'))+'">'+svg('i-plus','','')+'</button>';
}
/* The restriction a player lives under (B16), worded from the reason code the standing answers. */
function houseFeedRestrictionText(standing){
  const reason=String(standing?.reason||'');
  if(reason==='hours_24')return LF('rivals.ui.house_chat_restricted_hours','Your chat is paused for {hours} hours for breaking the community rules.',{hours:fmt(24)});
  if(reason==='days_7')return LF('rivals.ui.house_chat_restricted_days','Your chat is paused for {days} days for breaking the community rules.',{days:fmt(7)});
  if(reason==='child_safety')return LF('rivals.ui.house_chat_restricted_child_safety','Your chat is off after a child safety violation. A person will review it.');
  if(reason==='review')return LF('rivals.ui.house_chat_restricted_review','Your chat is off until a person reviews your account.');
  return LF('rivals.ui.house_chat_restricted','Your chat is paused for breaking the community rules.');
}
/* When the pause ends: the standing says so once it is read, and names no end for one that waits for a person. */
function houseFeedRestrictedUntil(chat){const standing=hfView.standing;return Number(standing?.restricted===true?standing.until_utc:chat.restrictedUntil)||0;}
function houseFeedRestrictionHtml(chat){
  const standing=hfView.standing,until=houseFeedRestrictedUntil(chat),appeal=standing?.appeal||{};
  const action=appeal.open===true
    ?'<span class="hf-restrict-sent">'+svg('i-check','','')+'<span>'+esc(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'))+'</span></span>'
    :'<button type="button" class="btn btn-ghost hf-appeal" data-act="hfappeal"><span>'+esc(LF('rivals.ui.house_chat_appeal','Appeal'))+'</span></button>';
  return '<div class="hf-restrict" role="note"><div class="hf-restrict-text">'+svg('i-warn','hf-restrict-icon','')+'<span>'+esc(houseFeedRestrictionText(standing))
    +(until?' '+esc(LF('rivals.ui.house_chat_restricted_until','Until {time}.',{time:houseFeedTimeText(until)})):'')+'</span></div>'
    +'<div class="hf-restrict-actions">'+action+'<button type="button" class="hf-link" data-act="hfrules">'+esc(LF('rivals.ui.house_chat_rules','Community rules'))+'</button></div></div>';
}
/* The dock under the stream: the composer for a player who may send, and otherwise one row that says
   why not, with the way out where there is one (an account to link, an age to share, an appeal to send). The Help
   button rides in every state: asking for cards and sharing decks need no chat (B11, B12). */
function houseFeedSlowHtml(){return '<div class="hf-slow">'+svg('i-clock','','')+'<span>'+esc(LF('rivals.ui.house_chat_slow_on','Slow mode is on'))+'</span></div>';}
function houseFeedDockHtml(){
  const chat=houseFeedChat(),help=houseFeedHelpButtonHtml();
  const open=kind=>'<div class="hf-dock" data-hf-dock="'+kind+'" data-hf-chat="'+esc(JSON.stringify(chat))+'">';
  if(chat.maySend){
    const house=String(Runtime.house?.name||'');
    const label=LF('rivals.ui.house_chat_placeholder','Message',{house});
    return open('compose')
      +(houseFeedState().slowMode===true?houseFeedSlowHtml():'')
      +'<div class="hf-compose">'
      +'<button type="button" class="hf-tool hf-emoji-toggle" data-act="hfemoji" aria-pressed="false" aria-label="'+esc(LF('rivals.ui.house_chat_emoji','Show emoji'))+'">'+svg('i-emoji','hf-when-closed','')+svg('i-keyboard','hf-when-open','')+'</button>'
      +'<span class="hf-field"><input class="hf-input" type="text" dir="auto" enterkeyhint="send" maxlength="'+HOUSE_CHAT_INPUT_UNITS+'" autocomplete="off" autocapitalize="sentences" spellcheck="true" aria-label="'+esc(label+' · '+houseIsolate(house))+'" placeholder="'+esc(label)+'" aria-describedby="hf-counter">'
      +'<span class="hf-counter num" id="hf-counter" hidden></span></span>'
      +help
      +'<button type="button" class="btn btn-gold hf-send" data-act="hfsend" aria-label="'+esc(LF('rivals.ui.house_chat_send','Send'))+'">'+svg('i-send','hf-send-icon','')+'<span class="hf-send-wait num" hidden></span></button>'
      +'</div></div>';
  }
  /* "No Clan" is an answer from before the join: nothing is said until the Feed's own read says what holds here. */
  if(chat.mayRead&&chat.sendReason==='no_house')return open('wait')+'<div class="hf-compose"><span class="hf-field"></span>'+help+'</div></div>';
  if(chat.mayRead&&chat.sendReason==='restricted')return open('restricted')+'<div class="hf-compose">'+houseFeedRestrictionHtml(chat)+help+'</div></div>';
  const guest=chat.mayRead&&chat.sendReason==='guest';
  const way=guest?['acctsheet',LF('rivals.ui.house_chat_link_account','Link account')]:chat.ageShare?['hfshareage',LF('rivals.ui.house_chat_share_age','Share age')]:null;
  return open('note')+'<div class="hf-compose">'
    +'<div class="hf-note" role="note">'+svg('i-chat-off','','')+'<span>'+esc(houseFeedNoteText(chat))+'</span></div>'
    +help
    /* Last, so that on a narrow phone it is the button that takes the second row, full width, and never the key alone. */
    +(way?'<button type="button" class="btn btn-ghost hf-note-action" data-act="'+way[0]+'"><span>'+esc(way[1])+'</span></button>':'')
    +'</div></div>';
}
const HOUSE_EMOJI_TABS=Object.freeze(['recent','smileys','animals','food','activities','objects','symbols','flags']);
const HOUSE_EMOJI_RECENT_KEY='rivals.house.emoji.recent.v1';
const HOUSE_EMOJI_RECENT_MAX=32;
function houseEmojiTabLabel(tab){
  if(tab==='recent')return LF('rivals.ui.house_chat_emoji_recent','Recent');
  if(tab==='smileys')return LF('rivals.ui.house_chat_emoji_smileys','Smileys and people');
  if(tab==='animals')return LF('rivals.ui.house_chat_emoji_animals','Animals and nature');
  if(tab==='food')return LF('rivals.ui.house_chat_emoji_food','Food and drink');
  if(tab==='activities')return LF('rivals.ui.house_chat_emoji_activities','Activities');
  if(tab==='objects')return LF('rivals.ui.house_chat_emoji_objects','Objects');
  if(tab==='symbols')return LF('rivals.ui.house_chat_emoji_symbols','Symbols');
  return LF('rivals.ui.house_chat_emoji_flags','Flags');
}
function houseEmojiTabIcon(tab){
  if(tab==='recent')return 'i-emo-recent';
  if(tab==='smileys')return 'i-emo-smile';
  if(tab==='animals')return 'i-emo-animals';
  if(tab==='food')return 'i-emo-food';
  if(tab==='activities')return 'i-emo-activity';
  if(tab==='objects')return 'i-emo-objects';
  if(tab==='symbols')return 'i-emo-symbols';
  return 'i-emo-flags';
}
/* The player own recents, newest first, kept on this device only and read back only as emoji the
   panel itself draws. Storage may be refused, full or cleared, and then there are simply no recents. */
function houseEmojiRecents(){
  try{const raw=JSON.parse(localStorage.getItem(HOUSE_EMOJI_RECENT_KEY)||'[]');return Array.isArray(raw)?raw.filter(value=>typeof value==='string'&&HOUSE_EMOJI_KNOWN.has(value)).slice(0,HOUSE_EMOJI_RECENT_MAX):[];}catch(_){return [];}
}
function houseEmojiRemember(emoji){
  if(!HOUSE_EMOJI_KNOWN.has(emoji))return;
  const next=[emoji,...houseEmojiRecents().filter(value=>value!==emoji)].slice(0,HOUSE_EMOJI_RECENT_MAX);
  try{localStorage.setItem(HOUSE_EMOJI_RECENT_KEY,JSON.stringify(next));}catch(_){}
}
function houseEmojiGridHtml(tab){
  const list=tab==='recent'?houseEmojiRecents():(HOUSE_EMOJI_SETS[tab]||[]);
  if(!list.length)return '<div class="hf-emoji-empty">'+esc(LF('rivals.ui.house_chat_emoji_recent_empty','The emoji you use show up here.'))+'</div>';
  return list.map(emoji=>'<button type="button" class="hf-emo" data-hf-emoji="'+esc(emoji)+'">'+esc(emoji)+'</button>').join('');
}
function houseEmojiPanelHtml(){
  const tab=HOUSE_EMOJI_TABS.includes(hfView.panelTab)?hfView.panelTab:'smileys';
  return '<div class="hf-emoji-tabs" role="tablist" aria-label="'+esc(LF('rivals.ui.house_chat_emoji','Show emoji'))+'">'
    +HOUSE_EMOJI_TABS.map(name=>'<button type="button" role="tab" class="hf-emoji-tab" data-hf-emotab="'+name+'" aria-selected="'+(name===tab?'true':'false')+'" aria-label="'+esc(houseEmojiTabLabel(name))+'">'+svg(houseEmojiTabIcon(name),'','')+'</button>').join('')
    +'</div><div class="hf-emoji-grid" role="tabpanel" aria-label="'+esc(houseEmojiTabLabel(tab))+'">'+houseEmojiGridHtml(tab)+'</div>';
}

/* ---- the view ---- */
/* The empty shelf of a quiet Feed, the painting at 8rem where it stood at 2.6rem (art audit
   2026-10-10). The stream of a 320x568 phone is about 220 px tall and the shelf, its title and two
   lines of body take about 185 of them, so it is the size of the House state pictures and not the
   8.5rem of a whole screen. With the keyboard up the stream is a strip, and the stylesheet gives it
   to the two lines of words (#app.hf-composing). */
const HOUSE_FEED_EMPTY_ART_REM=8;
function houseFeedViewHtml(navScope){
  const house=String(Runtime.house?.name||'');
  return '<div class="hf" data-house-view="feed" data-hf-state="loading">'
    +'<div class="hf-stream"><div class="hf-scroll" data-hf-scroll>'
    +'<div class="hf-top" hidden><button type="button" class="btn btn-ghost hf-earlier" data-act="hfmore"><span>'+esc(LF('rivals.ui.house_feed_earlier','Show earlier'))+'</span></button></div>'
    +'<div class="hf-list" role="list" aria-label="'+esc(LF('rivals.ui.house_feed_label','{house} feed',{house}))+'"></div>'
    +'<div class="hf-skeleton rr-skel-in" aria-hidden="true">'+skHouseFeed()+'</div>'
    +'<div class="hf-empty" hidden>'+stateArtHtml('state-generic-empty',svg('i-chat','hf-empty-icon',''),HOUSE_FEED_EMPTY_ART_REM)+'<span class="hf-empty-title">'+esc(LF('rivals.ui.house_feed_empty_title','Your Clan feed is quiet'))+'</span><span class="hf-empty-body">'+esc(LF('rivals.ui.house_feed_empty_body','Ask for a card or share a deck to get it going.'))+'</span></div>'
    +'<div class="hf-failed-read" hidden><span>'+esc(LF('rivals.ui.house_feed_load_failed','The feed did not load.'))+'</span><button type="button" class="btn btn-ghost" data-act="hfretry"><span>'+esc(L('rivals.ui.try_again'))+'</span></button></div>'
    +'</div>'
    +'<button type="button" class="hf-jump" data-act="hfjump" hidden aria-label="'+esc(LF('rivals.ui.house_feed_jump','Jump to the newest'))+'">'+svg('i-down','','')+'<span>'+esc(LF('rivals.ui.house_feed_new','New'))+'</span></button>'
    +'</div>'
    +houseFeedDockHtml()
    +'<div class="hf-emoji" data-noswipe role="group" aria-label="'+esc(LF('rivals.ui.house_chat_emoji','Show emoji'))+'" hidden></div>'
    +'<span class="hf-sr" aria-live="polite" role="status"></span>'
    +'</div>';
}
function houseFeedEl(selector){const root=hfView.root;return root&&root.isConnected?root.querySelector(selector):null;}
function houseFeedScroller(){return houseFeedEl('.hf-scroll');}
function houseFeedList(){return houseFeedEl('.hf-list');}
function houseFeedAtBottom(){const s=houseFeedScroller();return !s||s.scrollHeight-s.scrollTop-s.clientHeight<=HOUSE_FEED_NEAR_BOTTOM_PX;}
function houseFeedScrollToBottom(){const s=houseFeedScroller();if(s)s.scrollTop=s.scrollHeight;const jump=houseFeedEl('.hf-jump');if(jump)jump.hidden=true;houseFeedNotePlace();}
function houseFeedNodeFromHtml(html){const template=document.createElement('template');template.innerHTML=String(html||'').trim();return template.content.firstElementChild;}
/* A row remembers what it was drawn from (_rrHfDrawn), which is how the stream drawn again tells a row that
   changed from one that did not (houseFeedReconcile): its markup with every picture as still on its way
   (MetaArt.waiting), because a picture that arrives after the row is drawn is put into it where it stands. */
function houseFeedItemMark(item){return MetaArt.waiting(()=>houseFeedItemHtml(item));}
function houseFeedPendingMark(entry){return MetaArt.waiting(()=>houseFeedPendingHtml(entry));}
/* The outcome of a send, said once, to assistive technology only (D11): the stream itself is not a
   live region, so a busy House never talks over the player. */
function houseFeedAnnounce(text){const sr=houseFeedEl('.hf-sr');if(!sr)return;sr.textContent='';window.setTimeout(()=>{if(sr.isConnected)sr.textContent=String(text||'');},30);}
function houseFeedSetState(state){if(hfView.root)hfView.root.setAttribute('data-hf-state',state);}
/* Everything under the stream that depends on the data: Show earlier, the empty state, a failed read. */
function houseFeedSyncChrome(){
  const feed=houseFeedState(),count=feed.items.size+hfView.pending.size;
  const top=houseFeedEl('.hf-top'),empty=houseFeedEl('.hf-empty'),failed=houseFeedEl('.hf-failed-read'),skeleton=houseFeedEl('.hf-skeleton');
  const loaded=feed.readAt>0;
  if(top)top.hidden=!(loaded&&feed.hasMore&&feed.items.size<HOUSE_FEED_WINDOW);
  if(skeleton)skeleton.hidden=loaded||count>0||hfView.readFailed;
  if(empty)empty.hidden=!(loaded&&count===0);
  if(failed)failed.hidden=!hfView.readFailed;
  houseFeedSetState(count>0?'ready':(loaded?'empty':(hfView.readFailed?'failed':'loading')));
}
/* The whole stream from the data, used once per entry and after a read that reset the window.
   Nothing here animates: only an item that arrives while the player watches does (D4). */
function houseFeedRenderAll(){
  const list=houseFeedList();
  if(!list)return false;
  const items=houseFeedSortedItems();
  const rows=[...items.map(item=>({key:'i'+houseFeedItemId(item),html:houseFeedItemHtml(item),mark:houseFeedItemMark(item)})),
    ...[...hfView.pending.values()].map(entry=>({key:'p'+entry.cmid,html:houseFeedPendingHtml(entry),mark:houseFeedPendingMark(entry)}))].filter(row=>row.html);
  /* A list that already shows the stream is matched row by row (houseFeedReconcile): only what changed is drawn. */
  let drawn=houseFeedReconcile(list,rows);
  if(!drawn){
    /* The list is empty in the frame the tab commits and is filled here, on entering, a moment later in
       the same task. What it shows was on the frame it replaced, so the faces and the cards of the
       stream come over from there (paintKeepingArt). */
    paintKeepingArt(list,rows.map(row=>row.html).join(''),'.hf-list');
    const marks=new Map(rows.map(row=>[row.key,row.mark]));
    for(const child of list.children)child._rrHfDrawn=marks.get(houseFeedRowKey(child));
    drawn=[list];
  }
  for(const item of items)hfView.seen.add(item.id);
  /* Drawn whole, so it only records what each request bar shows; a later patch grows a bar from it. */
  for(const node of drawn){motionArrive(node,{record:true});wireActionAccessibility(node);hydrateArt(node);}
  houseFeedGivingHold(list);
  houseFeedSyncChrome();
  return true;
}
/* The key a row of the stream is drawn under: an item by its id, a message still sending by its own id. */
function houseFeedRowKey(node){
  const pending=node?.getAttribute?.('data-hf-pending');
  if(pending)return 'p'+pending;
  const id=node?.getAttribute?.('data-hf-id');
  return id?'i'+id:'';
}
/* A row drawn again keeps the pictures the old one showed, the image elements themselves: a new one is empty until its
   file is decoded, so a gift made the card on its row blink (E1 audit, 2026-12-25). */
function houseFeedKeepArt(old,node){
  const pairs=[];
  try{artPairs(artShownIn(old),node,pairs,new Set());}catch(_e){pairs.length=0;}
  for(const [picture,kept] of pairs)picture.replaceWith(artSettle(kept));
}
/* The stream drawn again over the rows it already shows (owner, 2026-10-17: on every return to the app the
   House feed drew its whole list again, twenty rows and their pictures, for a feed that had not changed). The
   way back from the background reaches the Feed as a Leave and an Enter on the same list, and an Enter draws
   the stream whole; so does a read that starts it again. Each row is matched to its node by its key, and a
   node whose markup is the markup it was drawn from stays where it is, with its pictures and its place: a
   feed that did not change changes nothing on the glass. A row that changed is a new node in its place,
   keeping the pictures the old one showed; a new row goes where its id puts it, a row that is gone goes,
   and a row out of order is moved. Answers the nodes it drew, or null for a list holding no row yet, which
   is drawn whole. */
function houseFeedReconcile(list,rows){
  const held=new Map();
  for(const child of list.children){const key=houseFeedRowKey(child);if(key&&!held.has(key))held.set(key,child);}
  if(!held.size)return null;
  const drawn=[];
  /* Everything before the cursor is a row in its place; whatever is left from it on at the end is gone. */
  let cursor=list.firstElementChild;
  for(const row of rows){
    const old=held.get(row.key)||null;
    held.delete(row.key);
    if(old&&old._rrHfDrawn===row.mark){
      if(old===cursor)cursor=cursor.nextElementSibling;
      else list.insertBefore(old,cursor);
      continue;
    }
    const node=houseFeedNodeFromHtml(row.html);
    if(!node)continue;
    node._rrHfDrawn=row.mark;
    if(old)houseFeedKeepArt(old,node);
    if(old&&old===cursor){old.replaceWith(node);cursor=node.nextElementSibling;}
    else{old?.remove();list.insertBefore(node,cursor);}
    drawn.push(node);
  }
  while(cursor){const next=cursor.nextElementSibling;cursor.remove();cursor=next;}
  return drawn;
}
/* Where an item goes: after every item with a smaller id and before the messages still sending,
   because ids from concurrent writes can arrive out of order (C11). */
function houseFeedPlace(list,node,id){
  const after=[...list.children].find(child=>child.hasAttribute('data-hf-pending')||houseWireId(child.getAttribute('data-hf-id'))>id);
  list.insertBefore(node,after||null);
}
/* The ids that changed, patched in place: a new node for each, put where its id belongs, with the
   arrival animation for an item seen for the first time. No route is rendered again (D4). */
function houseFeedPatch(ids,options){
  const list=houseFeedList();
  if(!list)return false;
  const feed=houseFeedState(),stick=houseFeedAtBottom(),arrive=options?.arrive===true;
  let appended=false;
  for(const id of ids){
    const old=list.querySelector('[data-hf-id="'+id+'"]');
    const item=feed.items.get(id);
    const html=item?houseFeedItemHtml(item):'';
    if(!html){old?.remove();continue;}
    const node=houseFeedNodeFromHtml(html);
    if(!node)continue;
    node._rrHfDrawn=houseFeedItemMark(item);
    const first=!hfView.seen.has(id);
    hfView.seen.add(id);
    if(first&&arrive)node.classList.add('hf-arrive');
    if(old){houseFeedKeepArt(old,node);old.replaceWith(node);}
    else{houseFeedPlace(list,node,id);appended=true;}
    /* A request the House gave to while the player watched grows its bar from what it showed. */
    motionArrive(node,{record:!old});
    wireActionAccessibility(node);hydrateArt(node);
  }
  houseFeedGivingHold(list);
  houseFeedSyncChrome();
  if(appended){if(stick||options?.stick)houseFeedScrollToBottom();else if(arrive){const jump=houseFeedEl('.hf-jump');if(jump)jump.hidden=false;}}
  /* The stream is another height now, and the place of a player reading further up is a share of it. */
  if(!stick)houseFeedSteadyPlace();
  return true;
}
function houseFeedDrop(ids){
  const list=houseFeedList();
  for(const id of ids){list?.querySelector('[data-hf-id="'+id+'"]')?.remove();hfView.seen.delete(id);}
  houseFeedSyncChrome();
}
/* A push that lands while a dialog is open waits for the dialog: the data is kept at once, and the
   stream is patched the first moment the player is free, never under a panel they are reading. */
function houseFeedPatchWhenFree(ids){
  for(const id of ids)hfView.patchQueued.add(id);
  if(!ov.firstElementChild){const queued=[...hfView.patchQueued];hfView.patchQueued.clear();return houseFeedPatch(queued,{arrive:true});}
  App.presentWhenFree('house-feed-patch',()=>{const queued=[...hfView.patchQueued];hfView.patchQueued.clear();if(hfView.entered)houseFeedPatch(queued,{arrive:true});});
  return false;
}
function houseFeedRenderPending(cmid,options){
  const list=houseFeedList(),entry=hfView.pending.get(cmid);
  if(!list)return false;
  const old=list.querySelector('[data-hf-pending="'+CSS.escape(cmid)+'"]'),stick=houseFeedAtBottom();
  if(!entry){old?.remove();houseFeedSyncChrome();return true;}
  const node=houseFeedNodeFromHtml(houseFeedPendingHtml(entry));
  if(!node)return false;
  node._rrHfDrawn=houseFeedPendingMark(entry);
  if(options?.arrive)node.classList.add('hf-arrive');
  if(old)old.replaceWith(node);else list.appendChild(node);
  wireActionAccessibility(node);
  houseFeedSyncChrome();
  /* A message that failed grows its "Not sent" line, which stood behind the composer (F1a, 2026-12-25). A player who
     read further up stays there. */
  if(!old||stick)houseFeedScrollToBottom();
  return true;
}
/* Slow mode switched while the player may write: its line comes or goes over the composer, which stays as it is with
   the field, the keyboard and what is being typed (H1 audit, 2026-12-23). A wait slow mode asked for ends with it.
   Answers false for a dock with no composer, which is drawn again instead. */
function houseFeedSlowSync(){
  const dock=houseFeedEl('.hf-dock[data-hf-dock="compose"]'),on=houseFeedState().slowMode===true;
  if(!on&&hfView.waitSlow){hfView.waitSlow=false;hfView.waitUntil=0;houseChatSyncComposer();}
  if(!dock)return false;
  const line=dock.querySelector('.hf-slow');
  if(on&&!line)dock.insertAdjacentHTML('afterbegin',houseFeedSlowHtml());
  else if(!on&&line)line.remove();
  houseFeedKeepPlace();
  return true;
}
function houseFeedRenderDock(){
  const dock=houseFeedEl('.hf-dock');
  if(!dock)return false;
  const input=dock.querySelector('.hf-input');
  if(input){hfView.draft=input.value;hfView.selStart=input.selectionStart??hfView.draft.length;hfView.selEnd=input.selectionEnd??hfView.selStart;}
  const typing=!!input&&document.activeElement===input;
  const node=houseFeedNodeFromHtml(houseFeedDockHtml());
  if(!node)return false;
  dock.replaceWith(node);
  wireActionAccessibility(node);
  const fresh=node.querySelector('.hf-input');
  if(fresh){
    fresh.value=hfView.draft||'';houseChatSyncComposer();
    /* The field the player was typing in left the page with the old dock, and its keyboard with it,
       and a browser need not say so with a focusout. That is the field losing focus: the typing
       layout ends as it does for a tap outside, and the draft waits in the fresh field. */
    if(typing&&!hfView.panel&&!houseFeedInputFocused())houseFeedSetComposing(false);
  }
  else{houseEmojiPanelClose(false);houseFeedSetComposing(false);}
  return true;
}

/* ---- the lifecycle (D4) ---- */
function houseFeedListen(target,type,listener,options){
  if(!target?.addEventListener)return;
  target.addEventListener(type,listener,options);
  hfView.listeners.push([target,type,listener,options]);
}
function houseFeedUnbind(){
  for(const [target,type,listener,options] of hfView.listeners.splice(0))try{target.removeEventListener(type,listener,options);}catch(_){}
  try{hfView.placeWatch?.disconnect?.();}catch(_){}
  hfView.placeWatch=null;hfView.place=null;
  houseFeedKeyboardHandoverEnd();
  if(hfView.hubRetry){clearTimeout(hfView.hubRetry);hfView.hubRetry=null;}
  if(hfView.readRetry){clearTimeout(hfView.readRetry);hfView.readRetry=null;}
  if(hfView.waitTimer){clearInterval(hfView.waitTimer);hfView.waitTimer=null;}
  if(hfView.friendlyTimer){clearInterval(hfView.friendlyTimer);hfView.friendlyTimer=null;}
  hfView.abort?.abort?.();hfView.abort=null;
}
/* Whether the entry a continuation began under is still the one on screen. */
function houseFeedEntryCurrent(token){return hfView.entered&&hfView.token===token&&!!hfView.root&&hfView.root.isConnected;}
/* ---- the seen mark (D-201, owner 2026-11-14) ----
   The Chat tab counts the Feed items this player has not seen (feed_unseen, wire contract section 2).
   The Feed on screen is seen: once a read lands, and again when it is left, the newest item it holds is
   posted (POST houses/feed/seen), and the count the tab and the House dot show is taken down here at
   once (houseFeedUnseenTake), so the next read of the counts names only what came after. The server
   never moves the mark back and marks at most the newest item of the House, so a mark is only ever sent
   for an item newer than the last one sent from this device, per account and House; one that fails is
   carried by the next read or leave. A Feed entered behind a hidden page has shown nothing, so marks nothing. */
const hfSeenMark={key:'',sent:0};
function houseFeedMarkSeen(){
  if(Runtime.housesEnabled!==true||!hfView.entered||hfView.hidden)return false;
  houseFeedUnseenTake();
  const feed=houseFeedState(),code=String(feed.houseCode||''),newest=Math.trunc(Number(feed.through)||0);
  if(!code||!(newest>0))return false;
  const key=String(commercePlayerId()||'')+'|'+code;
  if(hfSeenMark.key===key&&hfSeenMark.sent>=newest)return false;
  hfSeenMark.key=key;hfSeenMark.sent=newest;
  void RivalsAPI.markHouseFeedSeen(newest).catch(()=>{if(hfSeenMark.key===key&&hfSeenMark.sent===newest)hfSeenMark.sent=0;});
  return true;
}
/* Whether the Feed is on screen now, which keeps its count down (houseFeedUnseenCount). */
function houseFeedWatched(){return hfView.entered===true&&hfView.hidden!==true;}
function houseFeedViewEnter(node,navScope){
  if(Runtime.housesEnabled!==true)return false;
  const root=node?.matches?.('.hf')?node:node?.querySelector?.('.hf');
  if(!root||!root.isConnected)return false;
  const code=houseFeedHouseCode();
  if(!code)return false;
  if(hfView.entered&&hfView.root===root&&hfView.code===code)return true;
  /* A re-rendered view of the same House keeps its hub registration: only the DOM moved. That is an
     Enter over an entered view, or an Enter within the moment a Leave keeps the registration. */
  const keepHub=hfView.code===code&&hfView.hubConnection===Runtime.paymentHub&&((hfView.entered&&hfView.hub==='open')||hfView.hub==='leaving');
  const wasLeaving=hfView.hub==='leaving';
  houseFeedHubKeep();
  if(wasLeaving)hfView.hub=keepHub?'open':'leaving';
  if(hfView.hub==='leaving')houseFeedHubRelease();
  if(hfView.entered){houseFeedUnbind();houseFeedSetComposing(false);}
  hfView.token+=1;
  const token=hfView.token;
  hfView.root=root;hfView.scope=navScope||null;hfView.entered=true;hfView.code=code;
  hfView.seen=new Set();hfView.readFailed=false;hfView.panel=false;hfView.patchQueued.clear();hfView.want=null;
  /* The tab answers a House hint by drawing the House again, so an Enter is where roles that may have
     changed are asked for again (when a sheet needs them); a standing is read again below. */
  hfView.roles=null;hfView.muted=null;hfView.rolesAt=0;
  if(!keepHub){hfView.hub='closed';hfView.hubConnection=null;}
  /* What was being sent, and the draft, belong to the House and the account they were written in. */
  houseChatPendingPrune();
  hfView.draftPlace=houseChatPlace();
  hfView.abort=new AbortController();
  /* The scope of the route owns the view: disposing it (any navigation away) is a Leave. */
  if(navScope&&typeof navScope.abortController==='function'){
    const watch=navScope.abortController();
    watch.signal.addEventListener('abort',()=>{if(hfView.token===token)houseFeedViewLeave();},{once:true});
  }
  houseFeedState();
  houseFeedRenderAll();
  /* The newest line, on every entry -- but a page back from the background on the stream the player left is not an
     entry: one who was reading older messages reads on where they were (H1 audit, 2026-12-23). */
  if(hfView.leftReading===root)houseFeedNotePlace();
  else houseFeedScrollToBottom();
  hfView.leftReading=null;
  houseFeedBindView(root,token);
  hfView.friendlyTimer=window.setInterval(houseFriendlyTick,HOUSE_FRIENDLY_TICK_MS);
  const input=root.querySelector('.hf-input');
  if(input){input.value=hfView.draft||'';houseChatSyncComposer();}
  houseChatWaitResume();
  if(document.visibilityState==='hidden'){
    hfView.hidden=true;
    /* Entered behind a hidden page: a registration it kept is not wanted until the page is back. */
    if(hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;void houseFeedHubClose();}
    return true;
  }
  hfView.hidden=false;
  /* Back in the app with the keyboard still up: nothing moved, so nothing would say it stands over the composer. A
     keyboard seen before the page left is not one seen now, so one still on its way back is never read as put away. */
  if(houseFeedInputFocused()){hfView.kbUp=false;houseFeedKeyboardSync();}
  /* On screen, the Feed is seen: its count on the Chat tab and in the House dot goes now (D-201). */
  houseFeedUnseenTake();
  /* A tab drawn again over a kept registration has only to read, which is where a hint shows; every other Enter,
     the way back from the background included, opens the hub first. */
  void (keepHub?houseFeedRead(token):houseFeedSync(token));
  if(houseFeedChat().sendReason==='restricted')void houseFeedLoadStanding(token);
  return true;
}
function houseFeedViewLeave(){
  if(!hfView.entered)return false;
  const input=hfView.root?.querySelector?.('.hf-input');
  if(input)hfView.draft=input.value;
  hfView.draftAt=Date.now();
  houseEmojiPanelClose(false);houseFeedSetComposing(false);
  /* What was pushed while the Feed was on screen was seen too. */
  houseFeedMarkSeen();
  hfView.entered=false;hfView.token+=1;
  hfView.leftReading=document.visibilityState==='hidden'&&!houseFeedAtBottom()?hfView.root:null;
  houseFeedUnbind();
  hfView.root=null;hfView.scope=null;hfView.want=null;
  /* Kept for a moment when it is open and the page is on screen: the tab Leaves a re-rendered frame
     just before it Enters the one replacing it. Leaving for real closes when the moment is up, and a
     page going to the background closes at once. An open still on its way is taken back by its own
     answer (houseFeedSync). */
  if(hfView.hub==='open'&&document.visibilityState!=='hidden'){
    hfView.hub='leaving';
    hfView.leaveTimer=window.setTimeout(houseFeedHubRelease,HOUSE_FEED_LEAVE_GRACE_MS);
    document.addEventListener('visibilitychange',houseFeedHubReleaseIfHidden);
    return true;
  }
  const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
  if(hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;void houseFeedHubClose();}
  return true;
}
/* The moment a Leave keeps the registration: an Enter takes it back over (houseFeedHubKeep), and
   otherwise it is closed when the moment is up or the page is hidden (houseFeedHubRelease). */
function houseFeedHubKeep(){
  if(hfView.leaveTimer){clearTimeout(hfView.leaveTimer);hfView.leaveTimer=null;}
  document.removeEventListener('visibilitychange',houseFeedHubReleaseIfHidden);
}
function houseFeedHubRelease(){
  houseFeedHubKeep();
  if(hfView.hub!=='leaving')return false;
  hfView.hub='closed';hfView.hubConnection=null;
  const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
  void houseFeedHubClose();
  return true;
}
function houseFeedHubReleaseIfHidden(){if(document.visibilityState==='hidden')houseFeedHubRelease();}
/* The Enter an input method keeps for itself, which confirms a conversion and never sends: key code 229 in every engine
   (WebKit ends the composition first, so there it is not even marked as composing). An Android keyboard's own Send key
   comes as a plain 13 with the last word still composing, and that one is the player's. */
function houseImeEnter(event){return event.keyCode===229||(event.isComposing&&!(event.keyCode===13&&/Android/i.test(navigator.userAgent||'')));}
function houseFeedBindView(root,token){
  const scroller=root.querySelector('.hf-scroll');
  /* A scroll of the stream is where the player is reading, unless the stream's box has just moved
     under it (the engine pulls a scroller back inside a box that grew): that one is the keyboard's
     doing, and houseFeedKeepPlace puts the player back instead of taking it down. */
  houseFeedListen(scroller,'scroll',()=>{
    if(houseFeedAtBottom()){const jump=houseFeedEl('.hf-jump');if(jump)jump.hidden=true;}
    houseFeedSteadyPlace();
  },{passive:true});
  /* Whatever moves the stream's box -- the typing layout, a keyboard strip a host published, the shell
     pinned or let go, the panel -- is answered after layout and before paint, so no frame shows the
     stream anywhere but on the line the player was reading. */
  if(scroller&&typeof ResizeObserver==='function'){
    try{const watch=new ResizeObserver(()=>{if(hfView.token===token&&hfView.entered)houseFeedKeepPlace();});watch.observe(scroller);hfView.placeWatch=watch;}catch(_){}
  }
  /* The Feed's frame is a clip (rivals.css); an engine without overflow:clip can still scroll it, and
     any scroll that lands there is put straight back, as pinAppFrame does for the app frame. */
  const frame=root.parentElement;
  if(frame?.matches?.('.house-view'))houseFeedListen(frame,'scroll',()=>{if(frame.scrollTop)frame.scrollTop=0;if(frame.scrollLeft)frame.scrollLeft=0;},{passive:true});
  /* A tap on the stream while the emoji panel is open puts the panel away, the way a tap outside a
     keyboard dismisses it, and does what it touched, as it does then too. On the click, never the press: the
     layout moved between the two, and the click landed on what came under the finger (H1 audit, 2026-12-25). */
  houseFeedListen(scroller,'click',()=>{houseFeedPanelAway();});
  /* The emoji tabs scroll sideways with no bar: a mouse wheel over them reaches the last ones in a short window. The store
     app answers the wheel itself, on a PC alone (platformPcWheel): both would move the tabs twice a notch there. */
  if(!Host.isNative)houseFeedListen(root,'wheel',event=>{
    const tabs=event.target?.closest?.('.hf-emoji-tabs');
    if(tabs&&!event.deltaX&&tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft+=(getComputedStyle(tabs).direction==='rtl'?-1:1)*event.deltaY;
  },{passive:true});
  houseFeedListen(root,'input',event=>{if(event.target?.classList?.contains('hf-input'))houseChatSyncComposer();});
  houseFeedListen(root,'keydown',event=>{
    /* Shift says nothing here: the field has one line, and a phone keyboard at the start of a sentence sends it with its Enter.
       An emoji picked with a pointer leaves the focus on its button, where Enter picked it again; reached by the keys, it is Enter's. */
    const field=event.target?.classList?.contains('hf-input'),picked=hfView.panel&&!!event.target?.closest?.('.hf-emoji')&&!document.documentElement.hasAttribute('data-rr-keynav');
    if(event.key==='Enter'&&(field||picked)&&!houseImeEnter(event)){event.preventDefault();houseChatSendComposed();}
    else if(event.key==='Escape'&&hfView.panel){event.preventDefault();houseEmojiPanelClose(true);}
  });
  /* A fresh focus is a fresh keyboard: its resting height is taken here, before any keyboard can
     exist (houseFeedKeyboardMeasure). The focus alone moves nothing: the typing layout follows a
     keyboard this view has seen over it (houseFeedKeyboardWatch), so a field focused under no keyboard
     -- a hardware keyboard, a desktop, an iPad whose keyboard stands outside the Mini App's window --
     keeps the House as it is, and a platform that places its caret and its reveal on the focused field
     is never handed a field that moves under it a moment later. A tap on the field while the emoji
     panel is up is the panel handing over to the keyboard. */
  houseFeedListen(root,'focusin',event=>{if(event.target?.classList?.contains('hf-input')){if(hfView.panel){houseEmojiPanelClose(false);houseFeedKeyboardHandover();}houseFeedKeyboardForget();houseFeedKeyboardSync();}});
  /* The field let go. Not every engine says focusout when the platform takes the focus away, so the
     plain blur (which does not bubble, hence the capture) is the same signal; the two run one check. */
  const fieldLeft=event=>{
    if(!event.target?.classList?.contains('hf-input'))return;
    const input=event.target;
    hfView.selStart=input.selectionStart??input.value.length;hfView.selEnd=input.selectionEnd??hfView.selStart;
    window.setTimeout(()=>{if(hfView.token===token&&!hfView.panel&&!houseFeedInputFocused())houseFeedSetComposing(false);},0);
  };
  houseFeedListen(root,'focusout',fieldLeft);
  houseFeedListen(root,'blur',fieldLeft,true);
  /* Pressing Send or the emoji button leaves the field focused: the keyboard stays up for the next
     message, and the keyboard height the emoji panel is about to replace can still be read. Only the
     mousedown is cancelled, never the pointerdown: the mousedown is where every engine moves the focus
     (a finger makes one after it lifts), while a cancelled pointerdown of a finger makes WebKit drop the
     whole tap, click included, so Send and the emoji button did nothing on an iPhone while the player
     typed (PQA-013). The button still acts on its own click alone, so a finger dragged off it sends
     nothing and no press is answered twice. */
  const holdFocus=event=>{if(event.target?.closest?.('.hf-emoji-toggle,.hf-send')&&houseFeedInputFocused())event.preventDefault();};
  houseFeedListen(root,'mousedown',holdFocus);
  houseFeedListen(root,'click',event=>{
    const emoji=event.target?.closest?.('[data-hf-emoji]');
    if(emoji&&root.contains(emoji)){event.preventDefault();houseEmojiInsert(emoji.getAttribute('data-hf-emoji'));return;}
    const tab=event.target?.closest?.('[data-hf-emotab]');
    if(tab&&root.contains(tab)){event.preventDefault();houseEmojiShowTab(tab.getAttribute('data-hf-emotab'));}
  });
  houseFeedListen(document,'visibilitychange',()=>houseFeedVisibility(token));
  houseFeedListen(window,'online',()=>houseFeedOnline(token));
  houseFeedListen(window,'pagehide',()=>{if(hfView.token===token&&hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;void houseFeedHubClose();}});
  const viewport=window.visualViewport;
  if(viewport){houseFeedListen(viewport,'resize',houseFeedKeyboardSync);houseFeedListen(viewport,'scroll',houseFeedKeyboardSync);}
  houseFeedListen(window,'resize',houseFeedKeyboardSync);
  /* Telegram's own keyboard report, which can move the strip with no resize at all. */
  houseFeedListen(window,TELEGRAM_VIEWPORT_EVENT,houseFeedKeyboardSync);
}
/* Backgrounding closes the hub (D4), and the way back opens it again and reads the latest page. A read after the
   cursor answers what was written since and what was CREATED in the last two minutes, and nothing of an older item
   that has changed: a message deleted, a request filled or a friendly taken while the phone looked at another app, or
   while the link was away for a second, stood as it was until Chat was entered again (H1 audit, 2026-12-25). So every
   read of the Feed but Show earlier is the latest page. */
function houseFeedVisibility(token){
  if(hfView.token!==token||!hfView.entered)return;
  if(document.visibilityState==='hidden'){
    hfView.hidden=true;
    if(hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;void houseFeedHubClose();}
    return;
  }
  if(!hfView.hidden)return;
  hfView.hidden=false;
  if(!houseFeedEntryCurrent(token)){houseFeedViewLeave();return;}
  void houseFeedSync(token);
}
/* The link is back while the Feed is on screen (H1 audit, 2026-11-11). A link gone for about a minute ends the
   connection the Feed is registered on for good: SignalR gives a socket up after some 45 s of retries, and the
   one connection the app builds again a few seconds later fails while the link is still down. Nothing built
   another, the Feed still believed its registration open, and once the link was back it drew nothing anyone
   said, the messages of the outage included, until the player left it. So on the way back online a Feed whose
   registration is not on the live connection opens it again, which builds the connection, and reads. A Feed
   registered on the live connection, which reconnects on its own, is left to it. */
function houseFeedHubLive(){
  const hub=Runtime.paymentHub;
  return hfView.hub==='open'&&!!hub&&hfView.hubConnection===hub;
}
function houseFeedOnline(token){
  if(hfView.token!==token||!hfView.entered||hfView.hidden||hfView.hub==='opening'||houseFeedHubLive())return;
  if(!houseFeedEntryCurrent(token))return;
  hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;
  void houseFeedSync(token);
}
/* Open the hub, then read: the order is the whole guarantee that nothing falls between them (C6). An open
   the socket has not answered within HOUSE_FEED_HUB_WAIT_MS no longer holds the read (H1 audit, 2026-11-11):
   a socket that died without a word answers only when the hub gives it up, half a minute later (a hub being
   built waits on its negotiate for up to 100 s), and all that time the Feed showed its shimmer, or the
   stream it held from before, while the REST read would have answered at once. The read goes out then,
   and the open, when it lands, reads again whatever fell between the two. Only the latest open
   sets the hub state, so the late answer of an older one never undoes a newer registration. */
const HOUSE_FEED_HUB_WAIT_MS=3000;
async function houseFeedSync(token){
  const code=hfView.code,open=++hfView.hubOpenSeq;
  hfView.hub='opening';hfView.heard=0;
  const opening=houseFeedHubOpen();
  let timer=0;
  const answer=await Promise.race([opening,new Promise(resolve=>{timer=window.setTimeout(()=>resolve('waiting'),HOUSE_FEED_HUB_WAIT_MS);})]);
  window.clearTimeout(timer);
  if(answer==='waiting'){
    void opening.then(late=>{if(houseFeedHubLanded(late,code,token,open)&&late==='ok')void houseFeedRead(token);});
    if(!houseFeedEntryCurrent(token))return;
  }else if(!houseFeedHubLanded(answer,code,token,open))return;
  return houseFeedRead(token);
}
/* What an open answered, taken into the view. Answers whether the entry it was asked for is still the one on
   screen and this open is still the latest. */
function houseFeedHubLanded(answer,code,token,open){
  if(!houseFeedEntryCurrent(token)){
    /* Left while the open was on its way: the registration it made is taken back -- unless the Feed
       of the same House was entered again meanwhile, whose own open went out after this one and
       would be undone by a close sent now (the hub runs one client calls in order). */
    if(answer==='ok'&&!(hfView.entered&&hfView.code===code))void houseFeedHubClose();
    return false;
  }
  if(open!==hfView.hubOpenSeq)return false;
  hfView.hub=answer==='ok'?'open':'closed';
  hfView.hubConnection=answer==='ok'?Runtime.paymentHub:null;
  houseFeedState().open=answer==='ok';
  /* The hub allows four opens in ten seconds per connection; a refused open is asked once more
     when that window has passed, and the REST read stands in until then. */
  if(answer==='rate_limited'&&!hfView.hubRetry){
    hfView.hubRetry=window.setTimeout(()=>{hfView.hubRetry=null;if(houseFeedEntryCurrent(token)&&hfView.hub==='closed'&&!hfView.hidden)void houseFeedSync(token);},HOUSE_FEED_REOPEN_MS);
  }
  /* An open that could not reach the hub at all is tried again on its own while the Feed is on screen (H1 audit,
     2026-11-11): the link can be back before a socket can be built on it. */
  if(answer==='ok')hfView.hubRetryMs=0;
  else if(answer==='offline')houseFeedReopenLater(token);
  return true;
}
/* The open tried again after a pause that doubles up to half a minute, alone: only an open that lands reads, so a
   Feed whose socket cannot be built does not turn into a poll. */
const HOUSE_FEED_REOPEN_AGAIN_MS=Object.freeze([2000,30000]);
function houseFeedReopenLater(token){
  if(hfView.hubRetry)return;
  const [first,most]=HOUSE_FEED_REOPEN_AGAIN_MS;
  hfView.hubRetryMs=Math.min(most,hfView.hubRetryMs?hfView.hubRetryMs*2:first);
  hfView.hubRetry=window.setTimeout(()=>{
    hfView.hubRetry=null;
    if(!houseFeedEntryCurrent(token)||hfView.hub!=='closed'||hfView.hidden)return;
    const code=hfView.code,open=++hfView.hubOpenSeq;
    hfView.hub='opening';hfView.heard=0;
    void houseFeedHubOpen().then(answer=>{if(houseFeedHubLanded(answer,code,token,open)&&answer==='ok')void houseFeedRead(token);});
  },hfView.hubRetryMs);
}
/* One read at a time. A read asked for while another is on its way is folded into the next one, so a burst of
   reconnects costs one extra read at most.
   What is wanted is read for the entry on screen, not for the entry the first read of the row was asked by
   (H1 audit, 2026-12-23). The tab answers a Clan hint -- a setting, a role, a block -- by drawing itself again,
   and the Enter of the new frame asks for its read while the read of the frame before it, which that redraw has just
   ended, is still on its way out. The row stopped there, because its own entry was gone, and nobody read for the
   new one: a Chat whose first read was slow stood on its shimmer until the player left it, and a Chat already
   read never showed what the hint was about. A Leave and an Enter each empty what is wanted, so what is wanted
   here is always wanted by the entry on screen. */
function houseFeedRead(token){
  hfView.want=token;
  if(hfView.reading)return hfView.reading;
  hfView.reading=(async()=>{
    while(hfView.want&&houseFeedEntryCurrent(hfView.token)){
      hfView.want=null;
      await houseFeedReadOnce(hfView.token);
    }
  })().finally(()=>{hfView.reading=null;});
  return hfView.reading;
}
async function houseFeedReadOnce(token){
  const feed=houseFeedState(),open=hfView.hub==='open'?hfView.hubOpenSeq:null;
  const known=new Set(feed.items.keys());
  let answer;
  try{answer=await RivalsAPI.getHouseFeed({},{signal:hfView.abort?.signal});}
  catch(error){
    if(!houseFeedEntryCurrent(token))return;
    if(houseFeedErrorKey(error)==='rivals.house.not_member'&&houseFeedClanOver())return;
    hfView.readFailed=feed.readAt===0;
    houseFeedSyncChrome();
    if(error?.transport===true||error?.timeout===true||error?.retryable===true)houseFeedReadAgain(token);
    return;
  }
  if(!houseFeedEntryCurrent(token)||houseFeedState()!==feed)return;
  if(houseFeedOfAnotherClan(feed,answer))return;
  hfView.readRetryMs=0;
  if(hfView.readRetry){clearTimeout(hfView.readRetry);hfView.readRetry=null;}
  houseFeedAdoptRead(answer,known);
  /* The registration was open before this read was asked: what was pushed on it since, and what will be, follows this
     answer with no gap. */
  if(open!=null&&open===hfView.hubOpenSeq){hfView.caught=open;feed.through=Math.max(feed.through,hfView.heard);}
  houseFeedMarkSeen();
}
/* The server says this player is in no Clan: they were removed, or left on another device, while this one was off
   the link, and the hint went with the connection (H1 audit, 2026-12-23). The Chat stood as it was, silent, and
   nothing anybody wrote reached it again. It is taken as that hint, which reads the Clan again and draws what is
   true; once in a while only for one answer (no Clan, or the code of another), whatever the two reads answer. */
const HOUSE_FEED_OVER_AGAIN_MS=30000;
function houseFeedClanOver(said=''){
  const now=Date.now();
  if(now-(hfView.overAt||0)<HOUSE_FEED_OVER_AGAIN_MS&&hfView.overSaid===said)return false;
  hfView.overAt=now;hfView.overSaid=said;
  toast(LF('rivals.ui.house_feed_not_member','You are not in this Clan any more.'),'i-x');
  return houseHintReceived({houseCode:houseFeedHouseCode(),reason:'left'});
}
/* The page of another Clan: the player changed Clans on another device and this one was not told. It was drawn under
   the old Clan's name, mixed with what the old Clan had said, and a message typed there went to the new one (X3
   audit, 2026-12-25). It is taken as the hint that was lost, and is never drawn. */
function houseFeedOfAnotherClan(feed,answer){
  const said=houseCodeFromLink(answer?.house_code);
  if(!said||said===houseCodeFromLink(feed.houseCode))return false;
  if(!houseFeedClanOver(said))houseFeedReadAgain(hfView.token);
  return true;
}
/* A read that failed is read again on its own (H1 audit, 2026-11-11). The catch-up
   on the way back from the background failed once on a bad link and nothing asked again, so what was said while
   the app was away never came, and the next live message was drawn after the gap. The stream on screen stays as
   it is; the read goes again after a pause that doubles up to half a minute. A Feed with nothing read yet keeps its
   Try again beside it: one line pushed, or one the player sent, used to take that card away and nothing read again,
   so the line stood as if it were all the Clan ever said (H1 audit, 2026-12-25). */
const HOUSE_FEED_READ_AGAIN_MS=Object.freeze([2000,30000]);
function houseFeedReadAgain(token){
  if(hfView.readRetry)return;
  const [first,most]=HOUSE_FEED_READ_AGAIN_MS;
  hfView.readRetryMs=Math.min(most,hfView.readRetryMs?hfView.readRetryMs*2:first);
  hfView.readRetry=window.setTimeout(()=>{
    hfView.readRetry=null;
    if(houseFeedEntryCurrent(token)&&!hfView.hidden)void houseFeedRead(token);
  },hfView.readRetryMs);
}
/* The dock is drawn again when it was drawn from another chat state than the one held now (data-hf-chat). It was compared
   with the state just before this read: one changed since the drawing by something else, the player read on the way back
   or the age just told, was never drawn, and Chat stood without its message box until the player turned to another view
   (final reading, 2026-12-26). */
function houseFeedAdoptChat(answer){
  const feed=houseFeedState();
  if(answer?.chat&&typeof answer.chat==='object'){
    feed.chat={...answer.chat};
    const boot=Runtime.house&&typeof Runtime.house==='object'&&Runtime.house.chat&&typeof Runtime.house.chat==='object'?Runtime.house.chat:{};
    /* (the read does not repeat why Chat can't be read; closed for the age, it is no longer the country that closes it:
       platformAdult takes a country's answer for an adult's) */
    if(Runtime.house&&typeof Runtime.house==='object')houseAdopt({chat:{...boot,...answer.chat,...(answer.chat.send_reason==='age'?{read_reason:'age'}:{})}});
  }
  if(typeof answer?.slow_mode==='boolean')feed.slowMode=answer.slow_mode;
  const dock=houseFeedEl('.hf-dock');
  if(dock&&dock.getAttribute('data-hf-chat')!==JSON.stringify(houseFeedChat()))houseFeedRenderDock();
  else if(typeof answer?.slow_mode==='boolean'&&!!houseFeedEl('.hf-slow')!==answer.slow_mode&&houseFeedChat().maySend)houseFeedSlowSync();
  /* A restriction the read reports is worded from the standing, which says why and until when. */
  if(houseFeedChat().sendReason!=='restricted')hfView.standing=null;
  else if(!hfView.standing&&hfView.entered)void houseFeedLoadStanding(hfView.token);
}
/* A read answer into the Feed and onto the screen. The read is the authority over what it covers: an
   item the Feed held before the read was asked, inside the range the answer covers and missing from
   it, is gone for this reader -- a report, a block, an age answer, the chat switch. An item that came
   by push after the read was asked is never judged by it: the answer may simply have been too early
   to see it (ids commit out of order, C11). A page with nothing before it is the whole window, and covers all that is
   held; and a reader the rule lets read chat no longer keeps no message, however far back (H1 audit, 2026-12-25). */
function houseFeedAdoptRead(answer,known){
  const feed=houseFeedState(),whole=answer?.has_more!==true,closed=answer?.chat?.may_read===false;
  /* Chat has opened for this reader since the last read: the messages between the moments held were never sent to
     them. (feed.chat does not say it: a refused send closes that before it asks for this read.) */
  const opened=feed.mayRead===false&&answer?.chat?.may_read===true;
  if(typeof answer?.chat?.may_read==='boolean')feed.mayRead=answer.chat.may_read;
  const items=(Array.isArray(answer?.items)?answer.items:[]).filter(item=>houseFeedItemId(item)!=null);
  const serverUtc=Number(answer?.server_utc);
  if(Number.isFinite(serverUtc)&&serverUtc>0)feed.serverOffsetMs=serverUtc-Date.now();
  houseFeedAdoptChat(answer);
  const returned=new Set(items.map(houseFeedItemId));
  const page=items.filter(item=>!(item.kind==='card_request'&&item.open===true)).map(houseFeedItemId);
  const low=page.length?Math.min(...page):null;
  /* A page that does not reach back to where the stream is whole (feed.through), with more before it, would leave a
     gap no read fills (Show earlier pages back from the OLDEST item held): what was held goes, and the
     page starts the stream again. */
  const disjoint=opened||(!whole&&low!=null&&!(feed.through>=low));
  const gone=[];
  for(const [id,item] of [...feed.items]){
    if(returned.has(id))continue;
    if((closed&&item.kind==='chat')||(known.has(id)&&(disjoint||whole||(low!=null&&id>=low)))){feed.items.delete(id);gone.push(id);}
  }
  /* A page over a stream paged further back says nothing about what comes before the stream: Show earlier was
     offered again with nothing left to show (H1 audit, 2026-12-23). */
  const reach=houseFeedLowOf(items);
  if(disjoint||feed.low==null||reach==null||reach<=feed.low){feed.low=reach;feed.hasMore=!whole;}
  else if(whole)feed.hasMore=false;
  feed.through=Math.max(feed.through,...returned);
  const merged=houseFeedMerge(items,answer?.people);
  const first=feed.readAt===0||hfView.seen.size===0;
  feed.readAt=Date.now();hfView.readFailed=false;
  /* A stream started again is drawn whole, as a first read is: fifty arrivals at once are not news. */
  if(first||disjoint){houseFeedRenderAll();houseFeedScrollToBottom();return;}
  if(gone.length||merged.trimmed.length)houseFeedDrop([...gone,...merged.trimmed]);
  const ids=[...merged.added,...merged.changed];
  if(ids.length)houseFeedPatch(ids,{arrive:true});
  else houseFeedSyncChrome();
}
/* The day turned with Chat open (H1 audit, 2026-12-23): a card request is open on the day it was made and no longer,
   so the ones of the day before take no more cards, and Give goes with them. The server refused such a Give and nothing
   on screen said why. */
function houseFeedDayTurned(today){
  const feed=Runtime.houseFeed;
  if(!feed||!(feed.items instanceof Map)||!(feed.readAt>0))return false;
  /* The day is the one its watch saw turn. The clock of the Feed is late by the time its last answer took: a few seconds
     behind the clock of the week it still said yesterday, nothing was closed, and nobody asked again (2026-12-25). */
  const day=Math.max(Number(today)||0,Math.floor(houseFeedNow()/86400000)),ended=[];
  for(const [id,item] of feed.items)if(houseFeedRequestUnfilled(item)&&Math.floor(Number(item.created_utc)/86400000)<day){feed.items.set(id,{...item,open:false});ended.push(id);}
  if(ended.length&&hfView.entered)houseFeedPatchWhenFree(ended);
  return ended.length>0;
}
/* Show earlier: one page before the oldest item held, up to the window the server keeps. */
function houseFeedLoadEarlier(){
  const token=hfView.token,feed=houseFeedState();
  if(!houseFeedEntryCurrent(token))return null;
  if(hfView.paging)return hfView.paging;
  const oldest=feed.low??houseFeedLowOf([...feed.items.values()]);
  if(oldest==null)return null;
  hfView.paging=(async()=>{
    let answer;
    try{answer=await RivalsAPI.getHouseFeed({before:oldest},{signal:hfView.abort?.signal});}
    catch(error){if(houseFeedEntryCurrent(token))toast(localizedFailure(error),'i-x');return;}
    if(!houseFeedEntryCurrent(token)||houseFeedState()!==feed||houseFeedOfAnotherClan(feed,answer))return;
    /* The stream was started again further on while the page was out: it is not the page before it any more. */
    if(feed.low!=null&&feed.low>oldest)return;
    const scroller=houseFeedScroller(),fromBottom=scroller?scroller.scrollHeight-scroller.scrollTop:0;
    /* A place older than the window the server keeps is answered with the latest page: nothing is earlier. */
    const page=answer?.reset===true?[]:(Array.isArray(answer?.items)?answer.items:[]),reach=houseFeedLowOf(page);
    if(reach!=null&&reach<oldest)feed.low=reach;
    const merged=houseFeedMerge(page,answer?.people);
    feed.hasMore=page.length>0&&(answer?.has_more===true||merged.trimmed.length>0);
    if(merged.trimmed.length)houseFeedDrop(merged.trimmed);
    houseFeedPatch([...merged.added,...merged.changed],{arrive:false});
    if(scroller)scroller.scrollTop=scroller.scrollHeight-fromBottom;
  })().finally(()=>{hfView.paging=null;});
  return hfView.paging;
}
function houseFeedRetryRead(){
  const token=hfView.token;
  if(!houseFeedEntryCurrent(token))return null;
  hfView.readFailed=false;houseFeedSyncChrome();
  return hfView.hub==='open'?houseFeedRead(token):houseFeedSync(token);
}

/* ---- pushes (wire contract section 8), only ever while the Feed is open ---- */
function houseFeedPushReceived(p){
  if(!p||!p.item||!p.houseCode||p.houseCode!==houseFeedHouseCode())return false;
  /* A pushed card request of this player ends the kept id of asking for it, as a read does (H1 audit, 2026-11-11). */
  houseIntentsSeenInFeed([p.item]);
  const feed=houseFeedState(),id=houseFeedItemId(p.item);
  if(id==null)return false;
  /* What the answer of a tap brings never moves the stream on (feed.through): only a push says that this Chat has
     heard everything up to it. */
  hfView.heard=Math.max(hfView.heard,id);
  if(hfView.caught===hfView.hubOpenSeq)feed.through=Math.max(feed.through,id);
  /* The echo of a message this player is still sending waits for that send own answer, so the
     bubble on screen becomes the message instead of standing beside a second copy of it. */
  if(p.item.kind==='chat'&&houseFeedIsSelf(p.item.actor)&&!feed.items.has(id)&&[...hfView.pending.values()].some(entry=>entry.state==='sending')){
    hfView.heldEcho.set(id,{house:p.houseCode,item:{...p.item,id},people:p.people});
    return true;
  }
  const merged=houseFeedTake([p.item],p.people);
  if(merged.trimmed.length&&hfView.entered)houseFeedDrop(merged.trimmed);
  const ids=[...merged.added,...merged.changed];
  if(ids.length&&hfView.entered)houseFeedPatchWhenFree(ids);
  return true;
}
function houseFeedRemovedReceived(p){
  if(!p||!p.houseCode||p.houseCode!==houseFeedHouseCode())return false;
  const feed=houseFeedState(),id=houseWireId(p.itemId);
  if(id==null)return false;
  const held=hfView.heldEcho.get(id);
  if(held){held.item={...held.item,state:'removed'};delete held.item.text;}
  const item=feed.items.get(id);
  /* It may stand, with its text, in an answer on its way: that read is asked again. */
  if(!item){if(!held&&hfView.reading)void houseFeedRead(hfView.token);return !!held;}
  const next={...item,state:item.state&&item.state!=='published'?item.state:'removed'};
  delete next.text;
  feed.items.set(id,next);
  if(hfView.entered)houseFeedPatchWhenFree([id]);
  return true;
}
/* The socket came up (connected) or came back (reconnected): a new server connection holds no Feed
   registration, so an open Feed asks again and reads what it may have missed. The first connection is
   usually the one the Feed own open built, and that open has already registered on it. */
function houseFeedHubConnected(kind){
  const token=hfView.token;
  /* A registration kept for a moment after a Leave went with the connection it was made on. */
  if(!hfView.entered&&hfView.hub==='leaving'){
    houseFeedHubKeep();hfView.hub='closed';hfView.hubConnection=null;
    const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
    return false;
  }
  if(!houseFeedEntryCurrent(token)||hfView.hidden)return false;
  if(kind==='connected'&&(hfView.hub==='opening'||(hfView.hub==='open'&&hfView.hubConnection===Runtime.paymentHub)))return false;
  hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;
  void houseFeedSync(token);
  return true;
}
/* The hints that END this connection registration on the server (wire contract section 8): removed,
   left, blocked, age, restricted and disbanded, after which the server pushes nothing more to it. The
   tab answers every hint by drawing the House again, and the Enter of that frame keeps a registration
   it believes open, so the Feed forgets it here first: that Enter then opens the hub again and reads.
   Opening a registration the server kept (a block made through the friendly routes) is harmless.
   Answers whether it forgot one. */
const HOUSE_FEED_ENDING_HINTS=Object.freeze(['removed','left','blocked','age','restricted','disbanded']);
function houseFeedRegistrationEnded(p){
  if(!p||!HOUSE_FEED_ENDING_HINTS.includes(String(p.reason||''))||p.houseCode!==hfView.code||hfView.hub==='closed')return false;
  houseFeedHubKeep();
  hfView.hub='closed';hfView.hubConnection=null;
  const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
  return true;
}
/* RivalsHouseChanged (C6): something about this House changed for this player -- a block, an age
   answer, a restriction, the chat switch, a role. The tab re-reads the House; the Feed reads its latest
   page, which is where every one of those shows. The tab hands the hint on (see the contract above). */
function houseFeedHintReceived(p){
  const token=hfView.token;
  if(!p||!houseFeedEntryCurrent(token)||p.houseCode!==houseFeedHouseCode())return false;
  const reason=String(p.reason||'');
  if(reason==='role'||reason==='removed'||reason==='left'){hfView.roles=null;hfView.muted=null;}
  if(reason==='restricted')hfView.standing=null;
  /* A hint that ended the registration opens the hub again before it reads (wire contract section 8); the
     tab may have forgotten the registration already. */
  if(houseFeedRegistrationEnded(p)||hfView.hub==='closed')void houseFeedSync(token);
  else void houseFeedRead(token);
  if(reason==='restricted')void houseFeedLoadStanding(token);
  return true;
}
function houseFeedFlushEcho(){
  if([...hfView.pending.values()].some(entry=>entry.state==='sending')||!hfView.heldEcho.size)return;
  const held=[...hfView.heldEcho.values()].filter(entry=>entry.house===houseFeedHouseCode());hfView.heldEcho.clear();
  if(!held.length)return;
  const merged=houseFeedMerge(held.map(entry=>entry.item),Object.assign({},...held.map(entry=>entry.people&&typeof entry.people==='object'?entry.people:{})));
  const ids=[...merged.added,...merged.changed];
  if(ids.length&&hfView.entered)houseFeedPatchWhenFree(ids);
}

/* ---- composing: the keyboard, the emoji panel and the nav (D5, E1, E2) ----
   While the player types, the bottom nav is out of the way and the dock is the last thing on the
   frame, so the dock reserves the bottom inset (and the keyboard strip); otherwise the nav does. The
   inset is reserved exactly once either way, and nothing that reserves it animates. */
function houseFeedInputFocused(){const input=houseFeedEl('.hf-input');return !!input&&document.activeElement===input;}
/* The line the player is reading (owner video, Telegram iOS, 2026-10-17: "chat scroll position gets
   changed after opening and closing the keyboard"). Every change of the typing layout moves the stream's
   box -- the top block and the nav going away or coming back, the dock taking the keyboard strip or
   giving it back, the shell pinned to what the player sees -- and a scroller keeps its scrollTop, which
   is its TOP edge: the stream's bottom slid under the dock and stayed there after the keyboard closed.
   The place is the stream's bottom edge instead, the edge the composer stands on: a stream at its
   newest line stays there, and a player reading older messages keeps the same line just above the
   composer however the box above it grows or shrinks, so a keyboard opened and closed brings the stream
   back exactly where it stood. It is written down whenever the player scrolls (houseFeedBindView) or the
   view scrolls the stream itself, and spent whenever the box has moved since: by every function that
   moves it, and by a ResizeObserver for whatever moves it from outside (a host's keyboard strip), which
   runs after layout and before paint. placeBatch lets a function that moves the box in several steps
   spend the place once, at its end. */
function houseFeedNotePlace(){
  const s=houseFeedScroller();
  if(!s){hfView.place=null;return null;}
  const top=s.scrollTop,height=s.clientHeight;
  hfView.place={top,height,tall:s.scrollHeight,shape:houseFeedShape(s),bottom:s.scrollHeight-top-height<=HOUSE_FEED_NEAR_BOTTOM_PX};
  return hfView.place;
}
/* What the rows are laid out to: the width they wrap in and the size of the letters. A keyboard moves neither. */
function houseFeedShape(s){return s.clientWidth+'|'+getComputedStyle(document.documentElement).fontSize;}
/* Written down only while the box is the one the last place was read in: a box that moved since is
   the keyboard's doing and is spent by houseFeedKeepPlace, never read as the player scrolling. */
function houseFeedPlaceSteady(s){return !hfView.place||(hfView.place.height===s.clientHeight&&hfView.place.shape===houseFeedShape(s));}
function houseFeedSteadyPlace(){
  const s=houseFeedScroller();
  if(s&&houseFeedPlaceSteady(s))houseFeedNotePlace();
}
function houseFeedKeepPlace(){
  if(hfView.placeBatch>0)return false;
  const s=houseFeedScroller(),place=hfView.place;
  if(!s)return false;
  if(place&&!houseFeedPlaceSteady(s)){
    if(place.bottom){houseFeedScrollToBottom();return true;}
    /* A phone turned or unfolded lays every row out again, and the old distance from the top is another message there:
       the line at the bottom edge keeps its share of the stream (H1 audit, 2026-12-25). */
    const edge=(place.top+place.height)*(place.shape===houseFeedShape(s)||!(place.tall>0)?1:s.scrollHeight/place.tall);
    const top=Math.max(0,edge-s.clientHeight);
    if(Math.abs(s.scrollTop-top)>=.5)s.scrollTop=top;
  }
  houseFeedNotePlace();
  return true;
}
/* The top block leaves by display:none, and it still carries the entrance the tab played when it was
   drawn (playEntrance leaves enDown on it as an inline animation). An element coming back from
   display:none starts its animation over, so every keyboard closed faded and slid the whole block in
   again (owner video, 2026-09-26). Its entrance is over by the time anybody types: it is finished here,
   before the block goes. keepWatch is the keyboard gone with the field still focused
   (houseFeedKeyboardWatch): the layout ends, and the watch that lets the field go stays armed. */
function houseFeedSetComposing(on,keepWatch){
  const next=!!on&&hfView.entered;
  houseFeedSteadyPlace();
  if(next&&!hfView.composing){const top=hfView.root?.closest?.('.screen')?.querySelector?.('.house-top');if(top?.style?.animation)top.style.animation='';}
  hfView.composing=next;
  document.getElementById('app')?.classList.toggle('hf-composing',next);
  hfView.root?.classList?.toggle('hf-composing',next);
  if(!next){
    if(!keepWatch)houseFeedKeyboardForget();
    houseFeedKeyboardHandoverEnd();
    houseFeedShellPin(null);
    if(hfView.root?.style?.getPropertyValue('--hf-kb'))hfView.root.style.setProperty('--hf-kb','0px');
    if(hfView.root?.style?.getPropertyValue('--hf-kb-under'))hfView.root.style.setProperty('--hf-kb-under','0px');
  }
  houseFeedKeepPlace();
}
/* The shell held on the part of the page the player can see while they type (owner video,
   2026-09-26). On Android the keyboard shrinks only the VISUAL viewport, and Chrome answers a focused
   field that the keyboard covers by scrolling the visual viewport down to centre it -- decided against
   the layout as it stood before the keyboard, when the dock was still at the bottom of the frame under
   it. So Chrome scrolled on nearly every open, after the dock had already been lifted clear, and the
   dock (which reserved only the strip under the visual viewport) followed it down: the dock sat on the
   keyboard with the head, the top of the stream and the House name scrolled off above the screen, an
   empty frame over a composer, until the keyboard closed. iOS scrolls the same way to reveal a field.
   So the shell stops reserving the keyboard and follows the visual viewport instead: #stage takes its
   top and its height, and the keyboard is simply below the shell. However far the browser scrolls,
   the head is at the top of what the player sees and the dock at the bottom of it; the scroll moves
   nothing, and a field that is in sight is never scrolled to again.
   Telegram is left to its own hold (publishTelegramViewport): both mobile clients resize the web view
   for the keyboard, the visual viewport is the layout one, and the dock takes --rr-tg-keyboard. With
   `top` and `height` both set, the `bottom` of `inset:0` is ignored. Written inline on #stage and only
   when a value moves, because the visual viewport scrolls at frame rate and a custom property on the
   root would restyle the whole document on every frame of it. */
function houseFeedPx(value){return Math.round(value*100)/100+'px';}
function houseFeedShellPin(pin){
  const stage=document.getElementById('stage');
  if(!stage?.style)return false;
  const top=pin?houseFeedPx(pin.top):'',height=pin?houseFeedPx(pin.height):'';
  const held=hfView.shellPin;
  if(held&&pin&&held.top===top&&held.height===height)return false;
  if(!held&&!pin)return false;
  stage.style.top=top;stage.style.height=height;
  if(pin)stage.setAttribute('data-kb-pin','');else stage.removeAttribute('data-kb-pin');
  hfView.shellPin=pin?{top,height}:null;
  return true;
}
/* The keyboard, measured the ways a keyboard exists. In Telegram the shell is held at its resting
   height and the covered strip is published as --rr-tg-keyboard, which the stylesheet adds to the dock.
   Everywhere else the keyboard shrinks only the visual viewport -- never interactive-widget=
   resizes-content, which breaks the rem law -- and the shell is pinned to what is left of it
   (houseFeedShellPin). The larger height seen while typing is remembered: the emoji panel opens at it.
   Whether a keyboard is up at all also reads a third witness, a layout viewport that shrank under the
   focused field (Telegram Android resizes its web view, and so does a browser that resizes its
   content), against the resting height taken when the field took the focus: growth past it is the new
   rest, and a change of width (a rotation, a split screen) starts the rest again. A pinch zoom shrinks
   the visual viewport as well and is no keyboard: zoom is locked in the app, but a desktop trackpad
   can still pinch, so a zoomed visual viewport is read as no keyboard at all.
   covered is the strip of the SHELL the keyboard covers, measured from the shell's own end -- the
   viewport's end, or the resting height Telegram's hold keeps the shell at while its web view is short
   -- so it is one whole witness of the keyboard, comparable with Telegram's own strip, and the dock
   takes the larger of the two (rivals.css), never their sum. Inside a web view the client has already
   shrunk, the strip is what the view lost and the visual viewport is not read for it: the keyboard is
   outside that view, and a reading taken in the frame the view shrinks can still show the keyboard
   over it as well.
   The shell's own box is the one the visual viewport is measured against, and it is not always
   innerHeight. The installed iPhone app on iOS 27 takes the keyboard out of innerHeight as well as out of
   the visual viewport, while its fixed boxes, #stage among them, keep the whole height (owner, an iPhone
   13 Pro on 27.2 beta and a 16 Pro Max on 27.0.1, 2026-10-19; the store app on the same phones keeps
   innerHeight). Measured against innerHeight the keyboard was nowhere, so the shell was never pinned: the
   typing layout came up on the shrunk layout viewport alone, iOS panned the tall shell to its end to
   reveal the field, the head went off the glass and the dock reserved the home-indicator band the
   keyboard covers -- the composer stood 42 pt over the keyboard on an empty band. There the twin the
   installed app keeps of #stage (iosStandaloneShellBox) is the box; everywhere else it is innerHeight. */
function houseFeedKeyboardMeasure(){
  const viewport=window.visualViewport,inner=Number(window.innerHeight)||0,width=Number(window.innerWidth)||0,focused=houseFeedInputFocused();
  const rootElement=document.documentElement;
  const held=rootElement.getAttribute('data-rr-shell')==='tg'?(parseFloat(rootElement.style.getPropertyValue('--rr-tg-shell'))||0):0;
  let covered=0,full=0,shrink=0,top=0,visible=0;
  if(viewport&&focused&&Math.abs((Number(viewport.scale)||1)-1)<.01){
    const box=Math.max(inner,iosStandaloneShellBox());
    top=Math.max(0,Number(viewport.offsetTop)||0);visible=Math.max(0,Number(viewport.height)||0);
    covered=Math.max(0,Math.round(held>inner+2?held-inner:box-visible-top));
    full=Math.max(0,Math.round(box-visible));
  }
  /* What the visual viewport alone says, before any host witness below: only a keyboard it shows can pin the shell. */
  const shrunk=full;
  const rootStyle=getComputedStyle(document.documentElement);
  const telegram=parseFloat(rootStyle.getPropertyValue('--rr-tg-keyboard'))||0;
  if(telegram>0)full=Math.max(full,Math.round(telegram+(parseFloat(rootStyle.getPropertyValue('--rr-tg-bottom'))||0)));
  /* A store app never resizes for its keyboard (resize mode none): the host publishes the strip the
     keyboard covers as --rr-keyboard-inset, which is the witness there. */
  if(Host.isNative&&focused){const nativeKeyboard=parseFloat(rootStyle.getPropertyValue('--rr-keyboard-inset'))||0;if(nativeKeyboard>0)full=Math.max(full,Math.round(nativeKeyboard));}
  if(focused&&inner>0){
    const rest=hfView.kbRest;
    if(!rest||Math.abs(width-rest.width)>1)hfView.kbRest={inner,width};
    else{rest.inner=Math.max(rest.inner,inner);shrink=Math.max(0,Math.round(rest.inner-inner));}
  }
  return {focused,covered,full,height:Math.max(full,shrink),top,visible,shrunk};
}
/* A keyboard measured one navigation bar short. In a fullscreen display -- the installed Android app,
   display_override fullscreen -- Chrome takes its keyboard to be the IME less the system bars Android
   shows along the bottom (KeyboardUtils.calculateKeyboardHeightFromWindowInsets, ime less systemBars),
   yet a fullscreen page is drawn BEHIND those bars, not above them. So whenever the navigation bar
   shows with the keyboard -- about half the opens on the owner phone, by no pattern a page can see,
   now and then a fifth of a second after an open that was right -- the visual viewport comes out one
   navigation bar TALLER than what is left above the keyboard, and the pinned dock sat that far under
   the key, card and pin bar Chrome draws on the keyboard (owner video, 2026-09-29: 20px, Gboard).
   Nothing a page can read says which reading it was given, but the error only ever makes the keyboard
   SHORTER, by one bar at most. So the tallest keyboard this frame has shown -- in this open, or in one
   before it, remembered on the device -- stands whenever a reading falls short of it by no more than a
   navigation bar, and the dock lifts its field by the difference (--hf-kb-under). A real keyboard that
   is shorter by less than that (a search box put away, a lower height setting) costs a taller dock,
   never a covered field; eight opens in a row that never show the tall one again retire it, and a
   month without it forgets it. A shorter keyboard by more than a bar is simply believed. */
const HOUSE_FEED_KEYBOARD_BAR_PX=56,HOUSE_FEED_KEYBOARD_RETIRE_OPENS=8,HOUSE_FEED_KEYBOARD_MEMORY_MS=30*864e5;
const HOUSE_FEED_KEYBOARD_STORE='rivals.house.keyboard.v1';
function houseFeedFullscreenApp(){try{return window.matchMedia?.('(display-mode: fullscreen)')?.matches===true;}catch(_){return false;}}
function houseFeedKeyboardFrames(){
  try{
    const saved=JSON.parse(localStorage.getItem(HOUSE_FEED_KEYBOARD_STORE)||'null'),now=Date.now(),frames={};
    for(const [frame,entry] of Object.entries(saved?.v===1&&saved.frames&&typeof saved.frames==='object'?saved.frames:{})){
      const full=Math.round(Number(entry?.full)),at=Number(entry?.at);
      if(full>=HOUSE_FEED_KEYBOARD_UP_PX&&full<4096&&at>0&&now-at<HOUSE_FEED_KEYBOARD_MEMORY_MS)frames[frame]={full,misses:Math.max(0,Math.floor(Number(entry.misses)||0)),at};
    }
    return frames;
  }catch(_){return {};}
}
function houseFeedKeyboardShortfall(measured){
  if(!(measured.full>=HOUSE_FEED_KEYBOARD_UP_PX)||!hfView.kbRest||!houseFeedFullscreenApp())return 0;
  const frame=Math.round(hfView.kbRest.width)+'x'+Math.round(hfView.kbRest.inner);
  if(hfView.kbFrame!==frame){houseFeedKeyboardSettle();hfView.kbFrame=frame;hfView.kbKnown=houseFeedKeyboardFrames()[frame]||null;}
  hfView.kbTall=Math.max(hfView.kbTall,measured.full);
  const short=Math.max(hfView.kbTall,hfView.kbKnown?.full||0)-measured.full;
  return short>1&&short<=HOUSE_FEED_KEYBOARD_BAR_PX?short:0;
}
/* An open is over: what it showed is kept for the next open, and for the next launch. */
function houseFeedKeyboardSettle(){
  const frame=hfView.kbFrame,seen=hfView.kbTall,known=hfView.kbKnown;
  hfView.kbFrame='';hfView.kbTall=0;hfView.kbKnown=null;
  if(!frame||!(seen>=HOUSE_FEED_KEYBOARD_UP_PX))return;
  let next;
  if(!known||seen>=known.full-1)next={full:Math.max(seen,known?.full||0),misses:0,at:Date.now()};
  else if(known.full-seen>HOUSE_FEED_KEYBOARD_BAR_PX)return;
  else next=known.misses+1>=HOUSE_FEED_KEYBOARD_RETIRE_OPENS?{full:seen,misses:0,at:Date.now()}:{full:known.full,misses:known.misses+1,at:known.at};
  try{
    const frames=houseFeedKeyboardFrames();frames[frame]=next;
    const kept=Object.fromEntries(Object.entries(frames).sort((a,b)=>b[1].at-a[1].at).slice(0,4));
    localStorage.setItem(HOUSE_FEED_KEYBOARD_STORE,JSON.stringify({v:1,frames:kept}));
  }catch(_){}
}
/* The watch goes first, because what it decides (the typing layout ending with a keyboard gone, or
   coming back with one raised again) is what the pin below is for. Outside Telegram a keyboard on the
   visual viewport pins the shell to it and the dock reserves nothing for it; the covered strip is only
   ever reserved where the shell is not pinned. Only the visual viewport can pin it: a store app on
   Android never resizes for its keyboard (adjustNothing), so its visual viewport stays whole while the
   host reports a keyboard, and a pin there held the shell at its full height with the dock reserving
   nothing -- the field under the keyboard. There the dock reserves --rr-keyboard-inset instead;
   wherever the visual viewport does show the keyboard, an app included, the shell is pinned as a
   browser pins it. A pan of the visual viewport moves only the top of the pin, which re-lays nothing
   out. Everything this moves -- the typing layout, the pin, the strip -- is one change of the stream's
   box, and the place the player was reading is spent once, after all of it (houseFeedKeepPlace). */
function houseFeedKeyboardSync(){
  const root=hfView.root;
  if(!root||!hfView.entered)return;
  houseFeedSteadyPlace();
  hfView.placeBatch+=1;
  try{
    const measured=houseFeedKeyboardMeasure();
    if(measured.full>=120){hfView.keyboardFull=Math.max(hfView.keyboardFull,measured.full);hfView.keyboardSeen=true;}
    houseFeedKeyboardWatch(measured);
    const pin=measured.shrunk>2&&hfView.composing&&!hfView.panel&&!isTelegram()?{top:measured.top,height:measured.visible}:null;
    const value=(!pin&&measured.covered>2&&measured.focused?measured.covered:0)+'px';
    const under=(pin?houseFeedKeyboardShortfall(measured):0)+'px';
    houseFeedShellPin(pin);
    if((root.style.getPropertyValue('--hf-kb')||'0px')!==value)root.style.setProperty('--hf-kb',value);
    if((root.style.getPropertyValue('--hf-kb-under')||'0px')!==under)root.style.setProperty('--hf-kb-under',under);
  }finally{hfView.placeBatch-=1;}
  houseFeedKeepPlace();
}
/* A keyboard put away with the field still focused. Android closes its keyboard on the system Back
   gesture (and on the hide key of Gboard) with no blur: the field keeps the focus, no focusout fires,
   and the House stayed in its typing layout -- the top block and the nav away -- until a tap somewhere
   else took the focus (owner report, 2026-09-25). The next tap on that still-focused field raised the
   keyboard with no focus change at all, and that open was the one that left the dock a strip under the
   keyboard. So a keyboard this view saw go up and then go away IS the field losing focus, however it
   went: after a moment to be sure it is not coming straight back (a keyboard being switched), the
   field is let go exactly as a tap outside lets it go, and the next tap is a fresh focus. Only a
   keyboard the view saw can go, so a hardware keyboard, a desktop and a floating keyboard never lose
   the focus they took, and the emoji panel -- which puts the keyboard away on purpose -- is its own
   state and never read as a keyboard lost.
   What waits for the moment is the FOCUS, never the layout. The typing layout ends on the same frame
   the keyboard is seen gone: waiting with it left the dock on the bottom edge of an empty strip where
   the nav had been for the length of the moment, and then the nav and the top block pushed it up
   (owner video, 2026-09-26). A keyboard back inside the moment -- one being switched, or raised again
   by a second tap on the field that still has the focus, which is no focus change at all -- is
   typing again, and brings the typing layout back with it.
   And what STARTS the typing layout is a keyboard too, never the focus (owner video, Telegram on an
   iPad, 2026-10-17: the keyboard closed by its own minimize key and "the top header and bottom nav
   won't come back"). On an iPad the Mini App is a window the keyboard stands outside of: no witness ever
   reads a keyboard over the app, the field keeps the focus when the keyboard's own key puts it away,
   and nothing a page hears says the keyboard went. Taken on the focus, the typing layout had no signal
   left to end it. Taken on a keyboard seen over the app, it ends on that keyboard seen gone -- the
   same witnesses that raised it, whichever order the platform sends them in -- or on the field let go,
   whichever comes first; and a field focused under no keyboard never hides anything. The one bridge is
   the emoji panel handing over to the keyboard (houseFeedKeyboardHandover). */
const HOUSE_FEED_KEYBOARD_UP_PX=120,HOUSE_FEED_KEYBOARD_GONE_PX=80,HOUSE_FEED_KEYBOARD_SETTLE_MS=200;
function houseFeedKeyboardForget(){
  houseFeedKeyboardSettle();
  hfView.kbUp=false;hfView.kbRest=null;
  if(hfView.kbGoneTimer){clearTimeout(hfView.kbGoneTimer);hfView.kbGoneTimer=0;}
}
/* The emoji panel put away for the keyboard (its keyboard button, Escape, or a tap on the field): the
   panel held the typing layout and the keyboard is about to, so the layout is held across the moment in
   between rather than dropped and raised again. Only on a device that has shown this view a keyboard;
   and for a moment only, a hang detector rather than a timing the layout waits on: a keyboard seen ends
   it, and a keyboard that never comes (a hardware one, a window the keyboard stands outside of) gives
   the House back when it is up. */
const HOUSE_FEED_KEYBOARD_HANDOVER_MS=1000;
function houseFeedKeyboardHandoverEnd(){if(hfView.handoverTimer){clearTimeout(hfView.handoverTimer);hfView.handoverTimer=0;}}
function houseFeedKeyboardHandover(){
  houseFeedKeyboardHandoverEnd();
  if(!hfView.keyboardSeen||!hfView.composing)return false;
  const token=hfView.token;
  hfView.handoverTimer=window.setTimeout(()=>{hfView.handoverTimer=0;if(hfView.token===token&&hfView.entered)houseFeedKeyboardSync();},HOUSE_FEED_KEYBOARD_HANDOVER_MS);
  return true;
}
function houseFeedKeyboardWatch(measured){
  if(!measured.focused||hfView.panel){houseFeedKeyboardForget();return;}
  if(measured.height>=HOUSE_FEED_KEYBOARD_UP_PX){
    hfView.kbUp=true;
    houseFeedKeyboardHandoverEnd();
    if(hfView.kbGoneTimer){clearTimeout(hfView.kbGoneTimer);hfView.kbGoneTimer=0;}
    if(!hfView.composing)houseFeedSetComposing(true,true);
    return;
  }
  /* No keyboard seen over the app: nothing is hidden for one, and a typing layout still standing from the
     panel ends here unless the panel is handing over to a keyboard. */
  if(!hfView.kbUp){if(hfView.composing&&!hfView.handoverTimer)houseFeedSetComposing(false,true);return;}
  if(measured.height>=HOUSE_FEED_KEYBOARD_GONE_PX||hfView.kbGoneTimer)return;
  houseFeedSetComposing(false,true);
  const token=hfView.token;
  hfView.kbGoneTimer=window.setTimeout(()=>{
    hfView.kbGoneTimer=0;
    if(hfView.token!==token||!hfView.entered||hfView.panel||!hfView.kbUp)return;
    const again=houseFeedKeyboardMeasure();
    if(!again.focused)return;
    if(again.height>=HOUSE_FEED_KEYBOARD_GONE_PX){if(!hfView.composing)houseFeedSetComposing(true,true);houseFeedKeyboardSync();return;}
    houseFeedKeyboardForget();
    houseFeedEl('.hf-input')?.blur();
  },HOUSE_FEED_KEYBOARD_SETTLE_MS);
}
function houseEmojiPanelHeight(){
  const app=document.getElementById('app'),frame=Number(app?.getBoundingClientRect?.().height)||Number(window.innerHeight)||640;
  const fallback=Math.round(Math.min(Math.max(frame*.38,200),320));
  return Math.round(Math.min(Math.max(hfView.keyboardSeen?hfView.keyboardFull:fallback,200),frame*.6));
}
function houseEmojiPanelOpen(){
  const panel=houseFeedEl('.hf-emoji'),input=houseFeedEl('.hf-input');
  if(!panel||!input)return false;
  houseFeedKeyboardSync();
  hfView.selStart=input.selectionStart??input.value.length;hfView.selEnd=input.selectionEnd??hfView.selStart;
  panel.style.setProperty('--hf-panel-h',houseEmojiPanelHeight()+'px');
  panel.innerHTML=houseEmojiPanelHtml();
  panel.hidden=false;hfView.panel=true;
  houseFeedSetComposing(true);
  hfView.root.classList.add('hf-panel-open');
  const toggle=houseFeedEl('.hf-emoji-toggle');
  if(toggle){toggle.setAttribute('aria-pressed','true');toggle.setAttribute('aria-label',LF('rivals.ui.house_chat_keyboard','Show keyboard'));}
  if(document.activeElement===input)input.blur();
  houseEmojiShowCaret(input);
  /* The panel takes the keyboard place at the bottom of the whole frame, so the shell the keyboard
     had pinned is let go with it, as the strip the dock reserved is. */
  houseFeedShellPin(null);
  if(hfView.root.style.getPropertyValue('--hf-kb'))hfView.root.style.setProperty('--hf-kb','0px');
  if(hfView.root.style.getPropertyValue('--hf-kb-under'))hfView.root.style.setProperty('--hf-kb-under','0px');
  houseFeedScrollToBottom();
  return true;
}
/* The panel is asked of the frame itself: a turn to another view replaces the frame before Chat is left, and a panel left
   open in it stood there, dead, on the way back. */
function houseEmojiPanelClose(focusInput){
  const panel=hfView.root?.querySelector?.('.hf-emoji');
  const wasOpen=hfView.panel;
  hfView.panel=false;
  if(panel){panel.hidden=true;panel.innerHTML='';}
  hfView.root?.classList?.remove('hf-panel-open');
  const toggle=hfView.root?.querySelector?.('.hf-emoji-toggle');
  if(toggle){toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label',LF('rivals.ui.house_chat_emoji','Show emoji'));}
  if(focusInput){
    if(wasOpen)houseFeedKeyboardHandover();
    const input=houseFeedEl('.hf-input');if(input){input.focus({preventScroll:true});try{input.setSelectionRange(hfView.selStart,hfView.selEnd);}catch(_){}}
  }
  return wasOpen;
}
/* Back puts the panel away as a tap on the messages does: the keyboard stays down and the draft waits in the field. */
function houseFeedPanelAway(){
  if(!hfView.entered||!hfView.panel)return false;
  houseEmojiPanelClose(false);houseFeedSetComposing(false);
  return true;
}
function houseEmojiToggle(){
  if(hfView.panel){houseEmojiPanelClose(true);return true;}
  return houseEmojiPanelOpen();
}
function houseEmojiShowTab(tab){
  if(!HOUSE_EMOJI_TABS.includes(tab))return false;
  hfView.panelTab=tab;
  const panel=houseFeedEl('.hf-emoji');
  if(!panel||panel.hidden)return false;
  for(const node of panel.querySelectorAll('[data-hf-emotab]'))node.setAttribute('aria-selected',node.getAttribute('data-hf-emotab')===tab?'true':'false');
  const grid=panel.querySelector('.hf-emoji-grid');
  if(grid){grid.innerHTML=houseEmojiGridHtml(tab);grid.setAttribute('aria-label',houseEmojiTabLabel(tab));grid.scrollTop=0;}
  return true;
}
/* A field let go for the panel shows its beginning; what is picked goes in at the caret, so that is the part shown. */
function houseEmojiShowCaret(input){
  const length=input.value.length,share=length?clamp(Number(hfView.selEnd)||0,0,length)/length:1,sign=getComputedStyle(input).direction==='rtl'?-1:1;
  input.scrollLeft=sign*Math.max(0,share*input.scrollWidth-input.clientWidth/2);
}
/* An emoji goes in at the caret without raising the keyboard (the panel IS the keyboard now), and
   never past the input own backstop length. */
function houseEmojiInsert(emoji){
  const input=houseFeedEl('.hf-input');
  if(!input||!HOUSE_EMOJI_KNOWN.has(emoji))return false;
  const value=input.value,start=clamp(Number(hfView.selStart)||0,0,value.length),end=clamp(Number(hfView.selEnd)||start,start,value.length);
  if(value.length-(end-start)+emoji.length>HOUSE_CHAT_INPUT_UNITS)return false;
  input.value=value.slice(0,start)+emoji+value.slice(end);
  hfView.selStart=hfView.selEnd=start+emoji.length;
  houseEmojiShowCaret(input);
  houseEmojiRemember(emoji);
  houseChatSyncComposer();
  return true;
}

/* ---- the composer (D5, C11) ---- */
/* What a player sees as characters: grapheme clusters, so one emoji is one (B15). Printable ASCII is
   one cluster per character, which spares building a Segmenter for most messages. */
function houseChatGraphemes(text){
  const value=String(text??'');
  if(!value)return 0;
  if(MEDALLION_ASCII.test(value))return value.length;
  return houseGraphemeCount(value);
}
/* The counter past 160, the send button refused while the message is empty, too long or waiting out
   slow mode, and the draft kept for the next time the dock is drawn. */
function houseChatSyncComposer(){
  const input=houseFeedEl('.hf-input'),counter=houseFeedEl('.hf-counter'),send=houseFeedEl('.hf-send');
  if(!input)return false;
  hfView.draft=input.value;
  const max=houseFeedChat().maxGraphemes,text=input.value.trim(),count=houseChatGraphemes(text);
  if(counter){
    const show=count>HOUSE_CHAT_COUNTER_FROM;
    counter.hidden=!show;
    if(show)tickText(counter,fmt(count)+'/'+fmt(max));
    counter.classList.toggle('hf-over',count>max);
  }
  if(send){
    const waiting=houseChatWaiting(text);
    const refusal=waiting?'house-feed-wait':(!text?'house-feed-empty':(count>max?'house-feed-long':''));
    if(refusal){send.setAttribute('aria-disabled','true');send.setAttribute('data-refused',refusal);}
    else if(!send.hasAttribute('data-rrbusy')){send.removeAttribute('aria-disabled');send.removeAttribute('data-refused');}
    const wait=send.querySelector('.hf-send-wait'),icon=send.querySelector('.hf-send-icon');
    const seconds=waiting?Math.max(1,Math.ceil((hfView.waitUntil-Date.now())/1000)):0;
    if(wait){wait.hidden=!waiting;if(waiting)tickText(wait,fmt(seconds));}
    if(icon)icon.style.visibility=waiting?'hidden':'';
  }
  return true;
}
/* Slow mode or the chat limiter answered with how long to wait: the send button counts it down and
   the message stays in the field, unsent and untouched. */
function houseChatWaitFor(ms,slow,text=''){
  const wait=Math.max(0,Math.min(Number(ms)||0,10*60*1000));
  if(!wait)return false;
  hfView.waitUntil=Date.now()+wait;hfView.waitSlow=slow===true;hfView.waitText=String(text||'').trim();
  houseChatWaitTick();
  houseChatSyncComposer();
  return true;
}
/* Whether a text has to wait: a text said twice inside the server's window holds itself alone, a limit holds them all. */
function houseChatWaiting(text){return hfView.waitUntil>Date.now()&&(!hfView.waitText||hfView.waitText===String(text||'').trim());}
function houseChatWaitTick(){
  if(hfView.waitTimer)clearInterval(hfView.waitTimer);
  hfView.waitTimer=window.setInterval(()=>{
    /* A Chat left stops its count, never the wait: the next Enter counts on (houseChatWaitResume). */
    const over=Date.now()>=hfView.waitUntil;
    if(!hfView.entered||over){clearInterval(hfView.waitTimer);hfView.waitTimer=null;if(over)hfView.waitUntil=0;}
    houseChatSyncComposer();
  },1000);
}
/* A Chat left takes its count down with it (houseFeedUnbind), and the wait runs on: a Chat entered again inside it
   counts on from where the wait stands (H1 audit, 2026-12-23). Until then it stood on the second it was entered
   at, with Send refused, long after the wait was over and until the player typed. */
function houseChatWaitResume(){
  if(hfView.waitUntil>Date.now())houseChatWaitTick();
  else hfView.waitUntil=0;
}
/* Send what is in the field. The bubble goes up at once and the field clears; the one id minted here
   rides every retry of this message, so a retry the server already stored is recognised as the same
   message (C11). Not held busy on purpose: the bubble is the answer, and the next message can be typed
   while this one is on its way. */
function houseChatSendComposed(){
  const input=houseFeedEl('.hf-input');
  if(!input||!houseFeedChat().maySend)return false;
  const text=input.value.trim();
  if(!text)return false;
  const max=houseFeedChat().maxGraphemes;
  if(houseChatGraphemes(text)>max){toast(LF('rivals.ui.house_chat_refused_too_long','That message is too long. Keep it to {max} characters.',{max:fmt(max)}),'i-x');return false;}
  if(houseChatWaiting(text)){toast(houseChatWaitText(hfView.waitUntil-Date.now()),'i-x');return false;}
  const cmid=newHouseChatMessageId();
  hfView.pending.set(cmid,{cmid,text,state:'sending',at:Date.now(),...houseChatPlace()});
  input.value='';hfView.draft='';hfView.selStart=hfView.selEnd=0;
  houseChatSyncComposer();
  houseFeedRenderPending(cmid,{arrive:true});
  houseFeedScrollToBottom();
  void houseChatDeliver(cmid);
  return true;
}
function houseChatResend(cmid){
  const entry=hfView.pending.get(String(cmid||''));
  if(!entry||entry.state!=='failed')return null;
  if(entry.refusal){
    const free=!!houseFeedEl('.hf-input')&&houseChatFieldFree();
    houseChatRefused(entry.refusal,entry.text);
    if(free){hfView.pending.delete(entry.cmid);houseFeedRenderPending(entry.cmid);}
    return null;
  }
  if(houseChatWaiting(entry.text)){toast(houseChatWaitText(hfView.waitUntil-Date.now()),'i-x');return null;}
  return houseChatDeliver(entry.cmid);
}
/* Where a message was written: the House and the account (H1 audit, 2026-11-11). The view state outlives
   both, and a message that failed in one House was drawn in the next House the player joined, where its Tap
   to try again posted it; after a switch of account the Feed of the next account drew it, and its retry posted it
   as that account. A message on its way is drawn and sent only where it was written, and is dropped anywhere
   else; the draft kept for the next dock is held to the same place. */
function houseChatPlace(){return{house:houseFeedHouseCode(),account:captureAccountContinuation()};}
function houseChatPlaceCurrent(place){return !!place&&!!place.house&&place.house===houseFeedHouseCode()&&accountContinuationCurrent(place.account);}
function houseChatPendingPrune(){
  let dropped=false;
  for(const [cmid,entry] of hfView.pending)if(!houseChatPlaceCurrent(entry)){hfView.pending.delete(cmid);dropped=true;}
  if(dropped)hfView.heldEcho.clear();
  /* The draft goes, and the wait with it: slow mode is the Clan's, the limit is the account's. */
  if(hfView.draftPlace&&!houseChatPlaceCurrent(hfView.draftPlace)){hfView.draft='';hfView.selStart=hfView.selEnd=0;hfView.waitUntil=0;}
  return dropped;
}
/* A message the server stored while its answer was lost (H1 audit, 2026-11-11). On a link that drops the
   answer -- a send past the fifteen seconds of a request, or a retry that met the first attempt still being
   checked (409 in progress) -- the bubble said Not sent while the stored message came in beside it, by its
   echo or the next read, and Tap to try again after the two minutes the server remembers it posted it twice. A
   message this player wrote that arrives while a bubble of theirs reads Not sent, carries the same text as
   the server keeps it (one space for any run of white space, no invisible characters, NFC; a word the filter
   masked or a contact it removed stands for whatever was there), and was stored no earlier than that bubble
   was written, is that message: the bubble gives way to it, the oldest first, one bubble for one message.
   A message this client was answered with never settles another bubble. */
const HOUSE_CHAT_SETTLE_SKEW_MS=15000;
const HOUSE_CHAT_STORED_KEEP=200;
function houseChatTextKey(text){
  let value=String(text??'');
  try{value=value.normalize('NFC');}catch(_){}
  return value.replace(/\s+/gu,' ').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu,'').replace(/ {2,}/g,' ').trim();
}
function houseChatStoredMatches(stored,sent){
  const kept=houseChatTextKey(stored),typed=houseChatTextKey(sent);
  if(!kept||!typed)return false;
  if(kept===typed)return true;
  if(!kept.includes('\u2731')&&!kept.includes('\u2022\u2022\u2022'))return false;
  const pattern=kept.split(/(\u2731+|\u2022\u2022\u2022)/u).map(part=>part==='\u2022\u2022\u2022'?'.+?':(part.startsWith('\u2731')?'\\S+?':part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))).join('');
  try{return new RegExp('^'+pattern+'$','u').test(typed);}catch(_){return false;}
}
function houseChatSettleFailed(ids){
  const failed=[...hfView.pending.values()].filter(entry=>entry.state==='failed'&&!entry.refusal&&houseChatPlaceCurrent(entry));
  if(!failed.length)return [];
  const feed=houseFeedState(),offset=Number(feed.serverOffsetMs)||0,settled=[];
  for(const id of [...ids].sort((a,b)=>a-b)){
    const item=feed.items.get(id);
    if(!item||item.kind!=='chat'||hfView.stored.has(id)||!houseFeedIsSelf(item.actor)||typeof item.text!=='string')continue;
    const created=Number(item.created_utc);
    const entry=failed.find(candidate=>!settled.includes(candidate.cmid)&&(!Number.isFinite(created)||created>=candidate.at+offset-HOUSE_CHAT_SETTLE_SKEW_MS)&&houseChatStoredMatches(item.text,candidate.text));
    if(!entry)continue;
    settled.push(entry.cmid);hfView.pending.delete(entry.cmid);houseChatNoteStored(id);
    if(hfView.entered)houseFeedRenderPending(entry.cmid);
  }
  return settled;
}
function houseChatNoteStored(id){
  hfView.stored.add(id);
  if(hfView.stored.size>HOUSE_CHAT_STORED_KEEP)hfView.stored.delete(hfView.stored.values().next().value);
}
function houseChatWaitText(ms){
  const seconds=Math.max(1,Math.ceil((Number(ms)||0)/1000));
  return LF('rivals.ui.house_chat_refused_wait','Slow down a little. You can send again in {seconds}.',{seconds:fmtSeconds(seconds)});
}
async function houseChatDeliver(cmid){
  const entry=hfView.pending.get(cmid);
  if(!entry)return false;
  if(!houseChatPlaceCurrent(entry)){hfView.pending.delete(cmid);if(hfView.entered)houseFeedRenderPending(cmid);return false;}
  entry.state='sending';
  houseFeedRenderPending(cmid);
  const owner=App.presentationOwner();
  let answer;
  try{answer=await RivalsAPI.sendHouseChat(entry.text,cmid);}
  catch(error){
    if(!houseChatPlaceCurrent(entry)){hfView.pending.delete(cmid);return false;}
    /* A limit met while the field already holds the next message leaves nowhere to put this one back (H1 audit,
       2026-12-23): on a slow link the second of two quick messages was gone with only a line about slowing down.
       Its bubble stays instead, as a message lost on the way does, and a tap sends it once the wait is over. */
    const taken=!houseChatFieldFree(),limited=taken&&houseChatLimited(error),worded=taken&&houseChatWordsRefused(error);
    if(limited||worded)houseChatRefused(error,entry.text);
    /* Refused for its words with the next message already begun: its bubble keeps the words, and a tap gives them back to
       the field (houseChatResend). They are never sent again as they are: a flagged message counts toward a pause. */
    if(worded)entry.refusal=error;
    if(limited||worded||houseLinkFailure(error)){
      /* Lost on the way: the bubble stays, says so, and a tap sends it again under the same id. */
      entry.state='failed';
      /* A read may have drawn the stored message while this bubble still said Sending, and only what comes in settles: the
         ones held are asked too, but for a message the server refused, which it never stored. */
      if(!limited&&!worded&&houseChatSettleFailed([...houseFeedState().items.keys()]).includes(cmid)){houseFeedFlushEcho();return true;}
      houseFeedRenderPending(cmid);
      houseFeedAnnounce(LF('rivals.ui.house_chat_not_sent_sr','Message not sent'));
      houseFeedFlushEcho();
      return false;
    }
    hfView.pending.delete(cmid);
    houseFeedRenderPending(cmid);
    houseChatRefused(error,entry.text);
    houseFeedAnnounce(LF('rivals.ui.house_chat_not_sent_sr','Message not sent'));
    houseFeedFlushEcho();
    void houseAfterRefusal(error,owner);
    return false;
  }
  /* The answer of a message written in a Clan the player has left since is not drawn in the next one. */
  if(!houseChatPlaceCurrent(entry)){hfView.pending.delete(cmid);return false;}
  hfView.pending.delete(cmid);
  const item=answer?.item,id=houseFeedItemId(item);
  if(id!=null){
    houseChatNoteStored(id);
    hfView.heldEcho.delete(id);
    const merged=houseFeedMerge([item],answer?.people);
    if(hfView.entered){
      houseFeedRenderPending(cmid);
      if(merged.trimmed.length)houseFeedDrop(merged.trimmed);
      /* The bubble on screen already arrived once; the stored message takes its place quietly. */
      hfView.seen.add(id);
      houseFeedPatch([id,...merged.changed.filter(other=>other!==id)],{arrive:false,stick:true});
    }
  }else if(hfView.entered)houseFeedRenderPending(cmid);
  houseFeedAnnounce(LF('rivals.ui.house_chat_sent_sr','Message sent'));
  houseFeedFlushEcho();
  return true;
}
/* The link, not the server: nothing was judged, and the same tap may be made again. */
function houseLinkFailure(error){return error?.transport===true||error?.timeout===true||error?.retryable===true;}
function houseChatWordsRefused(error){return ['rivals.house.chat.too_long','rivals.house.chat.nothing_left','rivals.house.chat.blocked_words','rivals.house.chat.flagged'].includes(houseFeedErrorKey(error));}
function houseChatLimited(error){return ['rivals.house.chat.slow_mode','rivals.house.chat.rate_limited'].includes(houseFeedErrorKey(error));}
/* Whether a refused message can go back into the field: nothing else has been typed there, or in the draft while
   Chat is off the screen. */
function houseChatFieldFree(){const input=houseFeedEl('.hf-input');return !String(input?input.value:hfView.draft||'').trim();}
/* Every refusal a send can meet (wire contract 9), each in words. A refusal about the message puts it
   back in the field so it can be changed; a refusal about the player changes the dock to say why. */
function houseChatRefused(error,text){
  const key=houseFeedErrorKey(error),detail=error?.refusal&&typeof error.refusal==='object'?error.refusal:{};
  /* With Chat off the screen the message waits in the draft, unless something else was typed there. */
  const restore=()=>{
    const input=houseFeedEl('.hf-input');
    if(input){if(!input.value.trim()){input.value=text;hfView.draft=text;hfView.selStart=hfView.selEnd=text.length;houseChatSyncComposer();}}
    else if(!hfView.entered&&!String(hfView.draft||'').trim()){hfView.draft=text;hfView.selStart=hfView.selEnd=text.length;}
  };
  const feed=houseFeedState();
  /* The field goes with the composer, and the draft keeps the words for when the player may write again. */
  const deny=reason=>{restore();feed.chat={...(feed.chat||{}),may_send:false,send_reason:reason};houseFeedRenderDock();};
  if(key==='rivals.house.chat.slow_mode'){restore();houseChatWaitFor(detail.retry_after_ms,true);toast(Number(detail.retry_after_ms)>0?houseChatWaitText(detail.retry_after_ms):LF('rivals.ui.house_chat_refused_slow_mode','Slow mode is on. Wait a moment before you send again.'),'i-x');return;}
  if(key==='rivals.house.chat.rate_limited'){const same=detail.reason==='same_text',wait=same?Math.max(0,Number(detail.available_utc)-houseFeedNow()||0):Number(detail.retry_after_ms)||0;restore();houseChatWaitFor(wait,false,same?text:'');toast(wait>0?houseChatWaitText(wait):LF('rivals.ui.house_chat_refused_rate','You are sending fast. Wait a moment and try again.'),'i-x');return;}
  if(key==='rivals.house.chat.too_long'){restore();toast(LF('rivals.ui.house_chat_refused_too_long','That message is too long. Keep it to {max} characters.',{max:fmt(houseFeedChat().maxGraphemes)}),'i-x');return;}
  if(key==='rivals.house.chat.empty'){restore();toast(LF('rivals.ui.house_chat_refused_empty','Type a message first.'),'i-x');return;}
  if(key==='rivals.house.chat.nothing_left'){restore();toast(LF('rivals.ui.house_chat_refused_nothing_left','Links, numbers and handles are removed, and nothing was left to send.'),'i-x');return;}
  if(key==='rivals.house.chat.blocked_words'){restore();toast(LF('rivals.ui.house_chat_refused_words','That message has words that are not allowed here.'),'i-x');return;}
  if(key==='rivals.house.chat.flagged'){restore();toast(houseChatFlaggedText(detail.reason),'i-x');return;}
  if(key==='rivals.house.chat.muted'){deny('muted');toast(houseFeedNoteText(houseFeedChat()),'i-x');return;}
  if(key==='rivals.house.chat.guest'){deny('guest');toast(houseFeedNoteText(houseFeedChat()),'i-x');return;}
  if(key==='rivals.house.chat.restricted'){deny('restricted');hfView.standing=null;void houseFeedLoadStanding(hfView.token);toast(LF('rivals.ui.house_chat_restricted','Your chat is paused for breaking the community rules.'),'i-x');return;}
  if(key==='rivals.house.chat.off'||key==='rivals.house.chat.age'||key==='rivals.house.chat.country'){
    restore();
    feed.chat={...(feed.chat||{}),may_read:false,may_send:false,send_reason:key==='rivals.house.chat.off'?'off':(key==='rivals.house.chat.age'?'age':'country')};
    houseFeedRenderDock();
    toast(houseFeedNoteText(houseFeedChat()),'i-x');
    /* Who may read changed too: the next read drops every message this player may no longer see. */
    if(hfView.entered)void houseFeedRead(hfView.token);
    return;
  }
  restore();
  toast(localizedFailure(error),'i-x');
}
/* The free moderation check refused the message and said which category (B16): the player reads why
   and can say it another way. A single refused message is not a penalty. The server says the category
   in the report-reason words of wire contract section 9 (child_safety, threats, self_harm, hate, sexual,
   harassment, other); the check own spellings are read too. */
function houseChatFlaggedText(reason){
  const value=String(reason||'').toLowerCase();
  if(value==='threats')return LF('rivals.ui.house_chat_flagged_violence','That message was not sent: threats and violence are not allowed here.');
  if(value.startsWith('harassment'))return LF('rivals.ui.house_chat_flagged_harassment','That message was not sent: it reads as harassment. Try saying it another way.');
  if(value.startsWith('hate'))return LF('rivals.ui.house_chat_flagged_hate','That message was not sent: it reads as hate. Try saying it another way.');
  if(value.startsWith('sexual'))return LF('rivals.ui.house_chat_flagged_sexual','That message was not sent: sexual content is not allowed here.');
  if(value.startsWith('self-harm')||value.startsWith('self_harm'))return LF('rivals.ui.house_chat_flagged_self_harm','That message was not sent. If something is hurting you, please talk to someone you trust.');
  if(value.startsWith('violence'))return LF('rivals.ui.house_chat_flagged_violence','That message was not sent: threats and violence are not allowed here.');
  if(value.startsWith('illicit'))return LF('rivals.ui.house_chat_flagged_illicit','That message was not sent: it breaks the community rules.');
  return LF('rivals.ui.house_chat_flagged','That message was not sent: it breaks the community rules. Try saying it another way.');
}

/* ---- restrictions and appeals (B16, wire contract 7) ---- */
/* The ground every Feed dialog and sheet stands on; a tap on it (not on the panel) closes the panel, never
   while one of its controls waits on the server (scrimTapCloses). Built here so a sheet raised after a read
   never names closeOverlay itself. */
function houseFeedScrim(cls){return el('div',{class:cls,onClick:scrimTapCloses()});}
async function houseFeedLoadStanding(token){
  if(hfView.standingReading)return hfView.standingReading;
  hfView.standingReading=(async()=>{
    let standing=null;
    try{standing=await RivalsAPI.getModerationStanding({signal:hfView.abort?.signal});}catch(_){return;}
    if(!houseFeedEntryCurrent(token))return;
    hfView.standing=standing&&typeof standing==='object'?standing:null;
    /* No longer restricted: the dock goes back to the composer on the next read, which says so. */
    if(hfView.standing&&hfView.standing.restricted===false&&houseFeedChat().sendReason==='restricted'){void houseFeedRead(token);return;}
    if(houseFeedChat().sendReason==='restricted')houseFeedRenderDock();
  })().finally(()=>{hfView.standingReading=null;});
  return hfView.standingReading;
}
/* A tap beside the dialog closes it, and on a phone that is also the tap that puts the keyboard away (area D,
   2026-12-24): the words written so far wait for the next time it is opened, for this player, until an appeal is in. */
function houseFeedAppealDialog(){
  const node=houseFeedScrim('scrim');
  const d=el('div',{class:'dialog dlg-headed hf-dialog hf-appeal-dialog',role:'dialog','aria-modal':'true','aria-labelledby':'hf-appeal-title'});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span><div class="dlg-head" id="hf-appeal-title">'+esc(LF('rivals.ui.house_chat_appeal','Appeal'))+'</div>'
    +'<p class="hf-dialog-sub">'+esc(LF('rivals.ui.house_chat_appeal_body','Tell us why you think this was a mistake. A person reads every appeal.'))+'</p>'
    +'<textarea class="hf-appeal-text" dir="auto" rows="4" maxlength="'+HOUSE_CHAT_APPEAL_UNITS+'" data-modal-initial-focus aria-label="'+esc(LF('rivals.ui.house_chat_appeal_placeholder','Write your appeal'))+'" placeholder="'+esc(LF('rivals.ui.house_chat_appeal_placeholder','Write your appeal'))+'"></textarea>'
    +'<div class="hf-dialog-actions">'+friendlyGhostButton('closeov','',L('rivals.ui.cancel'),'flex:1;')+friendlyGoldButton('hfappealgo','',LF('rivals.ui.house_chat_appeal_send','Send appeal'),'flex:1.3;')+'</div>';
  const field=d.querySelector('.hf-appeal-text'),player=commercePlayerId();
  if(hfView.appealWords?.player===player)field.value=hfView.appealWords.text;
  field.addEventListener('input',()=>{hfView.appealWords={player,text:field.value};});
  node.appendChild(d);overlay(node,{dismissible:true});
  return true;
}
async function houseFeedAppealSend(node){
  const owner=App.presentationOwner();
  const text=String(node?.closest?.('.hf-appeal-dialog')?.querySelector?.('.hf-appeal-text')?.value||'').trim();
  if(!text){toast(LF('rivals.ui.house_chat_appeal_empty','Write a few words about what happened.'),'i-x');return false;}
  try{
    const answer=await RivalsAPI.submitModerationAppeal(text);
    hfView.appealWords=null;
    hfView.standing={...(hfView.standing||{}),appeal:answer?.appeal&&typeof answer.appeal==='object'?answer.appeal:{open:true}};
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'),'i-check');
    if(hfView.entered)houseFeedRenderDock();
    return true;
  }catch(error){
    const key=houseFeedErrorKey(error);
    if(key==='rivals.moderation.appeal_open'||key==='rivals.moderation.not_restricted')hfView.appealWords=null;
    if(key==='rivals.moderation.appeal_open'){hfView.standing={...(hfView.standing||{}),appeal:{open:true}};if(App.ownsInitiatingOverlay(owner))closeOverlay();if(hfView.entered)houseFeedRenderDock();toast(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'),'i-check');return false;}
    if(key==='rivals.moderation.not_restricted'){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(LF('rivals.ui.house_chat_not_restricted','Your chat is not restricted any more.'),'i-check');if(hfView.entered)void houseFeedRead(hfView.token);return false;}
    if(key==='rivals.moderation.appeal_invalid'){toast(LF('rivals.ui.house_chat_appeal_empty','Write a few words about what happened.'),'i-x');return false;}
    toast(localizedFailure(error),'i-x');
    return false;
  }
}
/* A tap on a control refused for a reason the player can act on says the reason (the shared
   refusedTapReason hands every house-feed reason here, and each is a literal key). */
function houseFeedRefusedTap(node){
  const reason=String(node?.getAttribute?.('data-refused')||'');
  if(reason==='house-feed-deck-missing')toast(LF('rivals.ui.house_feed_save_needs_cards','You need all 8 cards to save this deck.'),'i-x');
  else if(reason==='house-feed-pick-deck')toast(LF('rivals.ui.house_feed_save_pick','Pick one of your decks to replace first.'),'i-x');
  else if(reason==='house-feed-asked')toast(LF('rivals.ui.house_feed_ask_already','You already asked for this card today.'),'i-x');
  else if(reason==='house-feed-requests-used')toast(LF('rivals.ui.house_feed_ask_used','No requests left today. They come back with the daily reset.'),'i-x');
  else if(reason==='house-feed-long')toast(LF('rivals.ui.house_chat_refused_too_long','That message is too long. Keep it to {max} characters.',{max:fmt(houseFeedChat().maxGraphemes)}),'i-x');
  else if(reason==='house-feed-wait')toast(houseChatWaitText(hfView.waitUntil-Date.now()),'i-x');
  else return false;
  return true;
}

/* ---- help: Give, card requests, shared decks (B11, B12, C10) ---- */
/* Give sends ONE copy per tap, each answered tap a fresh intent (D4), and a tap after a lost answer the
   same one again (RivalsAPI.giveHouseCard). The request moves on the answer; a refusal says which rule
   held it, in terms of the card and the player it was for. A push can draw the row again while the Give is out (the
   gift itself moving the bar, or another one), and the button of the new row was live: a tap on it for a second copy
   went out as the first one asked again, sounded as given and gave nothing (H1 audit, 2026-12-25). So the button waits
   on every row that draws it, until the Give is answered. */
const hfGiving=new Map();
function houseFeedGive(itemId){
  const id=houseWireId(itemId);
  if(id==null||hfGiving.has(id))return false;
  const out=houseFeedGiveSend(id);
  hfGiving.set(id,out);
  const over=()=>{if(hfGiving.get(id)===out)hfGiving.delete(id);};
  out.then(over,over);
  return out;
}
function houseFeedGivingHold(root){
  for(const [id,out] of hfGiving){
    const release=beginActionBusy(root?.querySelector('[data-act="hfgive:'+id+'"]'));
    if(release)out.then(release,release);
  }
}
async function houseFeedGiveSend(id){
  const owner=App.presentationOwner(),feed=houseFeedState(),item=feed.items.get(id);
  /* Midnight has passed and the watch has not drawn it yet: said and drawn at the tap. */
  if(item&&houseFeedRequestUnfilled(item)&&!houseFeedRequestOpen(item)&&!houseFeedIsSelf(item.actor)){
    houseFeedDayTurned();toast(houseFeedGiveRefusal('rivals.house.help.request_closed'),'i-x');return false;
  }
  if(!item||item.kind!=='card_request'||!houseFeedRequestOpen(item)||houseFeedIsSelf(item.actor))return false;
  /* The name stands alone in the sentence: a mark at its edge (_Max-) moved to the other end of it in Arabic, Persian
     and Hebrew (H1 audit, 2026-12-25). */
  const card=houseFeedCard(item.payload?.card_id),name=nameIsolate(houseFeedNameOf(item.actor));
  try{
    const answer=await RivalsAPI.giveHouseCard(id);
    hfGiving.delete(id);
    const given=answer?.card;
    const mine=given?houseFeedCard(given.card_id):null;
    /* Taken in its order like every other count of copies (H1 audit, 2026-12-25): written beside it, an inventory read
       sent before the Give and landing after it put the copy given back. */
    if(mine&&Number.isSafeInteger(Number(given.copies))&&answerTakes('card:'+mine.id,answer)){const progress=Store.get().cards?.[mine.id];if(progress)progress.owned=Math.max(0,Number(given.copies));}
    houseFeedAdopt(feed,answer,{arrive:false});
    window.HypeRivalsAudio?.trigger('meta.receipt_confirmed',{eventId:'house-give:'+id+':'+String(Number(answer?.item?.progress)||0)});
    if(answer?.upgrade_helped===true)toast(LF('rivals.ui.house_feed_helped_toast','You helped {name} upgrade {card}!',{name,card:card?card.n:''}),'i-check');
    return true;
  }catch(error){
    hfGiving.delete(id);
    const key=houseFeedErrorKey(error);
    const closed=key==='rivals.house.help.request_closed'||key==='rivals.house.help.card_maxed'||key==='rivals.house.help.recipient_limit';
    if(closed&&feed.items.has(id)){feed.items.set(id,{...feed.items.get(id),open:false});if(hfView.entered)houseFeedPatch([id],{arrive:false});}
    toast(houseFeedGiveRefusal(key,error,name,card),'i-x');
    void houseAfterRefusal(error,owner);
    return false;
  }
}
function houseFeedGiveRefusal(key,error,name,card){
  const cardName=card?card.n:'';
  if(key==='rivals.house.help.donor_floor')return LF('rivals.ui.house_feed_give_floor','You need your {card} copies for your own next upgrade, so you cannot give them yet.',{card:cardName});
  if(key==='rivals.house.help.no_copies')return LF('rivals.ui.house_feed_give_none','You have no {card} copies to give.',{card:cardName});
  if(key==='rivals.house.help.card_maxed')return LF('rivals.ui.house_feed_give_maxed','{name} already has enough {card} to max it.',{name,card:cardName});
  if(key==='rivals.house.help.recipient_limit')return LF('rivals.ui.house_feed_give_limit','{name} cannot get more cards of this rarity this week.',{name});
  if(key==='rivals.house.help.request_closed')return LF('rivals.ui.house_feed_give_closed','This request is already closed.');
  if(key==='rivals.house.help.self_give')return LF('rivals.ui.house_feed_give_self','You cannot fill your own request.');
  if(key==='rivals.house.help.restricted')return LF('rivals.ui.house_feed_give_restricted','Card gifts are paused on this account right now.');
  if(key==='rivals.house.not_member')return LF('rivals.ui.house_feed_not_member','You are not in this Clan any more.');
  return localizedFailure(error);
}
/* ---- Clan friendly battles: the taps ---- */
/* The boards and matches this chat has sent the player into, by request and stage, so a push, the hint after it and
   the answer of the tap that caused both enter once. A request whose board went back (the other seat never came)
   leaves the set, so the board it opens again is entered again. */
const hfFriendlyEntered=new Set();
/* One way in at a time for one friendly: the push and the answer of the tap that caused it join the entry that is out,
   because two mount a second versus card. The mark stays only when the entry got the player off the chat: a read the link
   lost, a board a sheet stood over, or a match that was not there leave the friendly to be entered again. */
const hfFriendlyEntering=new Map();
function houseFriendlyEnter(request,rivalTag,board,owner){
  const out=hfFriendlyEntering.get(request);
  if(out)return out;
  const key=request+':'+(board?'draft':'live');
  hfFriendlyEntered.add(key);
  const entry=Promise.resolve().then(()=>friendlyEnterHouse(request,rivalTag,board,owner)).then(outcome=>{
    hfFriendlyEntering.delete(request);
    if(outcome?.committed!==true||App.route==='house')hfFriendlyEntered.delete(key);
    return outcome;
  },error=>{hfFriendlyEntering.delete(request);hfFriendlyEntered.delete(key);throw error;});
  hfFriendlyEntering.set(request,entry);
  return entry;
}
/* An offer that has just become a running board or match, for a reader who plays it (houseFeedMerge). */
function houseFriendlyMoved(before,after){
  const status=String(after?.payload?.status||''),request=String(after?.payload?.request||'');
  if(!request)return false;
  if(status!=='live'&&status!=='draft'){hfFriendlyEntered.delete(request+':draft');hfFriendlyEntered.delete(request+':live');return false;}
  if(!before||String(before?.payload?.status||'')===status)return false;
  return houseFeedIsSelf(after.actor)||houseFeedIsSelf(after.payload?.taker);
}
/* The other seat's tap started this player's friendly while they watched the chat: they go in, as a Friends page
   carries both seats in. Only from the chat on screen, and once per board or match. The chat counts as on screen
   under a sheet too, so the tap has started the match (H1 audit, 2026-12-23 and 24): a sheet that is only looked at or
   chosen from (a profile, the actions of the chat or of a message, a picker, the menu) gives way, as the panels of the
   Friends page do, because the other seat waits on Setting up the match; a question the player is answering or a form
   being filled stays, and the match is entered once it closes. */
const HF_PANELS_THAT_YIELD='.pp-dialog,.pp-waiting,[data-fmode],.hf-sheet:not(.dlg-pinned),.house-menu,.house-invite-sheet,.house-member-sheet';
function houseFriendlyFollow(offers,tries=0){
  window.setTimeout(()=>{
    if(!hfView.entered||hfView.hidden||App.route!=='house')return;
    for(const offer of offers){
      const item=houseFeedState().items.get(houseFeedItemId(offer))||offer,payload=item.payload||{};
      const status=String(payload.status||''),request=String(payload.request||''),key=request+':'+status;
      if(!request||(status!=='live'&&status!=='draft')||hfFriendlyEntered.has(key)||hfFriendlyEntering.has(request))continue;
      if(ov.firstElementChild){
        if(!ov.querySelector(HF_PANELS_THAT_YIELD)){App.presentWhenFree('house-friendly-follow',()=>houseFriendlyFollow(offers,tries));return;}
        closeOverlay();
      }
      /* The other seat waits on this one, and no tap of this player is there to be made again: a lost read is asked twice more. */
      houseFriendlyEnter(request,houseFeedIsSelf(item.actor)?payload.taker:item.actor,status==='draft',App.presentationOwner()).catch(error=>{
        if(tries<2)window.setTimeout(()=>houseFriendlyFollow([offer],tries+1),1500);
        else toast(houseFriendlyRefusal(error),'i-x');
      });
      return;
    }
  },0);
}
/* A friendly hint (RivalsFriendlyChanged) while the chat is on screen: it reads its latest page, which carries the
   offer as it stands, in case the push of the offer did not reach this connection.
   Anywhere else in the app, a clanmate who tapped PLAY on the offer this player left in the chat waits on them, and the
   app told them nothing: the push is for a phone out of the game, and the Clan friendly is never on the Friends page. So
   it says who asks (play test, 2026-12-26). Friends from outside the Clan are on the button of Home, as ever. */
function houseFriendlyHinted(reason,peerTag){
  const token=hfView.token;
  if(!houseFeedEntryCurrent(token)||hfView.hidden){houseFriendlyCalled(reason,peerTag);return false;}
  void houseFeedRead(token);
  return true;
}
function houseFriendlyCalled(reason,peerTag){
  const name=reason==='nudge'?String(houseFeedPerson(friendlyTag(peerTag)).display_name||'').trim():'';
  if(!name||App.route==='match'||App.route==='rivalpair'||document.visibilityState==='hidden')return false;
  toast(L('rivals.ui.house_feed_friendly_asks',{name:nameIsolate(name)}),'i-chat');
  return true;
}
/* A pause or a mute ends by the clock and nothing is pushed for it, so with Chat left open its note stood in the place of
   the message box until the player went away and came back (H1b audit, 2026-12-25). Chat asks again once the end it was told
   has passed, and every five minutes under a mute, which names no end. */
const HOUSE_CHAT_MUTE_AGAIN_MS=300000;
function houseFeedPauseOver(){
  const chat=houseFeedChat(),muted=chat.mayRead&&chat.sendReason==='muted';
  if(!muted){
    const until=chat.mayRead&&chat.sendReason==='restricted'?houseFeedRestrictedUntil(chat):0;
    if(!(until>0&&houseFeedNow()>until))return false;
  }
  /* A stamp from before the phone clock was set back holds nothing up. */
  const now=Date.now(),last=Math.max(0,...[Number(houseFeedState().readAt)||0,hfView.pauseAsked].filter(at=>at<=now));
  if(now-last<(muted?HOUSE_CHAT_MUTE_AGAIN_MS:HOUSE_FRIENDLY_TICK_MS))return false;
  const token=hfView.token;hfView.pauseAsked=now;
  /* Still restricted: the end has moved, and the standing says to when. */
  void houseFeedRead(token).then(()=>{if(houseFeedEntryCurrent(token)&&houseFeedChat().sendReason==='restricted')void houseFeedLoadStanding(token);});
  return true;
}
/* An offer still waiting is drawn again when the minute its time is told in moves, or when its hour runs out. */
function houseFriendlyTick(){
  if(!hfView.entered||hfView.hidden)return;
  houseFeedPauseOver();
  const list=houseFeedList();
  if(!list)return;
  const due=[];
  for(const item of houseFeedState().items.values()){
    if(item.kind!=='friendly_offer')continue;
    const id=houseFeedItemId(item),node=list.querySelector('[data-hf-id="'+id+'"]');
    if(node&&node.getAttribute('data-hf-clock')!==houseFriendlyClock(item))due.push(id);
  }
  if(due.length)houseFeedPatchWhenFree(due);
}
function houseFriendlyDialog(){
  closeOverlay();
  friendlyModeDialog('');
  return true;
}
async function houseFriendlySend(mode){
  if(!FRIENDLY_MODES.includes(mode))return false;
  const owner=App.presentationOwner(),feed=houseFeedState();
  try{
    friendlyModeRowsHeld(true);
    const answer=await RivalsAPI.postHouseFriendly(mode);
    if(App.ownsInitiatingOverlay(owner))closeOverlay();else friendlyModeRowsHeld(false);
    houseFeedAdopt(feed,answer,{arrive:true,stick:true});
    toast(LF('rivals.ui.house_feed_friendly_sent','Friendly match sent to your Clan.'),'i-check');
    return true;
  }catch(error){
    friendlyModeRowsHeld(false);
    if(error?.retryable!==true&&App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(houseFriendlyRefusal(error),'i-x');
    void houseAfterRefusal(error,owner);
    return false;
  }
}
async function houseFriendlyPlay(itemId){
  const feed=houseFeedState(),id=houseWireId(itemId),item=id==null?null:feed.items.get(id);
  if(!item||item.kind!=='friendly_offer')return false;
  const presentation=App.presentationOwner(),token=hfView.token;
  try{
    const answer=await RivalsAPI.playHouseFriendly(id,item.payload?.mode);
    houseFeedAdopt(feed,answer,{arrive:true});
    /* Started (or already running), or its board open: in. A tap made on the chat always goes in; once the push of the
       same moment has taken the player off it, there is nothing left to do. */
    const request=answer.request,boardOpen=!answer.started&&String(answer.item?.payload?.status||'')==='draft';
    if(request&&(answer.started||boardOpen)){
      const key=request.id+':'+(boardOpen?'draft':'live'),onChat=hfView.entered&&App.route==='house';
      if(!onChat&&(hfFriendlyEntered.has(key)||App.route==='match'||App.route==='draft'))return true;
      return await houseFriendlyEnter(request.id,answer.rivalTag,boardOpen,presentation);
    }
    /* They are away: the tap told them to come back to this chat and tap Play, which the offer now says too. */
    if(answer.nudged&&houseFeedEntryCurrent(token))toast(LF('rivals.ui.told_them','{name} has been told you are waiting.',{name:nameIsolate(houseFeedNameOf(answer.rivalTag))}),'i-clock');
    return true;
  }catch(error){
    const away=friendlyRivalBusy(houseFeedErrorKey(error),error?.refusal?.reason,houseFeedNameOf(houseFeedIsSelf(item.actor)?item.payload?.taker:item.actor));
    toast(away||houseFriendlyRefusal(error),away?'i-clock':'i-x');
    if(houseFeedEntryCurrent(token))void houseFeedRead(token);
    return false;
  }
}
async function houseFriendlyCancel(itemId){
  const feed=houseFeedState(),id=houseWireId(itemId),item=id==null?null:feed.items.get(id);
  if(!item||item.kind!=='friendly_offer')return false;
  const token=hfView.token;
  try{
    const answer=await RivalsAPI.cancelHouseFriendly(id);
    houseFeedAdopt(feed,answer,{arrive:true});
    return true;
  }catch(error){
    toast(houseFriendlyRefusal(error),'i-x');
    if(houseFeedEntryCurrent(token))void houseFeedRead(token);
    return false;
  }
}
/* An offer somebody else took first, or one that has ended, is said in the chat's own words; every other refusal is
   the Friends page's (a block, a match already running, a busy player) or the Clan's. */
function houseFriendlyRefusal(error){
  const key=houseFeedErrorKey(error);
  if(key==='rivals.house.request_not_found')return LF('rivals.ui.house_feed_friendly_gone','This friendly match is no longer open.');
  if(key==='rivals.house.not_member')return LF('rivals.ui.house_feed_not_member','You are not in this Clan any more.');
  return localizedFailure(error);
}
/* Today in UTC, by the server clock the last read carried (B1: requests reset with the daily rewards). */
function houseFeedDay(utc=houseFeedNow()){return Math.floor((Number(utc)||0)/86400000);}
function houseFeedMyRequestsToday(){
  const feed=houseFeedState(),day=houseFeedDay();
  return [...feed.items.values()].filter(item=>item.kind==='card_request'&&houseFeedIsSelf(item.actor)&&houseFeedDay(item.created_utc)===day);
}
/* The card requests this player has made today, kept on the device per player (H1 audit, 2026-12-23). They were
   counted from the messages the Chat holds, and it opens on the newest page alone: once a Clan had written a page
   since the morning, a player with no requests left read three left, picked a card and was refused. The server counts
   a day of requests in every Clan, so these outlive a change of Clan too. */
const HOUSE_ASKS_KEY='hr_house_asks';
let houseAsksHeld=null;
function houseAsksToday(){
  const player=commercePlayerId(),key=player?HOUSE_ASKS_KEY+':'+player:'',day=houseFeedDay();
  if(!houseAsksHeld||houseAsksHeld.key!==key){
    let kept=null;
    if(key){try{kept=JSON.parse(localStorage.getItem(key)||'null');}catch(_){/* private mode */}}
    houseAsksHeld={key,day:Number(kept?.day)||0,ids:Array.isArray(kept?.ids)?kept.ids.map(String).slice(0,HOUSE_REQUESTS_PER_DAY):[],used:kept?.used===true};
  }
  if(houseAsksHeld.day!==day)houseAsksHeld={key,day,ids:[],used:false};
  return houseAsksHeld;
}
function houseAsksStore(held){if(held.key){try{localStorage.setItem(held.key,JSON.stringify({day:held.day,ids:held.ids,used:held.used}));}catch(_){/* private mode */}}}
function houseAsksKeep(item){
  const held=houseAsksToday(),id=String(item.id);
  if(houseFeedDay(item.created_utc)!==held.day||held.ids.includes(id))return;
  held.ids.push(id);houseAsksStore(held);
}
/* The server said the day is used up: requests made on another device count as well. It says until when, so a refusal
   that lands after the day it was about has ended says nothing about today (H1 audit, 2026-12-25). */
function houseAsksUsedUp(until){
  if(Number(until)>0&&Number(until)<=houseFeedNow())return;
  const held=houseAsksToday();if(!held.used){held.used=true;houseAsksStore(held);}
}
function houseAsksLeft(){
  const held=houseAsksToday(),ids=new Set(held.ids);
  for(const item of houseFeedMyRequestsToday())ids.add(String(item.id));
  return held.used?0:Math.max(0,HOUSE_REQUESTS_PER_DAY-ids.size);
}
/* The sheet behind the Help button: ask for a card, share a deck, and for Elders and above the slow
   mode switch (B2). */
function houseFeedHelpSheet(){
  const left=houseAsksLeft();
  const slow=houseFeedState().slowMode===true;
  const row=(act,icon,title,sub)=>'<button type="button" class="hf-sheet-row" data-act="'+act+'">'+svg(icon,'hf-sheet-icon','')+'<span class="hf-sheet-text"><span class="hf-sheet-title">'+esc(title)+'</span>'+(sub?'<span class="hf-sheet-sub">'+esc(sub)+'</span>':'')+'</span>'+svg('i-chev','hf-sheet-chev','')+'</button>';
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet',role:'dialog','aria-modal':'true','aria-labelledby':'hf-help-title'});
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-help-title">'+esc(LF('rivals.ui.house_feed_help_title','Clan actions'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +row('hffriendly','i-rivals',LF('rivals.ui.house_feed_friendly','Friendly match'),LF('rivals.ui.house_feed_friendly_sub','Any clanmate can join.'))
    +row('hfask','i-request',LF('rivals.ui.house_feed_ask','Ask for a card'),LF('rivals.ui.house_feed_ask_left','Requests left today: {count}',{count:fmt(left)}))
    +row('hfshare','i-deck-share',LF('rivals.ui.house_feed_share','Share a deck'),LF('rivals.ui.house_feed_share_sub','Clanmates can save it.'))
    +(houseFeedIsElder()?row('hfslow:'+(slow?'0':'1'),'i-clock',slow?LF('rivals.ui.house_chat_slow_turn_off','Turn off slow mode'):LF('rivals.ui.house_chat_slow_turn_on','Turn on slow mode'),LF('rivals.ui.house_chat_slow_sub','One message every 30 seconds. Elders and above are exempt.')):'');
  node.appendChild(d);overlay(node);
  return true;
}
/* The card-request picker (B11): commons and rares the player has unlocked and not maxed, each asked
   for at most once a day, three requests a day in all. The server holds every one of these rules;
   the picker only says them before the tap. */
function houseFeedRequestPickerHtml(){
  const left=houseAsksLeft();
  const open=new Set(houseFeedMyRequestsToday().filter(houseFeedRequestOpen).map(item=>Number(item.payload?.card_id)));
  const cards=CARDS.filter(card=>card.r==='C'||card.r==='R').map(enrichCard).filter(card=>card.unlocked&&!card.maxed)
    .sort((a,b)=>(RAR[a.r].rank-RAR[b.r].rank)||String(a.n).localeCompare(String(b.n),activeLocale()));
  const tile=card=>{
    const already=open.has(card.num),refusal=already?'house-feed-asked':(left<=0?'house-feed-requests-used':'');
    return '<button type="button" class="hf-pick" data-act="hfaskcard:'+card.num+'"'+(refusal?' aria-disabled="true" data-refused="'+refusal+'"':'')+' style="--rc:'+card.rc+';">'
      +'<span class="hf-pick-art'+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'4.4rem')+' alt=""'+CARD_ART_DEFER+'>'+CardKit.frame(card.r)+'</span>'
      +'<span class="hf-pick-name">'+esc(card.n)+'</span>'
      +'<span class="hf-pick-meta num" data-busyface="1">'+ltrNumbers(esc(already?LF('rivals.ui.house_feed_ask_asked','Asked'):card.copyText))+'</span></button>';
  };
  /* The daily allowance stays together, whichever side of the divider a locale puts it on. */
  const note=LF('rivals.ui.house_feed_ask_note','Unlocked Commons & Rares · {count} left today',{count:HOUSE_RICH_A})
    .split(' · ').map(part=>part.includes(HOUSE_RICH_A)
      ?'<strong class="hf-requests-left">'+houseRich(part,[[HOUSE_RICH_A,esc(fmt(left))]])+'</strong>'
      :'<span>'+esc(part)+'</span>').join(' ');
  return '<div class="hf-sheet-head"><span id="hf-ask-title">'+esc(LF('rivals.ui.house_feed_ask','Ask for a card'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<p class="hf-sheet-note">'+note+'</p>'
    +(cards.length?'<div class="hf-pick-grid">'+cards.map(tile).join('')+'</div>':'<p class="hf-sheet-empty">'+esc(LF('rivals.ui.house_feed_ask_none','No cards to ask for right now.'))+'</p>');
}
function houseFeedRequestPicker(){
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet hf-picker',role:'dialog','aria-modal':'true','aria-labelledby':'hf-ask-title'});
  d.innerHTML=houseFeedRequestPickerHtml();
  node.appendChild(d);overlay(node);
  return true;
}
/* The picker in place, for what an answer changed under it: no entrance, and the finger or the keyboard where it was. */
function houseFeedRequestPickerRedraw(){
  const picker=ov.querySelector('.hf-picker');
  if(!picker)return;
  const act=document.activeElement?.getAttribute?.('data-act'),top=picker.scrollTop;
  picker.innerHTML=houseFeedRequestPickerHtml();
  wireActionAccessibility(picker);hydrateArt(picker);
  picker.scrollTop=top;
  if(act)picker.querySelector('[data-act="'+CSS.escape(act)+'"]')?.focus({preventScroll:true});
}
/* A sheet that sends what is picked and closes takes one pick at a time (H1 audit, 2026-12-25): the tile tapped waits,
   and the others stayed live, so a second tap while the answer was out spent another of the three requests of the day,
   or shared a second deck. */
const hfPicked=new WeakSet();
function houseFeedSheetPick(send){
  const sheet=ov.firstElementChild;
  if(!sheet||hfPicked.has(sheet))return false;
  hfPicked.add(sheet);
  return send().finally(()=>{hfPicked.delete(sheet);});
}
async function houseFeedRequestCard(cardId){
  const owner=App.presentationOwner(),feed=houseFeedState(),card=houseFeedCard(Number(cardId));
  if(!card)return false;
  try{
    const answer=await RivalsAPI.requestHouseCard(card.num);
    houseFeedAdopt(feed,answer,{arrive:true,stick:true});
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_ask_sent','Request sent. Clanmates can give you {card} now.',{card:card.n}),'i-check');
    if(hfView.entered)houseFeedScrollToBottom();
    return true;
  }catch(error){
    const key=houseFeedErrorKey(error);
    /* The sheet stays up under the refusal, and it went on reading three left. */
    if(key==='rivals.house.help.daily_limit'){houseAsksUsedUp(error?.refusal?.available_utc);if(App.ownsInitiatingOverlay(owner))houseFeedRequestPickerRedraw();}
    if(key==='rivals.house.help.daily_limit')toast(LF('rivals.ui.house_feed_ask_used','No requests left today. They come back with the daily reset.'),'i-x');
    else if(key==='rivals.house.help.already_requested')toast(LF('rivals.ui.house_feed_ask_already','You already asked for this card today.'),'i-x');
    else if(key==='rivals.house.help.recipient_limit')toast(LF('rivals.ui.house_feed_ask_limit','You cannot receive more cards of this rarity this week.'),'i-x');
    else if(key==='rivals.house.help.card_maxed')toast(LF('rivals.ui.house_feed_ask_maxed','You already have enough copies to max {card}.',{card:card.n}),'i-x');
    else if(key==='rivals.house.help.card_invalid')toast(LF('rivals.ui.house_feed_ask_invalid','You can ask only for commons and rares you have unlocked.'),'i-x');
    else if(key==='rivals.house.help.restricted')toast(LF('rivals.ui.house_feed_give_restricted','Card gifts are paused on this account right now.'),'i-x');
    else toast(localizedFailure(error),'i-x');
    void houseAfterRefusal(error,owner);
    return false;
  }
}
function houseFeedDeckLabel(row,index){return LF('rivals.ui.deck_number','Deck {number}',{number:fmt(Number(row?.loadout_id)||index+1)});}
function houseFeedDeckStripHtml(ids,size){return '<span class="hf-deck-strip">'+ids.map(id=>{const card=CARD_BY_ID[id];return card?houseFeedThumbHtml(card.num,size,false):'';}).join('')+'</span>';}
/* Share a deck: one of the player own saved decks, the eight cards and nothing typed (B12). */
async function houseFeedShareDeckPicker(){
  const owner=App.presentationOwner();
  if(!loadoutRowsOf().length){try{adoptLoadoutsProjection(await RawAPI.getLoadouts());}catch(error){toast(localizedFailure(error),'i-x');return false;}}
  const rows=loadoutRowsOf(),active=activeLoadoutIdOf();
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet',role:'dialog','aria-modal':'true','aria-labelledby':'hf-share-title'});
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-share-title">'+esc(LF('rivals.ui.house_feed_share','Share a deck'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +rows.map((row,index)=>'<button type="button" class="hf-deck-row" data-act="hfsharedeck:'+esc(String(row.loadout_id))+'"><span class="hf-deck-row-head" data-busyface="1">'+esc(houseFeedDeckLabel(row,index))
      +(sameLoadoutId(row.loadout_id,active)?'<span class="hf-tag">'+esc(LF('rivals.ui.deck_active','Active deck'))+'</span>':'')+'</span>'
      +houseFeedDeckStripHtml(deckCardsOf(row.loadout_id),'1.8rem')+'</button>').join('');
  if(App.ownsPresentation(owner)){node.appendChild(d);overlay(node);}
  return true;
}
async function houseFeedShareDeck(loadoutId){
  const owner=App.presentationOwner(),feed=houseFeedState();
  try{
    /* After the changes of the decks that are out: the server shares what the slot holds when it answers, and a card
       dropped into the deck a moment before was still on its way there (round 3 audit, 2026-12-25). It waits for them and
       stands in no line itself: a match waits for that line, and a share changes no deck. */
    await deckChangesSettled(loadoutId);
    const answer=await RivalsAPI.shareHouseDeck(Number(loadoutId)||loadoutId);
    houseFeedAdopt(feed,answer,{arrive:true,stick:true});
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_share_done','Deck shared with your Clan.'),'i-check');
    if(hfView.entered)houseFeedScrollToBottom();
    return true;
  }catch(error){
    toast(houseFeedErrorKey(error)==='rivals.house.deck.invalid'?LF('rivals.ui.house_feed_share_invalid','That deck cannot be shared right now.'):localizedFailure(error),'i-x');
    void houseAfterRefusal(error,owner);
    return false;
  }
}
/* ---- Save a shared deck (B12, D3): replace one of the player own decks with that deck version, or
   save it as a new deck in the lowest free slot while fewer than the limit exist. A 409 reads the decks
   again and draws what the server holds; it never tries the next slot, which would hand one tap two
   decks. Missing cards are drawn locked with the arena that unlocks them, and both saves are refused
   until every card is owned. Both are changes of a deck like those of Collection and go the way of theirs
   (H1 audit, 2026-12-25): one at a time, in the order asked (queueDeckOperation), and a save whose answer
   was lost is looked up in the decks (setDeck, createDeck) before it is called a failure. ---- */
const hfSave={itemId:null,pick:null,out:null};
function houseFeedSaveCards(item){return (Array.isArray(item?.payload?.cards)?item.payload.cards:[]).map(houseFeedCard).filter(Boolean);}
function houseFeedSaveDialogHtml(item){
  const cards=houseFeedSaveCards(item),missing=cards.filter(card=>!Store.get().cards?.[card.id]?.unlocked);
  const rows=loadoutRowsOf(),active=activeLoadoutIdOf(),max=maxLoadoutsOf(),free=nextFreeLoadoutId();
  const picked=rows.find(row=>sameLoadoutId(row.loadout_id,hfSave.pick));
  const refuse=refusal=>' aria-disabled="true" data-refused="'+refusal+'"';
  const replaceRefusal=missing.length?'house-feed-deck-missing':(picked?'':'house-feed-pick-deck');
  const replaceLabel=picked?LF('rivals.ui.house_feed_save_replace','Replace {deck}',{deck:houseFeedDeckLabel(picked,rows.indexOf(picked))}):LF('rivals.ui.house_feed_save_replace_pick','Replace a deck');
  return '<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span><div class="dlg-head" id="hf-save-title">'+esc(LF('rivals.ui.house_feed_save_title','Save shared deck'))+'</div>'
    +'<p class="hf-dialog-sub">'+houseFeedLine(LF('rivals.ui.house_feed_save_from','Shared by {name}'),{name:houseFeedNameHtml(item.actor)})+'</p>'
    +'<div class="hf-save-cards">'+cards.map(card=>houseFeedThumbHtml(card.num,'2.2rem',missing.includes(card))).join('')+'</div>'
    +(missing.length?'<ul class="hf-save-missing">'+missing.map(card=>{const rich=enrichCard(CARD_BY_ID[card.id]);return '<li>'+svg('i-lock','','')+'<span><span class="hf-strong">'+esc(card.n)+'</span> · '+unlocksAtArenaHtml(rich.divName,rich.unlockTrophy)+'</span></li>';}).join('')+'</ul>':'')
    +'<div class="hf-save-label">'+esc(LF('rivals.ui.house_feed_save_pick_label','Pick a deck to replace'))+'</div>'
    +'<div class="hf-save-decks" role="radiogroup" aria-labelledby="hf-save-title">'+rows.map((row,index)=>{const on=sameLoadoutId(row.loadout_id,hfSave.pick);
      return '<button type="button" class="hf-deck-row'+(on?' hf-on':'')+'" role="radio" aria-checked="'+(on?'true':'false')+'" data-act="hfsavepick:'+esc(String(row.loadout_id))+'"><span class="hf-deck-row-head">'+esc(houseFeedDeckLabel(row,index))
        +(sameLoadoutId(row.loadout_id,active)?'<span class="hf-tag">'+esc(LF('rivals.ui.deck_active','Active deck'))+'</span>':'')+(on?svg('i-check','hf-deck-row-check',''):'')+'</span>'
        +houseFeedDeckStripHtml(deckCardsOf(row.loadout_id),'1.6rem')+'</button>';}).join('')+'</div>'
    +'<div class="hf-dialog-actions hf-save-actions">'
    +'<button type="button" class="btn btn-gold hf-save-replace" data-act="hfsavereplace"'+(replaceRefusal?refuse(replaceRefusal):'')+'><span>'+esc(replaceLabel)+'</span></button>'
    +(free!=null
      ?'<button type="button" class="btn hf-btn-sky hf-save-new" data-act="hfsavenew"'+(missing.length?refuse('house-feed-deck-missing'):'')+'><span>'+esc(LF('rivals.ui.house_feed_save_new','Save as a new deck'))+'</span><span class="hf-save-used num">'+esc(LF('rivals.ui.house_feed_save_used','{count} of {max} used',{count:fmt(rows.length),max:fmt(max)}))+'</span></button>'
      :'<p class="hf-save-full">'+esc(LF('rivals.ui.house_feed_save_full','All {max} deck slots are in use. Pick one to replace.',{max:fmt(max)}))+'</p>')
    +'</div>';
}
function houseFeedSaveRedraw(){
  const dialog=ov.querySelector('.hf-save-dialog');
  if(!dialog)return false;
  const item=houseFeedState().items.get(hfSave.itemId);
  if(!item){closeOverlay();return false;}
  dialog.innerHTML=houseFeedSaveDialogHtml(item);
  wireActionAccessibility(dialog);hydrateArt(dialog);
  return true;
}
async function houseFeedSaveDialog(itemId){
  const owner=App.presentationOwner(),id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||item.kind!=='shared_deck'||houseFeedSaveCards(item).length!==8)return false;
  if(!loadoutRowsOf().length){try{adoptLoadoutsProjection(await RawAPI.getLoadouts());}catch(error){toast(localizedFailure(error),'i-x');return false;}}
  hfSave.itemId=id;hfSave.pick=null;
  const node=houseFeedScrim('scrim');
  const d=el('div',{class:'dialog dlg-headed hf-dialog hf-save-dialog',role:'dialog','aria-modal':'true','aria-labelledby':'hf-save-title'});
  d.innerHTML=houseFeedSaveDialogHtml(item);
  if(App.ownsPresentation(owner)){node.appendChild(d);overlay(node,{dismissible:true});}
  return true;
}
function houseFeedSavePick(loadoutId){
  /* The dialog drawn again would take the busy mark of the save that is out, and with it all that holds the dialog. */
  if(ov.querySelector('.hf-save-dialog ['+BUSY_ATTR+']'))return false;
  if(!loadoutRowsOf().some(row=>sameLoadoutId(row.loadout_id,loadoutId)))return false;
  hfSave.pick=loadoutId;
  const focusedAct=document.activeElement?.getAttribute?.('data-act');
  houseFeedSaveRedraw();
  if(focusedAct)ov.querySelector('[data-act="'+CSS.escape(focusedAct)+'"]')?.focus({preventScroll:true});
  return true;
}
async function houseFeedSaveReplace(){
  const owner=App.presentationOwner(),item=houseFeedState().items.get(hfSave.itemId),row=loadoutRowsOf().find(entry=>sameLoadoutId(entry.loadout_id,hfSave.pick));
  if(!item||!row)return false;
  const cards=houseFeedSaveCards(item);
  if(cards.length!==8||cards.some(card=>!Store.get().cards?.[card.id]?.unlocked))return false;
  const label=houseFeedDeckLabel(row,loadoutRowsOf().indexOf(row));
  try{
    await queueDeckOperation(()=>RivalsAPI.setDeck(cards.map(card=>card.id),row.loadout_id));
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_save_done','Saved to {deck}.',{deck:label}),'i-check');
    return true;
  }catch(error){
    /* setDeck has already read the decks again on a stale version; the dialog draws what it found. */
    if(App.ownsInitiatingOverlay(owner))houseFeedSaveRedraw();
    toast(localizedFailure(error),'i-x');
    return false;
  }
}
async function houseFeedSaveNew(){
  const owner=App.presentationOwner(),item=houseFeedState().items.get(hfSave.itemId),slot=nextFreeLoadoutId();
  if(!item)return false;
  const cards=houseFeedSaveCards(item).map(card=>card.id);
  if(cards.length!==8||cards.some(id=>!Store.get().cards?.[id]?.unlocked))return false;
  if(slot==null){toast(LF('rivals.ui.house_feed_save_full','All {max} deck slots are in use. Pick one to replace.',{max:fmt(maxLoadoutsOf())}),'i-x');return false;}
  /* One new deck a shared deck, however often it is asked for while the first save is out: a tap on a deck to replace
     draws the dialog again, and Save as a new deck stood there with nothing to say it was already on its way. */
  const key=stableScope(cards);
  if(hfSave.out?.key!==key){
    const out=hfSave.out={key,made:queueDeckOperation(()=>RivalsAPI.createDeck(null,cards))},over=()=>{if(hfSave.out===out)hfSave.out=null;};
    out.made.then(over,over);
  }
  let made;
  try{made=await hfSave.out.made;}
  catch(error){
    if(App.ownsInitiatingOverlay(owner))houseFeedSaveRedraw();
    toast(localizedFailure(error),'i-x');
    return false;
  }
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(LF('rivals.ui.house_feed_save_done','Saved to {deck}.',{deck:LF('rivals.ui.deck_number','Deck {number}',{number:fmt(made)})}),'i-check');
  return true;
}

/* ---- message actions (B2, B16) ---- */
function houseFeedSheetRow(act,icon,title,danger){return '<button type="button" class="hf-sheet-row'+(danger?' hf-danger':'')+'" data-act="'+act+'">'+svg(icon,'hf-sheet-icon','')+'<span class="hf-sheet-text"><span class="hf-sheet-title">'+esc(title)+'</span></span></button>';}
async function houseFeedMessageActions(itemId){
  const owner=App.presentationOwner(),id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||item.kind!=='chat'||(item.state&&item.state!=='published'))return false;
  const self=houseFeedIsSelf(item.actor),elder=houseFeedIsElder();
  if(self&&!elder)return false;
  /* An Elder deciding what they may do to someone needs that player role; the Members view may have
     read it already, and otherwise it is read once, now. */
  if(elder&&!self&&!houseFeedRoleOf(item.actor)&&!(hfView.roles instanceof Map&&Date.now()-hfView.rolesAt<60000)){await houseFeedLoadRoles();if(!App.ownsPresentation(owner))return false;}
  const name=houseFeedNameOf(item.actor),slow=houseFeedState().slowMode===true;
  const rows=[];
  if(!self){
    rows.push(houseFeedSheetRow('hfprofile:'+esc(String(item.actor)),'i-user',L('rivals.ui.profile')));
    rows.push(houseFeedSheetRow('hfreport:'+id,'i-warn',L('rivals.ui.report_rival')));
    rows.push(houseFeedSheetRow('hfblockask:'+id,'i-block',L('rivals.ui.block')));
  }
  if(elder)rows.push(houseFeedSheetRow('hfslow:'+(slow?'0':'1'),'i-clock',slow?LF('rivals.ui.house_chat_slow_turn_off','Turn off slow mode'):LF('rivals.ui.house_chat_slow_turn_on','Turn on slow mode')));
  if(houseFeedMayModerate(item))rows.push(houseFeedSheetRow('hfdelask:'+id,'i-x',LF('rivals.ui.house_chat_delete','Delete message'),true));
  if(!self&&houseFeedMayMute(item.actor))rows.push(houseMemberMutedUntil(item.actor)
    ?houseFeedSheetRow('hfunmute:'+esc(String(item.actor)),'i-chat',LF('rivals.ui.house_chat_unmute','Unmute'))
    :houseFeedSheetRow('hfmuteask:'+id,'i-chat-off',LF('rivals.ui.house_chat_mute','Mute for {hours} hours',{hours:fmt(HOUSE_MUTE_HOURS)}),true));
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet',role:'dialog','aria-modal':'true','aria-labelledby':'hf-msg-title'});
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-msg-title"><bdi>'+esc(self?LF('rivals.ui.house_chat_your_message','Your message'):name)+'</bdi></span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<p class="hf-sheet-quote"><bdi dir="auto">'+esc(String(item.text||''))+'</bdi></p>'+rows.join('');
  if(App.ownsPresentation(owner)){node.appendChild(d);overlay(node);}
  return true;
}
function houseFeedReportSheet(itemId){
  const id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item)return false;
  const node=houseFeedScrim('scrim bottom');
  /* Pinned (QA 2026-10-03, PQA-106): the question and its close control head the sheet and the
     reasons scroll under them, so the way out stays in reach while the lower reasons are read. */
  const d=el('div',{class:'sheet hf-sheet dlg-pinned',role:'dialog','aria-modal':'true','aria-labelledby':'hf-report-title'});
  d.innerHTML='<div class="hf-sheet-head dlg-top"><span id="hf-report-title">'+esc(LF('rivals.ui.house_chat_report_title','Report a message'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<div class="dlg-body hf-sheet-body">'
    +'<p class="hf-sheet-note">'+esc(LF('rivals.ui.house_chat_report_note','Choose a reason. Reporting hides the message for you. A moderator or safety check decides who else can see it.'))+'</p>'
    +HOUSE_CHAT_REPORT_REASONS.map(reason=>'<button type="button" class="hf-sheet-row hf-reason" data-act="hfreportgo:'+id+':'+reason+'"><span class="hf-sheet-text"><span class="hf-sheet-title">'+esc(houseFeedReportReasonWord(reason))+'</span></span>'+svg('i-chev','hf-sheet-chev','')+'</button>').join('')
    +'<button type="button" class="hf-link hf-rules" data-act="hfrules">'+esc(LF('rivals.ui.house_chat_rules','Community rules'))+'</button>'
    +'</div>';
  node.appendChild(d);overlay(node);
  return true;
}
/* A message the server keeps no longer (its author deleted the account, or it is older than the window) leaves the
   stream with the sentence that says so: no push names it again. */
function houseFeedLost(error,id){
  if(houseFeedErrorKey(error)!=='rivals.house.chat.item_not_found')return false;
  if(houseFeedState().items.delete(id)&&hfView.entered)houseFeedDrop([id]);
  return true;
}
/* A reported message disappears at once for the player who reported it (B16); the next read agrees,
   because the server filters what a player reported. */
async function houseFeedReport(arg){
  const owner=App.presentationOwner(),parts=String(arg||'').split(':'),id=houseWireId(parts[0]),reason=parts[1]||'';
  if(id==null||!HOUSE_CHAT_REPORT_REASONS.includes(reason))return false;
  try{await RivalsAPI.reportHouseChat(id,reason);}
  catch(error){
    if(houseFeedErrorKey(error)!=='rivals.house.report.duplicate'){
      toast(localizedFailure(error),'i-x');
      if(houseFeedLost(error,id)&&App.ownsInitiatingOverlay(owner))closeOverlay();
      return false;
    }
  }
  const feed=houseFeedState();
  if(feed.items.delete(id)&&hfView.entered)houseFeedDrop([id]);
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(L('rivals.ui.report_rival_done'),'i-check');
  return true;
}
function houseFeedConfirm(title,sub,act,confirmLabel,context={}){
  const node=houseFeedScrim('scrim');
  const d=el('div',{class:'dialog hf-dialog hf-confirm',role:'dialog','aria-modal':'true','aria-labelledby':'hf-confirm-title'});
  d.innerHTML=(context.actor?'<div class="house-confirm-emblem" aria-hidden="true">'+houseFeedFaceHtml(context.actor)+'</div>':'')
    +'<div class="hf-confirm-title" id="hf-confirm-title">'+title+'</div>'
    +(context.quote?'<p class="hf-sheet-quote"><bdi dir="auto">'+esc(context.quote)+'</bdi></p>':'')
    +(sub?'<p class="hf-dialog-sub">'+esc(sub)+'</p>':'')
    +'<div class="hf-dialog-actions">'+friendlyGhostButton('closeov','',L('rivals.ui.cancel'),'flex:1.3;')+friendlyGoldButton(act,'',confirmLabel,'flex:1;')+'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
  return true;
}
/* Block is the game own block (the friendly block route), confirmed with its own words; from the Feed
   it stays on the Feed and takes the player's messages off it at once. A block hides messages only, on the server
   too: what else the player did came back with the next read, under a New button (play test, 2026-12-26). */
function houseFeedBlockAsk(itemId){
  const item=houseFeedState().items.get(houseWireId(itemId));
  if(!item||houseFeedIsSelf(item.actor))return false;
  return houseFeedConfirm(esc(L('rivals.ui.block_confirm',{name:nameIsolate(houseFeedNameOf(item.actor))})),L('rivals.ui.block_confirm_sub'),'hfblock:'+esc(String(item.actor)),L('rivals.ui.block'),{actor:item.actor});
}
async function houseFeedBlock(tag){
  const owner=App.presentationOwner(),target=String(tag||'');
  if(!target||houseFeedIsSelf(target))return false;
  try{await RivalsAPI.blockFriendly(target);}catch(error){if(!houseLinkFailure(error)&&App.ownsInitiatingOverlay(owner))closeOverlay();toast(localizedFailure(error),'i-x');return false;}
  const feed=houseFeedState(),gone=[];
  for(const [id,item] of feed.items)if(item.kind==='chat'&&String(item.actor||'').toLowerCase()===target.toLowerCase()){feed.items.delete(id);gone.push(id);}
  if(gone.length&&hfView.entered)houseFeedDrop(gone);
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(LF('rivals.ui.house_chat_blocked','Blocked. Their messages are gone from your feed.'),'i-check');
  return true;
}
function houseFeedDeleteAsk(itemId){
  const id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||!houseFeedMayModerate(item))return false;
  return houseFeedConfirm(esc(LF('rivals.ui.house_chat_delete_confirm','Delete this message?')),LF('rivals.ui.house_chat_delete_sub','It is removed for everyone in the Clan.'),'hfdel:'+id,LF('rivals.ui.house_chat_delete_yes','Delete'),{quote:item.text});
}
async function houseFeedDelete(itemId){
  const owner=App.presentationOwner(),id=houseWireId(itemId);
  if(id==null)return false;
  try{await RivalsAPI.deleteHouseChat(id);}
  catch(error){if(!houseLinkFailure(error)&&App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');houseFeedLost(error,id);void houseAfterRefusal(error,owner);return false;}
  const feed=houseFeedState(),item=feed.items.get(id);
  if(item){const next={...item,state:'removed'};delete next.text;feed.items.set(id,next);if(hfView.entered)houseFeedPatch([id],{arrive:false});}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(LF('rivals.ui.house_chat_deleted','Message deleted.'),'i-check');
  return true;
}
function houseFeedMuteAsk(itemId){
  const item=houseFeedState().items.get(houseWireId(itemId));
  if(!item||!houseFeedMayMute(item.actor))return false;
  return houseFeedMuteConfirm(String(item.actor));
}
function houseFeedMuteConfirm(target){
  const hours=fmt(HOUSE_MUTE_HOURS);
  return houseFeedConfirm(houseFeedLine(LF('rivals.ui.house_chat_mute_confirm','Mute {name}?'),{name:houseFeedNameHtml(target)}),
    LF('rivals.ui.house_chat_mute_sub','No messages in this Clan for {hours} hours.',{hours}),'hfmute:'+esc(target),
    LF('rivals.ui.house_chat_mute_yes','Mute for {hours} hours',{hours}),{actor:target});
}
async function houseFeedMute(tag){
  const owner=App.presentationOwner(),target=String(tag||'');
  if(!target)return false;
  let answer;
  try{answer=await RivalsAPI.muteHouseMember(target);}
  catch(error){if(!houseLinkFailure(error)&&App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');void houseAfterRefusal(error,owner);return false;}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  houseMemberMuteAdopt(target,answer?.muted_until_utc);
  toast(LF('rivals.ui.house_chat_muted','{name} is muted until {time}.',{name:nameIsolate(houseFeedNameOf(target)),time:houseFeedTimeText(answer?.muted_until_utc)}),'i-check');
  return true;
}
/* A House mute ends early only by an Elder (QA PQA-103, owner approved 2026-10-03): leaving and coming
   back no longer ends one, so the Elder tools lift it in words of their own. The server decides by the
   rule a mute takes and answers a member with nothing running as lifted. Acts at once, as a promotion
   does, because lifting a mute is its own undo. */
async function houseFeedUnmute(tag){
  const owner=App.presentationOwner(),target=String(tag||'');
  if(!target||houseFeedIsSelf(target))return false;
  try{await RivalsAPI.unmuteHouseMember(target);}
  catch(error){if(!houseLinkFailure(error)&&App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');void houseAfterRefusal(error,owner);return false;}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  houseMemberMuteAdopt(target,null);
  toast(LF('rivals.ui.house_chat_unmuted','{name} can send messages in this Clan again.',{name:nameIsolate(houseFeedNameOf(target))}),'i-check');
  return true;
}
/* When the roster the client holds says a member mute ends (muted_until_utc, sent to an Elder and
   above only), or 0 while none runs. */
function houseMemberMutedUntil(tag){
  const key=String(tag||'').toLowerCase(),rows=Runtime.houseMembers?.mine?.members;
  const row=key&&Array.isArray(rows)?rows.find(member=>String(member?.public_tag||'').toLowerCase()===key):null;
  const until=Number(row?row.muted_until_utc:hfView.muted instanceof Map?hfView.muted.get(key):undefined);
  return Number.isFinite(until)&&until>houseFeedNow()?until:0;
}
/* What a mute or an unmute answered, written onto the roster the client holds: the next sheet is right
   before the next read of the roster. */
function houseMemberMuteAdopt(tag,until){
  const key=String(tag||'').toLowerCase(),rows=Runtime.houseMembers?.mine?.members;
  const row=key&&Array.isArray(rows)?rows.find(member=>String(member?.public_tag||'').toLowerCase()===key):null;
  const end=Number(until),running=Number.isFinite(end)&&end>0;
  if(!key)return false;
  if(!(hfView.muted instanceof Map))hfView.muted=new Map();
  if(running)hfView.muted.set(key,end);else hfView.muted.delete(key);
  if(!row)return false;
  if(running)row.muted_until_utc=end;else delete row.muted_until_utc;
  return true;
}
/* The mute row of the member actions sheet the House tab draws (B2, B16): one action row muting that
   member in this House for 24 hours when the role acting may mute them, or the empty string. An Elder
   and above mute a lower role (so a Leader anyone), nobody mutes themselves, and a member whose role
   is not known is not offered. actorRole is the role of the player acting, defaulting to their role
   in this House; the server decides in the write. The row is the tab own row markup, so it sits in
   the sheet as one of its actions. */
function houseMuteActionHtml(member,actorRole){
  const tag=String(member?.public_tag||'');
  if(!tag||member?.is_self===true||houseFeedIsSelf(tag))return '';
  const actor=houseFeedRank(actorRole||houseFeedRole()),target=houseFeedRank(member?.role);
  if(actor<HOUSE_FEED_ROLE_RANK.elder||!target||target>=actor)return '';
  /* A member whose mute still runs is offered Unmute in its place (QA PQA-103). */
  const until=Number(member?.muted_until_utc);
  if(Number.isFinite(until)&&until>houseFeedNow())return '<button type="button" class="btn btn-ghost house-action-row" data-act="hfunmute:'+esc(tag)+'"><span class="house-btn-label">'
    +svg('i-chat','','flex:none;width:1rem;height:1rem')+esc(LF('rivals.ui.house_chat_unmute','Unmute'))+'</span></button>';
  return '<button type="button" class="btn btn-ghost house-action-row" data-act="hfmutemember:'+esc(tag)+'"><span class="house-btn-label">'
    +svg('i-chat-off','','flex:none;width:1rem;height:1rem')+esc(LF('rivals.ui.house_chat_mute','Mute for {hours} hours',{hours:fmt(HOUSE_MUTE_HOURS)}))+'</span></button>';
}
/* Muting from the member sheet asks first, in the words a message mute asks with. */
function houseFeedMuteMemberAsk(tag){
  const target=String(tag||'');
  if(!target||houseFeedIsSelf(target)||houseFeedRank(houseFeedRole())<HOUSE_FEED_ROLE_RANK.elder)return false;
  return houseFeedMuteConfirm(target);
}
async function houseFeedSetSlowMode(on){
  const owner=App.presentationOwner(),want=String(on)==='1';
  let answer;
  try{answer=await RivalsAPI.setHouseSlowMode(want);}
  catch(error){toast(localizedFailure(error),'i-x');void houseAfterRefusal(error,owner);return false;}
  const feed=houseFeedState();
  feed.slowMode=answer?.slow_mode===true;
  if(hfView.entered&&!houseFeedSlowSync())houseFeedRenderDock();
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(feed.slowMode?LF('rivals.ui.house_chat_slow_on','Slow mode is on'):LF('rivals.ui.house_chat_slow_off','Slow mode is off'),'i-check');
  return true;
}
function houseFeedJump(){houseFeedScrollToBottom();return true;}

/* The Feed view for the browser suites (publicApi.__test): the three calls the House tab makes, and the view state. The game
   itself asks one thing of it, `unsent`: words the player wrote and the server does not have, before a page about to load
   itself again takes them away (StalePage.typed). An hour: a bubble marked Not sent cannot be put away, and an old one would
   keep the page on the old version for as long as it lives. */
const houseFeedHooks=Object.freeze({
  unsent:()=>{
    const fresh=at=>Date.now()-at<3_600_000;
    return [...hfView.pending.values()].some(entry=>fresh(entry.at)&&houseChatPlaceCurrent(entry))
      ||(!hfView.entered&&!!String(hfView.draft||'').trim()&&fresh(hfView.draftAt)&&houseChatPlaceCurrent(hfView.draftPlace));
  },
  html:navScope=>houseFeedViewHtml(navScope),
  enter:(node,navScope)=>houseFeedViewEnter(node,navScope),
  leave:()=>houseFeedViewLeave(),
  hint:p=>houseFeedHintReceived(p),
  mute:(member,actorRole)=>houseMuteActionHtml(member,actorRole),
  tick:()=>houseFriendlyTick(),
  view:()=>({entered:hfView.entered,hub:hfView.hub,hidden:hfView.hidden,composing:hfView.composing,panel:hfView.panel,pending:[...hfView.pending.values()].map(entry=>({cmid:entry.cmid,text:entry.text,state:entry.state})),held:[...hfView.heldEcho.keys()],keyboardFull:hfView.keyboardFull,keyboardUp:hfView.kbUp,keyboardGoing:!!hfView.kbGoneTimer,waitUntil:hfView.waitUntil})
});
/* ================================================================ HOUSES-FEED end */
/* ------------------------------------------------------------------------------------------------
   Spacer between the FEED and WEEK sub-regions. Add nothing here: these lines are what keep the
   two families in separate merge hunks.
   ------------------------------------------------------------------------------------------------
*/
/* ================================================================ HOUSES-WEEK begin (U3) */
let houseWeekLastInFlight=null;
function houseWeekLastFetch(force){
  const state=houseWeekState();
  if(!force&&state.last&&Date.now()-state.lastReadAt<HOUSE_WEEK_FRESH_MS)return Promise.resolve(state.last);
  if(houseWeekLastInFlight?.state===state)return houseWeekLastInFlight.task;
  const account=captureAccountContinuation();
  const task=RivalsAPI.getHouseWeekLast().then(last=>{
    if(!accountContinuationCurrent(account)||Runtime.houseWeek!==state||!last||typeof last!=='object')return null;
    state.last=last;state.lastReadAt=Date.now();return last;
  }).finally(()=>{if(houseWeekLastInFlight?.task===task)houseWeekLastInFlight=null;});
  houseWeekLastInFlight={state,task};return task;
}
/* The first battle joins the team shown in the header. Once a team is assigned or full,
   name it explicitly so players who changed Clans know where their stars count. */
function houseBossCountsLine(counts){
  const reason=String(counts?.reason||''),house=String(counts?.team_house?.name||Runtime.house?.name||''),mark=[[HOUSE_RICH_A,houseBdi(house)]];
  switch(reason){
    case 'racing':return houseRich(L('rivals.ui.house_boss_counts_racing',{house:HOUSE_RICH_A}),mark);
    case 'will_race':return esc(L('rivals.ui.house_boss_counts_will_race'));
    case 'team_full':return houseRich(L('rivals.ui.house_boss_counts_team_full',{house:HOUSE_RICH_A,count:fmt(HOUSE_WEEK_TEAM_CAP)}),mark);
    /* The team of the week may be in a Clan that is gone, which has no name to say. */
    case 'other_house':return counts?.team_house?.name?houseRich(L('rivals.ui.house_boss_counts_other_house',{house:HOUSE_RICH_A}),mark):esc(L('rivals.ui.house_boss_counts_no_house'));
    case 'closed':return esc(L('rivals.ui.house_boss_counts_closed'));
    case 'no_house':return esc(L('rivals.ui.house_boss_counts_no_house'));
    default:return counts?.counts===true&&house?houseRich(L('rivals.ui.house_boss_counts_racing',{house:HOUSE_RICH_A}),mark):esc(L('rivals.ui.house_boss_counts_no_house'));
  }
}
/* A week named by its Monday, which is a UTC date and is printed as one. */
function houseWeekDateLabel(weekStart){
  const value=Date.parse(String(weekStart||'')+'T00:00:00Z');if(!Number.isFinite(value))return String(weekStart||'');
  const locale=activeLocale();let format=houseWeekDateFormats.get(locale);
  if(!format){try{format=new Intl.DateTimeFormat(locale,{month:'short',day:'numeric',timeZone:'UTC',...intlDigits(locale)});}catch(_){format=new Intl.DateTimeFormat('en',{month:'short',day:'numeric',timeZone:'UTC'});}houseWeekDateFormats.set(locale,format);}
  return format.format(new Date(value));
}
function houseWeekFaceHtml(person,tag,size){
  const name=String(person?.display_name||tag||'');
  return '<span class="hw-face-wrap" style="width:'+size+';height:'+size+';"><span class="lb-face hw-face">'+esc(playerMedallion(name))+avatarLayer(person?.avatar_id)+'</span>'+avatarFrameHtml(person||{},size)+'</span>';
}

/* ---- This week (D3): the view of the House tab, which is also the screen a battle is started from ----
   houseWeekViewHtml answers the markup the tab puts in place -- the week this client already holds, or
   a skeleton -- and houseWeekViewEnter reads the week and last week again once it is in the DOM, and
   again whenever the app returns to the foreground while it is open (D4: nothing about the week is
   pushed). A repaint writes nothing when the view would draw the same, and nothing at all while a
   Fight is out, so the busy control is never replaced under the finger that pressed it. */
let houseWeekView=null;
function houseWeekRootOf(node){
  if(!node||node.nodeType!==1)return null;
  return node.matches('[data-house-week]')?node:node.querySelector('[data-house-week]');
}
function houseWeekViewHtml(navScope){
  const state=Runtime.houseWeek,week=state&&state.week;
  if(week)houseBorrowKeep(state);
  const body=week?houseWeekBodyHtml(state):null;
  /* What this view was drawn as, kept on the navigation that drew it for houseWeekViewEnter. */
  if(navScope?.routeState)navScope.routeState.houseWeekDrawn=body;
  return '<section class="hw" data-house-week="1"'+(week?'':' aria-busy="true"')+'>'+(week?body:houseWeekSkeletonHtml())+'</section>';
}
function houseWeekViewEnter(node,navScope){
  const root=houseWeekRootOf(node);if(!root)return false;
  houseWeekView={root,navScope:navScope||null};
  /* The view arrives drawn, and the repaint rule (nothing is written when the view would draw the
     same) has to know as what. It was kept only on a root this code had already repainted once, so
     the first read after every turn to the tab wrote the whole week again over an identical one, and
     with it every picture and every sweep in it (owner report 2026-10-09, the second time the art
     went). The check is on the root so that a root something else has written is never taken for it. */
  const drawn=navScope?.routeState?.houseWeekDrawn;
  if(root._hwHtml===undefined&&typeof drawn==='string'&&!root.hasAttribute('aria-busy'))root._hwHtml=drawn;
  /* Once a navigation: a turn to another view and back brings a new root under the same scope (houseViewSwitch), and each
     one left a clock and a listener behind that kept it in memory. Both read the view on screen, and hold none. */
  const live=navScope?.routeState;
  if(live&&!live.houseWeekLive&&typeof navScope.listen==='function'){
    live.houseWeekLive=true;
    navScope.listen(document,'visibilitychange',()=>{const view=houseWeekView;if(document.visibilityState==='visible'&&view?.navScope===navScope)void houseWeekRefresh(view.root,navScope,true);});
    navScope.timer(()=>{const view=houseWeekView;if(view?.navScope===navScope)houseWeekPaint(view.root);},30000);
  }
  root._hwRefresh=houseWeekRefresh(root,navScope,true);
  return true;
}
function houseWeekViewLeave(){houseWeekView=null;return true;}
async function houseWeekRefresh(root,navScope,force){
  const account=captureAccountContinuation();
  const here=()=>accountContinuationCurrent(account)&&root.isConnected&&!(navScope&&App.isNavigationScopeSuperseded(navScope));
  /* The week is drawn when it lands and last week when it does. Race stood on its skeleton, its Fight with it, for as
     long as last week took: the slower of the two reads, and one that hung held it for its whole time limit (round 3
     audit, 2026-12-25). */
  const weekAsked=Promise.allSettled([houseWeekFetch(force)]),lastAsked=Promise.allSettled([houseWeekLastFetch(force)]);
  const [weekRead]=await weekAsked;
  if(!here())return false;
  if(weekRead.status==='rejected'&&!houseWeekState().week){if(!root.querySelector('.hw-error'))houseWeekPaintError(root);return false;}
  houseWeekPaint(root);
  const [lastRead]=await lastAsked;
  if(!here())return false;
  if(lastRead.status!=='fulfilled')return true;
  houseWeekPaint(root);
  /* The chest of a week that became final since houses/mine was read is named by that read alone, and Week over is
     raised once: raised ahead of it, on the way back to the app, it had no Open (H1 audit, 2026-12-23). The read is
     waited for, and one that fails leaves Week over to the next read of the week. */
  const last=houseWeekState().last;
  if(last?.final===true&&houseWeekOverMine(last)?.chest_ready===true&&!houseWeekOverClaim(last)&&!houseWeekOverSeen(last.week_start)){
    try{await houseReadMine(navScope?.abortController?.().signal);}catch(_){return true;}
    if(!here())return false;
    houseWeekPaint(root);
  }
  houseWeekOverMaybePresent(root,navScope);
  return true;
}
/* ---- the turn of the day and of the week (H1 audit, 2026-12-23) ----
   The battles refill and the week closes at midnight UTC, the middle of the day for half the world, and nothing read
   the week again for a player who had the tab open: an empty bank said More in 0 sec and kept its Fight refused, and
   a week that had closed kept its old Boss and race under a Fight that worked, which started a battle against the new
   Boss with the deck and the card borrowed for the old one. So the tab on screen reads the week again a moment after
   the next of the two, each device at its own moment of a few seconds, so that they do not all ask in the same one;
   every two minutes while the new race is being set up or last week waits for its final places; and soon again, then
   less often, when the read of a turn did not come. A page in the background asks nothing, and asks on its way back. */
const HOUSE_TURN_AFTER_MS=1000,HOUSE_TURN_SPREAD_MS=5000,HOUSE_TURN_SETTLE_MS=120000,HOUSE_TURN_AGAIN_MS=Object.freeze([2000,60000]);
/* How long until the week held is worth reading again: 0 for a turn it has not been read since, null for never.
   With no week held yet there is no turn to wait for, and this only looks again later. */
function houseTurnIn(){
  const state=Runtime.houseWeek,week=state?.week;
  if(!week)return HOUSE_TURN_SETTLE_MS;
  const now=houseWeekNow(),turns=[week.closes_utc,week.battles?.next_refill_utc].map(Number).filter(at=>Number.isFinite(at)&&at>0);
  if(turns.some(at=>at<=now))return 0;
  const settling=week.phase==='closed'||week.race?.state==='setup'||!!state.last?.week_start&&state.last.final!==true;
  const wait=Math.min(...turns.map(at=>at-now),settling?Math.max(0,state.readAt+HOUSE_TURN_SETTLE_MS-Date.now()):Infinity);
  return Number.isFinite(wait)?wait:null;
}
function houseTurnWatch(navScope){
  if(!navScope)return;
  /* missed: the week the tab was drawn from is older than this visit, because the read of the visit failed or never came.
     Nothing asked again until the next turn, up to a day away (round 3 audit, 2026-12-25): it counts as a turn not read. */
  const watch={timer:null,tries:0,missed:false,day:houseTurnDay()},due=()=>watch.missed?0:houseTurnIn();
  const arm=()=>{
    if(watch.timer!=null)navScope.cancelAfter(watch.timer);
    const wait=document.visibilityState==='hidden'?null:due();
    watch.timer=wait==null?null:navScope.after(()=>{watch.timer=null;void turn();},
      wait>0?wait+HOUSE_TURN_AFTER_MS+Math.random()*HOUSE_TURN_SPREAD_MS:Math.min(HOUSE_TURN_AGAIN_MS[1],HOUSE_TURN_AGAIN_MS[0]*2**Math.min(watch.tries,8)));
  };
  /* The card requests of a day that ended close with it, whether the page saw it turn or came back after it. */
  const day=()=>{const today=houseTurnDay();if(today!==watch.day){watch.day=today;houseFeedDayTurned(today);}};
  const turn=async()=>{
    if(document.visibilityState==='hidden')return;
    day();
    /* Read since by the view itself, on a way back or a turn to it. */
    if(due()!==0){watch.tries=0;arm();return;}
    watch.tries+=1;
    const before=houseTurnMark(),readAt=Runtime.houseWeek?.readAt;
    await houseTurnRead();
    if(Runtime.houseWeek?.week&&Runtime.houseWeek.readAt!==readAt)watch.missed=false;
    if(navScope.disposed||App.isNavigationScopeSuperseded(navScope))return;
    if(houseTurnMark()!==before){watch.tries=0;houseTurnTaken(navScope);}
    arm();
  };
  const read=()=>houseWeekFetch(false).then(()=>{watch.missed=false;},()=>{watch.missed=true;}).then(arm);
  navScope.afterMountBeforeEnter(()=>{void read();});
  navScope.listen(document,'visibilitychange',()=>{if(document.visibilityState==='hidden')return;watch.tries=0;day();arm();void read();});
  navScope.listen(window,'online',()=>{if(watch.missed&&document.visibilityState!=='hidden'){watch.tries=0;void turn();}});
}
function houseTurnDay(){return Math.floor(houseWeekNow()/86400000);}
/* What a turn changes: the week, its next refill, and whether last week is final. */
function houseTurnMark(){
  const state=Runtime.houseWeek;
  return JSON.stringify([state?.week?.week_start,state?.week?.battles?.next_refill_utc,state?.last?.week_start,state?.last?.final]);
}
async function houseTurnRead(){
  const view=houseWeekView;
  if(view?.root?.isConnected)await houseWeekRefresh(view.root,view.navScope,true);
  else await Promise.allSettled([houseWeekFetch(true),Runtime.houseWeek?.last?houseWeekLastFetch(true):null]);
}
/* The rest of the tab after a turn: the division, the level and the chests of a week that became final, and the stars
   and cards of the roster, which start again on Monday. */
function houseTurnTaken(navScope){
  const view=navScope?.routeState?.houseView;
  if(view?.view==='members'){const node=scr.firstElementChild?.querySelector?.('.house-view');if(node)void houseReadMine(navScope.abortController().signal).then(mine=>{if(!navScope.disposed&&houseApplyMine(mine,navScope))houseMembersPaint(node,mine);},()=>{});}
  else void houseRefreshHeader(navScope);
}
/* The controls that take each other's place on This week, for the keyboard and the screen reader: a card borrowed or
   given back, and the helper, whose row goes once the deck holds three. Focus fell to the top of the page
   (audit, 2026-12-25). */
const HOUSE_WEEK_FOCUS_NEXT=Object.freeze({houseborrowopen:'houseborrowclear',houseborrowclear:'houseborrowopen',housebosshelper:'housebossdecks'});
function houseWeekPaint(root){
  if(!root||!root.isConnected||houseBossFightOut())return false;
  const state=houseWeekState();if(!state.week)return false;
  houseBorrowKeep(state);
  const html=houseWeekBodyHtml(state);
  if(root._hwHtml===html){houseWeekClaimsShown();return true;}
  /* The same card can stand in both rows: the control is told by its place among those of its action. */
  const same=act=>[...root.querySelectorAll('[data-act]')].filter(node=>node.getAttribute('data-act')===act);
  const focused=root.contains(document.activeElement)?document.activeElement.getAttribute?.('data-act'):null;
  const focusedAt=focused?same(focused).indexOf(document.activeElement):-1;
  const guide=root.querySelector('.hw-guide'),guideFocus=guide?.contains(document.activeElement);
  /* A week that did change is written again, and what it still shows of its art stays on the glass. */
  paintKeepingArt(root,html);root._hwHtml=html;root.removeAttribute('aria-busy');
  wireActionAccessibility(root);hydrateArt(root);
  const nextGuide=root.querySelector('.hw-guide');
  if(guide&&nextGuide&&guide.dataset.week===nextGuide.dataset.week){
    nextGuide.open=guide.open;
    if(guideFocus)nextGuide.querySelector('summary')?.focus({preventScroll:true});
  }
  if(focused){
    const now=same(focused);
    (now[focusedAt]||now[0]||same(HOUSE_WEEK_FOCUS_NEXT[focused])[0])?.focus({preventScroll:true});
  }
  houseWeekClaimsShown();
  return true;
}
/* The claims head This week, so a paint on view has shown the player every Boss Chest waiting, which
   keeps the House dot down for them (houseAlertShown, in the SHELL region). */
function houseWeekClaimsShown(){return houseAlertShown({chests:houseAlertChestWeeks(Runtime.house)});}
/* Every This week on screen, repainted from what the client now holds (a Fight answer, a borrow). */
function houseWeekRepaintAll(){document.querySelectorAll('[data-house-week]').forEach(root=>houseWeekPaint(root));houseRaceStripsPaint();}
function houseWeekPaintError(root){
  root.innerHTML='<div class="hw-card hw-error" role="alert"><div class="hw-error-line">'+esc(L('rivals.ui.house_week_error'))+'</div>'
    +'<button type="button" class="btn btn-gold hw-retry" data-act="houseweekretry"><span class="shine"></span><span class="hw-btn-label">'+esc(L('rivals.ui.retry'))+'</span></button></div>';
  root._hwHtml='';root.removeAttribute('aria-busy');wireActionAccessibility(root);
}
function houseWeekSkeletonHtml(){
  return '<div class="rr-skel-in hw-skel" aria-hidden="true">'+skHouseWeek()+'</div>';
}
function houseWeekBodyHtml(state){
  const week=state.week;
  return houseChestClaimsHtml(Runtime.house?.boss_chests)
    +houseWeekBossHtml(week,state)
    +houseWeekBonusHtml(week)
    +houseWeekRaceHtml(week,houseWeekLastOf(week,state.last))
    +houseWeekChestHtml(week)
    +houseWeekSpotlightsHtml(week.spotlights,week.people);
}
/* The Boss card: who the Boss is, the battles waiting, the Fight, the deck and the borrowed card. */
function houseWeekBossHtml(week,state){
  const boss=week.boss||{},card=CARD_BY_SPEC[Number(boss.card_id)]||null,now=houseWeekNow(),ends=Number(week.closes_utc);
  const live=week.phase!=='closed'&&Number.isFinite(ends)&&ends>now;
  const duration=live?fmtDurTop(ends-now):'';
  const countdown=live?L('rivals.ui.ends_in_duration',{duration}):L('rivals.ui.house_week_over');
  const weekly=L('rivals.ui.house_boss_weekly'),counts=week.counts||{};
  /* First battle and eligibility changes stay visible. Once racing, the same help control
     keeps the scoring, team and card story available without competing with the deck. */
  const racing=live&&counts.counts===true&&counts.reason==='racing'&&houseBossBattlesLeft(week.battles)>0;
  const teamNote=houseWeekFightNoteHtml(week);
  return '<div class="hw-boss" data-house-week-boss="'+esc(String(boss.card_id??''))+'" data-week-phase="'+esc(String(week.phase||''))+'">'
    +'<div class="hw-card hw-stage">'
      +'<div class="hw-boss-who">'
        +'<div class="hw-portrait">'+(card?'<img class="hw-portrait-art" '+cardArtAttrs(card.id,'12rem')+' alt="">':'')+'</div>'
        +'<div class="hw-boss-copy"><div class="hw-eyebrow">'+esc(weekly.toLocaleUpperCase(activeLocale()))+'</div>'
          +'<div class="hw-boss-name bal">'+esc(card?card.n:'')+'</div>'
          +'<span class="hw-count" role="img" aria-label="'+esc(countdown)+'">'+svg('i-clock','','')+'<span>'+esc(duration||countdown)+'</span></span></div>'
      +'</div>'
      +'<details class="hw-guide" data-week="'+esc(String(ends))+'"'+(counts.reason==='will_race'&&live?' open':'')+'>'
        +'<summary aria-label="'+esc(L('rivals.ui.about')+' · '+weekly)+'">'
          +'<svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="4" r="2.3"/><path d="M7 8h5v7h2v2H6v-2h2V10H7Z"/></svg></summary>'
        +'<div class="hw-guide-body">'
          +'<span class="hw-rule">'+houseMark('i-hstar','','')+'<span>'+esc(L('rivals.ui.house_boss_star_rule'))+'</span></span>'
          +(racing?teamNote:'')
          +(card&&card.f?'<div class="hw-boss-intro">'+esc(card.f)+'</div>':'')
        +'</div></details>'
      +houseWeekPipsHtml(week.battles)
      +houseWeekFightHtml(week)
      +(racing?'':teamNote)
    +'</div>'
    +'<div class="hw-card hw-kit">'+houseWeekDeckHtml(week,state)+houseWeekHelperHtml(state)+houseWeekBorrowHtml(week,state)+'</div>'
    +'</div>';
}
/* Nine pips, one per battle the bank can hold (B7.4), filled for each one waiting; battles given back
   sit outside the bank and are said beside it. */
function houseWeekPipsHtml(battles){
  const b=battles||{},cap=Math.max(1,Math.min(12,Math.trunc(Number(b.cap))||HOUSE_WEEK_BATTLE_CAP));
  const regular=Math.max(0,Math.min(cap,Math.trunc(Number(b.regular??b.waiting))||0)),extra=Math.max(0,Math.trunc(Number(b.extra)||0));
  const left=houseBossBattlesLeft(b),perDay=Math.max(0,Math.trunc(Number(b.per_day))||3);
  const label=L('rivals.ui.house_boss_waiting',{count:fmt(left),per_day:fmt(perDay)});
  let pips='';for(let i=0;i<cap;i++)pips+='<i class="hw-pip'+(i<regular?' on':'')+'"></i>';
  /* Waiting and daily refill share one localized sentence. Its separator is where the bank
     fits. A translation without that break simply puts the full label after the bank. */
  const parts=label.split(' · ');
  const spoken=parts.length===2?houseBattlesLeftText(left)+' · '+parts[1]:label;
  const bank='<span class="hw-pips" role="img" aria-label="'+esc(spoken)+'" data-mpips="house.week-battles" data-mpips-v="'+regular+'">'+pips+'</span>';
  return '<div class="hw-battles" data-battles-left="'+left+'" data-battles-regular="'+regular+'" data-battles-extra="'+extra+'">'
    +'<div class="hw-waiting">'+(parts.length===2
      ?'<span aria-hidden="true">'+esc(parts[0])+'</span>'+bank+'<span aria-hidden="true">'+ltrNumbers(esc(parts[1]))+'</span>'
      :bank+'<span aria-hidden="true">'+ltrNumbers(esc(label))+'</span>')+'</div>'
    +(extra>0?'<span class="hw-extra">'+svg('i-redo','','')+'<span>'+esc(L('rivals.ui.house_boss_given_back_count',{count:fmt(extra)}))+'</span></span>':'')
    +'</div>';
}
/* The Fight and the line under it, which says before a battle is spent whether it will count for the
   House and why not (B8). A Fight that cannot start is refused where it stands, and a tap on it names
   the reason (houseWeekRefusedTap). */
function houseWeekFightReason(week){
  /* A battle that is running is entered by the Fight, with none left as well (round 3 audit, 2026-12-25). */
  return week.phase==='closed'||houseWeekOverBy(week)?'closed':(houseBossBattlesLeft(week.battles)<=0&&!(Number(week.battles?.open)>0)?'no_battles':'');
}
function houseWeekFightHtml(week){
  const why=houseWeekFightReason(week);
  return '<button type="button" class="btn btn-gold hw-fight" data-act="housebossfight"'+(why?' aria-disabled="true" data-refused="house-week" data-refused-why="'+why+'"':'')+'><span class="shine"></span><span class="hw-btn-label">'+esc(L('rivals.ui.house_boss_fight'))+'</span></button>';
}
function houseWeekFightNoteHtml(week){
  const counts=week.counts||{},why=houseWeekFightReason(week);
  const note=why==='no_battles'?esc(houseBossNoBattlesLine(week)):(why==='closed'?esc(L('rivals.ui.house_boss_counts_closed')):houseBossCountsLine(counts));
  const counted=!why&&counts.counts===true;
  return '<div class="hw-fight-note'+(counted?' hw-fight-note-counts':(why?'':' hw-fight-note-own'))+'" data-counts="'+(counts.counts===true?'1':'0')+'" data-counts-reason="'+esc(why||String(counts.reason||''))+'">'+note+'</div>';
}
/* The saved deck the Boss is fought with, as eight small cards with this week bonus cards marked, and
   the count the bonus star asks for (B7.8). A tap chooses another saved deck; editing a deck stays in
   Collection (A6.3), but for the bonus swaps the helper under it saves (owner, 2026-11-14). */
function houseWeekDeckHtml(week,state){
  const row=houseBossDeckChoice(state);if(!row)return '';
  const rows=loadoutRowsOf(),index=Math.max(0,rows.findIndex(item=>sameLoadoutId(item.loadout_id,row.loadout_id)));
  const cards=houseBossBattleCards(state,row),bonus=new Set((Array.isArray(week.boss?.bonus_cards)?week.boss.bonus_cards:[]).map(Number));
  const borrowed=Number(state.ui.borrow?.card_id)||0,count=houseBossBonusCount(cards,week);
  const deckName=L('rivals.ui.deck_number',{number:fmt(deckTabNumber(row,index))}),bonusText=L('rivals.ui.house_boss_bonus_in_deck',{count:fmt(Math.min(count,HOUSE_BOSS_BONUS_NEEDED)),needed:fmt(HOUSE_BOSS_BONUS_NEEDED)});
  const minis=cards.map(number=>{const card=CARD_BY_SPEC[number];return '<span class="hw-mini'+(bonus.has(number)?' hw-mini-bonus':'')+(number===borrowed?' hw-mini-borrowed':'')+(card?CardKit.cls(card.r):'')+'" data-card="'+number+'">'
    +(card?'<img '+cardArtAttrs(card.id,'2.57rem')+' alt="">'+CardKit.frame(card.r):'')
    +(number===borrowed?'<i class="hw-mini-mark hw-mini-mark-borrow">'+svg('i-borrow','','')+'</i>':(bonus.has(number)?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':''))+'</span>';}).join('');
  return '<button type="button" class="hw-deck" data-act="housebossdecks" data-house-boss-deck="'+esc(String(row.loadout_id))+'" aria-label="'+esc(deckName+': '+bonusText)+'">'
    +'<span class="hw-deck-head"><span class="hw-deck-name">'+esc(deckName)+'</span>'+svg('i-chev','hw-chev','')
      +'<span class="hw-deck-bonus'+(count>=HOUSE_BOSS_BONUS_NEEDED?' on':'')+'" data-bonus-count="'+count+'">'+houseMark('i-hstar','','')+'<span>'+esc(bonusText)+'</span></span></span>'
    +'<span class="hw-minis">'+minis+'</span></button>';
}
function houseWeekBorrowHtml(week,state){
  const borrow=state.ui.borrow,card=borrow?CARD_BY_SPEC[Number(borrow.card_id)]:null,closed=houseWeekFightReason(week)==='closed';
  if(borrow&&card){
    return '<div class="hw-borrow hw-borrow-set" data-borrowed-card="'+card.num+'" data-borrow-lender="'+esc(String(borrow.lender_tag||''))+'" data-borrow-replaces="'+esc(String(borrow.replace_card_id||''))+'">'
      +'<span class="hw-borrow-art"><img '+cardArtAttrs(card.id,'2.4rem')+' alt=""></span>'
      +'<span class="hw-borrow-copy"><span class="hw-borrow-title">'+esc(L('rivals.ui.house_boss_borrowed_label'))+'</span>'
        +'<span class="hw-borrow-sub">'+houseRich(L('rivals.ui.house_boss_borrowed',{card:HOUSE_RICH_A,name:HOUSE_RICH_B}),[[HOUSE_RICH_A,esc(card.n)],[HOUSE_RICH_B,houseBdi(borrow.lender_name||borrow.lender_tag)]])+'</span></span>'
      +'<button type="button" class="hw-borrow-x" data-act="houseborrowclear">'+esc(L('rivals.ui.house_boss_borrow_remove'))+'</button>'
      +'</div>';
  }
  return '<button type="button" class="hw-borrow" data-act="houseborrowopen"'+(closed?' aria-disabled="true" data-refused="house-week" data-refused-why="closed"':'')+'>'
    +'<span class="hw-borrow-icon">'+houseMark('i-borrow','','')+'</span>'
    +'<span class="hw-borrow-copy"><span class="hw-borrow-title">'+esc(L('rivals.ui.house_boss_borrow'))+'</span><span class="hw-borrow-sub hw-spoken">'+esc(L('rivals.ui.house_boss_borrow_sub'))+'</span></span>'
    +svg('i-chev','hw-chev','')+'</button>';
}
/* ---- the Boss deck helper (owner, 2026-11-14) ----
   Few Boss battles at Arenas 6 to 18 were fought with three bonus cards although such a deck earns about one star more
   a battle, and raising the count meant leaving for Collection. So while the week is open and the battle deck (the
   saved deck the Boss is fought with, and the borrowed card in its place) holds fewer than three, a row under the
   Boss deck says how many more the bonus star needs, and its sheet swaps them in from the cards the player owns
   (houseBossSwapPlan in rivals.js) and saves the result: as a new deck while a slot is free, which then becomes the
   Boss deck, or into the deck itself. When the owned cards leave the deck one card short and no card is borrowed
   yet, the borrow picker takes the last one. The row is drawn only when its sheet has something to do. */
function houseBossHelperHeld(){
  const held={},cards=Store.get().cards||{};
  for(const card of CARDS){const own=cards[card.id];if(own&&own.unlocked===true){const level=Number(own.level);held[card.num]=Number.isFinite(level)?level:0;}}
  return held;
}
/* What the helper offers for the deck the Boss is fought with, or for the saved deck named, or null: the week is
   closed, the deck already holds three bonus cards, or the player owns no bonus card it lacks and cannot borrow the
   one it is short of (a card is borrowed already, or more than one would still be missing). */
function houseBossHelperOffer(state=houseWeekState(),deck=null){
  const week=state.week,row=!week?null:deck==null?houseBossDeckChoice(state):loadoutRowsOf().find(item=>sameLoadoutId(item.loadout_id,deck));
  if(!week||!row||houseWeekFightReason(week)==='closed')return null;
  const plan=houseBossSwapPlan(houseBossDeckCards(row),week.boss?.bonus_cards,houseBossHelperHeld(),state.ui.borrow);
  if(!plan.valid||plan.need<=0)return null;
  const borrow=!state.ui.borrow&&plan.short===1;
  if(!plan.swaps.length&&!borrow)return null;
  return {row,plan,borrow};
}
/* The saved deck that already holds the eight cards of a plan, or null: it is taken as it is, and the same deck is never
   saved a second time (audit, 2026-12-25). */
function houseBossHelperTwin(plan){
  return loadoutRowsOf().find(row=>{const cards=houseBossDeckCards(row);return cards.length===8&&cards.every(number=>plan.cards.includes(number));})?.loadout_id??null;
}
function houseBossHelperSignature(offer){return offer?String(offer.row.loadout_id)+'|'+offer.plan.cards.join(',')+'|'+offer.plan.short+'|'+(offer.borrow?'1':'0'):'';}
function houseWeekHelperHtml(state){
  const offer=houseBossHelperOffer(state);if(!offer)return '';
  return '<button type="button" class="hw-helper" data-act="housebosshelper" data-bonus-needed="'+offer.plan.need+'" data-helper-swaps="'+offer.plan.swaps.length+'" aria-haspopup="dialog">'
    +'<span class="hw-helper-line hw-spoken">'+esc(houseBossHelperNeedsText(offer.plan.need))+'</span>'
    +'<span class="hw-helper-go"><span class="hw-helper-icon">'+houseMark('i-bonus','','')+'</span>'+esc(L('rivals.ui.house_boss_helper_open'))+'</span></button>';
}
/* This week bonus cards (at least three of them starter cards, so every player can bring three), the
   rule that pays the bonus star, and the Boss deck (F2: shown on This week). The stars won so far are
   said once, by the Boss Chest they fill (houseWeekChestHtml): a second count here stood between the
   bonus rule and the Boss deck and belonged to neither (owner, 2026-10-14).
   The bonus cards are one row that fills the card, and a tile is its picture alone: its name is not printed
   under it but is its accessible name, a tile being an image named by its card (owner, 2026-11-14). The row
   takes four to six columns, and the size it asks its pictures at is the widest of them, four across (5.64rem),
   so no week draws a tile from a smaller picture than its box. The Boss deck under it fills its row too
   (2.74rem a card).
   A tap on any card of either row opens that card's dialog, the one Collection opens (owner, 2026-11-15: "Tapping
   on any of the week's bonus cards should open its details dialog"; the Boss deck's cards the same, so a player can
   read what the Boss will play). Each is a card: control (App._act.card, which wireActionAccessibility makes a
   button the keyboard reaches), named by its card alone, as nothing on it shows an upgrade waiting. Each row names
   itself with data-card-row, so the dialog's chevrons and a swipe step through that row (cardDialogGroup). */
function houseWeekBonusHtml(week){
  const boss=week.boss||{},bonus=(Array.isArray(boss.bonus_cards)?boss.bonus_cards:[]).map(Number).filter(n=>CARD_BY_SPEC[n]);
  const deck=(Array.isArray(boss.deck)?boss.deck:[]).map(Number).filter(n=>CARD_BY_SPEC[n]);
  const tile=number=>{const card=CARD_BY_SPEC[number];return '<div class="hw-tile" data-card="'+number+'" data-act="card:'+esc(card.id)+'" aria-label="'+esc(card.n)+'" style="--rc:'+(RAR[card.r]?.rc||'#9fb6c4')+';"><span class="hw-tile-art'+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'5.64rem')+' alt="">'+CardKit.frame(card.r)+'</span></div>';};
  const mini=number=>{const card=CARD_BY_SPEC[number];return '<span class="hw-mini'+(bonus.includes(number)?' hw-mini-bonus':'')+CardKit.cls(card.r)+'" data-card="'+number+'" data-act="card:'+esc(card.id)+'" aria-label="'+esc(card.n)+'"><img '+cardArtAttrs(card.id,'2.74rem')+' alt="">'+CardKit.frame(card.r)+(bonus.includes(number)?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':'')+'</span>';};
  return '<div class="hw-card hw-bonus" data-bonus-cards="'+bonus.join(',')+'">'
    +'<div class="hw-card-title bal">'+esc(L('rivals.ui.house_boss_bonus_title'))+'</div>'
    +'<div class="hw-tiles" data-card-row="house-bonus">'+bonus.map(tile).join('')+'</div>'
    +'<div class="hw-line">'+esc(L('rivals.ui.house_boss_bonus_rule',{needed:fmt(HOUSE_BOSS_BONUS_NEEDED)}))+'</div>'
    +(deck.length?'<div class="hw-boss-deck"><span class="hw-subtitle">'+esc(L('rivals.ui.house_boss_deck'))+'</span><span class="hw-minis" data-card-row="house-boss-deck">'+deck.map(mini).join('')+'</span></div>':'')
    +'</div>';
}
/* The race (B9): the group table with badges, stars, places with ties and the move each place makes
   today; or why there is no table -- the race is being set up (the first minutes of Monday), the House
   is not racing this week, or no race runs at all. A row at the foot opens last week results. */
function houseWeekRaceHtml(week,last){
  const race=week.race||{},kind=String(race.state||'none'),grade=Number(race.grade)||0,art=houseRaceGradeArt(grade),ends=Number(race.ends_utc||week.closes_utc);
  const head='<div class="hw-card-head"><span class="hw-card-title bal">'+esc(L('rivals.ui.house_race_title'))+'</span>'
    /* The division is a control (owner, 2026-10-14): it opens Level and division, which says what the
       divisions are and how the race moves a House between them. */
    +(grade?'<button type="button" class="hw-division" data-act="houseranks" data-grade="'+grade+'" aria-haspopup="dialog">'+(art?'<img src="'+esc(art)+'" alt="">':'')+'<span>'+esc(L('rivals.ui.house_race_division',{division:houseRaceGradeName(grade)}))+'</span>'+svg('i-help','hw-division-help','')+'</button>':'')
    +(kind==='racing'&&Number.isFinite(ends)&&ends>0?'<span class="hw-ends">'+esc(L('rivals.ui.house_race_ends_on',{day:houseWeekDay(ends-1)}))+'</span>':'')+'</div>';
  const group=Array.isArray(race.group)?race.group:[];
  const body=kind==='racing'&&group.length?houseRaceTableHtml(group)
    :kind==='setup'?houseWeekStateHtml(HOUSE_ART.states.race_setup,L('rivals.ui.house_race_setup'))
    /* One star joins the race, said only to a player whose star would count for this Clan. */
    :kind==='not_racing'?houseWeekStateHtml(HOUSE_ART.states.race_setup,week.counts?.counts===false?L('rivals.ui.house_race_strip_not_racing'):L('rivals.ui.house_race_not_racing'))
    :houseWeekStateHtml(HOUSE_ART.states.none,L('rivals.ui.house_race_none'));
  return '<div class="hw-card hw-race" data-house-race="'+esc(kind)+'">'+head+body+houseWeekLastRowHtml(last)+'</div>';
}
function houseWeekStateHtml(assetId,text){
  return '<div class="hw-state">'+houseStateArtHtml(assetId,'hw-state-art')+'<span>'+esc(text)+'</span></div>';
}
/* A House state picture -- nobody to suggest, nobody asking, no race, the race being set up -- at
   the size it was painted for (art audit 2026-10-10: each stood at 2.6rem, 37 px on a phone, from a
   painting 384 px square). The class names its place and the stylesheet its box (.house-empty-art,
   .hw-state-art), so the box is taken before the file arrives. A picture the manifest cannot name
   draws nothing: the blank it stood in for was a speck at 2.6rem and would be a hole at this size. */
function houseStateArtHtml(assetId,cls){
  let src='';
  try{src=String(window.HypeRivalsLaunchPreloader?.assetUrl?.(assetId)||'');}catch(_){src='';}
  return src?'<img class="'+cls+'" data-house-state-art src="'+esc(src)+'" alt="" aria-hidden="true" decoding="async">':'';
}
/* One row per House, in the order the server ranked them: competition ranking, so tied Houses share
   the better place (1, 2, 2, 4). Every row is the same five columns -- place, badge, name, stars, move --
   each of a fixed width but the name's, so the star counts stand in one column and end on one edge
   whatever the names, the You chip or the moves are (owner, 2026-11-02: "Star points in the list are not
   lined up"). The move is its arrow; its word stays for the screen reader. The Winner's banner is not a
   row of this table: Week over tells it to the House that won it (houseWeekOverOpen). */
function houseRaceTableHtml(group){
  const widest=group.reduce((most,row)=>Math.max(most,String(fmt(row?.stars)).length),1);
  return '<div class="hw-table" role="list" style="--hw-stars-ch:'+widest+'">'+group.map(row=>{
    const ref=row&&row.house||{},mine=row&&row.mine===true,move=String(row?.move||'stay'),place=Number(row?.place)||0;
    return '<div class="hw-row'+(mine?' hw-row-mine':'')+'" role="listitem" data-place="'+place+'" data-move="'+esc(move)+'"'+(mine?' data-mine="1"':'')+'>'
      +'<span class="hw-place bal">'+esc(fmt(place))+'</span>'
      +'<span class="hw-badge">'+houseBadgeHtml(ref.badge,'1.8rem',{decorative:true})+'</span>'
      +'<span class="hw-hname"><bdi class="name-cut" dir="auto">'+esc(ref.name||'')+'</bdi>'+(mine?'<span class="hw-you">'+esc(L('rivals.ui.you'))+'</span>':'')+'</span>'
      +'<span class="hw-stars bal">'+houseMark('i-hstar','','')+'<span>'+esc(fmt(row?.stars))+'</span></span>'
      +houseRaceMoveHtml(move)
      +'</div>';
  }).join('')+'</div>';
}
/* Last week, one line, while its results are there to read. */
/* Last week as the race card may draw it: the week before the one it shows. Between the two reads of a Monday the held one
   is a week older. */
function houseWeekLastOf(week,last){return last?.week_start&&Date.parse(last.week_start)+7*86400000===Date.parse(week?.week_start)?last:null;}
function houseWeekLastRowHtml(last){
  if(!last||!last.week_start||last.final!==true)return '';
  const group=Array.isArray(last.group)?last.group:[],mine=group.find(row=>row&&row.mine===true),place=Number(last.place??mine?.place)||0;
  if(!mine||!place)return '';
  const name=String(mine.house?.name||Runtime.house?.name||'');
  const label=L('rivals.ui.house_race_last_week',{house:name,place:houseRacePlaceName(place)});
  return '<button type="button" class="hw-last" data-act="houseweekover" data-last-week="'+esc(String(last.week_start))+'" aria-label="'+esc(label+' · '+houseIsolate(name))+'">'
    +'<span>'+esc(label)+'</span>'+svg('i-chev','hw-chev','')+'</button>';
}
/* The Boss Chest of this week (B10): how many stars it holds so far, and when it opens. */
function houseWeekChestHtml(week){
  const chest=week.chest||{},stars=Math.max(0,Math.trunc(Number(chest.stars??week.my?.stars)||0)),opens=Number(chest.opens_utc);
  return '<div class="hw-card hw-chest" data-house-week-chest="'+stars+'">'
    +'<img class="hw-chest-art" src="'+esc(uiAsset(HOUSE_ART.bossChest,'route_house'))+'" alt="">'
    +'<div class="hw-chest-copy"><div class="hw-card-title bal">'+esc(L('rivals.ui.house_chest_yours'))+'</div>'
      +(stars>0?'<div class="hw-chest-stars">'+houseMark('i-hstar','','')+'<span>'+esc(L('rivals.ui.house_chest_so_far',{count:fmt(stars)}))+'</span></div>'
        :'<div class="hw-chest-stars hw-chest-empty">'+esc(L('rivals.ui.house_chest_empty'))+'</div>')
      +'<div class="hw-line">'+esc(L('rivals.ui.house_chest_grows'))+'</div>'
      +(Number.isFinite(opens)&&opens>0?'<span class="hw-chest-opens">'+esc(L('rivals.ui.house_chest_opens_on',{day:houseWeekDay(opens)}))+'</span>':'')
    +'</div></div>';
}
/* The three spotlights (B14). Ties share: the first name is drawn with the count of the others, and
   every name is read out. A count is printed only where the answer carries one (spotlights.counts,
   optional in the wire contract). */
function houseWeekSpotlightsHtml(spotlights,people){
  const spots=spotlights&&typeof spotlights==='object'?spotlights:{},counts=spots.counts&&typeof spots.counts==='object'?spots.counts:{};
  const tile=(kind,label,countLine)=>{
    const tags=(Array.isArray(spots[kind])?spots[kind]:[]).map(String).filter(Boolean),first=tags[0]||'',person=first&&people?people[first]:null;
    const names=tags.map(tag=>houseWeekPersonName(people,tag));
    const art='<img class="hw-spot-mark" src="'+esc(uiAsset(HOUSE_ART.spotlights[kind],'route_house'))+'" alt="">';
    return '<div class="hw-spot hw-spot-'+kind+'" data-spotlight="'+kind+'" data-spotlight-tags="'+esc(tags.join(','))+'"'+(names.length?' role="group" aria-label="'+esc(label+': '+names.join(listSeparator()))+'"':'')+'>'
      +(first?'<span class="hw-spot-face">'+houseWeekFaceHtml(person,first,'2.4rem')+art+'</span>':'<span class="hw-spot-face hw-spot-face-empty">'+art+'</span>')
      +'<span class="hw-spot-label">'+esc(label)+'</span>'
      +(first?'<span class="hw-spot-name"><bdi dir="auto">'+esc(names[0])+'</bdi>'+(tags.length>1?'<span class="hw-spot-more">+'+esc(fmt(tags.length-1))+'</span>':'')+'</span>'
        :'<span class="hw-spot-name hw-spot-none">'+esc(L('rivals.ui.house_week_nobody_yet'))+'</span>')
      +(first&&countLine?'<span class="hw-spot-count">'+esc(countLine)+'</span>':'')
      +'</div>';
  };
  const count=(kind)=>Number.isFinite(Number(counts[kind]))?fmt(counts[kind]):null;
  return '<div class="hw-card hw-spots"><div class="hw-card-title bal">'+esc(L('rivals.ui.house_week_spotlights'))+'</div><div class="hw-spot-grid">'
    +tile('star_player',L('rivals.ui.house_week_star_player'),count('star_player')!=null?L('rivals.ui.house_week_stars',{count:count('star_player')}):'')
    +tile('top_helper',L('rivals.ui.house_week_top_helper'),count('top_helper')!=null?L('rivals.ui.house_week_upgrades',{count:count('top_helper')}):'')
    +tile('top_lender',L('rivals.ui.house_week_top_lender'),count('top_lender')!=null?L('rivals.ui.house_week_borrows',{count:count('top_lender')}):'')
    +'</div></div>';
}

/* ---- the race strip under the House header ----
   Place, stars and battles waiting, from the week this client holds; a tap opens This week. The House
   tab draws it on every view, so drawing it asks for a week it does not hold, and every strip on screen
   is repainted in place when the answer lands. The tab wraps it in the one control that opens This week
   (houseStripHtml, HOUSES-SHELL), so this answers what the strip SAYS and nothing a finger presses: a
   button inside a button is not HTML, and the parser closed the wrapping button empty in front of this
   one, which drew an empty rounded box between the House header and the strip (LG, 2026-09-25). */
function houseRaceStripHtml(){
  houseWeekWarm();
  return '<span class="hw-strip" data-house-race-strip="1">'+houseRaceStripInnerHtml()+'</span>';
}
function houseWeekOpen(){
  return App.go('house',{view:'week'},App.route==='house'?{history:NAV_HISTORY_MODE.replace}:undefined);
}
/* Retry on a view that did not load, and the same entry for any This week container already in the
   DOM that nobody entered: it is entered on the navigation that is current. */
function houseWeekRetry(node){
  const root=houseWeekRootOf(node?.closest?.('[data-house-week]')||node)||houseWeekRootOf(document.getElementById('screen'));
  if(!root)return houseWeekOpen();
  houseWeekViewEnter(root,App.currentNavigationScope());
  return root._hwRefresh||null;
}

/* ---- Boss Chests waiting (B10, C9) ----
   One row per openable Boss Chest (the boss_chests list of the boot payload or of houses/mine), for
   Find a House and the House tab. A chest waits here for 30 days and never enters the chest queue that
   Home, the Trophy Road and the Season Road open from. Open mints and opens it in one server step and
   plays the ceremony through its own door. */
function houseChestClaimsHtml(claims){
  const list=(Array.isArray(claims)?claims:[]).filter(claim=>claim&&/^\d{4}-\d{2}-\d{2}$/.test(String(claim.week_start||'')));
  if(!list.length)return '';
  return '<div class="hw-claims" data-house-chest-claims="'+list.length+'">'+list.map(claim=>{
    const week=String(claim.week_start),stars=Math.max(0,Math.trunc(Number(claim.stars)||0)),gems=Math.max(0,Math.trunc(Number(claim.place_gems)||0));
    return '<div class="hw-claim" data-house-chest-claim="'+esc(week)+'">'
      +'<img class="hw-claim-mark" src="'+esc(uiAsset(HOUSE_ART.bossChestMark,'route_house'))+'" alt="">'
      +'<span class="hw-claim-copy"><span class="hw-claim-title">'+esc(L('rivals.ui.house_chest_title'))+'</span>'
        +'<span class="hw-claim-sub">'+esc(L('rivals.ui.house_chest_week_of',{date:houseWeekDateLabel(week)}))+'</span>'
        +'<span class="hw-claim-sub">'+esc(L('rivals.ui.house_week_stars',{count:fmt(stars)}))+(gems?' · '+esc(L('rivals.ui.house_chest_gems',{count:fmt(gems)})):'')+'</span></span>'
      +'<button type="button" class="btn btn-green hw-claim-open" data-act="housechestopen:'+esc(week)+'"><span class="sheen"></span><span class="shine"></span><span class="hw-btn-label">'+esc(L('rivals.ui.open'))+'</span></button>'
      +'</div>';
  }).join('')+'</div>';
}

/* ---- choosing the deck and the borrowed card (B7.5, B7.6) ----
   Neither is ever saved with the player's decks: the deck the Boss is fought with is
   one of the saved decks (editing one stays in Collection, but for the bonus swaps of the Boss deck
   helper below, owner 2026-11-14) and stays the Boss deck until another is chosen, and the borrowed card
   replaces one card of it for the next battle only. Each sheet is mounted once and filled in place, so a step never tears the host
   down and replays its entrance. */
function houseBossDeckSheet(){
  const state=houseWeekState(),rows=loadoutRowsOf(),chosen=houseBossDeckChoice(state),week=state.week;
  const node=el('div',{class:'scrim bottom',onClick:scrimTapCloses()});
  const sheet=el('div',{class:'sheet hwp','data-house-deck-sheet':'1',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_boss_pick_deck')});
  const bonus=new Set((Array.isArray(week?.boss?.bonus_cards)?week.boss.bonus_cards:[]).map(Number));
  const list=rows.map((row,index)=>{
    const cards=houseBossDeckCards(row),count=cards.filter(n=>bonus.has(n)).length,on=sameLoadoutId(row.loadout_id,chosen?.loadout_id);
    return '<button type="button" class="hwp-row'+(on?' on':'')+'" data-act="housebossdeckpick:'+esc(String(row.loadout_id))+'" aria-pressed="'+on+'">'
      +'<span class="hwp-row-head"><span class="hwp-row-title">'+esc(L('rivals.ui.deck_number',{number:fmt(deckTabNumber(row,index))}))+'</span>'
        +'<span class="hw-deck-bonus'+(count>=HOUSE_BOSS_BONUS_NEEDED?' on':'')+'" data-bonus-count="'+count+'">'+houseMark('i-bonus','','')+'<span>'+esc(L('rivals.ui.house_boss_bonus_in_deck',{count:fmt(Math.min(count,HOUSE_BOSS_BONUS_NEEDED)),needed:fmt(HOUSE_BOSS_BONUS_NEEDED)}))+'</span></span>'
        +(on?svg('i-check','hwp-check',''):'')+'</span>'
      +'<span class="hw-minis">'+cards.map(number=>{const card=CARD_BY_SPEC[number];return '<span class="hw-mini'+(bonus.has(number)?' hw-mini-bonus':'')+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'2.78rem')+' alt="">'+CardKit.frame(card.r)+(bonus.has(number)?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':'')+'</span>';}).join('')+'</span>'
      +'</button>';
  }).join('');
  sheet.innerHTML='<div class="hwp-head"><span class="hwp-title bal">'+esc(L('rivals.ui.house_boss_pick_deck'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<div class="hwp-list">'+list+'</div>'
    +'<button type="button" class="btn btn-ghost hwp-link" data-act="go:collection"><span class="hw-btn-label">'+esc(L('rivals.ui.house_boss_edit_decks'))+'</span></button>';
  node.appendChild(sheet);overlay(node,{dismissible:true});
}
function houseBossDeckPick(id){
  houseBossDeckChoose(id);
  closeOverlay();houseWeekRepaintAll();
}
/* The saved deck the Boss is fought with from now on: a pick on the deck sheet, or a deck the Boss deck helper made. */
function houseBossDeckChoose(id){
  const state=houseWeekState(),row=loadoutRowsOf().find(item=>String(item.loadout_id)===String(id));
  if(!row)return false;
  if(!sameLoadoutId(state.ui.deckId,row.loadout_id)&&state.ui.borrow){
    /* A borrowed card named the card it replaces in the old deck; in another deck it may not be there. */
    if(!houseBossDeckCards(row).includes(Number(state.ui.borrow.replace_card_id)))state.ui.borrow=null;
  }
  houseBossDeckKeep(row.loadout_id);
  return true;
}
/* A sheet of This week drawn again in place, by its answer or by the next step of Borrow, takes the control that held
   the keyboard focus with it, and the focus fell to the page behind the sheet (area D, 2026-12-24). It goes to the
   same control when the new contents have it, and to the title otherwise, which also says the step to a screen reader. */
function houseSheetFocused(sheet){return sheet.contains(document.activeElement)?document.activeElement.getAttribute('data-act'):null;}
function houseSheetRefocus(sheet,act){
  const title=sheet.querySelector('.hwp-title');
  title?.setAttribute('tabindex','-1');
  (act&&[...sheet.querySelectorAll('[data-act]')].find(node=>node.getAttribute('data-act')===act)||title)?.focus({preventScroll:true});
}
/* The sheet of the Boss deck helper: the swaps (out, then in, as the minis draw them), the bonus count they bring,
   and its buttons. Save as a new deck while a slot is free (createDeck, and the new deck becomes the Boss deck), or as
   the saved deck that has the eight already;
   Update Deck N always, which writes the deck itself, and says so when that deck is the active one, the deck ranked
   matches send. With nothing to swap in, Borrow a bonus card opens the borrow picker. It is drawn again in place, and
   only when what it says changed. */
let houseBossHelperView=null;
function houseBossHelperOpen(){
  const offer=houseBossHelperOffer();
  if(!offer){houseWeekRepaintAll();return;}
  const node=el('div',{class:'scrim bottom',onClick:scrimTapCloses()});
  const sheet=el('div',{class:'sheet hwp hwh','data-house-helper':'1',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_boss_helper_title')});
  houseBossHelperView={sheet,offer,html:houseBossHelperSheetHtml(offer),saving:null};
  sheet.innerHTML=houseBossHelperView.html;
  node.appendChild(sheet);overlay(node,{dismissible:true});
}
function houseBossHelperMiniHtml(number,cls){
  const card=CARD_BY_SPEC[number];if(!card)return '';
  return '<span class="hwh-card '+cls+'" data-card="'+number+'"><span class="hw-mini'+(cls==='hwh-in'?' hw-mini-bonus':'')+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'2.4rem')+' alt="">'+CardKit.frame(card.r)
    +(cls==='hwh-in'?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':'')+'</span><span class="hwh-name">'+esc(card.n)+'</span></span>';
}
function houseBossHelperButtonHtml(act,cls,label,sub){
  return '<button type="button" class="btn '+cls+' hwh-btn" data-act="'+act+'">'+(cls==='btn-gold'?'<span class="shine"></span>':'')
    +'<span class="hw-btn-label">'+esc(label)+'</span>'+(sub?'<span class="hwh-btn-sub">'+esc(sub)+'</span>':'')+'</button>';
}
function houseBossHelperSheetHtml(offer){
  const {row,plan}=offer,rows=loadoutRowsOf(),index=Math.max(0,rows.findIndex(item=>sameLoadoutId(item.loadout_id,row.loadout_id)));
  const number=deckTabNumber(row,index),after=Math.min(plan.after,HOUSE_BOSS_BONUS_NEEDED),swapping=plan.swaps.length>0;
  const free=swapping?houseBossHelperTwin(plan)??nextFreeLoadoutId():null,active=sameLoadoutId(row.loadout_id,activeLoadoutIdOf());
  const swaps=plan.swaps.map(swap=>{
    const out=CARD_BY_SPEC[swap.out],into=CARD_BY_SPEC[swap.into];
    return '<div class="hwh-swap" role="img" data-swap-out="'+swap.out+'" data-swap-in="'+swap.into+'" aria-label="'+esc(L('rivals.ui.house_boss_helper_swap',{card:into?into.n:'',replaced:out?out.n:''}))+'">'
      +houseBossHelperMiniHtml(swap.out,'hwh-out')+svg('i-chev','hwh-arrow','')+houseBossHelperMiniHtml(swap.into,'hwh-in')+'</div>';
  }).join('');
  const line=!offer.borrow?'':swapping?L('rivals.ui.house_boss_helper_then_borrow'):L('rivals.ui.house_boss_helper_borrow_only');
  const update=L('rivals.ui.house_boss_helper_update',{number:fmt(number)}),updateSub=active?L('rivals.ui.house_boss_helper_update_active'):'';
  const foot=!swapping?houseBossHelperButtonHtml('housebosshelperborrow','btn-gold',L('rivals.ui.house_boss_helper_borrow'),'')
    :free!=null?houseBossHelperButtonHtml('housebosshelpernew','btn-gold',L('rivals.ui.house_boss_helper_save',{number:fmt(deckTabNumber({loadout_id:free},0))}),'')
      +houseBossHelperButtonHtml('housebosshelperupdate','btn-ghost',update,updateSub)
    :houseBossHelperButtonHtml('housebosshelperupdate','btn-gold',update,updateSub);
  return '<div class="hwp-head"><span class="hwp-title bal">'+esc(L('rivals.ui.house_boss_helper_title'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<div class="hwp-body" data-helper-deck="'+esc(String(row.loadout_id))+'" data-helper-free="'+(free==null?'':esc(String(free)))+'">'
      +'<div class="hw-deck-head"><span class="hw-deck-name">'+esc(L('rivals.ui.deck_number',{number:fmt(number)}))+'</span>'
        +'<span class="hw-deck-bonus'+(plan.after>=HOUSE_BOSS_BONUS_NEEDED?' on':'')+'" data-bonus-count="'+plan.after+'">'+houseMark('i-bonus','','')+'<span>'+esc(L('rivals.ui.house_boss_bonus_in_deck',{count:fmt(after),needed:fmt(HOUSE_BOSS_BONUS_NEEDED)}))+'</span></span></div>'
      +(swaps?'<div class="hwh-swaps">'+swaps+'</div>':'')
      +(line?'<div class="hwp-line">'+esc(line)+'</div>':'')
    +'</div>'
    +'<div class="hwh-foot">'+foot+'</div>';
}
function houseBossHelperPaint(offer){
  const view=houseBossHelperView;if(!view||!view.sheet.isConnected)return false;
  if(!offer){
    /* Nothing left to do (the deck holds three now, or the week closed): the sheet goes. */
    houseBossHelperView=null;
    if(ov.firstElementChild?.contains(view.sheet))closeOverlay();
    return false;
  }
  view.offer=offer;
  const html=houseBossHelperSheetHtml(offer);
  if(view.html===html)return true;
  const act=houseSheetFocused(view.sheet);
  view.sheet.innerHTML=html;view.html=html;
  wireActionAccessibility(view.sheet);hydrateArt(view.sheet);houseSheetRefocus(view.sheet,act);
  return true;
}
/* Save as a new deck (mode new) or Update Deck N (mode update): one deck operation, behind any Collection has out, and
   one at a time. A tap acts on the swaps the sheet showed: when the deck, the cards or the borrow moved under it, the
   sheet is drawn again from what is true now and nothing is saved. That is asked at the tap, and again when its turn
   comes: a card dragged into the deck just before is saved first, and the eight taken at the tap wrote over it; a sheet
   closed and opened again while the first save was out saved the same deck twice (audit, 2026-12-25). What the answer
   presents, it presents for a player still on this sheet (D-136); the deck saved and This week drawn again are true
   either way, and the new deck becomes the Boss deck unless the player has chosen another since. */
function houseBossHelperSave(node,mode){
  const view=houseBossHelperView;
  if(!view||!view.sheet.isConnected)return null;
  if(view.saving)return view.saving;
  const offer=houseBossHelperOffer(),slot=mode==='new'&&offer?houseBossHelperTwin(offer.plan)??nextFreeLoadoutId():null;
  if(!offer||!offer.plan.swaps.length||houseBossHelperSignature(offer)!==houseBossHelperSignature(view.offer)||(mode==='new'&&slot==null)){houseBossHelperPaint(offer);return null;}
  const owner=App.presentationOwner(),account=captureAccountContinuation(),release=beginActionBusy(node);
  const ids=offer.plan.cards.map(number=>CARD_BY_SPEC[number].id),thenBorrow=offer.borrow,from=offer.row.loadout_id;
  const task=queueDeckOperation(async()=>{
    try{
      if(!accountContinuationCurrent(account))return false;
      if(houseBossHelperSignature(houseBossHelperOffer(houseWeekState(),from))!==houseBossHelperSignature(offer)){
        houseWeekRepaintAll();
        if(App.ownsInitiatingOverlay(owner))houseBossHelperPaint(houseBossHelperOffer());
        return false;
      }
      let saved=from;
      if(mode==='new')saved=houseBossHelperTwin(offer.plan)??await RivalsAPI.createDeck(null,ids);
      else await RivalsAPI.setDeck(ids,from);
      if(!accountContinuationCurrent(account))return false;
      if(mode==='new'&&sameLoadoutId(houseBossDeckChoice()?.loadout_id,from))houseBossDeckChoose(saved);
      /* The sheet closes first, so the focus is back on This week when the row that opened it goes. */
      let borrowNext=false;
      if(App.ownsInitiatingOverlay(owner)){closeOverlay();borrowNext=thenBorrow;}
      houseWeekRepaintAll();
      const rows=loadoutRowsOf(),row=rows.find(item=>sameLoadoutId(item.loadout_id,saved))||{loadout_id:saved};
      toast(L('rivals.ui.house_feed_save_done',{deck:L('rivals.ui.deck_number',{number:fmt(deckTabNumber(row,Math.max(0,rows.indexOf(row))))})}),'i-check');
      /* Still one bonus card short: the borrow picker, bonus cards first, takes the last one. */
      if(borrowNext&&houseBossHelperOffer()?.borrow===true)void houseBorrowPickerOpen();
      return true;
    }catch(error){
      if(!accountContinuationCurrent(account))return false;
      /* A refusal that says the decks moved has read them again (setDeck, createDeck): This week and the sheet draw
         what the server holds, and the reason is said. */
      houseWeekRepaintAll();
      if(App.ownsInitiatingOverlay(owner))houseBossHelperPaint(houseBossHelperOffer());
      showActionFailure(error);
      return false;
    }finally{
      view.saving=null;
      try{release?.();}catch(_){}
    }
  });
  view.saving=task;
  return task;
}
/* Borrow a bonus card: the borrow picker takes the place of the sheet. */
function houseBossHelperBorrow(){
  const offer=houseBossHelperOffer();
  if(!offer||!offer.borrow||offer.plan.swaps.length){houseBossHelperPaint(offer);return null;}
  houseBossHelperView=null;
  return houseBorrowPickerOpen();
}
/* The Borrow picker: the card, then the lender, then the slot it takes for this battle. The cards are
   the housemates cards unlocked at the frozen Boss arena (A6.4), read from boss/borrowable when the
   picker opens. */
let houseBorrowPicker=null;
function houseBorrowPickerOpen(){
  const owner=App.presentationOwner(),account=captureAccountContinuation();
  const node=el('div',{class:'scrim bottom',onClick:scrimTapCloses()});
  const sheet=el('div',{class:'sheet hwp','data-house-borrow':'loading',role:'dialog','aria-modal':'true','aria-label':L('rivals.ui.house_boss_borrow')});
  sheet.innerHTML=houseBorrowHeadHtml(L('rivals.ui.house_boss_borrow'),false)+'<div class="hwp-body rr-skel-in" aria-hidden="true">'+skBorrowCards()+'</div>';
  node.appendChild(sheet);overlay(node,{dismissible:true});App.adoptOverlay(owner);
  const picker={sheet,owner,step:'card',data:null,cardId:0,lenderTag:''};houseBorrowPicker=picker;
  return RivalsAPI.getHouseBorrowable().then(data=>{
    if(!accountContinuationCurrent(account)||houseBorrowPicker!==picker||!sheet.isConnected)return;
    picker.data=data&&typeof data==='object'?data:{cards:[],people:{}};houseBorrowPickerPaint();
  },error=>{
    if(houseBorrowPicker!==picker||!sheet.isConnected)return;
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    showActionFailure(error);
    void houseAfterRefusal(error,owner);
  });
}
function houseBorrowHeadHtml(title,back){
  return '<div class="hwp-head">'+(back?'<button type="button" class="hwp-back" data-act="houseborrowback" aria-label="'+esc(L('rivals.ui.back'))+'">'+svg('i-back','','')+'</button>':'')
    +'<span class="hwp-title bal">'+esc(title)+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>';
}
function houseBorrowPickerPaint(){
  const picker=houseBorrowPicker;if(!picker||!picker.sheet.isConnected)return;
  const data=picker.data||{},cards=(Array.isArray(data.cards)?data.cards:[]).filter(item=>item&&CARD_BY_SPEC[Number(item.card_id)]),people=data.people||{};
  const state=houseWeekState(),week=state.week,bonus=new Set((Array.isArray(week?.boss?.bonus_cards)?week.boss.bonus_cards:[]).map(Number));
  const act=houseSheetFocused(picker.sheet),from=picker.sheet.getAttribute('data-house-borrow');
  /* The sheet scrolls as one, its title with it: a card taken low in a long list opened the next step in the middle of
     its own, with no title, no way back and no X on screen (audit, 2026-12-25). A step opens at its top, and the cards
     where they were left. */
  if(from==='card'&&picker.step!=='card')picker.cardsAt=picker.sheet.scrollTop;
  let body='';
  if(picker.step==='card'){
    /* This week bonus cards come first and say so: a borrowed card counts toward the bonus star (houseBossBonusCount
       reads the battle deck), and the Boss deck helper sends a player here for exactly one of them. */
    const listed=[...cards.filter(item=>bonus.has(Number(item.card_id))),...cards.filter(item=>!bonus.has(Number(item.card_id)))];
    body='<div class="hwp-line">'+esc(L('rivals.ui.house_boss_borrow_rule'))+'</div>'
      +(listed.length?'<div class="hwp-cards">'+listed.map(item=>{
        const card=CARD_BY_SPEC[Number(item.card_id)],lenders=Array.isArray(item.lenders)?item.lenders.length:0,isBonus=bonus.has(card.num);
        return '<button type="button" class="hwp-card'+(isBonus?' hwp-card-bonus':'')+'" data-act="houseborrowcard:'+card.num+'" data-card="'+card.num+'"'+(isBonus?' data-bonus="1"':'')+' style="--rc:'+(RAR[card.r]?.rc||'#9fb6c4')+';">'
          +'<span class="hwp-card-art'+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'4rem')+' alt="">'+CardKit.frame(card.r)+(isBonus?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':'')+'</span>'
          +(isBonus?'<span class="hwp-card-tag">'+esc(L('rivals.ui.house_boss_bonus_tag'))+'</span>':'')
          +'<span class="hwp-card-name">'+esc(card.n)+'</span>'
          +'<span class="hwp-card-meta hwp-level">'+esc(L('rivals.ui.level_short_value',{level:fmt(item.level)}))+'</span>'
          +'<span class="hwp-card-meta">'+esc(L('rivals.ui.house_boss_borrow_lenders',{count:fmt(lenders)}))+'</span>'
          +'</button>';
      }).join('')+'</div>'
      :houseWeekStateHtml(HOUSE_ART.states.none,L('rivals.ui.house_boss_borrow_none')));
    picker.sheet.innerHTML=houseBorrowHeadHtml(L('rivals.ui.house_boss_borrow_pick_card'),false)+'<div class="hwp-body">'+body+'</div>';
  }else if(picker.step==='lender'){
    const item=cards.find(entry=>Number(entry.card_id)===picker.cardId),card=CARD_BY_SPEC[picker.cardId];
    const lenders=(Array.isArray(item?.lenders)?item.lenders:[]).map(String);
    body=card&&item&&lenders.length?'<div class="hwp-selected"><span class="hwp-card-art'+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'4rem')+' alt="">'+CardKit.frame(card.r)+'</span>'
      +'<span><strong>'+esc(card.n)+'</strong><span>'+esc(L('rivals.ui.level_short_value',{level:fmt(item.level)}))+'</span>'
      +'<span>'+esc(L('rivals.ui.house_boss_borrow_lenders',{count:fmt(lenders.length)}))+'</span></span></div>'
      +'<div class="hwp-list">'+lenders.map(tag=>'<button type="button" class="hwp-row hwp-lender" data-act="houseborrowlender:'+esc(tag)+'" data-lender="'+esc(tag)+'">'
      +houseWeekFaceHtml(people[tag],tag,'2.2rem')+'<span class="hwp-row-title name-row"><bdi class="name-cut" dir="auto">'+esc(houseWeekPersonName(people,tag))+'</bdi></span>'+svg('i-chev','hw-chev','')+'</button>').join('')+'</div>'
      :houseWeekStateHtml(HOUSE_ART.states.none,L('rivals.ui.house_boss_borrow_none'));
    picker.sheet.innerHTML=houseBorrowHeadHtml(L('rivals.ui.house_boss_choose_lender'),true)+'<div class="hwp-body">'+body+'</div>';
  }else{
    const card=CARD_BY_SPEC[picker.cardId],deckCards=houseBossDeckCards(houseBossDeckChoice(state)),inDeck=deckCards.includes(picker.cardId);
    body='<div class="hwp-line">'+esc(inDeck?L('rivals.ui.house_boss_borrow_in_deck'):L('rivals.ui.house_boss_borrow_rule'))+'</div>'
      +'<div class="hwp-slots">'+deckCards.map(number=>{
        const slot=CARD_BY_SPEC[number],allowed=!inDeck||number===picker.cardId;
        /* The deck bonus cards wear their mark here too, so a borrowed bonus card is not swapped in for one. */
        return '<button type="button" class="hwp-slot" data-act="houseborrowslot:'+number+'" data-card="'+number+'"'+(bonus.has(number)?' data-bonus="1"':'')+(allowed?'':' aria-disabled="true"')+'>'
          +'<span class="hwp-card-art'+CardKit.cls(slot.r)+'"><img '+cardArtAttrs(slot.id,'3.2rem')+' alt="">'+CardKit.frame(slot.r)+(bonus.has(number)?'<i class="hw-mini-mark">'+svg('i-bonus','','')+'</i>':'')+'</span><span class="hwp-card-name">'+esc(slot.n)+'</span></button>';
      }).join('')+'</div>';
    picker.sheet.innerHTML=houseBorrowHeadHtml(L('rivals.ui.house_boss_borrow_pick_slot'),true)
      +'<div class="hwp-borrowing"><span class="hw-borrow-art"><img '+cardArtAttrs(card.id,'2.4rem')+' alt=""></span><span class="hw-borrow-sub">'
        +houseRich(L('rivals.ui.house_boss_borrowed',{card:HOUSE_RICH_A,name:HOUSE_RICH_B}),[[HOUSE_RICH_A,esc(card.n)],[HOUSE_RICH_B,houseBdi(houseWeekPersonName(people,picker.lenderTag))]])+'</span></div>'
      +'<div class="hwp-body">'+body+'</div>';
  }
  const selected=CARD_BY_SPEC[picker.cardId];
  const prompt=picker.step==='lender'&&selected?L('rivals.ui.house_boss_borrow_pick_lender',{card:selected.n})
    :picker.step==='slot'?L('rivals.ui.house_boss_borrow_pick_slot'):L('rivals.ui.house_boss_borrow');
  picker.sheet.setAttribute('aria-label',prompt);
  picker.sheet.setAttribute('data-house-borrow',picker.step);
  /* Every step is drawn into the sheet the overlay fitted when it opened, so the deck slots ask for
     their column here (fitGridColumns). */
  wireActionAccessibility(picker.sheet);hydrateArt(picker.sheet);fitTightLabels(picker.sheet);
  if(from!==picker.step)picker.sheet.scrollTop=picker.step==='card'?picker.cardsAt||0:0;
  houseSheetRefocus(picker.sheet,act);
}
function houseBorrowPickerCard(id){
  const picker=houseBorrowPicker;if(!picker||!picker.data)return;
  const number=Number(id),item=(picker.data.cards||[]).find(entry=>Number(entry?.card_id)===number);if(!item)return;
  picker.cardId=number;
  const lenders=(Array.isArray(item.lenders)?item.lenders:[]).map(String);
  /* One lender needs no question. */
  if(lenders.length===1){picker.lenderTag=lenders[0];picker.step='slot';}else picker.step='lender';
  houseBorrowPickerPaint();
}
function houseBorrowPickerLender(tag){
  const picker=houseBorrowPicker;if(!picker||!picker.cardId)return;
  picker.lenderTag=String(tag||'');picker.step='slot';houseBorrowPickerPaint();
}
function houseBorrowPickerBack(){
  const picker=houseBorrowPicker;if(!picker)return;
  const item=(picker.data?.cards||[]).find(entry=>Number(entry?.card_id)===picker.cardId);
  picker.step=picker.step==='slot'&&Array.isArray(item?.lenders)&&item.lenders.length>1?'lender':'card';
  houseBorrowPickerPaint();
}
function houseBorrowPickerSlot(id){
  const picker=houseBorrowPicker;if(!picker||!picker.cardId||!picker.lenderTag)return;
  const state=houseWeekState(),replace=Number(id),deck=houseBossDeckCards(houseBossDeckChoice(state));
  if(!deck.includes(replace)||(deck.includes(picker.cardId)&&replace!==picker.cardId))return;
  const item=(picker.data?.cards||[]).find(entry=>Number(entry?.card_id)===picker.cardId);
  state.ui.borrow={card_id:picker.cardId,lender_tag:picker.lenderTag,lender_name:houseWeekPersonName(picker.data?.people,picker.lenderTag),replace_card_id:replace,level:Number(item?.level)||null,week_start:state.week?.week_start||''};
  houseBorrowPicker=null;
  if(App.ownsInitiatingOverlay(picker.owner)||ov.firstElementChild?.contains(picker.sheet))closeOverlay();
  houseWeekRepaintAll();
}
function houseBorrowClear(){houseWeekState().ui.borrow=null;houseWeekRepaintAll();}
/* A borrowed card holds the place of one card of the Boss deck. A deck changed since, in Collection or on another
   device, may no longer have that card, or may have the borrowed one: This week went on saying it was borrowed over a
   deck drawn without it, and the Fight was refused (H1 audit, 2026-12-23). It is let go, as another deck lets it go. */
function houseBorrowKeep(state){
  const borrow=state.ui.borrow,deck=borrow?houseBossDeckCards(houseBossDeckChoice(state)):[];
  if(!deck.length)return;
  const out=Number(borrow.replace_card_id),into=Number(borrow.card_id);
  if(!deck.includes(out)||(deck.includes(into)&&out!==into))state.ui.borrow=null;
}
/* No battle waiting, and when the next ones arrive. When they arrive only with the next week the line says
   no time: the card's countdown already names that end (owner, 2026-11-01). */
function houseBossNoBattlesLine(week){
  const refill=houseBossNextRefillIn(week);
  return refill==null?L('rivals.ui.house_boss_no_battles_week_ends'):L('rivals.ui.house_boss_no_battles',{duration:fmtDurTop(refill)});
}
/* A refused House Week control says why, through literal keys (refusedTapReason hands it here). */
function houseWeekRefusedTap(node){
  const why=node?.getAttribute?.('data-refused-why')||'';
  if(why==='closed')toast(L('rivals.ui.house_boss_counts_closed'),'i-x');
  else if(why==='no_battles'){
    /* Drawn before the bank refilled (houseBossBankTurned): the battles are there now. */
    if(houseBossBankTurned(Runtime.houseWeek?.week)){
      /* The dispatcher marks what waits only for a live control, so this one marks itself and says why it failed. */
      const release=beginActionBusy(node)||(()=>{});
      houseBossFight(node,node.getAttribute('data-act')==='housebossagain'?'result':'week').then(release,error=>{release();showActionFailure(error);});
      return;
    }
    toast(houseBossNoBattlesLine(Runtime.houseWeek?.week),'i-x');
  }
}

/* ---- Week over (D3) ----
   Last week final places, the moves, the Winner's banner for the House that won it, the player chest with its
   stars and the gems the House place adds, the Star Player, and Open. It fits one phone screen and does not
   scroll (owner, 2026-11-02; canvas JPunbZtMxSGKzU8jKe1u92). It is a dialog over the House tab rather than a
   screen: it is raised once per finished week on this device, the first time This week opens after
   the results are final, and again from the last-week row of the race card. */
function houseWeekOverSeenKey(){const id=commercePlayerId();return id?HOUSE_WEEK_OVER_SEEN_KEY+':'+id:'';}
/* Kept as a note of the page where the device keeps none (deviceNote): with storage full or blocked the dialog was
   never seen, and it stood over This week at every opening of it. */
function houseWeekOverSeenList(key){
  try{const seen=JSON.parse(deviceNote(key)||'[]');return Array.isArray(seen)?seen:[];}catch(_){return [];}
}
function houseWeekOverSeen(weekStart){
  const key=houseWeekOverSeenKey();if(!key)return true;
  return houseWeekOverSeenList(key).includes(String(weekStart));
}
function houseWeekOverMarkSeen(weekStart){
  const key=houseWeekOverSeenKey();if(!key)return;
  keepDeviceNote(key,JSON.stringify([...houseWeekOverSeenList(key).filter(value=>value!==String(weekStart)),String(weekStart)].slice(-8)));
}
function houseWeekOverMaybePresent(root,navScope){
  const last=Runtime.houseWeek?.last;
  if(!last||!last.week_start||last.final!==true||houseWeekOverSeen(last.week_start))return false;
  const raced=Array.isArray(last.group)&&last.group.some(row=>row&&row.mine===true),chest=houseWeekOverMine(last)?houseWeekOverClaim(last):null;
  if(!raced&&!chest)return false;
  App.presentWhenFree('house-week-over:'+last.week_start,()=>{
    if(!root.isConnected||(navScope&&App.isNavigationScopeSuperseded(navScope))||houseWeekOverSeen(last.week_start)||Runtime.houseWeek?.last?.week_start!==last.week_start)return;
    houseWeekOverOpen();
    /* Not over a Fight that is out: the battle opens on top of it, and it counts as seen. */
  },()=>!houseBossFightOut());
  return true;
}
function houseWeekOverClaim(last){
  const claims=Array.isArray(Runtime.house?.boss_chests)?Runtime.house.boss_chests:[];
  return claims.find(claim=>claim&&String(claim.week_start)===String(last?.week_start))||null;
}
/* The own week of the player in last week, or null. The server omits my when the player holds no week row
   for that week: the Boss Chest was already opened, which deletes the row, or they neither fought nor
   helped. Without it Week over draws no Boss Chest, no stars and no Open, never a week of zero stars, and a
   claim still listed for that week is one already opened. */
function houseWeekOverMine(last){const my=last?.my;return my&&typeof my==='object'&&!Array.isArray(my)?my:null;}
/* Last week is read first when this client does not hold it, and the dialog is raised only for a player
   still where they tapped. */
function houseWeekOverReadThenOpen(){
  const owner=App.presentationOwner();
  return houseWeekLastFetch(true).then(value=>{if(value&&value.week_start&&App.ownsPresentation(owner))houseWeekOverOpen();},error=>showActionFailure(error));
}
function houseWeekOverOpen(){
  const last=Runtime.houseWeek?.last;
  if(!last||!last.week_start)return houseWeekOverReadThenOpen();
  houseWeekOverMarkSeen(last.week_start);
  const group=Array.isArray(last.group)?last.group:[],mine=group.find(row=>row&&row.mine===true)||null,place=Number(last.place??mine?.place)||0;
  const name=String(mine?.house?.name||Runtime.house?.name||''),final=last.final===true,personal=houseWeekOverMine(last),claim=personal?houseWeekOverClaim(last):null;
  const my=personal||{},stars=Math.max(0,Math.trunc(Number(claim?.stars??my.stars)||0)),gems=Math.max(0,Math.trunc(Number(claim?.place_gems??my.place_gems)||0));
  /* The gems are for the place of the Clan the stars counted for. For a player who changed Clans since the week closed
     that is not the Clan this dialog is about (my.other_house, 2026-12-24), so it is named, with its place, over them;
     one that has closed since has neither left, and the gems then stand under their own name alone. */
  const other=my.other_house&&typeof my.other_house==='object'?my.other_house:null,paidPlace=other?Math.trunc(Number(other.place)||0):place;
  const earned=other&&paidPlace&&other.house?.name?L('rivals.ui.house_week_over_title',{house:houseIsolate(String(other.house.name)),place:houseRacePlaceName(paidPlace)}):'';
  const gemsLabel=paidPlace?L('rivals.ui.house_chest_gems_for_place',{place:houseRacePlaceName(paidPlace)}):other?L('rivals.ui.gems'):'';
  const from=Number(last.grade_from)||0,to=Number(last.grade_to)||0;
  const finish=final&&mine&&place?houseFeedPlaceWord(place):'';
  const title=finish?L('rivals.ui.house_week_over_title',{house:houseIsolate(name),place:houseRacePlaceName(place)}):L('rivals.ui.house_week_over');
  /* The division the House is in now stands inside its pill, at the start of the line (owner, 2026-11-02: the
     icon stood outside the pill, and the line was a row taller than its words). */
  const gradeArt=to&&houseRaceGradeArt(to)?'<img class="hwo-division" src="'+esc(houseRaceGradeArt(to))+'" alt="">':'';
  const move=!final||!mine||!from?'':(to>from?'<span class="hwo-move hwo-move-up">'+gradeArt+svg('i-up','','')+'<span>'+esc(L('rivals.ui.house_week_over_up',{to:houseRaceGradeName(to)}))+'</span></span>'
    :to<from?'<span class="hwo-move hwo-move-down">'+gradeArt+svg('i-down','','')+'<span>'+esc(L('rivals.ui.house_week_over_down',{to:houseRaceGradeName(to)}))+'</span></span>'
    :'<span class="hwo-move">'+gradeArt+'<span>'+esc(L('rivals.ui.house_week_over_stay',{division:houseRaceGradeName(from)}))+'</span></span>');
  /* The Winner's banner is told to the House that won it, with the pennant it now flies on its House tab and
     page, and to nobody else: under another House's row it was a chip nobody could read (owner, 2026-11-02). */
  const banner=final&&mine&&place===1&&Number(mine.stars)>0&&last.winner_banner===true?'<div class="hwo-banner"><img class="hwo-banner-art" src="'+esc(uiAsset(HOUSE_ART.winnerBanner,'route_house'))+'" alt="">'
    +'<span>'+esc(L('rivals.ui.house_week_over_banner'))+'</span></div>':'';
  const star=(Array.isArray(last.spotlights?.star_player)?last.spotlights.star_player:[]).map(String);
  const starCount=Number(last.spotlights?.counts?.star_player);
  /* The Star Player's stars close the line as a star and a number, never a "Stars: N" label (owner,
     2026-11-02: the dialog read like a properties sheet); a screen reader still hears the words. */
  const starBadge=Number.isFinite(starCount)?'<span class="hwo-star-count">'+houseMark('i-hstar','','')+'<span class="hf-sr"> '+esc(L('rivals.ui.house_week_stars',{count:fmt(starCount)}))+'</span><b aria-hidden="true">'+esc(fmt(starCount))+'</b></span>':'';
  const starLine=star.length?'<div class="hwo-star">'+'<img class="hw-spot-mark" src="'+esc(uiAsset(HOUSE_ART.spotlights.star_player,'route_house'))+'" alt="">'
    +'<span>'+houseRich(L('rivals.ui.house_week_over_star_player',{name:HOUSE_RICH_A}),[[HOUSE_RICH_A,star.map(tag=>houseBdi(houseWeekPersonName(last.people,tag))).join(listSeparator())]])+starBadge+'</span></div>':'';
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const dialog=el('div',{class:'dialog hwo','data-house-week-over':String(last.week_start),role:'dialog','aria-modal':'true','aria-labelledby':'hwo-title'});
  dialog.innerHTML='<div class="hwo-scroll"'+scrollerTabStopAttrs(L('rivals.ui.house_week_over'))+'>'
      +'<span class="hwo-eyebrow">'+esc(L('rivals.ui.house_race_title').toLocaleUpperCase(activeLocale()))+'</span>'
      +'<h2 id="hwo-title" class="hwo-title bal" aria-label="'+esc(title)+'">'+esc(finish||title)+'</h2>'
      +(move?'<div class="hwo-moves">'+move+'</div>':'')
      +banner
      +(!final?'<div class="hw-line">'+esc(L('rivals.ui.house_week_over_pending'))+'</div>':(group.length&&mine?houseRaceTableHtml(group):'<div class="hw-line">'+esc(L('rivals.ui.house_week_over_not_raced'))+'</div>'))
      /* The chest is a card, its picture beside what it holds, so the dialog fits one phone screen and never
         scrolls (owner, 2026-11-02): stacked, the picture alone stood 9rem tall. */
      +(personal?'<div class="hwo-chest"><img class="hwo-chest-art" src="'+esc(uiAsset(HOUSE_ART.bossChest,'route_house'))+'" alt="">'
        +'<div class="hwo-chest-copy"><div class="hwo-chest-title bal">'+esc(L('rivals.ui.house_chest_yours'))+'</div>'
        +(gems&&earned?'<div class="hw-line">'+esc(earned)+'</div>':'')
        +(stars>0?'<div class="hwo-chips"><span class="hwo-chip hwo-chip-stars">'+houseMark('i-hstar','','')+'<span>'+esc(L('rivals.ui.house_profile_stars_earned'))+'</span><b class="bal">'+esc(fmt(stars))+'</b></span>'
          +(gems&&gemsLabel?'<span class="hwo-chip hwo-chip-gems"><img src="'+esc(LOOT_IMG.gems)+'" alt=""><span>'+esc(gemsLabel)+'</span><b class="bal">+'+esc(fmt(gems))+'</b></span>':'')+'</div>'
          :'<div class="hw-line">'+esc(L('rivals.ui.house_week_over_no_chest'))+'</div>')+'</div></div>':'')
      +starLine
    +'</div>'
    +'<div class="hwo-foot">'
      +(claim?'<button type="button" class="btn btn-green hwo-open" data-act="housechestopen:'+esc(String(claim.week_start))+'"><span class="sheen"></span><span class="shine"></span><span class="hw-btn-label">'+esc(L('rivals.ui.open'))+'</span></button>':'')
      +'<button type="button" class="btn btn-ghost hwo-close" data-act="closeov"><span class="hw-btn-label">'+esc(claim?L('rivals.ui.not_now'):L('rivals.ui.close'))+'</span></button>'
    +'</div>';
  if(star.length&&final&&mine&&from>0&&to>from&&afterHoursEnabled()){
    const button=dialog.querySelector('.hwo-star');
    button.dataset.act='housecrowd';
    button._rrCrowdWeek=last;
    // Keep Open (or Close) as the first keyboard action when this dialog appears.
    dialog.querySelector('.hwo-foot button').setAttribute('data-modal-initial-focus','');
  }
  node.appendChild(dialog);overlay(node,{dismissible:true});
  /* A division won is a milestone for the ear (asset handoff 5.4); a division lost stays silent. */
  if(final&&mine&&to>from){requestPresentation(()=>window.HypeRivalsAudio?.preloadGroup('rewards'),'house-week-over-audio');triggerAudioAfter(CHEST_PRESENTED_DELAY_MS,'reward.collection_milestone_reached',{eventId:'house-week-over:'+last.week_start});}
  return true;
}
/* One way out, the close control of the head (owner, 2026-10-16: two close buttons were one too many): the
   dialog asks nothing of the player, so it has no foot, and Escape, Back and a tap on the scrim close it
   as they close every dismissible dialog. */
function houseRanksOpen(){
  if(Runtime.housesEnabled!==true||!Runtime.house||!Runtime.house.code)return false;
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  const dialog=el('div',{class:'dialog dlg-headed dlg-pinned house-ranks',role:'dialog','aria-modal':'true','aria-labelledby':'hrk-title','data-house-ranks':'1'});
  const body=houseRanksBodyHtml();
  dialog.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span>'
    +'<div class="dlg-top"><h2 id="hrk-title" class="dlg-head hrk-title">'+esc(L('rivals.ui.house_ranks_title'))+'</h2></div>'
    +'<div class="dlg-body hrk-body" data-house-ranks-body'+scrollerTabStopAttrs(L('rivals.ui.house_ranks_title'))+'>'+body+'</div>';
  dialog._hrkHtml=body;
  node.appendChild(dialog);overlay(node,{dismissible:true});
  void houseWeekFetch(false).catch(()=>{});
  return true;
}

/* ---- the Boss Chest door (C9, D3; rivals-chest-ceremony-header-is-per-door) ----
   Open mints the chest and opens it in ONE server step and answers its prizes; the ceremony that
   follows is the full one -- the closed Boss Chest, the three taps of the epic tier and their sounds, the
   reveal of those prizes one at a time -- played through a sixth ChestFlow door that asks the server
   nothing during the taps. The door sets its own title and a flow count of one, as the five other
   doors each set both, and it never reads or writes the chest queue: a ranked chest waiting there is
   opened by Home and by nothing here, and this chest is never in it for Home to open. The chest art
   rides route_house, which a House route admits; the door asks for it anyway, because the Week over
   dialog or a claim row can raise it before that admission has landed. */
const houseBossChestOpening=new Set();
async function houseBossChestOpen(weekStart,node){
  const week=String(weekStart||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(week)||houseBossChestOpening.has(week))return;
  const owner=App.presentationOwner(),account=captureAccountContinuation();
  houseBossChestOpening.add(week);
  requestPresentation(()=>window.HypeRivalsLaunchPreloader?.ensureBundle?.('route_house'),'house-boss-chest-art');
  requestPresentation(()=>window.HypeRivalsAudio?.preloadGroup('rewards'),'house-boss-chest-audio');
  let answer=null;
  try{answer=await RivalsAPI.openHouseBossChest(week);}
  catch(error){
    houseBossChestOpening.delete(week);
    if(!accountContinuationCurrent(account))return;
    /* Already opened is a chest opened by another tab or by day 30 (409 rivals.chest.already_opened), and
       not found one never owed: the claim leaves the list either way, and the House is read again for
       what is true. What it paid elsewhere is read as well, and a Week over still offering its Open closes
       (third audit, 2026-12-25): the Open stood there and refused every tap, over the balance from before. */
    const key=String(error?.messageKey||'');
    if(key==='rivals.house.chest.not_found'||key==='rivals.chest.already_opened'){houseBossChestForget(week);askPlayerAgain();if(App.ownsInitiatingOverlay(owner))closeOverlay();void RivalsAPI.getHouseMine().then(summary=>{if(accountContinuationCurrent(account))houseAdoptMine(summary);houseWeekRepaintAll();},()=>{});}
    showActionFailure(error);return;
  }
  houseBossChestOpening.delete(week);
  if(!accountContinuationCurrent(account))return;
  const opened=answer?.open&&typeof answer.open==='object'?answer.open:{};
  adoptWallet(opened.wallet);adoptCollectionStanding(opened);App.refreshHud();
  const reward=opened.reward&&typeof opened.reward==='object'?opened.reward:(Array.isArray(opened.items)?opened:{items:[]});
  const rewards=rewardLoot(reward),items=lootToItems(rewards);
  houseBossChestForget(week);
  if(Runtime.houseWeek)Runtime.houseWeek.lastReadAt=0;
  void refreshOnboardingAfterGrant().catch(()=>{});
  /* The chest is open on the server whatever the player did meanwhile: the ceremony is presented now
     if they are still where they tapped, and waits for them to be free otherwise. */
  App.presentOwned(owner,'house-boss-chest:'+week,()=>houseBossChestDoor({week,rewards,items}));
}
/* The claim leaves the boss_chests list the House tab and the nav dot read; the dot stays for what else
   raises it (houseAlertParts: a Boss battle waiting and the Feed not seen too, D-201). */
function houseBossChestForget(week){
  /* The server sends that week without `my` from now on (houseWeekOverMine), and so does what is held here: the row of
     last week went on opening Week over with the chest just collected, its stars and gems, and no Open. */
  const last=Runtime.houseWeek?.last;
  if(last?.my&&String(last.week_start)===String(week)){const {my,...rest}=last;Runtime.houseWeek.last=rest;}
  const house=Runtime.house;if(!house||typeof house!=='object')return;
  const claims=(Array.isArray(house.boss_chests)?house.boss_chests:[]).filter(claim=>String(claim?.week_start)!==String(week));
  const {chat,age,...rest}=house;
  houseAdopt({house:{...rest,boss_chests:claims,alert:houseAlertParts({...rest,boss_chests:claims})}});
  document.querySelectorAll('[data-house-chest-claim="'+week+'"]').forEach(row=>row.remove());
  document.querySelectorAll('[data-house-chest-claims]').forEach(list=>{if(!list.childElementCount)list.remove();});
}
function houseBossChestDoor(opened){
  const flow=ChestFlow,title=L('rivals.ui.house_chest_title');
  flow.taps=0;flow._opening=false;flow._rewardMode=false;flow._step=0;
  flow._flowTotal=1;flow._title=title;
  flow._bossChest={id:'house-boss:'+opened.week,week:opened.week,tier:'epic',taps:(CHEST_TIER.epic||{}).taps||3,name:title,items:opened.items||[],rewards:opened.rewards||[]};
  flow.render('boss-ready');
  triggerAudioAfter(CHEST_PRESENTED_DELAY_MS,'reward.chest_presented',{eventId:'chest-presented:house-boss:'+opened.week});
}
/* ================================================================ HOUSES-WEEK end */
/* ------------------------------------------------------------------------------------------------
   Spacer between the WEEK and IDENTITY sub-regions. Add nothing here: these lines are what keep the
   two families in separate merge hunks.
   ------------------------------------------------------------------------------------------------
*/
/* ================================================================ HOUSES-IDENTITY begin (U4) */
/* WCAG 2 relative luminance of a #RRGGBB colour, the formula RivalsHouseBadge.ContrastRatio uses on
   the server (sRGB channels linear below 0.04045), so the builder never offers a pair the server
   refuses or greys out one it accepts. */
function houseColorLuminance(hex){
  const value=String(hex||'').replace(/^#/,'');
  if(!/^[0-9a-fA-F]{6}$/.test(value))return 0;
  const channel=offset=>{const c=parseInt(value.slice(offset,offset+2),16)/255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);};
  return 0.2126*channel(0)+0.7152*channel(2)+0.0722*channel(4);
}
function houseColorContrast(first,second){
  const a=houseColorLuminance(first),b=houseColorLuminance(second);
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}
/* A main colour and a second colour may pair only when they differ and their WCAG contrast is 3:1
   or more (B5), both named by palette index. */
function houseColorPairAllowed(color,accent){
  const main=Number(color),second=Number(accent);
  if(!Number.isInteger(main)||!Number.isInteger(second)||main===second)return false;
  const a=HOUSE_PALETTE[main],b=HOUSE_PALETTE[second];
  return !!a&&!!b&&houseColorContrast(a,b)>=3;
}
/* ================================================================ HOUSES-IDENTITY end */
/* The family's actions, added to the table of rivals.js once, at install: only markup this module draws names them
   (the House actions the rest of the game draws stay in rivals.js, between the same anchors). */
Object.assign(App._act,{
  /* ================================================================ HOUSES actions
     One anchor per House family (implementation plan D1), five lines apart, so four branches that
     each add handlers here merge without sharing a hunk. A handler goes BETWEEN its own two markers
     and ends with a comma. One that waits on the network RETURNS its promise, which is what lets
     holdActionBusy mark the control busy, and a refused control says so with aria-disabled, never
     with the disabled property. Nothing else goes between the markers of another family. */
  /* HOUSES-SHELL actions */
  /* The House tab, its views and its pages. A view switch, a pick in the badge builder, and every
     control that only opens a sheet or navigates answer the finger by themselves and return
     nothing; every control that waits on the server RETURNS its promise, so holdActionBusy shows
     its spinner for exactly that long and refuses a second tap meanwhile. */
  houseview(view){ houseViewSwitch(view); },
  hmenu(){ houseMenu(); },
  hwithdraw(code){ return houseWithdraw(code); },
  hinviteno(code){ return houseInviteAnswer(code,false); },
  hcreate(){ if(accountProviderId()==='local'){openAccountSheet({reason:'rivals.house.needs_account'});return;} void App.go('houseedit',{mode:'create'}); },
  hsettings(){ void App.go('houseedit',{mode:'edit'}); },
  hbshape(value){ houseEditPick('shape',value); },
  hbcolor(value){ houseEditPick('color',value); },
  hbaccent(value){ houseEditPick('accent',value); },
  hbemblem(value){ houseEditPick('emblem',value); },
  hbframe(value){ houseEditPick('frame',value); },
  hbbanner(value){ houseEditPick('banner',value); },
  hbmode(value){ houseEditPick('mode',value); },
  hcreatego(){ houseCreateAsk(); },
  hcreateconfirm(){ return houseCreate(); },
  hsavego(){ return houseSaveSettings(); },
  hrules(){ openOutboundLink(legalPageUrl(HYPE_RIVALS_TERMS_URL+'#community')); },
  hrequests(){ void App.go('houserequests',{}); },
  hreqok(tag){ return houseRequestAnswer(tag,true); },
  hreqno(tag){ return houseRequestAnswer(tag,false); },
  hmember(tag){ houseMemberSheet(friendlyTag(tag)); },
  hprofile(tag){ houseOpenPlayer(tag); },
  hpromote(tag){ return houseMemberRole(tag,true); },
  hdemote(tag){ return houseMemberRole(tag,false); },
  hremoveask(tag){ houseRemoveAsk(tag); },
  hremovego(tag){ return houseRemove(tag); },
  htransferask(tag){ houseTransferAsk(tag); },
  htransfergo(tag){ return houseTransfer(tag); },
  hcallback(tag){ return houseCallBack(tag); },
  hshowonline(_arg,node){ return houseShowOnlineToggle(node); },
  hinvite(){ void houseInviteSheet(); },
  hinvitego(tag,node){ return houseInviteSend(tag,node); },
  hinvitetype(_arg,node){ const field=node?.closest?.('.dialog')?.querySelector?.('[data-house-invite-tag]'); return houseInviteSend(field?.value,node); },
  hshare(code){ houseShareDialog(code); },
  hsharenative(){ return houseShareNative(); },
  hsharewa(){ houseShareWhatsApp(); },
  hsharemsgr(){ return houseShareMessenger(); },
  hcopylink(){ return houseCopyLink(); },
  hcopycode(_arg,node){ return houseCopyCode(node); },
  hleaveask(){ return houseLeaveAsk(); },
  hleavego(){ return houseLeave(); },
  hreportask(code,node){ houseReportAsk(code,node); },
  hreason(reason,node){ houseReportPick(reason,node); },
  hreportgo(){ return houseReportSend(); },
  hretry(){ return App.go(App.route,App.params,{history:NAV_HISTORY_MODE.replace}); },
  /* end HOUSES-SHELL actions */
  /* -------------------------------------------------------------------------------------------
     Spacer between the SHELL and FEED anchors. Add nothing here: these lines are what keep the
     two families in separate merge hunks.
     -------------------------------------------------------------------------------------------
  */
  /* HOUSES-FEED actions */
  /* The Feed (U2): Give, the Help sheet, the card-request picker, sharing a deck and saving one, the
     composer and its emoji panel, message actions and moderation. Each is one line into the FEED
     region. A handler that waits on the network returns its promise, so holdActionBusy marks the
     control; Send does not, because the bubble it puts up is its answer. */
  hfgive(arg){ return houseFeedGive(arg); },
  /* Clan friendly battles: the row of the sheet opens the mode dialog, a row of the dialog posts the offer, and Play
     and Cancel on an offer return their call, so the control holds until the server answers. */
  hffriendly(){ houseFriendlyDialog(); },
  hffsend(mode){ return houseFriendlySend(String(mode||'')); },
  hffplay(arg){ return houseFriendlyPlay(arg); },
  hffcancel(arg){ return houseFriendlyCancel(arg); },
  hfhelp(){ houseFeedHelpSheet(); },
  hfask(){ houseFeedRequestPicker(); },
  hfaskcard(arg){ return houseFeedSheetPick(()=>houseFeedRequestCard(arg)); },
  hfshare(){ return houseFeedShareDeckPicker(); },
  hfsharedeck(arg){ return houseFeedSheetPick(()=>houseFeedShareDeck(arg)); },
  hfsave(arg){ return houseFeedSaveDialog(arg); },
  hfsavepick(arg){ houseFeedSavePick(arg); },
  hfsavereplace(){ return houseFeedSaveReplace(); },
  hfsavenew(){ return houseFeedSaveNew(); },
  hfsend(){ houseChatSendComposed(); },
  hfresend(arg){ return houseChatResend(arg); },
  hfemoji(){ houseEmojiToggle(); },
  hfmore(){ return houseFeedLoadEarlier(); },
  hfretry(){ return houseFeedRetryRead(); },
  hfjump(){ houseFeedJump(); },
  hfmsg(arg){ return houseFeedMessageActions(arg); },
  hfprofile(arg){ return openPublicProfile(arg); },
  hfreport(arg){ houseFeedReportSheet(arg); },
  hfreportgo(arg){ return houseFeedReport(arg); },
  hfblockask(arg){ houseFeedBlockAsk(arg); },
  hfblock(arg){ return houseFeedBlock(arg); },
  hfdelask(arg){ houseFeedDeleteAsk(arg); },
  hfdel(arg){ return houseFeedDelete(arg); },
  hfmuteask(arg){ houseFeedMuteAsk(arg); },
  hfmute(arg){ return houseFeedMute(arg); },
  hfmutemember(arg){ houseFeedMuteMemberAsk(arg); },
  hfunmute(arg){ return houseFeedUnmute(arg); },
  hfslow(arg){ return houseFeedSetSlowMode(arg); },
  hfappeal(){ houseFeedAppealDialog(); },
  hfappealgo(_arg,node){ return houseFeedAppealSend(node); },
  hfrules(){ openOutboundLink(legalPageUrl(HOUSE_COMMUNITY_RULES_URL)); },
  hfshareage(){ return houseAgeShare(); },
  /* end HOUSES-FEED actions */
  /* -------------------------------------------------------------------------------------------
     Spacer between the FEED and WEEK anchors. Add nothing here: these lines are what keep the
     two families in separate merge hunks.
     -------------------------------------------------------------------------------------------
  */
  /* HOUSES-WEEK actions */
  /* This week, the Boss battle and the Boss Chest (HOUSES-WEEK). Fight and Fight again return the
     fight, so the control stays busy until it answers and a second tap is refused; the deck choice and
     the Borrow picker change nothing on the server. */
  housebossfight(_arg,node){ return houseBossFight(node,'week'); },
  housebossdecks(){ houseBossDeckSheet(); },
  housebossdeckpick(id){ houseBossDeckPick(id); },
  /* The Boss deck helper: its sheet, its two saves (each returns its save, so the control stays busy until it
     answers) and the borrow it hands to the Borrow picker. */
  housebosshelper(){ houseBossHelperOpen(); },
  housebosshelpernew(_arg,node){ return houseBossHelperSave(node,'new'); },
  housebosshelperupdate(_arg,node){ return houseBossHelperSave(node,'update'); },
  housebosshelperborrow(){ return houseBossHelperBorrow(); },
  houseborrowopen(){ return houseBorrowPickerOpen(); },
  houseborrowcard(id){ houseBorrowPickerCard(id); },
  houseborrowlender(tag){ houseBorrowPickerLender(tag); },
  houseborrowslot(id){ houseBorrowPickerSlot(id); },
  houseborrowback(){ houseBorrowPickerBack(); },
  houseborrowclear(){ houseBorrowClear(); },
  housechestopen(week,node){ return houseBossChestOpen(week,node); },
  houseweekover(){ return houseWeekOverOpen(); },
  housecrowd(_arg,node){
    const last=node?._rrCrowdWeek;
    // Resuming from the background can refresh the same week behind its open dialog.
    const clan=last?.group.find(row=>row?.mine===true)?.house?.code;
    const ready=()=>ov.contains(node)&&Runtime.house?.code===clan&&Runtime.houseWeek?.last?.week_start===last.week_start;
    if(!last||!ready()||!afterHoursEnabled())return;
    // Tied Star Players come first, then the other spotlights of this race. A missing face
    // gets the emblem, never a portrait from the current roster or a different week.
    const tags=new Set();
    for(const key of ['star_player','top_helper','top_lender']){
      const winners=last.spotlights[key];
      if(Array.isArray(winners))for(const tag of winners)if(tag)tags.add(tag);
    }
    const [left=null,right=null]=[...tags].slice(0,2).map(tag=>avatarSrc(housePerson(last.people,tag).av));
    requestPresentation(()=>playAfterHours('crowd',node,{arena:currentArena().arena,left,right,ready,mark:node}),'house-crowd');
  },
  /* The division chip of the race and the level and division under the House name: Level and division. */
  houseranks(){ houseRanksOpen(); },
  houseweekopen(){ return houseWeekOpen(); },
  houseweekretry(_arg,node){ return houseWeekRetry(node); }
  /* end HOUSES-WEEK actions */
  /* ================================================================ end HOUSES actions */
});
return Object.freeze({screens:Object.freeze(screens),houseNavAlertReveal,houseHintReceived,houseFeedPushReceived,
  houseFeedRemovedReceived,houseFeedHubConnected,houseFeedPanelAway,houseRosterHubConnected,houseWeekRepaintAll,houseFeedRefusedTap,
  houseWeekRefusedTap,houseFeedHooks,houseFeedWatched,houseFriendlyHinted});
};
globalThis.__HYPE_RIVALS_ROUTE_HOUSE__ = "RIVALS_ROUTE_HOUSE_V65";
})();
/* RIVALS_ROUTE_HOUSE_V65 */
