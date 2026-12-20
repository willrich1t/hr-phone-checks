'use strict';
// Single WebGL 2 page stage, with ordered, premultiplied textured triangles.
const {PI,cos,sin,sqrt,hypot,abs,exp,atan2,floor,ceil,max,min,pow,round}=Math,TAU=PI*2;
const sat=x=>min(1,max(0,x)),mix=(a,b,u)=>a+(b-a)*u,frac=x=>x-floor(x);
function seeded(i){return frac(sin(i*354.75+51.232)*3415.5788)}
// Integer random seeds repeat across frames. Keep the original 64-bit values.
const randomValues=Float64Array.from({length:2048},(_,i)=>seeded(i))
function rand(i){return Number.isInteger(i)&&i>=0&&i<2048?randomValues[i]:seeded(i)}
function smooth(a,b,x){let t=sat((x-a)/(b-a));return t*t*(3-2*t)}
const pulse=(a,b,c,t)=>smooth(a,b,t)*smooth(c,b,t),out=x=>1-(1-sat(x))**3;
const pop=q=>1+2.42*(sat(q)-1)**3+1.42*(sat(q)-1)**2;
const white=0xffffff,lemon=0xffed94,gold=0xffb71d,amber=0xff7321,ice=0x6cffff,blue=0x1b89ff,pink=0xff4584,navy=0x090c38;
let gl,renderer,stage,program,scaleLoc,vao,buf,width=390,high=844,dpr=2;
const textures=new Map(),incoming=new Map();
let textureGeneration=0,desired=new Set(),memory=0;
async function loadTexture(name){
 if(textures.has(name))return;
 if(incoming.has(name))return incoming.get(name)
 const pending=(async()=>{
  const im=new Image();im.src=MEDIA[name];
  await im.decode()
  if(!desired.has(name))return
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
  const mip=/^(fx|disco|fan|marks|sky|invites|dragon)/.test(name)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_NEAREST:gl.LINEAR)
  if(mip)gl.generateMipmap(gl.TEXTURE_2D)
  const mem=im.naturalHeight*im.naturalWidth*4*(mip?4/3:1)
  textures.set(name,{tex,mem,w:im.naturalWidth,h:im.naturalHeight});memory+=mem
  im.src=''
 })()
 incoming.set(name,pending)
 try{await pending}finally{incoming.delete(name)}
}
function evict(k){
 const v=textures.get(k)
 if(!v)return
 if(v.fb){gl.deleteFramebuffer(v.fb);lakeRT=null}
 memory-=v.mem;gl.deleteTexture(v.tex);textures.delete(k)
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
 gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,stencil:false,preserveDrawingBuffer:false})
 if(!gl)throw Error('WebGL 2 required')
 const P=HypeRivalsPixi
 P.Ticker.system.autoStart=false;P.Ticker.system.stop()
 dpr=scale;renderer=new P.WebGLRenderer()
 await renderer.init({context:gl,canvas,width,height:high,resolution:dpr,clearBeforeRender:false,antialias:true,backgroundAlpha:1,manageImports:false,skipExtensionImports:true,gcActive:false,preferWebGLVersion:2,hello:false})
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
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib)
 gl.bindVertexArray(null);stage=new P.RenderContainer({render:drawPass})
}
// Index shared corners within each quad. All colors and UVs remain Float32.
const geometry=new Float32Array(65534*8),order=new Uint16Array(15800*6),batches=[]
let nextIndex=0
let ptr=0,bn=0,last=null,pure=0
function use(name){
 if(last!==name||pure){last=name;let run=batches[bn]??(batches[bn]={});run.key=name;run.at=nextIndex;run.opaque=!!pure;bn++;pure=0}
}
const depthOnly=[0x1801] // DEPTH on the default framebuffer
let withDepth=false
function drawPass(){
 gl.disable(gl.CULL_FACE);gl.disable(gl.STENCIL_TEST);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.DEPTH_TEST)
 if(withDepth){
  gl.depthMask(true);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT)
 }
 gl.viewport(0,0,width*dpr,high*dpr);gl.useProgram(program)
 gl.uniform2f(scaleLoc,2/width,2/high);gl.activeTexture(gl.TEXTURE0)
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.STREAM_DRAW,0,ptr)
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,order,gl.STREAM_DRAW,0,nextIndex)
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 let blend
 for(let n=0;n<bn;n++){
  const run=batches[n],end=n<bn-1?batches[n+1].at:nextIndex
  if(run.key===null) {
    run.fn();
    gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.useProgram(program);gl.bindVertexArray(vao)
    gl.activeTexture(gl.TEXTURE0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);blend=undefined
    continue
  }
  if(blend!==!run.opaque){blend=!run.opaque;if(blend)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}
  gl.bindTexture(gl.TEXTURE_2D,textures.get(run.key).tex)
  gl.drawElements(gl.TRIANGLES,end-run.at,gl.UNSIGNED_SHORT,run.at*2)
 }
 if(withDepth)gl.invalidateFramebuffer(gl.FRAMEBUFFER,depthOnly)
 gl.bindVertexArray(null);gl.enable(gl.BLEND);gl.useProgram(null)
}
let R,G,B,A
function tint(c=white,a=1,add=false){a=sat(a);R=a*(c>>16&255)/255;G=a*(c>>8&255)/255;B=a*(c&255)/255;A=add?0:a}
function v(x,y,u,w){
 order[nextIndex++]=ptr/8
 const p=geometry;p[ptr++]=x;p[ptr++]=y;p[ptr++]=u;p[ptr++]=w;p[ptr++]=R;p[ptr++]=G;p[ptr++]=B;p[ptr++]=A
}
function imageQuad(name,x,y,w,h,rot=0,col=white,opacity=1,add=false,id=0,n=1,m=1,pad=.0015){
 if(opacity<.002||abs(w)<.018||abs(h)<.018)return
 // A conservative bound contains the whole rotated quad, including its AA edge.
 if(abs(x)>196+abs(w)+abs(h)||abs(y)>423+abs(w)+abs(h))return
 use(name);tint(col,opacity,add)
 let u=(id%n+pad)/n,f=(floor(id/n)+pad)/m,U=u+(1-2*pad)/n,F=f+(1-2*pad)/m
 const s=rot===0?0:sin(rot),c=rot===0?1:cos(rot),a=c*w,b=s*w,l=-s*h,r=c*h;
 const p=ptr
 v(x-a+l,y-b+r,u,f);v(x-a-l,y-b-r,u,F);v(x+a-l,y+b-r,U,F);
 order[nextIndex++]=p/8;order[nextIndex++]=p/8+2
 v(x+a+l,y+b+r,U,f)
}
const fx=(id,x,y,w,h=w,r=0,c=white,a=1,add=false)=>imageQuad('fx',x,y,w,h,r,c,a,add,id,6,6,id===0?.37:.006)
const glow=(x,y,w,h,c,a=.79,r=0)=>fx(1,x,y,w,h,r,c,a,true)
const sparkle=(x,y,r,a=1,c=lemon,rot=0)=>fx(2,x,y,r,r,rot,c,a,true)
function line(x,y,a,b,w,c=white,o=1,light=false){fx(0,(x+a)*.5,(y+b)*.5,.5*hypot(x-a,y-b)+.29,w,atan2(b-y,a-x),c,o,light)}
const programs=new Map()
function pass(fn){batches[bn++]={key:null,at:nextIndex,fn};last=null}
function pipeline(id,vert,frag){
 if(programs.has(id))return programs.get(id)
 const p=gl.createProgram()
 for(const [type,txt]of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+txt);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(id+' '+gl.getShaderInfoLog(sh))
  gl.attachShader(p,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(id+' '+gl.getProgramInfoLog(p))
 const loc={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;loc[n]=gl.getUniformLocation(p,n)}
 const obj={p,loc,va:gl.createVertexArray()};programs.set(id,obj);return obj
}
function bind(P,names){
 gl.useProgram(P.p);gl.bindVertexArray(P.va);gl.enable(gl.BLEND)
 for(let i=0;i<names.length;i++){
  gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures.get(names[i]).tex)
  gl.uniform1i(P.loc['tex'+i]??null,i)
 }
}
const std=`
uniform sampler2D tex0,tex1,tex2,tex3;
uniform vec4 U,V,W;
#define PI 3.14159265
#define TAU 6.28318531
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){vec3 p3=fract(p.xyx * vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec3 rainbow(float x){return .56+.44*cos(6.2831853*(vec3(0.,.685,.34)+x));}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float ridge(float x,float w){return 1.-smoothstep(.0,w,abs(x));}
float sq(float x){return x*x;}
float inD(float d,float r){return 1.-smoothstep(r-.4,r+.4,d);}
`
function screenPass(id,shader,names,u,v=[0,0,0,0],rect=[0,0,195,422],w=[0,0,0,0]){
 pass(()=>{
  const P=pipeline(id,`uniform vec4 rect;out vec2 p;
  void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;p=rect.xy+q*rect.zw;gl_Position=vec4(p/vec2(195.,422.),0.,1.);}`,
  'in vec2 p;out vec4 C;\n'+std+shader)
  bind(P,names);gl.uniform4fv(P.loc.rect,rect)
  for(const [k,a] of [['U',u],['V',v],['W',w]])if(P.loc[k])gl.uniform4fv(P.loc[k],a)
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 })
}
function rectImg(key,x,y,w,h,u,f,U,F,c=white,a=1,add=false){
 use(key);tint(c,a,add)
 v(x-w,y+h,u,f);v(x-w,y-h,u,F);v(x+w,y-h,U,F)
 v(x-w,y+h,u,f);v(x+w,y-h,U,F);v(x+w,y+h,U,f)
}
// Source pages at 1.75× have their own row breaks and two-pixel gutters.
function clipUV(tex,seq){
 let x=2,y=2,m=0
 const f=tex.w/2048,uv=[]
 for(let [l,t,w,h,ox,oy,same] of seq){
  if(same!=null){uv.push(uv[same]);continue}
  if(f===1){x=l;y=t}
  let W=round(w*f),H=round(h*f)
  if(x+W+2>tex.w){x=2;y+=m+4;m=0}
  if(y+H>tex.h)throw Error('Incorrect atlas')
  uv.push([(x+.36)/tex.w,(y+.36)/tex.h,(x+W-.36)/tex.w,(y+H-.36)/tex.h])
  x+=W+4;m=max(m,H)
 }
 return uv
}
function perform(key,f,x,y,s,a=1,c=white,add=false){
 const seq=acts[key],at=(floor(f)%seq.length+seq.length)%seq.length,frame=seq[at]
 const [l,t,w,h,ox,oy]=frame,tex=textures.get(key),uv=tex.uv??(tex.uv=clipUV(tex,seq))
 rectImg(key,x+s*(ox+w*.5),y-s*(oy+h*.5),w*.5*s,h*.5*s,...uv[at],c,a,add)
}
function quad(name,vs,c=white,a=1,add=false){
 use(name);tint(c,a,add)
 for(let z of [0,1,2,0,2,3])v(...vs[z])
}
function tri(a,b,c,col,op=1,add=false){
 use('fx');tint(col,op,add)
 v(a[0],a[1],.08,.08);v(b[0],b[1],.08,.08);v(c[0],c[1],.08,.08)
}
function poly(a,b,c,d,col,op=1,add=false){tri(a,b,c,col,op,add);tri(a,c,d,col,op,add)}
const rgb=(r,g,b)=>(round(255*sat(r))<<16)+(round(255*sat(g))<<8)+round(255*sat(b))
function blend(a,b,x){const i=sat(x);return rgb(mix(a>>16,b>>16,i)/255,mix(a>>8&255,b>>8&255,i)/255,mix(a&255,b&255,i)/255)}
const shade=(c,k)=>rgb((c>>16)*k/255,(c>>8&255)*k/255,(c&255)*k/255)
function bg(name,c=white,a=1){if(a>=1)pure=1;imageQuad(name,0,0,195,422,0,c,a,false,0,1,1,0)}
function fill(col,a=1){fx(0,0,0,203,430,0,col,a)}
function halo(x,y,w,h,c,a=1,r=0){glow(x,y,w,h,c,a,r);glow(x,y,w*.28,h*.28,c,a,r)}
function flash(x,y,w,c=white,a=1){
 glow(x,y,w*1.9,w*1.9,c,a*.7);glow(x,y,w*2.1,w*.12,c,a)
 sparkle(x,y,w,a,c,.08);sparkle(x,y,w*.46,a,white)
}
function beam(x,y,a,b,r,c,k){
 let A=atan2(b-y,a-x),u=sin(A)*r,vv=cos(A)*r
 use('fx')
 tint(c,k,true);v(x,y,.08,.08)
 tint(c,0,true);v(a-u,b+vv,.08,.08);v(a+u,b-vv,.08,.08)
 glow((x+a)/2,(y+b)/2,hypot(a-x,b-y)*.59,r*.62,c,k*.67,A)
}
function ring(x,y,w,h,c,a,l=1,st=0,en=TAU,n=80,add=true,rot=0){
 const co=cos(rot),s=sin(rot)
 let A,B
 for(let i=0;i<=n;i++){
  const u=mix(st,en,i/n),X=cos(u)*w,Y=sin(u)*h
  const xx=x+X*co-Y*s,yy=y+X*s+Y*co
  if(i)line(A,B,xx,yy,l,c,a,add)
  A=xx;B=yy
 }
}
function spray(x,y,t,k,c=lemon,n=72){
 for(let i=0;i<n;i++){
  let q=frac(rand(i*.57)+t*(.09+.2*rand(i+31))),X=x+400*(rand(i*8.1)-.5)+10*sin(q*4+i),Y=y-320+q*656
  let a=k*sin(PI*q)*(.68+.32*sin(t*4+i))
  if(i%7)glow(X,Y,2+rand(i+4)*6,3+rand(i+4)*6,i%3?c:white,a)
  else sparkle(X,Y,13+11*rand(i),a,i%3?c:white,t*.35)
 }
}
function sceneFrame(i,t,x=0,y=0,hold=0,delta=0){
 nextIndex=ptr=bn=pure=0;last=null
 const e=studies[i],k=smooth(.12,.81,t)*smooth(e.end,e.end-.7,t)
 if(k===0)bg(i===3&&t>3?'inbox':e.screen)
 else e.draw(t,x,y,hold,delta,k)
 if(ptr>geometry.length||nextIndex>order.length)throw Error('Geometry overrun')
 withDepth=k>0&&(i===0||i===3)
 renderer.render({container:stage,clear:false})
 withDepth=false
 return {batches:bn,spriteTris:nextIndex/3,textureMiB:round(memory/104857.6)/10}
}
// Build one native-size layer per scene. Only the fully settled backdrop
// is reusable. Fades and all moving geometry still run at the display cadence.
function setupLayer(i){
 const painter=staticLayers[i]
 if(!painter)return
 const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
 const tex=gl.createTexture()
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h)
 for(const f of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,f,gl.NEAREST)
 const fb=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 try{
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Background framebuffer')
  nextIndex=ptr=bn=pure=0;last=null
  painter(1)
  drawPass()
 }finally{
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb)
 }
 textures.set('backdrop',{tex,w,h,mem:4*w*h});memory+=4*w*h
}
function layer(i,k){
 if(k!==1||!textures.has('backdrop'))return staticLayers[i](k)
 pure=1
 imageQuad('backdrop',0,0,195,-422,0,white,1,false,0,1,1,0)
}
function discardProgram(key){
 const p=programs.get(key)
 if(!p)return
 if(p.seats)gl.deleteBuffer(p.seats)
 gl.deleteVertexArray(p.va);gl.deleteProgram(p.p);programs.delete(key)
}
async function prepare(i){
 const ver=++textureGeneration,e=studies[i]
 desired=new Set([e.screen,'fx','rays',...e.maps])
 for(const key of textures.keys())if(!desired.has(key))evict(key)
 await Promise.all(Array.from(desired).map(loadTexture))
 if(ver!==textureGeneration)return false
 // Retire a previous study's extra GPU objects when switching on small devices.
 if(i!==0&&fairCache){
  gl.deleteBuffer(fairCache.vb);gl.deleteBuffer(fairCache.ib);fairCache=null
  discardProgram('fair')
 }
 if(i!==3&&paperBuffer){gl.deleteBuffer(paperBuffer);paperBuffer=null;discardProgram('paper')}
 if(i!==4&&programs.has('crowd'))discardProgram('crowd')
 setupLayer(i)
 return true
}

