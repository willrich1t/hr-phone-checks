'use strict';
// Single WebGL 2 page stage, with ordered, premultiplied textured triangles.
const {PI,cos,sin,sqrt,hypot,abs,exp,atan2,floor,ceil,max,min,pow,round}=Math,TAU=PI*2;
const sat=x=>min(1,max(0,x)),mix=(a,b,u)=>a+(b-a)*u,rand=i=>frac(sin(i*354.75+51.232)*3415.5788),frac=x=>x-floor(x);
function smooth(a,b,x){let t=sat((x-a)/(b-a));return t*t*(3-2*t)}
const pulse=(a,b,c,t)=>smooth(a,b,t)*smooth(c,b,t),out=x=>1-(1-sat(x))**3;
const pop=q=>1+2.42*(sat(q)-1)**3+1.42*(sat(q)-1)**2;
const white=0xffffff,lemon=0xffed94,gold=0xffb71d,amber=0xff7321,ice=0x6cffff,blue=0x1b89ff,pink=0xff4584,navy=0x090c38;
let gl,renderer,stage,program,scaleLoc,vao,buf,width=390,high=844,dpr=2,lastWidth=0,stats={};
const textures=new Map(),incoming=new Map();
let angleUploads=0;
let textureGeneration=0,desired=new Set(),memory=0;
async function loadTexture(name){
 if(textures.has(name))return;
 if(incoming.has(name))return incoming.get(name)
 const pending=(async()=>{
  const im=new Image();im.src=MEDIA[name]||('media/'+name+(['board','result'].includes(name)?'.jpg':'.webp'));
  await im.decode()
  if(!desired.has(name))return
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)
  if(name.startsWith("turn"))angleUploads++
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
  const nearest=/^(home|trophyroad|board|result|other|collection|rivals)/.test(name)
  const mip=/^(cards|fx|faces|prince|avatar|duck|fish|rail)/.test(name)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,nearest?gl.NEAREST:gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_NEAREST:gl.LINEAR)
  if(mip)gl.generateMipmap(gl.TEXTURE_2D)
  const mem=im.naturalHeight*im.naturalWidth*4*(mip?4/3:1)
  textures.set(name,{tex,mem});memory+=mem
  im.src=''
 })()
 incoming.set(name,pending)
 try{await pending}finally{incoming.delete(name)}
}
function evict(k){let v=textures.get(k);if(v){memory-=v.mem;gl.deleteTexture(v.tex);textures.delete(k)}}
async function switchTextures(i,t=2.85,x=0,d=0){
 const e=entries[i],version=++textureGeneration
 desired=new Set([e.screen,...e.textures,'fx','rays'])
 if(i===4){
  pageTurn++;wantedFrame=turnReady=desiredTurn(max(.7,t),x,d)
  if(dpr<=1){for(let j=0;j<49;j++)desired.add('lod'+j)}else for(const k of rangeAt(wantedFrame))desired.add(k)
 }
 for(const k of textures.keys())if(!desired.has(k))evict(k)
 const list=Array.from(desired)
 // Pace uploads when opening the trophy to avoid large transients.
 for(let n=0;n<list.length&&version===textureGeneration;n+=3)await Promise.all(list.slice(n,n+3).map(loadTexture))
 if(version===textureGeneration)prepareSky(i)
}
const VERT=`#version 300 es
in vec2 pos; in vec2 st; in vec4 mul;
uniform vec2 scale;out vec2 uv;out lowp vec4 ink;
void main(){gl_Position=vec4(pos*scale,0.,1.);uv=st;ink=mul;}`
const FRAG=`#version 300 es
precision highp float;
uniform sampler2D image;in vec2 uv;in lowp vec4 ink;out vec4 C;
void main(){C=texture(image,uv)*ink;}`
async function initStage(canvas,scale=2){
 gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false})
 if(!gl)throw Error('WebGL 2 required')
 const P=HypeRivalsPixi
 P.Ticker.system.autoStart=false;P.Ticker.system.stop()
 dpr=scale;renderer=new P.WebGLRenderer()
 await renderer.init({context:gl,canvas,width,height:high,resolution:dpr,clearBeforeRender:false,antialias:false,backgroundAlpha:1,manageImports:false,skipExtensionImports:true,gcActive:false,preferWebGLVersion:2,hello:false})
 program=gl.createProgram()
 for(const [id,src] of [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,FRAG]]){
  let s=gl.createShader(id);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(program,s);gl.deleteShader(s)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program);scaleLoc=gl.getUniformLocation(program,'scale')
 vao=gl.createVertexArray();gl.bindVertexArray(vao);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 for(const [k,n,o] of [['pos',2,0],['st',2,8],['mul',4,16]]){
  const loc=gl.getAttribLocation(program,k);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,32,o)
 }
 gl.bindVertexArray(null);stage=new P.RenderContainer({render:drawPass})
}
const geometry=new Float32Array(8000*6*8),batches=[]
let ptr=0,bn=0,last=null,pure=0
function use(name){
 if(last!==name||pure){last=name;let run=batches[bn]??(batches[bn]={});run.key=name;run.at=ptr/8;run.opaque=!!pure;bn++;pure=0}
}
function drawPass(){
 gl.disable(gl.CULL_FACE);gl.disable(gl.STENCIL_TEST);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.DEPTH_TEST)
 gl.viewport(projectSide===2?-414*dpr:0,0,width*dpr,high*dpr);gl.useProgram(program)
 gl.uniform2f(scaleLoc,2/width,2/high);gl.activeTexture(gl.TEXTURE0)
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.STREAM_DRAW,0,ptr)
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 let blend
 for(let n=0;n<bn;n++){
  const run=batches[n],end=n<bn-1?batches[n+1].at:ptr/8
  if(blend!==!run.opaque){blend=!run.opaque;if(blend)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}
  gl.bindTexture(gl.TEXTURE_2D,textures.get(run.key).tex)
  gl.drawArrays(gl.TRIANGLES,run.at,end-run.at)
 }
 gl.bindVertexArray(null);gl.enable(gl.BLEND);gl.useProgram(null)
}
let R,G,B,A
function tint(c=white,a=1,add=false){a=sat(a);R=a*(c>>16&255)/255;G=a*(c>>8&255)/255;B=a*(c&255)/255;A=add?0:a}
function v(x,y,u,w){
 const p=geometry;p[ptr++]=x;p[ptr++]=y;p[ptr++]=u;p[ptr++]=w;p[ptr++]=R;p[ptr++]=G;p[ptr++]=B;p[ptr++]=A
}
function imageQuad(name,x,y,w,h,rot=0,col=white,opacity=1,add=false,id=0,n=1,m=1,pad=.0015){
 if(opacity<.002||abs(w)<.018||abs(h)<.018)return
 use(name);tint(col,opacity,add)
 let u=(id%n+pad)/n,f=(floor(id/n)+pad)/m,U=u+(1-2*pad)/n,F=f+(1-2*pad)/m
 const s=sin(rot),c=cos(rot),a=c*w,b=s*w,l=-s*h,r=c*h;
 const p=ptr
 v(x-a+l,y-b+r,u,f);v(x-a-l,y-b-r,u,F);v(x+a-l,y+b-r,U,F);
 geometry.copyWithin(ptr,p,p+8);ptr+=8;geometry.copyWithin(ptr,p+16,p+24);ptr+=8;
 v(x+a+l,y+b+r,U,f)
}
const fx=(id,x,y,w,h=w,r=0,c=white,a=1,add=false)=>imageQuad('fx',x,y,w,h,r,c,a,add,id,6,6,id===0?.37:.006)
const glow=(x,y,w,h,c,a=.79,r=0)=>fx(1,x,y,w,h,r,c,a,true)
const sparkle=(x,y,r,a=1,c=lemon,rot=0)=>fx(2,x,y,r,r,rot,c,a,true)
function line(x,y,a,b,w,c=white,o=1,light=false){fx(0,(x+a)*.5,(y+b)*.5,.5*hypot(x-a,y-b)+.29,w,atan2(b-y,a-x),c,o,light)}
// One background per route. Build before playback and delete on leaving the scene.
let eye=0,projectSide=0,lit=false,preparing=false
function setupBackdrop(i,plain,k,active){
 const c=k>0&&(i!==2||roadID!==6)?0xffffff-0x010101*round(k*(i===4?220:167)):white
 pure=1
 if(lit){
  imageQuad('localLight',0,0,width*.5,-422,0,white,1,false,0,1,1,0)
 }else if(i===3){
  fx(0,0,0,12,422,0,0x050b21)
  pure=1;imageQuad('rivals',-207,0,195,422,0,c,1,false,0,1,1,0)
  pure=1;imageQuad('other',207,0,195,422,0,c,1,false,0,1,1,0)
 }else imageQuad(active?'result':entries[i].screen,0,0,195,422,0,c,1,false,0,1,1,0)
 last=null
}
function prepareSky(i){
 evict('localLight')
 if(i===2){if([9,12,15].includes(roadID))prepareMirrors();return}
 const save=width,sw=projectSide
 width=i===3?804:390;projectSide=0
 const w=width*dpr,h=844*dpr,fbo=gl.createFramebuffer(),tex=gl.createTexture()
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
 for(const name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,name,gl.NEAREST)
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Background attachment unavailable')
 ptr=bn=0;last=null;lit=false;preparing=true;setupBackdrop(i,false,1,i===4)
 if(i===0){
  glow(0,35,257,353,0x046b8e,.79);glow(0,35,196,232,0x4516ff,.51)
  glow(0,18,205,301,0x008999,.69);glow(0,-124,216,195,0x00a6c3,.97)
 }
 if(i===1){
  const p=parks[rideID-1]
  glow(0,0,257,353,rideID===5?0x710ae8:p[4],.79)
  glow(0,0,196,232,rideID===5?0xde2da8:p[5],.51)
  glow(0,0,126,118,p[5],.7)
 }
 if(i===3){
  for(let s of [-1,1]){
   glow(285*s,8,287,326,s<0?0x0953ff:0xed0032,1)
   glow(285*s,8,191,190,s<0?ice:0xff594b,.85)
  }
 }
 if(i===4){
  glow(0,-6,257,353,0xd55008,.79)
  glow(0,-6,196,232,0xe11455,.51)
 }
 drawPass()
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fbo)
 textures.set('localLight',{tex,mem:4*w*h});memory+=4*w*h
 preparing=false;width=save;projectSide=sw
}
function makeFrame(i,t,x=0,y=0,d=0,plain=false){
 width=i===3?804:390;projectSide=i===3?eye:0
 const displayWidth=projectSide?390:width
 if(lastWidth!==displayWidth){renderer.resize(displayWidth,844,dpr);lastWidth=displayWidth}
 ptr=bn=pure=0;last=null
 const e=entries[i],k=plain?0:e.amount(t)
 const active=i===4&&((t>=.27&&!plain)||t>=3.92)
 lit=k>=.999&&textures.has('localLight')
 if(i===2 && roadID!==6 && k>0)surface(t,k,x,y,d);else setupBackdrop(i,plain,k,active)
 if(k>0)e.build(t,x,y,d,k)
 if(ptr>=geometry.length)throw Error('Exceeded frame allocation')
 stats={calls:bn,items:ptr/48,tri:ptr/24,textureMiB:round(memory/1048576*10)/10}
 renderer.render({container:stage,clear:false});return stats
}

