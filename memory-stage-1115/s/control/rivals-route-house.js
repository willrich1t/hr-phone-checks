


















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
afterHoursEnabled,arenaAtTrophies,arenaCatalog,artPairs,artSettle,artShownIn,avatarFrameHtml,avatarLayer,avatarSrc,backHead,beginActionBusy,
captureAccountContinuation,cardArtAttrs,clamp,closeOverlay,commercePlayerId,copyPlainText,curIcon,currentArena,deckCardsOf,
deckTabNumber,el,endEntrance,enrichCard,ensurePaymentHub,esc,fillWaitingRegion,fitTightLabels,fmt,fmtDurTop,fmtSeconds,friendlyCopyLink,
friendlyEnterHouse,friendlyGhostButton,friendlyGoldButton,friendlyModeDialog,friendlyModeLabel,friendlyModeMarkHtml,friendlyModeRowsHeld,
friendlyOnHandset,friendlyPastedTag,friendlyTag,houseAdopt,houseAdoptMine,houseAfterRefusal,
houseAlertChestWeeks,houseAlertCount,houseAlertParts,houseAlertSeenRecord,houseAlertSeenStore,houseAlertUnseen,houseBadgeHtml,
houseBadgeOf,houseBadgeSlot,houseBdi,houseBossBattleCards,houseBossBattlesLeft,houseBossBonusCount,houseBossDeckCards,
houseBossDeckChoice,houseBossFight,houseBossFightOut,houseBossHelperNeedsText,houseBossNextRefillIn,houseBossSwapPlan,houseCardRowHtml,houseCodeFromHouseLink,
houseCodeFromLink,houseDivisionName,houseDotsHtml,houseFeedLine,houseFeedTabLabel,houseFeedUnseenTake,houseFramedFaceHtml,houseIntentsSeenInFeed,houseInviteAnswer,houseIsolate,listSeparator,
houseJoinActionHtml,houseLanguageName,houseMark,housePerson,houseRaceGradeArt,houseRaceGradeName,houseRaceMoveHtml,
houseRacePlaceName,houseRaceStripInnerHtml,houseRaceStripsPaint,houseRanksBodyHtml,houseReadMine,houseRefreshRoute,
houseRich,houseSavePreference,houseSeatsText,houseStarsText,houseBattlesLeftText,houseTabMarkHtml,houseTabMarkLabel,houseUI,houseViewKeep,houseViewLast,houseWeekDateFormats,houseWeekDay,houseWeekFetch,houseWeekNow,
houseWeekPersonName,houseWeekState,houseWeekWarm,houseWireId,hudPills,hydrateArt,idLtrHtml,intlDigits,intlGraphemes,
intlNumber,iosStandaloneShellBox,isTelegram,legalPageUrl,loadoutDeckIds,loadoutRowsOf,loadoutVersionOf,
localizedFailure,lootToItems,ltrNumbers,maxLoadoutsOf,maybeAskHouseNotifications,medallionStyle,motionArrive,nameIsolate,
nativeShareSheet,newHouseChatMessageId,nextFreeLoadoutId,openAccountSheet,openAppLink,openOutboundLink,
openPublicProfile,ov,overlay,paintKeepingArt,paintSettingsToggle,parkPlaceholderScreen,playAfterHours,playerMedallion,ppAgo,queueDeckOperation,
refreshOnboardingAfterGrant,requestId,requestPresentation,rewardLoot,routeShellBody,sameLoadoutId,scr,scrimTapCloses,
scrollerTabStopAttrs,settingsSwitchTrack,shareLinkDialog,shareLinkOf,showActionFailure,skBorrowCards,skHouseCard,
skHouseFeed,skHouseInvite,skHouseMembers,skHouseWeek,stableScope,stateArtHtml,svg,
syncNavAlerts,tickText,toast,triggerAudioAfter,uiAsset,unlocksAtArenaHtml,wireActionAccessibility,wireCard,wireCardId}=app;
const screens={};












function houseScreenNode(content){
  if(content&&typeof content==='object'&&content.nodeType===1)return content;
  const node=el('div',{class:'screen'});
  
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







const HOUSE_ROUTES=Object.freeze(['house','housepage','houseedit','houserequests']);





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


function houseLoadingShellHtml(title,back){
  return (back?backHead(title):'<div class="scr-head"><span class="scr-title" style="flex:1">'+esc(title)+'</span></div>')
    +'<div class="scr-body rr-skel" aria-hidden="true">'+routeShellBody('list')+'</div>';
}







const HOUSE_VIEWS=Object.freeze(['week','feed','members']);



const HOUSE_NAME_MIN=3,HOUSE_NAME_MAX=20,HOUSE_NAME_UNITS_MAX=64;
const HOUSE_SEARCH_MIN=2,HOUSE_SEARCH_DEBOUNCE_MS=300;


const HOUSE_MEMBERS_FRESH_MS=5000;
const HOUSE_ROLE_RANK=Object.freeze({member:1,elder:2,coleader:3,leader:4});
const HOUSE_FRAME_IDS=Object.freeze([1,2,3,4,5,6]),HOUSE_BANNER_IDS=Object.freeze([1,2,3,4]);


const HOUSE_REPORT_REASONS=Object.freeze(['offensive_name','hate','sexual','harassment','threats','personal_info','spam','child_safety','self_harm','other']);


function houseRoleName(role){
  switch(String(role||'')){
    case 'leader':return L('rivals.ui.house_role_leader');
    case 'coleader':return L('rivals.ui.house_role_coleader');
    case 'elder':return L('rivals.ui.house_role_elder');
    default:return L('rivals.ui.house_role_member');
  }
}
function houseRoleRank(role){return HOUSE_ROLE_RANK[String(role||'')]||0;}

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






function houseFaceHtml(person,size){
  return houseFramedFaceHtml('<span class="lb-face house-face" style="width:'+size+';height:'+size+';'+medallionStyle(person)+'">'+esc(person.ini)+avatarLayer(person.av)+'</span>',person,size);
}
function houseDivisionIcon(grade){
  const index=Math.min(5,Math.max(1,Math.trunc(Number(grade))||1))-1;
  return '<img class="house-division-ic" src="'+esc(uiAsset(HOUSE_ART.divisions[index],'route_house'))+'" alt="" aria-hidden="true">';
}




const HOUSE_NAME_TOKEN='@@house.name@@';
function houseNamedHtml(sentence,name){return esc(sentence).split(HOUSE_NAME_TOKEN).join('<bdi>'+esc(name)+'</bdi>');}

function houseCodeLabel(code){return '#'+houseCodeFromLink(code);}






function houseWebLink(code){
  return shareLinkOf('/h/',houseCodeFromLink(code));
}
function houseShareLink(code){return houseWebLink(code);}

function houseCodeFromText(raw){return houseCodeFromLink(raw)||houseCodeFromHouseLink(raw);}
function houseMineCached(maxAgeMs){
  const cached=Runtime.houseMembers;
  if(!cached||!cached.mine||!Number.isFinite(cached.at))return null;
  return Date.now()-cached.at<=maxAgeMs?cached.mine:null;
}


function houseCreateCost(mine){
  const cost=Math.trunc(Number(mine?.create_cost));
  return Number.isSafeInteger(cost)&&cost>=0?cost:null;
}
function houseEyebrowHtml(text,extra){return '<div class="house-eyebrow"'+(extra||'')+'>'+esc(text)+'</div>';}





async function houseScreenHtml(params,navScope){
  const signal=navScope?.abortController?.().signal;
  const options=signal?{signal}:undefined;
  const recommended=!Runtime.house?.code?RivalsAPI.getRecommendedHouses(5,false,options).then(answer=>({answer}),error=>({error})):null;
  const mine=await houseReadMine(signal);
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



function houseViewPick(params){
  const asked=String(params?.view||'');
  const view=HOUSE_VIEWS.includes(asked)?asked:houseViewLast();
  houseViewKeep(view);
  return view;
}
function houseTabNode(mine,params,navScope){
  const view=houseViewPick(params);
  const node=el('div',{class:'screen house-screen','data-house-screen':'tab'});
  node.innerHTML=houseTabHeadHtml()
    

    +'<div class="house-top">'+houseHeaderHtml(mine.house)+houseTabsHtml(view)+houseStripHtml(view)+'</div>'
    +'<div class="scr-body house-view" data-house-view="'+view+'">'+houseViewHtml(view,navScope)+'</div>';
  houseViewLifecycle(node,{view,code:String(mine.house.code||''),role:String(mine.role||'')},navScope);
  return node;
}

function houseBannerEffectId(house){
  const id=Number(house?.cosmetic_banner);
  return Number.isInteger(id)&&id>=1&&id<=HOUSE_ART.bannerEffects.length?id:0;
}


function houseBannerEffectHtml(house,cls){
  const id=houseBannerEffectId(house);
  return id?'<span class="'+cls+'" aria-hidden="true"><img src="'+esc(uiAsset(HOUSE_ART.bannerEffects[id-1],'route_house'))+'" alt=""></span>':'';
}





function houseHeaderHtml(house){
  const frame=house.cosmetic_frame??house.frame;
  return '<div class="house-head">'
    +houseBadgeSlot(house.badge,'2.6rem',frame?{frame}:{})
    +'<div class="house-head-text">'
      +'<span class="house-head-name"><bdi>'+esc(house.name)+'</bdi></span>'
      +'<span class="house-head-sub house-dots">'
        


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
  


  const tab=(id,label)=>{
    const named=houseTabMarkLabel(id,label);
    return '<button type="button" class="tap seg-tab house-tab'+(id===view?' on':'')+'" role="tab" data-act="houseview:'+id+'"'+(named?' aria-label="'+esc(named)+'"':'')+' aria-selected="'+String(id===view)+'" tabindex="'+(id===view?'0':'-1')+'">'
      +'<span class="house-tab-label"><span class="house-tab-text">'+esc(label)+'</span>'+houseTabMarkHtml(id)+'</span></button>';
  };
  return '<div class="seg house-tabs" role="tablist" aria-label="'+esc(L('rivals.ui.house_views'))+'">'
    +tab('week',L('rivals.ui.house_view_week'))+tab('feed',houseFeedTabLabel())+tab('members',L('rivals.ui.house_view_members'))
    +'</div>';
}





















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
function houseViewLifecycle(node,start,navScope){
  if(!navScope)return;
  const state={view:start.view,code:start.code,role:start.role,entered:false};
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
  
  navScope.abortController().signal.addEventListener('abort',leave,{once:true});
  navScope.listen(document,'visibilitychange',()=>{
    if(!navScope.committed||navScope.disposed)return;
    if(document.visibilityState==='hidden'){leave();return;}
    enter();
    

    if(state.view!=='members')void houseRefreshHeader(navScope);
  });
}











function houseViewSwitch(to){
  if(!HOUSE_VIEWS.includes(to)||App.route!=='house')return;
  const scope=App.currentNavigationScope(),state=scope?.routeState?.houseView;
  const screen=scr.firstElementChild,old=screen?.querySelector('.house-view');
  if(!state||!old||state.view===to)return;
  state.leave();
  state.view=to;houseViewKeep(to);
  if(App.params&&Object.hasOwn(App.params,'view'))App.params={...App.params,view:to};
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
  

  motionArrive(container,{delay:80,record:to==='feed'});
  state.enter();
}


async function houseRefreshHeader(navScope){
  let mine=null;
  try{mine=await houseReadMine(navScope.abortController().signal);}catch(_){return;}
  if(navScope.disposed||App.isNavigationScopeSuperseded(navScope)||App.route!=='house')return;
  houseApplyMine(mine,navScope);
}


function houseApplyMine(mine,navScope){
  const state=navScope?.routeState?.houseView;
  if(!state)return false;
  if(!mine.house||String(mine.house.code||'')!==state.code||String(mine.role||'')!==state.role){
    const owner=App.backgroundOwner();
    if(App.ownsPresentation(owner))void App.goOwned(owner,'house',App.params,{history:NAV_HISTORY_MODE.replace});
    else App.refreshWhenFree(owner,'house-membership');
    return false;
  }
  const count=scr.firstElementChild?.querySelector?.('[data-house-online]');
  if(count)count.textContent=L('rivals.ui.house_online_count',{count:fmt(mine.house.online_count)});
  return true;
}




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
  

  navScope?.afterMountBeforeEnter?.(()=>{houseAlertShown({chests:houseAlertChestWeeks(mine),invites:Array.isArray(mine.invites)?mine.invites.length:0});});
  return node;
}
function houseCreateButtonHtml(cost){
  const price=cost==null
    ?'<span class="house-cost">'+curIcon('coin')+'<span>'+esc(L('rivals.ui.house_create_costs_coins'))+'</span></span>'
    :'<span class="house-cost">'+curIcon('coin')+'<span class="num">'+esc(fmt(cost))+'</span></span>';
  return '<button type="button" class="btn btn-violet house-create-btn" data-act="hcreate"><span class="house-create-label">'+esc(L('rivals.ui.house_create'))+'</span>'+price+'</button>';
}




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
  


  const rows=houses.map(house=>houseCardRowHtml(house,house.active===true?{sub:active,subClass:'house-card-active'}:{})).join('');
  return houseEyebrowHtml(L('rivals.ui.house_find_recommended'))
    +(rows?'<div class="house-list" data-house-recommended>'+rows+'</div>'
      :'<div class="house-empty" data-house-recommended-empty>'+houseStateArtHtml(HOUSE_ART.states.none,'house-empty-art')+'<p>'+esc(L('rivals.ui.house_find_none_yet'))+'</p></div>');
}


function houseSearchWire(node,navScope){
  const input=node.querySelector('[data-house-search]'),results=node.querySelector('[data-house-results]'),browse=node.querySelector('[data-house-browse]');
  if(!input||!results||!browse||!navScope)return;
  let timer=null,controller=null;
  const clear=()=>{results.hidden=true;results.innerHTML='';browse.hidden=false;};
  const run=async()=>{
    timer=null;
    


    endEntrance(node);
    const raw=String(input.value||'').trim();
    const code=houseCodeFromText(raw),query=code||raw.replace(/^#/,'').trim();
    controller?.abort();controller=null;
    const seq=++houseUI.searchSeq;
    let length=0;
    try{length=[...intlGraphemes(activeLocale()).segment(query)].length;}catch(_){length=query.length;}
    if(!code&&length<HOUSE_SEARCH_MIN){clear();return;}
    controller=navScope.abortController();
    results.hidden=false;browse.hidden=true;
    results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))+'<div class="house-list house-search-wait rr-skel-in" aria-hidden="true">'+skHouseCard(2)+skHouseCard(2)+skHouseCard(2)+'</div>';
    try{
      const answer=await RivalsAPI.searchHouses(query,{signal:controller.signal});
      if(seq!==houseUI.searchSeq||navScope.disposed||App.isNavigationScopeSuperseded(navScope))return;
      const houses=Array.isArray(answer?.houses)?answer.houses:[];
      results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))
        +(houses.length?'<div class="house-list" data-house-search-results>'+houses.map(house=>houseCardRowHtml(house)).join('')+'</div>'
          :'<p class="house-empty-line" data-house-search-none>'+esc(L('rivals.ui.house_find_none'))+'</p>');
      wireActionAccessibility(results);hydrateArt(results);
    }catch(error){
      if(error?.name==='AbortError'||seq!==houseUI.searchSeq||navScope.disposed)return;
      results.innerHTML=houseEyebrowHtml(L('rivals.ui.house_find_results'))+'<p class="house-empty-line">'+esc(localizedFailure(error))+'</p>';
    }
  };
  navScope.listen(input,'input',()=>{
    if(timer!=null)navScope.cancelAfter(timer);
    timer=navScope.after(()=>{void run();},HOUSE_SEARCH_DEBOUNCE_MS);
  });
  


  navScope.listen(input,'keydown',event=>{
    if(event.key!=='Enter'||event.isComposing||event.keyCode===229)return;
    event.preventDefault();
    if(timer!=null)navScope.cancelAfter(timer);
    void run();
  });
}