const acts={"hop": [[2, 2, 78, 152, -32.7, -150.2], [84, 2, 79, 152, -33.1, -150.2], [167, 2, 90, 152, -32.7, -150.2], [261, 2, 85, 152, -37.1, -148.6], [350, 2, 108, 155, -42.6, -152.2], [462, 2, 112, 153, -45.8, -160.6], [578, 2, 118, 153, -51.4, -170.5], [700, 2, 121, 154, -53.8, -192.8], [825, 2, 121, 161, -52.6, -204], [950, 2, 120, 163, -51.8, -206.4], [1074, 2, 119, 163, -51.4, -204.8], [1197, 2, 120, 162, -51.8, -202.4], [1321, 2, 121, 163, -53, -202.8], [1446, 2, 105, 153, -53.4, -205.2], [1555, 2, 103, 147, -51.8, -203.2], [1662, 2, 92, 168, -45.8, -184.1], [1758, 2, 91, 165, -45, -165.7], [1853, 2, 90, 161, -44.2, -159], [1947, 2, 96, 142, -50.6, -141], [2, 174, 92, 142, -46.2, -140.6], [98, 174, 95, 148, -49.4, -146.6], [197, 174, 90, 153, -44.2, -151], [291, 174, 96, 153, -50.6, -151], [391, 174, 98, 153, -51.4, -151], [493, 174, 98, 153, -51, -151.4], [595, 174, 98, 153, -51.4, -151.4], [697, 174, 90, 153, -44.6, -151], [791, 174, 80, 152, -34.7, -150.2], [875, 174, 79, 152, -33.1, -150.2], [2, 2, 78, 152, -32.7, -150.2, 0]], "dance": [[2, 2, 89, 151, -44.2, -149.8], [95, 2, 89, 151, -44.2, -150.2], [188, 2, 90, 152, -45, -150.6], [282, 2, 103, 146, -51.5, -145], [389, 2, 131, 134, -66.2, -132.9], [524, 2, 154, 125, -78.4, -123.8], [682, 2, 155, 123, -78.8, -121.6], [841, 2, 155, 123, -78.4, -121.6], [1000, 2, 149, 119, -76.2, -117.7], [1153, 2, 135, 123, -69.7, -121.6], [1292, 2, 76, 166, -46.3, -174.9], [1372, 2, 77, 168, -45, -217.3], [1453, 2, 86, 165, -50.2, -232.9], [1543, 2, 72, 160, -39.8, -264.5], [1619, 2, 83, 158, -44.2, -267.5], [1706, 2, 73, 157, -35.1, -275.8], [1783, 2, 82, 154, -44.6, -278.8], [1869, 2, 71, 156, -38.1, -279.2], [1944, 2, 70, 156, -39.8, -279.2], [2, 174, 94, 152, -48.1, -271.4], [100, 174, 118, 166, -60.2, -258.4], [222, 174, 134, 184, -66.2, -220.8], [360, 174, 134, 150, -66.2, -148.5], [498, 174, 148, 121, -74.5, -120.3], [650, 174, 141, 116, -71.4, -115.2], [795, 174, 100, 127, -49.8, -125.5], [899, 174, 97, 134, -48.1, -132.9], [1000, 174, 96, 144, -47.6, -142.4], [1100, 174, 96, 142, -47.2, -141.1], [1200, 174, 96, 139, -47.6, -137.7], [1300, 174, 101, 135, -54.5, -134.2], [1405, 174, 105, 141, -59.7, -139.8], [1514, 174, 110, 155, -59.3, -154.1], [1628, 174, 112, 152, -57.1, -150.6], [1744, 174, 112, 152, -58, -150.6], [1860, 174, 112, 152, -58, -150.6], [2, 362, 112, 152, -58, -150.6], [118, 362, 110, 150, -58.4, -148.5], [232, 362, 119, 148, -70.1, -146.8], [355, 362, 98, 150, -52.8, -148.9], [457, 362, 88, 151, -43.7, -149.8], [2, 2, 89, 151, -44.2, -149.8, 0]], "wings": [[2, 2, 155, 152, -76.9, -151.2], [161, 2, 155, 152, -76.9, -151.2], [320, 2, 173, 150, -86, -148.3], [497, 2, 218, 139, -110.1, -138], [719, 2, 212, 151, -107.6, -149.6], [935, 2, 258, 163, -128.4, -162], [1197, 2, 145, 190, -72.3, -204.4], [1346, 2, 165, 200, -82.3, -212.7], [1515, 2, 236, 181, -117.6, -209.8], [1755, 2, 234, 177, -118.4, -194], [2, 206, 187, 188, -96.8, -187], [193, 206, 199, 134, -100.6, -132.5], [396, 206, 157, 137, -72.3, -135.9], [557, 206, 163, 132, -70.6, -130.9], [724, 206, 164, 133, -77.7, -131.3], [892, 206, 160, 133, -77.3, -131.3], [1056, 206, 160, 131, -77.7, -129.6], [1220, 206, 157, 137, -77.7, -135.5], [1381, 206, 150, 154, -71.1, -152.9], [1535, 206, 165, 152, -81.9, -151.2], [1704, 206, 162, 152, -80.6, -151.2], [1870, 206, 157, 152, -77.7, -151.2], [2, 398, 155, 152, -77.3, -151.2], [2, 2, 155, 152, -76.9, -151.2, 0]]}

const studies=[
 ['Little Orbit','profile',['cosmos','hop'],7.4,2.8,(...p)=>planet(...p)],
 ['Glassbreaker','dragon',['wings','crown'],5.8,3.36,(...p)=>dragon(...p)],
 ['Needle Drop','settings',['disco','dance','arcade'],8.4,3.46,(...p)=>vinyl(...p)],
 ['Paper Flight','invites',['sky','inbox'],6.8,2.84,(...p)=>flight(...p)],
 ['Home Crowd','house',['fan1','fan2','marks','lake'],7.2,2.58,(...p)=>crowd(...p)],
 ['Skywriter','tournament',['lake'],6.3,3.42,(...p)=>fire(...p)]
].map(([title,screen,maps,end,peak,draw],id)=>({title,screen,maps,end,peak,draw,id}))

const staticLayers=[
k=>{
 bg('profile',blend(white,0x172855,k))
 imageQuad('cosmos',0,8,509,326,0,0x907bd0,.67*k)
 glow(35,42,282,347,0x3430eb,.72*k);glow(-105,43,172,251,0x06aefd,.5*k)
},
k=>{
 fill(0x1b0527)
 imageQuad('crown',0,18,564,356,0,0xffbfae)
 glow(0,30,280,440,0xf20a1a,.68)
},
k=>{
 bg('settings',blend(white,0x282046,k))
 imageQuad('arcade',0,64,456,285,0,0xdebaff,.78*k)
 glow(0,55,254,275,0x5514f7,.79*k)
 glow(-126,117,171,338,0x0454f9,.7*k);glow(97,80,151,264,0xf60486,.61*k)
},
null,
k=>{
 bg('house',blend(white,0x151436,k))
 imageQuad('lake',0,213,317,199,0,0xd6cbff,.86*k)
 glow(0,72,257,341,0x1445e6,k*.72)
},
k=>{
 fill(0x050d36)
 // Keep the midway lights on the horizon, leaving clean night sky to write in.
 rectImg('lake',0,-88,224,140,0,0,1,1)
 use('fx')
 function band(x,y,a){tint(0x050d36,a);v(x,y,.08,.08)}
 band(-196,56,1);band(-196,-67,0);band(196,-67,0)
 band(-196,56,1);band(196,-67,0);band(196,56,1)
 glow(0,83,331,184,0x4713ad,.68)
 glow(-145,173,237,232,0x065ace,.44)
 glow(141,162,243,266,0xb10578,.42)
}
]