;
// A closed 3D rail with arc-length sampling. Its near and far halves draw in separate passes.
let pathID=-1,path=[],L=0
function pointOnRail(a,f,j){
 const x=sin(a),y=cos(a),s2=sin(2*a),c2=cos(2*a)
 switch(f){
 case 1:return [62*x+71*x*x*x,13.18*(13*y-5*c2-2*cos(3*a)-cos(4*a))+35,149*x+24*s2]
 case 2:return [120*sin(2*a+.36),198*y,130*cos(2*a+.36)+79*sin(a)]
 case 3:return [129*x,163*s2+29*x,134*y+15*s2]
 case 4:return [115*sin(3*a+.1),181*y+24*cos(3*a+.1),167*x]
 case 5:return [113*x+22*s2,179*y+24*sin(3*a+.2),113*sin(3*a)+31*cos(2*a)]
 default:return [129*s2,217*x,136*y+21*cos(3*a)+32*sin(2*a+.4)]
 }
}
function buildPath(id){
 L=0;pathID=id;path=[]
 let style=parks[id-1][7]
 for(let i=0;i<=540;i++){
  const a=i*TAU/540,p=pointOnRail(a,style,id)
  if(i){let q=path[i-1];L+=hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])}
  path.push([...p,L])
 }
}
function atRail(f){
 const len=frac(f)*L
 let l=1,h=540
 while(l<h){let m=(l+h)>>1;if(path[m][3]<len)l=m+1;else h=m}
 const Q=path[l],P=path[l-1],u=(len-P[3])/(Q[3]-P[3])
 return [mix(P[0],Q[0],u),mix(P[1],Q[1],u),mix(P[2],Q[2],u)]
}
function express(t,x,y,d,k){
 if(pathID!==rideID)buildPath(rideID)
 const park=parks[rideID-1],C=park[4],F=park[5],train=rideID===5
 const q=(train?1:.937)*pop(t/1.03)*smooth(6.4,5.61,t),phase=frac([0,.18,.191,-.011,.206,.217][park[7]]+(t-2.8)*.216-.015+x*.46+.023*sin(t*1.73))
 const lean=.136*sin(t*1.9)+x*.128,roll=-.08+.047*sin(2*t),pitch=.082+.086*cos(t*2)+y*.13
 function project(f){
  const [x,y,z]=atRail(f),X=x*cos(lean)+z*sin(lean),Z=z*cos(lean)-x*sin(lean),Y=y*cos(pitch)+Z*sin(pitch)
  const dist=Z*cos(pitch)-y*sin(pitch)
  const S=.895*q/(1-dist/752)
  return [(X*cos(roll)-Y*sin(roll))*S-57*(1-q),(Y*cos(roll)+X*sin(roll))*S-33*(1-q),dist,S]
 }
 aura(t,k,train?0x710ae8:C,train?0xde2da8:F)
 if(!lit)glow(0,0,126*q,118*q,F,k*.7)
 const N=104,T=[]
 for(let j=0;j<N;j++){
  const p=project(j/N),u=project((j-.23)/N),v=project((j+.23)/N)
  const a=atan2(v[1]-u[1],v[0]-u[0]),w=(11.5+2*cos(j*.16))*p[3]
  T.push({x:p[0],y:p[1],dx:-sin(a)*w,dy:cos(a)*w,z:p[2],w:p[3]})
 }
 const cars=[]
 for(let j=0;j<6;j++){
  const u=phase-65*j/L,p=project(u),v=project(u+.014),w=project(u-.014)
  const a=atan2(v[1]-w[1],v[0]-w[0])
  const offset=p[3]*26,turn=(v[2]-w[2])/54
  cars.push({x:p[0]-sin(a)*offset,y:p[1]+cos(a)*offset,z:p[2],a,s:p[3],j,idx:round(sat(.5-.5*turn)*6)})
 }
 cars.sort((a,b)=>a.z-b.z)
 for(let pass=0;pass<2;pass++){
  for(let j=0;j<N;j++){
   const p=T[j],n=T[(j+1)%N]
   if(+(p.z>=0)!==pass)continue
   if(j%2===0)line(p.x,p.y,n.x,n.y,p.w*5.4,train?0x782267:C,.92)
   line(p.x-p.dx*1.28,p.y-p.dy*1.28,p.x+p.dx*1.28,p.y+p.dy*1.28,p.w*2.46,j%3?0xc74321:gold,.96)
   for(let s of [-1,1]){
    const a=p.x+p.dx*s,b=p.y+p.dy*s,e=n.x+n.dx*s,h=n.y+n.dy*s
    line(a,b,e,h,p.w*2.62,0xad5013,1);line(a,b,e,h,p.w*1.31,pass?0xffec9e:0xf9ba33,1)
    let v=.55+.45*cos(18*PI*(j/N-phase))
    fx(1,a,b,12*p.w,12*p.w,0,s===-1?ice:lemon,v,true)
    fx(0,a,b,1.4*p.w,1.4*p.w,j*.19,white,.89)
   }
  }
  const front=cars.filter(c=>+(c.z>=0)===pass)
  if(!train)for(const car of front){
   const {j,a,x:X,y:Y,s}=car,b=(rideID+j-1)%18+1
   const r=(j===0?28:23)*s
   face(b,X-sin(a)*24*s,Y+cos(a)*24*s,r,a,k)
  }
  for(const {x:X,y:Y,j,s,a,idx} of front){
   if(train)iconAt('rail',X,Y,38*s,33.6*s,a,k,j*7+idx,7,6)
   else iconAt('cabs',X,Y,40*s,28.8*s,a,k,(rideID-1)*5+round(idx*2/3),10,9)
  }
  const lead=cars.find(o=>o.j===0)
  if(+(lead.z>=0)===pass){
   const {a,s,x:X,y:Y}=lead
   glow(X+cos(a)*34*s,Y+sin(a)*34*s,23*s,13*s,lemon,.84,a)
   for(let j=0;j<13;j++){
    let f=frac(j/13+t*1.44),p=project(phase-.085*f),v=project(phase-.085*f+.005)
    let r=atan2(v[1]-p[1],v[0]-p[0]),e=(52+34*f)*p[3],sz=13*p[3]*(.58+f)
    fx(train?33:park[6],p[0]-sin(r)*e,p[1]+cos(r)*e,sz,sz,r+f,train?0xffead2:white,k*(1-f)*.95)
   }
  }
 }
 dust(t,k,66,188,304,lemon)
 burst(t-.24,k,-33,21,F,30,184)
}

