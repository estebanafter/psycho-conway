(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw RangeError(`Invalid grid size ${e}x${t}`);return{width:e,height:t,cells:new Uint8Array(e*t)}}function t(e,t){return(e%t+t)%t}function n(e,n,r){return t(r,e.height)*e.width+t(n,e.width)}function r(e,t,r,i){e.cells[n(e,t,r)]=+!!i}function i(t,n=e(t.width,t.height)){let{width:r,height:i,cells:a}=t;if(n.width!==r||n.height!==i)throw RangeError(`Output grid size mismatch`);if(n===t)throw Error(`step() cannot write in place`);let o=n.cells;for(let e=0;e<i;e++){let t=(e===0?i-1:e-1)*r,n=e*r,s=(e===i-1?0:e+1)*r;for(let e=0;e<r;e++){let i=e===0?r-1:e-1,c=e===r-1?0:e+1,l=a[t+i]+a[t+e]+a[t+c]+a[n+i]+a[n+c]+a[s+i]+a[s+e]+a[s+c],u=a[n+e];o[n+e]=+(l===3||u===1&&l===2)}}return n}function a(e){e.cells.fill(0)}function o(e,t=.25,n=Math.random){let{cells:r}=e;for(let e=0;e<r.length;e++)r[e]=+(n()<t)}function s(e,t,n,i){for(let[a,o]of t)r(e,a+n,o+i,!0)}function c(e){let t=0;for(let n=0;n<e.cells.length;n++)t+=e.cells[n];return t}var l=255,u=class{width;height;grid;back;ages;trails;generation=0;trailDecay;constructor(t,n,r={}){this.width=t,this.height=n,this.grid=e(t,n),this.back=e(t,n),this.ages=new Uint8Array(t*n),this.trails=new Uint8Array(t*n),this.trailDecay=r.trailDecay??12}get population(){return c(this.grid)}tick(){let e=i(this.grid,this.back);this.back=this.grid,this.grid=e,this.generation++,this.syncMetadata()}paint(e,t,r){let i=n(this.grid,e,t);this.grid.cells[i]=+!!r,this.ages[i]=+!!r,r&&(this.trails[i]=l)}randomize(e=.25,t){o(this.grid,e,t),this.resetMetadata()}stamp(e,t,r){s(this.grid,e,t,r);for(let[i,a]of e){let e=n(this.grid,i+t,a+r);this.ages[e]=1,this.trails[e]=l}}clear(){a(this.grid),this.ages.fill(0),this.trails.fill(0),this.generation=0}resetMetadata(){let{cells:e}=this.grid;for(let t=0;t<e.length;t++)this.ages[t]=e[t],this.trails[t]=e[t]?l:this.trails[t];this.generation=0}syncMetadata(){let{cells:e}=this.grid,{ages:t,trails:n,trailDecay:r}=this;for(let i=0;i<e.length;i++)e[i]?(t[i]=t[i]<l?t[i]+1:l,n[i]=l):(t[i]=0,n[i]=n[i]>r?n[i]-r:0)}};function d(e){let t=[];return e.split(`
`).forEach((e,n)=>{[...e].forEach((e,r)=>{(e===`O`||e===`*`)&&t.push([r,n])})}),t}function f(e,t){let n=d(t.trim());return{name:e,width:Math.max(...n.map(([e])=>e))+1,height:Math.max(...n.map(([,e])=>e))+1,cells:n}}var p={glider:f(`Planeador`,`
.O.
..O
OOO`),rPentomino:f(`R-pentominó`,`
.OO
OO.
.O.`),pulsar:f(`Púlsar`,`
..OOO...OOO..
.............
O....O.O....O
O....O.O....O
O....O.O....O
..OOO...OOO..
.............
..OOO...OOO..
O....O.O....O
O....O.O....O
O....O.O....O
.............
..OOO...OOO..`),gosperGliderGun:f(`Cañón de Gosper`,`
........................O...........
......................O.O...........
............OO......OO............OO
...........O...O....OO............OO
OO........O.....O...OO..............
OO........O...O.OO....O.O...........
..........O.....O.......O...........
...........O...O....................
............OO......................`)},m=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,h=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uState;
uniform vec2 uGrid;        // grid size in cells
uniform vec2 uResolution;  // canvas size in pixels
uniform float uTime;
uniform vec2 uHover;       // hovered cell, -1 when none

