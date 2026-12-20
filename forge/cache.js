'use strict';
// Two 2× paths. Both use the exact decoded pixels and stock linear filtering.
// Full holds all 49 original textures. Packed stores only occupied 16 px tiles.
// A single integer-coordinate copy reconstructs a changed view on the GPU.
const CupCache = (() => {
  const N=49,S=672,W=512,H=464,blank=new Float32Array(4);
  let resources=null, frame=-1, mode='base', hits=0, copies=0;
  const next=()=>new Promise(r=>requestAnimationFrame(r));
  const vertex=`#version 300 es
    layout(location=0) in vec4 xy;
    uniform bool restore;
    out highp vec2 coord;
    void main(){
      vec2 size=restore ? vec2(672.) : vec2(512.,464.);
      vec2 dest=restore ? xy.xy : xy.zw;
      coord=restore ? xy.zw : xy.xy;
      gl_Position=vec4(dest*(2./size)-1.,0.,1.);
    }`;
  const fragment=`#version 300 es
    precision highp float;
    uniform highp sampler2D src;
    in highp vec2 coord;
    out vec4 pixel;
    void main(){pixel=texelFetch(src,ivec2(coord),0);}`;
  function createMap(){
    const ranges=[],vertices=[];
    function rect(x,y,u,v,w){
      vertices.push(x,y,u,v, x+w,y,u+w,v, x,y+16,u,v+16,
                    x,y+16,u,v+16, x+w,y,u+w,v, x+w,y+16,u+w,v+16);
    }
    for(const bits of TILE_MAP){
      const mask=atob(bits),start=vertices.length/4;
      const occupied=i=>mask.charCodeAt(i>>3)&(1<<(i&7));
      let j=0;
      for(let i=0;i<42*42;){
        if(!occupied(i)){i++;continue}
        // Consecutive cells in both rows share a rectangle.
        let length=1;
        while(i%42+length<42 && j%32+length<32 && occupied(i+length))length++;
        rect((i%42)*16,(i/42|0)*16,(j%32)*16,(j/32|0)*16,length*16);
        j+=length;i+=length;
      }
      if(!j||j>32*29)throw Error('Invalid trophy tile layout');
      ranges.push([start,vertices.length/4-start]);
    }
    if(ranges.length!==N)throw Error('Incomplete tile layout');
    return {ranges,vertices:Uint16Array.from(vertices)};
  }
  function setup(){
    const {ranges,vertices}=createMap();
    const program=gl.createProgram(),vao=gl.createVertexArray(),buf=gl.createBuffer();
    const fb=gl.createFramebuffer();
    resources={program,vao,buf,fb,ranges,vertexBytes:vertices.byteLength};
    for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const s=gl.createShader(type);
      gl.shaderSource(s,source);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    resources.direction=gl.getUniformLocation(program,'restore');
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,4,gl.UNSIGNED_SHORT,false,8,0);
    gl.bindVertexArray(null);
    allocate('cup',S,S,gl.LINEAR);
  }
  function allocate(key,w,h,filter){
    const tex=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h);
    for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
    for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,filter);
    const mem=w*h*4;
    textures.set(key,{tex,mem});memory+=mem;
    return tex;
  }
  function attach(tex){
    gl.bindFramebuffer(gl.FRAMEBUFFER,resources.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Trophy texture unavailable');
  }
  function copy(n,source,restore){
    const {program,vao,direction,ranges}=resources;
    if(restore)gl.bindFramebuffer(gl.FRAMEBUFFER,resources.fb);
    gl.disable(gl.BLEND);gl.disable(gl.DITHER);gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.CULL_FACE);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);
    gl.viewport(0,0,restore?S:W,restore?S:H);
    gl.clearBufferfv(gl.COLOR,0,blank);
    gl.useProgram(program);
    gl.uniform1i(direction,restore?1:0);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,source);
    gl.bindVertexArray(vao);
    const [first,count]=ranges[n];
    gl.drawArrays(gl.TRIANGLES,first,count);
    gl.bindVertexArray(null);gl.useProgram(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.enable(gl.BLEND);gl.enable(gl.DITHER);
  }
  function check(){
    const error=gl.getError();
    if(gl.isContextLost()||error)throw Error('WebGL preparation error '+error);
  }
  function texture(n){
    if(mode==='packed'){
      if(n!==frame){
        copy(n,textures.get('tiles'+n).tex,true);
        frame=n;copies++;
      }
      turnReady=frame;hits++;
      return 'cup';
    }
    if(mode==='full'){
      if(!textures.has('turn'+n))throw Error('Trophy view missing');
      turnReady=n;hits++;
      return 'turn'+n;
    }
    return turnView(n);
  }
  function release(){
    if(resources){
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.deleteFramebuffer(resources.fb);gl.deleteProgram(resources.program);
      gl.deleteVertexArray(resources.vao);gl.deleteBuffer(resources.buf);
      resources=null;
    }
    for(const name of [...textures.keys()]){
      if(/^(?:turn\d+|tiles\d+|cup)$/.test(name))evict(name);
    }
    frame=-1;mode='base';pageTurn++;
  }
  async function drain(){
    await Promise.allSettled([...incoming.values()]);
    if(incoming.size)await next();
    if(incoming.size)throw Error('Unfinished trophy upload');
  }
  async function decode(n){
    const im=new Image();im.src=MEDIA['turn'+n];
    await im.decode();
    if(im.naturalWidth!==S||im.naturalHeight!==S)throw Error('Expected full 672 px trophy views');
    return im;
  }
  async function prepare(kind,guard,progress){
    await drain();guard();release();
    dpr=2;eye=0;lastWidth=0;mode=kind;
    if(kind==='stream'){
      await switchTextures(4,.70);
    }else{
      desired=new Set(['board','result','fx','rays','sun']);
      for(const k of [...textures.keys()])if(!desired.has(k))evict(k);
      for(const name of desired){await loadTexture(name);guard()}
      prepareSky(4);
      if(kind==='packed')setup();
      if(kind==='packed'||kind==='full'){
        // Limit live decoded images to a batch. No decode, allocation or
        // texture upload is needed when either optimized version is playing.
        for(let start=0;start<N;start+=3){
          guard();
          const group=Array.from({length:Math.min(3,N-start)},(_,j)=>start+j);
          if(kind==='full'){
            for(const n of group)desired.add('turn'+n);
            await Promise.all(group.map(n=>loadTexture('turn'+n)));
          }else{
            const ims=await Promise.all(group.map(decode));
            for(const [i,n] of group.entries()){
              const im=ims[i];
              const scratch=textures.get('cup').tex;
              gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,scratch);
              gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
              gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,im);
              im.src='';
              attach(allocate('tiles'+n,W,H,gl.NEAREST));
              copy(n,scratch,false);
            }
          }
          progress?.(start+group.length);
          await next();check();
        }
        if(kind==='packed'){attach(textures.get('cup').tex);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
      }
    }
    guard();check();
  }
  function resetCounts(){hits=0;copies=0}
  function stats(){return {hits,copies,vertexBytes:resources?.vertexBytes||0,textureMiB:Math.round(memory/104857.6)/10}}
  // Compare all RGBA bytes against independent stock WebGL uploads. Runs
  // outside playback. No CPU-side image resampling or screenshots.
  async function verify(guard,progress){
    if(mode!=='packed')throw Error('Trophy cache unavailable');
    const data=new Uint8Array(S*S*4),ref=new Uint8Array(S*S*4);
    const a=new Uint32Array(data.buffer),b=new Uint32Array(ref.buffer);
    const fb=gl.createFramebuffer();
    let errors=0;const angles=[];
    function read(target,bytes){
      gl.bindFramebuffer(gl.FRAMEBUFFER,target);
      gl.readPixels(0,0,S,S,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);check();
    }
    try{
      for(let i=0;i<N;i++){
        guard();
        desired.add('turn'+i);await loadTexture('turn'+i);
        gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,textures.get('turn'+i).tex,0);
        read(fb,ref);evict('turn'+i);desired.delete('turn'+i);
        texture(i);read(resources.fb,data);
        let changed=0;
        for(let j=0;j<a.length;j++)if(a[j]!==b[j])changed++;
        if(changed)angles.push([i,changed]);
        errors+=changed;
        if(i%3===0){progress?.(i+1);await next()}
      }
      guard();
      return {checked:N,pixels:N*S*S,different:errors,angles};
    }finally{
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
      resetCounts();
    }
  }
  return {texture,release,prepare,drain,stats,resetCounts,verify,check};
})();