;
// 52 distinct faces. Four nested fans hang from the same pivot. A lifted card keeps its own id.
const fans=[17,15,12,8]
const feathers=Array.from({length:52},()=>({}))
let nearest=-1
function royal(t,x,y,d,k){
 aura(t,k,0x046b8e,0x4516ff,0,35)
 const q=pop((t-.16)/.86)*smooth(5.78,4.94,t),cx=x*4*d,cy=-27+5*sin(t*2.6);
 const bend=sin(t*1.96)*.034+x*d*.11
 let choose=-1,best=1e6,j=0
 if(q<.002)return
 const peacockSize=146*q
 for(let row=0;row<4;row++){
  const count=fans[row],a0=.11*row,offset=(row%2-.5)*.022
  for(let ii=0;ii<count;ii++,j++){
   const a=ii/(count-1)*2-1,sep=.19*row+.36*abs(a),o=pop((t-.23-sep)/1.33)*smooth(5.74-sep*.40,4.79-sep*.66,t)
   const f=feathers[j],ang=(2.025-a0*.72)*a*o+offset+bend*(1-row*.23)
   const tilt=.034*sin(t*2.7+row+ii*.69),wobble=4*sin(4.6*a+t*3.53+row)
   const m=1+.009*sin(t*2.3+row*.95)
   const px=(163-35*row+wobble*.44)*sin(ang)
   const py=(309-45*row+wobble)*cos(ang)+row*4
   f.x=cx+px*o*m;f.y=cy+(py+18)*o;f.z=ang;f.s=(17.42-row*1.77)*o;f.id=(j*17+32)%52
   f.rot=-ang*.58+.09*a+tilt;f.o=o;f.row=row
   let distance=hypot(x*195-f.x,y*422-f.y)
   if(best>distance){best=distance;choose=j}
  }
 }
 nearest=choose;
 const base=cy-114*q
 if(!lit)glow(cx,cy+45*q,205*q,301*q,0x008999,.69)
 for(let r=0;r<2;r++){
  const n=17-4*r
  for(let a=0;a<n;a++){
   const u=(2*a/(n-1)-1),angle=u*(1.501-r*.06)+bend*.31
   const fy=(211-51*r)*cos(angle),dx=(131-36*r)*sin(angle),l=hypot(fy,dx)
   const ph=atan2(-dx,fy)
   fx(12,cx+dx*q,base+fy*q,(21-4*r)*q,(l*.64)*q,ph,r?0x74deff:0x74fff4,.98)
   fx(24,cx+dx*q,base+fy*q,32*q,69*q,ph+.635,white,.95)
  }
 }
 for(const f of feathers){
  if(f.o<.006)continue
  const dx=f.x-cx,dy=f.y-base,ph=atan2(-dx,dy)
  fx(12,f.x,f.y,f.s*1.37,f.s*2.5,ph,white,.96)
  fx(24,f.x+dx*.051,f.y+dy*.055,f.s*1.21,f.s*1.47,ph+.59,white,.91)
  sparkle(f.x+dx*.11,f.y+dy*.107,10.5*f.o,.68+.3*sin(t*4+f.id),lemon)
 }
 for(const f of feathers){
  if(f.o<.003)continue
  let z=f.s*1.12,turn=abs(cos((1-f.o)*PI*1.7))
  fx(8,f.x,f.y,z*turn,z,f.rot,white,1)
 }
 for(let i=0;i<52;i++){
  const f=feathers[i];if(f.o<.004||(d>.74&&choose===i))continue
  const flip=cos((1-f.o)*PI*1.7),up=f.s*.91
  if(flip>=0)iconAt('cards',f.x,f.y,up*abs(flip),up,f.rot,1,f.id,8,7)
  else iconAt('back',f.x,f.y,up*abs(flip),up,f.rot)
 }
 for(const f of feathers){
  const s=wave(t*1.33,f.id*.14)
  if(s>.6)sparkle(f.x+f.s*.76,f.y+f.s*.76,15*f.o,(s-.6)*2.45,white)
 }
 // Feather-wheel escapement and a nested illuminated rotunda.
 const py=cy-97*q,r=peacockSize
 if(!lit)glow(cx,py,1.48*r,1.33*r,0x00a6c3,k*.97)
 fx(6,cx,py,r*.95,r*.95,t*.25,lemon,.44)

 for(let i=-2;i<=2;i++){
  const a=2.04+i*.31,dx=r*.7*sin(i*.28)
  fx(12,cx+dx,py-r*.90+r*.46*(1-cos(.5*i)),.148*r,.25*r,a,white,k)
 }
 fx(4,cx,py-.88*r,.70*r,.13*r,0,white,k)
 fx(4,cx,py-.844*r,.73*r,.13*r,0,white,k)
 fx(6,cx,py-.84*r,.73*r,.129*r,0,white,k)
 const idx=t<.92?0:t>5.23?2:1
 iconAt('prince',cx,py+.016*r,r*1.17,r*1.17,0,1,idx,3,1)
 sparkle(cx-3,py+.65*r,29,k*(.67+.33*sin(t*4)),lemon)
 fx(9,cx,py-.948*r,r*.3,r*.3,t*.35,white,k)
 star(cx,py-.95*r,r*.161,-.05,k)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){const a=i*.22+t*.14;fx(24,cx+s*(78+i*14+10*cos(a)),py-92+25*i+8*cos(t*3+i),r*.142,r*.26,s*(a+1.2),white,k*.87)}
 }
 burst(t-1.29,k,0,cy+108,ice,50);dust(t,k,90,192,358,0xfff3c4)
 if(d>.005&&choose>=0){
  const f=feathers[choose],targetY=f.y< -25?92:37
  const X=mix(f.x,x*21,d),Y=mix(f.y,targetY,d),S=mix(f.s,68,d),a=mix(f.rot,-.08*x,d);
  glow(f.x,f.y,41,41,lemon,d);fx(6,f.x,f.y,25,25,t*1.5,lemon,d)
  glow(X,Y,150,148,ice,d*.81)
  frame(X,Y,S*1.12,a);iconAt('cards',X,Y,S*.91,S*.91,a,1,f.id,8,7)
  sparkle(X-S*.83,Y+S*.92,44*d)
 }
}