let houseMembersRead=null;
function houseMembersViewHtml(navScope){
  const mine=houseMineCached(Number.POSITIVE_INFINITY);
  return '<div class="house-members" data-house-members>'+(mine?.house?houseMembersBodyHtml(mine):'<div class="rr-skel-in" aria-hidden="true">'+skHouseMembers()+'</div>')+'</div>';
}
function houseMembersViewEnter(node,navScope){
  const body=node?.querySelector?.('[data-house-members]'),cached=houseMineCached(Number.POSITIVE_INFINITY);
  if(body?.querySelector?.('.house-members-head')){
    houseMembersShown(cached);
    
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

function houseMembersShown(mine){
  if(!mine?.house||!HOUSE_ELDER_ROLES.includes(String(mine.role||'')))return false;
  return houseAlertShown({requests:Array.isArray(mine.requests)?mine.requests.length:0});
}
function houseMembersViewLeave(){
  houseMembersRead?.abort();houseMembersRead=null;
  houseRosterLiveLeave();
  return true;
}



const houseMembersPainted=new WeakMap();
function houseMembersPaint(node,mine){
  const body=node?.querySelector?.('[data-house-members]');
  if(!body||!body.isConnected||!mine?.house)return false;
  const html=houseMembersBodyHtml(mine);
  if(houseMembersPainted.get(body)===html){houseMembersShown(mine);return false;}
  const top=node.scrollTop;
  
  paintKeepingArt(body,html);
  node.scrollTop=top;
  houseMembersPainted.set(body,html);
  wireActionAccessibility(body);hydrateArt(body);
  houseMembersShown(mine);
  return true;
}













const HOUSE_ROSTER_LEAVE_GRACE_MS=1500;
const HOUSE_ROSTER_READ_DELAY_MS=600;
const HOUSE_ROSTER_REOPEN_MS=10000;
const HOUSE_ROSTER_ENDING_HINTS=Object.freeze(['removed','left','disbanded']);
const hrView={entered:false,token:0,code:'',node:null,scope:null,hub:'closed',hubConnection:null,leaveTimer:null,retry:null,retryMs:0,readTimer:null,reading:false,again:false,missed:false};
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

async function houseRosterOpen(token){
  const code=hrView.code;
  hrView.hub='opening';
  const answer=await houseRosterHubOpen();
  if(!houseRosterCurrent(token)){
    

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
  if(answer==='ok'){hrView.retryMs=0;houseRosterReadSoon(token);}
}



function houseRosterOnline(){
  const token=hrView.token;
  if(!houseRosterCurrent(token)||document.visibilityState==='hidden'||hrView.hub==='opening')return;
  if(hrView.hub==='open'&&!!Runtime.paymentHub&&hrView.hubConnection===Runtime.paymentHub)return;
  hrView.hub='closed';hrView.hubConnection=null;
  void houseRosterOpen(token);
}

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
    try{mine=await houseReadMine(navScope?.abortController?.().signal);}catch(_){return;}
    if(!houseRosterCurrent(token)||navScope?.disposed||(navScope&&App.isNavigationScopeSuperseded(navScope)))return;
    
    if(!houseApplyMine(mine,navScope))return;
    houseMembersPaint(node,mine);
  }finally{
    hrView.reading=false;
    if(hrView.again){hrView.again=false;houseRosterReadSoon(token);}
  }
}

function houseRosterRegistrationEnded(p){
  if(!p||!HOUSE_ROSTER_ENDING_HINTS.includes(String(p.reason||''))||p.houseCode!==hrView.code||hrView.hub==='closed')return false;
  houseRosterHubKeep();
  hrView.hub='closed';hrView.hubConnection=null;
  return true;
}

function houseRosterHubConnected(){
  if(!hrView.entered&&hrView.hub==='leaving'){houseRosterHubKeep();hrView.hub='closed';hrView.hubConnection=null;return false;}
  const token=hrView.token;
  if(!houseRosterCurrent(token)||document.visibilityState==='hidden')return false;
  if(hrView.hub==='opening'||(hrView.hub==='open'&&hrView.hubConnection===Runtime.paymentHub))return false;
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


async function houseShowOnlineToggle(row){
  if(!row)return;
  const next=row.getAttribute('aria-checked')!=='true';
  paintSettingsToggle(row,next);
  const release=beginActionBusy(row,'toggle');
  try{
    await houseSavePreference('house_show_online',next);
    const cached=Runtime.houseMembers?.mine,self=cached?.members?.find?.(member=>member.is_self===true);
    if(self){if(next)self.online=true;else delete self.online;}
    const body=row.isConnected?row.closest('[data-house-members]'):null;
    if(body&&cached){body.innerHTML=houseMembersBodyHtml(cached);wireActionAccessibility(body);hydrateArt(body);}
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
    const body=scr.firstElementChild?.querySelector?.('[data-house-members]');
    if(body&&mine){body.innerHTML=houseMembersBodyHtml(mine);wireActionAccessibility(body);hydrateArt(body);}
  }catch(error){showActionFailure(error);}
}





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



function houseOpenPlayer(raw){
  const tag=friendlyTag(raw);
  if(!tag)return;
  if(houseFeedIsSelf(tag)){void App.go('profile');return;}
  void openPublicProfile(tag);
}

async function houseMemberRole(tag,up){
  const target=friendlyTag(tag);
  if(!target)return;
  const owner=App.presentationOwner();
  const name=housePerson(Runtime.houseMembers?.mine?.people,target).name;
  try{
    const drawn=houseMemberSheetDrawn?.tag===target?houseMemberSheetDrawn.role:'';
    const answer=up?await RivalsAPI.promoteHouseMember(target,drawn):await RivalsAPI.demoteHouseMember(target,drawn);
    toast(L('rivals.ui.house_role_changed',{name:houseIsolate(name),role:houseRoleName(answer?.role)}),'i-check');
    Runtime.houseMembers=null;
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-role');
  }catch(error){showActionFailure(error);}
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
    Runtime.houseMembers=null;
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-remove');
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);}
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
    Runtime.houseMembers=null;
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    await houseRefreshRoute(owner,'house-transfer');
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);}
}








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
  return housePageNode(page);
}
function housePageNode(page){
  const house=page.house,code=houseCodeFromLink(house.code),people=page.people||{};
  const members=(Array.isArray(page.members)?page.members:[]).slice().sort((a,b)=>houseRoleRank(b.role)-houseRoleRank(a.role)||(Number(b.trophies)||0)-(Number(a.trophies)||0));
  const share='<button type="button" class="iconbtn" data-act="hshare:'+code+'" aria-label="'+esc(L('rivals.ui.house_menu_share'))+'">'+svg('i-share')+'</button>';
  const mode=house.join_mode==='open'
    ?'<span class="house-meta-chip">'+svg('i-door-open')+esc(L('rivals.ui.house_mode_open'))+'</span>'
    :'<span class="house-meta-chip">'+svg('i-hand')+esc(L('rivals.ui.house_mode_request'))+'</span>';
  const floor=Number(house.trophy_floor)>0?'<span class="house-meta-chip">'+svg('i-trophy','','width:.85rem;height:.85rem')+'<span class="num">'+esc(fmt(house.trophy_floor))+'+</span></span>':'';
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
        


        const inner='<span class="house-page-member-face" aria-hidden="true">'+houseFaceHtml(person,'2.4rem')+'</span>'
          +'<span class="house-page-member-main"><span class="house-page-member-name name-row"><bdi class="name-cut" dir="auto">'+esc(person.name)+'</bdi></span>'
          +'<span class="house-role house-role-'+esc(String(member.role||'member'))+'">'+esc(houseRoleName(member.role))+'</span></span>'
          +'<span class="house-page-member-trophies num">'+svg('i-trophy','','width:.8rem;height:.8rem')+esc(fmt(member.trophies))+'</span>';
        return '<div class="house-page-member" role="listitem">'
          +(tag?'<button type="button" class="house-page-member-open" data-act="hprofile:'+esc(tag)+'">'+inner+'</button>':'<span class="house-page-member-open">'+inner+'</span>')
          +'</div>';
      }).join('')+'</div>'
      +'<button type="button" class="house-report-link" data-act="hreportask:'+code+'">'+esc(L('rivals.ui.house_report_name'))+'</button>'
    +'</div>';
  return node;
}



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
    await houseReadMine().catch(()=>null);
    await houseRefreshRoute(owner,'house-withdraw');
  }catch(error){showActionFailure(error);await houseAfterRefusal(error,owner);}
}


async function houseRequestsHtml(params,navScope){
  const mine=await houseReadMine(navScope?.abortController?.().signal);
  const node=el('div',{class:'screen house-screen','data-house-screen':'requests'});
  const role=String(mine?.role||'');
  if(!mine?.house||!HOUSE_ELDER_ROLES.includes(role)){
    node.innerHTML=backHead(L('rivals.ui.house_requests_title'))
      +'<div class="scr-body house-requests" data-house-requests-refused><p class="house-empty-line">'+esc(L('rivals.ui.house_requests_elders'))+'</p></div>';
    return node;
  }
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
        :'<div class="house-empty" data-house-requests-empty>'+houseStateArtHtml(HOUSE_ART.states.no_requests,'house-empty-art')+'<p>'+esc(L('rivals.ui.house_requests_none'))+'</p></div>')
    +'</div>';
  navScope?.afterMountBeforeEnter?.(()=>{houseMembersShown(mine);});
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
  }catch(error){showActionFailure(error);}
  await houseRefreshRoute(owner,'house-requests');
}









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
  const form=houseFormFrom(mode,mine);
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
  const form={mode,cost:houseCreateCost(mine),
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
function houseNameLength(name){
  try{return [...intlGraphemes(activeLocale()).segment(String(name||''))].length;}catch(_){return Array.from(String(name||'')).length;}
}
function houseNameLocked(form){return form.mode==='edit'&&Number.isFinite(form.nameAvailableUtc)&&form.nameAvailableUtc>Date.now();}
function housePairAllowed(color,accent){
  if(color===accent)return false;
  try{return houseColorPairAllowed(color,accent)===true;}catch(_){return false;}
}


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
  return L('rivals.ui.house_floor_option',{arena,trophies:fmt(gate)});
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


function houseFormProblem(form){
  if(form.frozen)return L('rivals.ui.house_settings_frozen');
  const length=houseNameLength(form.name.trim());
  if(!houseNameLocked(form)&&(length<HOUSE_NAME_MIN||length>HOUSE_NAME_MAX))return L('rivals.ui.house_name_hint',{min:fmt(HOUSE_NAME_MIN),max:fmt(HOUSE_NAME_MAX)});
  if(!housePairAllowed(form.badge.color,form.badge.accent))return L('rivals.ui.house_edit_contrast_hint');
  return '';
}

function houseSettingsChanges(form){
  const original=form.original||{},changes={};
  const name=form.name.trim();
  if(!houseNameLocked(form)&&name!==original.name)changes.name=name;
  if(JSON.stringify(form.badge)!==JSON.stringify(original.badge))changes.badge={...form.badge};
  for(const field of ['language','join_mode','trophy_floor','cosmetic_frame','cosmetic_banner'])if(form[field]!==original[field])changes[field]=form[field];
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

function houseCreateAsk(){
  const form=App.currentNavigationScope()?.routeState?.houseForm,node=scr.firstElementChild;
  if(!form||form.mode!=='create'||!node)return;
  const problem=houseFormProblem(form);
  if(problem){houseNameError(node,problem);return;}
  const name=form.name.trim();
  const cost=form.cost==null?esc(L('rivals.ui.house_create_costs_coins')):esc(L('rivals.ui.house_create_cost',{cost:fmt(form.cost)}));
  houseConfirmDialog({label:L('rivals.ui.house_create'),titleHtml:houseNamedHtml(L('rivals.ui.house_create_confirm',{name:HOUSE_NAME_TOKEN}),name),
    bodyHtml:'<div class="house-confirm-badge">'+houseBadgeSlot(form.badge,'4rem')+'</div><p class="house-confirm-cost">'+curIcon('coin')+'<span>'+cost+'</span></p>',
    confirm:L('rivals.ui.house_create'),act:'hcreateconfirm'});
}

function houseEditRefused(error,owner){
  const key=String(error?.messageKey||error?.message||'');
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  const node=App.ownsRoute(owner)&&App.route==='houseedit'?scr.firstElementChild:null;
  if(key==='rivals.house.needs_account'){openAccountSheet({reason:key});return;}
  if(node&&(key==='rivals.house.name_length'||key==='rivals.house.name_invalid'||key==='rivals.house.name_filtered'||key==='rivals.house.name_cooldown'||key==='rivals.house.age_too_young')){
    houseNameError(node,localizedFailure(error));
    node.querySelector('[data-house-name]')?.focus?.({preventScroll:false});
    return;
  }
  showActionFailure(error);
}
async function houseCreate(){
  const scope=App.currentNavigationScope(),form=scope?.routeState?.houseForm;
  if(!form||form.mode!=='create')return;
  const owner=App.presentationOwner();
  try{
    const answer=await RivalsAPI.createHouse({name:form.name.trim(),badge:{...form.badge},language:form.language,join_mode:form.join_mode,trophy_floor:form.trophy_floor,expected_cost:form.cost});
    const coins=Number(answer?.coins);
    if(Number.isFinite(coins)&&coins>=0){Store.get().coins=coins;App.refreshHud();}
    toast(L('rivals.ui.house_created_toast',{house:houseIsolate(String(answer?.house?.name||form.name.trim()))}),'i-check');
    await houseReadMine().catch(()=>null);
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    if(App.ownsPresentation(owner)){
      const outcome=await App.goOwned(owner,'house',{view:'feed'},{history:NAV_HISTORY_MODE.replace});
      if(outcome?.committed!==true)return;
    }
    try{await maybeAskHouseNotifications();}catch(error){console.warn('[house notifications ask]',error?.message||error);}
  }catch(error){
    const key=String(error?.messageKey||error?.message||'');
    if(key==='rivals.store.stale_quote'){
      const mine=await houseReadMine().catch(()=>null);
      if(mine&&App.currentNavigationScope()===scope&&scope?.routeState?.houseForm===form){form.cost=houseCreateCost(mine);const node=App.route==='houseedit'?scr.firstElementChild:null;if(node)houseEditSync(node,form,false);}
    }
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
    await RivalsAPI.saveHouseSettings(changes);
    toast(L('rivals.ui.house_saved_toast'),'i-check');
    await houseReadMine().catch(()=>null);
    if(App.ownsPresentation(owner))await App.goOwned(owner,'house',{},{history:NAV_HISTORY_MODE.replace});
  }catch(error){houseEditRefused(error,owner);}
}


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
      +row('hreportask:'+code,'i-warn',L('rivals.ui.house_report_name'))
      +row('hleaveask','i-leave',L('rivals.ui.house_leave'),'house-action-danger')
    +'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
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


function houseCodeLineHtml(code){
  return '<bdi dir="ltr" class="rv-share-code">'+esc(houseCodeLabel(code))+'</bdi>';
}


async function houseCopyCode(node){
  const code=houseCodeFromLink(houseUI.shareCode);
  if(!code)return false;
  if(await copyPlainText(code,node?.closest?.('.dialog'))){toast(L('rivals.ui.house_code_copied'),'i-check');return true;}
  showActionFailure(new Error('rivals.ui.error_generic'));
  return false;
}



async function houseShareNative(){
  const code=houseUI.shareCode,web=houseWebLink(code);
  if(!web)return;
  try{
    if(isTelegram()){
      const tg=window.Telegram?.WebApp;
      const share='https://t.me/share/url?url='+encodeURIComponent(web)+'&text='+encodeURIComponent(L('rivals.ui.house_share_title'));
      if(tg?.openTelegramLink){tg.openTelegramLink(share);return;}
      window.open(share,'_blank','noopener,noreferrer');
      return;
    }
    if(await nativeShareSheet({url:web}))return;
    if(navigator.share){await navigator.share({url:web});return;}
    await friendlyCopyLink(web);
  }catch(error){if(error?.name!=='AbortError')showActionFailure(error);}
}
function houseShareWhatsApp(){
  const link=houseShareLink(houseUI.shareCode);
  if(!link)return;
  openOutboundLink('https://wa.me/?text='+encodeURIComponent(L('rivals.ui.house_share_title')+String.fromCharCode(10)+link));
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
      

      +'<input class="rv-field num house-invite-field" data-house-invite-tag type="text" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="'+REFERRAL_PASTE_MAX+'" aria-label="'+esc(L('rivals.ui.rivals_type_id'))+'" placeholder="'+esc(L('rivals.ui.rivals_type_id'))+'">'
      +'<button type="button" class="btn btn-gold house-join-btn" data-act="hinvitetype" aria-disabled="true"><span class="sheen"></span><span class="house-btn-label">'+esc(L('rivals.ui.house_invite'))+'</span></button>'
    +'</div>'
    +'<div data-house-invite-lists aria-busy="true"><div class="rr-skel-in" aria-hidden="true">'+skHouseInvite()+'</div></div>'
    +(code?'<button type="button" class="btn btn-ghost house-action-row" data-act="hshare:'+code+'"><span class="house-btn-label">'+svg('i-share','','flex:none;width:1rem;height:1rem')+esc(L('rivals.ui.house_menu_share'))+'</span></button>':'');
  node.appendChild(d);overlay(node,{dismissible:true});App.adoptOverlay(owner);
  const field=d.querySelector('[data-house-invite-tag]'),send=d.querySelector('[data-act="hinvitetype"]');
  const sync=()=>{
    
    const linked=field?friendlyPastedTag(field.value):'';
    if(linked)field.value=linked;
    send?.setAttribute('aria-disabled',friendlyTag(field?.value)?'false':'true');
  };
  field?.addEventListener('input',sync);
  field?.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.isComposing&&event.keyCode!==229){event.preventDefault();send?.click();}});
  sync();
  const lists=d.querySelector('[data-house-invite-lists]');
  return RivalsAPI.getHouseInviteCandidates().then(candidates=>{
    if(!accountContinuationCurrent(account)||!lists.isConnected||!App.ownsInitiatingOverlay(owner))return;
    fillWaitingRegion(lists,houseInviteListsHtml(candidates));
  },error=>{
    if(!lists.isConnected)return;
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    showActionFailure(error);
  });
}
async function houseInviteSend(raw,node){
  const tag=friendlyTag(raw);
  if(!tag)return;
  try{
    await RivalsAPI.sendHouseInvite(tag);
    toast(L('rivals.ui.house_invite_sent'),'i-check');
    const row=node?.closest?.('[data-house-candidate]');
    const button=row?row.querySelector('[data-act^="hinvitego:"]'):null;
    if(button&&button.isConnected){const chip=document.createElement('span');chip.className='house-chip';chip.textContent=L('rivals.ui.house_invited_chip');button.replaceWith(chip);}
    const field=node?.closest?.('.dialog')?.querySelector?.('[data-house-invite-tag]');
    if(field&&!row){field.value='';field.dispatchEvent(new Event('input'));}
  }catch(error){showActionFailure(error);}
}


function houseLeaveAsk(){
  const mine=Runtime.houseMembers?.mine,house=mine?.house;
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
    Runtime.houseMembers=null;
    await houseReadMine().catch(()=>null);
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    if(App.ownsPresentation(owner))await App.goOwned(owner,'house',{},{history:NAV_HISTORY_MODE.replace});
  }catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();showActionFailure(error);}
}


function houseReportAsk(raw,source){
  const code=houseCodeFromLink(raw);
  if(!code)return;
  houseUI.reportCode=code;houseUI.reportReason='';
  const reportTarget=Runtime.houseMembers?.mine?.house;
  

  const page=source?.closest?.('[data-house-page]');
  const name=page?.dataset.housePage===code?page.querySelector('.house-page-name bdi')?.textContent
    :reportTarget?.code===code?reportTarget.name:'';
  const node=el('div',{class:'scrim',onClick:scrimTapCloses()});
  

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
  try{
    await RivalsAPI.reportHouseName(code,reason);
    toast(L('rivals.ui.report_rival_done'),'i-check');
  }catch(error){showActionFailure(error);}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
}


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