// A mechanical fair. Latitude and longitude locate the rides on the little world.
// The wheel, cabins, lights, rotating sky and fairground have their own motion.
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const mul=(a,x)=>[x*a[0],x*a[1],x*a[2]]
const unit=a=>mul(a,1/(hypot(...a)||1))
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const fairVert=`
layout(location=0)in vec3 xyz;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 paint;
layout(location=3)in vec4 pivot;
out vec3 N;out vec4 color;out vec3 world;out vec3 local;
uniform vec4 U,V;
mat2 r(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 orient(vec3 p){
 p.xz=r(U.y)*p.xz;p.yz=r(U.z)*p.yz;p.xy=r(U.w)*p.xy;return p;
}
void main(){
 vec3 p=xyz,n=normal;float t=U.x;
 if(pivot.w==1.){
   p.xy=pivot.xy+r(t*.54)*(p.xy-pivot.xy);n.xy=r(t*.54)*n.xy;
 }
 if(pivot.w==2.)p.xy+=r(t*.54)*pivot.xy-pivot.xy;
 if(pivot.w==3.){p.xz=r(.36*t)*p.xz;n.xz=r(.36*t)*n.xz;}
 color=paint;local=xyz;
 if(color.a>1.9)color.rgb*=1.+.37*sin(p.x*.4+p.z*.16+t*6.);
 vec3 q=orient(p)*V.z;
 float w=1.-q.z/890.;
 gl_Position=vec4((q.xy+V.xy*w)/vec2(195.,422.),-q.z/500.,w);
 N=orient(n);world=q;
}`
const fairFrag=`
in vec3 N,world,local;in vec4 color;out vec4 C;
float hash3(vec3 x){x=fract(x*.1031);x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
float grain(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec3 a=vec3(1.,0.,0.),b=a.yxz,d=a.yzx;
 return mix(mix(mix(hash3(i),hash3(i+a),f.x),mix(hash3(i+b),hash3(i+b+a),f.x),f.y),
 mix(mix(hash3(i+d),hash3(i+d+a),f.x),mix(hash3(i+b+d),hash3(i+b+a+d),f.x),f.y),f.z);
}
void main(){
 vec3 n=normalize(N);if(dot(n,vec3(0,0,1))<0.)n=-n;
 vec3 look=normalize(vec3(0.,0.,890.)-world);
 vec3 sun=normalize(vec3(-.58,.84,.64));
 vec3 halfWay=normalize(look+sun),ref=reflect(-look,n);
 float spec=pow(max(0.,dot(n,halfWay)),39.);
 float rim=pow(1.-clamp(dot(n,look),0.,1.),2.6);
 float metal=step(.8,color.a);
 vec3 c=color.rgb;
 float h=length(local),ao=1.;
 if(color.a<-.5){
  vec3 l=local*.022;
  float g=grain(l)*.47+grain(3.4*l)*.32+grain(8.1*l)*.15+grain(l*17.4)*.06;
  float detail=grain(local*.64);
  vec3 ocean=mix(vec3(.013,.125,.405),vec3(.014,.78,.86),smoothstep(.25,.51,g));
  vec3 land=mix(vec3(.34,.89,.21),vec3(.019,.34,.09),smoothstep(.51,.68,g));
  land*=.67+.53*detail;
  c=mix(ocean,land,smoothstep(.49,.505,g));
  c+=vec3(.96,.78,.28)*(1.-smoothstep(.002,.015,abs(g-.494)))*.74;
  c+=vec3(1.,.48,.1)*(smoothstep(.67,.81,detail)*smoothstep(.505,.53,g))*2.3;
  c+=vec3(.18,.61,.75)*(.07+.27*spec)*detail;
  spec*=mix(detail*2.2,.1,smoothstep(.47,.52,g));
  float u=atan(local.x,local.z),v=asin(clamp(local.y/h,-1.,1.));
  float trail=min(abs(v-.13-.132*sin(2.*u+.13)),min(abs(v+.66-.132*sin(2.*u-.66)),abs(v-.76-.132*sin(2.*u+.76))));
  ao=.34+.66*smoothstep(.05,.24,trail);
 }else if(h<114.){ao=.46+.54*smoothstep(93.,115.,h);}

 vec3 light=vec3(.47,.49,.72)+vec3(.78,.76,.61)*max(0.,dot(n,sun));
 light+=vec3(.6,.15,.31)*max(0.,dot(n,vec3(.66,-.8,.1)));
 float gloss=smoothstep(-.1,.27,ref.y)+.52*pow(abs(ref.x),6.)+.31*pow(abs(cos(ref.x*12.)),10.);
 vec3 base=c*light+vec3(.83,.99,1.)*spec*.56;
 base=mix(base,c*vec3(1.1,1.,.97)*(.57+gloss*.81)+vec3(1.,.89,.54)*spec*1.2,metal);
 base+=vec3(.22,.68,1.)*rim*.78+vec3(.13,.14,.26)*max(0.,n.y);
 if(color.a>1.6)base=c*1.38+vec3(.14,.12,.13);
 C=vec4(base*ao,1.);
}`
// Share vertices only when every float (including normal, paint and
// moving pivot) has the same binary representation. Triangle order is fixed.
function indexFair(data){
 const bits=new Uint32Array(data.buffer),n=data.length/14
 let size=1
 while(size<2*n)size*=2
 const table=new Uint32Array(size),index=new Uint32Array(n)
 let count=0
 for(let i=0,src=0;i<n;i++,src+=14){
  let h=5381
  for(let j=0;j<14;j++)h=Math.imul(h^bits[src+j],16777619)
  let b=(h^(h>>>16))&(size-1)
  while(table[b]){
   const dst=(table[b]-1)*14
   let j=0
   while(j<14&&bits[src+j]===bits[dst+j])j++
   if(j===14)break
   b=(b+1)&(size-1)
  }
  if(!table[b]){
   if(count!==i)bits.copyWithin(count*14,src,src+14)
   table[b]=++count
  }
  index[i]=table[b]-1
 }
 return {vertices:data.subarray(0,14*count),indices:count<65535?new Uint16Array(index):index,unique:count}
}
let fairCache
function makeFair(P){
 let stream=new Float32Array(14*112000),used=0,pivot=[0,0,0,0],ctr=[0,0,0]
 const trim=0xffad19,glint=0xffe270,ruby=0xf11c48,porcelain=0xfff4cb,sky=0x13c6ee,dark=0x182965,grass=0x17aa86,ocean=0x0666b3
 function add(pt,n,c,m=0){
  if(used+14>stream.length){const bigger=new Float32Array(stream.length*2);bigger.set(stream);stream=bigger}
  for(let i=0;i<3;i++){stream[used+i]=pt[i];stream[used+3+i]=n[i];stream[used+10+i]=pivot[i]}
  stream[used+6]=(c>>16)/255;stream[used+7]=(c>>8&255)/255;stream[used+8]=(c&255)/255
  stream[used+9]=m;stream[used+13]=pivot[3];used+=14
 }
 function face(a,b,c,col,m=0,n=unit(cross(minus(b,a),minus(c,a)))){add(a,n,col,m);add(b,n,col,m);add(c,n,col,m)}
 function tile(a,b,c,d,col,m=0){face(a,b,c,col,m);face(a,c,d,col,m)}
 function ball(p,R,col,m=0,l=7,h=4){
  let s=Array.isArray(R)?R:[R,R,R]
  const at=(u,v)=>[sin(u)*cos(v),sin(v),cos(u)*cos(v)]
  const dot=n=>add(plus(p,n.map((a,j)=>a*s[j])),n,col,m)
  for(let i=0;i<l;i++)for(let j=0;j<h;j++){
   let u=i*TAU/l,v=j*PI/h-PI/2,a=at(u,v),b=at(u+TAU/l,v),c=at(u+TAU/l,v+PI/h),d=at(u,v+PI/h)
   if(j){dot(a);dot(b);dot(d)}
   if(j<h-1){dot(b);dot(c);dot(d)}
  }
 }
 function cone(a,b,r,R,c,m=0,n=8,ridge=0){
  let up=unit(minus(b,a)),A=unit(cross(up,abs(up[0])>.97?[0,1,0]:[1,0,0])),B=cross(up,A)
  const dir=i=>plus(mul(A,cos(i*TAU/n)),mul(B,sin(i*TAU/n)))
  for(let i=0;i<n;i++){
   let x=dir(i),y=dir(i+1),t=plus(a,mul(x,r)),s=plus(a,mul(y,r)),u=plus(b,mul(y,R)),v=plus(b,mul(x,R))
   if(i%2&&ridge){t=plus(t,mul(up,ridge));v=plus(v,mul(up,ridge))}else if(ridge){s=plus(s,mul(up,ridge));u=plus(u,mul(up,ridge))}
   const col=Array.isArray(c)?c[i%c.length]:c
   if(r>.001)face(t,s,v,col,m)
   if(R>.001)face(s,u,v,col,m)
  }
 }
 const wire=(a,b,r,c,m=0,n=5)=>cone(a,b,r,r,c,m,n)
 const point=(u,v,r=96)=>[r*cos(v)*sin(u),r*sin(v),r*cos(v)*cos(u)]
 function track(fn,n,r,c,m=0){let a=fn(0);for(let i=1;i<=n;i++){const b=fn(TAU*i/n);wire(a,b,r,c,m,6);a=b}}
 ball(ctr,96,ocean,-1,52,30)
 // Teal hills, paths, parade lights and the striped edge of the souvenir.
 for(let i=0;i<34;i++){
  const u=i*2.4,v=-1.3+2.62*rand(4+i),r=11+9*rand(i*.3)
  ball(point(u,v,84),[r,14+6*rand(i+44),r],i%3?0x159549:0x51c248,0,9,6)
 }
 for(let v of [-.66,.13,.76]){
  const pos=(a,z=0,h=0)=>point(a,v+.132*sin(2*a+v)+z,108+h)
  for(let j=0;j<86;j++){
   let a=j*TAU/86,b=(j+1)*TAU/86
   tile(pos(a,-.085),pos(b,-.085),pos(b,.085),pos(a,.085),j%2?0x5b2ea6:0x442798)
   if(j%2===0)ball(pos(a,0,1),1.3,glint,2,4,3)
  }
  for(let d of [-.09,.09])track(a=>pos(a,d,.4),86,1.5,trim,1)
 }
 const at=(dir,h)=>mul(dir,h)
 function flag(p,n,i){
  let b=plus(p,mul(n,10)),x=unit(cross(n,[0,0,1]))
  wire(p,b,.54,trim,1)
  face(b,plus(b,mul(x,10)),plus(b,mul(n,-6)),i%2?ruby:sky)
  ball(b,1.4,glint,2)
 }
 function tent(u,v,s,i){
  const n=point(u,v,1),w=z=>at(n,96+z*s),r=x=>x*s,pol=[ruby,porcelain,0xe81e49,porcelain]
  if(i%3===2)pol.splice(0,4,0x1475f7,0xf9f0aa)
  wire(w(-2),w(23),r(15.7),[0xdb284a,0xffbb40,0x93228b,0xe5a43c],0,16)
  cone(w(7),w(20),r(16.4),r(16.6),[0xffb014,0x692360,0x2b1959],0,24)
  for(const h of [5,20,23])wire(w(h),w(h+2),r(h==23?20:17),trim,1,20)
  cone(w(25),w(33),r(21),r(9),pol,0,20,-2)
  cone(w(33),w(46),r(9.2),r(1.3),pol,0,20,-2)
  for(let j=0;j<16;j++){
   const a=j*TAU/16,A=[cos(u),0,-sin(u)],B=cross(A,n)
   const loc=plus(mul(A,20*cos(a)*s),mul(B,20*sin(a)*s))
   ball(plus(w(23),loc),1.3*s,glint,2,5,3)
   const mid=mul(loc,.86)
   if(j%2)wire(plus(w(6),mid),plus(w(22),mid),s,trim,1)
   else ball(plus(w(16),mid),s*1.83,glint,2,6,4)
  }
  ball(w(46),r(2.5),trim,1);flag(w(46),n,i)
 }
 tent(.68,.99,1.25,0);tent(-1.26,.51,.93,2);tent(2,.45,1,1);tent(3.1,.92,1.16,1)
 tent(-2.2,-.24,.91,3);tent(.34,-.29,.76,2);tent(1.5,-.68,.9,1);tent(-1.18,-.91,.8,2)
 for(let j=0;j<60;j++){
  let u=2.4*j,v=asinSafe(rand(564+j)*1.74-.87),n=point(u,v,1),T=94+rand(j+25)*6
  if([-.66,.13,.76].some(b=>abs(v-b-.132*sin(2*u+b))<.14))continue
  let h=8+rand(j*8)*11
  const w=a=>at(n,T+h*a)
  wire(w(-1),w(.73),1.64,0x874324)
  if(j%3){
   cone(w(.19),w(1.17),h*.53,0,j%2?0x038e63:0x0fab52)
   cone(w(.65),w(1.54),h*.43,0,j%2?0x26b335:0x5ad939)
  }else {
   ball(w(.72),h*.65,j%2?0x45ab18:0x39bb72,0,9,6)
   ball(w(1.16),h*.41,0xa2e126,0,7,4)
  }
 }
 // Fairground roller coaster. Banked rails, ties and support columns.
 const coaster=(a,d=0)=>point(a,-.49+.22*sin(a*3-.6),130+12*cos(a*4+.3)+d)
 for(let j=0;j<94;j++){
  const a=j*TAU/94
  if(j%4===0)wire(coaster(a),mul(coaster(a),.72),1.41,ruby)
  wire(coaster(a,-2),coaster(a,4),.72,porcelain)
 }
 track(a=>coaster(a,4),94,1.53,glint,2);track(a=>coaster(a,-2),94,1.93,ruby)
 const O=[-32,157,6],A=(a,r,z)=>plus(O,[r*cos(a),r*sin(a),z])
 for(const z of [-9,9])for(let j of [-1,1]){
  const ft=[O[0]+j*32,78,z+O[2]]
  wire(ft,A(0,0,z),3.7,0xe82c4c);wire(plus(ft,[0,0,3]),A(0,0,z+3),1.1,trim,1)
 }
 pivot=[...O,1]
 for(const z of [-6,6]){
  for(let i=0;i<16;i++){
   const a=i*TAU/16
   wire(A(0,0,z),A(a,49,z),1.1,porcelain,1)
   wire(A(a,47,z),A(a+PI/8,28,z),.81,ruby)
   if(z===6)for(let j=0;j<3;j++)ball(A(a,13+j*11,z+1),1.55,glint,2,5,3)
  }
  track(a=>A(a,49,z),52,2.06,trim,1)
  track(a=>A(a,45,z),52,1.54,ruby)
  track(a=>A(a,30,z),42,1.21,sky,2)
 }
 ball(A(0,0,10),[13,13,5],ruby,0,18,8)
 ball(A(0,0,15),[9,9,4],trim,1,18,8)
 for(let i=0;i<16;i++){
  const a=i*TAU/16,p=A(a,58,0)
  pivot=[58*cos(a),58*sin(a),0,2]
  const col=[0xfc2a57,0x05c6ff,0xff8c12,0xbc3aec][i%4]
  const at=h=>plus(p,[0,h,0])
  wire(at(-9),at(-3),6.8,col,0,10)
  cone(at(-3),at(2),6.6,5.7,[dark,trim],0,10)
  cone(at(2),at(5),7.8,1,col,0,10)
  ball(at(-8),[6,3.8,6],col,0,7,4)
  ball(plus(p,[0,4,4]),2.13,glint,2,6,3)
 }
 pivot=[0,0,0,0]
 const {vertices:data,indices,unique}=indexFair(stream.subarray(0,used))
 gl.bindVertexArray(P.va);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
 for(let [i,n,o] of [[0,3,0],[1,3,12],[2,4,24],[3,4,40]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,56,o)}
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib)
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
 return {n:indices.length,vb,ib,unique,type:indices.BYTES_PER_ELEMENT===2?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT}
}
const asinSafe=Math.asin
const orbitPoints=Array.from({length:136},(_,i)=>[cos(i*TAU/135),sin(i*TAU/135)])
function planet(t,x,y,d,delta,k){
 const q=pop(smooth(.12,1.46,t))*smooth(7.34,6.31,t),s=max(.001,q*(1.08+.06*sin(t*1.26)))
 const cy=mix(241,-37,min(1,q))+6*sin(t*1.59)+y*10,cx=-131*(1-min(1,q)),roll=-.056+.167*sin(t*.85)+x*.31
 const yaw=(t-3.05)*.51+delta,angle=.175+.095*sin(t*.87)+y*.62
 layer(0,k)
 for(let i=0;i<181;i++){
  const f=rand(i*.445),X=396*(rand(i*5)-.5),Y=846*(rand(i+106)-.5)+sin(i*.31+t)*5
  glow(X,Y,2+f*4,2+f*4,i%2?0x8edfff:lemon,k*(.22+f*.64))
  if(i%14===0)flash(X,Y,4+f*10,white,k*(.51+.45*sin(i+t*2)))
 }
 imageQuad('rays',cx,cy,358*s,358*s,0.07*t,0xa435f6,.79*k,true)
 glow(cx,cy,212*s,224*s,0x05c4ff,.88*k)
 const orbit=(front)=>{
  const tilt=-.38+.135*cos(t*1.23)-.27*x,ct=cos(tilt),st=sin(tilt)
  for(let j=0;j<2;j++){
   let a,b
   for(let i=0;i<=135;i++){
    let [mx,my]=orbitPoints[i],rx=(228+7*j)*s*mx,ry=my*(61+12*j)*s
    let X=cx+rx*ct-ry*st,Y=cy+ry*ct+rx*st
    if(i&&my<0===front){
     line(a,b,X,Y,j?.54:.97,j?ice:lemon,.36*k,true)
     if(i%3===0)glow(X,Y,8,8,j?ice:lemon,k*.61)
    }
    a=X;b=Y
   }
  }
  const m=1.14*t-4.51+delta*.29
  if(sin(m)<0===front){
   let X,Y
   for(let j=52;j>=0;j--){
    let a=m-.015*j,xx=197*s*cos(a),yy=sin(a)*82*s
    X=cx+xx*cos(tilt)-yy*sin(tilt);Y=cy+yy*cos(tilt)+xx*sin(tilt)
    glow(X,Y,(12-j*.2)*s,(12-j*.2)*s,0xffac21,.47*k)
    if(j%6===0)sparkle(X,Y,9*s,k*.86,lemon)
   }
   perform('hop',12*t,X,Y-28*s,s*.42,k)
  }
 }
 orbit(false)
 if(s>.005)pass(()=>{
  let P=pipeline('fair',fairVert,fairFrag)
  if(!fairCache)fairCache=makeFair(P)
  bind(P,[])
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)
  gl.uniform4f(P.loc.U,t,yaw,angle,roll);gl.uniform4f(P.loc.V,cx,cy,s,0)
  gl.drawElements(gl.TRIANGLES,fairCache.n,fairCache.type,0)
 })
 orbit(true)
 for(let j=0;j<28;j++){
  let a=j*2.41+t*.5,r=(80+rand(j+18)*79)*s
  let X=cx+r*cos(a),Y=cy+r*sin(a)
  flash(X,Y,9+13*rand(47+j),j%3?lemon:ice,k*max(0,sin(t*2.66+j))**6)
 }
}