;
function shore(X,t,x,y,d,k){
 let u=X/390,z=4*(u-x*.44),p=t*4.8
 return 844*(-.61+.764*k+.175*y*k-.023*sin(11*u-p)-.014*sin(21*u+p*.74)-.035*sin(4.7*u+p*.51)-d*.071*exp(-z*z))
}
function tide(t,x,y,d,k){
 if(roadID!==6)return gate(t,x,y,d,k)
 const h=a=>shore(a,t,x,y,d,k)
 const s=42,n=20,levels=[]
 for(let j=0;j<=s;j++){const X=-195+j*390/s;levels.push(h(X))}
 // A refracting mesh displaces the route texture. All the crest details share its upper boundary.
 use(entries[2].screen)
 function corner(i,j){
  const X=i*390/s-195,u=j/n,Y=mix(levels[i],-422,u)
  const a=.58-.29*u
  R=.06*a;G=.60*a;B=.85*a;A=.87
  v(X,Y,i/s+.0083*sin(Y*.041+t*4.35+.77*sin(i*.43)),sat(.5-Y/844+.009*cos(i*.44+t*4+Y*.018)-.029*exp(-33*u)))
 }
 for(let j=0;j<n;j++)for(let i=0;i<s;i++){
  corner(i,j);corner(i+1,j);corner(i,j+1);corner(i+1,j);corner(i+1,j+1);corner(i,j+1)
 }
 for(let j=0;j<s;j++){
  let a=-195+j*390/s,b=a+390/s,y1=levels[j],y2=levels[j+1]
  use('fx');R=.015;G=.579;B=.756;A=.31;v(a,y1,.07,.07);v(b,y2,.07,.07)
  R=.004;G=.052;B=.33;A=.61;v(b,-422,.07,.07);v(a,-422,.07,.07)
  R=.015;G=.579;B=.756;A=.31;v(a,y1,.07,.07)
  R=.004;G=.052;B=.33;A=.61;v(b,-422,.07,.07)
 }
 for(let j=0;j<18;j++){
  const X=-210+26*j,l=h(X),r=(l+415)*.55
  if(r<5)continue
  glow(X-46,l-r*.94,24+20*sin(t+j*5),r*1.38,0x1bedff,.43+.28*sin(j+t*2),-.201)
 }
 use('caustic')
 function surf(i,j){
  const a=i/s,u=j/9
  tint(0x84fcff,k*(.21+.46*u+.18*sin(i*.51+j+t)),true)
  v(a*390-195,mix(levels[i],-422,u),.12+a*.78+.083*sin(t*.7+.47*j),.082+.78*u+.057*sin(i*.26+t))
 }
 for(let i=0;i<s;i++)for(let j=0;j<9;j++){
  surf(i,j);surf(i+1,j);surf(i,j+1);surf(i+1,j);surf(i+1,j+1);surf(i,j+1)
 }
 for(let i=0;i<s;i++){
  let a=-195+390*i/s,b=a+390/s,e=levels[i],f=levels[i+1],ang=atan2(f-e,b-a)
  line(a,e-6,b,f-6,8.2,0x1bd6ff,.73)
  line(a,e+4,b,f+4,2.8,0x2b91ff,1)
  line(a,e,b,f,1.6,white,1,true);line(a,e-9,b,f-9,1.14,0x8deeff,.85,true)
  glow(a,e,24,44,ice,.57,ang)
  if(i%4===0)sparkle(a,e,17,sin(i+t*4)*.47+.52,white)
 }
 for(let j=0;j<21;j++){
  const dir=j%3?1:-1,v=frac(.327*j+t*(.138+.023*(j%4)))
  const X=dir*(-265+v*530),Y=-327+frac(j*.618+.079)*422+19*sin(4*t+j)
  const dive=smooth(11,67,h(X)-Y)
  if(!dive)continue
  const away=d*exp(-((Y-y*415)**2)/20407-((X-191*x)**2)/19544)
  let r=(13+25*rand(4*j+.211))*dive
  iconAt('fish',X-35*dir*away,Y-38*away,r*dir,.65*r,dir*(.15*sin(t*3+j)+.43*away),dive,j%5*5+round(2+2*sin(t*6+j)),5,5)
 }
 for(let j=0;j<58;j++){
  let X=188*(rand(j+12)*2-1)+8*sin(t*4+j),Y=-450+frac(rand(j+.1)+t*(.14+rand(j+.88)*.18))*770
  if(Y>h(X)+3)continue
  let r=3+18*pow(rand(j+3.53),3);fx(11,X,Y,r,r,0,white,.64+.21*sin(t*4+j))
 }
 const X=37*sin(t*2.1)+x*61,Y=h(X),rot=.33*atan2(h(X+47)-h(X-47),94)
 const q=sat((t-.07)*1.85)*smooth(5.19,4.65,t),frameNo=round(7+6.99*max(-1,min(1,.61*sin(t*2.57)+.83*x-.2)))
 glow(X,Y-6,139,29,0x027a9e,.87,rot)
 iconAt('duck',X-7*sin(rot),Y+41*q,153*q,126.75*q,rot,q,frameNo,5,3)
 for(let i=0;i<16;i++){
  const s=frac(i*.618+t*.76),dir=i%2?1:-1,a=X+dir*(64+38*s)
  fx(11,a,Y+34*sin(s*PI)+rot*dir*101,2+4*s,3+6*s,0,white,(1-s)*q)
 }
 burst(t-.95,q,X,Y,ice,24,153)
}
function gate(t,x,y,d,k){
 const p=parks[roadID-1],a=p[4],b=p[5],kind=p[6],id=roadID,loop=p[7]
 const f=pop((t-.29)/1.1)*smooth(5.14,4.06,t),X=x*59*d,Y=-19+128*y*d+11*sin(t*3.27)-154*(1-f)
 const phi=t+.71*x,spin=.1*sin(3*t)+x*.19
 aura(t,k,a,b,X,Y,1.11)
 const front=[]
 function piece(i,tx,ty,s,z,r,A){
  let code=kind
  if(i%3===0)code=({1:19,2:13,3:27,4:5,5:0,7:11,8:2,9:6,10:25,11:13,12:15,13:14,14:22,15:10,16:32,17:30,18:31})[id]??5
  if(z>0)front.push([code,tx,ty,s,s,r,white,A])
  else fx(code,tx,ty,s,s,r,white,A)
 }
 // Each arrival has its own action. The player's drag moves the center of attraction.
 for(let j=0;j<55;j++){
  const F=rand(j*1.6+.4),u=frac(F+t*(.12+.069*rand(j+.63))),ang=TAU*rand(j+.49)+t*.67,s=sin(PI*u)*k
  let tx=0,ty=0,z=0,r=ang,h=7+16*rand(j+9.4)
  if([2,4,5,11,18].includes(id)){
   const e=u*2-1;tx=X*.6+e*345*(F-.5)*2+27*sin(t*2+j);ty=Y+sin(PI*u)*587*rand(j*.33)-211;z=F-.75;r=u*TAU+j
   if(id===5){tx=165*cos(ang);ty=310*sin(ang*.63+t);h*=.84}
   if(id===18){tx=185*(F*2-1);ty=119+149*sin(j)+85*cos(ang);h*=1.23}
  }else if([7,14,15].includes(id)){
   const aa=u*7.74+t*1.31+j*.86
   tx=X*.6+cos(aa)*(75+124*F);ty=439-u*878;z=sin(aa)-.54
   if(id===15)ty=-ty
   r=t+j
  }else if([3,8,10,17].includes(id)){
   tx=166*sin(ang*.47+u*(id===10?2:1.5)+j)+x*33*d;ty=-401+827*u;z=F-.83;r=id===8?.12*sin(3*t+j):phi+j
   if(id===8)glow(tx,ty,h*2.5,h*2.5,amber,s*.8)
   if(id===17){tx*=1.3-u*.85;h*=1.36}
  }else{
   const aa=ang+phi*.55,dist=73+151*F
   tx=X+(dist*cos(aa)-47*sin(aa))*(1+.12*d)
   ty=Y+dist*sin(aa)*.49+77*cos(aa)+sin(j+phi)*166
   z=sin(aa)-.58
  }
  piece(j,tx,ty,h*s,z,r,s)
 }
 const R=152*f
 if(R<=.05)return
 if(id===9||id===12||id===15){
  imageQuad('mirrors',X,Y,f*276,-f*276,-.43*t,white,1,false,0,1,1,0)
 }else if(id===13||id===16||id===1){
  for(let i=0;i<5;i++)fx(6,X,Y,R*1.46,R*(.48+i*.106),.42*t+i*.35,i%2?lemon:ice,.82)
 }else{
  fx(6,X,Y,R,R,t*.38,white,.95);fx(6,X,Y,R*1.08,R*1.08,-.23*t,lemon,.81)
 }
 glow(X,Y,1.37*R,1.37*R,b,.72)
 iconAt('avatar'+id,X,Y,R*1.02,R*1.02,spin,k)
 for(const item of front)fx(...item)
 fx(4,X,Y-123*f,86*f,17*f,0,white,k);star(X,Y-118*f,33*f,-.07,k)
 burst(t-1.23,k,X,Y+113,a,39,208);dust(t,k,55,194,361,lemon)
}