function houseAlertView(){
  const house=Runtime.house;
  if(Runtime.housesEnabled!==true||!house||!house.code||!house.alert)return '';
  const unseen=houseAlertUnseen(house);
  return unseen.race?'week':unseen.feed?'feed':unseen.requests?'members':'';
}


function houseNavAlertReveal(){
  if(App.route!=='house')return false;
  const view=houseAlertView(),state=App.currentNavigationScope()?.routeState?.houseView;
  if(!view||!state||state.view===view)return false;
  houseViewSwitch(view);
  return true;
}







function houseHintReceived(p){
  if(Runtime.housesEnabled!==true)return false;
  if(String(p?.reason||'')==='roster')return houseRosterHintReceived(p);
  


  houseFeedRegistrationEnded(p);
  houseRosterRegistrationEnded(p);
  if(!HOUSE_ROUTES.includes(App.route))return false;
  if(String(p?.reason||'')==='removed'&&App.route==='house')toast(L('rivals.ui.house_removed_you'),'i-x');
  

  if(App.route==='houseedit'){
    const account=captureAccountContinuation();
    void RivalsAPI.getHouseMine().then(summary=>{if(accountContinuationCurrent(account))houseAdoptMine(summary);},()=>{});
    return true;
  }
  const owner=App.backgroundOwner();
  if(App.ownsPresentation(owner))void App.goOwned(owner,App.route,App.params,{history:NAV_HISTORY_MODE.replace});
  else App.refreshWhenFree(owner,'house-hint:'+App.route);
  return true;
}













































const HOUSE_FEED_WINDOW=200;
const HOUSE_FEED_LOOKBACK_MS=120000;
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




const hfView={
  root:null,scope:null,entered:false,token:0,code:'',
  hub:'closed',hubConnection:null,hubRetry:null,hubRetryMs:0,hubOpenSeq:0,leaveTimer:null,
  hidden:false,hiddenAt:0,leftAt:0,leftHidden:false,
  abort:null,want:null,reading:null,paging:null,readFailed:false,readRetry:null,readRetryMs:0,readFrom:null,
  pending:new Map(),heldEcho:new Map(),seen:new Set(),stored:new Set(),
  roles:null,muted:null,rolesAt:0,rolesReading:null,
  standing:null,standingReading:null,
  draft:'',draftPlace:null,selStart:0,selEnd:0,
  composing:false,panel:false,panelTab:'smileys',
  keyboardFull:0,keyboardSeen:false,kbUp:false,kbRest:null,kbGoneTimer:0,shellPin:null,
  kbFrame:'',kbTall:0,kbKnown:null,handoverTimer:0,
  place:null,placeWatch:null,placeBatch:0,
  waitUntil:0,waitTimer:null,friendlyTimer:null,
  listeners:[],
  patchQueued:new Set()
};


function houseFeedHouseCode(){return houseCodeFromLink(Runtime.house?.code);}
function houseFeedSelfTag(){return String(Store.get()?.tag||'').trim();}
function houseFeedIsSelf(tag){const self=houseFeedSelfTag(),other=String(tag??'').trim();return !!self&&!!other&&self.toLowerCase()===other.toLowerCase();}
function houseFeedRole(){const role=String(Runtime.house?.role||'').toLowerCase();return HOUSE_FEED_ROLE_RANK[role]?role:'';}
function houseFeedRank(role){return HOUSE_FEED_ROLE_RANK[String(role||'').toLowerCase()]||0;}
function houseFeedIsElder(){return houseFeedRank(houseFeedRole())>=HOUSE_FEED_ROLE_RANK.elder;}
function houseFeedErrorKey(error){return String(error?.messageKey||error?.message||'');}
function houseFeedNow(){return Date.now()+(Number(Runtime.houseFeed?.serverOffsetMs)||0);}



function houseFeedState(){
  const code=houseFeedHouseCode();
  let feed=Runtime.houseFeed;
  if(!feed||typeof feed!=='object'||!(feed.items instanceof Map)||feed.houseCode!==code){
    feed={houseCode:code,items:new Map(),people:{},cursor:null,open:false,hasMore:false,chat:null,slowMode:false,serverOffsetMs:0,readAt:0};
    Runtime.houseFeed=feed;
  }
  return feed;
}
function houseFeedItemId(item){return houseWireId(item?.id);}
function houseFeedSortedItems(){return [...houseFeedState().items.values()].sort((a,b)=>houseFeedItemId(a)-houseFeedItemId(b));}
function houseFeedCursorOf(feed){let top=null;for(const id of feed.items.keys())if(top==null||id>top)top=id;return top;}


function houseFeedRequestOpen(item){return item?.kind==='card_request'&&item.open!==false&&!(Number(item.progress_max)>0&&Number(item.progress)>=Number(item.progress_max));}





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
  }
  if(drawn){
    const moved=new Set([...added,...changed]);
    for(const [id,item] of feed.items)if(!moved.has(id)&&drawn.get(id)!==houseFeedItemHtml(item))changed.push(id);
  }
  if(added.length)houseChatSettleFailed(added);
  if(moved.length)houseFriendlyFollow(moved);
  const trimmed=houseFeedTrim();
  feed.cursor=houseFeedCursorOf(feed);
  return{added:added.filter(id=>!trimmed.includes(id)),changed:changed.filter(id=>!trimmed.includes(id)),trimmed};
}


function houseFeedTrim(){
  const feed=houseFeedState(),dropped=[];
  if(feed.items.size<=HOUSE_FEED_WINDOW)return dropped;
  const ordered=[...feed.items.values()].sort((a,b)=>a.id-b.id);
  let over=feed.items.size-HOUSE_FEED_WINDOW;
  for(const item of ordered){if(over<=0)break;if(houseFeedRequestOpen(item))continue;feed.items.delete(item.id);dropped.push(item.id);over-=1;}
  for(const item of ordered){if(over<=0)break;if(!feed.items.has(item.id))continue;feed.items.delete(item.id);dropped.push(item.id);over-=1;}
  if(dropped.length)feed.hasMore=true;
  return dropped;
}


function houseFeedPerson(tag){
  const key=String(tag??'');
  for(const people of [houseFeedState().people,Runtime.houseMembers?.mine?.people]){
    const person=people&&typeof people==='object'?people[key]:null;
    if(person&&typeof person==='object')return person;
  }
  return {};
}
function houseFeedNameOf(tag){const name=String(houseFeedPerson(tag).display_name||'').trim();return name||String(tag||'');}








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

function houseFeedListText(values){
  const list=(values||[]).map(value=>String(value||'')).filter(Boolean);
  try{return new Intl.ListFormat(activeLocale(),{style:'long',type:'disjunction'}).format(list);}catch(_){return list.join(listSeparator());}
}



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