// Each fragment retains the actual texels of the screen where it broke off.
const chips=(()=>{
 let last=[],chips=[],n=19
 for(let j=0;j<6;j++){
  const now=[]
  for(let i=0;i<n;i++){
   const a=TAU*(i+.38*rand(i*14+j)+.31*(j%2))/n
   const l=[0,57,109,190,323,759][j]*(.8+.36*rand(i*5+j))
   now.push([l*cos(a),1.28*l*sin(a)+28])
  }
  if(j)for(let i=0;i<n;i++){
   let b=(i+1)%n
   chips.push({q:[last[i],now[i],now[b]],j})
   if(j!==1)chips.push({q:[last[i],now[b],last[b]],j})
  }
  last=now
 }
 return chips.map(({q,j},i)=>{
  const x=(q[0][0]+q[1][0]+q[2][0])/3,y=(q[0][1]+q[1][1]+q[2][1])/3
  return {q,j,x,y,i,a:atan2(y-28,x),r:rand(i*5.13+5),s:rand(i*39.41),
   pts:q.map(([u,v])=>[0,0,u/390+.5,.5-v/844]),z:0,dz:0,ax:0,ay:0,sx:0,sy:0}
 })
})()
const shards=[]
function broken(t,X,Y,d,m){
 const p=smooth(.5,1.56,t)*smooth(5.48,4.43,t),rot=mix(.19,.83,d)
 shards.length=0
 for(const chip of chips){
  const {q,j,x,y,i,a,r,s,pts}=chip
  const w=sat(p*(1+.18*r)),f=1-(1-w)**3
  let z=(55+r*285)*w+(155-40*j)*f+42*p*sin(i+t)*r
  const angle=a+(.18*w-.16*f)+X*w*(.11+.44*r)
  const dist=(j==1?104+116*s:j===2?46+s*120:j==3?19+73*s:17+21*s)*f
  let cx=x+dist*cos(angle)+46*p*X*(r-.41),cy=y+dist*sin(angle)*1.33+58*p*Y*(s-.4)
  let ax=f*(.5+4*s)+p*(t-1)*(.29+r*.3)+p*Y*rot,ay=f*(.3+3*r)+p*X*rot
  let qx=cos(ax),qy=cos(ay),sx=sin(ax),sy=sin(ay)
  let left=true,right=true,below=true,above=true
  for(let j=0;j<3;j++){
   const A=q[j][0]-x,B=q[j][1]-y,C=A*qy,D=B*qx+A*sy*sx,E=-A*sy*qx+B*sx
   const h=820/(820-E-z),u=(cx+C)*h,v=(cy+D)*h
   pts[j][0]=u;pts[j][1]=v
   left=left&&u< -218;right=right&&u>218
   below=below&&v< -436;above=above&&v>436
  }
  if(left||right||above||below)continue
  chip.z=z;chip.dz=qx*qy;chip.ax=ax;chip.ay=ay;chip.sx=sx;chip.sy=sy
  shards.push(chip)
 }
 shards.sort((a,b)=>a.z-b.z)
 const k=smooth(.21,.64,t)*smooth(5.68,5.24,t)
 for(const {pts,ax,ay,dz}of shards){
  const vcol=blend(white,blend(0x3768ac,0xa6ccff,abs(dz)),.64*k),ed=abs(sin(ax+ay*.4))
  use('dragon');tint(vcol,.9999-.18*p*ed);for(const pt of pts)v(pt[0],pt[1],pt[2],pt[3])
 }
 if(k<.008)return
 for(const {pts,i,r,ax,ay,sx,sy,dz,z}of shards){
  const ed=abs(sin(ax+ay*.4)),refl=pow(max(0,cos(ax*.9-ay*.4-1.21)),16)*p
  tri(...pts,0x3fcbff,k*(.055+.28*ed+refl*.55),true)
  if(refl>.025)tri(...pts,0xffbd76,refl*.4,true)
  for(let j=0;j<3;j++){
   const a=pts[j],b=pts[(j+1)%3],len=hypot(b[0]-a[0],b[1]-a[1])
   let f=.45+.55*abs(cos(j*3+i+ay+t))
   if(p>.001){
    let e=-4*sy*p,g=-4*sx*p
    poly(a,b,[b[0]+e,b[1]+g],[a[0]+e,a[1]+g],j?0x58bfff:0xffb359,.74*k)
   }
   const c=(i+j)%4?0x7eeeff:0xffb253
   if(len<215)glow((a[0]+b[0])/2,(a[1]+b[1])/2,len*.73,6.5,c,k*f*.48,atan2(b[1]-a[1],b[0]-a[0]))
   line(a[0],a[1],b[0],b[1],.32+f*.42,c,f*k,true)
   if(!j&&i%5==1)flash(a[0],a[1],(10+16*r)*p,c,f*k)
  }
 }
}
const helixPoints=Array.from({length:131},(_,i)=>{
 const q=i/130,p=sin(PI*q)
 return {q,p,factor:.22+p*.86}
})
function helix(t,k,front,cx,cy){
 // strands of hot gas and falling clinker
 for(let j=0;j<3;j++){
  const l=t*2.1+j*TAU/3
  for(let i=0;i<131;i++){
   const {q,p,factor}=helixPoints[i],a=l-3.47*q,z=sin(a)
   if((z>0)!==front)continue
   const ca=cos(a),r=148+22*ca+24*sin(3*q+t)
   let x=cx*.42+r*ca,y=cy-82+42*z+233*q-95*q*q+14*cos(a*3+t)
   if(front)y-=66+67*p
   let sz=factor*(1+.4*z)
   let b=k*(1-q*q)*sz*.79
   let c=j%2?0xff5816:0xff2622
   glow(x,y,27*sz,22*sz,c,b*.26);glow(x,y,12*sz,6*sz,0xff8a11,b*.83,a*.22)
   glow(x,y,6*sz,2.4*sz,0xffee86,b*.92)
   if(i%4===0)glow(x+12*sin(i+3*t),y+28*sin(i*3+t),4,8,0xffb634,b)
  }
 }
}
function dragon(t,x,y,d,dx,k){
 const u=smooth(.53,1.69,t)*smooth(5.28,4.21,t)
 const lift=out(u),cx=(x*34+sin(t*2)*8)*lift,cy=-104+17*sin(t*3.45)+30*y
 if(t<.17||t>5.67){bg('dragon');return}
 layer(1,1)
 glow(cx,47,220,211,0xff6e14,.97)
 imageQuad('rays',cx,34,368,368,-.13*t,0xff7335,.97,true)
 for(let i=0;i<64;i++){
  let a=i*2.4+.1*t,l=72+222*rand(i+4)
  beam(108*cos(a),40+110*sin(a),l*cos(a),40+l*sin(a),i%2?5:19,i%3?0xff8313:0xffd676,rand(i+19)*.38)
 }
 for(let i=0;i<5;i++){
  let r=140+12*sin(i*1.32+t)+i*7
  ring(cx*.5,35,r,r,0xff7426,.6,.8,t*.5+i*1.25,t*.5+i*1.25+1.2,38)
 }
 helix(t,lift,false,cx,48)
 glow(0,-131,174,33,0xff420b,1);glow(0,-132,155,9,lemon,.9)
 for(let i=0;i<5;i++){
  let r=85+i*15
  ring(cx*.35,-130,r,r*.23,i%2?amber:lemon,.84,1-.1*i,t*2+i,t*2+i+4.7)
 }
 for(let i=0;i<142;i++){
  const r=rand(322+i),p=frac(rand(i)+t*(.15+.43*r))
  let X=(rand(i*4+3)-.5)*384+sin(i+t*2)*12,Y=-264+544*p+53*cos(i*.5+t)
  glow(X,Y,2+3*r,3+14*r,0xff4714,.77,.2*cos(i+t))
  glow(X,Y,2,2+6*r,0xffcd41,.89)
 }
 const f=(t-.61)*11.4
 perform('wings',f,cx,cy,1.67*lift)
 helix(t,lift,true,cx,62)
 if(t>.62&&t<1.48)glow(cx,42,310,310,0xfff7ac,pulse(.62,.87,1.48,t)*.92)
 broken(t,x,y,d,u)
 const s=pulse(.13,.52,.85,t)+pulse(5.16,5.39,5.72,t)
 if(s>.01)flash(0,28,150,0x68dcff,s)
 spray(0,4,t,.64*lift,0xabffff,38)
}