// The arena changes Trophy Road itself. UVs are sampled on one triangular grid,
// replacing the usual page quad. No copy of the live screen is read back.
function surface(t,k,x,y,d){
 const id=roadID,N=28,M=48,c=parks[id-1][4]
 use(entries[2].screen)
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
  const u=i/N,v=j/M,X=390*(u-.5)-59*x*d,Y=844*(.5-v)-128*y*d,r=hypot(X,Y),a=atan2(Y,X)
  let U=u,V=v,shine=0
  const l=sat((442-r)/259),power=k*l,fall=(1-k)*1.42
  if(id===9||id===12){
   // Faceted reflections with the screen as the actual mirror material.
   const sides=id===9?10:6,q=abs(frac((a+.33*t)*sides/TAU)-.5)*TAU/sides
   const phi=q+.55*t,rad=r*.9+19*sin(t+r*.024)
   U=mix(u,.5+cos(phi)*rad/936,power);V=mix(v,.5+sin(phi)*rad/648,power)
   shine=pow(abs(cos(q*sides)),7)*.84*l
  }else if(id===13||id===16){
   const f=(id===13?-1:1)*power*2.35*exp(-r*.0044)*sin(t*.6)
   U=.5+((u-.5)*cos(f)+(v-.5)*sin(f)*1.27)*(1-.26*power)
   V=.5+((v-.5)*cos(f)-(u-.5)*sin(f)*.57)*(1-.26*power)
   shine=pow(.5+.5*cos(11*a+3*t-r*.038),6)*l
  }else if([7,14,15].includes(id)){
   const q=smooth(-38,25,((id===15?1:-1)*Y+387-740*fall+27*cos(a*7+t)))
   U+=q*k*.054*sin(i*.95+j*.48+sin(t*2))
   V+=q*k*.035*sin(i*1.16-j*.84)
   shine=q*(.15+.8*pow(abs(sin(i*2.42+j*.26+sin(t))),7))
  }else if([3,5,11,4].includes(id)){
   const wave=sin(r*.087-6*t+id)
   U+=X/(r+1)*wave*.086*power
   V-=Y/(r+1)*wave*.04*power
   shine=wave*wave*l
  }else{
   const p=u*19+v*5-t*3.37,wind=sin(p+1.9*sin(t*1.9+v*6.4))
   U+=wind*.044*k;V+=k*(.016*cos(1.34*p)+.027*sin(u*6.33+2*t))
   shine=pow(.5+.5*wind,5)*.81
  }
  const f=k*(.21+.77*shine),b=1-.76*k
  R=b+f*(c>>16&255)/440;G=b+f*(c>>8&255)/440;B=b+f*(c&255)/440;A=1
  const n=(j*(N+1)+i)*8
  uvGrid[n]=u*390-195;uvGrid[n+1]=422-v*844;uvGrid[n+2]=sat(U);uvGrid[n+3]=sat(V)
  uvGrid[n+4]=R;uvGrid[n+5]=G;uvGrid[n+6]=B;uvGrid[n+7]=1
  if(i&&j){const L=(N+1)*8
   applyV(n-L-8);applyV(n-L);applyV(n);applyV(n-L-8);applyV(n);applyV(n-8)
  }
 }
}
const uvGrid=new Float32Array(29*49*8)
function applyV(n){for(let j=0;j<8;j++)geometry[ptr++]=uvGrid[n+j]}

