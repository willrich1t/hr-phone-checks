/* Hype Rivals: the paints a page's own darkening cannot reach (CSS Paint API worklet, loaded by PaintKeep in rivals.js).
   Owner, 2026-12-14, on two videos of Samsung Internet with the phone in dark mode: "Fix it for good everywhere. I want
   the exact same look for our game everywhere regardless of what the phone theme is". Samsung Internet darkens every
   fill, gradient, rim and line of text a page draws, honours no declaration, and hides from every question a page asks
   of its style. A screenshot of the owner's phone (test 3, hr-phone-checks dark/) showed what it leaves exactly as it
   is: a canvas, WebGL, a video, an SVG colour filter, a text outline, and an image drawn by this API. So where that
   darkening is found (PaintKeep's probe), the game draws its fills, gradients, rims and shadows through the classes below, from
   the same values its stylesheets hold, and they come out the same with the darkening on or off.
     rr-k-f            a fill: --rr-kf (a background colour), as one layer under the element's pictures
     rr-k-g0..rr-k-g11 a gradient: --rr-kg0..--rr-kg11 hold its text, var()s already put in by the engine
     rr-k-t0..rr-k-t11 the same gradient placed once over the border box: it draws the gradient where the page
                       placed it and every repeat the engine would have drawn, itself (see the end of this file)
     rr-k-box          the element's border and shadows, drawn as its border image (the outset, --rr-kout, gives the
                       outer shadows room): border widths, styles, colours and radii from the page's mirrors of the
                       rules (--rr-kbw/kbs/kbc per side, --rr-kbr per corner; widths set as the engine sets them,
                       --rr-ksnap), the shadows from --rr-ksh, blurred with a canvas filter (in CSS px)
   Every input is a custom property (no paint reads a native one): the engine then paints these off the main thread,
   which Samsung Internet's darkening leaves exact; one painted on the main thread it dims to half (phone, 2026-12-14).
   Lengths in a gradient's text arrive as written (calc() and all), so they are read here: px, %, em (--rr-kem), rem
   (--rr-krem), vw, vh, vmin, vmax (--rr-kvw, --rr-kvh), with calc/min/max/clamp. Colours are read by the canvas's own
   parser, with currentcolor, light-dark() (the page is declared dark) and color-mix() read here. A CSS gradient blends
   its colours with their alpha applied first and a canvas does not, so a stop pair that changes alpha (and a colour
   hint, and an oklab blend) is drawn as close steps the canvas then joins. Nothing here throws: a value it cannot read
   draws nothing. */
'use strict';
const COLOR_CACHE=new Map(),GRAD_CACHE=new Map();
let scratch=null;
function str(p,name){try{const v=p.get(name);return v==null?'':String(v).trim();}catch(_){return '';}}
function num(p,name){const s=str(p,name);const m=/^(-?[\d.]+(?:e[-+]?\d+)?)px$/i.exec(s);return m?+m[1]:(parseFloat(s)||0);}
function splitTop(s,space){
  const out=[];let depth=0,from=0,quote='';
  for(let i=0;i<=s.length;i++){
    const ch=s[i];
    if(quote){if(ch===quote)quote='';continue;}
    if(ch==='"'||ch==="'")quote=ch;
    else if(ch==='(')depth++;
    else if(ch===')')depth--;
    else if((ch===undefined||(space?/\s/.test(ch):ch===','))&&!depth){const part=s.slice(from,i).trim();if(part)out.push(part);from=i+1;}
  }
  return out;
}
/* ---- colours: [r,g,b,a] with r,g,b 0..255 and a 0..1, or null */
function rgbaOf(s){
  let m=/^#([0-9a-f]{6})$/i.exec(s);
  if(m){const h=m[1];return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1];}
  m=/^rgba?\(\s*([-\d.e]+)[\s,]+([-\d.e]+)[\s,]+([-\d.e]+)(?:\s*[,/]\s*([-\d.e]+)(%?))?\s*\)$/i.exec(s);
  if(m)return [+m[1],+m[2],+m[3],m[4]===undefined?1:(m[5]?m[4]/100:+m[4])];
  m=/^color\(srgb\s+([-\d.e]+)\s+([-\d.e]+)\s+([-\d.e]+)(?:\s*\/\s*([-\d.e]+)(%?))?\s*\)$/i.exec(s);
  if(m)return [m[1]*255,m[2]*255,m[3]*255,m[4]===undefined?1:(m[5]?m[4]/100:+m[4])];
  return null;
}
function canvasColor(ctx,s){
  const key=s.toLowerCase();
  if(COLOR_CACHE.has(key))return COLOR_CACHE.get(key);
  let out=null;
  try{
    ctx.fillStyle='#010203';ctx.fillStyle=s;
    const back=String(ctx.fillStyle);
    if(back!=='#010203'||/^#010203$/i.test(s)||/^rgba?\(\s*1[\s,]+2[\s,]+3\s*\)$/i.test(s))out=rgbaOf(back);
  }catch(_){out=null;}
  if(COLOR_CACHE.size>4000)COLOR_CACHE.clear();
  COLOR_CACHE.set(key,out);
  return out;
}
function mixPct(t){const m=/^([\d.]+)%$/.exec(t);return m?+m[1]/100:null;}
function colorOf(ctx,token,current){
  const s=String(token||'').trim();
  if(!s)return null;
  if(/^currentcolor$/i.test(s))return current?colorOf(ctx,current,null):null;
  if(/^transparent$/i.test(s))return [0,0,0,0];
  let m=/^light-dark\((.*)\)$/is.exec(s);
  if(m){const parts=splitTop(m[1]);return parts.length===2?colorOf(ctx,parts[1],current):null;}
  m=/^color-mix\((.*)\)$/is.exec(s);
  if(m){
    const parts=splitTop(m[1]);
    if(parts.length!==3||!/^in\s+(srgb|oklab)\b/i.test(parts[0]))return canvasColor(ctx,s);
    const space=/oklab/i.test(parts[0])?'oklab':'srgb';
    const side=t=>{const w=splitTop(t,true);let p=null,c=[];for(const x of w){const q=mixPct(x);if(q!==null&&p===null)p=q;else c.push(x);}return {c:colorOf(ctx,c.join(' '),current),p};};
    const a=side(parts[1]),b=side(parts[2]);
    if(!a.c||!b.c)return null;
    let pa=a.p,pb=b.p;
    if(pa===null&&pb===null){pa=.5;pb=.5;}else if(pa===null)pa=1-pb;else if(pb===null)pb=1-pa;
    const sum=pa+pb;if(sum<=0)return null;
    const k=Math.min(1,sum),t=pb/sum;
    const mixed=lerpColor(a.c,b.c,t,space);
    mixed[3]*=k;
    return mixed;
  }
  return canvasColor(ctx,s);
}
/* sRGB <-> oklab, for oklab blends */
const toLin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};
const toGam=v=>{v=v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055;return Math.max(0,Math.min(255,v*255));};
function oklab(c){
  const r=toLin(c[0]),g=toLin(c[1]),b=toLin(c[2]);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.8086757660*s];
}
function unoklab(L,A,B){
  const l=Math.pow(L+.3963377774*A+.2158037573*B,3),m=Math.pow(L-.1055613458*A-.0638541728*B,3),s=Math.pow(L-.0894841775*A-1.2914855480*B,3);
  return [toGam(4.0767416621*l-3.3077115913*m+.2309699292*s),toGam(-1.2684380046*l+2.6097574011*m-.3413193965*s),toGam(-.0041960863*l-.7034186147*m+1.7076147010*s)];
}
/* A blend of two colours at t, their alpha applied first (as CSS gradients and color-mix() do). */
function lerpColor(a,b,t,space){
  const A=a[3]+(b[3]-a[3])*t;
  if(A<=0)return [0,0,0,0];
  if(space==='oklab'){
    const x=oklab(a),y=oklab(b);
    const p=[0,1,2].map(i=>(x[i]*a[3]+(y[i]*b[3]-x[i]*a[3])*t)/A);
    return [...unoklab(p[0],p[1],p[2]),A];
  }
  return [0,1,2].map(i=>(a[i]*a[3]+(b[i]*b[3]-a[i]*a[3])*t)/A).concat(A);
}
const css=c=>'rgba('+c[0].toFixed(3)+','+c[1].toFixed(3)+','+c[2].toFixed(3)+','+Math.max(0,Math.min(1,c[3])).toFixed(4)+')';
/* ---- lengths: a function of the basis (px) a percentage is of, or null */
function lengthOf(tok,env){
  const s=String(tok).trim();
  let m=/^(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)([a-z%]*)$/i.exec(s);
  if(m){
    const v=+m[1],u=m[2].toLowerCase();
    if(u==='%')return b=>v*b/100;
    if(u===''||u==='px')return u===''&&v!==0?null:()=>v;
    const k=unitPx(u,env);
    return k===null?null:()=>v*k;
  }
  m=/^(calc|min|max|clamp)\((.*)\)$/is.exec(s);
  if(m)return asLength(fnV(m[1].toLowerCase(),m[2],env));
  return null;
}
/* a value as a length function: a plain number is a length only when it is 0 */
function asLength(v){return !v?null:'n' in v?(v.n===0?()=>0:null):v.f;}
/* calc(), min(), max(), clamp() as a value: {n} a plain number (max(1, 1.0083 / 1.14) inside a calc()), or {f} a
   length function */