const mirrorShader=`
void main(){
 vec2 q=(p-V.xy)/V.z;float r=length(q);
 if(r>1.01)discard;
 float theta=asin(clamp(q.y,-1.,1.));
 float a=atan(q.x,sqrt(max(0.,1.0-dot(q,q))))+U.x*.63;
 vec2 g=vec2(a,theta)*9.1;
 vec2 F=fract(g);float R=hash(floor(g));
 vec2 b=(floor(g)+.5)/9.1;
 b.x-=U.x*.63;
 vec3 N=vec3(sin(b.x)*cos(b.y),sin(b.y),cos(b.x)*cos(b.y));
 vec3 eye=reflect(vec3(0.,0.,-1.),N);
 vec2 uv=vec2(.5+.48*eye.x,.5-.49*eye.y);
 vec3 c=texture(tex0,uv).rgb*.72+rainbow(.71+eye.x*.25+eye.y*.085)*(.18+.44*R);
 c+=vec3(.02,.07,.12);
 c+=pow(sat(dot(eye,normalize(vec3(.73,.6,.48)))),11.)*vec3(1.,.64,.28)*3.;
 c+=pow(sat(dot(eye,normalize(vec3(-.5,.46,.82)))),7.)*vec3(.56,1.,1.)*1.53;
 c+=pow(sat(dot(eye,normalize(vec3(.4,-.7,-.58)))),7.)*vec3(1.5,.22,.68);
 c+=pow(R,18.)*1.21;
 float edge=min(min(F.x,F.y),min(1.-F.x,1.-F.y));
 c*=.28+.72*smoothstep(.012,.095,edge);
 c+=vec3(.16,.32,.43)*ridge(F.y-.91,.103);
 c+=pow(min(1.,r),10.)*vec3(.16,.52,.65);
 c+=rainbow(.86+q.y*.32)*.23;
 float f=inD(r*V.z,V.z);
 C=vec4(c*f,f)*V.w;
}`
const platterShader=`
void main(){
 vec2 q=(p-V.xy)/V.z;
 float tilt=V.w;vec2 radial=vec2(q.x,q.y/tilt);
 vec2 z=radial/(1.-radial.y*.155);
 float r=length(z);float a=atan(z.y,z.x);
 float d=length(vec2(q.x,(q.y+.14)/tilt)/(1.-(q.y+.14)/tilt*.155));
 float cover=inD(min(r,d)*V.z,V.z+1.);
 if(cover<.002)discard;
 float h=sat((sqrt(max(0.,1.-q.x*q.x*.976))*tilt+q.y-.055)/.14+1.);
 float reflex=pow(abs(cos(7.*q.x+1.)),6.);
 vec3 led=rainbow(.6+q.x*.34+.14*cos(U.x*.75));
 vec3 base=mix(vec3(.01,.02,.058),vec3(.38,.27,.65),h*.65+reflex*.54);
 base+=vec3(1.,.54,.14)*ridge(h-.83,.1);
 base+=led*(1.+U.z*.84)*ridge(h-.41,.24)+vec3(.59,.82,.95)*ridge(h-.42,.094);
 base+=vec3(.47,.35,.428)*ridge(h-.061,.06);
 base*=.72+.28*cos(467.*q.x+U.y*24.);
 if(r<1.003){
   vec2 b=rot(-U.y)*z;
   float a2=atan(b.y,b.x);
   vec3 c=vec3(.011,.016,.052);
   float strobe=sq(sq(cos(a-.57+.19*r)));
   float stripe=.024*cos(r*806.)+.045*cos(r*291.+.8*sin(a2));
   float cut=.81+.19*cos(r*147.1);
   float m=hash(vec2(floor(r*221.),floor(a2*17.)));
   float wax=strobe*cut*(.7+.23*cos(r*284.));
   c+=rainbow(.36*r+.32*sin(a*3.)+.51+.067*cos(U.x*1.2+a2*2.))*(.072+wax*.77+.052*m+.036*U.z+stripe);
   c+=vec3(.47,.42,.68)*pow(abs(cos(a-.54+.25*r)),56.)*(.76+stripe);
   c+=vec3(.12,.23,.44)*pow(abs(cos(a+1.4-.1*r)),26.);
   c+=vec3(.12,.47,.85)*ridge(r-.87,.005)+vec3(.72,.18,.44)*ridge(r-.51,.005);
   float band=fract((a2+PI)*36./TAU);
   float music=.039+.058*cos(a2*17.+U.x*8.)+.029*cos(a2*6.+U.x*5.);
   c+=rainbow(.59+z.x*.21)*smoothstep(.1,.24,band)*(1.-smoothstep(.8,.9,band))*(1.-smoothstep(.004,.013,abs(r-.785)-abs(music)*.54))*.53;
   if(r<.338){
    c=texture(tex0,vec2(.5)+b*vec2(1.5,-1.5)).rgb;
    c+=.092*rainbow(.7+2.*r);
    if(r<.066)c=vec3(.07,.036,.046)+vec3(1.,.73,.28)*(.24+.6*sin(3.4*a)+.4*cos(156.*r));
   }
   float rd=min(abs(r-.326),abs(r-.92));
   vec3 metal=vec3(1.,.61,.15)*(.47+.5*pow(abs(cos(a*4.-U.x*.2)),2.)+.4*sin(rd*245.));
   if(rd<.018||abs(r-.991)<.008)c=metal+vec3(1.,.86,.51)*ridge(rd-.01,.004);
   if(r>.94&&r<.98)c=vec3(.023,.043,.18)+led*(.23+.72*smoothstep(-.62,.38,cos(144.*a2)));
   c+=led*ridge(r-.973,.006);
   base=mix(base,c,inD(r*V.z,V.z));
 }
 C=vec4(base*cover,cover)*U.w;
}`
function rod(a,b,r,s=1){
 const n=atan2(b[1]-a[1],b[0]-a[0]),u=sin(n)*r,v=-cos(n)*r
 line(a[0]+3,a[1]-8,b[0]+3,b[1]-8,r*1.1,0x050022,.68*s)
 for(let [d,w,c] of [[0,1.13,0x160b25],[0,1,0xaa501d],[.04,.87,0xffbb29],[.4,.31,0xffffe8],[-.16,.13,0x8c4010],[-.67,.11,0xffef9a]]){
  line(a[0]+d*u,a[1]+d*v,b[0]+d*u,b[1]+d*v,w*r,c,s)
 }
}
function vinyl(t,x,y,d,dx,k){
 const b=frac(t*2),beat=exp(-b*5),s=t*2.38+dx
 const cx=0,cy=-105-317*(1-k)+y*14,r=178*k,m=.54+y*.15,light=0x25efff
 layer(2,k)
 let by=213+6*sin(t*2.7)+200*(1-k),bx=x*39,R=(76+beat*3)*k
 for(let i=0;i<10;i++){
  const a=TAU*i/10+.38*t
  beam(bx,by,420*cos(a),by+470*sin(a),79,i%2?0xfc3cff:ice,.29*k)
 }
 for(const side of [-1,1]){
  const c=side<0?0x00edff:0xff36ad
  for(let i=0;i<4;i++){
   const u=t*.89+i*.47
   const A=side*(153+i*8),B=233*sin(u+side*.65)
   beam(A,-59,B,452,29+i*6,c,(.21+.18*beat)*k)
   flash(A,-56,29,c,.8*k)
  }
  beam(side*182,256,side*(31+30*cos(t*2+side)),22,110,c,.53*k)
 }
 glow(bx,by,168,168,0x548dff,.89*k);glow(bx,by,111,111,0xf95afe,.77*k)
 for(let i=0;i<29;i++){
  const Y=by+R+6*i
  if(Y>435)break
  fx(3,bx,Y,3+2*(i%2),5,0,lemon,.85*k,true)
 }
 if(k>.02)screenPass('mirror',mirrorShader,['arcade'],[s,t,beat,k],[bx,by,R,k],[bx,by,R+1,R+1])
 for(let j=0;j<18;j++){
  const rad=sqrt(rand(j*.56+.8)),a=j*2.41+t*.48
  let X=bx+cos(a)*rad*R,Y=by+sin(a)*rad*R
  flash(X,Y,10+rand(j*3)*28,j%3?ice:lemon,k*pow(.5+.5*cos(t*3+j*5.3),6))
 }
 for(let i=-22;i<=22;i++){
  const X=i*9,Y=-15+.00094*X*X+cy+102,a=sin(i*.6+t*6)
  const h=4+floor(9*abs(a)*(.33+.6*abs(i/22))+beat*6)
  let c=blend(0x12dfff,0xff2a8d,.5+.5*sin(i*.07))
  for(let j=0;j<h;j++)fx(0,X,Y+j*6,3.25,2.25,0,blend(c,lemon,sat((j-9)*.22)),k*(.47+.34*abs(a)),true)
  glow(X,Y+3*h,10,9*h,c,.5*k)
 }
 glow(cx,cy-49,256,133,0xf500b6,k*.78);glow(cx,cy-55,280,85,0x164dff,.8*k)
 if(k>.02)screenPass('vinyl',platterShader,['disco'],[t,s,beat,k],[cx,cy,r,m],[cx,cy,r*1.05,r*.96])
 const X=cx+sin(s*.72)*10,Y=cy+9,scale=(1.41+beat*.055)*k
 glow(X,Y,112,36,0xc532ff,.93*k)
 glow(X,Y+10,64,19,0x6ccfff,.87*k)
 const f=s/2.38*12+4
 perform('dance',f,X,Y-79*pulse(9,16,25,((f%42)+42)%42),scale,k)
 if(k>.05){
  const A=[145,cy+52],B=[101+x*22,cy-48],D=[62+x*22,cy-65]
  glow(A[0],A[1],41,26,gold,k*.75)
  rod(A,B,6,k);rod(B,D,6,k)
  for(let i=0;i<12;i++)ring(...A,20-i,14-i*.63,i%3?gold:lemon,.91*k,1.1,0,TAU,26,false)
  fx(5,...A,13,13,.12,white,k)
  fx(0,...D,22,10,.4,0x331664,k);fx(0,D[0],D[1]+1,19,8,.4,0xdc197d,k)
  fx(0,D[0]-2,D[1]+3,16,1.6,.4,0xffaecc,k)
  flash(D[0]-15,D[1]-9,21,0xffc450,k)
 }
 for(let i=0;i<45;i++){
  const a=i*.63+s*.71,u=frac(.52*t+rand(i)),X=(93+u*84)*cos(a),Y=cy+52*sin(a)+u*124
  if(sin(a)>.2&&abs(X)<80)continue
  sparkle(X,Y,11+5*beat,k*sin(u*PI)*.86,i%2?ice:pink,a)
 }
 for(let i=0;i<18;i++){
  const X=i*21-178,Y=cy-130+14*(X/178)**2
  glow(X,Y,21,12,i%2?0xed0a92:0x18dfff,k*(.37+.34*cos(t*6+i)))
 }
 spray(0,46,t,k*.6,ice,41)
}