// Mirror Manor, Robot Arcade and Frostpeak Fair use rigidly nested reflective frames.
// Composite once at stage resolution. Only the outer transform changes during the reveal.
function prepareMirrors(){
 const save=width,prevEye=projectSide,prevH=high
 width=high=552;projectSide=0
 const tex=gl.createTexture(),fbo=gl.createFramebuffer(),w=width*dpr
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,w,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
 for(const name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,name,gl.LINEAR)
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Mirror surface unavailable')
 gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
 ptr=bn=pure=0;last=null
 for(let i=0;i<4;i++)fx(8,0,0,(1.25-i*.093)*152,(1.25-i*.093)*152,i*.28,i%2?ice:0xe7aeff,.74)
 drawPass()
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fbo)
 textures.set('mirrors',{tex,mem:4*w*w});memory+=4*w*w
 width=save;high=prevH;projectSide=prevEye
}

;
// Both hand views are rendered from one rig. The two displays exclude the 24 unit gap.
function friends(t,x,y,d,k){
 const C=1.78,hold=smooth(.04,.76,t)*smooth(4.72,4.06,t),level=8+54*y+5*sin(3.6*t);
 const wind=smooth(.91,1.31,t)*smooth(1.54,1.31,t),swing=smooth(1.31,C,t)*smooth(3.92,2.7,t)
 const press=max(swing,d*.95),contact=pulse(1.706,1.851,2.23,t)
 const flash=max(d*.76,pulse(1.713,1.967,3.16,t))
 const r=(.99+.06*press)*hold,space=mix(231+32*wind+6*sin(t*6),138,press)-7*contact+32*pulse(1.82,2.06,2.67,t)+201*(1-hold)
 const trail=smooth(1.31,1.64,t)*smooth(2.36,1.71,t)
 const cell=round(sat(.5+.48*sin(3.46*t-1.4)*(1-.96*press)+x*.43*d)*8)
 for(let s of [-1,1]){
  const c=s===-1?0x0953ff:0xed0032,col=s===-1?ice:0xff594b,X=s*285,H=level
  if(!lit)glow(X,H,287*k,326*k,c,k)
  if(!lit)glow(X,H,191*k,190*k,col,.85*k)
  fx(6,X,H,96*k,142*k,s*.08,col,k)
  fx(3,X,H,84*k,133*k,s*.08,white,k*.91,true)
  for(let j=0;j<17;j++){
   const A=j*TAU/17+t*s,tx=X+cos(A)*96*k,ty=H+sin(A)*142*k
   sparkle(tx,ty,j%3?7:15,k,j%3?lemon:white)
  }
  for(let j=0;j<15;j++){
   const dy=(rand(2.11*j)-.5)*188
   const a=.53+.47*sin(t*13+j)
   glow(s*(space+132+94*a),H+dy,73+92*trail,2.5+8*a,col,k*(.5+trail))
  }
 }
 const sep=21*(1-press)*sin(t*2.9)+14*x*d
 const scale=r*(1-contact*.062)
 iconAt('left',-space,level-sep,140*scale,90*r*(1+.087*contact),-.076*(1-press),hold,cell,3,3)
 iconAt('right',space,level+sep,140*scale,90*r*(1+.087*contact),.076*(1-press),hold,cell,3,3)
 if(flash>.00001){
  const f=flash
  glow(0,level,233*f,183*f,0xff7836,.94)
  for(let i=0;i<24;i++){
   const a=TAU*i/24+.074*t,r=75+rand(i)*74;
   fx(7,-sin(a)*r,level+cos(a)*r,13+17*rand(i*51),r*.75,a,i%3?lemon:white,f*.89,true)
  }
  for(let j=0;j<3;j++){
   const a=frac(t*.84+j/3-.5),rad=37+173*a
   fx(3,0,level,rad,rad,0,j===1?ice:lemon,f*(1-a)*1.23,true)
  }
  star(0,level,(95+13*contact+7*sin(5*t))*f,.085*sin(t*6),f)
  sparkle(-18,level+13,46*f,f,white)
 }
 const u=smooth(2.01,3.72,t),q=smooth(1.99,2.44,t)*smooth(4.28,3.71,t)
 if(q>.001)for(let s of [-1,1]){
  const xp=s*mix(173,-207,u),yp=level+s*(96+108*sin(PI*u)),c=s===-1?ice:0xff798f
  for(let z=1;z<15;z++){let a=sat(u-z*.015);glow(s*mix(173,-207,a),level+s*(96+108*sin(PI*a)),16,17,c,q*(1-z/15))}
  glow(xp,yp,64,64,c,q);frame(xp,yp,35*q,0,q)
  iconAt(s===-1?'a':'b',xp,yp,27*q,27*q,0,q)
  sparkle(xp-24,yp+19,17*q)
 }
 burst(t-C,k,0,level,lemon,71,307);dust(t,k,72,394,262,white)
 fx(0,0,0,12,422,0,0x050a24)
}