// Neon palette stops: cyan -> magenta -> acid green -> ultraviolet (cyclic).
vec3 neon(float t) {
  vec3 c0 = vec3(0.00, 1.00, 0.95);
  vec3 c1 = vec3(1.00, 0.05, 0.75);
  vec3 c2 = vec3(0.65, 1.00, 0.05);
  vec3 c3 = vec3(0.45, 0.05, 1.00);
  t = fract(t) * 4.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  if (t < 1.0) return mix(c0, c1, f);
  if (t < 2.0) return mix(c1, c2, f);
  if (t < 3.0) return mix(c2, c3, f);
  return mix(c3, c0, f);
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

void main() {
  // Aspect-fit the grid inside the canvas; outside is pure void.
  float canvasAspect = uResolution.x / uResolution.y;
  float gridAspect = uGrid.x / uGrid.y;
  vec2 uv = vUv;
  if (canvasAspect > gridAspect) uv.x = (uv.x - 0.5) * canvasAspect / gridAspect + 0.5;
  else uv.y = (uv.y - 0.5) * gridAspect / canvasAspect + 0.5;

  // Void: slowly writhing, barely visible nebula.
  vec2 q = vUv * vec2(canvasAspect, 1.0) * 2.5;
  float neb = fbm(q + vec2(uTime * 0.02, -uTime * 0.015) + fbm(q * 1.7 - uTime * 0.03));
  vec3 color = mix(vec3(0.004, 0.0, 0.015), vec3(0.06, 0.0, 0.10), pow(neb, 3.0));
  color += vec3(0.0, 0.02, 0.03) * pow(neb, 6.0) * 4.0;

  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) { outColor = vec4(color, 1.0); return; }

  vec2 cellPos = vec2(uv.x, 1.0 - uv.y) * uGrid;
  vec2 cell = floor(cellPos);
  vec2 local = fract(cellPos) - 0.5;
  vec2 st = texelFetch(uState, ivec2(cell), 0).rg * 255.0;
  float age = st.r;
  float trail = st.g / 255.0;

  // Faint lattice so the void feels engineered.
  float pixelsPerCell = uResolution.y / uGrid.y;
  vec2 edge = abs(local);
  float line = smoothstep(0.5 - 1.2 / pixelsPerCell, 0.5, max(edge.x, edge.y));
  color += vec3(0.05, 0.0, 0.12) * line * 0.35;

  float hue = uTime * 0.025 + (cell.x + cell.y) * 0.0025;

  if (age > 0.0) {
    float young = exp(-age * 0.12);
    float ancient = smoothstep(60.0, 220.0, age);
    vec3 c = neon(hue + age * 0.012);
    // Newborns burn white-hot; ancient cells throb like a heartbeat in blood red.
    c = mix(c, vec3(1.0), young * 0.45);
    float beat = pow(0.5 + 0.5 * sin(uTime * 2.6 + cell.x * 0.05), 8.0);
    c = mix(c, vec3(1.0, 0.02, 0.12) * (0.6 + 1.4 * beat), ancient * 0.85);
    float d = length(max(edge - 0.28, 0.0));
    float body = 1.0 - smoothstep(0.08, 0.2, d);
    float core = 1.0 - smoothstep(0.0, 0.32, length(local));
    color += c * (body * 0.85 + core * 0.35) * (1.0 + young * 0.6);
  } else if (trail > 0.0) {
    // Ghost of a dead cell: ultraviolet smoke fading out.
    vec3 ghost = mix(vec3(0.35, 0.0, 0.9), neon(hue + 0.5), 0.3);
    float soft = 1.0 - smoothstep(0.1, 0.55, length(local));
    color += ghost * pow(trail, 2.2) * soft * 0.3;
  }

  if (cell == uHover) {
    float ring = smoothstep(0.38, 0.45, max(edge.x, edge.y));
    color += vec3(0.6, 1.0, 1.0) * ring * (0.6 + 0.4 * sin(uTime * 8.0));
  }

  outColor = vec4(color, 1.0);
}`,g=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSrc;
void main() {
  vec3 c = texture(uSrc, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  outColor = vec4(c * smoothstep(0.55, 1.4, l), 1.0);
}`,_=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uDir; // texel-sized direction
void main() {
  float w[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 c = texture(uSrc, vUv).rgb * w[0];
  for (int i = 1; i < 5; i++) {
    c += texture(uSrc, vUv + uDir * float(i) * 1.5).rgb * w[i];
    c += texture(uSrc, vUv - uDir * float(i) * 1.5).rgb * w[i];
  }
  outColor = vec4(c, 1.0);
}`,v=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uScene;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDread; // 0..1, rises with population churn

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

vec3 sampleAll(vec2 uv) {
  return texture(uScene, uv).rgb + texture(uBloomA, uv).rgb * 0.6 + texture(uBloomB, uv).rgb * 0.9;
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;

  // Rare horizontal tearing glitch, more frequent when dread is high.
  float band = floor(uv.y * 40.0);
  float glitchSeed = hash(vec2(band, floor(uTime * 12.0)));
  float tear = step(1.0 - 0.015 - uDread * 0.04, glitchSeed) * (hash(vec2(band, uTime)) - 0.5) * 0.03;
  uv.x += tear;

  // Barrel-ish chromatic aberration growing toward the edges.
  float r2 = dot(centered, centered);
  vec2 ca = centered * (0.004 + r2 * 0.02) * (1.0 + uDread * 1.5);
  vec3 color;
  color.r = sampleAll(uv + ca).r;
  color.g = sampleAll(uv).g;
  color.b = sampleAll(uv - ca).b;

  // Tone map and CRT feel.
  color = 1.0 - exp(-color * 1.1);
  float scan = 0.88 + 0.12 * sin(gl_FragCoord.y * 3.14159 * 0.5 + uTime * 4.0);
  color *= scan;
  float roll = smoothstep(0.0, 0.02, abs(fract(uv.y * 0.5 - uTime * 0.07) - 0.5));
  color *= 0.94 + 0.06 * roll;
  color *= 1.0 - smoothstep(0.25, 0.95, r2 * 2.2);
  color += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.035;

  outColor = vec4(max(color, 0.0), 1.0);
}`,y=class{canvas;gridW;gridH;gl;cells;bright;blur;composite;stateTex;stateBytes;hdrFormat;scene;half;quarter;constructor(e,t,n){this.canvas=e,this.gridW=t,this.gridH=n;let r=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL2 no está disponible en este navegador.`);this.gl=r;let i=r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`);this.hdrFormat=i?{internal:r.RGBA16F,type:r.HALF_FLOAT}:{internal:r.RGBA8,type:r.UNSIGNED_BYTE};let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.cells=this.createProgram(h,[`uState`,`uGrid`,`uResolution`,`uTime`,`uHover`]),this.bright=this.createProgram(g,[`uSrc`]),this.blur=this.createProgram(_,[`uSrc`,`uDir`]),this.composite=this.createProgram(v,[`uScene`,`uBloomA`,`uBloomB`,`uResolution`,`uTime`,`uDread`]),this.stateBytes=new Uint8Array(t*n*2),this.stateTex=r.createTexture(),r.bindTexture(r.TEXTURE_2D,this.stateTex),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.RG8,t,n,0,r.RG,r.UNSIGNED_BYTE,this.stateBytes),this.setFilter(r.NEAREST),this.resize()}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.floor(this.canvas.clientWidth*e)),n=Math.max(1,Math.floor(this.canvas.clientHeight*e));if(this.canvas.width=t,this.canvas.height=n,this.scene)for(let e of[this.scene,...this.half,...this.quarter])this.deleteTarget(e);this.scene=this.createTarget(t,n),this.half=[this.createTarget(t>>1,n>>1),this.createTarget(t>>1,n>>1)],this.quarter=[this.createTarget(t>>2,n>>2),this.createTarget(t>>2,n>>2)]}render(e){let{gl:t}=this,n=this.stateBytes;for(let t=0,r=0;t<e.ages.length;t++,r+=2)n[r]=e.ages[t],n[r+1]=e.trails[t];t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.stateTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gridW,this.gridH,t.RG,t.UNSIGNED_BYTE,n),this.use(this.cells,this.scene),t.uniform1i(this.cells.uniforms.uState,0),t.uniform2f(this.cells.uniforms.uGrid,this.gridW,this.gridH),t.uniform2f(this.cells.uniforms.uResolution,this.scene.width,this.scene.height),t.uniform1f(this.cells.uniforms.uTime,e.time);let r=e.hover??[-1,-1];t.uniform2f(this.cells.uniforms.uHover,r[0],r[1]),this.draw(),this.use(this.bright,this.half[0]),this.bindTex(0,this.scene.tex),t.uniform1i(this.bright.uniforms.uSrc,0),this.draw(),this.blurPair(this.half,this.half[0].tex),this.blurPair(this.quarter,this.half[0].tex),this.use(this.composite,null),this.bindTex(0,this.scene.tex),this.bindTex(1,this.half[0].tex),this.bindTex(2,this.quarter[0].tex);let i=this.composite.uniforms;t.uniform1i(i.uScene,0),t.uniform1i(i.uBloomA,1),t.uniform1i(i.uBloomB,2),t.uniform2f(i.uResolution,this.canvas.width,this.canvas.height),t.uniform1f(i.uTime,e.time),t.uniform1f(i.uDread,e.dread),this.draw()}blurPair(e,t){let{gl:n}=this,[r,i]=e;this.use(this.blur,i),this.bindTex(0,t),n.uniform1i(this.blur.uniforms.uSrc,0),n.uniform2f(this.blur.uniforms.uDir,1/i.width,0),this.draw(),this.use(this.blur,r),this.bindTex(0,i.tex),n.uniform2f(this.blur.uniforms.uDir,0,1/r.height),this.draw()}use(e,t){let{gl:n}=this;n.useProgram(e.program),n.bindFramebuffer(n.FRAMEBUFFER,t?t.fbo:null),n.viewport(0,0,t?t.width:this.canvas.width,t?t.height:this.canvas.height)}bindTex(e,t){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t)}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}setFilter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}deleteTarget(e){this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex)}createTarget(e,t){let{gl:n}=this,r=Math.max(1,e),i=Math.max(1,t),a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texImage2D(n.TEXTURE_2D,0,this.hdrFormat.internal,r,i,0,n.RGBA,this.hdrFormat.type,null),this.setFilter(n.LINEAR);let o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),{fbo:o,tex:a,width:r,height:i}}createProgram(e,t){let{gl:n}=this,r=n.createProgram();if(n.attachShader(r,this.compile(n.VERTEX_SHADER,m)),n.attachShader(r,this.compile(n.FRAGMENT_SHADER,e)),n.bindAttribLocation(r,0,`aPos`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`Program link failed: ${n.getProgramInfoLog(r)}`);n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let i={};for(let e of t)i[e]=n.getUniformLocation(r,e);return{program:r,uniforms:i}}compile(e,t){let{gl:n}=this,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(`Shader compile failed: ${n.getShaderInfoLog(r)}`);return r}};function b(e,t,n,r,i,a){let o=n/r,s=i/a,c=e/n,l=t/r;return o>s?c=(c-.5)*(o/s)+.5:l=(l-.5)*(s/o)+.5,c<0||c>=1||l<0||l>=1?null:[Math.floor(c*i),Math.floor(l*a)]}var x=320,S=160;function C(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}var w=C(`stage`),T={play:C(`play`),step:C(`step`),random:C(`random`),clear:C(`clear`),speed:C(`speed`),speedOut:C(`speed-out`),tool:C(`tool`),gen:C(`gen`),pop:C(`pop`),fps:C(`fps`)},E=window.innerHeight/window.innerWidth,D=new u(x,Math.max(S,Math.round(x*E))),O;try{O=new y(w,D.width,D.height)}catch(e){let t=C(`fatal`);throw t.hidden=!1,t.textContent=`El vacío no pudo abrirse: ${e.message}`,e}var k=!0,A=Number(T.speed.value),j=0,M=null,N=0;function P(e){k=e,T.play.textContent=k?`❚❚ Pausar`:`▶ Iniciar`,T.play.setAttribute(`aria-pressed`,String(k))}function F(){let e=D.population;D.tick();let t=Math.abs(D.population-e)/(D.width*D.height*.004);N=Math.min(1,N*.9+t*.1)}function I(){D.randomize(.2),N=1}T.play.addEventListener(`click`,()=>P(!k)),T.step.addEventListener(`click`,()=>{P(!1),F()}),T.random.addEventListener(`click`,I),T.clear.addEventListener(`click`,()=>{D.clear(),N=.6}),T.speed.addEventListener(`input`,()=>{A=Number(T.speed.value),T.speedOut.textContent=T.speed.value}),window.addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement))switch(e.key.toLowerCase()){case` `:e.preventDefault(),P(!k);break;case`n`:P(!1),F();break;case`r`:I();break;case`c`:D.clear()}});var L=null,R=null;function z(e){let t=w.getBoundingClientRect();return b(e.clientX-t.left,e.clientY-t.top,t.width,t.height,D.width,D.height)}function B(e,t,n){let[r,i]=e,[a,o]=t,s=Math.abs(a-r),c=r<a?1:-1,l=-Math.abs(o-i),u=i<o?1:-1,d=s+l;for(;D.paint(r,i,n),r!==a||i!==o;){let e=2*d;e>=l&&(d+=l,r+=c),e<=s&&(d+=s,i+=u)}}w.addEventListener(`contextmenu`,e=>e.preventDefault()),w.addEventListener(`pointerdown`,e=>{let t=z(e);if(!t)return;w.setPointerCapture(e.pointerId);let n=T.tool.value;if(e.button===0&&n in p){let e=p[n];D.stamp(e.cells,t[0]-(e.width>>1),t[1]-(e.height>>1))}else L=e.button!==2&&n!==`erase`,D.paint(t[0],t[1],L),R=t}),w.addEventListener(`pointermove`,e=>{M=z(e),L!==null&&M&&(B(R??M,M,L),R=M)});var V=()=>{L=null,R=null};w.addEventListener(`pointerup`,V),w.addEventListener(`pointercancel`,V),w.addEventListener(`pointerleave`,()=>{M=null}),window.addEventListener(`resize`,()=>O.resize());var H=performance.now(),U=0,W=H,G=H;function K(e){let t=Math.min(.25,(e-H)/1e3);if(H=e,k){j+=t*A;let e=0;for(;j>=1&&e<4;)F(),--j,e++;e===4&&(j=0)}N*=.985,O.render({ages:D.ages,trails:D.trails,time:(e-G)/1e3,hover:M,dread:N}),U++,e-W>=500&&(T.fps.textContent=String(Math.round(U*1e3/(e-W))),U=0,W=e),T.gen.textContent=String(D.generation),T.pop.textContent=String(D.population),requestAnimationFrame(K)}I(),P(!0),requestAnimationFrame(K);