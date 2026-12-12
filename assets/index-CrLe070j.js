(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw RangeError(`Invalid grid size ${e}x${t}`);return{width:e,height:t,cells:new Uint8Array(e*t)}}function t(e,t){return(e%t+t)%t}function n(e,n,r){return t(r,e.height)*e.width+t(n,e.width)}function r(e,t,r,i){e.cells[n(e,t,r)]=+!!i}function i(t,n=e(t.width,t.height)){let{width:r,height:i,cells:a}=t;if(n.width!==r||n.height!==i)throw RangeError(`Output grid size mismatch`);if(n===t)throw Error(`step() cannot write in place`);let o=n.cells;for(let e=0;e<i;e++){let t=(e===0?i-1:e-1)*r,n=e*r,s=(e===i-1?0:e+1)*r;for(let e=0;e<r;e++){let i=e===0?r-1:e-1,c=e===r-1?0:e+1,l=a[t+i]+a[t+e]+a[t+c]+a[n+i]+a[n+c]+a[s+i]+a[s+e]+a[s+c],u=a[n+e];o[n+e]=+(l===3||u===1&&l===2)}}return n}function a(e){e.cells.fill(0)}function o(e,t=.25,n=Math.random){let{cells:r}=e;for(let e=0;e<r.length;e++)r[e]=+(n()<t)}function s(e,t,n,i){for(let[a,o]of t)r(e,a+n,o+i,!0)}function c(e){let t=0;for(let n=0;n<e.cells.length;n++)t+=e.cells[n];return t}var l=255;function u(e){return e>0?Math.min(l,Math.max(1,Math.round(l/e))):l}var d=class t{width;height;grid;back;ages;trails;generation=0;trailDecay;constructor(t,n,r={}){this.width=t,this.height=n,this.grid=e(t,n),this.back=e(t,n),this.ages=new Uint8Array(t*n),this.trails=new Uint8Array(t*n),this.trailDecay=r.trailDecay??u(80)}get population(){return c(this.grid)}tick(){let e=i(this.grid,this.back);this.back=this.grid,this.grid=e,this.generation++,this.syncMetadata()}paint(e,t,r){let i=n(this.grid,e,t);this.grid.cells[i]=+!!r,this.ages[i]=+!!r,r&&(this.trails[i]=l)}randomize(e=.25,t){o(this.grid,e,t),this.resetMetadata()}stamp(e,t,r){s(this.grid,e,t,r);for(let[i,a]of e){let e=n(this.grid,i+t,a+r);this.ages[e]=1,this.trails[e]=l}}resized(e,n){let r=new t(e,n,{trailDecay:this.trailDecay}),i=Math.floor((e-this.width)/2),a=Math.floor((n-this.height)/2);for(let t=0;t<this.height;t++){let o=t+a;if(!(o<0||o>=n))for(let n=0;n<this.width;n++){let a=n+i;if(a<0||a>=e)continue;let s=t*this.width+n,c=o*e+a;r.grid.cells[c]=this.grid.cells[s],r.ages[c]=this.ages[s],r.trails[c]=this.trails[s]}}return r.generation=this.generation,r}clear(){a(this.grid),this.ages.fill(0),this.trails.fill(0),this.generation=0}resetMetadata(){let{cells:e}=this.grid;for(let t=0;t<e.length;t++)this.ages[t]=e[t],this.trails[t]=e[t]?l:this.trails[t];this.generation=0}syncMetadata(){let{cells:e}=this.grid,{ages:t,trails:n,trailDecay:r}=this;for(let i=0;i<e.length;i++)e[i]?(t[i]=t[i]<l?t[i]+1:l,n[i]=l):(t[i]=0,n[i]=n[i]>r?n[i]-r:0)}};function f(e){let t=[];return e.split(`
`).forEach((e,n)=>{[...e].forEach((e,r)=>{(e===`O`||e===`*`)&&t.push([r,n])})}),t}function p(e,t){let n=f(t.trim());return{name:e,width:Math.max(...n.map(([e])=>e))+1,height:Math.max(...n.map(([,e])=>e))+1,cells:n}}var ee={glider:p(`Planeador`,`
.O.
..O
OOO`),rPentomino:p(`R-pentominó`,`
.OO
OO.
.O.`),pulsar:p(`Púlsar`,`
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
..OOO...OOO..`),gosperGliderGun:p(`Cañón de Gosper`,`
........................O...........
......................O.O...........
............OO......OO............OO
...........O...O....OO............OO
OO........O.....O...OO..............
OO........O...O.OO....O.O...........
..........O.....O.......O...........
...........O...O....................
............OO......................`)},te=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ne=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uState;
uniform vec2 uGrid;        // grid size in cells
uniform vec2 uResolution;  // canvas size in pixels
uniform float uTime;
uniform vec2 uHover;       // hovered cell, -1 when none
uniform vec3 uView;        // camera: zoom, center x, center y (normalized grid coords, y down)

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
  // Aspect-fit the grid inside the canvas (y down), then apply the camera.
  // Must mirror screenToGrid() in viewport.ts.
  float canvasAspect = uResolution.x / uResolution.y;
  float gridAspect = uGrid.x / uGrid.y;
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y) - 0.5;
  if (canvasAspect > gridAspect) uv.x *= canvasAspect / gridAspect;
  else uv.y *= gridAspect / canvasAspect;
  float zoom = uView.x;
  uv = uv / zoom + uView.yz;

  // Void: slowly writhing, barely visible nebula.
  vec2 q = vUv * vec2(canvasAspect, 1.0) * 2.5;
  float neb = fbm(q + vec2(uTime * 0.02, -uTime * 0.015) + fbm(q * 1.7 - uTime * 0.03));
  vec3 color = mix(vec3(0.004, 0.0, 0.015), vec3(0.06, 0.0, 0.10), pow(neb, 3.0));
  color += vec3(0.0, 0.02, 0.03) * pow(neb, 6.0) * 4.0;

  if (uv.x < 0.0 || uv.x >= 1.0 || uv.y < 0.0 || uv.y >= 1.0) { outColor = vec4(color, 1.0); return; }

  vec2 cellPos = uv * uGrid;
  vec2 cell = floor(cellPos);
  vec2 local = fract(cellPos) - 0.5;
  vec2 st = texelFetch(uState, ivec2(cell), 0).rg * 255.0;
  float age = st.r;
  float trail = st.g / 255.0;

  // Faint lattice so the void feels engineered (fades out when cells are tiny).
  float pixelsPerCell = min(uResolution.x / uGrid.x, uResolution.y / uGrid.y) * zoom;
  vec2 edge = abs(local);
  float line = smoothstep(0.5 - 1.2 / pixelsPerCell, 0.5, max(edge.x, edge.y));
  color += vec3(0.05, 0.0, 0.12) * line * 0.35 * smoothstep(4.0, 10.0, pixelsPerCell);

  float hue = uTime * 0.025 + (cell.x + cell.y) * 0.0025;

  if (age > 0.0) {
    // Age drives a clear color journey: white-hot newborn -> neon cycle -> blood-red elder.
    float young = exp(-age * 0.25);
    float ancient = smoothstep(25.0, 120.0, age);
    vec3 c = neon(hue + age * 0.035);
    c = mix(c, vec3(1.0), young * 0.6);
    float beat = pow(0.5 + 0.5 * sin(uTime * 2.6 + cell.x * 0.05), 8.0);
    c = mix(c, vec3(1.0, 0.02, 0.12) * (0.6 + 1.4 * beat), ancient * 0.85);
    float d = length(max(edge - 0.28, 0.0));
    float body = 1.0 - smoothstep(0.08, 0.2, d);
    float core = 1.0 - smoothstep(0.0, 0.32, length(local));
    color += c * (body * 0.85 + core * 0.35) * (1.0 + young * 0.6);
  } else if (trail > 0.0) {
    // Ghost of a dead cell: hot magenta when fresh, cooling to deep ultraviolet smoke.
    vec3 fresh = vec3(1.0, 0.05, 0.7);
    vec3 cold = vec3(0.3, 0.0, 1.0);
    vec3 ghost = mix(cold, fresh, trail * trail);
    ghost = mix(ghost, neon(hue + 0.5), 0.15);
    float d = length(max(edge - 0.22, 0.0));
    float soft = 1.0 - smoothstep(0.05, 0.3, d);
    color += ghost * pow(trail, 1.1) * soft * 0.85;
  }

  if (cell == uHover) {
    float ring = smoothstep(0.38, 0.45, max(edge.x, edge.y));
    color += vec3(0.6, 1.0, 1.0) * ring * (0.6 + 0.4 * sin(uTime * 8.0));
  }

  outColor = vec4(color, 1.0);
}`,re=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSrc;
void main() {
  vec3 c = texture(uSrc, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  outColor = vec4(c * smoothstep(0.55, 1.4, l), 1.0);
}`,ie=`#version 300 es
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
}`,ae=`#version 300 es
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
}`,oe=class{canvas;gl;cells;bright;blur;composite;stateTex;stateBytes;gridW=0;gridH=0;hdrFormat;scene;half;quarter;constructor(e,t,n){this.canvas=e;let r=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL2 no está disponible en este navegador.`);this.gl=r;let i=r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`);this.hdrFormat=i?{internal:r.RGBA16F,type:r.HALF_FLOAT}:{internal:r.RGBA8,type:r.UNSIGNED_BYTE};let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.cells=this.createProgram(ne,[`uState`,`uGrid`,`uResolution`,`uTime`,`uHover`,`uView`]),this.bright=this.createProgram(re,[`uSrc`]),this.blur=this.createProgram(ie,[`uSrc`,`uDir`]),this.composite=this.createProgram(ae,[`uScene`,`uBloomA`,`uBloomB`,`uResolution`,`uTime`,`uDread`]),this.stateTex=r.createTexture(),this.setGrid(t,n),this.resize()}setGrid(e,t){let{gl:n}=this;this.gridW=e,this.gridH=t,this.stateBytes=new Uint8Array(e*t*2),n.bindTexture(n.TEXTURE_2D,this.stateTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texImage2D(n.TEXTURE_2D,0,n.RG8,e,t,0,n.RG,n.UNSIGNED_BYTE,this.stateBytes),this.setFilter(n.NEAREST)}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.floor(this.canvas.clientWidth*e)),n=Math.max(1,Math.floor(this.canvas.clientHeight*e));if(this.canvas.width=t,this.canvas.height=n,this.scene)for(let e of[this.scene,...this.half,...this.quarter])this.deleteTarget(e);this.scene=this.createTarget(t,n),this.half=[this.createTarget(t>>1,n>>1),this.createTarget(t>>1,n>>1)],this.quarter=[this.createTarget(t>>2,n>>2),this.createTarget(t>>2,n>>2)]}render(e){let{gl:t}=this,n=this.stateBytes;for(let t=0,r=0;t<e.ages.length;t++,r+=2)n[r]=e.ages[t],n[r+1]=e.trails[t];t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.stateTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gridW,this.gridH,t.RG,t.UNSIGNED_BYTE,n),this.use(this.cells,this.scene),t.uniform1i(this.cells.uniforms.uState,0),t.uniform2f(this.cells.uniforms.uGrid,this.gridW,this.gridH),t.uniform2f(this.cells.uniforms.uResolution,this.scene.width,this.scene.height),t.uniform1f(this.cells.uniforms.uTime,e.time);let r=e.hover??[-1,-1];t.uniform2f(this.cells.uniforms.uHover,r[0],r[1]),t.uniform3f(this.cells.uniforms.uView,e.camera.zoom,e.camera.cx,e.camera.cy),this.draw(),this.use(this.bright,this.half[0]),this.bindTex(0,this.scene.tex),t.uniform1i(this.bright.uniforms.uSrc,0),this.draw(),this.blurPair(this.half,this.half[0].tex),this.blurPair(this.quarter,this.half[0].tex),this.use(this.composite,null),this.bindTex(0,this.scene.tex),this.bindTex(1,this.half[0].tex),this.bindTex(2,this.quarter[0].tex);let i=this.composite.uniforms;t.uniform1i(i.uScene,0),t.uniform1i(i.uBloomA,1),t.uniform1i(i.uBloomB,2),t.uniform2f(i.uResolution,this.canvas.width,this.canvas.height),t.uniform1f(i.uTime,e.time),t.uniform1f(i.uDread,e.dread),this.draw()}blurPair(e,t){let{gl:n}=this,[r,i]=e;this.use(this.blur,i),this.bindTex(0,t),n.uniform1i(this.blur.uniforms.uSrc,0),n.uniform2f(this.blur.uniforms.uDir,1/i.width,0),this.draw(),this.use(this.blur,r),this.bindTex(0,i.tex),n.uniform2f(this.blur.uniforms.uDir,0,1/r.height),this.draw()}use(e,t){let{gl:n}=this;n.useProgram(e.program),n.bindFramebuffer(n.FRAMEBUFFER,t?t.fbo:null),n.viewport(0,0,t?t.width:this.canvas.width,t?t.height:this.canvas.height)}bindTex(e,t){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t)}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}setFilter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}deleteTarget(e){this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex)}createTarget(e,t){let{gl:n}=this,r=Math.max(1,e),i=Math.max(1,t),a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texImage2D(n.TEXTURE_2D,0,this.hdrFormat.internal,r,i,0,n.RGBA,this.hdrFormat.type,null),this.setFilter(n.LINEAR);let o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),{fbo:o,tex:a,width:r,height:i}}createProgram(e,t){let{gl:n}=this,r=n.createProgram();if(n.attachShader(r,this.compile(n.VERTEX_SHADER,te)),n.attachShader(r,this.compile(n.FRAGMENT_SHADER,e)),n.bindAttribLocation(r,0,`aPos`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`Program link failed: ${n.getProgramInfoLog(r)}`);n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let i={};for(let e of t)i[e]=n.getUniformLocation(r,e);return{program:r,uniforms:i}}compile(e,t){let{gl:n}=this,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(`Shader compile failed: ${n.getShaderInfoLog(r)}`);return r}},se=4.5;function ce(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=Math.max(1,Math.min(320,Math.floor(n/(Math.min(n,r)<700?7:se)))),a=n/i;return{cols:i,rows:Math.max(1,Math.round(r/a))}}var le=.25,m=[{degree:`I`,offset:0,quality:`major`},{degree:`V`,offset:7,quality:`major`},{degree:`vi`,offset:9,quality:`minor`},{degree:`IV`,offset:5,quality:`major`}],ue=[0,2,4,7,9],de=[0,3,5,7,10],fe=3,pe=3,h=36,me=e=>(e%12+12)%12;function he(e){let t=Math.floor(Math.max(0,e)/16),n=m[t%m.length],r=me(Math.floor(t/m.length)*7);return{key:r,root:me(r+n.offset),quality:n.quality,degree:n.degree}}function ge(e){return e.quality===`major`?[...ue]:[...de]}function _e(e,t,n,r,i){let a=ge(i),o=Math.min(a.length-1,Math.max(0,Math.floor(e*a.length/n)));return 12*(fe+(2-Math.min(2,Math.max(0,Math.floor(t*pe/r))))+1)+i.root+a[o]}function ve(e){return e<=0?0:Math.min(.85,.25+Math.log1p(e)/Math.log1p(400)*.6)}function ye(e,t,n,r,i,a){let o=new Set,s=Math.min(e.length,i*4);for(let c=0;c<s&&o.size<i;c++){let s=e.length<=i?e[c]:e[Math.floor(a()*e.length)];o.add(_e(s%t,Math.floor(s/t),t,n,r))}return[...o].sort((e,t)=>e-t)}function be(e){return e>0?Math.max(1,Math.ceil(e*le-1e-9)):1}function xe(e,t,n){if(t===null||!(n>0))return e;let r=Math.max(1,Math.ceil((e-t)/n-.25));return Math.max(e,t+r*n)}function Se(e,t,n){let r=t*.5/Math.max(1,e),i=Math.min(.012,r*.3);return Array.from({length:e},(e,t)=>t*r+n()*i)}function Ce(e,t){return e>=40&&t<=e*.7}function we(e){let t=h+e.root;return[t,t+1,t+6]}function Te(e){let t=h+e.root;return[t,t+7,t+12]}function Ee(e){let t=h+e.root-(e.root>6?12:0);return[t,t+7]}function De(e){let t=Ee(e)[0];return t-5>=31?t-5:t}function Oe(e,t=120){let n=[],r=0;for(let i=0;i<e.length;i++){let a=e[i];a===1?n.push(i):a>=t&&r++}return{births:n,elders:r}}var ke=class{maxVoices;starts=[];ends=[];constructor(e){this.maxVoices=e}allocate(e,t){let n=this.ends.findIndex(t=>t<=e),r=null;return n===-1&&this.ends.length<this.maxVoices?n=this.ends.length:n===-1&&(n=this.starts.indexOf(Math.min(...this.starts)),r=n),this.starts[n]=e,this.ends[n]=e+t,{id:n,stolen:r}}activeCount(e){return this.ends.filter(t=>t>e).length}},Ae=12,je=8,Me=class{rng;maxNotes;tick=0;pulse=0;chord=null;lastPopulation=null;pendingResolution=!1;tensionCooldown=0;elderCooldown=0;constructor(e=Math.random,t=3){this.rng=e,this.maxNotes=t}advance(e){let t=be(e.genPerSecond),n=this.tick%t===0;if(this.tick++,!n)return null;let r=e.genPerSecond>0?t/e.genPerSecond:le,i=he(this.pulse),a=this.chord===null||this.chord.root!==i.root||this.chord.quality!==i.quality;this.chord=i;let o=ye(e.births,e.width,e.height,i,this.maxNotes,this.rng),s=Se(o.length,r,this.rng),c=ve(e.births.length),l=o.map((e,t)=>({midi:e,velocity:c*(.85+.15*this.rng()),offset:s[t]})),u=null,d=null;this.pendingResolution?(d=Te(i),this.pendingResolution=!1):this.tensionCooldown===0&&this.lastPopulation!==null&&Ce(this.lastPopulation,e.population)&&(u=we(i),this.pendingResolution=!0,this.tensionCooldown=je),this.tensionCooldown>0&&u===null&&this.tensionCooldown--,this.lastPopulation=e.population;let f=null;this.elderCooldown>0?this.elderCooldown--:e.elders>0&&this.rng()<Math.min(.2,e.elders/300)&&(f=De(i),this.elderCooldown=Ae);let p={pulse:this.pulse,pulseSeconds:r,chord:i,chordChanged:a,drone:a?Ee(i):null,notes:l,tension:u,resolution:d,elder:f};return this.pulse++,p}},Ne=14,Pe=.03,g=e=>440*2**((e-69)/12),Fe=class{ctx=null;master;bus;reverbSend;delaySend;droneOscs=[];droneGain;voices=new ke(Ne);live=new Map;lastPulse=null;volume=.6;enabled=!0;unlock(){if(this.enabled){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildGraph(this.ctx)}this.ctx.resume(),this.applyVolume()}}setEnabled(e){this.enabled=e,this.ctx&&(this.applyVolume(),e?this.ctx.resume():(this.lastPulse=null,this.ctx.suspend()))}setVolume(e){this.volume=Math.min(1,Math.max(0,e)),this.applyVolume()}play(e){let t=this.ctx;if(!t||!this.enabled||t.state!==`running`)return;let n=xe(t.currentTime+Pe,this.lastPulse,e.pulseSeconds);this.lastPulse=n,e.drone&&this.glideDrone(e.drone,n);for(let t of e.notes)this.piano(t.midi,t.velocity,n+t.offset);if(e.tension)for(let t of e.tension)this.pad(t,n,.09,1.4,500);if(e.resolution)for(let t of e.resolution)this.pad(t,n+.05,.07,2.6,700);e.elder!==null&&this.pad(e.elder,n,.12,3.5,260)}applyVolume(){if(!this.ctx)return;let e=this.enabled?this.volume*this.volume*.9:0;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}buildGraph(e){let t=e.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=10,t.ratio.value=12,t.attack.value=.003,t.release.value=.25,this.master=e.createGain(),this.master.gain.value=0,t.connect(this.master).connect(e.destination),this.bus=e.createGain(),this.bus.gain.value=.8,this.bus.connect(t);let n=e.createConvolver();n.buffer=Ie(e,2.8,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.35,this.bus.connect(this.reverbSend).connect(n).connect(t);let r=e.createDelay(1);r.delayTime.value=.375;let i=e.createGain();i.gain.value=.28;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2200,this.delaySend=e.createGain(),this.delaySend.gain.value=.18,this.bus.connect(this.delaySend).connect(r).connect(a).connect(i).connect(r),a.connect(t);let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=320,this.droneGain=e.createGain(),this.droneGain.gain.value=0,o.connect(this.droneGain).connect(this.bus),this.droneOscs=[0,1].map(t=>{let n=e.createOscillator();return n.type=t===0?`triangle`:`sine`,n.frequency.value=65,n.connect(o),n.start(),n})}glideDrone(e,t){e.forEach((e,n)=>this.droneOscs[n]?.frequency.setTargetAtTime(g(e),t,.4)),this.droneGain.gain.setTargetAtTime(.11,t,1.5)}piano(e,t,n){let r=this.ctx,i=g(e),a=Math.max(1.2,3.2-(e-48)*.05);this.claimVoice(n,a);let o=r.createBiquadFilter();o.type=`lowpass`,o.Q.value=.4,o.frequency.setValueAtTime(Math.min(9e3,i*5+t*2500),n),o.frequency.exponentialRampToValueAtTime(Math.max(200,i*1.5),n+a*.6);let s=r.createGain(),c=.22*t;s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(c,n+.006),s.gain.exponentialRampToValueAtTime(c*.35,n+.25),s.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(s).connect(this.bus);let l=[[`triangle`,1,0,1],[`sine`,2,4,.35],[`sine`,3,-3,.12]].map(([e,t,s,c])=>{let l=r.createOscillator();l.type=e,l.frequency.value=i*t,l.detune.value=s;let u=r.createGain();return u.gain.value=c,l.connect(u).connect(o),l.start(n),l.stop(n+a+.05),l});this.trackVoice(s,l)}pad(e,t,n,r,i){let a=this.ctx;this.claimVoice(t,r);let o=a.createBiquadFilter();o.type=`lowpass`,o.frequency.value=i;let s=a.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(n,t+Math.min(.4,r*.2)),s.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(s).connect(this.bus);let c=a.createOscillator();c.type=`triangle`,c.frequency.value=g(e),c.connect(o),c.start(t),c.stop(t+r+.05),this.trackVoice(s,[c])}pendingId=0;claimVoice(e,t){let{id:n,stolen:r}=this.voices.allocate(e,t);if(r!==null){let t=this.live.get(r);if(t){t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.02);for(let n of t.oscillators)n.stop(e+.15)}}this.pendingId=n}trackVoice(e,t){let n=this.pendingId;this.live.set(n,{gain:e,oscillators:t}),t[0].onended=()=>{this.live.get(n)?.gain===e&&this.live.delete(n),e.disconnect()}}};function Ie(e,t,n){let r=Math.floor(e.sampleRate*t),i=e.createBuffer(2,r,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<r;e++)t[e]=(Math.random()*2-1)*(1-e/r)**n}return i}var _=Object.freeze({zoom:1,cx:.5,cy:.5});function v(e){let t=e.canvasW/e.canvasH,n=e.gridW/e.gridH;return t>n?[t/n,1]:[1,n/t]}function y(e,t,n,r=_){let[i,a]=v(n),o=(e/n.canvasW-.5)*i,s=(t/n.canvasH-.5)*a;return[o/r.zoom+r.cx,s/r.zoom+r.cy]}function Le(e,t,n,r,i,a,o=_){let[s,c]=y(e,t,{canvasW:n,canvasH:r,gridW:i,gridH:a},o);return s<0||s>=1||c<0||c>=1?null:[Math.floor(s*i),Math.floor(c*a)]}function b(e,t,n){return Math.min(n,Math.max(t,e))}function Re(e){let t=b(e.zoom,1,16),n=.5/t;return{zoom:t,cx:b(e.cx,n,1-n),cy:b(e.cy,n,1-n)}}function x(e,t,n,r,i){let a=b(e.zoom*r,1,16),[o,s]=y(t,n,i,e),[c,l]=v(i),u=(t/i.canvasW-.5)*c,d=(n/i.canvasH-.5)*l;return Re({zoom:a,cx:o-u/a,cy:s-d/a})}function ze(e,t,n,r){let[i,a]=v(r);return Re({zoom:e.zoom,cx:e.cx-t/r.canvasW*i/e.zoom,cy:e.cy-n/r.canvasH*a/e.zoom})}var S=1.6,Be=`(max-width: 640px)`;function C(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}var w=C(`stage`),T={play:C(`play`),step:C(`step`),random:C(`random`),clear:C(`clear`),speed:C(`speed`),speedOut:C(`speed-out`),persistence:C(`persistence`),persistenceOut:C(`persistence-out`),tool:C(`tool`),panel:C(`panel`),panelToggle:C(`panel-toggle`),sound:C(`sound`),volume:C(`volume`),volumeOut:C(`volume-out`),zoomIn:C(`zoom-in`),zoomOut:C(`zoom-out`),zoomReset:C(`zoom-reset`),zoomOutput:C(`zoom-level`),gen:C(`gen`),pop:C(`pop`),fps:C(`fps`)};T.persistence.value=`80`,T.persistenceOut.textContent=T.persistence.value;var Ve=ce(window.innerWidth,window.innerHeight),E=new d(Ve.cols,Ve.rows,{trailDecay:u(80)}),D={..._},O;try{O=new oe(w,E.width,E.height)}catch(e){let t=C(`fatal`);throw t.hidden=!1,t.textContent=`El vacío no pudo abrirse: ${e.message}`,e}var k=!0,A=Number(T.speed.value),j=0,M=null,N=0;function P(e){k=e,T.play.textContent=k?`❚❚ Pausar`:`▶ Iniciar`,T.play.setAttribute(`aria-pressed`,String(k))}var F=new Fe,He=new Me,I=!0;function Ue(e){I=e,T.sound.textContent=e?`♪ Sonido: sí`:`♪ Sonido: no`,T.sound.setAttribute(`aria-pressed`,String(e)),F.setEnabled(e),e&&F.unlock()}function We(e){if(!I)return;let{births:t,elders:n}=Oe(E.ages),r=He.advance({births:t,elders:n,population:e,width:E.width,height:E.height,genPerSecond:k?A:0});r&&F.play(r)}function L(){let e=E.population;E.tick();let t=E.population,n=Math.abs(t-e)/(E.width*E.height*.004);N=Math.min(1,N*.9+n*.1),We(t)}function R(){E.randomize(.2),N=1}T.play.addEventListener(`click`,()=>P(!k)),T.step.addEventListener(`click`,()=>{P(!1),L()}),T.random.addEventListener(`click`,R),T.clear.addEventListener(`click`,()=>{E.clear(),N=.6}),T.speed.addEventListener(`input`,()=>{A=Number(T.speed.value),T.speedOut.textContent=T.speed.value}),T.sound.addEventListener(`click`,()=>Ue(!I)),T.volume.addEventListener(`input`,()=>{F.setVolume(Number(T.volume.value)/100),T.volumeOut.textContent=T.volume.value}),F.setVolume(Number(T.volume.value)/100);for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>{I&&F.unlock()},{capture:!0});T.persistence.addEventListener(`input`,()=>{E.trailDecay=u(Number(T.persistence.value)),T.persistenceOut.textContent=T.persistence.value});function Ge(e){T.panel.classList.toggle(`collapsed`,!e),T.panelToggle.setAttribute(`aria-expanded`,String(e)),T.panelToggle.textContent=e?`✕ Cerrar`:`☰ Controles`}T.panelToggle.addEventListener(`click`,()=>Ge(T.panel.classList.contains(`collapsed`))),Ge(!window.matchMedia(Be).matches);function z(){let e=w.getBoundingClientRect();return{canvasW:e.width,canvasH:e.height,gridW:E.width,gridH:E.height}}function B(e){D=e,T.zoomOutput.textContent=`${D.zoom.toFixed(+(D.zoom<10))}×`,T.zoomOut.disabled=D.zoom<=1}function V(e){let t=z();B(x(D,t.canvasW/2,t.canvasH/2,e,t))}T.zoomIn.addEventListener(`click`,()=>V(S)),T.zoomOut.addEventListener(`click`,()=>V(1/S)),T.zoomReset.addEventListener(`click`,()=>B({..._})),B(D),w.addEventListener(`wheel`,e=>{e.preventDefault();let t=w.getBoundingClientRect(),n=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015));B(x(D,e.clientX-t.left,e.clientY-t.top,n,z()))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement))switch(e.key.toLowerCase()){case` `:e.preventDefault(),P(!k);break;case`n`:P(!1),L();break;case`r`:R();break;case`c`:E.clear();break;case`+`:case`=`:V(S);break;case`-`:V(1/S);break;case`0`:B({..._})}});var H=null,U=null;function W(e){let t=w.getBoundingClientRect();return Le(e.clientX-t.left,e.clientY-t.top,t.width,t.height,E.width,E.height,D)}function Ke(e,t,n){let[r,i]=e,[a,o]=t,s=Math.abs(a-r),c=r<a?1:-1,l=-Math.abs(o-i),u=i<o?1:-1,d=s+l;for(;E.paint(r,i,n),r!==a||i!==o;){let e=2*d;e>=l&&(d+=l,r+=c),e<=s&&(d+=s,i+=u)}}var G=new Map,K=!1,q=null;function J(e){let t=w.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function qe(){let[e,t]=[...G.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,dist:Math.hypot(e.x-t.x,e.y-t.y)}}function Y(){H=null,U=null}w.addEventListener(`contextmenu`,e=>e.preventDefault()),w.addEventListener(`pointerdown`,e=>{if(w.setPointerCapture(e.pointerId),G.set(e.pointerId,J(e)),G.size>=2){Y(),K=!1,q=qe();return}let t=T.tool.value;if(e.button===1||t===`pan`){e.preventDefault(),K=!0;return}let n=W(e);if(n){if(e.button===0&&t in ee){let e=ee[t];E.stamp(e.cells,n[0]-(e.width>>1),n[1]-(e.height>>1))}else H=e.button!==2&&t!==`erase`,E.paint(n[0],n[1],H),U=n}}),w.addEventListener(`pointermove`,e=>{let t=G.get(e.pointerId),n=J(e);if(t&&G.set(e.pointerId,n),M=e.pointerType===`mouse`?W(e):null,q&&G.size>=2){let e=qe(),t=z(),n=x(D,e.x,e.y,q.dist>0?e.dist/q.dist:1,t);n=ze(n,e.x-q.x,e.y-q.y,t),B(n),q=e;return}if(K&&t){B(ze(D,n.x-t.x,n.y-t.y,z()));return}let r=W(e);H!==null&&r&&(Ke(U??r,r,H),U=r)});function Je(e){G.delete(e.pointerId),G.size<2&&(q=null),G.size===0&&(K=!1,Y())}w.addEventListener(`pointerup`,Je),w.addEventListener(`pointercancel`,Je),w.addEventListener(`pointerleave`,()=>{M=null});var Ye=0;function Xe(){O.resize();let{cols:e,rows:t}=ce(window.innerWidth,window.innerHeight);(e!==E.width||t!==E.height)&&(E=E.resized(e,t),O.setGrid(e,t),M=null,Y(),B({..._}))}window.addEventListener(`resize`,()=>{O.resize(),window.clearTimeout(Ye),Ye=window.setTimeout(Xe,150)});var X=performance.now(),Z=0,Q=X,Ze=X;function $(e){let t=Math.min(.25,(e-X)/1e3);if(X=e,k){j+=t*A;let e=0;for(;j>=1&&e<4;)L(),--j,e++;e===4&&(j=0)}N*=.985,O.render({ages:E.ages,trails:E.trails,time:(e-Ze)/1e3,hover:M,dread:N,camera:D}),Z++,e-Q>=500&&(T.fps.textContent=String(Math.round(Z*1e3/(e-Q))),Z=0,Q=e),T.gen.textContent=String(E.generation),T.pop.textContent=String(E.population),requestAnimationFrame($)}R(),P(!0),requestAnimationFrame($);