// Double-sided paper with gold leaf on its creases. Render the joints as
// real triangles so the wing on the far side passes behind the body.
const paperVert=`
layout(location=0)in vec3 pt;layout(location=1)in vec3 world;
layout(location=2)in vec3 norm;layout(location=3)in vec3 face;
layout(location=4)in vec4 tint;layout(location=5)in vec4 data;
out vec3 P;flat out vec3 N;out vec3 line;flat out vec4 col;out vec4 ink;
void main(){
 float w=1.-pt.z/832.;
 gl_Position=vec4(pt.xy/vec2(195.,422.),-pt.z/550.,w);
 P=world;N=norm;line=face;col=tint;ink=data;
}`
const paperFrag=std+`
in vec3 P;flat in vec3 N;in vec3 line;flat in vec4 col;in vec4 ink;out vec4 C;
void main(){
 vec3 n=N*sign(N.z);
 vec3 b=line/max(fwidth(line),vec3(.001));
 float border=min(b.x,min(b.y,b.z));
 vec2 coord=vec2(P.x*.91-abs(P.z)*.4,(P.y*.4-abs(P.z))*.91);
 float t=U.x;
 float glint=.55+.45*cos(coord.x*.016+coord.y*.028+t*2.2+n.y*2.56);
 float gloss=pow(glint,8.);
 vec3 metal=mix(vec3(.93,.36,.028),vec3(1.,.842,.268),glint);
 metal+=vec3(1.,.87,.73)*gloss*.86;
 vec3 color=col.rgb;
 vec3 lit=vec3(.58,.58,.69)+max(0.,dot(n,normalize(vec3(-.42,.68,.72))))*vec3(.67,.68,.54);
 float r=hash(floor(P.xy*3.61+P.z*.75));
 vec3 c=mix(color,metal,col.a)*lit;
 c+=vec3(.29,.52,.93)*gloss*.77;
 c*=.936+.114*r;
 if(ink.z>0.01){
  vec2 uv=vec2(.5+P.x*.0045,.5+P.z*.003);
  vec3 tex=texture(tex0,uv).rgb;
  c=mix(c,tex,.13);
  // Seigaiha arcs and inlaid starbursts in the paper.
  vec2 g=coord/17.;
  g.x+=.5*mod(floor(g.y),2.);
  vec2 w=fract(g)-.5;
  float a=atan(w.y,w.x),d=length(w);
  float line1=ridge(d-.402,.024)+ridge(d-.339,.019);
  float star=ridge(d-.21+.051*cos(5.*a),.021);
  float z=step(5.,border)*sat(line1+star);
  c=mix(c,metal,z*(.48+.45*gloss)*ink.z);
  float stamp=1.-smoothstep(.56,.64,abs(fract(g.y)*2.-1.));
  c+=.016*stamp;
 }
 float edge=(1.-smoothstep(0.,1.64,border))*.96+.56*ridge(border-4.1,.97)*ink.z;
 c=mix(c,metal,sat(edge)*ink.w);
 c=mix(c,texture(tex0,ink.xy).rgb,1.-ink.w);
 C=vec4(c,1.);
}`
// At most 13 birds of 64 triangles overlap the 32 page folds.
const sheet=new Float32Array(20*3*(13*64+32))
let paperBuffer
function flight(t,x,y,d,delta,k){
 const envelope=smooth(.12,1.35,t)*smooth(6.76,5.65,t)
 const flight=smooth(.71,2.03,t)*smooth(6.16,4.96,t)
 const route=smooth(1.16,5.83,t)
 const center=[6+16*sin(t*1.06)+x*48,15+91*sin((t-2)*1.2)+52*y,-5]
 const angle=-.82+.16*cos(t*2.13)+x*.41
 const scale=(1.1+.036*cos(t*3))*flight
 const elev=.36+.27*cos(t*1.84)+.2*y
 const phase=(t-2.75)*4.15

 pure=1 // Opaque sky covers the viewport throughout the flight.
 imageQuad('sky',-19-54*route,-35+65*route,306,545,0,blend(0xffc9ac,0xfff5e9,.5+.5*cos(t)))
 glow(88,192,237,224,0xffb44d,.68)
 imageQuad('rays',120,201,338,338,.033*t,0xffc467,.52,true)
 if(t>5)bg('inbox',white,smooth(5.22,5.88,t))
 let length=0
 const colors=[0x1645d5,0xf41e4b,0xffac18,0x0945a5,0x1584ff,0xc00855,0xffedc8,0x042e81]
 function panel(a,b,c,ca,printed=0,fold=1){
  let n=unit(cross(minus(b[0],a[0]),minus(c[0],a[0])))
  const col=colors[ca%colors.length]
  let i=0
  for(const [pt,raw,uv]of[a,b,c]){
   for(let j=0;j<3;j++){
    sheet[length+j]=pt[j];sheet[length+j+3]=raw[j];sheet[length+j+6]=n[j];sheet[length+j+9]=+(j===i)
   }
   sheet[length+12]=(col>>16)/255;sheet[length+13]=(col>>8&255)/255;sheet[length+14]=(col&255)/255
   sheet[length+15]=+(ca===2);sheet[length+16]=uv[0];sheet[length+17]=uv[1]
   sheet[length+18]=printed;sheet[length+19]=fold
   length+=20;i++
  }
 }
 function bird(X,Y,Z,sc,yaw,pitch,roll,flap,mini=0){
  const cr=cos(roll),sr=sin(roll),ca=cos(yaw),sa=sin(yaw),ce=cos(pitch),se=sin(pitch)
  function point(x,y,z,u=.5,v=.5){
   const xx=ca*x+sa*z,zz=-sa*x+ca*z,yy=y*ce-zz*se
   const pos=[(cr*xx-sr*yy)*sc+X,(sr*xx+cr*yy)*sc+Y,(y*se+zz*ce)*sc+Z]
   return [pos,[x,y,z],[u,v]]
  }
  const p=point
  const A=p(60,-8,0),B=p(-55,7,0),C=p(0,36,0),D=p(-4,-38,0)
  const neck=p(96,97,0),nap=p(86,117,0),beak=p(135,76,0),tail=p(-167,91,0)
  for(let sign of [-1,1]){
   const F=p(17,6,sign*24),G=p(-38,12,sign*14),H=p(34,-8,sign*18)
   panel(A,F,C,mini?6:4);panel(B,C,G,7);panel(F,G,C,0,1)
   panel(A,H,D,2);panel(F,H,D,4);panel(D,G,B,3,1);panel(F,G,D,mini?6:0,1)
   const e=p(59,11,sign*11),m=p(93,92,sign*8)
   panel(A,e,D,1);panel(e,H,D,5)
   panel(H,e,nap,3,1);panel(e,m,nap,4);panel(e,A,m,2)
   panel(A,neck,m,2);panel(neck,m,beak,5);panel(nap,m,beak,1);panel(nap,neck,m,2)
   const crest=p(78,131,sign*5),bridge=p(94,118,0)
   panel(nap,crest,bridge,2);panel(bridge,m,nap,1)
   const T=p(-66,33,sign*14)
   panel(T,G,B,2);panel(T,G,tail,1,1);panel(T,B,tail,2);panel(G,D,tail,5)
   const lift=.54+.53*cos(flap+.13*sign)
   const w=(x,l,off=0)=>p(x,7+sin(lift)*l+cos(lift)*off,sign*(20+cos(lift)*l-sin(lift)*off))
   const W=w(-42,163,8),I=w(-72,72,-8),J=w(19,64,4),L=w(-40,106,12),M=w(-27,36,4)
   const tint=mini?(mini===1?2:6):0
   panel(G,F,M,tint,1);panel(F,M,J,tint||4,1)
   panel(M,J,W,mini?2:0,1);panel(M,W,L,2,1)
   panel(L,W,I,tint||4,1);panel(I,M,L,mini?2:3,1);panel(G,I,M,tint||7,1)
   panel(J,w(24,41,3),F,2);panel(I,w(-44,38,2),G,2)
   const tip=w(-47,152,8)
   panel(W,w(-21,127,6),tip,2)
  }
 }
 // Ledger folds from both long edges. Outer edges roll up first.
 if(envelope<1){
  const a=smooth(.0,.88,envelope)*1.24,shrink=1-.73*envelope
  function page(u,v){
   let x=u*195,y=v*422,z=0
   const b=sat((abs(y)-176)/246),d=abs(x)-63
   if(b>0){y=Math.sign(y)*(176+246*b*cos(a*1.82));z+=246*b*sin(a*1.82)}
   if(d>0){x=Math.sign(x)*(63+d*cos(a*1.87));z+=d*sin(a*1.87)}
   let xx=x*cos(a*.46)-y*sin(a*.46),yy=y*cos(a*.46)+x*sin(a*.46)
   return [[xx*shrink+center[0]*envelope,yy*shrink+center[1]*envelope,z*shrink-200*envelope],[x,y,z],[u*.5+.5,.5-v*.5]]
  }
  let xs=[-1,-63/195,0,63/195,1],ys=[-1,-176/422,0,176/422,1]
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   let A=page(xs[i],ys[j]),B=page(xs[i+1],ys[j]),C=page(xs[i+1],ys[j+1]),D=page(xs[i],ys[j+1])
   const f=smooth(.54,.98,envelope)
   panel(A,B,D,2,1,f);panel(B,C,D,4,1,f)
  }
 }
 if(flight>.0001){
  for(let j=0;j<12;j++){
   let u=frac(.062*t+rand(j*41+4)),a=rand(43+j)
   let X=(u-.5)*1030,Y=159*sin(u*2.2+j*4.17)+275*cos(j),S=.09+.19*a
   Y+=signOf(j)*115
   // At scale <= .28 no satellite extends 56 model units from its
   // centre. At z >= -270 a centre beyond 315 is outside even at full tilt.
   if(abs(X)>315||abs(Y)>630)continue
   bird(X,Y,-202-j,S*flight,-.89+.24*sin(t+j),.32,sin(j+t)*.27,t*3.62+j,1+j%2)
  }
  const [cx,cy]=center
  glow(cx,cy,229,175,0xffac2d,.55*flight)
  for(let j=0;j<3;j++){
   let A,B
   for(let i=0;i<83;i++){
    const p=i/83,X=cx-53*flight-364*p,Y=cy+17+sin(phase-3*p)*10-124*p+67*sin(p*8-2.29*t+j*.67)*p
    if(i)line(A,B,X,Y,1.24*(1-p),j?0xffdb6a:white,.89*flight*(1-p),true)
    glow(X,Y,16,10,j?0xff7216:0xffd96b,.21*flight*(1-p))
    if(i%8===0)sparkle(X,Y+sin(i+t*3)*7,14,flight*(1-p),lemon)
    A=X;B=Y
   }
  }
  bird(...center,scale,angle,elev,.08+.16*cos(1.94*t)+y*.21,phase)
 }
 if(length>sheet.length)throw Error('Fold capacity '+length+' of '+sheet.length)
 if(length)pass(()=>{
  const p=pipeline('paper',paperVert,paperFrag)
  bind(p,[t<5.6?'invites':'inbox']);gl.uniform4f(p.loc.U,t,0,0,0)
  if(!paperBuffer){
   paperBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,paperBuffer)
   for(let [i,n,o]of[[0,3,0],[1,3,3],[2,3,6],[3,3,9],[4,4,12],[5,4,16]]){
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,80,o*4)
   }
  }else gl.bindBuffer(gl.ARRAY_BUFFER,paperBuffer)
  gl.bufferData(gl.ARRAY_BUFFER,sheet,gl.STREAM_DRAW,0,length)
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)
  gl.drawArrays(gl.TRIANGLES,0,length/20)
 })
 const l=pulse(.82,1.28,1.82,t)+pulse(5.02,5.57,5.99,t)
 if(l>.01)flash(center[0],center[1],105,lemon,l*.77)
 spray(0,-8,t,flight*.66,lemon,45)
}
const signOf=i=>i%2?1:-1