;
// Voronoi glass is cut at the three stage positions. The face keeps screen coordinates.
// A gold bevel and back are revealed when each piece folds towards the cup.
const pieces=[];
function prepareGlass(){
 const seeds=[];
 for(let j=0;j<11;j++)for(let i=0;i<5;i++){
  const q=j*5+i;
  seeds.push([(i+.12+rand(2*q)*.76)*78-195,(j+.12+rand(2*q+1)*.76)*844/11-422]);
 }
 for(let k=0;k<7;k++)seeds.push([42*cos(k*.898),42*sin(k*.898)])
 for(const [i,[x,y]] of seeds.entries()){
  let p=[[-195,-422],[195,-422],[195,422],[-195,422]];
  for(const [u,v] of seeds){
   if(x===u&&v===y)continue;
   const dot=([a,b])=>(a-(x+u)*.5)*(u-x)+(b-(y+v)*.5)*(v-y);
   const q=[];
   for(let j=0;j<p.length;j++){
    const a=p[j],b=p[(j+1)%p.length],r=dot(a),s=dot(b);
    if(r<=0)q.push(a);
    if((r>0)!==(s>0))q.push([mix(a[0],b[0],r/(r-s)),mix(a[1],b[1],r/(r-s))])
   }p=q
  }
  pieces.push({x,y,p})
 }
}
function glass(t){
 if(!pieces.length)prepareGlass()
 use('board')
 for(let i=0;i<pieces.length;i++){
  let {x,y,p}=pieces[i]
  const f=max(0,t-.27-.27*hypot(x,y)/470),a=smooth(0,.64,f),turn=smooth(.3,1.51,f)
  if(turn>.994)continue
  const ax=a*(rand(i*9.44)-.5)*5.2,ay=a*(rand(i*17.8)-.5)*4,spin=turn*2.74
  let s=1-turn,b=1+.42*a,yp=(y*b*cos(spin)+x*b*sin(spin))*s-84*turn,xp=(x*b*cos(spin)-y*b*sin(spin))*s
  function point(u,h){
   const xx=u-x,yy=h-y,g=xx*cos(ay)+yy*sin(ax)*sin(ay),j=yy*cos(ax)
   const z=yy*sin(ax)*cos(ay)-xx*sin(ay)+a*(rand(i+14)*194-81)-turn*103
   const m=s/(1-z/800),c=cos(spin+ax*.2),d=sin(spin+ax*.2)
   return [xp+m*(g*c-j*d),yp+m*(g*d+j*c),(u+195)/390,(422-h)/844]
  }
  const mid=point(x,y),pts=p.map(q=>point(...q))
  for(let j=0;j<pts.length;j++){
   tint(cos(ax)*cos(ay)>.08?white:0xffb445,1);v(...mid);v(...pts[j]);v(...pts[(j+1)%pts.length])
  }
  pieces[i].edge=pts;pieces[i].fade=s*a
 }
 for(const p of pieces)if(p.fade>.03)for(let j=0;j<p.edge.length;j++){
  const a=p.edge[j],b=p.edge[(j+1)%p.edge.length]
  line(a[0],a[1],b[0],b[1],1.44,lemon,p.fade,true)
 }
}
const cupFrame=(u)=>round(sat(u)*48)
const desiredTurn=(t,x=0,d=0)=>cupFrame(mix(.5+.5*sin((t-2.85)*1.65),.5+x*.5,d))
let wantedFrame=24,pageTurn=-1,redrawTurn=null,turnReady=0;
function rangeAt(n,drift=0){
 const set=[]
 for(let i=max(0,n-4+drift);i<=min(48,n+4+drift);i++)set.push('turn'+i)
 return set
}
function turnView(n){
 if(dpr<=1){turnReady=n;return 'lod'+n}
 if(n!==wantedFrame) {
  const t=++pageTurn
  const dir=Math.sign(n-wantedFrame);wantedFrame=n;
  const bucket=rangeAt(n,2*dir)
  for(const k of [...desired])if(k.startsWith('turn')&&!bucket.includes(k)){desired.delete(k);if(k!=='turn'+turnReady)evict(k)}
  for(const key of bucket)desired.add(key)
  const missing=!textures.has('turn'+n)
  const order=bucket.slice().sort((a,b)=>abs(+a.slice(4)-n)-abs(+b.slice(4)-n))
  for(const key of order)if(!textures.has(key)){
    loadTexture(key).then(()=>{if(missing&&key==='turn'+n&&wantedFrame===n&&t===pageTurn&&textures.has(key))redrawTurn?.()}).catch(err=>console.warn(err.message))
  }
 }
 if(textures.has('turn'+n))turnReady=n
 else {
  let best=99
  for(let j=0;j<=48;j++)if(textures.has('turn'+j)&&abs(j-n)<best){best=abs(j-n);turnReady=j}
 }
 for(const [key] of textures)if(key.startsWith('turn')&&!desired.has(key)&&key!=='turn'+turnReady)evict(key)
 return 'turn'+turnReady
}
function forge(t,x,y,d,k){
 const birth=pop((t-.68)/1.02)*smooth(5.16,4.20,t)
 const phi=smooth(1.26,2.53,t),size=.985*birth
 if(t>=.27&&t<2.13)glass(t)
 if(t<1.4)glow(0,0,308,311,lemon,pulse(.2,.51,1.06,t)*.66)
 if(birth<=.002)return
 aura(t,k,0xd55008,0xe11455,0,-6)
 // Alternating long and short rays sit behind the rotating trophy.
 imageQuad('sun',0,0,322*size,322*size,.179*t,white,k,true)
 const turn=mix(.5+.5*sin((t-2.85)*1.65),.5+x*.5,d),frameNo=cupFrame(turn)
 const h=-26+13*phi+5.3*cos(t*3)+y*d*18,rot=.049*sin(t*3.2)+.21*(1-birth)+.08*d*y
 const r=174*size
 iconAt(CupCache.texture(frameNo),0,h,r,r,rot,1)
 for(let j=0;j<3;j++){let a=pulse(1.64+j*.79,1.99+j*.79,2.47+j*.79,t);sparkle([-77,74,-105][j]*size,h+[126,115,84][j]*size,44*a,a)}
 if(phi>0)for(let j=0;j<18;j++){
  const a=j*2.4+t*.82,dist=(181+rand(j*4+.5)*148)*(1-.04*d)
  const q=frac(j*.65+.31*t),sz=sin(q*PI)*12*phi*birth
  let X=.86*dist*cos(a),Y=dist*sin(a)
  if(abs(X)<154&&abs(Y)<172)continue
  fx(13,X,Y,sz*(.12+.88*abs(sin(5*t+j))),sz,a*.4)
 }
 dust(t,birth,64,191,340,lemon);burst(t-1.24,k,0,117,lemon,43,248)
}