function fnV(name,inner,env){
  if(name==='calc')return exprV(inner,env);
  if(name!=='min'&&name!=='max'&&name!=='clamp')return null;
  const args=splitTop(inner).map(a=>exprV(a,env));
  if(!args.length||args.some(a=>!a)||(name==='clamp'&&args.length!==3))return null;
  const pick=name==='min'?v=>Math.min(...v):name==='max'?v=>Math.max(...v):v=>Math.max(v[0],Math.min(v[1],v[2]));
  if(args.every(a=>'n' in a))return {n:pick(args.map(a=>a.n))};
  const fs=args.map(asLength);
  if(fs.some(f=>!f))return null;
  return {f:x=>pick(fs.map(f=>f(x)))};
}
function unitPx(u,env){
  switch(u){
    case 'em':return env.em;case 'rem':return env.rem;
    case 'vw':return env.vw;case 'vh':case 'dvh':case 'svh':case 'lvh':return env.vh;
    case 'vmin':return Math.min(env.vw,env.vh);case 'vmax':return Math.max(env.vw,env.vh);
    case 'pt':return 4/3;case 'pc':return 16;case 'in':return 96;case 'cm':return 96/2.54;case 'mm':return 96/25.4;
    default:return null;
  }
}
/* calc() arithmetic: + - * / over lengths, percentages and plain numbers (a number times a length). */
function expr(text,env){return asLength(exprV(text,env));}
function exprV(text,env){
  const toks=[];const re=/\s*(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?[a-z%]*|[a-z-]+\(|[()+*/,]|-(?=\s)|-)/giy;
  let pos=0;const src=String(text);
  while(pos<src.length){
    re.lastIndex=pos;const m=re.exec(src);
    if(!m){if(/^\s*$/.test(src.slice(pos)))break;return null;}
    toks.push(m[1]);pos=re.lastIndex;
  }
  let i=0;
  /* each value: {n} a plain number, or {f} a length function */
  function prim(){
    const t=toks[i++];
    if(t===undefined)return null;
    if(t==='('){const v=sum();if(toks[i++]!==')')return null;return v;}
    if(/\($/.test(t)){
      const name=t.slice(0,-1).toLowerCase();let depth=1,j=i;
      while(j<toks.length&&depth){if(toks[j]==='('||/\($/.test(toks[j]))depth++;else if(toks[j]===')')depth--;j++;}
      const inner=toks.slice(i,j-1).join(' ');i=j;
      return fnV(name,inner,env);
    }
    if(/^-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(t))return {n:+t};
    const f=lengthOf(t,env);return f?{f}:null;
  }
  function unary(){if(toks[i]==='-'){i++;const v=unary();return v?mul(v,{n:-1}):null;}return prim();}
  function mul(a,b){
    if(!a||!b)return null;
    if('n' in a&&'n' in b)return {n:a.n*b.n};
    if('n' in a)return {f:x=>a.n*b.f(x)};
    if('n' in b)return {f:x=>a.f(x)*b.n};
    return null;
  }
  function product(){
    let v=unary();
    while(v&&(toks[i]==='*'||toks[i]==='/')){
      const op=toks[i++],r=unary();
      if(!r)return null;
      if(op==='*')v=mul(v,r);
      else{if(!('n' in r)||!r.n)return null;v=mul(v,{n:1/r.n});}
    }
    return v;
  }
  function sum(){
    let v=product();
    while(v&&(toks[i]==='+'||toks[i]==='-')){
      const op=toks[i++],r=product();
      if(!r)return null;
      const a=v,s=op==='-'?-1:1;
      if('n' in a&&'n' in r)v={n:a.n+s*r.n};
      else{const fa='n' in a?(a.n?null:()=>0):a.f,fb='n' in r?(r.n?null:()=>0):r.f;if(!fa||!fb)return null;v={f:x=>fa(x)+s*fb(x)};}
    }
    return v;
  }
  const v=sum();
  if(!v||i!==toks.length)return null;
  return v;
}
function angleOf(tok){
  const m=/^(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(deg|rad|grad|turn)?$/i.exec(String(tok).trim());
  if(!m)return null;
  const v=+m[1],u=(m[2]||'').toLowerCase();
  if(!u)return v===0?0:null;
  return u==='deg'?v:u==='rad'?v*180/Math.PI:u==='grad'?v*.9:v*360;
}
/* <position> in a box w x h: [x, y] in px */
function positionOf(tokens,w,h,env){
  const t=tokens.map(x=>x.toLowerCase());
  const KX={left:0,center:50,right:100},KY={top:0,center:50,bottom:100};
  if(!t.length)return [w/2,h/2];
  if(t.length===1){
    if(t[0] in KY&&!(t[0] in KX))return [w/2,KY[t[0]]*h/100];
    if(t[0] in KX)return [KX[t[0]]*w/100,h/2];
    const f=lengthOf(tokens[0],env);return f?[f(w),h/2]:null;
  }
  if(t.length===2){
    let [a,b]=t;let ta=tokens[0],tb=tokens[1];
    if((a in KY&&!(a in KX))||(b in KX&&!(b in KY))){[a,b]=[b,a];[ta,tb]=[tb,ta];}
    const x=a in KX?KX[a]*w/100:(f=>f?f(w):null)(lengthOf(ta,env));
    const y=b in KY?KY[b]*h/100:(f=>f?f(h):null)(lengthOf(tb,env));
    return x===null||y===null?null:[x,y];
  }
  /* three or four values: keyword offset pairs */
  let x=w/2,y=h/2,k=0;
  while(k<t.length){
    const key=t[k],next=tokens[k+1],f=next!==undefined&&!(t[k+1] in KX)&&!(t[k+1] in KY)?lengthOf(next,env):null;
    if(key==='left'||key==='right'){const off=f?f(w):0;x=key==='left'?off:w-off;k+=f?2:1;}
    else if(key==='top'||key==='bottom'){const off=f?f(h):0;y=key==='top'?off:h-off;k+=f?2:1;}
    else if(key==='center')k++;
    else return null;
  }
  return [x,y];
}
/* ---- colour stops: [{c, p (px or fraction of turn), hint}] resolved and fixed up */
function stopsOf(ctx,items,len,current,env,angular){
  const raw=[];
  for(const item of items){
    const parts=splitTop(item,true);
    const posIx=[];for(let k=0;k<parts.length;k++){if(angular?(angleOf(parts[k])!==null||/%$/.test(parts[k])):lengthOf(parts[k],env))posIx.push(k);}
    const colorText=parts.filter((_,k)=>!posIx.includes(k)).join(' ');
    const at=posIx.map(k=>{
      if(angular){const a=angleOf(parts[k]);return a!==null?a/360:parseFloat(parts[k])/100;}
      return lengthOf(parts[k],env)(len);
    });
    if(!colorText){if(at.length!==1)return null;raw.push({hint:at[0]});continue;}
    const c=colorOf(ctx,colorText,current);
    if(!c)return null;
    if(!at.length)raw.push({c,p:null});
    else for(const p of at)raw.push({c,p});
  }
  const stops=raw.filter(s=>!('hint' in s));
  if(stops.length<1)return null;
  if(stops[0].p===null)stops[0].p=0;
  if(stops[stops.length-1].p===null)stops[stops.length-1].p=angular?1:len;
  let max=-Infinity;
  for(const s of stops){if(s.p!==null){if(s.p<max)s.p=max;max=s.p;}}
  for(let k=1;k<stops.length;k++){
    if(stops[k].p!==null)continue;
    let j=k;while(stops[j].p===null)j++;
    const a=stops[k-1].p,b=stops[j].p;
    for(let q=k;q<j;q++)stops[q].p=a+(b-a)*(q-k+1)/(j-k+1);
    k=j;
  }
  /* hints back into place, between their two stops */
  const out=[];let si=0;
  for(const r of raw){
    if('hint' in r){const prev=out[out.length-1];if(prev)prev.hint=Math.max(prev.p,r.hint);}
    else out.push(stops[si++]);
  }
  return out;
}
/* The canvas stops for a line from 0 to 1 over [lo, hi] of the gradient's own scale. */
function canvasStops(stops,lo,hi,space){
  const span=hi-lo||1,out=[];
  const put=(p,c)=>out.push([Math.max(0,Math.min(1,(p-lo)/span)),c]);
  for(let k=0;k<stops.length;k++){
    const a=stops[k];put(a.p,a.c);
    const b=stops[k+1];if(!b||b.p<=a.p)continue;
    const hinted=a.hint!==undefined&&a.hint>a.p&&a.hint<b.p&&Math.abs((a.hint-a.p)/(b.p-a.p)-.5)>1e-3;
    const alphaMoves=Math.abs(a.c[3]-b.c[3])>1e-3&&(a.c[3]<1||b.c[3]<1)&&!sameRgb(a.c,b.c);
    if(!hinted&&!alphaMoves&&space!=='oklab')continue;
    const n=hinted||space==='oklab'?16:8;
    const H=hinted?(a.hint-a.p)/(b.p-a.p):.5,e=hinted?Math.log(.5)/Math.log(H):1;
    for(let q=1;q<n;q++){const f=q/n;const t=hinted?Math.pow(f,e):f;put(a.p+(b.p-a.p)*f,lerpColor(a.c,b.c,t,space));}
  }
  return out;
}
const sameRgb=(a,b)=>Math.abs(a[0]-b[0])<.5&&Math.abs(a[1]-b[1])<.5&&Math.abs(a[2]-b[2])<.5;
/* A transparent stop takes its neighbour's colour at no alpha, so the canvas's straight blend matches CSS's. */
function addStops(g,list){
  for(let k=0;k<list.length;k++){
    let [o,c]=list[k];
    if(c[3]<=0){const n=list[k+1]&&list[k+1][1][3]>0?list[k+1][1]:list[k-1]&&list[k-1][1][3]>0?list[k-1][1]:null;if(n)c=[n[0],n[1],n[2],0];}
    g.addColorStop(o,css(c));
  }
}
/* A repeating gradient's stops, laid end to end over [lo, hi]. */
function repeatStops(stops,lo,hi){
  const first=stops[0].p,last=stops[stops.length-1].p,period=last-first;
  if(!(period>1e-6))return null;
  const out=[];
  const k0=Math.floor((lo-first)/period),k1=Math.ceil((hi-first)/period);
  if(k1-k0>2000)return null;
  for(let k=k0;k<=k1;k++)for(const s of stops)out.push({c:s.c,p:s.p+k*period,hint:s.hint===undefined?undefined:s.hint+k*period});
  return out;
}
/* ---- the gradients */
/* How far past its own box a gradient is drawn: 0, save while rr-k-tN draws its repeats (each clipped to its own
   whole device pixels, so the repeats meet with no seam the canvas would smooth). */
let SPAN=0;
function fillAll(ctx,w,h){ctx.fillRect(-SPAN,-SPAN,w+2*SPAN,h+2*SPAN);}
function drawGradient(ctx,text,w,h,current,env){
  const m=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/is.exec(text.trim());
  if(!m||!(w>0)||!(h>0))return;
  const repeating=!!m[1],kind=m[2].toLowerCase();
  const items=splitTop(m[3]);
  if(!items.length)return;
  let space='srgb';
  let lead=items[0];
  const inM=/(?:^|\s)in\s+([a-z-]+)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?/i.exec(lead);
  if(inM){space=/^oklab$/i.test(inM[1])?'oklab':'srgb';lead=(lead.slice(0,inM.index)+' '+lead.slice(inM.index+inM[0].length)).trim();}
  const isLead=kind==='linear'?/^(to\s|-?[\d.]+(deg|rad|grad|turn)$|0$)/i.test(lead)||(inM&&!lead):kind==='conic'?/^(from\s|at\s)/i.test(lead)||(inM&&!lead):/^(circle|ellipse|closest|farthest|at\s)/i.test(lead)||(inM&&!lead)||radialLead(lead,env);
  const stopItems=isLead||inM?items.slice(1):items;
  if(kind==='linear'){
    let a=180;
    if(isLead&&lead){
      const t=lead.toLowerCase().split(/\s+/);
      if(t[0]==='to'){
        const hx=t.includes('left')?-1:t.includes('right')?1:0,vy=t.includes('top')?-1:t.includes('bottom')?1:0;
        if(hx&&vy){a=Math.atan2(h,w)*180/Math.PI;a=vy<0?(hx>0?a:360-a):(hx>0?180-a:180+a);}
        else a=hx>0?90:hx<0?270:vy<0?0:180;
      }else{const v=angleOf(lead);if(v===null)return;a=v;}
    }
    const r=a*Math.PI/180,dx=Math.sin(r),dy=-Math.cos(r);
    const len=Math.abs(w*dx)+Math.abs(h*dy);
    let stops=stopsOf(ctx,stopItems,len,current,env,false);if(!stops)return;
    let lo=Math.min(0,stops[0].p),hi=Math.max(len,stops[stops.length-1].p);
    if(repeating){lo=0;hi=len;stops=repeatStops(stops,lo,hi);if(!stops){ctx.fillStyle=css(lastColor(stopsOf(ctx,stopItems,len,current,env,false)));fillAll(ctx,w,h);return;}}
    if(hi-lo<1e-6){ctx.fillStyle=css(stops[stops.length-1].c);fillAll(ctx,w,h);return;}
    const cx=w/2,cy=h/2,sx=cx-dx*len/2,sy=cy-dy*len/2;
    const g=ctx.createLinearGradient(sx+dx*lo,sy+dy*lo,sx+dx*hi,sy+dy*hi);
    addStops(g,canvasStops(stops,lo,hi,space));
    ctx.fillStyle=g;fillAll(ctx,w,h);
    return;
  }
  if(kind==='radial'){
    let shape='ellipse',size='farthest-corner',explicit=null,at=null;
    if(isLead&&lead){
      const t=splitTop(lead,true);const atIx=t.findIndex(x=>/^at$/i.test(x));
      const head=atIx>=0?t.slice(0,atIx):t;at=atIx>=0?t.slice(atIx+1):null;
      const lens=[];
      for(const x of head){
        const lx=x.toLowerCase();
        if(lx==='circle'||lx==='ellipse')shape=lx;
        else if(/^(closest|farthest)-(side|corner)$/.test(lx))size=lx;
        else lens.push(x);
      }
      if(lens.length){explicit=lens;if(lens.length===1&&!head.some(x=>/^ellipse$/i.test(x)))shape='circle';else if(lens.length===2)shape='ellipse';}
    }
    const c=positionOf(at||[],w,h,env);if(!c)return;
    const [cx,cy]=c;
    let rx,ry;
    if(explicit){
      const fx=lengthOf(explicit[0],env),fy=explicit[1]?lengthOf(explicit[1],env):null;
      if(!fx||(explicit[1]&&!fy))return;
      if(shape==='circle'){rx=ry=fx(0);}else{rx=fx(w);ry=fy?fy(h):rx;}
    }else{
      const dl=cx,dr=w-cx,dt=cy,db=h-cy;
      const sides=[Math.abs(dl),Math.abs(dr)],vs=[Math.abs(dt),Math.abs(db)];
      if(shape==='circle'){
        if(size==='closest-side')rx=ry=Math.min(...sides,...vs);
        else if(size==='farthest-side')rx=ry=Math.max(...sides,...vs);
        else{const cs=[[dl,dt],[dr,dt],[dl,db],[dr,db]].map(([x,y])=>Math.hypot(x,y));rx=ry=size==='closest-corner'?Math.min(...cs):Math.max(...cs);}
      }else{
        if(size==='closest-side'){rx=Math.min(...sides);ry=Math.min(...vs);}
        else if(size==='farthest-side'){rx=Math.max(...sides);ry=Math.max(...vs);}
        else{
          const far=size==='farthest-corner';
          const X=far?Math.max(...sides):Math.min(...sides),Y=far?Math.max(...vs):Math.min(...vs);
          rx=X*Math.SQRT2;ry=Y*Math.SQRT2;
        }
      }
    }
    let stops=stopsOf(ctx,stopItems,rx,current,env,false);if(!stops)return;
    if(!(rx>0)||!(ry>0)){ctx.fillStyle=css(stops[stops.length-1].c);fillAll(ctx,w,h);return;}
    let hi=Math.max(rx,stops[stops.length-1].p);
    if(repeating){
      const far=Math.max(...[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>Math.hypot((x-cx)/rx,(y-cy)/ry)))*rx;
      hi=far;stops=repeatStops(stops,0,hi);if(!stops)return;
    }else if(stops[0].p<0){
      /* a radial gradient starts at its centre: what lay before it is the colour there */
      const k=stops.findIndex(s=>s.p>=0);
      if(k<0){ctx.fillStyle=css(stops[stops.length-1].c);fillAll(ctx,w,h);return;}
      if(k>0){const a=stops[k-1],b=stops[k],t=(0-a.p)/((b.p-a.p)||1);stops=[{c:lerpColor(a.c,b.c,t,space),p:0}].concat(stops.slice(k));}
    }
    ctx.save();
    ctx.translate(cx,cy);ctx.scale(1,ry/rx);
    const g=ctx.createRadialGradient(0,0,0,0,0,hi);
    addStops(g,canvasStops(stops.filter(s=>s.p<=hi+1e-6||true),0,hi,space));
    ctx.fillStyle=g;
    const k=rx/ry;ctx.fillRect(-cx-SPAN,(-cy-SPAN)*k,w+2*SPAN,(h+2*SPAN)*k);
    ctx.restore();
    return;
  }
  /* conic */
  let from=0,at=null;
  if(isLead&&lead){
    const t=splitTop(lead,true);
    const fi=t.findIndex(x=>/^from$/i.test(x));if(fi>=0){const v=angleOf(t[fi+1]);if(v===null)return;from=v;}
    const ai=t.findIndex(x=>/^at$/i.test(x));if(ai>=0)at=t.slice(ai+1);
  }
  const c=positionOf(at||[],w,h,env);if(!c)return;
  let stops=stopsOf(ctx,stopItems,1,current,env,true);if(!stops)return;
  if(repeating){stops=repeatStops(stops,0,1);if(!stops)return;}
  if(typeof ctx.createConicGradient!=='function')return;
  const g=ctx.createConicGradient((from-90)*Math.PI/180,c[0],c[1]);
  addStops(g,canvasStops(stops,0,1,space));
  ctx.fillStyle=g;fillAll(ctx,w,h);
}
function radialLead(lead,env){
  const all=splitTop(lead,true),at=all.findIndex(x=>/^at$/i.test(x)),t=at>=0?all.slice(0,at):all;
  return t.length>0&&t.length<=2&&t.every(x=>lengthOf(x,env)!==null&&/[a-z%]/i.test(x));
}
function lastColor(stops){return stops&&stops.length?stops[stops.length-1].c:[0,0,0,0];}
function envOf(p){
  const rem=num(p,'--rr-krem')||16,vw=num(p,'--rr-kvw')||4,vh=num(p,'--rr-kvh')||8;
  return {em:num(p,'--rr-kem')||rem,rem,vw,vh};
}
/* Every input is a custom property the page gives every element (PaintKeep registers each with a value): a paint
   that reads a native property is painted on the main thread, and Samsung Internet dims a worklet painted there to
   half (phone, 2026-12-14). --rr-kcur mirrors the element's colour, --rr-kem its font size. */
const ENV_PROPS=['--rr-kcur','--rr-kem','--rr-krem','--rr-kvw','--rr-kvh'];
for(let n=0;n<12;n++){
  const name='--rr-kg'+n;
  registerPaint('rr-k-g'+n,class{
    static get inputProperties(){return [name].concat(ENV_PROPS);}
    paint(ctx,size,p){
      let text=str(p,name);
      if(!text||text==='none')return;
      /* a value another block placed for rr-k-tN: the gradient, over this box */
      const t=/^rrtile\(/i.test(text)?splitTop(text.slice(7,-1)).slice(5).join(', '):null;
      if(t)text=t;
      try{drawGradient(ctx,text,size.width,size.height,str(p,'--rr-kcur'),envOf(p));}catch(_){}
    }
  });
}
registerPaint('rr-k-f',class{
  static get inputProperties(){return ['--rr-kf','--rr-kcur'];}
  paint(ctx,size,p){
    const c=colorOf(ctx,str(p,'--rr-kf'),str(p,'--rr-kcur'));
    if(!c||c[3]<=0)return;
    ctx.fillStyle=css(c);ctx.fillRect(0,0,size.width,size.height);
  }
});
/* ---- the box: border, outer shadows and inset shadows, drawn as the element's border image
   The image covers the border box grown by border-image-outset on every side (room for the outer shadows), so the box
   sits at (o, o). In paint order a border image comes after the background, as a box's inset shadows and its border do;
   its outer shadows lie outside the border box, where nothing of the box itself is drawn. A canvas shadow is measured
   in device pixels whatever the canvas's transform, and a paint worklet's devicePixelRatio reads 1, so the page hands
   the ratio in (--rr-kdpr). */
const SIDE=['top','right','bottom','left'],CORNER_KEYS=['tl','tr','br','bl'];
function radiusOf(text,w,h,env){
  const t=splitTop(text,true);
  const one=(x,b)=>{if(!x)return 0;const f=lengthOf(x,env);return f?f(b):0;};
  const rx=one(t[0],w),ry=t[1]!==undefined?one(t[1],h):(/%/.test(t[0]||'')?one(t[0],h):rx);
  return [Math.max(0,rx),Math.max(0,ry)];
}
/* The border and corners come as the page's mirrors of what each rule wrote (--rr-kbw-t width, --rr-kbs-t style,
   --rr-kbc-t colour per side t r b l; --rr-kbr-tl.. per corner), var()s already put in. A shorthand written with
   var() arrives whole and marked: rrtri(width style colour), rrbox(side, one to four values), rrrad(corner,
   border-radius); the part for this side or corner is picked here as the engine would. */
const BORDER_STYLES=/^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i;
const WIDTH_KEYWORDS={thin:1,medium:3,thick:5};
function pickOf(list,i){
  const v=splitTop(String(list).trim(),true);
  return v.length===1?v[0]:v.length===2?v[i%2]:v.length===3?(i===3?v[1]:v[i]):(v[i]||'');
}
function isWidth(t,env){return /^(thin|medium|thick)$/i.test(t)||lengthOf(t,env)!==null;}
function borderPart(text,kind,q,env){
  const s=String(text||'').trim();
  let m=/^rrbox\(\s*(\d)\s*,([\s\S]*)\)$/i.exec(s);
  if(m)return pickOf(m[2],+m[1]);
  m=/^rrtri\(([\s\S]*)\)$/i.exec(s);
  if(!m)return s;
  const t=splitTop(m[1].trim(),true);
  if(kind==='w')return t.find(x=>isWidth(x,env))||'medium';
  if(kind==='s')return t.find(x=>BORDER_STYLES.test(x))||'none';
  return t.find(x=>!isWidth(x,env)&&!BORDER_STYLES.test(x))||'currentcolor';
}
/* a border width as the engine sets it (--rr-ksnap, measured by the page): as written, floored to whole CSS pixels,
   or floored to whole device pixels, at least one */
function widthOf(text,env,snap,k){
  const t=String(text||'').trim().toLowerCase();
  let w=WIDTH_KEYWORDS[t];
  if(w===undefined){const f=lengthOf(t,env);w=f?f(0):0;}
  if(!(w>0))return 0;
  if(snap===1)return Math.max(1,Math.floor(w+1e-6));
  if(snap===2){const d=w*k;return d<1?1/k:Math.floor(d+1e-6)/k;}
  return w;
}
function cornerPart(text,i){
  const s=String(text||'').trim(),m=/^rrrad\(\s*(\d)\s*,([\s\S]*)\)$/i.exec(s);
  if(!m)return s;
  const body=m[2].trim();let depth=0,cut=-1;
  for(let j=0;j<body.length;j++){const ch=body[j];if(ch==='(')depth++;else if(ch===')')depth--;else if(ch==='/'&&!depth){cut=j;break;}}
  const x=pickOf(cut<0?body:body.slice(0,cut),+m[1]);
  return cut<0?x:x+' '+pickOf(body.slice(cut+1),+m[1]);
}
/* A rounded rectangle path (radii per corner as [rx, ry]); radii that overlap are scaled down together. */
function fitRadii(r,w,h){
  const f=Math.min(1,w/((r[0][0]+r[1][0])||1),w/((r[3][0]+r[2][0])||1),h/((r[0][1]+r[3][1])||1),h/((r[1][1]+r[2][1])||1));
  return f<1?r.map(([x,y])=>[x*f,y*f]):r;
}
function rrect(ctx,x,y,w,h,r){
  if(!(w>0)||!(h>0))return;
  const [tl,tr,br,bl]=fitRadii(r,w,h);
  ctx.moveTo(x+tl[0],y);
  ctx.lineTo(x+w-tr[0],y);
  if(tr[0]>0&&tr[1]>0)ctx.ellipse(x+w-tr[0],y+tr[1],tr[0],tr[1],0,-Math.PI/2,0);else ctx.lineTo(x+w,y);
  ctx.lineTo(x+w,y+h-br[1]);
  if(br[0]>0&&br[1]>0)ctx.ellipse(x+w-br[0],y+h-br[1],br[0],br[1],0,0,Math.PI/2);else ctx.lineTo(x+w,y+h);
  ctx.lineTo(x+bl[0],y+h);
  if(bl[0]>0&&bl[1]>0)ctx.ellipse(x+bl[0],y+h-bl[1],bl[0],bl[1],0,Math.PI/2,Math.PI);else ctx.lineTo(x,y+h);
  ctx.lineTo(x,y+tl[1]);
  if(tl[0]>0&&tl[1]>0)ctx.ellipse(x+tl[0],y+tl[1],tl[0],tl[1],0,Math.PI,Math.PI*1.5);else ctx.lineTo(x,y);
  ctx.closePath();
}
/* Radii grown (outer spread) or shrunk (inset spread) as CSS Backgrounds 3 grows a shadow's corners. */
function spreadRadii(r,s){
  return r.map(([x,y])=>{
    if(s>=0){const g=v=>v>=s?v+s:v+s*(1+Math.pow(v/s-1,3));return [x>0?g(x):0,y>0?g(y):0];}
    return [Math.max(0,x+s),Math.max(0,y+s)];
  });
}
/* box-shadow text -> [{inset, x, y, blur, spread, c}] (lengths in px) or null */
function shadowsOf(ctx,text,current,env){
  if(!text||/^none$/i.test(text))return [];
  const out=[];
  for(const item of splitTop(text)){
    const parts=splitTop(item,true);let inset=false;const lens=[];let col=null;
    for(const p of parts){
      if(/^inset$/i.test(p)){inset=true;continue;}
      const f=lengthOf(p,env);
      if(f&&lens.length<4){lens.push(f(0));continue;}
      col=p;
    }
    if(lens.length<2)return null;
    const c=colorOf(ctx,col||'currentcolor',current);
    if(!c)return null;
    out.push({inset,x:lens[0],y:lens[1],blur:Math.max(0,lens[2]||0),spread:lens[3]||0,c});
  }
  return out;
}
/* One shadow. Blur 0 is a shape: exact at any scale. A blurred one is a canvas shadow cast by its own shape drawn in
   place, the box clipped away: a shape that reaches past the box (an outer shadow with spread, an inset one with
   spread) casts its outside part that way and fills its inside part as the colour less the shadow of everything
   around the shape (the shadow of a shape and the shadow of its surround add up to the full colour). */
function drawShadow(ctx,s,box,inner,k,W,H,o){
  const [bx,by,bw,bh,br]=box;
  ctx.save();
  ctx.beginPath();
  if(s.inset){const [ix,iy,iw,ih,ir]=inner;rrect(ctx,ix,iy,iw,ih,ir);ctx.clip();}
  else{ctx.rect(-o,-o,W+2*o,H+2*o);rrect(ctx,bx,by,bw,bh,br);ctx.clip('evenodd');}
  const col=css(s.c);
  /* the shape that casts it: outer = the box grown by spread and moved; inset = everything outside the padding box
     shrunk by spread and moved */
  const sp=s.spread;
  let sx,sy,sw,sh,sr;
  if(s.inset){const [ix,iy,iw,ih,ir]=inner;sx=ix+s.x+sp;sy=iy+s.y+sp;sw=iw-2*sp;sh=ih-2*sp;sr=spreadRadii(ir,-sp);}
  else{sx=bx+s.x-sp;sy=by+s.y-sp;sw=bw+2*sp;sh=bh+2*sp;sr=spreadRadii(br,sp);}
  const big=()=>{ctx.rect(-o-2*s.blur-Math.abs(s.x)-Math.abs(s.y)-20,-o-2*s.blur-Math.abs(s.x)-Math.abs(s.y)-20,W+2*o+4*s.blur+2*Math.abs(s.x)+2*Math.abs(s.y)+40,H+2*o+4*s.blur+2*Math.abs(s.x)+2*Math.abs(s.y)+40);};
  /* the caster: outer = the shape; inset = the surround of the shape */
  const caster=()=>{ctx.beginPath();if(s.inset){big();rrect(ctx,sx,sy,sw,sh,sr);}else rrect(ctx,sx,sy,sw,sh,sr);};
  if(!s.blur){
    ctx.fillStyle=col;caster();ctx.fill('evenodd');
    ctx.restore();return;
  }
  /* A blur filter draws the caster's shadow and nothing of the caster, in place, in CSS pixels: a box shadow's blur
     radius is two standard deviations. Where a context has no filter, the shadow is cast with shadowBlur instead. */
  if(typeof ctx.filter==='string'){
    ctx.filter='blur('+(s.blur/2)+'px)';
    ctx.fillStyle=col;caster();ctx.fill('evenodd');
    ctx.filter='none';
    ctx.restore();return;
  }
  /* where the caster lies in the visible region, its own paint would show: there the shadow is drawn as the colour
     less the surround's shadow */
  const reaches=sp>0||!!s.x||!!s.y;
  ctx.shadowBlur=s.blur*k;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
  /* 1: outside the caster */
  ctx.save();
  ctx.beginPath();big();if(s.inset)rrect(ctx,sx,sy,sw,sh,sr);else rrect(ctx,sx,sy,sw,sh,sr);
  if(s.inset){ctx.beginPath();rrect(ctx,sx,sy,sw,sh,sr);ctx.clip();}else ctx.clip('evenodd');
  ctx.shadowColor=col;ctx.fillStyle='#000';caster();ctx.fill('evenodd');
  ctx.restore();
  /* 2: inside the caster, when it reaches into the visible region */
  if(reaches){
    ctx.save();
    ctx.beginPath();
    if(s.inset){big();rrect(ctx,sx,sy,sw,sh,sr);ctx.clip('evenodd');}
    else{rrect(ctx,sx,sy,sw,sh,sr);ctx.clip();}
    ctx.fillStyle=col;ctx.fillRect(-o-100,-o-100,W+2*o+200,H+2*o+200);
    ctx.globalCompositeOperation='destination-out';
    ctx.shadowColor='#000';ctx.fillStyle='#000';
    ctx.beginPath();
    if(s.inset)rrect(ctx,sx,sy,sw,sh,sr);else{big();rrect(ctx,sx,sy,sw,sh,sr);}
    ctx.fill('evenodd');
    ctx.restore();
  }
  ctx.restore();
}
function outsetOf(text,bw){
  const t=splitTop(text||'0',true);const v=t.map((x,i)=>{const m=/^(-?[\d.]+)(px)?$/.exec(x);if(!m)return 0;return m[2]?+m[1]:+m[1]*bw[i%4];});
  const top=v[0]||0,right=v[1]!==undefined?v[1]:top,bottom=v[2]!==undefined?v[2]:top,left=v[3]!==undefined?v[3]:right;
  return [top,right,bottom,left];
}
registerPaint('rr-k-box',class{
  static get inputProperties(){
    return ['--rr-ksh','--rr-kdpr','--rr-kout','--rr-ksnap']
      .concat(SIDE.map(s=>'--rr-kbw-'+s[0]),SIDE.map(s=>'--rr-kbs-'+s[0]),SIDE.map(s=>'--rr-kbc-'+s[0]),CORNER_KEYS.map(c=>'--rr-kbr-'+c),ENV_PROPS);
  }
  paint(ctx,size,p){
    try{
      const cur=str(p,'--rr-kcur'),env=envOf(p),k=num(p,'--rr-kdpr')||1,snap=num(p,'--rr-ksnap');
      const part=(kind,q)=>borderPart(str(p,'--rr-kb'+kind+'-'+SIDE[q][0]),kind,q,env);
      const styles=SIDE.map((s,q)=>part('s',q).toLowerCase());
      const bw=SIDE.map((s,q)=>/^(none|hidden)$/.test(styles[q])?0:widthOf(part('w',q),env,snap,k));
      const os=outsetOf(str(p,'--rr-kout'),bw);
      const ox=os[3],oy=os[0];
      const w=size.width-os[1]-os[3],h=size.height-os[0]-os[2];
      if(!(w>0)||!(h>0))return;
      const r=fitRadii(CORNER_KEYS.map((c,i)=>radiusOf(cornerPart(str(p,'--rr-kbr-'+c),i),w,h,env)),w,h);
      const [t,ri,b,l]=bw;
      const inner=[l,t,w-l-ri,h-t-b,r.map(([x,y],i)=>[Math.max(0,x-(i===0||i===3?l:ri)),Math.max(0,y-(i<2?t:b))])];
      const box=[0,0,w,h,r];
      const shadows=shadowsOf(ctx,str(p,'--rr-ksh'),cur,env)||[];
      ctx.save();ctx.translate(ox,oy);
      /* outer shadows, then inset ones (each list's first on top) */
      const O=Math.max(ox,oy,os[1],os[2]);
      for(const s of shadows.filter(s=>!s.inset).reverse())drawShadow(ctx,s,box,inner,k,w,h,O);
      for(const s of shadows.filter(s=>s.inset).reverse())drawShadow(ctx,s,box,inner,k,w,h,O);
      /* the border */
      if(bw[0]+bw[1]+bw[2]+bw[3]>0){
        const col=SIDE.map((s,q)=>colorOf(ctx,part('c',q)||'currentcolor',cur));
        const same=col.every(c=>c&&col[0]&&c.every((v,j)=>v===col[0][j]));
        const ring=()=>{ctx.beginPath();rrect(ctx,0,0,w,h,r);rrect(ctx,inner[0],inner[1],inner[2],inner[3],inner[4]);};
        if(same&&styles.every(s=>s==='solid'||s==='none'||s==='hidden')){
          if(col[0]&&col[0][3]>0){ring();ctx.fillStyle=css(col[0]);ctx.fill('evenodd');}
        }else{
          const wedges=[[[0,0],[w,0],[w-ri,t],[l,t]],[[w,0],[w,h],[w-ri,h-b],[w-ri,t]],[[w,h],[0,h],[l,h-b],[w-ri,h-b]],[[0,h],[0,0],[l,t],[l,h-b]]];
          for(let q=0;q<4;q++){
            const c=col[q];if(!c||c[3]<=0||!bw[q])continue;
            ctx.save();
            ctx.beginPath();const z=wedges[q];
            /* each wedge reaches past the box so a corner's curve is cut on the diagonal */
            const cx=w/2,cy=h/2,far=z.map(([x,y])=>[x+(x-cx)*2,y+(y-cy)*2]);
            ctx.moveTo(far[0][0],far[0][1]);ctx.lineTo(far[1][0],far[1][1]);ctx.lineTo(z[2][0],z[2][1]);ctx.lineTo(z[3][0],z[3][1]);ctx.closePath();ctx.clip();
            ctx.fillStyle=css(c);
            if(styles[q]==='dashed'||styles[q]==='dotted'){
              ctx.save();ring();ctx.clip('evenodd');
              const wd=bw[q],horizontal=q===0||q===2,y0=q===0?t/2:q===2?h-b/2:0,x0=q===3?l/2:q===1?w-ri/2:0;
              ctx.lineWidth=wd;ctx.strokeStyle=css(c);
              const run=horizontal?w:h,dash=styles[q]==='dotted'?wd:Math.max(wd*3,1),gap=styles[q]==='dotted'?wd:dash;
              const count=Math.max(1,Math.round((run+gap)/(dash+gap)));const step=(run+gap)/count-gap;
              ctx.beginPath();
              if(styles[q]==='dotted'){ctx.lineCap='round';ctx.setLineDash([0,step+gap]);ctx.lineDashOffset=-wd/2;}else ctx.setLineDash([step,gap]);
              if(horizontal){ctx.moveTo(0,y0);ctx.lineTo(w,y0);}else{ctx.moveTo(x0,0);ctx.lineTo(x0,h);}
              ctx.stroke();ctx.restore();
            }else{ring();ctx.fill('evenodd');}
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }catch(_){}
  }
});
/* ---- a gradient placed once, drawing its own repeats
   The engine draws a background layer it repeats as a pattern, and Samsung Internet's darkening dims a pattern to half
   where it leaves a picture drawn once exact (phone, 2026-12-14). A gradient in its default place on a box with a
   border is repeated every time (the padding box's picture, its repeats filling the border's strip), and any layer is
   repeated when its tile, snapped to whole pixels, falls a fraction short of its box. So the page places these layers
   once over the border box (paint(rr-k-tN), background-origin: border-box, no-repeat), and the same picture is drawn
   here: the gradient where the page placed it (the padding box, or the place rrtile() carries: origin, size,
   position x, position y, repeat, then the gradient) and its repeats across the box, each clipped to whole device
   pixels (--rr-kdpr) so they meet as the engine's own repeats do. The border's widths come from the same mirrors the
   box paint reads, set as the engine sets them (--rr-ksnap). */
function borderWidths(p,env,snap,k){
  const part=(kind,q)=>borderPart(str(p,'--rr-kb'+kind+'-'+SIDE[q][0]),kind,q,env);
  return SIDE.map((s,q)=>/^(none|hidden)$/.test(part('s',q).toLowerCase())?0:widthOf(part('w',q),env,snap,k));
}
function tileOf(text){
  const m=/^rrtile\(([\s\S]*)\)$/i.exec(text);
  if(!m)return {grad:text,origin:'padding-box',size:['auto'],px:'0%',py:'0%',rep:['repeat','repeat']};
  const parts=splitTop(m[1]);
  if(parts.length<6)return null;
  return {origin:parts[0].toLowerCase(),size:splitTop(parts[1],true),px:parts[2],py:parts[3],rep:splitTop(parts[4],true).map(x=>x.toLowerCase()),grad:parts.slice(5).join(', ')};
}
const EDGE={left:'0%',top:'0%',center:'50%',right:'100%',bottom:'100%'};
function drawPlaced(ctx,W,H,bw,k,env,tile,draw){
  const [t,r,b,l]=tile.origin==='border-box'?[0,0,0,0]:bw,ow=W-l-r,oh=H-t-b;
  if(!(ow>0)||!(oh>0))return;
  const len=(tok,base)=>{const f=lengthOf(EDGE[String(tok).toLowerCase()]||tok,env);return f?f(base):null;};
  const s=tile.size;let sw=ow,sh=oh;
  if(!(s.length===1&&/^(cover|contain)$/i.test(s[0]))){
    /* an auto beside a length is the positioning area's (a gradient has no size or ratio of its own) */
    if(!/^auto$/i.test(s[0]))sw=len(s[0],ow);
    if(s[1]&&!/^auto$/i.test(s[1]))sh=len(s[1],oh);
  }
  if(!(sw>0)||!(sh>0))return;
  const x0=l+(len(tile.px,ow-sw)||0),y0=t+(len(tile.py,oh-sh)||0);
  const xs=[],ys=[];
  if(tile.rep[0]==='repeat')for(let x=x0-Math.ceil(x0/sw-1e-9)*sw;x<W-1e-6&&xs.length<400;x+=sw)xs.push(x);else xs.push(x0);
  if(tile.rep[1]==='repeat')for(let y=y0-Math.ceil(y0/sh-1e-9)*sh;y<H-1e-6&&ys.length<400;y+=sh)ys.push(y);else ys.push(y0);
  /* one tile over the whole box: drawn as rr-k-gN draws it */
  if(xs.length===1&&ys.length===1&&xs[0]<=1e-6&&ys[0]<=1e-6&&xs[0]+sw>=W-1e-6&&ys[0]+sh>=H-1e-6){
    ctx.save();ctx.translate(xs[0],ys[0]);draw(sw,sh);ctx.restore();return;
  }
  /* seams inside the box on whole device pixels; the box's own edges where they are */
  const whole=v=>Math.round(v*k)/k;
  SPAN=1;
  try{
    for(const y of ys)for(const x of xs){
      const xa=x<=1e-6?0:whole(x),xb=x+sw>=W-1e-6?W:whole(x+sw),ya=y<=1e-6?0:whole(y),yb=y+sh>=H-1e-6?H:whole(y+sh);
      if(!(xb>xa)||!(yb>ya))continue;
      ctx.save();
      ctx.beginPath();ctx.rect(xa,ya,xb-xa,yb-ya);ctx.clip();
      ctx.translate(x,y);
      draw(sw,sh);
      ctx.restore();
    }
  }finally{SPAN=0;}
}
for(let n=0;n<12;n++){
  const name='--rr-kg'+n;
  registerPaint('rr-k-t'+n,class{
    static get inputProperties(){return [name,'--rr-kdpr','--rr-ksnap'].concat(SIDE.map(s=>'--rr-kbw-'+s[0]),SIDE.map(s=>'--rr-kbs-'+s[0]),ENV_PROPS);}
    paint(ctx,size,p){
      const text=str(p,name);
      if(!text||text==='none')return;
      try{
        const tile=tileOf(text);if(!tile||!tile.grad||tile.grad==='none')return;
        const env=envOf(p),k=num(p,'--rr-kdpr')||1,cur=str(p,'--rr-kcur');
        drawPlaced(ctx,size.width,size.height,borderWidths(p,env,num(p,'--rr-ksnap'),k),k,env,tile,(w,h)=>drawGradient(ctx,tile.grad,w,h,cur,env));
      }catch(_){}
    }
  });
}