// Each of the 4,096 seats has a different flip time and parallax.
// One shared index stream draws all the seats in each layer.
const standsV=std+`
flat out vec3 ink;out vec2 local;flat out float kind,id;
void main(){
 int i=gl_VertexID>>2;
 vec2 cell=vec2(i%64,i/64);
 vec2 s=(cell+.5)/64.;
 vec2 uv=vec2(s.x,1.-s.y);
 float h=hash(cell),g=hash(cell+51.3),t=U.x;
 float wave=dot(s,vec2(.96,.5))*.61+h*.06;
 float f=smoothstep(.78+wave,1.26+wave,t)-smoothstep(5.78+wave,6.16+wave,t);
 float q=smoothstep(3.08+wave,3.55+wave,t);
 float z=distance(s,vec2(.5)+V.xy*.46);
 float ripple=V.z*(1.-smoothstep(.21,.48,z));
 float flip=q+(1.-2.*q)*ripple;

 float x=(s.x-.5)*2.;
 float y=(s.y-.5)*2.;
 float sx=(.99-.035*y)*(1.+.084*x*x);
 float sy=.981-.055*y;
 float crest=smoothstep(0.,.26,t)*exp(-sq(9.*(t*.47-s.x-.92)));
 float jump=1.2*sin(g*4.+t*6.4+cell.x*.17)+14.*ripple+7.*crest;
 float a=PI*(flip+f-1.)+.05*sin(h*26.+t*5.);
 float k=U.y;
 float span=2.965*sx;
 float rise=2.76*sy;
 vec2 pos=vec2(179.*x*sx+4.*V.x,174.*y*sy+21.*x*x+3.+jump-484.*(1.-k));
 pos.y+=.72*sin(1.21*cell.x+t*4.8);
 vec2 p=vec2(gl_VertexID&1,(gl_VertexID>>1)&1)*2.-1.;
 int j=int(U.z);
 kind=float(j);id=h;
 if(j==0){
  ink=vec3(.065,.098,.32)*(.4+g*1.7);
  pos+=vec2(p.x*span,p.y*rise)*1.7;
 }else if(j==1){
  ink=rainbow(.55+.29*h)*(.18+.66*g);
  pos+=vec2(p.x*span*.88,p.y*rise-.28*rise);
 }else if(j==2){
 vec3 col1=textureLod(tex0,uv,1.).rgb;
 vec3 col2=textureLod(tex1,uv,1.).rgb;
 vec3 paint=mix(col1,col2,step(.5,flip));

  ink=mix(mix(vec3(.11,.3,.86),vec3(.96,.55,.085),step(.76,g)),paint,smoothstep(.29,.58,f));
  ink*=.92+.17*h+.094*sin(t*3.5+cell.x*.058);
  ink=pow(ink,vec3(.93))*(.48+.65*abs(cos(a)));
  ink+=vec3(.5,.88,1.)*(.84*abs(sin(a))+.054*crest);
  ink+=vec3(1.,.64,.32)*.19*ripple;
  pos.y+=2.92*f-1.58+(1.-f)*1.9*sin(g*8.+t*8.);
  pos+=rot(.051*(g-.5)+.029*x)*vec2(p.x*span*(.93-.09*(1.-f)),p.y*rise*(abs(cos(a))*.963+.03));
 }
 local=p;gl_Position=vec4(pos/vec2(195.,422.),0.,1.);
}`
const standFrag=`
flat in vec3 ink;in vec2 local;flat in float kind,id;out vec4 C;
void main(){
 vec3 c=ink;
 if(kind==1.){
   if(dot(local,local)>.93)discard;
   c*=1.+local.y*.52;
   c+=vec3(.63,.41,.12)*step(.52,local.y);
   if(abs(abs(local.x)-.36)<.19&&abs(local.y-.1)<.19)c=vec3(.85,.83,1.);
 }
 if(kind==2.){
   float z=max(abs(local.x),abs(local.y));
   c*=1.+.089*local.y-.22*smoothstep(.8,.99,z);
   c+=vec3(.146,.135,.14)*smoothstep(.65,.85,local.y);
   if(abs(local.x)+abs(local.y)>1.86)discard;
 }
 C=vec4(c,1.);
}`
// Draw all the backs first, then heads, then signs, to keep the rows distinct.
function roof(x,h,f){return h+f*(x/195)**2}
function strip(h,f,w,c,a=1){
 for(let i=-26;i<26;i++){
  let x=i*7.6,u=x+7.66
  poly([x,roof(x,h,f)],[u,roof(u,h,f)],[u,roof(u,h-w,f)],[x,roof(x,h-w,f)],c,a)
 }
}
function banner(x,y,w,h,angle,t,c,b,opacity=1,mark=false){
 const fn=(u,v)=>{
  const a=sin(t*3.6+u*5-v*.59+x)
  let A=u*w+.042*w*sin(u*7+t*3.6),B=v*h+9*a*u
  return [x+A*cos(angle)-B*sin(angle),y+A*sin(angle)+B*cos(angle)]
 }
 for(let i=0;i<20;i++){
  let u=i/20,U=(i+1)/20,light=.83+.23*sin(5*u+3.6*t+x+1.55)
  for(let [j,v,V,C]of [[0,0,.052,b],[1,.05,.92,c],[2,.92,1,b],[3,.13,.142,b]]){
   poly(fn(u,v),fn(U,v),fn(U,V),fn(u,V),shade(C,light),opacity)
  }
 }
 const a=fn(0,-1.71),p=fn(0,1.06)
 line(...a,...p,1.9,gold,opacity);line(...a,...p,.65,lemon,opacity)
 glow(...p,9,9,gold,opacity)
 const [X,Y]=fn(.51,.53)
 if(mark)imageQuad('marks',X,Y,abs(h)*.41,abs(h)*.41,angle,white,opacity,false,0,4,2)
 else fx(5,X,Y,h*.42,h*.42,angle,white,opacity)
}
function crowd(t,x,y,d,delta,k){
 const z=smooth(.26,1.13,t)*smooth(7.18,6.36,t)
 layer(4,k)
 const yy=183-484*(1-z)
 for(let row=0;row<7;row++){
  let Y=yy+row*5.6,offset=row%2*3.82
  for(let i=-31;i<31;i++){
   let X=6.7*i+offset,Y1=Y+.00038*X*X
   fx(0,X,Y1,2.6,2.1,0,rand(i+6.1*row)>.62?0x596edc:0x143573,k)
   glow(X,Y1,2.7,2.7,rand(21+i*row)>.68?lemon:ice,k*(.77+.22*cos(t*3+i+row)))
  }
 }
 strip(yy+57,21,16,0x15266f,k)
 strip(yy+59,21,3,0xffa419,k)
 strip(yy+46,21,2,0x85dbff,k)
 for(let i=-9;i<10;i++){
  const X=i*22,Y=roof(X,yy+51,21)
  fx(0,X,Y,8,2.65,X*.00091,0x17d1ff,k,true)
  glow(X,Y,19,8,0x24c8ff,.97*k)
 }
 for(let i=-3;i<=3;i++){
  const X=60*i,Y=roof(X,yy+67,21),side=i%2?1:-1
  beam(X,Y,X+side*142*sin(t*.78+i),yy+347,62,i%2?ice:lemon,.73*k)
  fx(0,X,Y,19,9,X*.00088,0x08143f,k)
  for(let m=-2;m<=2;m++)for(let j=-1;j<=1;j++){
   fx(0,X+m*6.8,Y+j*4.8+X*.00091*m*7,2.5,1.6,0,white,k,true)
  }
  flash(X,Y,38,i%2?0x50ceff:0xffab56,k*.83)
 }
 if(z>.001)pass(()=>{
  const P=pipeline('crowd',standsV,standFrag)
  bind(P,['fan1','fan2']);gl.disable(gl.BLEND)
  if(!P.seats){
   const ids=new Uint16Array(4096*6)
   for(let i=0,j=0;i<4096*4;i+=4){
    ids[j++]=i;ids[j++]=i+1;ids[j++]=i+2
    ids[j++]=i+2;ids[j++]=i+1;ids[j++]=i+3
   }
   P.seats=gl.createBuffer()
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,P.seats)
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ids,gl.STATIC_DRAW)
  }
  gl.uniform4f(P.loc.V,x,y,d,delta)
  for(let j=0;j<3;j++){
   gl.uniform4f(P.loc.U,t,z,j,0)
   gl.drawElements(gl.TRIANGLES,4096*6,gl.UNSIGNED_SHORT,0)
  }
 })
 strip(yy+3,22,8,0x06215c,k);strip(yy+2,22,2,0x3dd6ff,k)
 const by=yy-357
 strip(by+6,25,32,0x0e154c,k);strip(by+7,25,3,gold,k);strip(by-24,25,4,0x468dff,k)
 for(let j=-14;j<=14;j++){
  const X=j*14,Y=roof(X,by-8,25)
  if(j%3===0)fx(5,X,Y,9,9,0,white,k)
  else glow(X,Y,6,6,ice,k)
 }
 for(let g=0;g<112;g++){
  const v=rand(g+9),X=399*(rand(g*4.7)-.5),a=sin(t*5.3+g)*6
  const Y=by-17-v*121+.00075*X*X+5*cos(t*3.51+g)
  const r=5+v*18,c=blend(0x0c1549,0x020521,v)
  if(g%3===1){
   for(let s of [-1,1]){
    line(X,Y,X+s*r+a,Y+r*1.7+a,r*.19,c,k)
    line(X+s*r+a,Y+r*1.7+a,X+s*r*.9+a*1.41,Y+r*2.6+a,r*.24,c,k)
   }
  }
  fx(1,X,Y,r*2.3,r*2.3,0,c,k)
  fx(0,X,Y-r*2,r*.84,r*1.6,.025*a,c,k)
  for(let j=0;j<7;j++)line(X+r*.14*sin(j),Y,X+r*.82*cos(j),Y+r*.84*sin(j),r*.42,c,k)
  if(g%4===1){line(X-r,Y+r*.81,X-.12*r,Y+r*1.14,1.32,0x0fa9f8,k,true);glow(X-r,Y+r,13,8,0x24d4ff,.37*k)}
 }
 for(let j=0;j<35;j++){
  let X=392*(rand(j*13.07)-.5),Y=by-32-rand(j+17)*138+6*cos(j+t*2),A=4*sin(t*4+j),L=13+rand(j*.98)*23,c=j%2?0xff3fcc:0x2ee6ff
  line(X-2*A,Y-32,X,Y,3.1,0x020723,k)
  line(X,Y,X+A,Y+L,1.63,c,k,true);glow(X+A/2,Y+L/2,8,L,c,.73*k,-A/L)
  line(X,Y,X+A,Y+L,.82,white,k*.96,true)
  if(j%6===0)flash(X+A,Y+L,15,c,.88*k)
 }
 for(let i of [-1,1]){
  const X=i*135,Y=by+12+8*sin(3.6*t+i)
  banner(X,Y,-i*85,51,.32*i+sin(t*3+i)*.17,t,i===-1?0x1c5de2:0x9a139d,gold,k,true)
  beam(i*172,by-22,i*(-80+101*sin(t*2+i)),yy+82,64,ice,.17*k)
  flash(i*172,by-19,52,ice,k)
 }
 for(let i=0;i<44;i++){
  const X=384*(rand(i)-.5),Y=by+348*rand(i+19)
  flash(X,Y,10+14*rand(i*2),white,z*max(0,cos(t*3+i*9))**33)
 }
 for(let i=0;i<95;i++){
  let p=frac(rand(i)+t*(.17+.16*rand(5.7*i))),X=421*(rand(521+i)-.5)+21*sin(p*TAU+i),Y=376-704*p
  let r=rand(i*1.23)
  fx(0,X,Y,(.5+2.18*r)*abs(sin(i+t*6.22)),1.25+4.33*r,i+t*3+r, [0xffc213,0xff3086,0x38ffff,white][i%4],sin(p*PI)*k)
 }
}