;
const parks=[
 ['Starter Park',0,'Ribbon Run','Opening Parade',0xfe455a,0xffbf1d,31,0],
 ['Snack Street',300,'Popcorn Cart','Popcorn Planet',0xff7522,0xffce4d,18,1],
 ['Sugar Rush Square',600,'Bonbon Bow','Candy Comets',0xff3791,0x25afff,23,2],
 ['Ride Queue Junction',1000,'Switchback','Golden Junction',0xf44323,0xffaa19,13,3],
 ['Bumper Boulevard',1300,'Loop Express','Pinball Sky',0xb42bfa,0xff9b13,5,0],
 ['Splash Lagoon',1600,'Surf Circuit','High Water',0x028ffa,0x07fff8,29,4],
 ['Frostpop Pier',2000,'Aurora Slide','Polar Drift',0x0dccff,0xf273d8,22,5],
 ['Lantern Hollow',2300,'Lantern Lift','Wishing Lights',0xff8421,0xff3486,23,2],
 ['Mirror Manor',2600,'Looking Glass','Prism Waltz',0x7647ff,0x22efff,14,1],
 ['Jungle Parade',3000,'Vine Swing','Canopy Call',0x12bc65,0xeeff55,15,5],
 ['Mascot Workshop',3400,'Windup Wing','Spark Factory',0xff5633,0x22baff,26,3],
 ['Robot Arcade',3800,'Neon Circuit','Power Surge',0x1a55ff,0xf934ff,34,4],
 ['Galaxy Garage',4200,'Orbital Express','Starlight Slingshot',0x8e27ff,0x10aeff,5,2],
 ['Snow Carnival',4600,'Snow Globe','Blizzard Ballet',0x119bff,0xf849ba,10,0],
 ['Frostpeak Fair',5000,'Glacier Race','Crystal Ascent',0x115dff,0x45fff5,14,3],
 ['Kraken Harbor',5500,'Riptide Run','Kraken’s Eye',0x0535bc,0x06c8bf,29,1],
 ['Crownfire Coliseum',6000,'Phoenix Flight','Crownfire',0xff3015,0xffc821,35,4],
 ['Finale Fair',6500,'Grand Orbit','Last Firework',0xff2a9c,0xffb51b,28,5]
]
let rideID=5,roadID=6
const entryArena=i=>i===1?rideID:i===2?roadID:0
const entries=[
 {name:'Royal Flush',screen:'collection',span:5.8,peak:3.08,build:royal,amount:t=>smooth(0,.69,t)*smooth(5.8,5.05,t),textures:['cards','prince','back']},
 {name:'Loop Express',get screen(){return 'home'+rideID},span:6.4,peak:3.1,build:express,amount:t=>smooth(0,.7,t)*smooth(6.4,5.84,t),get textures(){return rideID===5?['rail']:['cabs','faces']}},
 {name:'High Water',get screen(){return 'trophyroad'+roadID},span:5.25,peak:2.6,build:tide,amount:t=>smooth(.02,1.43,t)*smooth(5.25,4.05,t),get textures(){return roadID===6?['duck','fish','caustic']:['avatar'+roadID]}},
 {name:'Double Tap',screen:'rivals',span:4.75,peak:2.09,build:friends,amount:t=>smooth(0,.94,t)*smooth(4.75,4.05,t),textures:['a','b','other','left','right']},
 {name:'Victory Forge',screen:'board',span:5.2,peak:2.86,build:forge,amount:t=>smooth(.06,.42,t)*smooth(5.2,4.35,t),textures:['result','sun']}
]
function aura(t,k,c,b,x=0,y=0,w=1){
 if(!lit)glow(x,y,257*w,353,c,.79*k)
 if(w>0){imageQuad('rays',x,y,307*w,307,t*.11,c,k,true);if(!lit)glow(x,y,196*w,232,b,k*.51)}
}
function dust(t,k,n=58,w=192,h=329,c=lemon,x0=0,y0=0){
 for(let i=0;i<n;i++){
  let a=rand(i*2.3),x=x0+w*(rand(i*5+.77)*2-1)+6*sin(i*4+t*2.15),p=frac(rand(i*1.71)+t*(.05+a*.066)),y=y0+(p*2-1)*h
  let b=sin(PI*p)*(.55+.45*sin(i+t*3.4))*k
  if(i%4)fx(1,x,y,4+5*a,4+5*a,0,i%3?c:white,b,true)
  else sparkle(x,y,7+20*a,b,i%3?c:white,.1*sin(t+i))
 }
}
function burst(t,k,x,y,c,n=42,d=220){
 if(t<=0||t>1.6)return
 for(let j=0;j<n;j++){
  const q=sat(t*(.68+rand(j*.43)*.5)),a=j*2.4,dist=(.3+.7*rand(j+.7))*d*out(q),f=sin(PI*q)*k;
  if(f<.015)continue
  let X=x+dist*cos(a),Y=y+dist*sin(a)-140*q*q
  if(j%3===0)sparkle(X,Y,20*f,f,j%2?c:white,a+t)
  else fx(j%5?0:5,X,Y,(.21+.94*abs(cos(a+7*t)))*3*f,6*f,t*6+a,j%2?c:white,f,true)
 }
}
function face(id,x,y,r,spin=0,a=1){imageQuad('faces',x,y,r,r,spin,white,a,false,id-1,6,3)}
function star(x,y,r,rot=0,a=1){glow(x,y,r*2.3,r*2.3,amber,a*.8);fx(5,x,y,r,r,rot,white,a)}
function frame(x,y,r,rot=0,a=1){fx(8,x,y,r,r,rot,white,a)}
function wave(t,i){return cos(i*2.77+t*2)}
function iconAt(name,x,y,w,h,t,alpha=1,id=0,n=1,m=1){imageQuad(name,x,y,w,h,t,white,alpha,false,id,n,m)}