function houseFeedItemHtml(item){
  const id=houseFeedItemId(item);
  if(id==null)return '';
  const kind=String(item.kind||'');
  const open=(cls,extra)=>'<div class="hf-item '+cls+'" role="listitem" data-hf-id="'+id+'" data-hf-kind="'+esc(kind)+'"'+(extra||'')+'>';
  const self=houseFeedIsSelf(item.actor);
  const payload=item.payload&&typeof item.payload==='object'?item.payload:{};
  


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
    const note=!self&&missing.length?'<span class="hf-deck-note">'+esc(LF('rivals.ui.house_feed_deck_missing','You do not have {cards} yet.',{cards:houseFeedListText(missing.map(card=>card.n))}))+'</span>':'';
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
  


  if(kind==='called_back'){
    if(!(Array.isArray(payload.callers)?payload.callers:[]).some(caller=>houseFeedIsSelf(caller)))return '';
    return moment('i-callback',houseFeedLine(LF('rivals.ui.house_feed_brought_back','You brought {name} back!'),{name:houseFeedNameHtml(payload.returned)}));
  }
  if(kind==='pass_gift'){
    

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







const HOUSE_FRIENDLY_TICK_MS=20000;


function houseFriendlyStatus(item){
  const payload=item?.payload&&typeof item.payload==='object'?item.payload:{};
  const status=String(payload.status||'open');
  if(status==='open'||status==='accepted'){
    const ends=houseFriendlyEnds(payload);
    if(Number.isFinite(ends)&&houseFeedNow()>=ends)return 'expired';
  }
  return status;
}

function houseFriendlyEnds(payload){
  const raw=payload?.expires_utc;
  return typeof raw==='number'?raw:Number.NaN;
}
function houseFriendlyEndsText(payload){
  const ends=houseFriendlyEnds(payload);
  return Number.isFinite(ends)?LF('rivals.ui.ends_in_duration','Ends in {duration}',{duration:fmtDurTop(Math.max(0,ends-houseFeedNow()))}):'';
}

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



function houseFriendlyResultHtml(open,payload,actor){
  const mode=String(payload.mode||'');
  if(!FRIENDLY_MODES.includes(mode))return '';
  const sender=String(actor||''),taker=String(payload.taker||''),winner=String(payload.winner||'').toLowerCase();
  const senderScore=Math.max(0,Math.trunc(Number(payload.sender_ovations)||0)),takerScore=Math.max(0,Math.trunc(Number(payload.taker_ovations)||0));
  const senderWon=!!winner&&winner===sender.toLowerCase(),takerWon=!!winner&&!senderWon&&winner===taker.toLowerCase();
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

function houseFeedPendingHtml(entry){
  const failed=entry.state==='failed';
  return '<div class="hf-item hf-chat hf-mine hf-pending'+(failed?' hf-failed':'')+'" role="listitem" data-hf-pending="'+esc(entry.cmid)+'">'
    +'<div class="hf-bubble hf-bubble-mine"><bdi dir="auto">'+esc(entry.text)+'</bdi></div>'
    +(failed?'<button type="button" class="hf-status hf-resend" data-act="hfresend:'+esc(entry.cmid)+'">'+svg('i-redo','','')+'<span>'+esc(LF('rivals.ui.house_feed_not_sent','Not sent. Tap to try again.'))+'</span></button>'
      :'<span class="hf-status">'+esc(LF('rivals.ui.house_feed_sending','Sending'))+'</span>')+'</div>';
}





function houseFeedChat(){
  const boot=Runtime.house?.chat&&typeof Runtime.house.chat==='object'?Runtime.house.chat:{};
  const read=houseFeedState().chat;
  const chat={...boot,...(read&&typeof read==='object'?read:{})};
  const sendReason=String(chat.send_reason||(chat.may_send===true?'ok':'off'));
  let readReason='ok';
  if(chat.may_read!==true)readReason=['age','off','country'].includes(sendReason)?sendReason:(['age','off','country'].includes(String(boot.read_reason||''))?String(boot.read_reason):'off');
  const max=Math.trunc(Number(chat.max_graphemes));
  return{mayRead:chat.may_read===true,readReason,maySend:chat.may_read===true&&chat.may_send===true,sendReason:chat.may_send===true?'ok':sendReason,
    maxGraphemes:max>0?max:HOUSE_CHAT_MAX_GRAPHEMES,restrictedUntil:Number(chat.restricted_until_utc)||0,ageUnknown:Runtime.house?.age?.dialog_due===true};
}

function houseFeedNoteText(chat){
  if(!chat.mayRead){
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

function houseFeedRestrictionText(standing){
  const reason=String(standing?.reason||'');
  if(reason==='hours_24')return LF('rivals.ui.house_chat_restricted_hours','Your chat is paused for {hours} hours for breaking the community rules.',{hours:fmt(24)});
  if(reason==='days_7')return LF('rivals.ui.house_chat_restricted_days','Your chat is paused for {days} days for breaking the community rules.',{days:fmt(7)});
  if(reason==='child_safety')return LF('rivals.ui.house_chat_restricted_child_safety','Your chat is off after a child safety violation. A person will review it.');
  if(reason==='review')return LF('rivals.ui.house_chat_restricted_review','Your chat is off until a person reviews your account.');
  return LF('rivals.ui.house_chat_restricted','Your chat is paused for breaking the community rules.');
}
function houseFeedRestrictionHtml(chat){
  const standing=hfView.standing,until=Number(standing?.until_utc)||chat.restrictedUntil||0,appeal=standing?.appeal||{};
  const action=appeal.open===true
    ?'<span class="hf-restrict-sent">'+svg('i-check','','')+'<span>'+esc(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'))+'</span></span>'
    :'<button type="button" class="btn btn-ghost hf-appeal" data-act="hfappeal"><span>'+esc(LF('rivals.ui.house_chat_appeal','Appeal'))+'</span></button>';
  return '<div class="hf-restrict" role="note"><div class="hf-restrict-text">'+svg('i-warn','hf-restrict-icon','')+'<span>'+esc(houseFeedRestrictionText(standing))
    +(until?' '+esc(LF('rivals.ui.house_chat_restricted_until','Until {time}.',{time:houseFeedTimeText(until)})):'')+'</span></div>'
    +'<div class="hf-restrict-actions">'+action+'<button type="button" class="hf-link" data-act="hfrules">'+esc(LF('rivals.ui.house_chat_rules','Community rules'))+'</button></div></div>';
}



function houseFeedDockHtml(){
  const chat=houseFeedChat(),help=houseFeedHelpButtonHtml();
  if(chat.maySend){
    const house=String(Runtime.house?.name||'');
    const label=LF('rivals.ui.house_chat_placeholder','Message',{house});
    const slow=houseFeedState().slowMode===true;
    return '<div class="hf-dock" data-hf-dock="compose">'
      +(slow?'<div class="hf-slow">'+svg('i-clock','','')+'<span>'+esc(LF('rivals.ui.house_chat_slow_on','Slow mode is on'))+'</span></div>':'')
      +'<div class="hf-compose">'
      +'<button type="button" class="hf-tool hf-emoji-toggle" data-act="hfemoji" aria-pressed="false" aria-label="'+esc(LF('rivals.ui.house_chat_emoji','Show emoji'))+'">'+svg('i-emoji','hf-when-closed','')+svg('i-keyboard','hf-when-open','')+'</button>'
      +'<span class="hf-field"><input class="hf-input" type="text" dir="auto" enterkeyhint="send" maxlength="'+HOUSE_CHAT_INPUT_UNITS+'" autocomplete="off" autocapitalize="sentences" spellcheck="true" aria-label="'+esc(label+' · '+houseIsolate(house))+'" placeholder="'+esc(label)+'" aria-describedby="hf-counter">'
      +'<span class="hf-counter num" id="hf-counter" hidden></span></span>'
      +help
      +'<button type="button" class="btn btn-gold hf-send" data-act="hfsend" aria-label="'+esc(LF('rivals.ui.house_chat_send','Send'))+'">'+svg('i-send','hf-send-icon','')+'<span class="hf-send-wait num" hidden></span></button>'
      +'</div></div>';
  }
  if(chat.mayRead&&chat.sendReason==='restricted')return '<div class="hf-dock" data-hf-dock="restricted"><div class="hf-compose">'+houseFeedRestrictionHtml(chat)+help+'</div></div>';
  const guest=chat.mayRead&&chat.sendReason==='guest';
  return '<div class="hf-dock" data-hf-dock="note"><div class="hf-compose">'
    +'<div class="hf-note" role="note">'+svg('i-chat-off','','')+'<span>'+esc(houseFeedNoteText(chat))+'</span></div>'
    +(guest?'<button type="button" class="btn btn-ghost hf-note-action" data-act="acctsheet"><span>'+esc(LF('rivals.ui.house_chat_link_account','Link account'))+'</span></button>':'')
    +help+'</div></div>';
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



function houseFeedItemMark(item){return MetaArt.waiting(()=>houseFeedItemHtml(item));}
function houseFeedPendingMark(entry){return MetaArt.waiting(()=>houseFeedPendingHtml(entry));}


function houseFeedAnnounce(text){const sr=houseFeedEl('.hf-sr');if(!sr)return;sr.textContent='';window.setTimeout(()=>{if(sr.isConnected)sr.textContent=String(text||'');},30);}
function houseFeedSetState(state){if(hfView.root)hfView.root.setAttribute('data-hf-state',state);}

function houseFeedSyncChrome(){
  const feed=houseFeedState(),count=feed.items.size+hfView.pending.size;
  const top=houseFeedEl('.hf-top'),empty=houseFeedEl('.hf-empty'),failed=houseFeedEl('.hf-failed-read'),skeleton=houseFeedEl('.hf-skeleton');
  const loaded=feed.readAt>0;
  if(top)top.hidden=!(loaded&&feed.hasMore);
  if(skeleton)skeleton.hidden=loaded||count>0||hfView.readFailed;
  if(empty)empty.hidden=!(loaded&&count===0);
  if(failed)failed.hidden=!(hfView.readFailed&&count===0);
  houseFeedSetState(count>0?'ready':(loaded?'empty':(hfView.readFailed?'failed':'loading')));
}


function houseFeedRenderAll(){
  const list=houseFeedList();
  if(!list)return false;
  const items=houseFeedSortedItems();
  const rows=[...items.map(item=>({key:'i'+houseFeedItemId(item),html:houseFeedItemHtml(item),mark:houseFeedItemMark(item)})),
    ...[...hfView.pending.values()].map(entry=>({key:'p'+entry.cmid,html:houseFeedPendingHtml(entry),mark:houseFeedPendingMark(entry)}))].filter(row=>row.html);
  
  let drawn=houseFeedReconcile(list,rows);
  if(!drawn){
    


    paintKeepingArt(list,rows.map(row=>row.html).join(''),'.hf-list');
    const marks=new Map(rows.map(row=>[row.key,row.mark]));
    for(const child of list.children)child._rrHfDrawn=marks.get(houseFeedRowKey(child));
    drawn=[list];
  }
  for(const item of items)hfView.seen.add(item.id);
  
  for(const node of drawn){motionArrive(node,{record:true});wireActionAccessibility(node);hydrateArt(node);}
  houseFeedSyncChrome();
  return true;
}

function houseFeedRowKey(node){
  const pending=node?.getAttribute?.('data-hf-pending');
  if(pending)return 'p'+pending;
  const id=node?.getAttribute?.('data-hf-id');
  return id?'i'+id:'';
}









function houseFeedReconcile(list,rows){
  const held=new Map();
  for(const child of list.children){const key=houseFeedRowKey(child);if(key&&!held.has(key))held.set(key,child);}
  if(!held.size)return null;
  const drawn=[];
  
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
    if(old){
      const pairs=[];
      try{artPairs(artShownIn(old),node,pairs,new Set());}catch(_e){pairs.length=0;}
      for(const [picture,kept] of pairs)picture.replaceWith(artSettle(kept));
    }
    if(old&&old===cursor){old.replaceWith(node);cursor=node.nextElementSibling;}
    else{old?.remove();list.insertBefore(node,cursor);}
    drawn.push(node);
  }
  while(cursor){const next=cursor.nextElementSibling;cursor.remove();cursor=next;}
  return drawn;
}


function houseFeedPlace(list,node,id){
  const after=[...list.children].find(child=>child.hasAttribute('data-hf-pending')||houseWireId(child.getAttribute('data-hf-id'))>id);
  list.insertBefore(node,after||null);
}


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
    if(old)old.replaceWith(node);
    else{houseFeedPlace(list,node,id);appended=true;}
    
    motionArrive(node,{record:!old});
    wireActionAccessibility(node);hydrateArt(node);
  }
  houseFeedSyncChrome();
  if(appended){if(stick||options?.stick)houseFeedScrollToBottom();else{const jump=houseFeedEl('.hf-jump');if(jump)jump.hidden=false;}}
  return true;
}
function houseFeedDrop(ids){
  const list=houseFeedList();
  for(const id of ids){list?.querySelector('[data-hf-id="'+id+'"]')?.remove();hfView.seen.delete(id);}
  houseFeedSyncChrome();
}


function houseFeedPatchWhenFree(ids){
  for(const id of ids)hfView.patchQueued.add(id);
  if(!ov.firstElementChild){const queued=[...hfView.patchQueued];hfView.patchQueued.clear();return houseFeedPatch(queued,{arrive:true});}
  App.presentWhenFree('house-feed-patch',()=>{const queued=[...hfView.patchQueued];hfView.patchQueued.clear();if(hfView.entered)houseFeedPatch(queued,{arrive:true});});
  return false;
}
function houseFeedRenderPending(cmid,options){
  const list=houseFeedList(),entry=hfView.pending.get(cmid);
  if(!list)return false;
  const old=list.querySelector('[data-hf-pending="'+CSS.escape(cmid)+'"]');
  if(!entry){old?.remove();houseFeedSyncChrome();return true;}
  const node=houseFeedNodeFromHtml(houseFeedPendingHtml(entry));
  if(!node)return false;
  node._rrHfDrawn=houseFeedPendingMark(entry);
  if(options?.arrive)node.classList.add('hf-arrive');
  if(old)old.replaceWith(node);else list.appendChild(node);
  wireActionAccessibility(node);
  houseFeedSyncChrome();
  if(!old)houseFeedScrollToBottom();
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
    


    if(typing&&!hfView.panel&&!houseFeedInputFocused())houseFeedSetComposing(false);
  }
  else{houseEmojiPanelClose(false);houseFeedSetComposing(false);}
  return true;
}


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

function houseFeedEntryCurrent(token){return hfView.entered&&hfView.token===token&&!!hfView.root&&hfView.root.isConnected;}








const hfSeenMark={key:'',sent:0};
function houseFeedMarkSeen(){
  if(Runtime.housesEnabled!==true||!hfView.entered||hfView.hidden)return false;
  houseFeedUnseenTake();
  const feed=houseFeedState(),code=String(feed.houseCode||''),newest=Math.trunc(Number(feed.cursor)||0);
  if(!code||!(newest>0))return false;
  const key=String(commercePlayerId()||'')+'|'+code;
  if(hfSeenMark.key===key&&hfSeenMark.sent>=newest)return false;
  hfSeenMark.key=key;hfSeenMark.sent=newest;
  void RivalsAPI.markHouseFeedSeen(newest).catch(()=>{if(hfSeenMark.key===key&&hfSeenMark.sent===newest)hfSeenMark.sent=0;});
  return true;
}

function houseFeedWatched(){return hfView.entered===true&&hfView.hidden!==true;}
function houseFeedViewEnter(node,navScope){
  if(Runtime.housesEnabled!==true)return false;
  const root=node?.matches?.('.hf')?node:node?.querySelector?.('.hf');
  if(!root||!root.isConnected)return false;
  const code=houseFeedHouseCode();
  if(!code)return false;
  if(hfView.entered&&hfView.root===root&&hfView.code===code)return true;
  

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
  

  hfView.roles=null;hfView.muted=null;hfView.rolesAt=0;
  if(!keepHub){hfView.hub='closed';hfView.hubConnection=null;}
  
  houseChatPendingPrune();
  hfView.draftPlace=houseChatPlace();
  hfView.abort=new AbortController();
  
  if(navScope&&typeof navScope.abortController==='function'){
    const watch=navScope.abortController();
    watch.signal.addEventListener('abort',()=>{if(hfView.token===token)houseFeedViewLeave();},{once:true});
  }
  houseFeedState();
  houseFeedRenderAll();
  houseFeedScrollToBottom();
  houseFeedBindView(root,token);
  hfView.friendlyTimer=window.setInterval(houseFriendlyTick,HOUSE_FRIENDLY_TICK_MS);
  const input=root.querySelector('.hf-input');
  if(input){input.value=hfView.draft||'';houseChatSyncComposer();}
  if(document.visibilityState==='hidden'){
    hfView.hidden=true;hfView.hiddenAt=Date.now();
    
    if(hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;void houseFeedHubClose();}
    return true;
  }
  hfView.hidden=false;
  
  houseFeedUnseenTake();
  





  const held=houseFeedState(),recent=hfView.leftHidden&&hfView.leftAt>0&&Date.now()-hfView.leftAt<=HOUSE_FEED_LOOKBACK_MS;
  void houseFeedSync(keepHub?'latest-only':(recent&&held.cursor!=null&&held.items.size>0?'after':'enter'),token);
  if(houseFeedChat().sendReason==='restricted')void houseFeedLoadStanding(token);
  return true;
}
function houseFeedViewLeave(){
  if(!hfView.entered)return false;
  const input=hfView.root?.querySelector?.('.hf-input');
  if(input)hfView.draft=input.value;
  houseEmojiPanelClose(false);houseFeedSetComposing(false);
  
  houseFeedMarkSeen();
  hfView.entered=false;hfView.token+=1;hfView.leftAt=Date.now();hfView.leftHidden=document.visibilityState==='hidden';
  houseFeedUnbind();
  hfView.root=null;hfView.scope=null;hfView.want=null;
  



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
function houseFeedBindView(root,token){
  const scroller=root.querySelector('.hf-scroll');
  


  houseFeedListen(scroller,'scroll',()=>{
    if(houseFeedAtBottom()){const jump=houseFeedEl('.hf-jump');if(jump)jump.hidden=true;}
    if(!hfView.place||hfView.place.height===scroller.clientHeight)houseFeedNotePlace();
  },{passive:true});
  


  if(scroller&&typeof ResizeObserver==='function'){
    try{const watch=new ResizeObserver(()=>{if(hfView.token===token&&hfView.entered)houseFeedKeepPlace();});watch.observe(scroller);hfView.placeWatch=watch;}catch(_){}
  }
  

  const frame=root.parentElement;
  if(frame?.matches?.('.house-view'))houseFeedListen(frame,'scroll',()=>{if(frame.scrollTop)frame.scrollTop=0;if(frame.scrollLeft)frame.scrollLeft=0;},{passive:true});
  

  houseFeedListen(scroller,'pointerdown',()=>{if(hfView.panel){houseEmojiPanelClose(false);houseFeedSetComposing(false);}},{passive:true});
  houseFeedListen(root,'input',event=>{if(event.target?.classList?.contains('hf-input'))houseChatSyncComposer();});
  houseFeedListen(root,'keydown',event=>{
    if(event.target?.classList?.contains('hf-input')&&event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.keyCode!==229){event.preventDefault();houseChatSendComposed();}
    else if(event.key==='Escape'&&hfView.panel){event.preventDefault();houseEmojiPanelClose(true);}
  });
  






  houseFeedListen(root,'focusin',event=>{if(event.target?.classList?.contains('hf-input')){if(hfView.panel){houseEmojiPanelClose(false);houseFeedKeyboardHandover();}houseFeedKeyboardForget();houseFeedKeyboardSync();}});
  

  const fieldLeft=event=>{
    if(!event.target?.classList?.contains('hf-input'))return;
    const input=event.target;
    hfView.selStart=input.selectionStart??input.value.length;hfView.selEnd=input.selectionEnd??hfView.selStart;
    window.setTimeout(()=>{if(hfView.token===token&&!hfView.panel&&!houseFeedInputFocused())houseFeedSetComposing(false);},0);
  };
  houseFeedListen(root,'focusout',fieldLeft);
  houseFeedListen(root,'blur',fieldLeft,true);
  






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
  
  houseFeedListen(window,TELEGRAM_VIEWPORT_EVENT,houseFeedKeyboardSync);
}



function houseFeedVisibility(token){
  if(hfView.token!==token||!hfView.entered)return;
  if(document.visibilityState==='hidden'){
    hfView.hidden=true;hfView.hiddenAt=Date.now();
    if(hfView.hub!=='closed'){hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;void houseFeedHubClose();}
    return;
  }
  if(!hfView.hidden)return;
  const away=Date.now()-(hfView.hiddenAt||Date.now());
  hfView.hidden=false;
  if(!houseFeedEntryCurrent(token)){houseFeedViewLeave();return;}
  void houseFeedSync(away>HOUSE_FEED_LOOKBACK_MS?'latest':'after',token);
}







function houseFeedHubLive(){
  const hub=Runtime.paymentHub;
  return hfView.hub==='open'&&!!hub&&hfView.hubConnection===hub;
}
function houseFeedOnline(token){
  if(hfView.token!==token||!hfView.entered||hfView.hidden||hfView.hub==='opening'||houseFeedHubLive())return;
  if(!houseFeedEntryCurrent(token))return;
  hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;
  void houseFeedSync('after',token);
}







const HOUSE_FEED_HUB_WAIT_MS=3000;
async function houseFeedSync(mode,token){
  if(mode!=='latest-only'){
    const code=hfView.code,open=++hfView.hubOpenSeq,from=houseFeedState().cursor;
    houseFeedReadFrom(from);
    hfView.hub='opening';
    const opening=houseFeedHubOpen();
    let timer=0;
    const answer=await Promise.race([opening,new Promise(resolve=>{timer=window.setTimeout(()=>resolve('waiting'),HOUSE_FEED_HUB_WAIT_MS);})]);
    window.clearTimeout(timer);
    if(answer==='waiting'){
      void opening.then(late=>{if(houseFeedHubLanded(late,code,token,open)&&late==='ok'){houseFeedReadFrom(from);void houseFeedRead('after',token);}});
      if(!houseFeedEntryCurrent(token))return;
    }else if(!houseFeedHubLanded(answer,code,token,open))return;
  }
  return houseFeedRead(mode==='after'?'after':'latest',token);
}


function houseFeedHubLanded(answer,code,token,open){
  if(!houseFeedEntryCurrent(token)){
    


    if(answer==='ok'&&!(hfView.entered&&hfView.code===code))void houseFeedHubClose();
    return false;
  }
  if(open!==hfView.hubOpenSeq)return false;
  hfView.hub=answer==='ok'?'open':'closed';
  hfView.hubConnection=answer==='ok'?Runtime.paymentHub:null;
  houseFeedState().open=answer==='ok';
  

  if(answer==='rate_limited'&&!hfView.hubRetry){
    hfView.hubRetry=window.setTimeout(()=>{hfView.hubRetry=null;if(houseFeedEntryCurrent(token)&&hfView.hub==='closed'&&!hfView.hidden)void houseFeedSync('after',token);},HOUSE_FEED_REOPEN_MS);
  }
  

  if(answer==='ok')hfView.hubRetryMs=0;
  else if(answer==='offline')houseFeedReopenLater(token);
  return true;
}


const HOUSE_FEED_REOPEN_AGAIN_MS=Object.freeze([2000,30000]);
function houseFeedReopenLater(token){
  if(hfView.hubRetry)return;
  const [first,most]=HOUSE_FEED_REOPEN_AGAIN_MS;
  hfView.hubRetryMs=Math.min(most,hfView.hubRetryMs?hfView.hubRetryMs*2:first);
  hfView.hubRetry=window.setTimeout(()=>{
    hfView.hubRetry=null;
    if(!houseFeedEntryCurrent(token)||hfView.hub!=='closed'||hfView.hidden)return;
    const code=hfView.code,open=++hfView.hubOpenSeq;
    hfView.hub='opening';
    houseFeedReadFrom(houseFeedState().cursor);
    void houseFeedHubOpen().then(answer=>{if(houseFeedHubLanded(answer,code,token,open)&&answer==='ok')void houseFeedRead('after',token);});
  },hfView.hubRetryMs);
}





function houseFeedReadFrom(cursor){
  if(cursor==null)return;
  hfView.readFrom=hfView.readFrom==null?cursor:Math.min(hfView.readFrom,cursor);
}


function houseFeedRead(mode,token){
  hfView.want=hfView.want==='latest'||mode==='latest'?'latest':'after';
  if(hfView.reading)return hfView.reading;
  hfView.reading=(async()=>{
    while(hfView.want&&houseFeedEntryCurrent(token)){
      const next=hfView.want;hfView.want=null;
      await houseFeedReadOnce(next,token);
    }
  })().finally(()=>{hfView.reading=null;});
  return hfView.reading;
}
async function houseFeedReadOnce(mode,token){
  const feed=houseFeedState();
  const held=hfView.readFrom;hfView.readFrom=null;
  const after=mode==='after'?(held!=null&&feed.cursor!=null?Math.min(held,feed.cursor):feed.cursor):null;
  const known=new Set(feed.items.keys());
  let answer;
  try{answer=await RivalsAPI.getHouseFeed(after!=null?{after}:{},{signal:hfView.abort?.signal});}
  catch(error){
    if(!houseFeedEntryCurrent(token))return;
    hfView.readFailed=feed.readAt===0;
    houseFeedSyncChrome();
    if(feed.readAt>0&&(error?.transport===true||error?.timeout===true||error?.retryable===true))houseFeedReadAgain(token);
    return;
  }
  if(!houseFeedEntryCurrent(token)||houseFeedState()!==feed)return;
  hfView.readRetryMs=0;
  houseFeedAdoptRead(answer,after!=null?'after':'latest',known,after);
  houseFeedMarkSeen();
}





const HOUSE_FEED_READ_AGAIN_MS=Object.freeze([2000,30000]);
function houseFeedReadAgain(token){
  if(hfView.readRetry)return;
  const [first,most]=HOUSE_FEED_READ_AGAIN_MS;
  hfView.readRetryMs=Math.min(most,hfView.readRetryMs?hfView.readRetryMs*2:first);
  hfView.readRetry=window.setTimeout(()=>{
    hfView.readRetry=null;
    if(houseFeedEntryCurrent(token)&&!hfView.hidden)void houseFeedRead('latest',token);
  },hfView.readRetryMs);
}
function houseFeedAdoptChat(answer){
  const feed=houseFeedState();
  const before=JSON.stringify(houseFeedChat());
  if(answer?.chat&&typeof answer.chat==='object'){
    feed.chat={...answer.chat};
    const boot=Runtime.house&&typeof Runtime.house==='object'&&Runtime.house.chat&&typeof Runtime.house.chat==='object'?Runtime.house.chat:{};
    if(Runtime.house&&typeof Runtime.house==='object')houseAdopt({chat:{...boot,...answer.chat}});
  }
  if(typeof answer?.slow_mode==='boolean')feed.slowMode=answer.slow_mode;
  if(JSON.stringify(houseFeedChat())!==before||(typeof answer?.slow_mode==='boolean'&&!!houseFeedEl('.hf-slow')!==answer.slow_mode&&houseFeedChat().maySend))houseFeedRenderDock();
  
  if(houseFeedChat().sendReason==='restricted'&&!hfView.standing&&hfView.entered)void houseFeedLoadStanding(hfView.token);
}





function houseFeedAdoptRead(answer,mode,known,after){
  const feed=houseFeedState();
  const items=(Array.isArray(answer?.items)?answer.items:[]).filter(item=>houseFeedItemId(item)!=null);
  const serverUtc=Number(answer?.server_utc);
  if(Number.isFinite(serverUtc)&&serverUtc>0)feed.serverOffsetMs=serverUtc-Date.now();
  houseFeedAdoptChat(answer);
  if(answer?.reset===true){
    
    feed.items.clear();hfView.seen.clear();
    houseFeedMerge(items,answer?.people);
    feed.hasMore=answer?.has_more===true;feed.readAt=Date.now();hfView.readFailed=false;
    houseFeedRenderAll();houseFeedScrollToBottom();
    return;
  }
  const returned=new Set(items.map(houseFeedItemId));
  const page=items.filter(item=>!(item.kind==='card_request'&&item.open===true)).map(houseFeedItemId);
  const low=page.length?Math.min(...page):null;
  


  let heldMax=null;
  for(const id of known)if(feed.items.has(id)&&(heldMax==null||id>heldMax))heldMax=id;
  const disjoint=mode==='latest'&&answer?.has_more===true&&low!=null&&heldMax!=null&&heldMax<low;
  const gone=[];
  for(const id of known){
    if(returned.has(id)||!feed.items.has(id))continue;
    const covered=disjoint||(mode==='after'?(after!=null&&id>after):(items.length===0||(low!=null&&id>=low)));
    if(covered){feed.items.delete(id);gone.push(id);}
  }
  if(mode==='latest')feed.hasMore=answer?.has_more===true;
  const merged=houseFeedMerge(items,answer?.people);
  const first=feed.readAt===0||hfView.seen.size===0;
  feed.readAt=Date.now();hfView.readFailed=false;
  
  if(first||disjoint){houseFeedRenderAll();houseFeedScrollToBottom();return;}
  if(gone.length||merged.trimmed.length)houseFeedDrop([...gone,...merged.trimmed]);
  const ids=[...merged.added,...merged.changed];
  if(ids.length)houseFeedPatch(ids,{arrive:true});
  else houseFeedSyncChrome();
}

function houseFeedLoadEarlier(){
  const token=hfView.token,feed=houseFeedState();
  if(!houseFeedEntryCurrent(token))return null;
  if(hfView.paging)return hfView.paging;
  let oldest=null;
  for(const [id,item] of feed.items)if(!houseFeedRequestOpen(item)&&(oldest==null||id<oldest))oldest=id;
  if(oldest==null)return null;
  hfView.paging=(async()=>{
    let answer;
    try{answer=await RivalsAPI.getHouseFeed({before:oldest},{signal:hfView.abort?.signal});}
    catch(error){if(houseFeedEntryCurrent(token))toast(localizedFailure(error),'i-x');return;}
    if(!houseFeedEntryCurrent(token)||houseFeedState()!==feed)return;
    const scroller=houseFeedScroller(),fromBottom=scroller?scroller.scrollHeight-scroller.scrollTop:0;
    const merged=houseFeedMerge(answer?.items,answer?.people);
    feed.hasMore=answer?.has_more===true&&feed.items.size<HOUSE_FEED_WINDOW;
    houseFeedPatch([...merged.added,...merged.changed],{arrive:false});
    if(scroller)scroller.scrollTop=scroller.scrollHeight-fromBottom;
  })().finally(()=>{hfView.paging=null;});
  return hfView.paging;
}
function houseFeedRetryRead(){
  const token=hfView.token;
  if(!houseFeedEntryCurrent(token))return null;
  hfView.readFailed=false;houseFeedSyncChrome();
  return houseFeedSync(hfView.hub==='open'?'latest-only':'enter',token);
}


function houseFeedPushReceived(p){
  if(!p||!p.item||!p.houseCode||p.houseCode!==houseFeedHouseCode())return false;
  
  houseIntentsSeenInFeed([p.item]);
  const feed=houseFeedState(),id=houseFeedItemId(p.item);
  if(id==null)return false;
  

  if(p.item.kind==='chat'&&houseFeedIsSelf(p.item.actor)&&!feed.items.has(id)&&[...hfView.pending.values()].some(entry=>entry.state==='sending')){
    hfView.heldEcho.set(id,{item:{...p.item,id},people:p.people});
    return true;
  }
  const merged=houseFeedMerge([p.item],p.people);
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
  if(!item)return !!held;
  const next={...item,state:item.state&&item.state!=='published'?item.state:'removed'};
  delete next.text;
  feed.items.set(id,next);
  if(hfView.entered)houseFeedPatchWhenFree([id]);
  return true;
}



function houseFeedHubConnected(kind){
  const token=hfView.token;
  
  if(!hfView.entered&&hfView.hub==='leaving'){
    houseFeedHubKeep();hfView.hub='closed';hfView.hubConnection=null;
    const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
    return false;
  }
  if(!houseFeedEntryCurrent(token)||hfView.hidden)return false;
  if(kind==='connected'&&(hfView.hub==='opening'||(hfView.hub==='open'&&hfView.hubConnection===Runtime.paymentHub)))return false;
  hfView.hub='closed';hfView.hubConnection=null;houseFeedState().open=false;
  void houseFeedSync('after',token);
  return true;
}






const HOUSE_FEED_ENDING_HINTS=Object.freeze(['removed','left','blocked','age','restricted','disbanded']);
function houseFeedRegistrationEnded(p){
  if(!p||!HOUSE_FEED_ENDING_HINTS.includes(String(p.reason||''))||p.houseCode!==hfView.code||hfView.hub==='closed')return false;
  houseFeedHubKeep();
  hfView.hub='closed';hfView.hubConnection=null;
  const feed=Runtime.houseFeed;if(feed&&typeof feed==='object')feed.open=false;
  return true;
}



function houseFeedHintReceived(p){
  const token=hfView.token;
  if(!p||!houseFeedEntryCurrent(token)||p.houseCode!==houseFeedHouseCode())return false;
  const reason=String(p.reason||'');
  if(reason==='role'||reason==='removed'||reason==='left'){hfView.roles=null;hfView.muted=null;}
  if(reason==='restricted')hfView.standing=null;
  
  if(houseFeedRegistrationEnded(p))void houseFeedSync('latest',token);
  else void houseFeedRead('latest',token);
  if(reason==='restricted')void houseFeedLoadStanding(token);
  return true;
}
function houseFeedFlushEcho(){
  if([...hfView.pending.values()].some(entry=>entry.state==='sending')||!hfView.heldEcho.size)return;
  const held=[...hfView.heldEcho.values()];hfView.heldEcho.clear();
  const merged=houseFeedMerge(held.map(entry=>entry.item),Object.assign({},...held.map(entry=>entry.people&&typeof entry.people==='object'?entry.people:{})));
  const ids=[...merged.added,...merged.changed];
  if(ids.length&&hfView.entered)houseFeedPatchWhenFree(ids);
}





function houseFeedInputFocused(){const input=houseFeedEl('.hf-input');return !!input&&document.activeElement===input;}













function houseFeedNotePlace(){
  const s=houseFeedScroller();
  if(!s){hfView.place=null;return null;}
  const top=s.scrollTop,height=s.clientHeight;
  hfView.place={top,height,bottom:s.scrollHeight-top-height<=HOUSE_FEED_NEAR_BOTTOM_PX};
  return hfView.place;
}


function houseFeedSteadyPlace(){
  const s=houseFeedScroller();
  if(s&&(!hfView.place||hfView.place.height===s.clientHeight))houseFeedNotePlace();
}
function houseFeedKeepPlace(){
  if(hfView.placeBatch>0)return false;
  const s=houseFeedScroller(),place=hfView.place;
  if(!s)return false;
  if(place&&place.height!==s.clientHeight){
    if(place.bottom){houseFeedScrollToBottom();return true;}
    const top=Math.max(0,place.top+place.height-s.clientHeight);
    if(Math.abs(s.scrollTop-top)>=.5)s.scrollTop=top;
  }
  houseFeedNotePlace();
  return true;
}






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
  
  const shrunk=full;
  const rootStyle=getComputedStyle(document.documentElement);
  const telegram=parseFloat(rootStyle.getPropertyValue('--rr-tg-keyboard'))||0;
  if(telegram>0)full=Math.max(full,Math.round(telegram+(parseFloat(rootStyle.getPropertyValue('--rr-tg-bottom'))||0)));
  

  if(Host.isNative&&focused){const nativeKeyboard=parseFloat(rootStyle.getPropertyValue('--rr-keyboard-inset'))||0;if(nativeKeyboard>0)full=Math.max(full,Math.round(nativeKeyboard));}
  if(focused&&inner>0){
    const rest=hfView.kbRest;
    if(!rest||Math.abs(width-rest.width)>1)hfView.kbRest={inner,width};
    else{rest.inner=Math.max(rest.inner,inner);shrink=Math.max(0,Math.round(rest.inner-inner));}
  }
  return {focused,covered,full,height:Math.max(full,shrink),top,visible,shrunk};
}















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


























const HOUSE_FEED_KEYBOARD_UP_PX=120,HOUSE_FEED_KEYBOARD_GONE_PX=80,HOUSE_FEED_KEYBOARD_SETTLE_MS=200;
function houseFeedKeyboardForget(){
  houseFeedKeyboardSettle();
  hfView.kbUp=false;hfView.kbRest=null;
  if(hfView.kbGoneTimer){clearTimeout(hfView.kbGoneTimer);hfView.kbGoneTimer=0;}
}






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
  

  houseFeedShellPin(null);
  if(hfView.root.style.getPropertyValue('--hf-kb'))hfView.root.style.setProperty('--hf-kb','0px');
  if(hfView.root.style.getPropertyValue('--hf-kb-under'))hfView.root.style.setProperty('--hf-kb-under','0px');
  houseFeedScrollToBottom();
  return true;
}
function houseEmojiPanelClose(focusInput){
  const panel=houseFeedEl('.hf-emoji');
  const wasOpen=hfView.panel;
  hfView.panel=false;
  if(panel){panel.hidden=true;panel.innerHTML='';}
  hfView.root?.classList?.remove('hf-panel-open');
  const toggle=houseFeedEl('.hf-emoji-toggle');
  if(toggle){toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label',LF('rivals.ui.house_chat_emoji','Show emoji'));}
  if(focusInput){
    if(wasOpen)houseFeedKeyboardHandover();
    const input=houseFeedEl('.hf-input');if(input){input.focus({preventScroll:true});try{input.setSelectionRange(hfView.selStart,hfView.selEnd);}catch(_){}}
  }
  return wasOpen;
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


function houseEmojiInsert(emoji){
  const input=houseFeedEl('.hf-input');
  if(!input||!HOUSE_EMOJI_KNOWN.has(emoji))return false;
  const value=input.value,start=clamp(Number(hfView.selStart)||0,0,value.length),end=clamp(Number(hfView.selEnd)||start,start,value.length);
  if(value.length-(end-start)+emoji.length>HOUSE_CHAT_INPUT_UNITS)return false;
  input.value=value.slice(0,start)+emoji+value.slice(end);
  hfView.selStart=hfView.selEnd=start+emoji.length;
  houseEmojiRemember(emoji);
  houseChatSyncComposer();
  return true;
}




function houseChatGraphemes(text){
  const value=String(text??'');
  if(!value)return 0;
  if(MEDALLION_ASCII.test(value))return value.length;
  try{let count=0;for(const _ of intlGraphemes(activeLocale()).segment(value))count+=1;return count;}catch(_){return Array.from(value).length;}
}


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
    const waiting=hfView.waitUntil>Date.now();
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


function houseChatWaitFor(ms){
  const wait=Math.max(0,Math.min(Number(ms)||0,10*60*1000));
  if(!wait)return false;
  hfView.waitUntil=Date.now()+wait;
  if(hfView.waitTimer)clearInterval(hfView.waitTimer);
  hfView.waitTimer=window.setInterval(()=>{
    if(!hfView.entered||Date.now()>=hfView.waitUntil){clearInterval(hfView.waitTimer);hfView.waitTimer=null;hfView.waitUntil=0;}
    houseChatSyncComposer();
  },1000);
  houseChatSyncComposer();
  return true;
}




function houseChatSendComposed(){
  const input=houseFeedEl('.hf-input');
  if(!input||!houseFeedChat().maySend)return false;
  const text=input.value.trim();
  if(!text)return false;
  const max=houseFeedChat().maxGraphemes;
  if(houseChatGraphemes(text)>max){toast(LF('rivals.ui.house_chat_refused_too_long','That message is too long. Keep it to {max} characters.',{max:fmt(max)}),'i-x');return false;}
  if(hfView.waitUntil>Date.now()){toast(houseChatWaitText(hfView.waitUntil-Date.now()),'i-x');return false;}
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
  if(!entry||entry.state==='sending')return null;
  return houseChatDeliver(entry.cmid);
}





function houseChatPlace(){return{house:houseFeedHouseCode(),account:captureAccountContinuation()};}
function houseChatPlaceCurrent(place){return !!place&&!!place.house&&place.house===houseFeedHouseCode()&&accountContinuationCurrent(place.account);}
function houseChatPendingPrune(){
  let dropped=false;
  for(const [cmid,entry] of hfView.pending)if(!houseChatPlaceCurrent(entry)){hfView.pending.delete(cmid);dropped=true;}
  if(dropped)hfView.heldEcho.clear();
  if(hfView.draftPlace&&!houseChatPlaceCurrent(hfView.draftPlace)){hfView.draft='';hfView.selStart=hfView.selEnd=0;}
  return dropped;
}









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
  const failed=[...hfView.pending.values()].filter(entry=>entry.state==='failed'&&houseChatPlaceCurrent(entry));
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
  let answer;
  try{answer=await RivalsAPI.sendHouseChat(entry.text,cmid);}
  catch(error){
    if(!accountContinuationCurrent(entry.account)){hfView.pending.delete(cmid);return false;}
    if(error?.transport===true||error?.retryable===true||error?.timeout===true){
      
      entry.state='failed';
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
    return false;
  }
  if(!accountContinuationCurrent(entry.account)){hfView.pending.delete(cmid);return false;}
  hfView.pending.delete(cmid);
  const item=answer?.item,id=houseFeedItemId(item);
  if(id!=null){
    houseChatNoteStored(id);
    hfView.heldEcho.delete(id);
    const merged=houseFeedMerge([item],answer?.people);
    if(hfView.entered){
      houseFeedRenderPending(cmid);
      if(merged.trimmed.length)houseFeedDrop(merged.trimmed);
      
      hfView.seen.add(id);
      houseFeedPatch([id,...merged.changed.filter(other=>other!==id)],{arrive:false,stick:true});
    }
  }else if(hfView.entered)houseFeedRenderPending(cmid);
  houseFeedAnnounce(LF('rivals.ui.house_chat_sent_sr','Message sent'));
  houseFeedFlushEcho();
  return true;
}


function houseChatRefused(error,text){
  const key=houseFeedErrorKey(error),detail=error?.refusal&&typeof error.refusal==='object'?error.refusal:{};
  const restore=()=>{const input=houseFeedEl('.hf-input');if(input&&!input.value.trim()){input.value=text;hfView.draft=text;houseChatSyncComposer();}};
  const feed=houseFeedState();
  const deny=reason=>{feed.chat={...(feed.chat||{}),may_send:false,send_reason:reason};houseFeedRenderDock();};
  if(key==='rivals.house.chat.slow_mode'){restore();houseChatWaitFor(detail.retry_after_ms);toast(Number(detail.retry_after_ms)>0?houseChatWaitText(detail.retry_after_ms):LF('rivals.ui.house_chat_refused_slow_mode','Slow mode is on. Wait a moment before you send again.'),'i-x');return;}
  if(key==='rivals.house.chat.rate_limited'){restore();houseChatWaitFor(detail.retry_after_ms);toast(Number(detail.retry_after_ms)>0?houseChatWaitText(detail.retry_after_ms):LF('rivals.ui.house_chat_refused_rate','You are sending fast. Wait a moment and try again.'),'i-x');return;}
  if(key==='rivals.house.chat.too_long'){restore();toast(LF('rivals.ui.house_chat_refused_too_long','That message is too long. Keep it to {max} characters.',{max:fmt(houseFeedChat().maxGraphemes)}),'i-x');return;}
  if(key==='rivals.house.chat.empty'){restore();toast(LF('rivals.ui.house_chat_refused_empty','Type a message first.'),'i-x');return;}
  if(key==='rivals.house.chat.nothing_left'){restore();toast(LF('rivals.ui.house_chat_refused_nothing_left','Links, numbers and handles are removed, and nothing was left to send.'),'i-x');return;}
  if(key==='rivals.house.chat.blocked_words'){restore();toast(LF('rivals.ui.house_chat_refused_words','That message has words that are not allowed here.'),'i-x');return;}
  if(key==='rivals.house.chat.flagged'){restore();toast(houseChatFlaggedText(detail.reason),'i-x');return;}
  if(key==='rivals.house.chat.muted'){deny('muted');toast(houseFeedNoteText(houseFeedChat()),'i-x');return;}
  if(key==='rivals.house.chat.guest'){deny('guest');toast(houseFeedNoteText(houseFeedChat()),'i-x');return;}
  if(key==='rivals.house.chat.restricted'){deny('restricted');hfView.standing=null;void houseFeedLoadStanding(hfView.token);toast(LF('rivals.ui.house_chat_restricted','Your chat is paused for breaking the community rules.'),'i-x');return;}
  if(key==='rivals.house.chat.off'||key==='rivals.house.chat.age'||key==='rivals.house.chat.country'){
    feed.chat={...(feed.chat||{}),may_read:false,may_send:false,send_reason:key==='rivals.house.chat.off'?'off':(key==='rivals.house.chat.age'?'age':'country')};
    houseFeedRenderDock();
    toast(houseFeedNoteText(houseFeedChat()),'i-x');
    
    if(hfView.entered)void houseFeedRead('latest',hfView.token);
    return;
  }
  restore();
  toast(localizedFailure(error),'i-x');
}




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





function houseFeedScrim(cls){return el('div',{class:cls,onClick:scrimTapCloses()});}
async function houseFeedLoadStanding(token){
  if(hfView.standingReading)return hfView.standingReading;
  hfView.standingReading=(async()=>{
    let standing=null;
    try{standing=await RivalsAPI.getModerationStanding({signal:hfView.abort?.signal});}catch(_){return;}
    if(!houseFeedEntryCurrent(token))return;
    hfView.standing=standing&&typeof standing==='object'?standing:null;
    
    if(hfView.standing&&hfView.standing.restricted===false&&houseFeedChat().sendReason==='restricted'){void houseFeedRead('latest',token);return;}
    if(houseFeedChat().sendReason==='restricted')houseFeedRenderDock();
  })().finally(()=>{hfView.standingReading=null;});
  return hfView.standingReading;
}
function houseFeedAppealDialog(){
  const node=houseFeedScrim('scrim');
  const d=el('div',{class:'dialog dlg-headed hf-dialog hf-appeal-dialog',role:'dialog','aria-modal':'true','aria-labelledby':'hf-appeal-title'});
  d.innerHTML='<span class="x-btn" data-act="closeov">'+svg('i-x')+'</span><div class="dlg-head" id="hf-appeal-title">'+esc(LF('rivals.ui.house_chat_appeal','Appeal'))+'</div>'
    +'<p class="hf-dialog-sub">'+esc(LF('rivals.ui.house_chat_appeal_body','Tell us why you think this was a mistake. A person reads every appeal.'))+'</p>'
    +'<textarea class="hf-appeal-text" dir="auto" rows="4" maxlength="'+HOUSE_CHAT_APPEAL_UNITS+'" data-modal-initial-focus aria-label="'+esc(LF('rivals.ui.house_chat_appeal_placeholder','Write your appeal'))+'" placeholder="'+esc(LF('rivals.ui.house_chat_appeal_placeholder','Write your appeal'))+'"></textarea>'
    +'<div class="hf-dialog-actions">'+friendlyGhostButton('closeov','',L('rivals.ui.cancel'),'flex:1;')+friendlyGoldButton('hfappealgo','',LF('rivals.ui.house_chat_appeal_send','Send appeal'),'flex:1.3;')+'</div>';
  node.appendChild(d);overlay(node,{dismissible:true});
  return true;
}
async function houseFeedAppealSend(node){
  const owner=App.presentationOwner();
  const text=String(node?.closest?.('.hf-appeal-dialog')?.querySelector?.('.hf-appeal-text')?.value||'').trim();
  if(!text){toast(LF('rivals.ui.house_chat_appeal_empty','Write a few words about what happened.'),'i-x');return false;}
  try{
    const answer=await RivalsAPI.submitModerationAppeal(text);
    hfView.standing={...(hfView.standing||{}),appeal:answer?.appeal&&typeof answer.appeal==='object'?answer.appeal:{open:true}};
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'),'i-check');
    if(hfView.entered)houseFeedRenderDock();
    return true;
  }catch(error){
    const key=houseFeedErrorKey(error);
    if(key==='rivals.moderation.appeal_open'){hfView.standing={...(hfView.standing||{}),appeal:{open:true}};if(App.ownsInitiatingOverlay(owner))closeOverlay();if(hfView.entered)houseFeedRenderDock();toast(LF('rivals.ui.house_chat_appeal_open','Appeal sent. A person will review it.'),'i-check');return false;}
    if(key==='rivals.moderation.not_restricted'){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(LF('rivals.ui.house_chat_not_restricted','Your chat is not restricted any more.'),'i-check');if(hfView.entered)void houseFeedRead('latest',hfView.token);return false;}
    if(key==='rivals.moderation.appeal_invalid'){toast(LF('rivals.ui.house_chat_appeal_empty','Write a few words about what happened.'),'i-x');return false;}
    toast(localizedFailure(error),'i-x');
    return false;
  }
}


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





async function houseFeedGive(itemId){
  const feed=houseFeedState(),id=houseWireId(itemId),item=id==null?null:feed.items.get(id);
  if(!item||item.kind!=='card_request'||!houseFeedRequestOpen(item)||houseFeedIsSelf(item.actor))return false;
  const card=houseFeedCard(item.payload?.card_id),name=houseFeedNameOf(item.actor);
  try{
    const answer=await RivalsAPI.giveHouseCard(id);
    const given=answer?.card;
    const mine=given?houseFeedCard(given.card_id):null;
    if(mine&&Number.isSafeInteger(Number(given.copies))){const progress=Store.get().cards?.[mine.id];if(progress)progress.owned=Math.max(0,Number(given.copies));}
    if(answer?.item){const merged=houseFeedMerge([answer.item],null);const ids=[...merged.added,...merged.changed];if(ids.length&&hfView.entered)houseFeedPatch(ids,{arrive:false});}
    window.HypeRivalsAudio?.trigger('meta.receipt_confirmed',{eventId:'house-give:'+id+':'+String(Number(answer?.item?.progress)||0)});
    if(answer?.upgrade_helped===true)toast(LF('rivals.ui.house_feed_helped_toast','You helped {name} upgrade {card}!',{name,card:card?card.n:''}),'i-check');
    return true;
  }catch(error){
    const key=houseFeedErrorKey(error);
    const closed=key==='rivals.house.help.request_closed'||key==='rivals.house.help.card_maxed'||key==='rivals.house.help.recipient_limit';
    if(closed&&feed.items.has(id)){feed.items.set(id,{...feed.items.get(id),open:false});if(hfView.entered)houseFeedPatch([id],{arrive:false});}
    toast(houseFeedGiveRefusal(key,error,name,card),'i-x');
    return false;
  }
}
function houseFeedGiveRefusal(key,error,name,card){
  const cardName=card?card.n:'';
  if(key==='rivals.house.help.donor_floor')return LF('rivals.ui.house_feed_give_floor','You need your {card} copies for your own next upgrade, so you cannot give them yet.',{card:cardName});
  if(key==='rivals.house.help.no_copies')return LF('rivals.ui.house_feed_give_none','You have no {card} copies to give.',{card:cardName});
  if(key==='rivals.house.help.card_maxed')return LF('rivals.ui.house_feed_give_maxed','{name} already has enough {card} to max it.',{name,card:cardName});
  if(key==='rivals.house.help.recipient_limit')return LF('rivals.ui.house_feed_give_limit','{name} has received all the cards they can this week.',{name});
  if(key==='rivals.house.help.request_closed')return LF('rivals.ui.house_feed_give_closed','This request is already closed.');
  if(key==='rivals.house.help.self_give')return LF('rivals.ui.house_feed_give_self','You cannot fill your own request.');
  if(key==='rivals.house.help.restricted')return LF('rivals.ui.house_feed_give_restricted','Card gifts are paused on this account right now.');
  if(key==='rivals.house.not_member')return LF('rivals.ui.house_feed_not_member','You are not in this Clan any more.');
  return localizedFailure(error);
}




const hfFriendlyEntered=new Set();
function houseFriendlyAdopt(answer,stick){
  if(!answer?.item)return;
  const merged=houseFeedMerge([answer.item],answer.people);
  if(merged.trimmed.length&&hfView.entered)houseFeedDrop(merged.trimmed);
  const ids=[...merged.added,...merged.changed];
  if(ids.length&&hfView.entered)houseFeedPatch(ids,{arrive:merged.added.length>0,stick:stick===true});
}

function houseFriendlyMoved(before,after){
  const status=String(after?.payload?.status||''),request=String(after?.payload?.request||'');
  if(!request)return false;
  if(status!=='live'&&status!=='draft'){hfFriendlyEntered.delete(request+':draft');hfFriendlyEntered.delete(request+':live');return false;}
  if(!before||String(before?.payload?.status||'')===status)return false;
  return houseFeedIsSelf(after.actor)||houseFeedIsSelf(after.payload?.taker);
}


function houseFriendlyFollow(ids){
  window.setTimeout(()=>{
    if(!hfView.entered||hfView.hidden||App.route!=='house'||ov.firstElementChild)return;
    for(const id of ids){
      const item=houseFeedState().items.get(id),payload=item?.payload||{};
      const status=String(payload.status||''),request=String(payload.request||''),key=request+':'+status;
      if(!item||!request||hfFriendlyEntered.has(key))continue;
      hfFriendlyEntered.add(key);
      void friendlyEnterHouse(request,houseFeedIsSelf(item.actor)?payload.taker:item.actor,status==='draft',App.presentationOwner());
      return;
    }
  },0);
}


function houseFriendlyHinted(){
  const token=hfView.token;
  if(!houseFeedEntryCurrent(token)||hfView.hidden)return false;
  void houseFeedRead('latest',token);
  return true;
}

function houseFriendlyTick(){
  if(!hfView.entered||hfView.hidden)return;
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
  const owner=App.presentationOwner();
  try{
    friendlyModeRowsHeld(true);
    const answer=await RivalsAPI.postHouseFriendly(mode);
    if(App.ownsInitiatingOverlay(owner))closeOverlay();else friendlyModeRowsHeld(false);
    houseFriendlyAdopt(answer,true);
    toast(LF('rivals.ui.house_feed_friendly_sent','Friendly match sent to your Clan.'),'i-check');
    return true;
  }catch(error){
    friendlyModeRowsHeld(false);
    if(error?.retryable!==true&&App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(houseFriendlyRefusal(error),'i-x');
    return false;
  }
}
async function houseFriendlyPlay(itemId){
  const id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||item.kind!=='friendly_offer')return false;
  const presentation=App.presentationOwner(),token=hfView.token;
  try{
    const answer=await RivalsAPI.playHouseFriendly(id);
    houseFriendlyAdopt(answer,false);
    

    const request=answer.request,boardOpen=!answer.started&&String(answer.item?.payload?.status||'')==='draft';
    if(request&&(answer.started||boardOpen)){
      const key=request.id+':'+(boardOpen?'draft':'live');
      if(hfFriendlyEntered.has(key))return true;
      hfFriendlyEntered.add(key);
      return friendlyEnterHouse(request.id,answer.rivalTag,boardOpen,presentation);
    }
    
    if(answer.nudged&&houseFeedEntryCurrent(token))toast(LF('rivals.ui.told_them','{name} has been told you are waiting.',{name:nameIsolate(houseFeedNameOf(answer.rivalTag))}),'i-clock');
    return true;
  }catch(error){
    toast(houseFriendlyRefusal(error),'i-x');
    if(houseFeedEntryCurrent(token))void houseFeedRead('latest',token);
    return false;
  }
}
async function houseFriendlyCancel(itemId){
  const id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||item.kind!=='friendly_offer')return false;
  const token=hfView.token;
  try{
    const answer=await RivalsAPI.cancelHouseFriendly(id);
    houseFriendlyAdopt(answer,false);
    return true;
  }catch(error){
    toast(houseFriendlyRefusal(error),'i-x');
    if(houseFeedEntryCurrent(token))void houseFeedRead('latest',token);
    return false;
  }
}


function houseFriendlyRefusal(error){
  const key=houseFeedErrorKey(error);
  if(key==='rivals.house.request_not_found')return LF('rivals.ui.house_feed_friendly_gone','This friendly match is no longer open.');
  if(key==='rivals.house.not_member')return LF('rivals.ui.house_feed_not_member','You are not in this Clan any more.');
  return localizedFailure(error);
}

function houseFeedMyRequestsToday(){
  const feed=houseFeedState(),day=Math.floor(houseFeedNow()/86400000);
  return [...feed.items.values()].filter(item=>item.kind==='card_request'&&houseFeedIsSelf(item.actor)&&Math.floor((Number(item.created_utc)||0)/86400000)===day);
}


function houseFeedHelpSheet(){
  const left=Math.max(0,HOUSE_REQUESTS_PER_DAY-houseFeedMyRequestsToday().length);
  const slow=houseFeedState().slowMode===true;
  const row=(act,icon,title,sub)=>'<button type="button" class="hf-sheet-row" data-act="'+act+'">'+svg(icon,'hf-sheet-icon','')+'<span class="hf-sheet-text"><span class="hf-sheet-title">'+esc(title)+'</span>'+(sub?'<span class="hf-sheet-sub">'+esc(sub)+'</span>':'')+'</span>'+svg('i-chev','hf-sheet-chev','')+'</button>';
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet',role:'dialog','aria-modal':'true','aria-labelledby':'hf-help-title'});
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-help-title">'+esc(LF('rivals.ui.house_feed_help_title','Clan actions'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +row('hffriendly','i-rivals',LF('rivals.ui.house_feed_friendly','Friendly match'),LF('rivals.ui.house_feed_friendly_sub','Any Clanmate can join.'))
    +row('hfask','i-request',LF('rivals.ui.house_feed_ask','Ask for a card'),LF('rivals.ui.house_feed_ask_left','Requests left today: {count}',{count:fmt(left)}))
    +row('hfshare','i-deck-share',LF('rivals.ui.house_feed_share','Share a deck'),LF('rivals.ui.house_feed_share_sub','Clanmates can save it.'))
    +(houseFeedIsElder()?row('hfslow:'+(slow?'0':'1'),'i-clock',slow?LF('rivals.ui.house_chat_slow_turn_off','Turn off slow mode'):LF('rivals.ui.house_chat_slow_turn_on','Turn on slow mode'),LF('rivals.ui.house_chat_slow_sub','One message every 30 seconds. Elders and above are exempt.')):'');
  node.appendChild(d);overlay(node);
  return true;
}



function houseFeedRequestPicker(){
  const asked=houseFeedMyRequestsToday(),left=Math.max(0,HOUSE_REQUESTS_PER_DAY-asked.length);
  const open=new Set(asked.filter(houseFeedRequestOpen).map(item=>Number(item.payload?.card_id)));
  const cards=CARDS.filter(card=>card.r==='C'||card.r==='R').map(enrichCard).filter(card=>card.unlocked&&!card.maxed)
    .sort((a,b)=>(RAR[a.r].rank-RAR[b.r].rank)||String(a.n).localeCompare(String(b.n),activeLocale()));
  const tile=card=>{
    const already=open.has(card.num),refusal=already?'house-feed-asked':(left<=0?'house-feed-requests-used':'');
    return '<button type="button" class="hf-pick" data-act="hfaskcard:'+card.num+'"'+(refusal?' aria-disabled="true" data-refused="'+refusal+'"':'')+' style="--rc:'+card.rc+';">'
      +'<span class="hf-pick-art'+CardKit.cls(card.r)+'"><img '+cardArtAttrs(card.id,'4.4rem')+' alt=""'+CARD_ART_DEFER+'>'+CardKit.frame(card.r)+'</span>'
      +'<span class="hf-pick-name">'+esc(card.n)+'</span>'
      +'<span class="hf-pick-meta num">'+ltrNumbers(esc(already?LF('rivals.ui.house_feed_ask_asked','Asked'):card.copyText))+'</span></button>';
  };
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet hf-picker',role:'dialog','aria-modal':'true','aria-labelledby':'hf-ask-title'});
  
  const note=LF('rivals.ui.house_feed_ask_note','Unlocked Commons & Rares · {count} left today',{count:HOUSE_RICH_A})
    .split(' · ').map(part=>part.includes(HOUSE_RICH_A)
      ?'<strong class="hf-requests-left">'+houseRich(part,[[HOUSE_RICH_A,esc(fmt(left))]])+'</strong>'
      :'<span>'+esc(part)+'</span>').join(' ');
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-ask-title">'+esc(LF('rivals.ui.house_feed_ask','Ask for a card'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<p class="hf-sheet-note">'+note+'</p>'
    +(cards.length?'<div class="hf-pick-grid">'+cards.map(tile).join('')+'</div>':'<p class="hf-sheet-empty">'+esc(LF('rivals.ui.house_feed_ask_none','No cards to ask for right now.'))+'</p>');
  node.appendChild(d);overlay(node);
  return true;
}
async function houseFeedRequestCard(cardId){
  const owner=App.presentationOwner(),card=houseFeedCard(Number(cardId));
  if(!card)return false;
  try{
    const answer=await RivalsAPI.requestHouseCard(card.num);
    if(answer?.item){const merged=houseFeedMerge([answer.item],answer.people);const ids=[...merged.added,...merged.changed];if(ids.length&&hfView.entered)houseFeedPatch(ids,{arrive:true,stick:true});}
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_ask_sent','Request sent. Clanmates can give you {card} now.',{card:card.n}),'i-check');
    if(hfView.entered)houseFeedScrollToBottom();
    return true;
  }catch(error){
    const key=houseFeedErrorKey(error);
    if(key==='rivals.house.help.daily_limit')toast(LF('rivals.ui.house_feed_ask_used','No requests left today. They come back with the daily reset.'),'i-x');
    else if(key==='rivals.house.help.already_requested')toast(LF('rivals.ui.house_feed_ask_already','You already asked for this card today.'),'i-x');
    else if(key==='rivals.house.help.card_maxed')toast(LF('rivals.ui.house_feed_ask_maxed','You already have enough copies to max {card}.',{card:card.n}),'i-x');
    else if(key==='rivals.house.help.card_invalid')toast(LF('rivals.ui.house_feed_ask_invalid','You can ask only for commons and rares you have unlocked.'),'i-x');
    else if(key==='rivals.house.help.restricted')toast(LF('rivals.ui.house_feed_give_restricted','Card gifts are paused on this account right now.'),'i-x');
    else toast(localizedFailure(error),'i-x');
    return false;
  }
}
function houseFeedDeckLabel(row,index){return LF('rivals.ui.deck_number','Deck {number}',{number:fmt(Number(row?.loadout_id)||index+1)});}
function houseFeedDeckStripHtml(ids,size){return '<span class="hf-deck-strip">'+ids.map(id=>{const card=CARD_BY_ID[id];return card?houseFeedThumbHtml(card.num,size,false):'';}).join('')+'</span>';}

async function houseFeedShareDeckPicker(){
  const owner=App.presentationOwner();
  if(!loadoutRowsOf().length){try{adoptLoadoutsProjection(await RawAPI.getLoadouts());}catch(error){toast(localizedFailure(error),'i-x');return false;}}
  const rows=loadoutRowsOf(),active=activeLoadoutIdOf();
  const node=houseFeedScrim('scrim bottom');
  const d=el('div',{class:'sheet hf-sheet',role:'dialog','aria-modal':'true','aria-labelledby':'hf-share-title'});
  d.innerHTML='<div class="hf-sheet-head"><span id="hf-share-title">'+esc(LF('rivals.ui.house_feed_share','Share a deck'))+'</span><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +rows.map((row,index)=>'<button type="button" class="hf-deck-row" data-act="hfsharedeck:'+esc(String(row.loadout_id))+'"><span class="hf-deck-row-head">'+esc(houseFeedDeckLabel(row,index))
      +(sameLoadoutId(row.loadout_id,active)?'<span class="hf-tag">'+esc(LF('rivals.ui.deck_active','Active deck'))+'</span>':'')+'</span>'
      +houseFeedDeckStripHtml(deckCardsOf(row.loadout_id),'1.8rem')+'</button>').join('');
  if(App.ownsPresentation(owner)){node.appendChild(d);overlay(node);}
  return true;
}
async function houseFeedShareDeck(loadoutId){
  const owner=App.presentationOwner();
  try{
    const answer=await RivalsAPI.shareHouseDeck(Number(loadoutId)||loadoutId);
    if(answer?.item){const merged=houseFeedMerge([answer.item],answer.people);const ids=[...merged.added,...merged.changed];if(ids.length&&hfView.entered)houseFeedPatch(ids,{arrive:true,stick:true});}
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_share_done','Deck shared with your Clan.'),'i-check');
    if(hfView.entered)houseFeedScrollToBottom();
    return true;
  }catch(error){
    toast(houseFeedErrorKey(error)==='rivals.house.deck.invalid'?LF('rivals.ui.house_feed_share_invalid','That deck cannot be shared right now.'):localizedFailure(error),'i-x');
    return false;
  }
}





const hfSave={itemId:null,pick:null};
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
    await RivalsAPI.setDeck(cards.map(card=>card.id),row.loadout_id);
    if(App.ownsInitiatingOverlay(owner))closeOverlay();
    toast(LF('rivals.ui.house_feed_save_done','Saved to {deck}.',{deck:label}),'i-check');
    return true;
  }catch(error){
    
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
  let saved;
  try{saved=await RawAPI.saveLoadout(slot,cards,requestId('house-deck-save:'+slot+':'+stableScope(cards)),0);}
  catch(error){
    const key=houseFeedErrorKey(error);
    if(key==='rivals.loadout.stale_version'||key==='rivals.loadout.invalid_id'){try{adoptLoadoutsProjection(await RawAPI.getLoadouts());}catch(_){}}
    if(App.ownsInitiatingOverlay(owner))houseFeedSaveRedraw();
    toast(localizedFailure(error),'i-x');
    return false;
  }
  

  if(loadoutDeckIds(saved,slot)){
    const version=loadoutVersionOf(saved,slot);
    Runtime.inventory={...(Runtime.inventory||{}),loadouts:[...loadoutRowsOf().filter(row=>!sameLoadoutId(row.loadout_id,slot)),{loadout_id:slot,card_ids:cards.map(wireCardId),active:false,...(version==null?{}:{version})}]};
  }else{try{adoptLoadoutsProjection(await RawAPI.getLoadouts());}catch(_){}}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(LF('rivals.ui.house_feed_save_done','Saved to {deck}.',{deck:LF('rivals.ui.deck_number','Deck {number}',{number:fmt(slot)})}),'i-check');
  return true;
}


function houseFeedSheetRow(act,icon,title,danger){return '<button type="button" class="hf-sheet-row'+(danger?' hf-danger':'')+'" data-act="'+act+'">'+svg(icon,'hf-sheet-icon','')+'<span class="hf-sheet-text"><span class="hf-sheet-title">'+esc(title)+'</span></span></button>';}
async function houseFeedMessageActions(itemId){
  const owner=App.presentationOwner(),id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item||item.kind!=='chat'||(item.state&&item.state!=='published'))return false;
  const self=houseFeedIsSelf(item.actor),elder=houseFeedIsElder();
  if(self&&!elder)return false;
  

  if(elder&&!self&&!houseFeedRoleOf(item.actor)){await houseFeedLoadRoles();if(!App.ownsPresentation(owner))return false;}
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
  d.innerHTML='<div class="hf-sheet-head"><bdi id="hf-msg-title">'+esc(self?LF('rivals.ui.house_chat_your_message','Your message'):name)+'</bdi><span class="x-btn" style="position:static;" data-act="closeov">'+svg('i-x')+'</span></div>'
    +'<p class="hf-sheet-quote"><bdi dir="auto">'+esc(String(item.text||''))+'</bdi></p>'+rows.join('');
  if(App.ownsPresentation(owner)){node.appendChild(d);overlay(node);}
  return true;
}
function houseFeedReportSheet(itemId){
  const id=houseWireId(itemId),item=id==null?null:houseFeedState().items.get(id);
  if(!item)return false;
  const node=houseFeedScrim('scrim bottom');
  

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


async function houseFeedReport(arg){
  const owner=App.presentationOwner(),parts=String(arg||'').split(':'),id=houseWireId(parts[0]),reason=parts[1]||'';
  if(id==null||!HOUSE_CHAT_REPORT_REASONS.includes(reason))return false;
  try{await RivalsAPI.reportHouseChat(id,reason);}
  catch(error){
    if(houseFeedErrorKey(error)!=='rivals.house.report.duplicate'){toast(localizedFailure(error),'i-x');return false;}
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


function houseFeedBlockAsk(itemId){
  const item=houseFeedState().items.get(houseWireId(itemId));
  if(!item||houseFeedIsSelf(item.actor))return false;
  return houseFeedConfirm(esc(L('rivals.ui.block_confirm',{name:houseFeedNameOf(item.actor)})),L('rivals.ui.block_confirm_sub'),'hfblock:'+esc(String(item.actor)),L('rivals.ui.block'),{actor:item.actor});
}
async function houseFeedBlock(tag){
  const owner=App.presentationOwner(),target=String(tag||'');
  if(!target||houseFeedIsSelf(target))return false;
  try{await RivalsAPI.blockFriendly(target);}catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(localizedFailure(error),'i-x');return false;}
  const feed=houseFeedState(),gone=[];
  for(const [id,item] of feed.items)if(String(item.actor||'').toLowerCase()===target.toLowerCase()){feed.items.delete(id);gone.push(id);}
  if(gone.length&&hfView.entered)houseFeedDrop(gone);
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(LF('rivals.ui.house_chat_blocked','Blocked. Their messages and moments are gone from your feed.'),'i-check');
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
  catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');return false;}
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
  catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');return false;}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  houseMemberMuteAdopt(target,answer?.muted_until_utc);
  toast(LF('rivals.ui.house_chat_muted','{name} is muted until {time}.',{name:houseFeedNameOf(target),time:houseFeedTimeText(answer?.muted_until_utc)}),'i-check');
  return true;
}




async function houseFeedUnmute(tag){
  const owner=App.presentationOwner(),target=String(tag||'');
  if(!target||houseFeedIsSelf(target))return false;
  try{await RivalsAPI.unmuteHouseMember(target);}
  catch(error){if(App.ownsInitiatingOverlay(owner))closeOverlay();toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');return false;}
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  houseMemberMuteAdopt(target,null);
  toast(LF('rivals.ui.house_chat_unmuted','{name} can send messages in this Clan again.',{name:houseFeedNameOf(target)}),'i-check');
  return true;
}


function houseMemberMutedUntil(tag){
  const key=String(tag||'').toLowerCase(),rows=Runtime.houseMembers?.mine?.members;
  const row=key&&Array.isArray(rows)?rows.find(member=>String(member?.public_tag||'').toLowerCase()===key):null;
  const until=Number(row?row.muted_until_utc:hfView.muted instanceof Map?hfView.muted.get(key):undefined);
  return Number.isFinite(until)&&until>houseFeedNow()?until:0;
}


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






function houseMuteActionHtml(member,actorRole){
  const tag=String(member?.public_tag||'');
  if(!tag||member?.is_self===true||houseFeedIsSelf(tag))return '';
  const actor=houseFeedRank(actorRole||houseFeedRole()),target=houseFeedRank(member?.role);
  if(actor<HOUSE_FEED_ROLE_RANK.elder||!target||target>=actor)return '';
  
  const until=Number(member?.muted_until_utc);
  if(Number.isFinite(until)&&until>houseFeedNow())return '<button type="button" class="btn btn-ghost house-action-row" data-act="hfunmute:'+esc(tag)+'"><span class="house-btn-label">'
    +svg('i-chat','','flex:none;width:1rem;height:1rem')+esc(LF('rivals.ui.house_chat_unmute','Unmute'))+'</span></button>';
  return '<button type="button" class="btn btn-ghost house-action-row" data-act="hfmutemember:'+esc(tag)+'"><span class="house-btn-label">'
    +svg('i-chat-off','','flex:none;width:1rem;height:1rem')+esc(LF('rivals.ui.house_chat_mute','Mute for {hours} hours',{hours:fmt(HOUSE_MUTE_HOURS)}))+'</span></button>';
}

function houseFeedMuteMemberAsk(tag){
  const target=String(tag||'');
  if(!target||houseFeedIsSelf(target)||houseFeedRank(houseFeedRole())<HOUSE_FEED_ROLE_RANK.elder)return false;
  return houseFeedMuteConfirm(target);
}
async function houseFeedSetSlowMode(on){
  const owner=App.presentationOwner(),want=String(on)==='1';
  let answer;
  try{answer=await RivalsAPI.setHouseSlowMode(want);}
  catch(error){toast(houseFeedErrorKey(error)==='rivals.house.not_allowed'?LF('rivals.ui.house_chat_not_allowed','You cannot do that to this player.'):localizedFailure(error),'i-x');return false;}
  const feed=houseFeedState();
  feed.slowMode=answer?.slow_mode===true;
  if(hfView.entered)houseFeedRenderDock();
  if(App.ownsInitiatingOverlay(owner))closeOverlay();
  toast(feed.slowMode?LF('rivals.ui.house_chat_slow_on','Slow mode is on'):LF('rivals.ui.house_chat_slow_off','Slow mode is off'),'i-check');
  return true;
}
function houseFeedJump(){houseFeedScrollToBottom();return true;}



const houseFeedHooks=Object.freeze({
  html:navScope=>houseFeedViewHtml(navScope),
  enter:(node,navScope)=>houseFeedViewEnter(node,navScope),
  leave:()=>houseFeedViewLeave(),
  hint:p=>houseFeedHintReceived(p),
  mute:(member,actorRole)=>houseMuteActionHtml(member,actorRole),
  view:()=>({entered:hfView.entered,hub:hfView.hub,hidden:hfView.hidden,composing:hfView.composing,panel:hfView.panel,pending:[...hfView.pending.values()].map(entry=>({cmid:entry.cmid,text:entry.text,state:entry.state})),held:[...hfView.heldEcho.keys()],keyboardFull:hfView.keyboardFull,keyboardUp:hfView.kbUp,keyboardGoing:!!hfView.kbGoneTimer,waitUntil:hfView.waitUntil})
});







let houseWeekLastInFlight=null;
function houseWeekLastFetch(force){
  const state=houseWeekState();
  if(!force&&state.last&&Date.now()-state.lastReadAt<HOUSE_WEEK_FRESH_MS)return Promise.resolve(state.last);
  if(houseWeekLastInFlight)return houseWeekLastInFlight;
  const account=captureAccountContinuation();
  const task=RivalsAPI.getHouseWeekLast().then(last=>{
    if(!accountContinuationCurrent(account)||!last||typeof last!=='object')return null;
    const current=houseWeekState();current.last=last;current.lastReadAt=Date.now();return last;
  }).finally(()=>{if(houseWeekLastInFlight===task)houseWeekLastInFlight=null;});
  houseWeekLastInFlight=task;return task;
}


function houseBossCountsLine(counts){
  const reason=String(counts?.reason||''),house=String(counts?.team_house?.name||Runtime.house?.name||''),mark=[[HOUSE_RICH_A,houseBdi(house)]];
  switch(reason){
    case 'racing':return houseRich(L('rivals.ui.house_boss_counts_racing',{house:HOUSE_RICH_A}),mark);
    case 'will_race':return esc(L('rivals.ui.house_boss_counts_will_race'));
    case 'team_full':return houseRich(L('rivals.ui.house_boss_counts_team_full',{house:HOUSE_RICH_A,count:fmt(HOUSE_WEEK_TEAM_CAP)}),mark);
    case 'other_house':return houseRich(L('rivals.ui.house_boss_counts_other_house',{house:HOUSE_RICH_A}),mark);
    case 'closed':return esc(L('rivals.ui.house_boss_counts_closed'));
    case 'no_house':return esc(L('rivals.ui.house_boss_counts_no_house'));
    default:return counts?.counts===true&&house?houseRich(L('rivals.ui.house_boss_counts_racing',{house:HOUSE_RICH_A}),mark):esc(L('rivals.ui.house_boss_counts_no_house'));
  }
}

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







let houseWeekView=null;
function houseWeekRootOf(node){
  if(!node||node.nodeType!==1)return null;
  return node.matches('[data-house-week]')?node:node.querySelector('[data-house-week]');
}
function houseWeekViewHtml(navScope){
  const state=Runtime.houseWeek,week=state&&state.week,body=week?houseWeekBodyHtml(state):null;
  
  if(navScope?.routeState)navScope.routeState.houseWeekDrawn=body;
  return '<section class="hw" data-house-week="1"'+(week?'':' aria-busy="true"')+'>'+(week?body:houseWeekSkeletonHtml())+'</section>';
}
function houseWeekViewEnter(node,navScope){
  const root=houseWeekRootOf(node);if(!root)return false;
  houseWeekView={root,navScope:navScope||null};
  




  const drawn=navScope?.routeState?.houseWeekDrawn;
  if(root._hwHtml===undefined&&typeof drawn==='string'&&!root.hasAttribute('aria-busy'))root._hwHtml=drawn;
  if(!root.hasAttribute('data-house-week-live')&&navScope&&typeof navScope.listen==='function'){
    root.setAttribute('data-house-week-live','1');
    navScope.listen(document,'visibilitychange',()=>{if(document.visibilityState==='visible'&&houseWeekView&&houseWeekView.root===root)void houseWeekRefresh(root,navScope,true);});
    navScope.timer(()=>{if(root.isConnected)houseWeekPaint(root);},30000);
  }
  root._hwRefresh=houseWeekRefresh(root,navScope,true);
  return true;
}
function houseWeekViewLeave(){houseWeekView=null;return true;}
async function houseWeekRefresh(root,navScope,force){
  const account=captureAccountContinuation();
  const [weekRead,lastRead]=await Promise.allSettled([houseWeekFetch(force),houseWeekLastFetch(force)]);
  if(!accountContinuationCurrent(account)||!root.isConnected)return false;
  if(navScope&&App.isNavigationScopeSuperseded(navScope))return false;
  const state=houseWeekState();
  if(weekRead.status==='rejected'&&!state.week){houseWeekPaintError(root);return false;}
  houseWeekPaint(root);
  if(lastRead.status==='fulfilled')houseWeekOverMaybePresent(root,navScope);
  return true;
}
function houseWeekPaint(root){
  if(!root||!root.isConnected||houseBossFightOut())return false;
  const state=houseWeekState();if(!state.week)return false;
  const html=houseWeekBodyHtml(state);
  if(root._hwHtml===html){houseWeekClaimsShown();return true;}
  const focused=root.contains(document.activeElement)?document.activeElement.getAttribute?.('data-act'):null;
  const guide=root.querySelector('.hw-guide'),guideFocus=guide?.contains(document.activeElement);
  
  paintKeepingArt(root,html);root._hwHtml=html;root.removeAttribute('aria-busy');
  wireActionAccessibility(root);hydrateArt(root);
  const nextGuide=root.querySelector('.hw-guide');
  if(guide&&nextGuide&&guide.dataset.week===nextGuide.dataset.week){
    nextGuide.open=guide.open;
    if(guideFocus)nextGuide.querySelector('summary')?.focus({preventScroll:true});
  }
  if(focused)[...root.querySelectorAll('[data-act]')].find(node=>node.getAttribute('data-act')===focused)?.focus({preventScroll:true});
  houseWeekClaimsShown();
  return true;
}


function houseWeekClaimsShown(){return houseAlertShown({chests:houseAlertChestWeeks(Runtime.house)});}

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
    +houseWeekRaceHtml(week,state.last)
    +houseWeekChestHtml(week)
    +houseWeekSpotlightsHtml(week.spotlights,week.people);
}

function houseWeekBossHtml(week,state){
  const boss=week.boss||{},card=CARD_BY_SPEC[Number(boss.card_id)]||null,now=houseWeekNow(),ends=Number(week.closes_utc);
  const live=week.phase!=='closed'&&Number.isFinite(ends)&&ends>now;
  const duration=live?fmtDurTop(ends-now):'';
  const countdown=live?L('rivals.ui.ends_in_duration',{duration}):L('rivals.ui.house_week_over');
  const weekly=L('rivals.ui.house_boss_weekly'),counts=week.counts||{};
  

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


function houseWeekPipsHtml(battles){
  const b=battles||{},cap=Math.max(1,Math.min(12,Math.trunc(Number(b.cap))||HOUSE_WEEK_BATTLE_CAP));
  const regular=Math.max(0,Math.min(cap,Math.trunc(Number(b.regular??b.waiting))||0)),extra=Math.max(0,Math.trunc(Number(b.extra)||0));
  const left=houseBossBattlesLeft(b),perDay=Math.max(0,Math.trunc(Number(b.per_day))||3);
  const label=L('rivals.ui.house_boss_waiting',{count:fmt(left),per_day:fmt(perDay)});
  let pips='';for(let i=0;i<cap;i++)pips+='<i class="hw-pip'+(i<regular?' on':'')+'"></i>';
  

  const parts=label.split(' · ');
  const spoken=parts.length===2?houseBattlesLeftText(left)+' · '+parts[1]:label;
  const bank='<span class="hw-pips" role="img" aria-label="'+esc(spoken)+'" data-mpips="house.week-battles" data-mpips-v="'+regular+'">'+pips+'</span>';
  return '<div class="hw-battles" data-battles-left="'+left+'" data-battles-regular="'+regular+'" data-battles-extra="'+extra+'">'
    +'<div class="hw-waiting">'+(parts.length===2
      ?'<span aria-hidden="true">'+esc(parts[0])+'</span>'+bank+'<span aria-hidden="true">'+esc(parts[1])+'</span>'
      :bank+'<span aria-hidden="true">'+esc(label)+'</span>')+'</div>'
    +(extra>0?'<span class="hw-extra">'+svg('i-redo','','')+'<span>'+esc(L('rivals.ui.house_boss_given_back_count',{count:fmt(extra)}))+'</span></span>':'')
    +'</div>';
}



function houseWeekFightReason(week){
  return week.phase==='closed'?'closed':(houseBossBattlesLeft(week.battles)<=0?'no_battles':'');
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
  const borrow=state.ui.borrow,card=borrow?CARD_BY_SPEC[Number(borrow.card_id)]:null,closed=week.phase==='closed';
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








function houseBossHelperHeld(){
  const held={},cards=Store.get().cards||{};
  for(const card of CARDS){const own=cards[card.id];if(own&&own.unlocked===true){const level=Number(own.level);held[card.num]=Number.isFinite(level)?level:0;}}
  return held;
}



function houseBossHelperOffer(state=houseWeekState()){
  const week=state.week,row=week?houseBossDeckChoice(state):null;
  if(!week||week.phase==='closed'||!row)return null;
  const plan=houseBossSwapPlan(houseBossDeckCards(row),week.boss?.bonus_cards,houseBossHelperHeld(),state.ui.borrow);
  if(!plan.valid||plan.need<=0)return null;
  const borrow=!state.ui.borrow&&plan.short===1;
  if(!plan.swaps.length&&!borrow)return null;
  return {row,plan,borrow};
}
function houseBossHelperSignature(offer){return offer?String(offer.row.loadout_id)+'|'+offer.plan.cards.join(',')+'|'+offer.plan.short+'|'+(offer.borrow?'1':'0'):'';}
function houseWeekHelperHtml(state){
  const offer=houseBossHelperOffer(state);if(!offer)return '';
  return '<button type="button" class="hw-helper" data-act="housebosshelper" data-bonus-needed="'+offer.plan.need+'" data-helper-swaps="'+offer.plan.swaps.length+'" aria-haspopup="dialog">'
    +'<span class="hw-helper-line hw-spoken">'+esc(houseBossHelperNeedsText(offer.plan.need))+'</span>'
    +'<span class="hw-helper-go"><span class="hw-helper-icon">'+houseMark('i-bonus','','')+'</span>'+esc(L('rivals.ui.house_boss_helper_open'))+'</span></button>';
}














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



function houseWeekRaceHtml(week,last){
  const race=week.race||{},kind=String(race.state||'none'),grade=Number(race.grade)||0,art=houseRaceGradeArt(grade),ends=Number(race.ends_utc||week.closes_utc);
  const head='<div class="hw-card-head"><span class="hw-card-title bal">'+esc(L('rivals.ui.house_race_title'))+'</span>'
    

    +(grade?'<button type="button" class="hw-division" data-act="houseranks" data-grade="'+grade+'" aria-haspopup="dialog">'+(art?'<img src="'+esc(art)+'" alt="">':'')+'<span>'+esc(L('rivals.ui.house_race_division',{division:houseRaceGradeName(grade)}))+'</span>'+svg('i-help','hw-division-help','')+'</button>':'')
    +(kind==='racing'&&Number.isFinite(ends)&&ends>0?'<span class="hw-ends">'+esc(L('rivals.ui.house_race_ends_on',{day:houseWeekDay(ends-1)}))+'</span>':'')+'</div>';
  const group=Array.isArray(race.group)?race.group:[];
  const body=kind==='racing'&&group.length?houseRaceTableHtml(group)
    :kind==='setup'?houseWeekStateHtml(HOUSE_ART.states.race_setup,L('rivals.ui.house_race_setup'))
    :kind==='not_racing'?houseWeekStateHtml(HOUSE_ART.states.race_setup,L('rivals.ui.house_race_not_racing'))
    :houseWeekStateHtml(HOUSE_ART.states.none,L('rivals.ui.house_race_none'));
  return '<div class="hw-card hw-race" data-house-race="'+esc(kind)+'">'+head+body+houseWeekLastRowHtml(last)+'</div>';
}
function houseWeekStateHtml(assetId,text){
  return '<div class="hw-state">'+houseStateArtHtml(assetId,'hw-state-art')+'<span>'+esc(text)+'</span></div>';
}





function houseStateArtHtml(assetId,cls){
  let src='';
  try{src=String(window.HypeRivalsLaunchPreloader?.assetUrl?.(assetId)||'');}catch(_){src='';}
  return src?'<img class="'+cls+'" data-house-state-art src="'+esc(src)+'" alt="" aria-hidden="true" decoding="async">':'';
}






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

function houseWeekLastRowHtml(last){
  if(!last||!last.week_start||last.final!==true)return '';
  const group=Array.isArray(last.group)?last.group:[],mine=group.find(row=>row&&row.mine===true),place=Number(last.place??mine?.place)||0;
  if(!mine||!place)return '';
  const name=String(mine.house?.name||Runtime.house?.name||'');
  const label=L('rivals.ui.house_race_last_week',{house:name,place:houseRacePlaceName(place)});
  return '<button type="button" class="hw-last" data-act="houseweekover" data-last-week="'+esc(String(last.week_start))+'" aria-label="'+esc(label+' · '+houseIsolate(name))+'">'
    +'<span>'+esc(label)+'</span>'+svg('i-chev','hw-chev','')+'</button>';
}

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








function houseRaceStripHtml(){
  houseWeekWarm();
  return '<span class="hw-strip" data-house-race-strip="1">'+houseRaceStripInnerHtml()+'</span>';
}
function houseWeekOpen(){
  return App.go('house',{view:'week'},App.route==='house'?{history:NAV_HISTORY_MODE.replace}:undefined);
}


function houseWeekRetry(node){
  const root=houseWeekRootOf(node?.closest?.('[data-house-week]')||node)||houseWeekRootOf(document.getElementById('screen'));
  if(!root)return houseWeekOpen();
  houseWeekViewEnter(root,App.currentNavigationScope());
  return root._hwRefresh||null;
}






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

function houseBossDeckChoose(id){
  const state=houseWeekState(),row=loadoutRowsOf().find(item=>String(item.loadout_id)===String(id));
  if(!row)return false;
  if(!sameLoadoutId(state.ui.deckId,row.loadout_id)&&state.ui.borrow){
    
    if(!houseBossDeckCards(row).includes(Number(state.ui.borrow.replace_card_id)))state.ui.borrow=null;
  }
  state.ui.deckId=row.loadout_id;
  return true;
}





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
  const free=swapping?nextFreeLoadoutId():null,active=sameLoadoutId(row.loadout_id,activeLoadoutIdOf());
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
    
    houseBossHelperView=null;
    if(ov.firstElementChild?.contains(view.sheet))closeOverlay();
    return false;
  }
  view.offer=offer;
  const html=houseBossHelperSheetHtml(offer);
  if(view.html===html)return true;
  view.sheet.innerHTML=html;view.html=html;
  wireActionAccessibility(view.sheet);hydrateArt(view.sheet);
  return true;
}




function houseBossHelperSave(node,mode){
  const view=houseBossHelperView;
  if(!view||!view.sheet.isConnected)return null;
  if(view.saving)return view.saving;
  const offer=houseBossHelperOffer(),slot=mode==='new'?nextFreeLoadoutId():null;
  if(!offer||!offer.plan.swaps.length||houseBossHelperSignature(offer)!==houseBossHelperSignature(view.offer)||(mode==='new'&&slot==null)){houseBossHelperPaint(offer);return null;}
  const owner=App.presentationOwner(),account=captureAccountContinuation(),release=beginActionBusy(node);
  const ids=offer.plan.cards.map(number=>CARD_BY_SPEC[number].id),thenBorrow=offer.borrow;
  const task=queueDeckOperation(async()=>{
    try{
      let saved=offer.row.loadout_id;
      if(mode==='new')saved=await RivalsAPI.createDeck(null,ids);
      else await RivalsAPI.setDeck(ids,offer.row.loadout_id);
      if(!accountContinuationCurrent(account))return false;
      if(mode==='new')houseBossDeckChoose(saved);
      houseWeekRepaintAll();
      const rows=loadoutRowsOf(),row=rows.find(item=>sameLoadoutId(item.loadout_id,saved))||{loadout_id:saved};
      toast(L('rivals.ui.house_feed_save_done',{deck:L('rivals.ui.deck_number',{number:fmt(deckTabNumber(row,Math.max(0,rows.indexOf(row))))})}),'i-check');
      if(App.ownsInitiatingOverlay(owner)){
        closeOverlay();
        
        if(thenBorrow&&houseBossHelperOffer()?.borrow===true)void houseBorrowPickerOpen();
      }
      return true;
    }catch(error){
      if(!accountContinuationCurrent(account))return false;
      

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

function houseBossHelperBorrow(){
  const offer=houseBossHelperOffer();
  if(!offer||!offer.borrow||offer.plan.swaps.length){houseBossHelperPaint(offer);return null;}
  houseBossHelperView=null;
  return houseBorrowPickerOpen();
}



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
  let body='';
  if(picker.step==='card'){
    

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
  

  wireActionAccessibility(picker.sheet);hydrateArt(picker.sheet);fitTightLabels(picker.sheet);
  picker.sheet.querySelector('.hwp-title')?.setAttribute('tabindex','-1');
}
function houseBorrowPickerCard(id){
  const picker=houseBorrowPicker;if(!picker||!picker.data)return;
  const number=Number(id),item=(picker.data.cards||[]).find(entry=>Number(entry?.card_id)===number);if(!item)return;
  picker.cardId=number;
  const lenders=(Array.isArray(item.lenders)?item.lenders:[]).map(String);
  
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


function houseBossNoBattlesLine(week){
  const refill=houseBossNextRefillIn(week);
  return refill==null?L('rivals.ui.house_boss_no_battles_week_ends'):L('rivals.ui.house_boss_no_battles',{duration:fmtDurTop(refill)});
}

function houseWeekRefusedTap(node){
  const why=node?.getAttribute?.('data-refused-why')||'';
  if(why==='closed')toast(L('rivals.ui.house_boss_counts_closed'),'i-x');
  else if(why==='no_battles')toast(houseBossNoBattlesLine(Runtime.houseWeek?.week),'i-x');
}







function houseWeekOverSeenKey(){const id=commercePlayerId();return id?HOUSE_WEEK_OVER_SEEN_KEY+':'+id:'';}
function houseWeekOverSeen(weekStart){
  const key=houseWeekOverSeenKey();if(!key)return true;
  try{const seen=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(seen)&&seen.includes(String(weekStart));}catch(_){return false;}
}
function houseWeekOverMarkSeen(weekStart){
  const key=houseWeekOverSeenKey();if(!key)return;
  try{const seen=JSON.parse(localStorage.getItem(key)||'[]'),list=Array.isArray(seen)?seen.filter(value=>value!==String(weekStart)):[];list.push(String(weekStart));localStorage.setItem(key,JSON.stringify(list.slice(-8)));}catch(_){}
}
function houseWeekOverMaybePresent(root,navScope){
  const last=Runtime.houseWeek?.last;
  if(!last||!last.week_start||last.final!==true||houseWeekOverSeen(last.week_start))return false;
  const raced=Array.isArray(last.group)&&last.group.some(row=>row&&row.mine===true),chest=houseWeekOverMine(last)?houseWeekOverClaim(last):null;
  if(!raced&&!chest)return false;
  App.presentWhenFree('house-week-over:'+last.week_start,()=>{
    if(!root.isConnected||(navScope&&App.isNavigationScopeSuperseded(navScope))||houseWeekOverSeen(last.week_start))return;
    houseWeekOverOpen();
  });
  return true;
}
function houseWeekOverClaim(last){
  const claims=Array.isArray(Runtime.house?.boss_chests)?Runtime.house.boss_chests:[];
  return claims.find(claim=>claim&&String(claim.week_start)===String(last?.week_start))||null;
}




function houseWeekOverMine(last){const my=last?.my;return my&&typeof my==='object'&&!Array.isArray(my)?my:null;}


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
  const from=Number(last.grade_from)||0,to=Number(last.grade_to)||0;
  const finish=final&&mine&&place?houseFeedPlaceWord(place):'';
  const title=finish?L('rivals.ui.house_week_over_title',{house:houseIsolate(name),place:houseRacePlaceName(place)}):L('rivals.ui.house_week_over');
  

  const gradeArt=to&&houseRaceGradeArt(to)?'<img class="hwo-division" src="'+esc(houseRaceGradeArt(to))+'" alt="">':'';
  const move=!final||!mine||!from?'':(to>from?'<span class="hwo-move hwo-move-up">'+gradeArt+svg('i-up','','')+'<span>'+esc(L('rivals.ui.house_week_over_up',{to:houseRaceGradeName(to)}))+'</span></span>'
    :to<from?'<span class="hwo-move hwo-move-down">'+gradeArt+svg('i-down','','')+'<span>'+esc(L('rivals.ui.house_week_over_down',{to:houseRaceGradeName(to)}))+'</span></span>'
    :'<span class="hwo-move">'+gradeArt+'<span>'+esc(L('rivals.ui.house_week_over_stay',{division:houseRaceGradeName(from)}))+'</span></span>');
  

  const banner=final&&mine&&place===1&&Number(mine.stars)>0&&last.winner_banner===true?'<div class="hwo-banner"><img class="hwo-banner-art" src="'+esc(uiAsset(HOUSE_ART.winnerBanner,'route_house'))+'" alt="">'
    +'<span>'+esc(L('rivals.ui.house_week_over_banner'))+'</span></div>':'';
  const star=(Array.isArray(last.spotlights?.star_player)?last.spotlights.star_player:[]).map(String);
  const starCount=Number(last.spotlights?.counts?.star_player);
  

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
      

      +(personal?'<div class="hwo-chest"><img class="hwo-chest-art" src="'+esc(uiAsset(HOUSE_ART.bossChest,'route_house'))+'" alt="">'
        +'<div class="hwo-chest-copy"><div class="hwo-chest-title bal">'+esc(L('rivals.ui.house_chest_yours'))+'</div>'
        +(stars>0?'<div class="hwo-chips"><span class="hwo-chip hwo-chip-stars">'+houseMark('i-hstar','','')+'<span>'+esc(L('rivals.ui.house_profile_stars_earned'))+'</span><b class="bal">'+esc(fmt(stars))+'</b></span>'
          +(gems&&place?'<span class="hwo-chip hwo-chip-gems"><img src="'+esc(LOOT_IMG.gems)+'" alt=""><span>'+esc(L('rivals.ui.house_chest_gems_for_place',{place:houseRacePlaceName(place)}))+'</span><b class="bal">+'+esc(fmt(gems))+'</b></span>':'')+'</div>'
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
    
    dialog.querySelector('.hwo-foot button').setAttribute('data-modal-initial-focus','');
  }
  node.appendChild(dialog);overlay(node,{dismissible:true});
  
  if(final&&mine&&to>from){requestPresentation(()=>window.HypeRivalsAudio?.preloadGroup('rewards'),'house-week-over-audio');triggerAudioAfter(CHEST_PRESENTED_DELAY_MS,'reward.collection_milestone_reached',{eventId:'house-week-over:'+last.week_start});}
  return true;
}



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
    


    const key=String(error?.messageKey||'');
    if(key==='rivals.house.chest.not_found'||key==='rivals.chest.already_opened'){houseBossChestForget(week);void RivalsAPI.getHouseMine().then(summary=>{if(accountContinuationCurrent(account))houseAdopt(summary);houseWeekRepaintAll();},()=>{});}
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
  

  App.presentOwned(owner,'house-boss-chest:'+week,()=>houseBossChestDoor({week,rewards,items}));
}


function houseBossChestForget(week){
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


function houseColorPairAllowed(color,accent){
  const main=Number(color),second=Number(accent);
  if(!Number.isInteger(main)||!Number.isInteger(second)||main===second)return false;
  const a=HOUSE_PALETTE[main],b=HOUSE_PALETTE[second];
  return !!a&&!!b&&houseColorContrast(a,b)>=3;
}



Object.assign(App._act,{
  





  
  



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
  hinvite(){ return houseInviteSheet(); },
  hinvitego(tag,node){ return houseInviteSend(tag,node); },
  hinvitetype(_arg,node){ const field=node?.closest?.('.dialog')?.querySelector?.('[data-house-invite-tag]'); return houseInviteSend(field?.value,node); },
  hshare(code){ houseShareDialog(code); },
  hsharenative(){ return houseShareNative(); },
  hsharewa(){ houseShareWhatsApp(); },
  hsharemsgr(){ return houseShareMessenger(); },
  hcopylink(){ return houseCopyLink(); },
  hcopycode(_arg,node){ return houseCopyCode(node); },
  hleaveask(){ houseLeaveAsk(); },
  hleavego(){ return houseLeave(); },
  hreportask(code,node){ houseReportAsk(code,node); },
  hreason(reason,node){ houseReportPick(reason,node); },
  hreportgo(){ return houseReportSend(); },
  hretry(){ return App.go(App.route,App.params,{history:NAV_HISTORY_MODE.replace}); },
  
  




  
  



  hfgive(arg){ return houseFeedGive(arg); },
  

  hffriendly(){ houseFriendlyDialog(); },
  hffsend(mode){ return houseFriendlySend(String(mode||'')); },
  hffplay(arg){ return houseFriendlyPlay(arg); },
  hffcancel(arg){ return houseFriendlyCancel(arg); },
  hfhelp(){ houseFeedHelpSheet(); },
  hfask(){ houseFeedRequestPicker(); },
  hfaskcard(arg){ return houseFeedRequestCard(arg); },
  hfshare(){ return houseFeedShareDeckPicker(); },
  hfsharedeck(arg){ return houseFeedShareDeck(arg); },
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
  
  




  
  


  housebossfight(_arg,node){ return houseBossFight(node,'week'); },
  housebossdecks(){ houseBossDeckSheet(); },
  housebossdeckpick(id){ houseBossDeckPick(id); },
  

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
    
    const clan=last?.group.find(row=>row?.mine===true)?.house?.code;
    const ready=()=>ov.contains(node)&&Runtime.house?.code===clan&&Runtime.houseWeek?.last?.week_start===last.week_start;
    if(!last||!ready()||!afterHoursEnabled())return;
    
    
    const tags=new Set();
    for(const key of ['star_player','top_helper','top_lender']){
      const winners=last.spotlights[key];
      if(Array.isArray(winners))for(const tag of winners)if(tag)tags.add(tag);
    }
    const [left=null,right=null]=[...tags].slice(0,2).map(tag=>avatarSrc(housePerson(last.people,tag).av));
    requestPresentation(()=>playAfterHours('crowd',node,{arena:currentArena().arena,left,right,ready}),'house-crowd');
  },
  
  houseranks(){ houseRanksOpen(); },
  houseweekopen(){ return houseWeekOpen(); },
  houseweekretry(_arg,node){ return houseWeekRetry(node); }
  
  
});
return Object.freeze({screens:Object.freeze(screens),houseNavAlertReveal,houseHintReceived,houseFeedPushReceived,
  houseFeedRemovedReceived,houseFeedHubConnected,houseRosterHubConnected,houseWeekRepaintAll,houseFeedRefusedTap,
  houseWeekRefusedTap,houseFeedHooks,houseFeedWatched,houseFriendlyHinted});
};
globalThis.__HYPE_RIVALS_ROUTE_HOUSE__ = "RIVALS_ROUTE_HOUSE_V47";
})();
/* RIVALS_ROUTE_HOUSE_V47 */