// Draw the show once. The water samples it on the GPU, with perspective,
// broken reflections and time-varying roughness. No pixel reads.
let lakeRT=null,skyInk=[],trace=false
function skyStart(){
 pass(()=>{
  if(!lakeRT||!textures.has('litSky')){
   if(lakeRT)gl.deleteFramebuffer(lakeRT.fb)
   let w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
   const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)
   gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h)
   for(const n of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,n,gl.LINEAR)
   for(const n of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE)
   const fb=gl.createFramebuffer()
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Skybuffer')
   lakeRT={fb,w,h};textures.set('litSky',{tex,fb,w,h,mem:4*w*h});memory+=w*h*4
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,lakeRT.fb)
  // Only the upper image and a safety margin below the horizon can be sampled.
  gl.enable(gl.SCISSOR_TEST);gl.scissor(0,260*dpr,390*dpr,584*dpr)
 })
}
const reflection=`
vec3 get(vec2 q){return texture(tex0,q/vec2(390.,844.)+.5).rgb;}
float noise(vec2 v){
 vec2 i=floor(v),f=fract(v); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 float d=(-p.y-108.)/314.;
 vec3 c;
 if(d<=0.)c=get(p);
 else {
  float r=sqrt(d),t=U.x;
  vec2 a=vec2(p.x*(.09-.046*r),r*295.-t*3.);
  float n=noise(a+vec2(.6*t,0.))-.5;
  float m=noise(vec2(a.x*.54,a.y*2.+t*8.))-.5;
  float off=(n+.48*m)*(.35+.7*r);
  vec2 q=vec2(p.x*(1.-.086*d)+off*(11.+21.*r),-108.+d*1.36*314.+off*(31.+102.*d)+2.);
  vec2 g=vec2(1.+4.*r,3.2+16.*d);
  c=get(q)*.52+.24*get(q+g)+.24*get(q-g);
  c*=vec3(.82,.8,1.)*(.94-.36*d+off*.49);
  c+=vec3(.024,.032,.12)+vec3(.16,.2,.28)*pow(sat(n+m*.48+.45),7.);
  c+=vec3(.16,.064,.21)*(1.-r);
 }
 vec3 ref=texture(tex1,p/vec2(390.,-844.)+.5).rgb;
 C=vec4(mix(ref,c,U.y),1.);
}`
function buildCrown(){
 const arr=[]
 const add=(x,y)=>arr.push([x,y])
 function segment(x,y){
  const [a,b]=arr.at(-1),n=ceil(hypot(a-x,b-y)/2.75)
  for(let j=1;j<=n;j++)add(mix(a,x,j/n),mix(b,y,j/n))
 }
 function curve(x,y,X,Y,a,b){
  const [u,v]=arr.at(-1)
  for(let j=1;j<=40;j++){let z=j/40,m=1-z;add(m*m*m*u+3*m*m*z*x+3*m*z*z*X+z*z*z*a,m*m*m*v+3*m*m*z*y+3*m*z*z*Y+z*z*z*b)}
 }
 add(-122,46);segment(-153,174);curve(-83,93,-59,136,0,229)
 curve(55,136,83,93,153,174);segment(119,46)
 curve(36,64,-42,64,-122,46);segment(-116,22)
 curve(-31,40,31,40,115,22);segment(119,46)
 arr.push([0,135,1])
 segment(-19,110);segment(0,82);segment(19,110);segment(0,135)
 return arr
}
const crownTrail=buildCrown()
function script(t,k,custom){
 const pts=custom?skyInk:crownTrail
 if(!pts.length)return
 const n=pts.length,tm=trace?1.12:sat((t-.71)/1.57),at=trace?n:floor(tm*n)
 const power=trace?1:smooth(.56,1.1,t)*smooth(5.16,3.87,t)
 const show=trace?0:smooth(3.26,5.4,t)
 for(let i=0;i<min(n,at);i++){
  const [x,y,move]=pts[i],a=rand(i+27),r=rand(i+9),dt=tm-i/n
  const alpha=trace?1:min(1,dt*11)*power*(.82+.18*cos(i*1.54+t*6.43))
  const X=x+show*(x*.25+rand(i+20)*46-22),Y=y+show*(a*51-35-102*show)
  let c=custom?blend(0x21eaff,0xfe148b,.5+.5*cos(i/n*7.4-t)):blend(0xff5a12,0xffc039,a)
  if(!move&&i>0&&!show)line(pts[i-1][0],pts[i-1][1],x,y,1.27,0xffda72,alpha*.93,true)
  glow(X,Y,24,24,c,alpha*.19)
  glow(X,Y,7+r*2,8,c,alpha*.83)
  glow(X,Y,3+r,3.7,white,alpha)
  if(i%16===0)sparkle(X,Y,10+6*a,alpha*.92,white,t*.14)
  if(trace)continue
  const age=frac(r+t*(.58+.5*a)),dx=(rand(i*9+9)-.5)*23,dy=-46*age*age+rand(i+8)*17
  glow(X+dx*age,Y+dy,3,3+2*age,0xffb525,(1-age)*power)
  if(a>.41)glow(X-dx*1.61,Y+21*r*cos(t*1.6+r*6.),2.6,2.6,white,power*.84)
 }
 if(at>0&&at<=n)flash(pts[at-1][0],pts[at-1][1],trace?32:39,lemon,trace?1:smooth(2.8,2.25,t))
}
const expansion=new Float64Array(6),drop=new Float64Array(6)
const launches=new Map()
function shell(t,X,Y,r,c,seed,n=69){
 if(t<-.77||t>2.49)return
 if(t<0){
  const h=out((t+.77)*1.05),u=mix(-101,Y,h/.993),a=mix(X*.34,X,h)
  let bx,by
  for(let j=0;j<32;j++){
   const q=j/32,x=a-34*q*cos(seed+t),y=u-q*77
   glow(x,y,5,7,c,.56*(1-q))
   if(j<2)sparkle(x,y,11,.79,lemon)
   bx=x;by=y
  }
  return
 }
 const p=1-exp(-t*2.86),f=smooth(2.27,.7,t)
 if(f===0)return
 for(let j=1;j<=5;j++){
  const u=max(0,t-(.042+.067*t)*j)
  expansion[j]=1-exp(-u*2.86)
  drop[j]=36*u*u
 }
 glow(X,Y,r*1.55,r*1.55,c,.39*f)
 flash(X,Y,r*.34,lemon,.92*smooth(.64,0,t))
 let sparks=launches.get(seed)
 if(!sparks){
  sparks=Array.from({length:n},(_,i)=>{
   const z=rand(i+seed),a=i*2.399+seed,scale=(.41+.58*z)*r
   return {z,vx:cos(a)*scale,vy:sin(a)*scale}
  })
  launches.set(seed,sparks)
 }
 for(let i=0;i<n;i++){
  const {z,vx,vy}=sparks[i]
  const k=f*(.72+.27*sin(i*.62+t*14.2))*smooth(2.32,1.+z,t)
  let A=X+vx*p,B=Y+vy*p-36*t*t
  glow(A,B,6,7,c,k);glow(A,B,3.8,4.3,white,k)
  if(i%7===0)sparkle(A,B,11,k,c)
  for(let j=1;j<=5;j++){
   const v=expansion[j],L=X+vx*v,M=Y+vy*v-drop[j]
   let K=k*(1-j/6)
   if(j<=3)line(A,B,L,M,j===1?.66:.42,c,K,true)
   glow(L,M,3,3,c,K)
   A=L;B=M
  }
 }
}
function fire(t,x,y,d,delta,k){
 skyStart()
 layer(5,1)
 for(let i=0;i<143;i++){
  const X=(rand(i+1)-.5)*397,Y=rand(43+i)*472-63
  glow(X,Y,1.2+rand(i)*4,1.2+rand(i)*4,white,.58+.35*sin(4*t+i))
 }
 for(let j=0;j<8;j++){
  let X=184*(j%2?1:-1)-sin(j)*53
  beam(X,-93,X+221*sin(t*1.24+j*2.04),278,28,j%3?0x3265ff:0xed32fb,.28)
 }
 const custom=skyInk.length>1
 if(!trace){
  shell(t-.73,-121,186,115,0x2795ff,13)
  shell(t-1.21,107,212,134,0xff176e,42)
  shell(t-2.39,0,219,97,0xee741a,5,63)
  shell(t-2.12,-154,170,69,0xf0216b,22,46)
  shell(t-2.48,153,174,75,0x039dff,8,56)
  shell(t-3.91,-87,197,147,0x734cff,9)
  shell(t-4.16,94,142,145,0xfc3661,37)
  shell(t-4.53,0,93,122,0xff9721,47)
 }
 script(t,k,custom)
 if(!custom&&t>2.23)for(const [X,Y]of [[0,229],[-153,174],[153,174],[0,109]]){
  const h=smooth(2.23,2.7,t)*smooth(4.29,3.61,t)
  flash(X,Y,33,lemon,h)
  fx(5,X,Y,X?12:19,X?12:19,.1*cos(X+t*1.12),white,h)
 }
 for(let j=0;j<6;j++){
  const X=(j-2.5)*63
  const u=trace?.13:smooth(1.84,2.65,t)*smooth(5.5,4.51,t)*(.71+.29*sin(j+t*3))
  glow(X,-101,37,37,0xff960f,.56*u)
  for(let i=0;i<44;i++){
   const a=rand(942+i*j+j),p=frac(rand(i)+1.51*t)
   glow(X+(a-.5)*41*p,-107+108*p*(1-p)*u*(1+1.5*a),3.31,5.4,lemon,u*(1-p))
  }
 }
 pass(()=>{gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null)})
 screenPass('lagoon',reflection,['litSky','tournament'],[t,k,0,0])
}
